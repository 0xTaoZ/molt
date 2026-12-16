#!/usr/bin/env python3
"""Re-apply red-team context-cost tuning to the installed DSH desktop app.

DSH 0.3.0-rc.2 mounts skill-filesystem / tool-skill / compaction-basic once per
agent preset (preset-standard etc. in @deepseek-ai/dsh-web-app/presets/*.patch.yml),
not at the profile root.  Profile-level `cordis.patch.yml` entries therefore do
not reach the live agent tree.  This script edits the preset patch files in
place (idempotent, keeps one .costpatch.bak per file) so a DSH app update can
be re-patched by simply re-running it:

    python3 tools/patch-dsh-presets.py            # apply
    python3 tools/patch-dsh-presets.py --check    # report only

Settings applied to every preset:
  skill-filesystem : includeDefaultRoots: false, customSkillDirs: [redteam-skills]
  tool-skill       : catalogDescriptionMaxLength: 120
  compaction-basic : thresholdRatio 0.05, headroomTokens 4096,
                     retainRatio 0.02, maxTokens 4096, auto true
"""
from __future__ import annotations

import os
import re
import shutil
import sys

APP = "/Applications/DeepSeek Harness.app/Contents/Resources/app/dsh"
PRESETS = os.path.join(APP, "node_modules/@deepseek-ai/dsh-web-app/presets")
SKILL_DIR = os.path.expanduser("~/.dsh/redteam-skills")

SKILL_CFG = [
    "includeDefaultRoots: false",
    "customSkillDirs:",
    f"  - {SKILL_DIR}",
]

TOOL_CFG = {
    "catalogDescriptionMaxLength": "120",
}
COMPACT_CFG = {
    "thresholdRatio": "0.05",
    "headroomTokens": "4096",
    "retainRatio": "0.02",
    "maxTokens": "4096",
    "auto": "true",
}


def indent_of(line: str) -> int:
    return len(line) - len(line.lstrip(" "))


def block_end(lines, start, indent):
    """Index after the last line belonging to the entry starting at `start`."""
    i = start + 1
    while i < len(lines):
        ln = lines[i]
        if ln.strip() and indent_of(ln) <= indent:
            break
        i += 1
    return i


def find_config(lines, s, e, indent):
    """Return (idx, indent) of the entry's direct `config:` line, or (None, None)."""
    want = indent + 2
    for i in range(s + 1, e):
        ln = lines[i]
        if indent_of(ln) == want and re.match(r"^\s*config:\s*(#.*)?$", ln):
            return i, want
    return None, None


def rebuild_config(lines, s, e, indent, body, keep_existing=None):
    """Replace/insert the entry's config block. `body` is the list of child lines
    (already relative to the config's child indentation)."""
    ci, cind = find_config(lines, s, e, indent)
    if keep_existing is None:
        keep_existing = set()
    else:
        keep_existing = set(keep_existing)
    if ci is not None:
        # find end of config block: next sibling field of the entry
        ce = ci + 1
        while ce < e and (not lines[ce].strip() or indent_of(lines[ce]) > cind):
            ce += 1
        # trim trailing blank lines from the old block
        while ce > ci + 1 and not lines[ce - 1].strip():
            ce -= 1
        old = lines[ci + 1:ce]
        kept = []
        for ln in old:
            if not ln.strip():
                continue
            key = re.match(r"^\s*([A-Za-z0-9_]+):", ln)
            if key and key.group(1) in keep_existing:
                kept.append(ln)
            elif not key and kept and indent_of(ln) > indent_of(kept[-1]):
                kept.append(ln)
        new = [f"{' ' * cind}config:"]
        new += [f"{' ' * (cind + 2)}{x}" if x else "" for x in body]
        new += kept
        lines[ci:ce] = new
        return len(new) - (ce - ci)
    # no config: insert right after the `name:` line (or after id line)
    ins = s + 1
    for i in range(s + 1, e):
        if re.match(r"^\s*name:", lines[i]):
            ins = i + 1
            break
    cind = indent + 2
    new = [f"{' ' * cind}config:"] + [f"{' ' * (cind + 2)}{x}" for x in body]
    lines[ins:ins] = new
    return len(new)


def merge_keyvals(body, desired):
    """Merge `desired` key: value into existing child lines of a config block,
    preserving all other keys (and their nested lines)."""
    out, i = [], 0
    seen = set()
    while i < len(body):
        ln = body[i]
        m = re.match(r"^([A-Za-z0-9_]+):", ln)
        if m and m.group(1) in desired:
            key = m.group(1)
            seen.add(key)
            out.append(f"{key}: {desired[key]}")
            # skip any nested continuation lines
            i += 1
            while i < len(body) and (body[i].startswith(" ") or body[i].startswith("-")):
                i += 1
            continue
        out.append(ln)
        i += 1
    for key, val in desired.items():
        if key not in seen:
            out.append(f"{key}: {val}")
    return out


def patch_file(path, check):
    with open(path, encoding="utf-8") as fh:
        orig = fh.read()
    lines = orig.splitlines()
    changed = False
    for target in ("skill-filesystem", "tool-skill", "compaction-basic"):
        pat = re.compile(rf"^(\s*)- id: {re.escape(target)}\s*$")
        i = 0
        while i < len(lines):
            m = pat.match(lines[i])
            if not m:
                i += 1
                continue
            indent = len(m.group(1))
            e = block_end(lines, i, indent)
            if target == "skill-filesystem":
                rebuild_config(lines, i, e, indent, SKILL_CFG)
                changed = True
            elif target == "tool-skill":
                ci, cind = find_config(lines, i, e, indent)
                body = []
                if ci is not None:
                    ce = ci + 1
                    while ce < e and (not lines[ce].strip() or indent_of(lines[ce]) > cind):
                        ce += 1
                    body = [ln[cind + 2:] for ln in lines[ci + 1:ce] if ln.strip()]
                body = merge_keyvals(body, TOOL_CFG)
                rebuild_config(lines, i, e, indent, body)
                changed = True
            else:
                ci, cind = find_config(lines, i, e, indent)
                body = []
                if ci is not None:
                    ce = ci + 1
                    while ce < e and (not lines[ce].strip() or indent_of(lines[ce]) > cind):
                        ce += 1
                    body = [ln[cind + 2:] for ln in lines[ci + 1:ce] if ln.strip()]
                body = merge_keyvals(body, COMPACT_CFG)
                rebuild_config(lines, i, e, indent, body)
                changed = True
            # recompute block end after edit
            i += 1
    new = "\n".join(lines) + ("\n" if orig.endswith("\n") else "")
    status = "unchanged" if new == orig else "patched"
    if new != orig and not check:
        bak = path + ".costpatch.bak"
        if not os.path.exists(bak):
            shutil.copy2(path, bak)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(new)
    return status


def main():
    check = "--check" in sys.argv
    if not os.path.isdir(PRESETS):
        sys.exit(f"presets dir not found: {PRESETS}")
    if not os.path.isdir(SKILL_DIR):
        sys.exit(f"skill dir not found: {SKILL_DIR}")
    files = sorted(f for f in os.listdir(PRESETS) if f.endswith(".patch.yml"))
    for name in files:
        p = os.path.join(PRESETS, name)
        print(f"{name}: {patch_file(p, check)}")
    print("check-only" if check else "done — restart DeepSeek Harness and open a NEW session")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Scan skills/library/*/SKILL.md and write skills/index.json."""
import json, os, re, sys
try:
    import yaml
except ImportError:
    yaml = None

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "skills")
LIB = os.path.join(ROOT, "library")
OUT = os.path.join(ROOT, "index.json")

def frontmatter(text):
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not m:
        return {}
    raw = m.group(1)
    if yaml is not None:
        try:
            data = yaml.safe_load(raw) or {}
            if isinstance(data, dict):
                return data
        except Exception:
            pass
    out = {}
    key = None
    for line in raw.splitlines():
        if re.match(r"^\s", line):
            if key:
                out[key] = (out.get(key, "") + " " + line.strip()).strip()
            continue
        mm = re.match(r"^([A-Za-z0-9_-]+):\s*(.*)$", line)
        if mm:
            key = mm.group(1)
            out[key] = mm.group(2).strip().strip("'\"")
    return out

entries = []
for folder in sorted(os.listdir(LIB)):
    path = os.path.join(LIB, folder, "SKILL.md")
    if not os.path.isfile(path):
        continue
    with open(path, "r", encoding="utf-8") as fh:
        text = fh.read()
    fm = frontmatter(text)
    desc = str(fm.get("description") or "").strip().replace("\n", " ")
    tags = fm.get("tags") or []
    if isinstance(tags, str):
        tags = [t.strip() for t in tags.split(",") if t.strip()]
    if not tags:
        tags = [w for w in re.findall(r"[a-z0-9-]{3,}", desc.lower())][:12]
    source = "claude-bughunter" if folder.startswith("cbh-") else "anthropic-cybersecurity-skills"
    license_ = "MIT" if source == "claude-bughunter" else "Apache-2.0"
    entries.append({
        "id": folder,
        "name": str(fm.get("name") or folder).strip(),
        "source": source,
        "license": license_,
        "description": desc[:700],
        "tags": list(dict.fromkeys(str(t) for t in tags))[:16],
        "chars": len(text),
        "files": sum(len(fs) for _, _, fs in os.walk(os.path.join(LIB, folder))),
        "path": f"library/{folder}/SKILL.md",
    })
entries.sort(key=lambda e: (e["source"], e["id"]))
with open(OUT, "w", encoding="utf-8") as fh:
    json.dump({"version": 1, "count": len(entries), "skills": entries}, fh, ensure_ascii=False, indent=1)
print(f"indexed {len(entries)} skills -> {OUT} ({os.path.getsize(OUT)} bytes)")

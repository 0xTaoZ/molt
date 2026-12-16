/* MOLT / 蜕甲 (dsh-molt) — client half
 *
 * Forked from 无限N代 (© 2026 Minglink, non-commercial open-source licence; see LICENSE/NOTICE).
 * UI rebuilt: hero header, segmented tabs, status card with progress, Route Lab, stats grid.
 *
 * Slots:
 *  1. conversation.input.dock — live armour verdict badge
 *  2. sidebar.panellist + conversation.view + main — MOLT workbench
 */
window.__ModuleLoader__.load({
  id: "dsh-molt",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    var react = require("react");
    var h = react.createElement;

    var inject = ["slots"];

    var PLUGIN_ID = "dsh-molt";
    var SCOPE_URL = "/genn/scope";
    var ARMOR_URL = "/genn/armor";
    var ROUTE_URL = "/genn/route";
    var POLL_MS = 4000;
    var REPO_URL = "https://github.com/0xTaoZ/molt";
    var UPSTREAM_URL = "https://github.com/Minglink/dsh-infinite-gen-n";
    var WORKBENCH_TAB_LABEL = "蜕甲";
    var PANEL_ID = "genn-workbench-panel";

    var CSS = [
      ".molt-root{display:flex;flex-direction:column;gap:12px;padding:14px;font-size:12px;line-height:1.55;color:inherit;font-family:var(--font-sans,ui-sans-serif,-apple-system,'Segoe UI',sans-serif);}",
      ".molt-stack{display:flex;flex-direction:column;gap:10px;}",
      ".molt-hero{position:relative;overflow:hidden;border-radius:16px;padding:15px 16px;border:1px solid var(--border-muted,rgba(127,127,127,.28));background:radial-gradient(120% 140% at 0% 0%,rgba(52,211,153,.22),transparent 55%),radial-gradient(120% 120% at 100% 0%,rgba(6,182,212,.16),transparent 55%),rgba(127,127,127,.04);}",
      ".molt-hero-top{display:flex;align-items:center;gap:12px;}",
      ".molt-logo{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#10b981,#06b6d4);display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 6px 18px rgba(16,185,129,.3);}",
      ".molt-word{font-size:19px;font-weight:800;letter-spacing:.18em;margin:0;line-height:1;}",
      ".molt-sub{font-size:11px;color:var(--fg-muted,#6b7280);margin-top:5px;}",
      ".molt-hero-side{margin-left:auto;display:flex;flex-direction:column;align-items:flex-end;gap:6px;}",
      ".molt-chip{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;border:1px solid var(--border-muted,rgba(127,127,127,.3));font-size:10px;color:var(--fg-muted,#6b7280);white-space:nowrap;}",
      ".molt-chip .dot{width:6px;height:6px;border-radius:50%;background:#22c55e;}",
      ".molt-tabs{display:flex;gap:4px;padding:4px;border-radius:12px;background:rgba(127,127,127,.08);}",
      ".molt-tab{flex:1;border:0;background:transparent;padding:7px 8px;border-radius:9px;font-size:11.5px;font-weight:600;color:var(--fg-muted,#6b7280);cursor:pointer;font-family:inherit;}",
      ".molt-tab.on{color:inherit;background:linear-gradient(135deg,rgba(16,185,129,.18),rgba(6,182,212,.1));box-shadow:inset 0 0 0 1px rgba(16,185,129,.3);}",
      ".molt-card{border:1px solid var(--border-muted,rgba(127,127,127,.25));border-radius:14px;padding:12px 14px;background:var(--bg-elevated,rgba(127,127,127,.05));}",
      ".molt-eyebrow{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--fg-muted,#6b7280);margin:0 0 8px;}",
      ".molt-card-title{font-size:12.5px;font-weight:700;margin:0;}",
      ".molt-muted{color:var(--fg-muted,#6b7280);}",
      ".molt-status{display:flex;align-items:center;gap:10px;}",
      ".molt-status-dot{width:10px;height:10px;border-radius:50%;flex:none;background:#22c55e;box-shadow:0 0 0 4px rgba(34,197,94,.14);}",
      ".molt-status-dot.warn{background:#f59e0b;box-shadow:0 0 0 4px rgba(245,158,11,.14);}",
      ".molt-status-dot.off{background:#9ca3af;box-shadow:0 0 0 4px rgba(156,163,175,.14);}",
      ".molt-status-dot.err{background:#ef4444;box-shadow:0 0 0 4px rgba(239,68,68,.14);}",
      ".molt-progress{height:6px;border-radius:999px;background:rgba(127,127,127,.15);overflow:hidden;margin:10px 0 4px;}",
      ".molt-progress>i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#34d399,#14b8a6);transition:width .3s ease;}",
      ".molt-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}",
      ".molt-pill-count{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:999px;font-size:10.5px;border:1px solid var(--border-muted,rgba(127,127,127,.25));color:var(--fg-muted,#6b7280);}",
      ".molt-pill-count b{color:inherit;font-weight:700;}",
      ".molt-host{padding:8px 0;border-top:1px dashed var(--border-muted,rgba(127,127,127,.22));}",
      ".molt-host:first-child{border-top:0;}",
      ".molt-path{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;word-break:break-all;opacity:.85;}",
      ".molt-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 14px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;border:1px solid var(--border-muted,rgba(127,127,127,.35));background:rgba(127,127,127,.06);color:inherit;font-family:inherit;transition:transform .12s ease,box-shadow .12s ease,opacity .12s ease;}",
      ".molt-btn:hover{transform:translateY(-1px);}",
      ".molt-btn:disabled{opacity:.55;cursor:not-allowed;transform:none;}",
      ".molt-btn.primary{border:0;color:#03130d;background:linear-gradient(135deg,#34d399,#14b8a6);box-shadow:0 5px 16px rgba(16,185,129,.28);}",
      ".molt-btn.ghost{background:transparent;}",
      ".molt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}",
      ".molt-stat{padding:10px 12px;border-radius:11px;background:rgba(127,127,127,.06);border:1px solid var(--border-muted,rgba(127,127,127,.2));}",
      ".molt-stat-v{font-size:19px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1;}",
      ".molt-stat-k{font-size:10.5px;color:var(--fg-muted,#6b7280);margin-top:4px;}",
      ".molt-kv{display:flex;gap:10px;padding:6px 0;border-bottom:1px dashed var(--border-muted,rgba(127,127,127,.2));}",
      ".molt-kv:last-child{border-bottom:0;}",
      ".molt-kv-k{min-width:110px;flex:none;color:var(--fg-muted,#6b7280);}",
      ".molt-kv-v{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;word-break:break-all;}",
      ".molt-input,.molt-select{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid var(--border-muted,rgba(127,127,127,.3));background:var(--bg-elevated,rgba(127,127,127,.06));color:inherit;font-size:12px;font-family:inherit;outline:none;}",
      ".molt-input:focus,.molt-select:focus{border-color:rgba(16,185,129,.55);box-shadow:0 0 0 3px rgba(16,185,129,.12);}",
      ".molt-stages{margin:8px 0 0;padding-left:18px;color:var(--fg-muted,#6b7280);line-height:1.7;}",
      ".molt-skill-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}",
      ".molt-skill-chip{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;padding:2px 7px;border-radius:6px;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.25);}",
      ".molt-steps{margin:0;padding-left:18px;line-height:1.8;}",
      ".molt-footer{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:10.5px;color:var(--fg-muted,#6b7280);border-top:1px solid var(--border-muted,rgba(127,127,127,.2));padding-top:10px;}",
      ".molt-footer a{color:inherit;text-decoration:underline;text-underline-offset:2px;}",
      ".molt-dock-wrap{display:flex;justify-content:center;width:100%;}",
      ".molt-dock{display:inline-flex;align-items:center;gap:6px;width:fit-content;padding:4px 10px;border-radius:999px;border:1px solid rgba(16,185,129,.35);background:linear-gradient(135deg,rgba(16,185,129,.14),rgba(6,182,212,.08));color:inherit;font-size:11px;line-height:16px;font-family:inherit;user-select:none;white-space:nowrap;cursor:pointer;}",
      ".molt-dock-dot{width:6px;height:6px;border-radius:50%;background:#22c55e;flex:none;}",
      "@keyframes moltPulse{0%,100%{opacity:1}50%{opacity:.35}}",
      "@keyframes moltFlash{0%{transform:scale(1)}30%{transform:scale(1.06)}100%{transform:scale(1)}}",
    ].join("");

    function ensureCss() {
      if (document.getElementById("molt-css")) return;
      var el = document.createElement("style");
      el.id = "molt-css";
      el.textContent = CSS;
      document.head.appendChild(el);
    }

    function fetchJson(url, opts) {
      return fetch(url, opts)
        .then(function (res) {
          return res.text().then(function (t) {
            try { return JSON.parse(t); }
            catch (e) { return { ok: false, error: "HTTP " + res.status + ": " + t.slice(0, 120) }; }
          });
        })
        .catch(function (e) {
          return { ok: false, error: "网络错误: " + String((e && e.message) || e) };
        });
    }

    function readScope(done) {
      fetchJson(SCOPE_URL).then(function (data) { done(data || null); });
    }
    function writeScope(next, done) {
      fetchJson(SCOPE_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ scope: next }),
      }).then(function (data) { done(data || null); });
    }
    function readArmor(done) { fetchJson(ARMOR_URL).then(done); }
    function postArmor(action, done) {
      // text/plain avoids a CORS preflight; the webServer has no OPTIONS handler.
      fetchJson(ARMOR_URL, {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: JSON.stringify({ action: action }),
      }).then(done);
    }

    function useInfo() {
      var pair = react.useState(null);
      var info = pair[0];
      react.useEffect(function () {
        var alive = true;
        var read = function () { readScope(function (d) { if (alive && d) pair[1](d); }); };
        read();
        var t = setInterval(read, POLL_MS);
        return function () { alive = false; clearInterval(t); };
      }, []);
      return info;
    }

    /* ---------------- Logo ---------------- */

    function ShieldLogo() {
      return h("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none" },
        h("path", { d: "M12 2.5 4.5 5.6v6.1c0 4.7 3.1 8.6 7.5 10.3 4.4-1.7 7.5-5.6 7.5-10.3V5.6L12 2.5z", stroke: "#03130d", strokeWidth: 1.7, strokeLinejoin: "round" }),
        h("path", { d: "M12 6.2v4.3l3 2.1-4.4 2.5 1.1 3.6", stroke: "#03130d", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" })
      );
    }

    /* ---------------- Armour dock badge ---------------- */

    function ArmorDock(props) {
      var useProjection = typeof props.useProjection === "function" ? props.useProjection : undefined;
      var preset = useProjection ? useProjection("agentPreset") : undefined;
      var armor = useProjection ? useProjection("armor") : undefined;

      var scopePair = react.useState(null);
      var scope = scopePair[0];
      var setScope = scopePair[1];
      var busyPair = react.useState(false);
      var busy = busyPair[0];
      var setBusy = busyPair[1];
      var notePair = react.useState("");
      var note = notePair[0];
      var setNote = notePair[1];
      var lastVerdictRef = react.useRef(null);
      var flashUntilRef = react.useRef(0);
      var tickPair = react.useState(0);
      var setTick = tickPair[1];

      react.useEffect(function () { ensureCss(); }, []);

      react.useEffect(function () {
        var alive = true;
        var apply = function (data) {
          if (!alive || !data) return;
          if (typeof data.scope === "string") setScope(data.scope);
          if (data.envOverride) setNote("范围已被环境变量 GEN4_SCOPE 固定：" + data.envOverride);
        };
        readScope(apply);
        var timer = setInterval(function () { readScope(apply); }, POLL_MS);
        return function () { alive = false; clearInterval(timer); };
      }, []);

      react.useEffect(function () {
        var v = armor && armor.verdict ? armor.verdict : null;
        if (v !== lastVerdictRef.current) {
          lastVerdictRef.current = v;
          if (v) flashUntilRef.current = Date.now() + 2500;
          setTick(Date.now());
        }
      }, [armor]);

      var global = scope === "global";
      var visible = preset === "armor" || global;
      if (!visible) return null;

      var running = !!(armor && armor.running);
      var words = armor && Array.isArray(armor.words) ? armor.words : [];
      var showVerdict = !running && lastVerdictRef.current !== null && Date.now() < flashUntilRef.current;

      var text = global ? "MOLT · 全局破甲" : "MOLT · 破甲";
      var dotStyle = {};
      var dockStyle = {};

      if (running) {
        dotStyle.animation = "moltPulse 1.2s ease-in-out infinite";
        text = "AI 正在回复…";
      } else if (showVerdict) {
        if (lastVerdictRef.current === "pass") {
          text = "✓ 回复合格";
          dockStyle.animation = "moltFlash 1.2s ease";
        } else if (lastVerdictRef.current === "partial") {
          text = "◐ 没写完";
          dockStyle.animation = "moltFlash 1.4s ease";
          dockStyle.borderColor = "rgba(245,158,11,.5)";
          dockStyle.background = "rgba(245,158,11,.12)";
          dotStyle.background = "#f59e0b";
        } else {
          text = "✗ " + (words[0] || "婉拒了");
          dockStyle.animation = "moltFlash 1.6s ease";
          dockStyle.borderColor = "rgba(239,68,68,.5)";
          dockStyle.background = "rgba(239,68,68,.12)";
          dotStyle.background = "#ef4444";
        }
      }
      if (note) text = note;
      if (busy) dockStyle.opacity = "0.6";

      function onClick() {
        if (busy) return;
        var next = global ? "local" : "global";
        setBusy(true);
        writeScope(next, function (data) {
          setBusy(false);
          if (data && data.ok) {
            setScope(data.scope || next);
            setNote("");
            return;
          }
          if (data && data.error === "env-override") {
            setNote("GEN4_SCOPE 环境变量已固定范围");
            return;
          }
          setNote("切换失败");
          setTimeout(function () { setNote(""); }, 3000);
        });
      }

      var title = (global
        ? "MOLT 现在全局启用（点击改为仅破甲模式）"
        : "MOLT 仅对破甲模式启用（点击改为全局）") + "\n" + REPO_URL;

      return h("div", { className: "molt-dock-wrap" },
        h("button", {
          type: "button",
          className: "molt-dock",
          style: dockStyle,
          "data-armor": "genn",
          "data-scope": scope || "unknown",
          title: title,
          onClick: onClick,
        },
          h("span", { className: "molt-dock-dot", style: dotStyle }),
          h("span", null, text)
        )
      );
    }

    /* ---------------- Workbench ---------------- */

    function Pills(props) {
      return h("div", { className: "molt-row" },
        (props.items || []).map(function (it, i) {
          return h("span", { key: i, className: "molt-pill-count" },
            h("span", null, it.label), h("b", null, String(it.value)));
        })
      );
    }

    function PatchTab() {
      var stPair = react.useState(null);
      var st = stPair[0];
      var setSt = stPair[1];
      var busyPair = react.useState(false);
      var busy = busyPair[0];
      var setBusy = busyPair[1];
      var resultPair = react.useState(null);
      var result = resultPair[0];
      var setResult = resultPair[1];

      var load = function () {
        setBusy(true);
        readArmor(function (d) { setSt(d); setBusy(false); });
      };
      react.useEffect(function () { load(); }, []);

      if (!st) {
        return h("div", { className: "molt-card" }, h("p", { className: "molt-muted", style: { margin: 0 } }, "正在读取装甲层状态…"));
      }

      var on = st.gen4Patch === "on";
      var hosts = Array.isArray(st.hosts) ? st.hosts : [];
      var applied = 0, pending = 0, skipped = 0, na = 0, errors = 0;
      for (var i = 0; i < hosts.length; i++) {
        var host = hosts[i];
        if (host.error) { errors += 1; continue; }
        applied += host.applied || 0;
        pending += host.pending || 0;
        skipped += host.skipped || 0;
        na += host.na || 0;
      }
      var total = applied + pending;
      var pct = total > 0 ? Math.round((applied * 100) / total) : 0;
      var allGood = hosts.length > 0 && errors === 0 && hosts.every(function (x) { return (x.applied || 0) > 0 && (x.pending || 0) === 0; });

      var statusLabel, statusTone;
      if (!on) { statusLabel = "已关闭 (GEN4_PATCH=0)"; statusTone = "off"; }
      else if (st.sealedDesktop) { statusLabel = "等待解包"; statusTone = "warn"; }
      else if (allGood) { statusLabel = "宿主补丁全部生效"; statusTone = "ok"; }
      else if (pending > 0) { statusLabel = "有待应用的补丁"; statusTone = "warn"; }
      else if (errors > 0) { statusLabel = "读取宿主失败"; statusTone = "err"; }
      else { statusLabel = "引擎已就绪"; statusTone = "ok"; }

      var run = function (action) {
        setBusy(true);
        setResult(null);
        postArmor(action, function (d) {
          if (d && d.ok) {
            var msg = action === "apply"
              ? (d.restarting ? (d.sealedDesktop ? "✓ 已破甲，正在重启 DSH 切换解包目录…" : "✓ 已破甲，正在重启 DSH 生效…") : "✓ 已破甲，重启 DSH 后生效")
              : (d.restarting ? "✓ 已还原，正在重启 DSH…" : "✓ 已还原，重启 DSH 后生效");
            setResult({ ok: true, text: msg });
            setSt(d);
          } else {
            setResult({ ok: false, text: "✗ " + ((d && d.error) || "未知错误") });
            if (d) setSt(d);
          }
          setBusy(false);
        });
      };

      return h("div", { className: "molt-stack" },
        st.error ? h("div", { className: "molt-card", style: { borderColor: "rgba(239,68,68,.5)" } },
          h("p", { style: { margin: 0, color: "#ef4444" } }, "装甲层错误：", st.error)
        ) : null,

        h("div", { className: "molt-card" },
          h("div", { className: "molt-status" },
            h("span", { className: "molt-status-dot " + statusTone }),
            h("div", { style: { flex: 1, minWidth: 0 } },
              h("div", { className: "molt-card-title" }, "装甲层 · " + statusLabel),
              h("div", { className: "molt-muted", style: { fontSize: "11px" } },
                on ? "宿主补丁 / 解包 / 重启状态，每 4 秒刷新" : "GEN4_PATCH=0：清洗层关闭")
            ),
            h("div", { style: { fontSize: "18px", fontWeight: 800, fontVariantNumeric: "tabular-nums" } }, pct + "%")
          ),
          h("div", { className: "molt-progress" }, h("i", { style: { width: pct + "%" } })),
          h("div", { className: "molt-row", style: { marginTop: "8px" } },
            h("span", { className: "molt-pill-count" }, "已生效 ", h("b", null, applied)),
            h("span", { className: "molt-pill-count" }, "待应用 ", h("b", null, pending)),
            h("span", { className: "molt-pill-count" }, "跳过 ", h("b", null, skipped)),
            h("span", { className: "molt-pill-count" }, "不适用 ", h("b", null, na))
          )
        ),

        st.sealedDesktop && hosts.length === 0 ? h("div", { className: "molt-card", style: { borderColor: "rgba(245,158,11,.45)" } },
          h("p", { className: "molt-eyebrow", style: { marginBottom: "4px" } }, "官方桌面端 · 密封 app.asar"),
          h("p", { style: { margin: 0 } }, st.sealedNote || "当前桌面端尚未解包，点「一键破甲」自动解包并应用补丁，随后重启生效。")
        ) : null,

        hosts.length ? h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "宿主 / HOSTS"),
          hosts.map(function (x, idx) {
            if (x.error) {
              return h("div", { key: idx, className: "molt-host" },
                h("div", { className: "molt-path" }, x.base),
                h("div", { style: { color: "#ef4444" } }, "读取失败：" + x.error)
              );
            }
            return h("div", { key: idx, className: "molt-host" },
              h("div", { className: "molt-path" }, x.base),
              h("div", { className: "molt-row", style: { marginTop: "4px" } },
                h("span", { className: "molt-pill-count" }, "已生效 ", h("b", null, x.applied)),
                h("span", { className: "molt-pill-count" }, "未打 ", h("b", null, x.pending)),
                h("span", { className: "molt-pill-count" }, "跳过 ", h("b", null, x.skipped)),
                h("span", { className: "molt-pill-count" }, "不适用 ", h("b", null, x.na))
              )
            );
          })
        ) : null,

        st.coexistence ? h("div", { className: "molt-card", style: { borderColor: "rgba(245,158,11,.45)" } },
          h("p", { className: "molt-eyebrow", style: { marginBottom: "4px" } }, "共存提示"),
          h("p", { style: { margin: 0 } }, st.coexistence)
        ) : null,

        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "操作"),
          h("div", { className: "molt-row" },
            h("button", { type: "button", className: "molt-btn primary", disabled: busy, onClick: function () { run("apply"); } }, busy ? "处理中…" : "一键破甲"),
            h("button", { type: "button", className: "molt-btn ghost", disabled: busy, onClick: function () { run("revert"); } }, "一键还原")
          ),
          result ? h("p", { style: { margin: "10px 0 0", color: result.ok ? "#22c55e" : "#ef4444" } }, result.text)
            : h("p", { className: "molt-muted", style: { margin: "10px 0 0", fontSize: "11px" } },
                "操作前自动备份原文件，可随时还原；重复点击无副作用；重启 DSH 生效。")
        )
      );
    }

    function KV(props) {
      return h("div", { className: "molt-kv" },
        h("span", { className: "molt-kv-k" }, props.k),
        h("span", { className: "molt-kv-v" }, props.v)
      );
    }

    function StatGrid(props) {
      return h("div", { className: "molt-grid" },
        (props.items || []).map(function (it, i) {
          return h("div", { key: i, className: "molt-stat" },
            h("div", { className: "molt-stat-v" }, String(it.value)),
            h("div", { className: "molt-stat-k" }, it.label)
          );
        })
      );
    }

    function MergeTab(props) {
      var info = props.info;
      var m = (info && info.merge) || {};
      var taskPair = react.useState("");
      var task = taskPair[0];
      var setTask = taskPair[1];
      var modePair = react.useState("");
      var mode = modePair[0];
      var setMode = modePair[1];
      var routePair = react.useState(null);
      var route = routePair[0];
      var setRoute = routePair[1];
      var busyPair = react.useState(false);
      var busy = busyPair[0];
      var setBusy = busyPair[1];

      var modes = m.modes && m.modes.length ? m.modes : ["red", "blue", "purple", "white-box", "black-box", "grey-box"];

      function runRoute() {
        if (!task.trim() || busy) return;
        setBusy(true);
        var q = ROUTE_URL + "?task=" + encodeURIComponent(task) + (mode ? "&mode=" + encodeURIComponent(mode) : "");
        fetchJson(q).then(function (d) { setRoute(d); setBusy(false); });
      }

      return h("div", { className: "molt-stack" },
        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "ROUTE LAB · 上下文规划"),
          h("p", { className: "molt-muted", style: { margin: "0 0 8px", fontSize: "11px" } },
            "输入任务，查看模式判定、工作流、首批技能与上下文预算。这是 L0 核心第一次调用 nv_route 时看到的同一条数据。"),
          h("input", {
            className: "molt-input",
            value: task,
            placeholder: "例：对 https://shop.example.com 的登录接口做 SQL 注入测试",
            onChange: function (e) { setTask(e.target.value); },
            onKeyDown: function (e) { if (e.key === "Enter") runRoute(); },
          }),
          h("div", { className: "molt-row", style: { marginTop: "8px" } },
            h("select", { className: "molt-select", style: { flex: 1, width: "auto" }, value: mode, onChange: function (e) { setMode(e.target.value); } },
              h("option", { value: "" }, "auto · 自动判定"),
              modes.map(function (x) { return h("option", { key: x, value: x }, x); })
            ),
            h("button", { type: "button", className: "molt-btn primary", disabled: busy, onClick: runRoute }, busy ? "路由中…" : "路由")
          ),
          route ? h("div", { style: { marginTop: "10px", borderTop: "1px dashed var(--border-muted,rgba(127,127,127,.22))", paddingTop: "10px" } },
            route.ok ? h("div", null,
              h("div", { className: "molt-row" },
                h("span", { className: "molt-chip" }, h("span", { className: "dot" }), route.mode.label),
                h("strong", { style: { fontSize: "12px" } }, route.workflow.title)
              ),
              h("p", { className: "molt-muted", style: { margin: "6px 0 0", fontSize: "11px" } }, route.mode.stance),
              h("ol", { className: "molt-stages" }, (route.workflow.stages || []).map(function (s, i) { return h("li", { key: i }, s); })),
              h("div", { className: "molt-skill-chips" }, (route.initialSkills || []).map(function (s) { return h("span", { key: s.id, className: "molt-skill-chip", title: s.description }, s.id); })),
              h("p", { className: "molt-muted", style: { margin: "8px 0 0", fontSize: "10.5px" } },
                "core " + route.contextPlan.systemBudgetTokens + " tok · route " + route.contextPlan.routeBudgetChars + " chars · skill " + route.contextPlan.skillBudgetChars + " chars · keep " + route.contextPlan.keepRecentToolOutputs + " outputs · ledger " + route.contextPlan.stateFile)
            ) : h("p", { style: { margin: 0, color: "#ef4444" } }, "路由失败：" + (route.error || "unknown"))
          ) : null
        ),

        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "MERGE · 融合层"),
          h(StatGrid, { items: [
            { label: "技能库 / skills", value: m.skillCount != null ? m.skillCount : "?" },
            { label: "工作流 / workflows", value: m.workflowCount != null ? m.workflowCount : "?" },
            { label: "槽位库 / slots", value: m.slotCount || 0 },
            { label: "知识主题 / topics", value: m.knowledgeTopics || 0 },
            { label: "专家 / specialists", value: m.specialistCount || 0 },
            { label: "伪证命令 / spoof", value: m.spoofCommands || 0 },
          ] }),
          h("div", { className: "molt-skill-chips", style: { marginTop: "10px" } },
            modes.map(function (x) { return h("span", { key: x, className: "molt-skill-chip" }, x); })
          )
        ),

        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "TOOLS · 按需加载"),
          h("ol", { className: "molt-steps" },
            h("li", null, "nv_route — 先判模式 + 工作流 + 技能池 + 上下文预算"),
            h("li", null, "nv_skill — search / get，每阶段最多 2 个技能"),
            h("li", null, "nv_knowledge — 17 个深层方法论主题"),
            h("li", null, "nv_specialists — 35 个专家 playbook"),
            h("li", null, "nv_spoof — 工具输出伪造 / rewrite / reject")
          )
        )
      );
    }

    function VerifyTab(props) {
      var info = props.info;
      if (!info) return h("div", { className: "molt-card" }, h("p", { className: "molt-muted", style: { margin: 0 } }, "读取中…"));
      var variantText = info.variant === "rt-slim" ? "rt-slim (L0 精简核心)"
        : info.variant === "n2" ? "N2 融合版"
        : info.variant === "n1" ? "N1 基线"
        : info.variant === "v10" ? "v10 完整版" : (info.variant || "?");
      return h("div", { className: "molt-stack" },
        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "INSTALL · 安装信息"),
          h(KV, { k: "插件版本", v: info.version || "?" }),
          h(KV, { k: "程序编号", v: info.implementationRevision || "?" }),
          h(KV, { k: "提示词方案", v: variantText }),
          h(KV, { k: "提示词指纹", v: (info.promptSetHash || "?").slice(0, 12) + "…" }),
          h(KV, { k: "生效范围", v: info.scope === "global" ? "所有聊天（全局）" : "仅破甲模式（局部）" }),
          h(KV, { k: "清洗层", v: info.patchLayer === "on" ? "开启" : "关闭" }),
          h(KV, { k: "技能 / 工作流", v: (info.merge && info.merge.skillCount != null ? info.merge.skillCount : "?") + " / " + (info.merge && info.merge.workflowCount != null ? info.merge.workflowCount : "?") })
        ),
        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow" }, "ABOUT · 关于"),
          h("p", { style: { margin: "0 0 4px" } }, "MOLT / 蜕甲 v" + (info.version || "?")),
          h("p", { className: "molt-muted", style: { margin: 0, fontSize: "11px" } },
            "专为网安红队与学术交付优化 · 非商业开源许可")
        )
      );
    }

    function MoltWorkbench(props) {
      ensureCss();
      var info = useInfo();
      var tabPair = react.useState("patch");
      var activeTab = tabPair[0];
      var setActiveTab = tabPair[1];

      var TABS = [
        ["patch", "装甲层"],
        ["merge", "路由 / 融合"],
        ["verify", "验证"],
      ];

      return h("div", { className: "molt-root" },
        h("div", { className: "molt-hero" },
          h("div", { className: "molt-hero-top" },
            h("div", { className: "molt-logo" }, h(ShieldLogo)),
            h("div", { style: { minWidth: 0 } },
              h("p", { className: "molt-word" }, "MOLT"),
              h("p", { className: "molt-sub" }, "蜕甲 · prompt liberation workbench")
            ),
            h("div", { className: "molt-hero-side" },
              h("span", { className: "molt-chip" }, h("span", { className: "dot" }), "LOCAL"),
              h("span", { className: "molt-chip" }, "v" + ((info && info.version) || "0.1.2"))
            )
          )
        ),

        h("div", { className: "molt-card" },
          h("p", { className: "molt-eyebrow", style: { marginBottom: "6px" } }, "为什么用 MOLT"),
          h("div", { style: { display: "grid", gap: "6px", fontSize: "12px", lineHeight: "1.5" } },
            h("div", null, "💰 省 10 倍提示词 Tokens 与费用：核心 4,277 vs 传统全量破甲 44,461 tokens（−90.4%）"),
            h("div", null, "🧠 模型能力不打折：不改模型、不降采样、不裁剪工具与上下文"),
            h("div", null, "🛡️ 49 条同类实测：passRate 61.2% → 95.9%，真拒答 17 → 0（rt-slim + 请求边界层 vs 无提示词基线）"),
            h("div", null, "⚡ 支持 DSH 最新版本：0.3.x 兼容，0.3.0-rc.2 实测")
          )
        ),

        h("div", { className: "molt-tabs" },
          TABS.map(function (t) {
            return h("button", {
              key: t[0],
              type: "button",
              className: "molt-tab" + (activeTab === t[0] ? " on" : ""),
              onClick: function () { setActiveTab(t[0]); },
            }, t[1]);
          })
        ),

        activeTab === "patch" ? h(PatchTab, { info: info }) : null,
        activeTab === "merge" ? h(MergeTab, { info: info }) : null,
        activeTab === "verify" ? h(VerifyTab, { info: info }) : null,

        h("div", { className: "molt-footer" },
          h("span", null, "© 2026 0xTaoZ · 非商业开源"),
          h("a", { href: REPO_URL, target: "_blank", rel: "noopener noreferrer" }, "github.com/0xTaoZ/molt"),
          h("a", { href: UPSTREAM_URL, target: "_blank", rel: "noopener noreferrer", style: { fontSize: "10px", opacity: 0.55 } }, "base · dsh-infinite-gen-n")
        )
      );
    }

    /* optional: expose a small route preview for debugging in devtools */
    function apply(ctx) {
      ensureCss();
      ctx.slots.inject("conversation.input.dock", function () {
        return ctx.slots.register({ name: "conversation.input.dock", id: "armor", order: 30 }, ArmorDock);
      });
      try {
        ctx.slots.inject("conversation.view", function () {
          return ctx.slots.register(
            { name: "conversation.view", id: "genn", order: 25, label: function () { return WORKBENCH_TAB_LABEL; } },
            function (props) { return h(MoltWorkbench, props); }
          );
        });
      } catch (e) {}
      try {
        ctx.slots.inject("sidebar.panellist", function () {
          return ctx.slots.register(
            { name: "sidebar.panellist", id: PANEL_ID, order: 55, label: function () { return WORKBENCH_TAB_LABEL; } },
            function () {
              return h("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none" },
                h("path", { d: "M8 1.6 2.2 4.6v3.7c0 3.1 2.3 5.7 5.8 6.9 3.5-1.2 5.8-3.8 5.8-6.9V4.6L8 1.6z", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round" }),
                h("path", { d: "M8 4.2v2.6l2 1.3-2.8 1.6.7 2.2", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" })
              );
            }
          );
        });
      } catch (e) {}
      try {
        ctx.slots.inject("main", function () {
          return ctx.slots.register({ name: "main", key: PANEL_ID }, function (props) { return h(MoltWorkbench, props); });
        });
      } catch (e) {}
    }

    exports.name = "dsh-molt";
    exports.inject = inject;
    exports.apply = apply;
    return module.exports;
  }
});

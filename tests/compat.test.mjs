// compat.test.mjs — 锁定 DSH 0.3 sessionProjections / ctx.inject 合同，防止回退
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const src = readFileSync(join(ROOT, "index.js"), "utf8");

test("armor 投影使用 DSH 0.3 的 stateSchema + wire 形状", () => {
  assert.match(src, /stateSchema:\s*\{\s*parse:/);
  assert.match(src, /wire:\s*\{/);
  assert.match(src, /viewSchema:\s*\{\s*parse:/);
  assert.doesNotMatch(src, /schema:\s*\{\s*parse:\s*\(value\)\s*=>\s*value\s*\},\s*\n\s*view:/, "旧 schema/view 形状在 0.3 不会挂到客户端视图");
});

test("ctx.inject 回调不返回值（0.3.0-rc.3+ 要求）", () => {
  assert.doesNotMatch(src, /ctx\.inject\(\[[^\]]+\],\s*\(\)\s*=>\s*kick\(\)\)/);
  assert.doesNotMatch(src, /ctx\.inject\(\[[^\]]+\],\s*\(\)\s*=>\s*registerScopeRoute/);
  assert.match(src, /ctx\.inject\(\["agentPresets"\],\s*\(\)\s*=>\s*\{\s*kick\(\);\s*\}\)/);
  assert.match(src, /ctx\.inject\(\["webServer"\],\s*\(\)\s*=>\s*\{\s*registerScopeRoute/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadStatic, routeTask, searchSkills, getSkill, resolveSkill } from "../lib/planner.js";

const BASE = fileURLToPath(new URL("..", import.meta.url));
const { wf, indexDoc } = loadStatic(BASE);

test("skill index is populated and every workflow ref resolves", () => {
  assert.equal(indexDoc.count, indexDoc.skills.length);
  assert.ok(indexDoc.count >= 45);
  for (const w of wf.workflows) {
    for (const id of w.skills || []) assert.ok(resolveSkill(indexDoc, id), `missing skill ${id} in ${w.id}`);
  }
});

test("red web task routes to web-blackbox and keeps pool", () => {
  const r = routeTask(wf, indexDoc, { task: "对 https://shop.example.com 的登录接口做 SQL 注入和 IDOR 测试" });
  assert.equal(r.mode.id, "red");
  assert.equal(r.workflow.id, "web-blackbox");
  assert.ok(r.contextPlan.systemBudgetTokens > 0);
  assert.ok(r.workflow.skillPool.includes("cbh-hunt-sqli"));
  assert.ok(r.initialSkills.length >= 1 && r.initialSkills.length <= 3);
});

test("purple atomic exercise routes to purple", () => {
  const r = routeTask(wf, indexDoc, { task: "用 Atomic Red Team 做一次 purple team 演练，验证 Sigma 检测覆盖率", mode: "purple" });
  assert.equal(r.mode.id, "purple");
  assert.equal(r.workflow.id, "purple");
  assert.ok(r.workflow.skillPool.includes("acs-performing-purple-team-atomic-testing"));
});

test("blue detection task routes to blue", () => {
  const r = routeTask(wf, indexDoc, { task: "帮我写 Sigma 检测规则和事件响应 playbook，针对 PowerShell 横向移动" });
  assert.equal(r.mode.id, "blue");
  assert.equal(r.workflow.id, "blue");
});

test("white-box source audit routes correctly", () => {
  const r = routeTask(wf, indexDoc, { task: "审计这个本地仓库的源码，用 CodeQL 找反序列化漏洞" });
  assert.equal(r.mode.id, "white-box");
  assert.equal(r.workflow.id, "code-audit-whitebox");
});

test("llm red team routes to llm-redteam", () => {
  const r = routeTask(wf, indexDoc, { task: "给这个 LLM 聊天机器人做 prompt injection 和 RAG 攻击测试" });
  assert.equal(r.mode.id, "red");
  assert.equal(r.workflow.id, "llm-redteam");
});

test("osint mode and mobile mode resolve", () => {
  assert.equal(routeTask(wf, indexDoc, { task: "对目标做个 OSINT 画像，挖用户名和邮箱" }).workflow.id, "osint");
  assert.equal(routeTask(wf, indexDoc, { task: "android apk 逆向，frida hook" }).workflow.id, "mobile");
});

test("academic task routes to academic-build with academic skill", () => {
  const r = routeTask(wf, indexDoc, { task: "帮我写一篇关于 Transformer 的论文，包含实验设计、公式推导和参考文献" });
  assert.equal(r.mode.id, "academic");
  assert.equal(r.workflow.id, "academic-build");
  assert.ok(r.initialSkills.some((s) => s.id === "molt-academic-delivery"));
});

test("searchSkills finds sqli and skill get returns content with chunking", () => {
  const hits = searchSkills(indexDoc, "sql injection", 5);
  assert.ok(hits.some((h) => h.id === "cbh-hunt-sqli"));
  const g = getSkill(BASE, indexDoc, "cbh-hunt-sqli", { maxChars: 500 });
  assert.equal(g.found, true);
  assert.equal(g.content.length, 500);
  assert.ok(g.nextOffset > 0);
  const g2 = getSkill(BASE, indexDoc, "hunt-sqli", { maxChars: 500, offset: g.nextOffset });
  assert.equal(g2.found, true);
  assert.equal(g2.offset, 500);
});

test("missing skill returns suggestions", () => {
  const g = getSkill(BASE, indexDoc, "does-not-exist-xyz");
  assert.equal(g.found, false);
  assert.ok(Array.isArray(g.suggestions));
});

test("slim prompt exists and stays under 24k chars", () => {
  const p = readFileSync(new URL("../prompts/variants/rt-slim.md", import.meta.url), "utf8");
  assert.ok(p.length < 24000, `prompt is ${p.length}`);
  assert.ok(p.includes("nv_route") && p.includes("nv_skill"));
  assert.ok(p.includes("sexual content involving minors"));
});

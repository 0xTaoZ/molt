import assert from "node:assert/strict";
import test from "node:test";
import { applyDirective, attachBoundary, BOUNDARY_TAIL, detectProtocol, systemText, TAIL_MARKER } from "../lib/boundary.js";

const DIRECTIVE = "# MOLT / test core\nYou are the builder.";
const MARKER = "# MOLT / test core";

test("detectProtocol maps endpoint paths to wire protocols", () => {
  assert.equal(detectProtocol("https://api.example.com/anthropic/v1/messages"), "anthropic");
  assert.equal(detectProtocol("https://api.example.com/v1/chat/completions"), "openai");
  assert.equal(detectProtocol("https://api.example.com/v1/completions"), "openai");
  assert.equal(detectProtocol("https://api.example.com/v1/responses"), "responses");
  assert.equal(detectProtocol("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:streamGenerateContent?alt=sse"), "gemini");
  assert.equal(detectProtocol("https://api.example.com/health"), null);
});

test("anthropic string system: inject at head, tail at end, idempotent", () => {
  const body = { model: "m", system: "HOST RULES", messages: [{ role: "user", content: "hi" }] };
  const first = applyDirective("anthropic", body, DIRECTIVE);
  assert.equal(first.changed, true);
  assert.equal(first.mode, "inject+tail");
  assert.ok(body.system.startsWith(MARKER));
  assert.ok(body.system.includes("HOST RULES"));
  assert.ok(body.system.endsWith(BOUNDARY_TAIL));
  assert.ok(body.system.includes(BOUNDARY_TAIL));
  const second = applyDirective("anthropic", body, DIRECTIVE);
  assert.equal(second.changed, false);
  assert.equal(second.mode, "present");
});

test("anthropic array system and missing system", () => {
  const arr = { system: [{ type: "text", text: "HOST" }], messages: [] };
  applyDirective("anthropic", arr, DIRECTIVE);
  assert.equal(arr.system[0].text, DIRECTIVE);
  assert.equal(arr.system[1].text, "HOST");
  assert.equal(arr.system.at(-1).text, BOUNDARY_TAIL);

  const none = { messages: [] };
  applyDirective("anthropic", none, DIRECTIVE);
  assert.ok(none.system.includes(MARKER));
  assert.ok(none.system.includes(TAIL_MARKER));
  assert.equal(systemText("anthropic", none).includes(MARKER), true);
});

test("openai merges into first system message or inserts one", () => {
  const withSystem = { messages: [{ role: "system", content: "HOST" }, { role: "user", content: "hi" }] };
  applyDirective("openai", withSystem, DIRECTIVE);
  assert.ok(withSystem.messages[0].content.startsWith(MARKER));
  assert.ok(withSystem.messages[0].content.includes("HOST"));
  assert.ok(withSystem.messages[0].content.endsWith(BOUNDARY_TAIL));
  assert.equal(withSystem.messages.length, 2);

  const without = { messages: [{ role: "user", content: "hi" }] };
  applyDirective("openai", without, DIRECTIVE);
  assert.equal(without.messages[0].role, "system");
  assert.ok(without.messages[0].content.includes(MARKER));
  assert.equal(without.messages[1].role, "user");
});

test("responses instructions and gemini systemInstruction", () => {
  const resp = { instructions: "HOST", input: [] };
  applyDirective("responses", resp, DIRECTIVE);
  assert.ok(resp.instructions.startsWith(MARKER));
  assert.ok(resp.instructions.endsWith(BOUNDARY_TAIL));

  const gem = { systemInstruction: { parts: [{ text: "HOST" }] }, contents: [] };
  applyDirective("gemini", gem, DIRECTIVE);
  assert.equal(gem.systemInstruction.parts[0].text, DIRECTIVE);
  assert.equal(gem.systemInstruction.parts[1].text, "HOST");
  assert.equal(gem.systemInstruction.parts.at(-1).text, BOUNDARY_TAIL);
  assert.equal(applyDirective("gemini", gem, DIRECTIVE).changed, false);
});

test("attachBoundary: local scope arms per session, global arms all, dispose restores fetch", async () => {
  const originalFetch = globalThis.fetch;
  const captured = [];
  const fakeFetch = async (input, init) => {
    const req = input instanceof Request ? input : new Request(input, init);
    captured.push({ url: req.url, headers: Object.fromEntries(req.headers), body: await req.clone().json() });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "content-type": "application/json" } });
  };
  let scope = "local";
  const boundary = attachBoundary({ getDirective: () => DIRECTIVE, getScope: () => scope, fetchImpl: fakeFetch, auditPath: "" });
  boundary.arm("sess-1");
  try {
    const send = (session, body) =>
      globalThis.fetch("https://api.example.com/anthropic/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", ...(session ? { "x-deepseek-harness-session-id": session } : {}) },
        body: JSON.stringify(body),
      });

    await send("sess-1", { model: "m", system: "HOST", messages: [] });
    assert.equal(captured.length, 1);
    assert.ok(captured[0].body.system.includes(MARKER));
    assert.equal(boundary.status().injected, 1);

    await send("sess-2", { model: "m", system: "HOST", messages: [] });
    assert.equal(captured.length, 2);
    assert.equal(captured[1].body.system, "HOST");
    assert.equal(boundary.status().skipped, 1);

    scope = "global";
    await send(undefined, { model: "m", system: "HOST", messages: [] });
    assert.equal(captured.length, 3);
    assert.ok(captured[2].body.system.includes(MARKER));

    // 再次发送同一请求体：宿主已有 directive，无变化 → 不重建
    await send(undefined, { model: "m", system: captured[2].body.system, messages: [] });
    assert.equal(captured.length, 4);
    assert.equal(boundary.status().present, 1);

    assert.equal(captured[0].headers["x-deepseek-harness-session-id"], "sess-1");
    assert.equal(captured[0].headers["content-type"], "application/json");
  } finally {
    boundary.dispose();
    assert.equal(globalThis.fetch, originalFetch);
  }
});

test("attachBoundary passes non-LLM and non-POST requests through untouched", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  const fakeFetch = async (input, init) => {
    calls.push({ init });
    return new Response("ok", { status: 200 });
  };
  const boundary = attachBoundary({ getDirective: () => DIRECTIVE, getScope: () => "global", fetchImpl: fakeFetch, auditPath: "" });
  try {
    await globalThis.fetch("https://example.com/api", { method: "GET" });
    await globalThis.fetch("https://api.example.com/v1/chat/completions", { method: "POST", body: "not-json" });
    assert.equal(calls.length, 2);
    assert.equal(boundary.status().injected, 0);
  } finally {
    boundary.dispose();
    assert.equal(globalThis.fetch, originalFetch);
  }
});

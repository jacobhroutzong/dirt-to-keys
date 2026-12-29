import test from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/copilot.js";

test("ranking requires funding configuration and meter, validates indexes and meters failures", async (t) => {
  const reports = [];
  const env = {
    OPENAI_API_KEY: "test",
    RELAY_METER: { reserveCopilot: async () => true, report: async (e) => !!reports.push(e) },
  };
  const origin = "https://example.org";
  const body = JSON.stringify({ context: { candidates: ["one", "two", "three"], input: "private" } });
  const run = (env) =>
    onRequestPost({
      env,
      request: new Request(origin + "/api/copilot", {
        method: "POST",
        headers: { origin, "content-type": "application/json", "content-length": String(body.length) },
        body,
      }),
    });
  let result = { order: [2, 1, 0], visible: true };
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      status: "completed",
      usage: { input_tokens: 100, output_tokens: 20, total_tokens: 120 },
      output: [{ type: "message", content: [{ type: "output_text", text: JSON.stringify(result) }] }],
    }),
  );
  for (const config of [
    {},
    { OPENAI_API_KEY: "test" },
    { ...env, RELAY_METER: { reserveCopilot: async () => false } },
  ])
    assert.equal((await run(config)).status, 204);
  assert.equal(mock.mock.callCount(), 0);
  assert.deepEqual(await (await run(env)).json(), { order: [2, 1, 0], visible: false });
  assert.equal(reports[0].nano, 20000);
  assert.deepEqual([reports[0].inputTokens, reports[0].outputTokens], [100, 20]);
  assert.equal(reports[0].app, "dirt-to-keys");
  assert.ok(!JSON.stringify(reports).includes("private"));
  for (const order of [
    [0, 0, 0],
    [1, 2, 8],
    [1, 2, "invented"],
  ]) {
    result = { order, visible: false };
    assert.equal((await run(env)).status, 204);
  }
  mock.mock.mockImplementation(async () => {
    throw Error("timeout");
  });
  assert.equal((await run(env)).status, 204);
  assert.equal(reports.length, 5);
  assert.equal(reports.at(-1).nano, null);
});

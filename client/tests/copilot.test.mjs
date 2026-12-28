import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Node runs the actual curriculum without Vite's static image loader.
registerHooks({
  resolve(specifier, context, next) {
    if (/\.(jpg|webp)$/.test(specifier))
      return { shortCircuit: true, url: "data:text/javascript,export default 'image'" };
    return next(["./curriculum", "./rehab"].includes(specifier) ? specifier + ".ts" : specifier, context);
  },
});
const { copilotContext: pack, flags, priceFlag } = await import("../src/copilotContext.ts");
const summary = (...args) => flags(pack(...args)).join(" ");
test("empty phase, gate progress and target state", () => {
  const blank = summary("new", "land", {});
  assert.match(blank, /inspection checks open/);
  assert.match(blank, /vary by state/);
  assert.doesNotMatch(blank, /contingency|Georgia|Alabama|square foot/);
  const done = Object.fromEntries(pack("new", "land", {}).gates.map((_, i) => ["gate:land:" + i, "1"]));
  assert.doesNotMatch(summary("new", "land", done), /inspection checks open/);
  assert.match(summary("new", "gc", { "mp:state": "AL" }), /Alabama/);
  assert.match(summary("new", "gc", { "mp:state": "Georgia" }), /Georgia/);
  assert.doesNotMatch(summary("new", "gc", { "mp:state": "Texas" }), /Georgia|Alabama/);
});
test("phase-specific progress without names or notes", () => {
  const p = pack("new", "framing", {
    "quiz-misses:framing": "0",
    "mp:sub:framing:backup:name": "private",
    "decision:framing": "sub",
    "mp:binder:1:co": "1",
    "note:framing": "private",
    "gc:subs:license": "1",
  });
  assert.equal(p.weak.length, 1);
  assert.equal(p.binders[0], 1);
  assert.match(flags(p).join(" "), /1\/3 filled/);
  assert.ok(p.prerequisite);
  assert.ok(!JSON.stringify(p).includes("private"));
});
test("estimate gaps, contingency and sequence", () => {
  const items = { "est:verdict:flooring": "repair", "est:unit:flooring": "0", "est:contingency": "0" };
  const s = summary("rehab", "r-scope", items);
  for (const term of [
    "positive quantity",
    "unit price",
    "positive contingency",
    "explicit verdict",
    "Dry-in",
  ])
    assert.ok(s.includes(term));
  assert.doesNotMatch(
    summary("rehab", "r-scope", { ...items, "gc:r-sequence:dryin": "1" }),
    /Dry-in is unchecked/,
  );
  assert.doesNotMatch(summary("new", "land", items), /quantity/);
});
test("split and worksheet defaults, price ranges only if provided", () => {
  const s = summary("new", "foundation", { "budget:pct:foundation": "2" });
  for (const term of ["sample 10%", "92%", "defaults to 10%", "soft costs"]) assert.ok(s.includes(term));
  assert.equal(priceFlag({ label: "x", price: 1 }), undefined);
  for (const price of [1, 5]) assert.match(priceFlag({ label: "x", price, range: [2, 4] }), /outside/);
});

const { briefing } = await import("../src/copilotContext.ts");
const { PHASES } = await import("../src/curriculum.ts");
const { REHAB_PHASES } = await import("../src/rehab.ts");
test("three linked, verbatim points for all lesson completion subsets across both tracks", () => {
  for (const phase of [...PHASES, ...REHAB_PHASES]) {
    for (let mask = 0; mask < 2 ** phase.lessons.length; mask++) {
      const items = Object.fromEntries(
        phase.lessons.map((l, i) => ["lesson:" + l.id, String((mask >> i) & 1)]),
      );
      const p = pack(PHASES.includes(phase) ? "new" : "rehab", phase.id, items);
      const b = briefing(p);
      assert.equal(new Set(b.candidates.slice(0, 3).map((c) => c.text)).size, 3, phase.id);
      for (const c of b.candidates) {
        assert.ok(phase.lessons.find((l) => l.id === c.lesson).takeaways.includes(c.text));
        assert.ok(b.review || items["lesson:" + c.lesson] === "0");
      }
      assert.ok(b.action);
    }
  }
});
test("description ranks local evidence and unsupported questions point to reading", () => {
  const p = pack("new", "foundation", {});
  assert.match(briefing(p, "checking rebar").candidates[0].text, /Rebar/);
  assert.equal(briefing(p, "Can I use lunar rebar?").closest.id, "foundation-concrete");
});
test("open pour gate, saved checklist and missed quiz determine priorities", () => {
  const p = pack("new", "foundation", { "gc:estimating:takeoff": "1" });
  assert.ok(p.checklist[0].done);
  const b = briefing(p, "before pouring");
  assert.ok(b.candidates.slice(0, 3).some((c) => c.text.includes("Rebar")));
  assert.match(b.action, /inspector/);
  assert.doesNotMatch(b.flags.join(" "), /Quantity takeoff/);
  assert.match(briefing(pack("new", "foundation", { "quiz-misses:foundation": "0" })).action, /retake/);
});

test("dry-in risk does not require an estimate", () => {
  assert.match(summary("new", "finishes", {}), /Dry-in is unchecked/);
  assert.doesNotMatch(summary("new", "finishes", {}), /sample|defaults to/);
});

import test from "node:test";
import assert from "node:assert/strict";
import {registerHooks} from "node:module";

// Node runs the actual curriculum without Vite's static image loader.
registerHooks({
  resolve(specifier, context, next) {
    if (/\.(jpg|webp)$/.test(specifier)) return {shortCircuit:true,url:"data:text/javascript,export default 'image'"};
    return next(["./curriculum","./rehab"].includes(specifier) ? specifier+".ts" : specifier,context);
  }
});
const {copilotContext: pack, flags, priceFlag} = await import("../src/copilot.ts");
const summary = (...args) => flags(pack(...args)).join(" ");
test("empty phase, gate progress and target state",()=>{
  const blank = summary("new","land",{});
  assert.match(blank,/inspection checks open/);
  assert.match(blank,/vary by state/);
  assert.doesNotMatch(blank,/contingency|Georgia|Alabama|square foot/);
  const done = Object.fromEntries(pack("new","land",{}).gates.map((_,i)=>["gate:land:"+i,"1"]));
  assert.doesNotMatch(summary("new","land",done),/inspection checks open/);
  assert.match(summary("new","gc",{"mp:state":"AL"}),/Alabama/);
  assert.match(summary("new","gc",{"mp:state":"Georgia"}),/Georgia/);
  assert.doesNotMatch(summary("new","gc",{"mp:state":"Texas"}),/Georgia|Alabama/);
});
test("phase-specific progress without names or notes",()=>{
  const p=pack("new","framing",{"quiz-misses:framing":"0","mp:sub:framing:backup:name":"private",
    "decision:framing":"sub","mp:binder:1:co":"1","note:framing":"private","gc:subs:license":"1"});
  assert.equal(p.weak.length,1);
  assert.equal(p.binders[0],1);
  assert.match(flags(p).join(" "),/1\/3 filled/);
  assert.ok(p.prerequisite);
  assert.ok(!JSON.stringify(p).includes("private"));
});
test("estimate gaps, contingency and sequence",()=>{
  const items={"est:verdict:flooring":"repair","est:unit:flooring":"0","est:contingency":"0"};
  const s=summary("rehab","r-scope",items);
  for(const term of ["positive quantity","unit price","positive contingency","explicit verdict","Dry-in"]) assert.ok(s.includes(term));
  assert.doesNotMatch(summary("rehab","r-scope",{...items,"gc:r-sequence:dryin":"1"}),/Dry-in is unchecked/);
  assert.doesNotMatch(summary("new","land",items),/quantity/);
});
test("split and worksheet defaults, price ranges only if provided",()=>{
  const s=summary("new","foundation",{"budget:pct:foundation":"2"});
  for (const term of ["sample 10%","92%","defaults to 10%","soft costs"]) assert.ok(s.includes(term));
  assert.equal(priceFlag({label:"x",price:1}),undefined);
  for(const price of [1,5]) assert.match(priceFlag({label:"x",price,range:[2,4]}),/outside/);
});

import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {inspectPlan,compilePlan,revealAmount} from "../library/visual-intelligence/semantic-timeline.mjs";
const fixture=()=>JSON.parse(readFileSync(new URL("../visual-intelligence/examples/semantic-example.json",import.meta.url),"utf8"));
const codes=p=>inspectPlan(p).errors.map(e=>e.code);
test("valid plan and state persists independent of frame order",()=>{
 const p=fixture(),c=compilePlan(p);assert.equal(c.report.valid,true);assert.equal(c.report.finalApproved,false);
 const states=Array.from({length:p.frames},(_,f)=>c.frameAt(f));
 for(let f=p.frames-1;f>=0;f--)assert.deepEqual(c.frameAt(f),states[f]);
 assert.equal(c.frameAt(35).state.valve,"closed");assert.equal(c.frameAt(36).state.valve,"open");
 assert.equal(c.frameAt(63).state.level,1);assert.equal(c.frameAt(119).state.level,1);
 assert.equal(c.frameAt(94).focus,"gauge");assert.deepEqual(c.frameAt(94).revealed,["E4"]);
 assert.throws(()=>c.frameAt(120));p.events[1].change.to="mutated";assert.equal(c.frameAt(36).state.valve,"open");
});
test("missing information, spoilers and broken causality block",()=>{
 let p=fixture();p.cues.push({id:"missing",start:1,end:10,meaning:"forgotten"});assert.ok(codes(p).includes("UNMAPPED_INFORMATION"));
 p=fixture();p.cues[1].start=40;assert.ok(codes(p).includes("REVEAL_OUTSIDE_CUE"));p.cues[1].timingReason="Justified pre-reveal";assert.ok(inspectPlan(p).warnings.some(w=>w.code==="TIMING_EXCEPTION"));
 p=fixture();p.events[2].after=["E4"];assert.ok(codes(p).includes("CAUSAL_ORDER"));
 p=fixture();p.events[3].setup="unknown";assert.ok(codes(p).includes("CAUSAL_ORDER"));
});
test("wrong before state, missing focus, gaps and invalid intervals block",()=>{
 let p=fixture();p.events[2].change.from=2;assert.ok(codes(p).includes("STATE_CONTINUITY"));
 p=fixture();p.beats[1].focus="missing";assert.ok(codes(p).includes("FOCUS_NOT_READABLE_IN_BEAT"));
 p=fixture();p.beats[1].start=31;assert.ok(codes(p).includes("BEAT"));
 p=fixture();p.events[1].readUntil=61;assert.ok(codes(p).includes("EVENT"));
});
test("optional reveal timing respects readable window and exit",()=>{
 const e=fixture().events[1];assert.equal(revealAmount(e,35),0);assert.equal(revealAmount(e,36),0);
 assert.equal(revealAmount(e,42),1);assert.equal(revealAmount(e,57),1);assert.equal(revealAmount(e,60),0);
 assert.equal(revealAmount(e,59,{exitFrames:2}),.5);assert.throws(()=>revealAmount(e,40,{enterFrames:22}));
});
test("warnings do not masquerade as pixel-level inspection",()=>{
 const p=fixture();p.events[0].method="overlay";const r=inspectPlan(p);assert.equal(r.valid,true);assert.equal(r.scope,"declared-plan-only");assert.ok(r.warnings.some(w=>w.code==="TEXT_ONLY_INFORMATION"));
});

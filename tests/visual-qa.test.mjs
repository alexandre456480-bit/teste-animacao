import {test} from "node:test";
import assert from "node:assert/strict";
import {audit,inspectFrame,inspectTemporal,intersect} from "../library/visual-qa/audit.mjs";
import {proposeReposition} from "../library/visual-qa/correction.mjs";
import {viewport,cleanFrame,manifest,occluded} from "./visual-regressions/synthetic.mjs";
const codes=issues=>issues.map(i=>i.code);
test("clean frame; geometry and approval boundary",()=>{
 assert.equal(intersect({x:0,y:0,w:5,h:5},{x:5,y:0,w:2,h:2}).w,0);
 const r=audit(manifest([cleanFrame()]));assert.equal(r.issues.length,0);assert.equal(r.metadataClear,true);assert.equal(r.finalApproved,false);
});
test("occlusion and intentional overlap",()=>{
 const f=occluded();assert.ok(codes(inspectFrame(f,viewport)).includes("OCCLUSION"));
 f.allowedOverlaps=[{a:"hero",b:"crate",reason:"intentional reveal"}];assert.ok(!codes(inspectFrame(f,viewport)).includes("OCCLUSION"));
 f.allowedOverlaps=[];f.elements[3].z=1;assert.ok(codes(inspectFrame(f,viewport)).includes("LAYER_AMBIGUITY"));
});
test("clipping and unsafe caption",()=>{
 const f=cleanFrame();f.elements[2].box.y=625;const c=codes(inspectFrame(f,viewport));assert.ok(c.includes("CLIPPING"));assert.ok(c.includes("UNSAFE_TEXT"));
});
test("anchors, depth, missing elements",()=>{
 const f=cleanFrame();f.elements[1].anchors.grip.x+=20;f.elements[1].z=0;let c=codes(inspectFrame(f,viewport));assert.ok(c.includes("ANCHOR_GAP"));assert.ok(c.includes("DEPTH_ORDER"));
 f.elements[1].visible=false;c=codes(inspectFrame(f,viewport));assert.ok(c.includes("MISSING_ELEMENT"));assert.ok(c.includes("CONTACT_MISSING"));
});
test("temporal jumps and cut exemption",()=>{
 const f=cleanFrame(),g=cleanFrame(1);g.elements[0].box.x=250;g.elements[0].box.w=180;g.elements[0].identity="red";
 const c=codes(inspectTemporal(f,g,viewport));for(const k of ["POSITION_JUMP","SCALE_JUMP","IDENTITY_CHANGE"])assert.ok(c.includes(k));
 g.shot="S02";assert.equal(inspectTemporal(f,g,viewport).length,0);
});
test("coverage, malformed metadata and empty state",()=>{
 const f=cleanFrame();assert.ok(codes(audit({...manifest([f]),frameCount:2}).issues).includes("FRAME_COUNT"));
 assert.ok(codes(audit(manifest([cleanFrame(1)])).issues).includes("FRAME_COVERAGE"));
 assert.ok(codes(inspectFrame({...f,contacts:{}},viewport)).includes("FRAME_SCHEMA"));
 assert.ok(codes(inspectFrame({...f,elements:[],expected:[]},viewport)).includes("EMPTY_METADATA"));
 f.elements[0].box.x=NaN;assert.ok(codes(inspectFrame(f,viewport)).includes("ELEMENT_SCHEMA"));
});
test("candidate correction is nonmutating and rejects anchored props",()=>{
 const f=occluded(),before=JSON.stringify(f);const r=proposeReposition(f,viewport,"crate");assert.equal(r.accepted,true);assert.equal(JSON.stringify(f),before);assert.equal(r.after.length,0);assert.equal(r.kind,"candidate-only");
 f.elements[1].movableForQA=true;assert.equal(proposeReposition(f,viewport,"cup").accepted,false);
});
test("caption correction; do not hide unexpected failures",()=>{
 const f=cleanFrame();f.elements[2].box.y=625;const r=proposeReposition(f,viewport,"caption");assert.equal(r.accepted,true);assert.equal(r.after.length,0);
 f.elements[2].box.w=500;assert.equal(proposeReposition(f,viewport,"caption").accepted,false);
});

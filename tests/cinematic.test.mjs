import {test} from "node:test";
import assert from "node:assert/strict";
import {ease,keyframes,motion,camera,project,transition,PALETTES,paletteBetween,CRITERIA,scoreReview,reviewTimeline} from "../library/cinematic/direction.mjs";
test("easing, keyframes and input guards",()=>{
  for(const k of ["linear","smooth","inQuad","outQuad","inOutCubic","outBack"]){assert.ok(Math.abs(ease(k,0))<1e-10);assert.ok(Math.abs(ease(k,1)-1)<1e-10);}
  assert.equal(ease("smooth",.5),.5);
  assert.equal(keyframes([{at:0,value:0},{at:.5,value:10},{at:1,value:20}],.5),10);
  assert.throws(()=>keyframes([{at:0,value:0},{at:0,value:1},{at:1,value:2}],.5));
  assert.throws(()=>ease("missing",.5));assert.throws(()=>ease("smooth",NaN));
});
test("seven motion presets, finite deterministic poses and endpoints",()=>{
  for(const name of ["linear","ease","anticipate","bounce","impact","followThrough","reveal"])for(let i=0;i<=120;i++){
    const t=i/120,p=motion(name,t,2);assert.deepEqual(p,motion(name,t,2));assert.ok(Object.values(p).every(Number.isFinite));assert.ok(p.scaleX>0&&p.scaleY>0);
  }
  assert.equal(motion("anticipate",.23).x,-12);assert.equal(motion("anticipate",1).x,80);
  assert.equal(motion("bounce",1).y,0);assert.equal(motion("followThrough",1).secondary,0);
  assert.throws(()=>motion("missing",.5));assert.throws(()=>motion("ease",.5,-1));
});
test("camera focus and parallax",()=>{
  const c=camera({from:"wide",to:"close",start:{x:180,y:320},end:{x:100,y:200},progress:1});
  assert.equal(c.zoom,1.6);assert.deepEqual(project({x:100,y:200},c),{x:180,y:320,scale:1.6});
  assert.deepEqual(project({x:100,y:200},c,{depth:0}),{x:100,y:200,scale:1});
  assert.throws(()=>camera({from:"missing"}));assert.throws(()=>project({x:1,y:1},c,{depth:-1}));
});
test("transitions and color endpoints",()=>{
  for(const n of ["cut","dissolve","slide","wipe"])for(let i=0;i<=60;i++)assert.ok(Object.values(transition(n,i/60)).every(Number.isFinite));
  assert.equal(transition("dissolve",.5).inOpacity,.5);assert.equal(transition("slide",1).outX,-1);
  assert.equal(transition("wipe",0).reveal,0);assert.equal(transition("wipe",1).reveal,1);
  assert.deepEqual(paletteBetween("danger","comfort",0),PALETTES.danger);
  assert.deepEqual(paletteBetween("danger","comfort",1),PALETTES.comfort);
  assert.ok(paletteBetween("danger","comfort",.5).every(c=>/^#[0-9A-F]{6}$/.test(c)));
});
test("review score requires evidence gates and complete scores",()=>{
  const scores=Object.fromEntries(Object.keys(CRITERIA).map(k=>[k,8]));
  const gates=Object.fromEntries(["accuracy","rights","continuity","legibility","sync","render"].map(k=>[k,true]));
  assert.equal(scoreReview(scores,gates).score,80);assert.equal(scoreReview(scores,gates).approved,true);
  assert.equal(scoreReview(scores,{...gates,render:false}).approved,false);assert.equal(scoreReview({},gates).score,null);
  assert.equal(scoreReview({...scores,hook:11},gates).approved,false);
});
test("timeline coverage and editorial warnings",()=>{
  const a={id:"a",start:0,end:150,density:"quiet",intent:"explain",progress:true};
  const b={id:"b",start:150,end:180,density:"impact",intent:"payoff",progress:true};
  const r=reviewTimeline([a,b],{frames:180});assert.equal(r.valid,true);assert.equal(r.warnings.length,1);
  assert.equal(reviewTimeline([{...a,holdReason:"intentional"},b],{frames:180}).warnings.length,0);
  for(const bad of [{...b,start:151},{...b,id:"a"},{...b,density:"wrong"},{...b,intent:""}])assert.equal(reviewTimeline([a,bad],{frames:180}).valid,false);
  assert.equal(reviewTimeline([a],{frames:180}).valid,false);
});

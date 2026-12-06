import {test} from "node:test";
import assert from "node:assert/strict";
import {V,camera,project,projectPolygon,box,lightDirection,groundProjection,shadowPolygon,normal} from "../library/environment/spatial.mjs";
import {MATERIALS,MOODS,shade} from "../library/environment/materials.mjs";
import {makeWorld,PRESETS} from "../library/environment/presets.mjs";
import {renderEnvironment,projectActor} from "../library/environment/compositor.mjs";
import {inspectEnvironment} from "../library/environment/qa.mjs";
test("perspective, camera and clipping",()=>{
 const c=camera({eye:V(0,0,0),target:V(0,0,1)});
 assert.equal(project(V(0,0,5),c).x,180);assert.equal(project(V(0,0,5),c).y,320);
 assert.ok(project(V(1,0,4),c).x>project(V(1,0,8),c).x);
 assert.equal(project(V(0,0,-1),c),null);
 const p=projectPolygon([V(-1,0,-1),V(1,0,1),V(1,1,1),V(-1,1,-1)],c);
 assert.ok(p.points.every(q=>Number.isFinite(q.x)&&Number.isFinite(q.y)));
});
test("shadow lands on ground and points away from source",()=>{
 const light=lightDirection(90,45),q=groundProjection(V(0,2,0),light);
 assert.ok(Math.abs(q.y)<1e-9);assert.ok(Math.abs(q.x+2)<1e-9);
 const b=box({x:0,z:5,w:1,h:2,d:1});const s=shadowPolygon(b.vertices,light);
 assert.ok(s.length>=4&&s.every(p=>Math.abs(p.y)<1e-9));
 assert.ok(Math.min(...s.map(p=>p.x))<0);
 assert.ok(Math.abs(groundProjection(V(0,2,0),lightDirection(90,20)).x)>Math.abs(q.x));
});
test("surface orientation and lighting",()=>{
 const b=box();assert.equal(normal(b.faces[0]).z,-1);assert.equal(normal(b.faces[4]).y,1);
 assert.ok(Object.keys(MATERIALS).length>=9);
 const day=shade("#B78659",V(0,1,0),MOODS.day),night=shade("#B78659",V(0,1,0),MOODS.night);
 assert.ok(day!==night&&/^#[0-9a-f]{6}$/i.test(day));
});
test("four worlds, mood changes, deterministic SVG and actor grounding",()=>{
 for(const name of PRESETS){
  const w=makeWorld(name);assert.equal(inspectEnvironment(w).clear,true);
  for(const mood of Object.keys(MOODS)){
   const a=renderEnvironment(w,{mood,time:.25}),b=renderEnvironment(w,{mood,time:.25});
   assert.equal(a.svg,b.svg);assert.ok(a.svg.startsWith("<svg"));assert.ok(!/NaN|Infinity|undefined/.test(a.svg));
   assert.ok(a.stats.faces>0&&a.stats.shadowPolygons>0&&a.actors.length===1);
   const p=projectActor(w.actors[0],w.camera);assert.ok(Math.abs(p.y+p.h-p.foot.y)<1e-7);
  }
 }
});
test("spatial QA detects unsupported mesh, floating actor and bad light",()=>{
 const w=makeWorld("road");w.meshes.push(box({id:"floating",y:2,z:5}));w.actors[0].position.y=.5;
 const q=inspectEnvironment(w,{elevation:0});const codes=q.issues.map(x=>x.code);
 for(const k of ["ENV_FLOATING","ENV_CONTACT","ENV_LIGHT"])assert.ok(codes.includes(k));
 assert.equal(q.clear,false);assert.equal(q.finalApproved,false);
});
test("camera, weather and shadow changes remain deterministic",()=>{
 const w=makeWorld("road"),a=renderEnvironment(w,{mood:"storm",time:0}),b=renderEnvironment(w,{mood:"storm",time:1});
 assert.ok(a.svg!==b.svg);assert.ok(renderEnvironment(w,{azimuth:75,elevation:20}).svg!==renderEnvironment(w).svg);
 const c=camera({eye:V(2,2.6,-5),target:V(0,1,8)});assert.ok(renderEnvironment(w,{camera:c,focusDepth:9}).svg!==renderEnvironment(w).svg);
});

import {test} from "node:test";
import {readFileSync,readdirSync} from "node:fs";
import assert from "node:assert/strict";
import {SHOTS,FRAME_COUNT,FPS,shotAt,validateShots,evaluatePose,evaluateCamera,meshBuffers} from "../production/timeline.mjs";
import {makeWorld,PRESETS} from "../library/environment/presets.mjs";
test("exact timeline coverage, no gaps or overlaps",()=>{
 assert.equal(validateShots(SHOTS,FRAME_COUNT),true);
 for(let f=0;f<FRAME_COUNT;f++){const s=shotAt(f);assert.ok(f>=s.start&&f<s.end);assert.ok(s.progress>=0&&s.progress<=1);}
 assert.throws(()=>shotAt(FRAME_COUNT));assert.throws(()=>validateShots([{...SHOTS[0],start:1}],75));
 assert.equal(shotAt(74).id,"S01");assert.equal(shotAt(75).id,"S02");
});
test("poses and camera independent of execution order",()=>{
 const samples=[...Array(FRAME_COUNT)].map((_,i)=>[evaluatePose(i),evaluateCamera(i)]);
 for(let f=FRAME_COUNT-1;f>=0;f--){assert.deepEqual([evaluatePose(f),evaluateCamera(f)],samples[f]);assert.ok(samples[f][1].eye.every(Number.isFinite));assert.ok(samples[f][0].gesture>=0&&samples[f][0].gesture<=1);}
 assert.equal(evaluatePose(0).gesture,0);assert.ok(evaluatePose(105).gesture>.9);assert.equal(evaluatePose(239).gesture,0);
});
test("triangulate all four preserved spatial layouts in Three coordinates",()=>{
 for(const name of PRESETS){const w=makeWorld(name);for(const m of [w.ground,...w.decals,...w.meshes]){const b=meshBuffers(m.faces);assert.ok(b.positions.length>0&&b.positions.length%9===0);assert.equal(b.uvs.length,b.positions.length/3*2);assert.ok(b.positions.every(Number.isFinite));assert.ok(b.uvs.every(Number.isFinite));}}
});
test("reflection reverses winding and preserves upward normals",()=>{
 const b=meshBuffers([[{x:0,y:0,z:0},{x:0,y:0,z:1},{x:1,y:0,z:1},{x:1,y:0,z:0}]]);
 const p=b.positions,u=[p[3]-p[0],p[4]-p[1],p[5]-p[2]],v=[p[6]-p[0],p[7]-p[1],p[8]-p[2]];
 assert.ok(u[2]*v[0]-u[0]*v[2]>0);
});

test("new production imports official renderer and excludes legacy video path",()=>{
 const root=new URL("../production/",import.meta.url);
 const files=readdirSync(root).filter(f=>/\.(jsx|mjs)$/.test(f));
 const src=files.map(f=>readFileSync(new URL(f,root),"utf8")).join("\n");
 assert.ok(src.includes('from "@remotion/three"')&&src.includes("<ThreeCanvas")&&src.includes("useCurrentFrame()"));
 assert.ok(!/environment\/compositor\.mjs|requestAnimationFrame\s*\(|Math\.random\s*\(|\buseFrame\s*\(/.test(src));
 const pkg=JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8"));
 assert.equal(pkg.dependencies.remotion,pkg.dependencies["@remotion/three"]);
 assert.equal(pkg.dependencies.remotion,pkg.dependencies["@remotion/cli"]);
});

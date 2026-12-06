// Pure, deterministic contract shared by Studio, render and QA.
export const FPS=30,WIDTH=1080,HEIGHT=1920;
export const SHOTS=Object.freeze([
 {id:"S01",start:0,end:75,world:"road",mood:"day",intent:"orientar e revelar personagem",camera:"wide"},
 {id:"S02",start:75,end:150,world:"road",mood:"day",intent:"reação e gesto",camera:"medium"},
 {id:"S03",start:150,end:240,world:"road",mood:"sunset",intent:"mudança de atmosfera",camera:"wide"}
].map(Object.freeze));
export const FRAME_COUNT=240;
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
export const mix=(a,b,t)=>a+(b-a)*t;
export function validateShots(shots,count){
 if(!Array.isArray(shots)||!Number.isInteger(count)||count<=0)throw new TypeError("invalid timeline");
 let cursor=0;const ids=new Set();
 for(const s of shots){if(!s||typeof s.id!=="string"||!s.id||ids.has(s.id)||s.start!==cursor||!Number.isInteger(s.end)||s.end<=s.start||s.end>count||!s.intent)throw Error("invalid shot "+s?.id);ids.add(s.id);cursor=s.end;}
 if(cursor!==count)throw Error("incomplete timeline");return true;
}
export function shotAt(frame,shots=SHOTS,count=FRAME_COUNT){
 if(!Number.isInteger(frame)||frame<0||frame>=count)throw new RangeError("frame outside composition");
 const s=shots.find(s=>frame>=s.start&&frame<s.end);if(!s)throw Error("uncovered frame");
 return {...s,localFrame:frame-s.start,progress:(frame-s.start)/Math.max(1,s.end-s.start-1)};
}
export function evaluatePose(frame,fps=FPS){
 if(!Number.isInteger(frame)||frame<0||!Number.isFinite(fps)||fps<=0)throw new RangeError("invalid pose frame");
 const t=frame/fps,gesture=smooth((t-2.65)/.45)*(1-smooth((t-4.25)/.5)),blink=Math.abs((t%3.2)-1.7)<.065;
 return {gesture,blink,headTilt:-.065*gesture,breath:Math.sin(t*2.8)*.008,expression:gesture>.35?"curious":"neutral"};
}
export function evaluateCamera(frame){
 const shot=shotAt(frame),u=smooth(shot.progress);
 const a=shot.id==="S02"?[.4,1.85,-2.4]:shot.id==="S03"?[1.1,2.5,-6.3]:[1.8,2.4,-6.5];
 const b=shot.id==="S02"?[.15,1.7,-1.9]:shot.id==="S03"?[2.15,2.25,-5.8]:[.7,2.15,-5.7];
 const target=shot.id==="S02"?[2.7,1.1,3.1]:[1.5,1.1,7];
 return {eye:a.map((v,i)=>mix(v,b[i],u)),target,fov:shot.id==="S02"?35:45};
}
// Legacy geometry uses +z forward with x right as seen from -z.
// Reflect x and reverse winding into Three.js's right-handed world.
export function meshBuffers(faces){
 const positions=[],uvs=[];
 for(const f of faces){
  if(!Array.isArray(f)||f.length<3||f.some(p=>![p.x,p.y,p.z].every(Number.isFinite)))throw Error("invalid face");
  const a=f[0],b=f[1],c=f[2],u=[b.x-a.x,b.y-a.y,b.z-a.z],v=[c.x-a.x,c.y-a.y,c.z-a.z];
  const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]].map(Math.abs);
  const axis=n.indexOf(Math.max(...n));if(n[axis]<1e-10)throw Error("degenerate face");
  for(let j=1;j<f.length-1;j++)for(const p of [f[0],f[j+1],f[j]]){
   positions.push(-p.x,p.y,p.z);
   uvs.push(...(axis===1?[-p.x,p.z]:axis===0?[p.z,p.y]:[-p.x,p.y]));
  }
 }
 return {positions,uvs};
}
validateShots(SHOTS,FRAME_COUNT);

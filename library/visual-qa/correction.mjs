// Candidate only. Never mutates input, renderer, asset library or source files.
import {inspectFrame,validBox} from "./audit.mjs";
function shifted(e,dx,dy){
  const move=r=>({...r,x:r.x+dx,y:r.y+dy});
  return {...e,box:move(e.box),...(e.protected?{protected:e.protected.map(move)}:{}),...(e.anchors?{anchors:Object.fromEntries(Object.entries(e.anchors).map(([k,p])=>[k,move(p)]))}:{})};
}
const key=i=>JSON.stringify([i.code,i.ids]);
export function proposeReposition(frame,viewport,id,config={}){
  const element=frame.elements.find(e=>e.id===id);
  if(!element||!element.movableForQA||!validBox(element.box)||!["caption","text","prop"].includes(element.role))return {accepted:false,reason:"Element not explicitly eligible"};
  if((frame.contacts??[]).some(c=>c.a===id||c.b===id)||element.anchors&&Object.keys(element.anchors).length)return {accepted:false,reason:"Anchored element requires source-level correction"};
  const before=inspectFrame(frame,viewport,config);
  const target=before.filter(i=>["CLIPPING","UNSAFE_TEXT","OCCLUSION"].includes(i.code)&& (i.code==="OCCLUSION"?i.ids[1]===id:i.ids.includes(id)));
  if(!target.length)return {accepted:false,reason:"No eligible defect"};
  const region=["caption","text"].includes(element.role)?frame.safeBox??viewport:viewport;
  if(!validBox(region)||element.box.w>region.w||element.box.h>region.h)return {accepted:false,reason:"No fitting region"};
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),b=element.box;
  const candidates=[];
  const push=(x,y)=>candidates.push([clamp(x,region.x,region.x+region.w-b.w),clamp(y,region.y,region.y+region.h-b.h)]);
  push(b.x,b.y);
  for(const t of target){const z=t.details.zone;if(z){push(z.x-b.w-2,b.y);push(z.x+z.w+2,b.y);push(b.x,z.y-b.h-2);push(b.x,z.y+z.h+2);}}
  for(const x of [region.x,region.x+(region.w-b.w)/2,region.x+region.w-b.w])for(const y of [region.y,region.y+(region.h-b.h)/2,region.y+region.h-b.h])push(x,y);
  candidates.sort((a,c)=>Math.hypot(a[0]-b.x,a[1]-b.y)-Math.hypot(c[0]-b.x,c[1]-b.y));
  const oldKeys=new Set(before.map(key)),targetKeys=new Set(target.map(key));
  for(const [x,y] of candidates){
    const dx=x-b.x,dy=y-b.y;if(!dx&&!dy)continue;
    const candidate={...frame,elements:frame.elements.map(e=>e.id===id?shifted(e,dx,dy):e)};
    const after=inspectFrame(candidate,viewport,config);
    if(after.some(i=>!oldKeys.has(key(i))||targetKeys.has(key(i))))continue;
    return {accepted:true,kind:"candidate-only",id,dx,dy,before,after,candidate,requires:["apply to source over coherent shot interval","render again","audit entire timeline","review pixels and continuity"]};
  }
  return {accepted:false,reason:"No candidate clears targeted defects without new detected issues"};
}

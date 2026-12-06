// Visual QA v1 — deterministic metadata inspection, not a pixel/AI vision engine.
const finite = Number.isFinite;
const pair = (a,b) => JSON.stringify([a,b].sort());
const area = r => r.w*r.h;
export function validBox(r) {
  return !!r && [r.x,r.y,r.w,r.h].every(finite) && r.w>0 && r.h>0;
}
export function intersect(a,b) {
  if(!validBox(a)||!validBox(b)) throw new TypeError("invalid box");
  const x=Math.max(a.x,b.x),y=Math.max(a.y,b.y);
  return {x,y,w:Math.max(0,Math.min(a.x+a.w,b.x+b.w)-x),h:Math.max(0,Math.min(a.y+a.h,b.y+b.h)-y)};
}
const validPoint = p => p && finite(p.x)&&finite(p.y);
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
const center = r => ({x:r.x+r.w/2,y:r.y+r.h/2});
const nonempty = s => typeof s==="string" && s.trim().length>0;
const ROLES = new Set(["background","character","prop","effect","caption","text","foreground"]);
const evidence = (frame,code,severity,ids,message,details={})=>({frame,code,severity,ids,message,details});
export const DEFAULTS=Object.freeze({maxOcclusion:.12,maxClip:.03,maxStep:.12,maxScaleRatio:1.4,maxAnchorGap:.012});
function options(config={}){
  const o={...DEFAULTS,...config};
  for(const k of ["maxOcclusion","maxClip","maxStep","maxAnchorGap"])if(!finite(o[k])||o[k]<0||o[k]>1)throw new RangeError(k);
  if(!finite(o.maxScaleRatio)||o.maxScaleRatio<1)throw new RangeError("maxScaleRatio");
  return o;
}
function intentional(list,a,b){
  return Array.isArray(list)&&list.some(e=>e&&pair(e.a,e.b)===pair(a,b)&&nonempty(e.reason));
}
function active(el){return el.visible!==false && (el.opacity??1)>.01;}
function validateViewport(v){if(!validBox(v))throw new RangeError("invalid viewport");}
function inside(r,v){return area(intersect(r,v))/area(r);}
export function inspectFrame(frame,viewport,config={}){
  validateViewport(viewport);const o=options(config),n=frame?.index??null,issues=[];
  const add=(code,severity,ids,msg,d)=>issues.push(evidence(n,code,severity,ids,msg,d));
  if(!frame||!Number.isInteger(n)||n<0||!nonempty(frame.shot)||!Array.isArray(frame.elements)||!Array.isArray(frame.expected)){
    add("FRAME_SCHEMA","P0",[],"Missing frame index, shot, elements or expected IDs");return issues;
  }
  for(const key of ["contacts","depthRules","allowedOverlaps"])if(frame[key]!==undefined&&!Array.isArray(frame[key])){
    add("FRAME_SCHEMA","P0",[],"Invalid "+key);return issues;
  }
  if(frame.safeBox!==undefined&&(!validBox(frame.safeBox)||inside(frame.safeBox,viewport)<1-1e-9)){
    add("FRAME_SCHEMA","P0",[],"Invalid safeBox");return issues;
  }
  const items=new Map(),visible=[];
  for(const e of frame.elements){
    if(!e||!nonempty(e.id)||items.has(e.id)||!ROLES.has(e.role)||!validBox(e.box)||!finite(e.z)|| (e.opacity!==undefined&&(!finite(e.opacity)||e.opacity<0||e.opacity>1)) ||
       (e.protected!==undefined&&(!Array.isArray(e.protected)||e.protected.some(p=>!validBox(p)))) ||
       (e.anchors!==undefined&&(!e.anchors||typeof e.anchors!=="object"||Object.values(e.anchors).some(p=>!validPoint(p))))){
      add("ELEMENT_SCHEMA","P0",[e?.id??"?"],"Invalid element geometry, role, layer, opacity, protected region or anchor");continue;
    }
    items.set(e.id,e);
    if(active(e))visible.push(e);
  }
  if(new Set(frame.expected).size!==frame.expected.length||frame.expected.some(id=>!nonempty(id)))add("FRAME_SCHEMA","P0",[],"Invalid expected ID list");
  for(const id of frame.expected)if(!items.has(id)||!active(items.get(id)))add("MISSING_ELEMENT","P1",[id],"Expected element absent or invisible");
  if(!visible.length&&!nonempty(frame.blankReason))add("EMPTY_METADATA","P0",[],"No visible elements; verify rendered pixels");
  const foreground=visible.filter(e=>e.role!=="background");
  for(const e of foreground){
    if(!nonempty(e.clipReason)){
      const clipped=1-inside(e.box,viewport);
      if(clipped>o.maxClip)add("CLIPPING","P1",[e.id],"Element extends beyond viewport",{clipped});
    }
    if(["caption","text"].includes(e.role)&&frame.safeBox){
      if(inside(e.box,frame.safeBox)<1-1e-9&&!nonempty(e.safeReason))add("UNSAFE_TEXT","P1",[e.id],"Text outside declared safe area");
    }
  }
  for(const target of visible){
    const zones=target.protected??(target.role==="caption"?[target.box]:[]);
    for(const zone of zones)for(const front of visible){
      if(front.id===target.id||front.role==="background"||front.z<target.z||intentional(frame.allowedOverlaps,target.id,front.id))continue;
      const ratio=area(intersect(zone,front.box))/area(zone);
      if(ratio>o.maxOcclusion)add(front.z===target.z?"LAYER_AMBIGUITY":"OCCLUSION","P1",[target.id,front.id],"Front element intersects protected region (AABB estimate)",{ratio,zone});
    }
  }
  for(const c of frame.contacts??[]){
    if(!c||!nonempty(c.a)||!nonempty(c.b)||!nonempty(c.anchorA)||!nonempty(c.anchorB)){
      add("CONTACT_SCHEMA","P0",[],"Invalid contact declaration");continue;
    }
    const a=items.get(c.a),b=items.get(c.b),p=a?.anchors?.[c.anchorA],q=b?.anchors?.[c.anchorB];
    if(!a||!b||!active(a)||!active(b)||!validPoint(p)||!validPoint(q)){add("CONTACT_MISSING","P1",[c.a,c.b],"Required contact or anchor absent");continue;}
    const limit=c.maxGap??o.maxAnchorGap*Math.hypot(viewport.w,viewport.h);
    if(!finite(limit)||limit<0){add("CONTACT_SCHEMA","P0",[c.a,c.b],"Invalid maxGap");continue;}
    const gap=distance(p,q);if(gap>limit)add("ANCHOR_GAP","P1",[c.a,c.b],"Required anchors separated",{gap,limit});
  }
  for(const r of frame.depthRules??[]){
    const a=items.get(r?.behind),b=items.get(r?.front);
    if(!a||!b||!active(a)||!active(b)){add("DEPTH_MISSING","P1",[r?.behind,r?.front],"Required depth relation missing");continue;}
    if(a.z>=b.z)add("DEPTH_ORDER","P1",[a.id,b.id],"Declared back element is not behind front element");
  }
  return issues;
}
export function inspectTemporal(prev,next,viewport,config={}){
  validateViewport(viewport);const o=options(config),issues=[];
  if(!prev||!next||prev.shot!==next.shot||next.index!==prev.index+1||!Array.isArray(prev.elements)||!Array.isArray(next.elements))return issues;
  const old=new Map(prev.elements.filter(e=>e&&validBox(e.box)).map(e=>[e.id,e]));
  for(const e of next.elements){
    const a=old.get(e?.id);
    if(!a||!validBox(e.box)||!active(a)||!active(e)||e.role==="background"||nonempty(e.jumpReason))continue;
    const step=distance(center(a.box),center(e.box))/Math.hypot(viewport.w,viewport.h);
    const ratio=Math.max(e.box.w/a.box.w,a.box.w/e.box.w,e.box.h/a.box.h,a.box.h/e.box.h);
    if(step>o.maxStep)issues.push(evidence(next.index,"POSITION_JUMP","P2",[e.id],"Large screen-space step within shot; inspect motion/camera",{step}));
    if(ratio>o.maxScaleRatio)issues.push(evidence(next.index,"SCALE_JUMP","P2",[e.id],"Abrupt screen-space scale change within shot",{ratio}));
    if(a.identity&&e.identity&&a.identity!==e.identity&&!nonempty(e.identityReason))issues.push(evidence(next.index,"IDENTITY_CHANGE","P1",[e.id],"Declared visual identity changed within shot"));
  }
  return issues;
}
export function audit(manifest,config={}){
  if(!manifest||manifest.version!==1||!Number.isInteger(manifest.frameCount)||manifest.frameCount<1||!finite(manifest.fps)||manifest.fps<=0||!Array.isArray(manifest.frames))throw new TypeError("invalid manifest header");
  validateViewport(manifest.viewport);options(config);
  const issues=[],seen=new Set();let prev=null;
  for(let i=0;i<manifest.frames.length;i++){
    const f=manifest.frames[i];
    if(f?.index!==i||seen.has(f?.index)||i>=manifest.frameCount)issues.push(evidence(i,"FRAME_COVERAGE","P0",[],"Missing, duplicate, extra or out-of-order frame"));
    seen.add(f?.index);
    issues.push(...inspectFrame(f,manifest.viewport,config));
    issues.push(...inspectTemporal(prev,f,manifest.viewport,config));prev=f;
  }
  if(manifest.frames.length!==manifest.frameCount)issues.push(evidence(null,"FRAME_COUNT","P0",[],"Metadata count differs from declared total"));
  const counts={P0:0,P1:0,P2:0,P3:0};for(const i of issues)counts[i.severity]++;
  return {version:1,scope:"metadata-only",declaredFrames:manifest.frameCount,inspectedFrames:manifest.frames.length,fps:manifest.fps,counts,issues,metadataClear:!counts.P0&&!counts.P1,finalApproved:false,requiredReviews:["rendered-media","semantic-visual","audio-sync","editorial"]};
}

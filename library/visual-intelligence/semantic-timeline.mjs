// Semantic visual timeline v1. Pure frame-indexed planning and runtime helpers.
import {reviewTimeline,ease} from "../cinematic/direction.mjs";
export const PATTERNS=Object.freeze(["semantic-animation","just-in-time-reveal","progressive-disclosure","attention-steering","visual-causality","setup-payoff","dynamic-framing","visual-metaphor","environmental-storytelling","reaction-animation","pattern-interruption","motivated-transition"]);
const METHODS=["action","reaction","object","environment","comparison","scale","metaphor","diagram","integrated-text","overlay"];
const text=v=>typeof v==="string"&&!!v.trim();
const id=v=>text(v)&&/^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(v);
const whole=Number.isInteger;
const inFrame=(f,n)=>whole(f)&&f>=0&&f<n;
const scalar=v=>v===null||["string","boolean"].includes(typeof v)||typeof v==="number"&&Number.isFinite(v);
const list=v=>Array.isArray(v)?v:[];
export function inspectPlan(p){
 const errors=[],warnings=[],fail=(code,where)=>errors.push({code,where}),warn=(code,where)=>warnings.push({code,where});
 if(!p||p.version!==1||!id(p.composition)||!whole(p.frames)||p.frames<1||!whole(p.fps)||p.fps<1||!Array.isArray(p.beats)||!p.beats.length||!Array.isArray(p.events)||!p.events.length||!Array.isArray(p.cues)||!p.cues.length){fail("SCHEMA","plan");return {errors,warnings,valid:false,finalApproved:false};}
 const {frames,fps,beats,events,cues}=p;
 if(!["silent","estimated","aligned"].includes(p.timing))fail("TIMING","plan");
 if(!text(p.promise)||!text(p.payoff))fail("ARC","plan");
 const rhythm=reviewTimeline(beats,{frames,fps});rhythm.errors.forEach(x=>fail("BEAT",x));rhythm.warnings.forEach(x=>warn("RHYTHM",x));
 const byEvent=new Map(),byCue=new Map(),byBeat=new Map(beats.filter(Boolean).map(b=>[b.id,b]));
 for(const c of cues){
  if(!c||!id(c.id)||byCue.has(c.id)||!text(c.meaning)||!inFrame(c.start,frames)||!whole(c.end)||c.end<=c.start||c.end>frames){fail("CUE",c?.id);continue;}
  byCue.set(c.id,c);
 }
 const initial=p.initialState;
 if(!initial||typeof initial!=="object"||Array.isArray(initial)||Object.entries(initial).some(([k,v])=>!id(k)||!scalar(v)))fail("INITIAL_STATE","plan");
 for(const e of events){
  if(!e||!id(e.id)||byEvent.has(e.id)||!id(e.target)||!text(e.intent)||!METHODS.includes(e.method)||!Array.isArray(e.patterns)||!e.patterns.length||e.patterns.some(k=>!PATTERNS.includes(k))||!inFrame(e.start,frames)||!whole(e.end)||e.end<=e.start||e.end>frames||!inFrame(e.reveal,frames)||!whole(e.readUntil)||e.reveal<e.start||e.readUntil<=e.reveal||e.readUntil>e.end){fail("EVENT",e?.id);continue;}
  if(!byBeat.has(e.beat))fail("EVENT_BEAT",e.id);
  else {const b=byBeat.get(e.beat);if(e.reveal<b.start||e.reveal>=b.end)fail("REVEAL_OUTSIDE_BEAT",e.id);}
  if(!Array.isArray(e.cues)||!e.cues.length||e.cues.some(k=>!byCue.has(k)))fail("EVENT_CUE",e.id);
  if(e.after!==undefined&&(!Array.isArray(e.after)||e.after.some(k=>!id(k))))fail("DEPENDENCY_SCHEMA",e.id);
  if(e.setup!==undefined&&!id(e.setup))fail("SETUP_SCHEMA",e.id);
  if(e.change!==undefined&&(!e.change||!id(e.change.key)||!scalar(e.change.from)||!scalar(e.change.to)||Object.is(e.change.from,e.change.to)))fail("CHANGE_SCHEMA",e.id);
  if(e.patterns.includes("visual-causality")&&!e.change&&!list(e.after).length)fail("CAUSE_WITHOUT_CONSEQUENCE",e.id);
  if(e.patterns.includes("setup-payoff")&&!e.setup&&!text(e.setupPurpose))fail("SETUP_PAYOFF_UNDECLARED",e.id);
  byEvent.set(e.id,e);
 }
 for(const c of byCue.values()){
  const linked=[...byEvent.values()].filter(e=>list(e.cues).includes(c.id));
  const timely=linked.filter(e=>e.reveal>=c.start&&e.reveal<c.end&&e.readUntil>c.start);
  if(!linked.length)fail("UNMAPPED_INFORMATION",c.id);
  else if(!timely.length){
   if(!text(c.timingReason))fail("REVEAL_OUTSIDE_CUE",c.id);else warn("TIMING_EXCEPTION",c.id);
  }
  if(linked.length&&linked.every(e=>["overlay","integrated-text"].includes(e.method))&&!text(c.textReason))warn("TEXT_ONLY_INFORMATION",c.id);
 }
 for(const e of byEvent.values()){
  for(const parent of [...list(e.after),...(e.setup?[e.setup]:[])]){
   const a=byEvent.get(parent);if(!a||a.reveal>=e.reveal)fail("CAUSAL_ORDER",e.id+":"+parent);
  }
  if(text(e.setupPurpose)&&![...byEvent.values()].some(a=>a.setup===e.id))warn("UNPAID_SETUP",e.id);
  if(e.readUntil-e.reveal<Math.ceil(.35*fps))warn("REVIEW_READ_TIME",e.id);
 }
 for(const b of beats){
  if(!b)continue;
  if(!text(b.meaning)||!text(b.cameraReason)||!id(b.focus))fail("BEAT_DIRECTION",b.id);
  if(typeof b.progress!=="boolean")fail("BEAT_PROGRESS",b.id);
  const primary=byEvent.get(b.focus);
  if(!primary||primary.reveal>=b.end||primary.readUntil<=b.start)fail("FOCUS_NOT_READABLE_IN_BEAT",b.id);
  if(![...byEvent.values()].some(e=>e.beat===b.id)&&!text(b.holdReason))fail("BEAT_WITHOUT_EVENT_OR_HOLD",b.id);
 }
 const ordered=[...byEvent.values()].sort((a,b)=>a.reveal-b.reveal||a.id.localeCompare(b.id));
 for(let i=0;i<ordered.length;i++){
  const a=ordered[i];for(let j=i+1;j<ordered.length&&ordered[j].reveal<a.readUntil;j++){
   const b=ordered[j];if(a.target!==b.target&&a.reveal!==undefined&&b.reveal-a.reveal<Math.ceil(.3*fps)&&!text(b.overlapReason))warn("COMPETING_REVEALS",a.id+":"+b.id);
  }
 }
 const state=new Map(Object.entries(initial&&typeof initial==="object"?initial:{})),writes=new Set();
 for(const e of ordered){
  if(!e.change||!id(e.change.key))continue;
  const c=e.change,k=e.reveal+":"+c.key;
  if(writes.has(k))fail("SIMULTANEOUS_STATE_WRITE",e.id);writes.add(k);
  if(!state.has(c.key)||!Object.is(state.get(c.key),c.from))fail("STATE_CONTINUITY",e.id);
  state.set(c.key,c.to);
 }
 return {errors,warnings,valid:errors.length===0,scope:"declared-plan-only",finalApproved:false};
}
export function compilePlan(input){
 const p=structuredClone(input),report=inspectPlan(p);
 if(!report.valid)throw Error(JSON.stringify(report.errors));
 const events=[...p.events].sort((a,b)=>a.reveal-b.reveal||a.id.localeCompare(b.id));
 return Object.freeze({report,frameAt(frame){
  if(!inFrame(frame,p.frames))throw RangeError("frame outside plan");
  const beat=p.beats.find(b=>frame>=b.start&&frame<b.end);
  const state=new Map(Object.entries(p.initialState));
  for(const e of events){if(e.reveal>frame)break;if(e.change)state.set(e.change.key,e.change.to);}
  const active=events.filter(e=>frame>=e.start&&frame<e.end).map(e=>({...structuredClone(e),phase:frame<e.reveal?"anticipate":frame<e.readUntil?"read":"resolve",progress:e.end-e.start===1?1:(frame-e.start)/(e.end-e.start-1)}));
  return {frame,beat:structuredClone(beat),focus:events.find(e=>e.id===beat.focus).target,state:Object.fromEntries(state),active,revealed:events.filter(e=>e.reveal===frame).map(e=>e.id)};
 }});
}
// Envelope is an optional presentation tool, not a substitute for acting or art direction.
// Onset is at reveal, full value after enterFrames, and exit occurs only after readUntil.
export function revealAmount(e,frame,{enterFrames=6,exitFrames=0,curve="smooth"}={}){
 if(!whole(frame)||!e||!whole(e.reveal)||!whole(e.readUntil)||!whole(e.end)||e.reveal>=e.readUntil||e.readUntil>e.end||!whole(enterFrames)||enterFrames<0||!whole(exitFrames)||exitFrames<0||exitFrames>e.end-e.readUntil||enterFrames>=e.readUntil-e.reveal)throw RangeError("invalid reveal envelope");
 if(frame<e.reveal||frame>=e.end)return 0;
 const rise=enterFrames?ease(curve,Math.min(1,(frame-e.reveal)/enterFrames)):1;
 const fall=exitFrames?1-ease(curve,Math.max(0,(frame-(e.end-exitFrames))/exitFrames)):1;
 return rise*fall;
}

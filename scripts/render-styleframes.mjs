import {readFileSync,mkdirSync,writeFileSync,statSync} from "node:fs";
import {spawnSync} from "node:child_process";
import {inspectPlan} from "../library/visual-intelligence/semantic-timeline.mjs";
try{
 const req=JSON.parse(readFileSync("production/styleframe-request.json","utf8"));
 const validId=v=>typeof v==="string"&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(v);
 if(req.version!==1||!validId(req.id)||!validId(req.composition)||!Array.isArray(req.frames)||!req.frames.length||req.frames.length>16||new Set(req.frames).size!==req.frames.length)throw Error("Invalid styleframe request (1–16 unique frames)");
 const plan=JSON.parse(readFileSync("production/semantic-plans/"+req.composition+".json","utf8")),report=inspectPlan(plan);
 if(!report.valid||plan.composition!==req.composition||req.frames.some(f=>!Number.isInteger(f)||f<0||f>=plan.frames))throw Error("Invalid plan or frame request: "+JSON.stringify(report));
 if(process.argv.includes("--check")){console.log(JSON.stringify({request:req,report}));}
 else{
  const dir="styleframes/"+req.id;mkdirSync(dir,{recursive:false});
  const rendered=[];
  for(const frame of req.frames){
   const file=dir+"/frame-"+String(frame).padStart(6,"0")+".png";
   const r=spawnSync("npx",["--no-install","remotion","still","production/index.jsx",req.composition,file,"--frame="+frame,"--gl=swangle"],{stdio:"inherit"});
   if(r.error||r.status!==0||statSync(file).size===0)throw Error("Render failed at frame "+frame);
   rendered.push({frame,file});
  }
  writeFileSync(dir+"/manifest.json",JSON.stringify({request:req,rendered,report,artisticReviewComplete:false},null,2)+"\n",{flag:"wx"});
 }
}catch(e){console.error(e.message);process.exitCode=1;}

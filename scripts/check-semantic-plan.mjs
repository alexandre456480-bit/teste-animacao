import {readFileSync,existsSync,writeFileSync} from "node:fs";
import {inspectPlan} from "../library/visual-intelligence/semantic-timeline.mjs";
const grandfathered=new Set(["HybridPilot","QrePulo","QreTunel"]);
try{
 const [requestPath,reportPath]=process.argv.slice(2);
 if(!requestPath||!reportPath)throw Error("Usage: node scripts/check-semantic-plan.mjs production/render-request.json report.json");
 const request=JSON.parse(readFileSync(requestPath,"utf8"));
 if(typeof request.composition!=="string"||!/^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(request.composition))throw Error("Invalid composition");
 const path="production/semantic-plans/"+request.composition+".json";
 let report;
 if(!existsSync(path)&&grandfathered.has(request.composition)){
  report={scope:"legacy-exception",composition:request.composition,valid:true,warnings:[{code:"LEGACY_NO_PLAN",where:path}],finalApproved:false};
 }else{
  const plan=JSON.parse(readFileSync(path,"utf8"));
  report={...inspectPlan(plan),composition:request.composition};
  if(plan.composition!==request.composition||plan.frames!==request.frames||plan.fps!==request.fps||(request.audio&&plan.timing!=="aligned")||(!request.audio&&plan.timing==="aligned")){
   report.errors.push({code:"REQUEST_MISMATCH",where:path});report.valid=false;
  }
 }
 writeFileSync(reportPath,JSON.stringify(report,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(report));
 if(!report.valid)process.exitCode=1;
}catch(e){console.error(e.message);process.exitCode=2;}

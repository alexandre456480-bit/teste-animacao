import {writeFileSync} from "node:fs";
import {makeWorld} from "../library/environment/presets.mjs";
import {renderEnvironment} from "../library/environment/compositor.mjs";
import {inspectEnvironment} from "../library/environment/qa.mjs";
try{
 const [preset,mood,output,frameArg="0",fpsArg="30"]=process.argv.slice(2);
 if(!preset||!mood||!output||!output.endsWith(".svg"))throw Error("Usage: node scripts/render-environment.mjs road sunset preview.svg [frame] [fps]");
 const frame=Number(frameArg),fps=Number(fpsArg);
 if(!Number.isInteger(frame)||frame<0||!Number.isFinite(fps)||fps<=0)throw Error("Invalid frame/fps");
 const world=makeWorld(preset),qa=inspectEnvironment(world,{mood});
 if(!qa.clear)throw Error("Spatial QA blocked: "+JSON.stringify(qa.issues));
 const r=renderEnvironment(world,{mood,time:frame/fps});
 writeFileSync(output,r.svg,{encoding:"utf8",flag:"wx"});
 console.log(JSON.stringify({file:output,preset,mood,frame,fps,stats:r.stats,spatialQA:qa,finalApproved:false}));
}catch(e){console.error(e.message);process.exitCode=1;}

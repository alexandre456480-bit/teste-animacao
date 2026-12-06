import {readFileSync,writeFileSync} from "node:fs";
import {audit} from "../library/visual-qa/audit.mjs";
try {
  const [input,output]=process.argv.slice(2);
  if(!input||!output||input===output)throw Error("Usage: node scripts/visual-qa.mjs scene-metadata.json qa-report.json");
  const report=audit(JSON.parse(readFileSync(input,"utf8")));
  writeFileSync(output,JSON.stringify(report,null,2)+"\n",{flag:"wx"});
  console.log(JSON.stringify({inspectedFrames:report.inspectedFrames,counts:report.counts,metadataClear:report.metadataClear,finalApproved:false}));
  process.exitCode=report.metadataClear?0:1;
} catch(e){console.error(e.message);process.exitCode=2;}

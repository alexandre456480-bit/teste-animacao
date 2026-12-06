import {finitePoint,shadowPolygon,lightDirection,project,normal} from "./spatial.mjs";
import {MATERIALS,MOODS} from "./materials.mjs";
// A companion to Visual QA, not a substitute for pixel/semantic inspection.
export function inspectEnvironment(world,{mood="day",azimuth,elevation}={}){
 const issues=[],ids=new Set(),ground=world?.groundY;
 const add=(code,severity,id,message)=>issues.push({code,severity,id,message});
 if(!world||!Number.isFinite(ground)||!world.ground||!Array.isArray(world.meshes)||!Array.isArray(world.decals)||!Array.isArray(world.actors)||!world.camera){add("ENV_SCHEMA","P0","world","Invalid world structure");return {issues,clear:false,finalApproved:false};}
 const preset=MOODS[mood],az=azimuth??preset?.azimuth,el=elevation??preset?.elevation;
 const validLight=!!preset&&[az,el].every(Number.isFinite)&&el>=5&&el<=89;
 if(!validLight)add("ENV_LIGHT","P1","world","Invalid illumination direction");
 const light=validLight?lightDirection(az,el):null;
 for(const m of [world.ground,...world.decals,...world.meshes]){
  if(!m||typeof m.id!=="string"||!m.id||ids.has(m.id)){add("ENV_ID","P0",m?.id,"Missing or duplicate ID");continue;}ids.add(m.id);
  if(!Object.hasOwn(MATERIALS,m.material))add("ENV_MATERIAL","P1",m.id,"Unknown material");
  if(!Array.isArray(m.vertices)||m.vertices.length<3||!m.vertices.every(finitePoint)||!Array.isArray(m.faces)||!m.faces.length||m.faces.some(f=>!Array.isArray(f)||f.length<3||!f.every(finitePoint))){add("ENV_GEOMETRY","P0",m.id,"Invalid geometry");continue;}
  for(const f of m.faces)try{normal(f);}catch{add("ENV_GEOMETRY","P0",m.id,"Degenerate face");break;}
  const low=Math.min(...m.vertices.map(p=>p.y));
  if(low<ground-.02)add("ENV_BELOW_GROUND","P1",m.id,"Geometry below receiver plane; verify intended excavation");
  if(m!==world.ground&&!world.decals.includes(m)&&low>ground+.02&&!m.suspended)add("ENV_FLOATING","P1",m.id,"Raised mesh without declared support/suspension");
  if(light&&m.castShadow&&low>=ground)try{if(shadowPolygon(m.vertices,light,ground).length<3)add("ENV_SHADOW","P2",m.id,"Degenerate projected shadow");}catch{add("ENV_SHADOW","P1",m.id,"Shadow projection failed");}
 }
 for(const a of world.actors){
  if(!a||typeof a.id!=="string"||!a.id||ids.has(a.id)){add("ENV_ID","P0",a?.id,"Missing or duplicate actor ID");continue;}ids.add(a.id);
  if(!finitePoint(a.position)||![a.width,a.height].every(Number.isFinite)||Math.min(a.width,a.height)<=0){add("ENV_ACTOR","P0",a.id,"Invalid actor dimensions/position");continue;}
  if(a.grounded&&Math.abs(a.position.y-ground)>.02)add("ENV_CONTACT","P1",a.id,"Grounded actor foot differs from floor height");
  if(a.grounded&&!a.castShadow)add("ENV_SHADOW","P2",a.id,"Grounded actor without declared shadow; review narrative intent");
 }
 for(const l of world.lights??[]){
  if(!l||!finitePoint(l.position)||!/^#[0-9a-f]{6}$/i.test(l.color)||![l.intensity,l.range].every(Number.isFinite)||l.intensity<0||l.range<=0)add("ENV_LIGHT","P1",l?.id,"Invalid local light");
 }
 return {scope:"spatial-metadata",issues,clear:!issues.some(i=>["P0","P1"].includes(i.severity)),finalApproved:false};
}

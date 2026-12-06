import {clamp, dot, unit, lightDirection, sub, length} from "./spatial.mjs";
const m=(base,pattern,roughness)=>Object.freeze({base,pattern,roughness});
export const MATERIALS=Object.freeze({
 wood:m("#B78659","grain",.8),brick:m("#A96E58","brick",.9),asphalt:m("#626970","speckle",.95),
 grass:m("#789C54","grass",1),sand:m("#D1B37D","speckle",1),metal:m("#8D9FA9","stripe",.25),
 water:m("#397EA1","wave",.2),concrete:m("#B1AAA0","speckle",.95),glass:m("#9AC4D4","stripe",.1),
 leaf:m("#658B45","none",.9),bark:m("#70513B","grain",.95),plaster:m("#D1BE9F","none",.9),
 paint:m("#B44D42","none",.6),roof:m("#6B6260","grain",.9),tile:m("#C6BBA3","tile",.65),
 dark:m("#414C54","none",.7),mark:m("#F2DCA0","none",.7)
});
const mood=(sky,horizon,fog,ambient,key,tint,azimuth,elevation,weather)=>Object.freeze({sky,horizon,fog,ambient,key,tint,azimuth,elevation,weather});
export const MOODS=Object.freeze({
 day:mood("#77AED8","#D9E5DA","#B8CDD0",.55,.55,"#FFF1D6",-45,55,"clear"),
 sunset:mood("#B4767B","#FFD4A1","#E5AD92",.40,.72,"#FFD09A",-65,19,"dust"),
 night:mood("#142745","#586A8B","#526484",.34,.22,"#B4C9F4",50,38,"clear"),
 storm:mood("#465568","#A1B0B9","#9BA9B3",.48,.18,"#D4E1EC",-35,55,"rain")
});
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>"#"+a.map(x=>Math.round(clamp(x,0,255)).toString(16).padStart(2,"0")).join("");
export function blend(a,b,t){const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*clamp(t)));}
export function shade(base,normal,mood,depth=0,{fogNear=15,fogFar=65,point=null,lights=[]}={}){
 const n=unit(normal),l=lightDirection(mood.azimuth,mood.elevation),direct=Math.max(0,dot(n,l))*mood.key;
 const local=[0,0,0];
 if(point)for(const source of lights){
   const delta=sub(source.position,point),d=length(delta);if(d<.001||d>=source.range)continue;
   const energy=Math.max(0,dot(n,unit(delta)))*source.intensity*(1-d/source.range)**2;
   rgb(source.color).forEach((v,i)=>local[i]+=energy*v/255);
 }
 const color=hex(rgb(base).map((v,i)=>v*(mood.ambient+direct*rgb(mood.tint)[i]/255+local[i])));
 return blend(color,mood.fog,clamp((depth-fogNear)/(fogFar-fogNear))*.8);
}
export function shadowOpacity(mood){return clamp(mood.key*.55/(mood.ambient+.7),0,.38);}

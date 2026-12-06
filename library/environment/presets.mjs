import {V,box,plane,ellipsoid,camera} from "./spatial.mjs";
export const PRESETS=Object.freeze(["road","western","office","coast"]);
const ground=(material="grass")=>plane("ground",[V(-90,0,-20),V(-90,0,120),V(90,0,120),V(90,0,-20)],material);
const rect=(id,x,z,w,d,material)=>plane(id,[V(x,.004,z),V(x,.004,z+d),V(x+w,.004,z+d),V(x+w,.004,z)],material);
const b=(id,x,y,z,w,h,d,material,extra={})=>({...box({id,x,y,z,w,h,d,material}),...extra});
function tree(id,x,z,s=1){
 return [b(id+"-trunk",x-.16*s,0,z-.16*s,.32*s,2.5*s,.32*s,"bark"),
 ...[[0,2.6,0,1.15,.94,1.03],[-.75,2.25,.05,.75,.67,.72],[.67,2.45,.12,.83,.75,.8]].map(([dx,y,dz,rx,ry,rz],i)=>ellipsoid({id:id+"-leaf"+i,x:x+dx*s,y:y*s,z:z+dz*s,rx:rx*s,ry:ry*s,rz:rz*s,segments:9,rings:4}))];
}
function building(id,x,z,w,h,d,material="wood"){
 const y=0,items=[b(id,x,y,z,w,h,d,material),b(id+"-roof",x-.15,h,z-.15,w+.3,.22,d+.3,"roof",{suspended:true})];
 for(let i=0;i<2;i++)items.push(b(id+"-window"+i,x+.25+i*(w-.5)/2,h*.53,z-.045,(w-.7)/2,h*.25,.05,"glass",{suspended:true,castShadow:false}));
 items.push(b(id+"-door",x+w*.38,0,z-.06,w*.24,h*.47,.06,"dark",{castShadow:false}));
 return items;
}
function actor(id,x,z,height=1.68){return {id,position:V(x,0,z),height,width:height*.53,grounded:true,castShadow:true};}
export function makeWorld(name="road"){
 if(!PRESETS.includes(name))throw new RangeError("unknown preset");
 const world={id:name,groundY:0,ground:ground(),decals:[],meshes:[],actors:[],lights:[],fogNear:15,fogFar:65,
 camera:camera({eye:V(0,2.25,-7.5),target:V(0,1.15,8),fov:52})};
 if(name==="road"){
  world.decals.push(rect("road",-2.1,-20,4.2,140,"asphalt"));
  for(let i=-10;i<75;i+=4)world.decals.push(rect("dash"+i,-.055,i,.11,1.7,"mark"));
  for(let i=0;i<5;i++){world.meshes.push(...tree("tree"+i,i%2?-4.8:4.4,4+i*5,1+i%3*.15));}
  world.meshes.push(...building("house",-7,15,4,3.2,4,"plaster"));
  world.actors.push(actor("hero",-2.85,3.3));world.camera=camera({eye:V(1,2.2,-6),target:V(-1.25,1.2,9),fov:53});
 }else if(name==="western"){
  world.ground=ground("sand");world.decals.push(rect("street",-3,-20,6,140,"sand"));
  for(let i=0;i<4;i++)for(const side of [-1,1]){
   const x=side<0?-6.7:3.7,z=i*5+2;world.meshes.push(...building("shop"+side+"-"+i,x,z,3,3.1+i%2*.5,3.2));
   world.meshes.push(b("porch"+side+"-"+i,x-.08,0,z-.8,3.15,.14,.85,"wood"),b("post"+side+"-"+i,x+.08,.14,z-.8,.12,2.4,.12,"bark",{suspended:true}));
  }world.actors.push(actor("hero",-.8,4));world.camera=camera({eye:V(0,1.65,-6.5),target:V(0,1.1,13),fov:54});
 }else if(name==="office"){
  world.ground=plane("ground",[V(-5,0,-3),V(-5,0,15),V(5,0,15),V(5,0,-3)],"tile");world.fogNear=20;world.fogFar=45;
  world.meshes.push(b("backwall",-5,0,15,10,4,.22,"plaster"),b("leftwall",-5,0,-1,.18,4,16,"brick"),b("rightwall",4.8,0,-1,.18,4,16,"plaster"),b("ceiling",-5,4,-1,10,.14,16,"plaster",{suspended:true,castShadow:false}));
  for(let i=0;i<3;i++)world.meshes.push(b("window"+i,-3.9+i*3,1.5,14.96,2.1,1.6,.05,"glass",{suspended:true,castShadow:false}));
  for(let i=0;i<3;i++){
   const x=i%2?-3.4:1.45,z=5+i*3;
   world.meshes.push(b("tabletop"+i,x,.94,z,1.9,.12,.9,"wood",{suspended:true}));
   for(const [j,dx,dz] of [[0,.06,.06],[1,1.73,.06],[2,.06,.73],[3,1.73,.73]])world.meshes.push(b("leg"+i+"-"+j,x+dx,0,z+dz,.11,.94,.11,"wood"));
   world.meshes.push(b("monitor"+i,x+.65,1.14,z+.42,.65,.44,.1,"dark",{suspended:true}),b("stand"+i,x+.9,1.06,z+.44,.15,.12,.1,"metal",{suspended:true}));
  }
  world.lights.push({id:"ceiling-light",position:V(0,3.65,6),color:"#FFE3AD",intensity:1.1,range:8},{id:"back-window-light",position:V(-2,2.6,14),color:"#D6E8FF",intensity:.7,range:7});
  world.meshes.push(b("ceiling-lamp",-1.2,3.55,5.8,2.4,.1,.34,"glass",{suspended:true,castShadow:false,emissive:"#FFF0C9"}));
  world.actors.push(actor("hero",-.55,4.1));world.camera=camera({eye:V(.4,2.15,-2.6),target:V(0,1.35,10),fov:57});
 }else{
  world.ground=ground("sand");world.decals.push(rect("sea",-90,10,180,110,"water"));
  for(let i=0;i<3;i++)world.meshes.push(...tree("palm-like"+i,-5+i*4,5+i%2*2,.85+i*.12));
  world.meshes.push(b("pier",-1.6,0,7,3.2,.23,9,"wood"),b("hut",-6,0,5,3,2.8,3,"wood"));
  world.actors.push(actor("hero",1.1,3.4));world.camera=camera({eye:V(1,2,-6),target:V(0,1,12),fov:55});
 }return world;
}

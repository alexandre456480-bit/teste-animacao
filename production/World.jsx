import React,{useMemo,useEffect,useLayoutEffect} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {makeWorld} from "../library/environment/presets.mjs";
import {MATERIALS,MOODS} from "../library/environment/materials.mjs";
import {meshBuffers,evaluateCamera} from "./timeline.mjs";

const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const XYZ=p=>[-p.x,p.y,p.z];
function textureFor(name){
 const spec=MATERIALS[name];if(!spec)throw Error("Unknown material "+name);
 const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d"),r=rng(137+name.length*291);
 ctx.fillStyle=spec.base;ctx.fillRect(0,0,256,256);
 if(["grain","brick","tile","stripe","wave"].includes(spec.pattern)){
  for(let i=0;i<8;i++){const y=i*32;ctx.strokeStyle="rgba(35,24,17,.19)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y);
   if(spec.pattern==="grain"||spec.pattern==="wave")ctx.bezierCurveTo(80,y+8,160,y-8,256,y);else ctx.lineTo(256,y);ctx.stroke();
   if(spec.pattern==="brick"||spec.pattern==="tile")for(let x=-(i%2)*32;x<256;x+=64){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+32);ctx.stroke();}
  }
 }else if(spec.pattern!=="none"){
  for(let i=0;i<1000;i++){ctx.fillStyle=i%3?"rgba(20,30,18,.11)":"rgba(255,255,235,.18)";ctx.fillRect(r()*256,r()*256,1+r()*2,spec.pattern==="grass"?2+r()*5:1+r()*2);}
 }
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
function buildWorld(name){
 const world=makeWorld(name),materials={},resources=[];
 const surfaces=[world.ground,...world.decals,...world.meshes].map(m=>{
  if(!materials[m.material]){
   const t=textureFor(m.material);resources.push(t);
   const spec=MATERIALS[m.material],mat=new THREE.MeshStandardMaterial({map:t,roughness:spec.roughness,metalness:m.material==="metal"?.2:0,side:THREE.DoubleSide});
   materials[m.material]=mat;resources.push(mat);
  }
  const isDecal=world.decals.includes(m);const faces=isDecal?m.faces.map(f=>f.map(p=>({...p,y:p.y+(m.id.startsWith("dash")?.006:.002)}))):m.faces;
  const b=meshBuffers(faces),geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(b.positions,3));geo.setAttribute("uv",new THREE.Float32BufferAttribute(b.uvs,2));geo.computeVertexNormals();geo.computeBoundingSphere();resources.push(geo);
  let material=materials[m.material];if(m.emissive){material=material.clone();material.emissive.set(m.emissive);material.emissiveIntensity=.5;resources.push(material);}
  return {id:m.id,geometry:geo,material,castShadow:m.castShadow===true,receiveShadow:true};
 });
 return {world,surfaces,resources};
}
export function CameraRig({frame}){
 const {camera}=useThree(),p=evaluateCamera(frame);
 useLayoutEffect(()=>{camera.position.set(...p.eye);camera.fov=p.fov;camera.near=.08;camera.far=180;camera.lookAt(...p.target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);},[camera,frame]);
 return null;
}
function DirectionalKey({mood}){
 const light=MOODS[mood],a=light.azimuth*Math.PI/180,e=light.elevation*Math.PI/180;
 const direction=[-Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)];
 const target=useMemo(()=>new THREE.Object3D(),[]);target.position.set(0,0,6);
 const position=direction.map((v,i)=>v*18+target.position.getComponent(i));
 return <><primitive object={target}/><directionalLight position={position} target={target} color={light.tint} intensity={light.key*3} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} shadow-camera-near={.5} shadow-camera-far={55} shadow-bias={-.00035} shadow-normalBias={.025}/></>;
}
function RoadDetail(){
 const {geo,mat,matrices,colors}=useMemo(()=>{
  const r=rng(14827),geo=new THREE.ConeGeometry(.045,.24,3),mat=new THREE.MeshStandardMaterial({color:"#FFFFFF",roughness:1});
  const matrices=[],colors=[],dummy=new THREE.Object3D();
  for(let i=0;i<950;i++){const x=(r()<.5?-1:1)*(2.4+r()*7),z=-2+r()*36,h=.45+r()*.8;
   dummy.position.set(x,.12*h,z);dummy.rotation.set((r()-.5)*.25,r()*Math.PI*2,(r()-.5)*.3);dummy.scale.set(1,h,1);dummy.updateMatrix();matrices.push(dummy.matrix.clone());colors.push(new THREE.Color(["#557640","#6C914C","#8FA75B"][i%3]));}
  return {geo,mat,matrices,colors};
 },[]);
 const ref=React.useRef(null);
 useLayoutEffect(()=>{const m=ref.current;if(!m)return;matrices.forEach((v,i)=>{m.setMatrixAt(i,v);m.setColorAt(i,colors[i]);});m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.computeBoundingSphere();},[matrices,colors]);
 useEffect(()=>()=>{geo.dispose();mat.dispose();},[geo,mat]);
 return <instancedMesh ref={ref} args={[geo,mat,matrices.length]} receiveShadow dispose={null}/>;
}
export function World({name,mood,children}){
 const data=useMemo(()=>buildWorld(name),[name]);
 useEffect(()=>()=>data.resources.forEach(r=>r.dispose()),[data]);
 const light=MOODS[mood];
 return <>
 <color attach="background" args={[light.sky]}/>
 <fog attach="fog" args={[light.fog,data.world.fogNear,data.world.fogFar]}/>
 <hemisphereLight color={light.horizon} groundColor="#615849" intensity={light.ambient*1.7}/>
 <DirectionalKey mood={mood}/>
 {data.world.lights.map(l=><pointLight key={l.id} position={XYZ(l.position)} color={l.color} intensity={l.intensity*12} distance={l.range} decay={2}/>)}
 {data.surfaces.map(m=><mesh key={m.id} name={m.id} geometry={m.geometry} material={m.material} castShadow={m.castShadow} receiveShadow={m.receiveShadow} dispose={null}/>)}
 {name==="road"?<RoadDetail/>:null}
 {children}
 </>;
}

import React,{useMemo,useLayoutEffect,useEffect,useRef} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {Theo} from "./Theo.jsx";
import {cameraAt,motionAt,clamp,smooth,mix} from "./timeline.mjs";
const TAU=2*Math.PI,R=4.35;
const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function tex(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function useTex(w,h,fn){const t=useMemo(()=>tex(w,h,fn),[]);useEffect(()=>()=>t.dispose(),[t]);return t}
export function CameraRig({frame}){const {camera}=useThree();const p=cameraAt(frame);useLayoutEffect(()=>{camera.position.set(...p.eye);camera.up.set(...p.up);camera.fov=p.fov;camera.near=.04;camera.far=180;camera.lookAt(...p.target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true)},[frame,camera]);return null}
const rockColors=["#987353","#a45d3e","#d99b42","#eed5a5"];
function geology(depth){const d=Math.min(depth,1-depth);const a=new THREE.Color(rockColors[0]),b=new THREE.Color(rockColors[1]),c=new THREE.Color(rockColors[2]),e=new THREE.Color(rockColors[3]);if(d<.15)return a.lerp(b,smooth((d-.04)/.11));if(d<.38)return b.lerp(c,smooth((d-.27)/.11));return c.lerp(e,smooth((d-.40)/.09))}
function RockLiner({p}){
 const texture=useTex(1024,1024,(c,w,h)=>{
  const r=rand(5831);c.fillStyle="#8e8981";c.fillRect(0,0,w,h);
  // staggered fractured mineral plates, not lava. Hand-drawn fissures and subtle grain.
  for(let row=-1;row<15;row++){let y=row*80;for(let j=-1;j<10;j++){let x=j*115+(row%2)*53;let n=118+Math.floor(r()*72);c.fillStyle="rgb("+n+","+n+","+n+")";c.strokeStyle="#625e59";c.lineWidth=2.8;c.beginPath();c.moveTo(x+3,y+8);c.lineTo(x+92+r()*15,y+2+r()*13);c.lineTo(x+117,y+36+r()*18);c.lineTo(x+98,y+78);c.lineTo(x+12+r()*12,y+78-r()*9);c.lineTo(x-7,y+39);c.closePath();c.fill();c.stroke();c.strokeStyle="rgba(255,255,255,.13)";c.lineWidth=2;c.beginPath();c.moveTo(x+8,y+14);c.lineTo(x+80,y+10);c.lineTo(x+105,y+35);c.stroke();for(let k=0;k<4;k++){let xx=x+16+r()*68,yy=y+18+r()*46;c.strokeStyle="rgba(42,39,34,.12)";c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+8+r()*13,yy+1+r()*5);c.stroke()}}}
  for(let i=0;i<3500;i++){const n=100+Math.floor(r()*130);c.fillStyle="rgba("+n+","+n+","+n+",.13)";c.fillRect(r()*w,r()*h,1+r()*3,1+r()*2)}
 });
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(3,19);texture.offset.y=(p.travel/8)%1;
 const y=p.aperture>0?p.aperture-73:p.aperture+73,col=geology(p.depth);
 return <mesh name="solid-tunnel-wall" position={[0,y,0]} receiveShadow><cylinderGeometry args={[R,R,146,48,1,true]}/><meshStandardMaterial color={col} map={texture} side={THREE.BackSide} roughness={.93} metalness={.06}/></mesh>
}
function LinerRings({p}){
 const thick=useRef(),inner=useRef(),rails=useRef();const dummy=useMemo(()=>new THREE.Object3D(),[]);
 const data=useMemo(()=>Array.from({length:64},(_,i)=>i),[]);
 useLayoutEffect(()=>{if(!thick.current||!inner.current||!rails.current)return;let offset=((p.travel%4)+4)%4;for(let k=0;k<64;k++){
 const y=(k-32)*4+offset,ok=p.aperture>0?y<p.aperture-.25:y>p.aperture+.25;
 dummy.position.set(0,y,0);dummy.rotation.set(Math.PI/2,0,0);dummy.scale.setScalar(ok?1:0);dummy.updateMatrix();thick.current.setMatrixAt(k,dummy.matrix);inner.current.setMatrixAt(k,dummy.matrix);}
 for(let j=0;j<8;j++){const a=j*TAU/8;dummy.position.set((R-.055)*Math.cos(a),p.aperture>0?p.aperture-73:p.aperture+73,(R-.055)*Math.sin(a));dummy.rotation.set(0,-a,0);dummy.scale.set(1,1,1);dummy.updateMatrix();rails.current.setMatrixAt(j,dummy.matrix)}
 for(const m of [thick.current,inner.current,rails.current]){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere()}
 },[p.travel,p.aperture,dummy]);
 return <>
 <instancedMesh ref={thick} args={[undefined,undefined,64]} receiveShadow><torusGeometry args={[R-.045,.105,5,48]}/><meshStandardMaterial color="#4a5052" roughness={.62} metalness={.28}/></instancedMesh>
 <instancedMesh ref={inner} args={[undefined,undefined,64]}><torusGeometry args={[R-.19,.021,4,48]}/><meshBasicMaterial color={Math.abs(p.depth-.5)<.16?"#ffd9a2":"#b5ddd7"} toneMapped={false}/></instancedMesh>
 <instancedMesh ref={rails} args={[undefined,undefined,8]}><boxGeometry args={[.06,146,.06]}/><meshStandardMaterial color="#738786" roughness={.48} metalness={.35}/></instancedMesh>
 </>;
}
function Portal({p}){
 const y=p.aperture,sign=y>0?1:-1,near=Math.abs(y)<17;
 const ground=useTex(512,512,(c,w,h)=>{let r=rand(44);c.fillStyle="#718c56";c.fillRect(0,0,w,h);for(let i=0;i<4300;i++){c.fillStyle=i%3===0?"#627b4c":i%3===1?"#8da461":"#a1ae75";let x=r()*w,z=r()*h;c.fillRect(x,z,1+r()*3,1+r()*7)}});
 ground.wrapS=ground.wrapT=THREE.RepeatWrapping;ground.repeat.set(12,12);
 if(!near)return null;
 return <group name="surface-rim" position={[0,y,0]}>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><ringGeometry args={[R+.03,33,80]}/><meshStandardMaterial map={ground} side={THREE.DoubleSide} roughness={1}/></mesh>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-sign*.09,0]} receiveShadow><ringGeometry args={[R-.28,R+.55,80]}/><meshStandardMaterial color="#6d7779" side={THREE.DoubleSide} metalness={.4} roughness={.55}/></mesh>
 <mesh rotation={[Math.PI/2,0,0]} position={[0,-sign*.12,0]} receiveShadow><torusGeometry args={[R-.15,.15,12,80]}/><meshStandardMaterial color="#9ca6a5" metalness={.45} roughness={.42}/></mesh>
 {Array.from({length:18},(_,i)=>{let a=i*TAU/18;return <mesh key={i} position={[(R+.27)*Math.cos(a),-sign*.15,(R+.27)*Math.sin(a)]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.065,.065,.05,6]}/><meshStandardMaterial color="#d1c0a0" metalness={.4}/></mesh>})}
 {/* Actual sky visible through open circular geometry; exterior tree shapes outside aperture. */}
 {Array.from({length:6},(_,i)=>{let a=i*TAU/6+.5,x=9*Math.cos(a),z=9*Math.sin(a);return <group key={i} position={[x,0,z]} rotation={[0,0,sign<0?Math.PI:0]}><mesh position={[0,.9,0]}><cylinderGeometry args={[.15,.22,1.8,7]}/><meshStandardMaterial color="#70543b"/></mesh><mesh position={[0,2.2,0]} scale={[1.45,1.45,1.25]}><icosahedronGeometry args={[1,1]}/><meshStandardMaterial color={i%2?"#718d57":"#87a35c"} flatShading/></mesh></group>})}
 </group>
}
function FarCap({p}){let y=p.aperture>0?p.aperture-145.9:p.aperture+145.9;return <mesh rotation={[Math.PI/2,0,0]} position={[0,y,0]}><circleGeometry args={[R,48]}/><meshBasicMaterial color="#251f24" side={THREE.DoubleSide}/></mesh>}
function Streaks({p}){const ref=useRef();const dummy=useMemo(()=>new THREE.Object3D(),[]);const base=useMemo(()=>{const r=rand(762);return Array.from({length:52},()=>[r()*TAU,r()*64-32,.4+r()*.9])},[]);useLayoutEffect(()=>{for(let i=0;i<base.length;i++){let [a,b,s]=base[i],r=R-.31,y=((b+p.travel*1.2)%64+64)%64-32;let valid=p.aperture>0?y<p.aperture:y>p.aperture;dummy.position.set(r*Math.cos(a),y,r*Math.sin(a));dummy.rotation.set(0,0,0);dummy.scale.set(valid?1:0,.15+Math.abs(p.velocity)*s,valid?1:0);dummy.updateMatrix();ref.current.setMatrixAt(i,dummy.matrix)}ref.current.instanceMatrix.needsUpdate=true;ref.current.computeBoundingSphere()},[p.travel,p.velocity,p.aperture,base,dummy]);return <instancedMesh ref={ref} args={[undefined,undefined,base.length]}><boxGeometry args={[.018,.65,.018]}/><meshBasicMaterial color="#f5d6ac" transparent opacity={.22+.36*Math.abs(p.velocity)}/></instancedMesh>}
function Arrow({at,dir,len,color}){if(len<.03)return null;return <group position={at} rotation={[0,0,dir<0?Math.PI:0]}><mesh position={[0,len*.42,0]}><cylinderGeometry args={[.035,.035,len*.84,10]}/><meshBasicMaterial color={color}/></mesh><mesh position={[0,len*.90,0]}><coneGeometry args={[.12,.23,12]}/><meshBasicMaterial color={color}/></mesh></group>}
function CoreMarker({p,shot}){if(shot.index!==11&&shot.index!==12)return null;return <group position={[0,mix(-8,8,smooth((shot.index===11?shot.u*.5:.5+shot.u*.5))),0]}><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[R-.44,.055,6,64]}/><meshBasicMaterial color="#fff0be"/></mesh><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[R-.65,.017,5,64]}/><meshBasicMaterial color="#fff8df"/></mesh></group>}
export function Tunnel({frame,shot,p,camera}){
 const core=Math.abs(p.depth-.5)<.17,near=Math.abs(p.aperture)<17,pov=shot.index===2||shot.index===16;
 return <><color attach="background" args={[near?"#8ab7d1":"#291f24"]}/><fog attach="fog" args={[near?"#8a8176":core?"#947653":"#50382e",9,47]}/>
 <hemisphereLight color={near?"#d7efff":"#fbe3c5"} groundColor="#80644f" intensity={1.25}/>
 <directionalLight position={[2.4,2.9,3.6]} color={near?"#d8f0ff":"#f8d7aa"} intensity={2.0} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5} shadow-camera-near={.2} shadow-camera-far={20} shadow-normalBias={.022} shadow-bias={-.0004}/>
 <pointLight position={[-2.8,-3.1,1.2]} color={core?"#ffd8a0":"#92c5d4"} intensity={17} distance={12} decay={2}/>
 {near?<pointLight position={[0,p.aperture*.87,0]} color="#c5e9ff" intensity={30} distance={16} decay={2}/>:null}
 <RockLiner p={p}/><LinerRings p={p}/><Portal p={p}/><FarCap p={p}/><Streaks p={p}/><CoreMarker p={p} shot={shot}/>
 {!pov?<Theo frame={frame} p={p} shot={shot} camera={camera}/>:null}
 {shot.index===14?<><Arrow at={[-.78,-.55,.4]} dir={-1} len={.95} color="#86cfe0"/><Arrow at={[.8,-.4,.4]} dir={1} len={.22+.85*Math.abs(p.gravity)} color="#f2c76d"/></>:null}
 </>;
}
const EarthR=1.65;
function EarthSkin(){return useTex(1024,512,(c,w,h)=>{const r=rand(432);let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#b8d5dd");g.addColorStop(.24,"#558ca7");g.addColorStop(.7,"#346e95");g.addColorStop(1,"#a9c9d4");c.fillStyle=g;c.fillRect(0,0,w,h);const ps=["M90 110 L130 72 196 65 245 91 260 125 220 153 180 182 143 155 115 146Z","M216 203 L260 213 279 250 261 310 230 372 210 322 198 254Z","M390 112 L451 81 490 92 534 71 602 90 660 78 743 108 807 142 770 182 716 181 677 228 632 209 590 170 539 176 491 148 441 159Z","M437 177 L484 166 520 192 529 233 505 284 475 322 450 267 421 210Z","M748 286 L791 263 831 279 853 317 813 340 770 331Z"];for(let s of ps){let p=new Path2D(s);c.fillStyle="#89a776";c.fill(p);c.strokeStyle="#648560";c.lineWidth=3;c.stroke(p)}for(let k=0;k<100;k++){let x=r()*w,y=r()*h;c.strokeStyle="rgba(247,250,239,.30)";c.lineWidth=2+r()*5;c.beginPath();c.ellipse(x,y,10+r()*40,2+r()*5,-.25,0,2.8);c.stroke()}})}
function Stars(){const g=useMemo(()=>{let r=rand(99),v=[];for(let i=0;i<360;i++)v.push((r()-.5)*30,(r()-.5)*30,-8-r()*12);let a=new THREE.BufferGeometry();a.setAttribute("position",new THREE.Float32BufferAttribute(v,3));return a},[]);useEffect(()=>()=>g.dispose(),[g]);return <points geometry={g}><pointsMaterial color="#b8d2e3" size={.025} sizeAttenuation/></points>}
function Layer({inner,outer,col,z=.014}){return <mesh position={[0,0,z]}><ringGeometry args={[inner,outer,80]}/><meshStandardMaterial color={col} roughness={.95} side={THREE.DoubleSide}/></mesh>}
function CoreFlow({frame}){return <group position={[0,0,.032]} rotation={[0,0,frame*.0018]}>{Array.from({length:15},(_,i)=>{let r=.43+(i%4)*.105,a=i*2.399;return <mesh key={i} rotation={[0,0,a]}><torusGeometry args={[r,.012,5,22,.62]}/><meshBasicMaterial color={i%2?"#b87538":"#f3bf6a"} toneMapped={false}/></mesh>})}</group>}
export function Earth({frame,shot,p}){
 const map=EarthSkin();let y=EarthR*(1-2*p.depth);
 return <><color attach="background" args={["#192c43"]}/><Stars/><ambientLight intensity={1.45}/><directionalLight position={[-4,5,6]} intensity={1.8} color="#fff1da"/>
 <group name="earth-cutaway" rotation={[.05,-.14+Math.sin(shot.u*Math.PI)*.10,-.04]}>
 <mesh><sphereGeometry args={[EarthR,48,32,Math.PI,Math.PI]}/><meshStandardMaterial map={map} roughness={1} side={THREE.DoubleSide}/></mesh>
 <Layer inner={1.54} outer={EarthR} col="#779a7a"/><Layer inner={.91} outer={1.54} col="#a45d3e"/><Layer inner={.88} outer={.91} col="#7b4b36"/><Layer inner={.39} outer={.88} col="#d99b42"/><Layer inner={.36} outer={.39} col="#b57835"/><Layer inner={0} outer={.36} col="#eed5a5"/>
 <CoreFlow frame={frame}/>
 <mesh position={[0,0,.055]}><boxGeometry args={[.115,EarthR*2,.055]}/><meshStandardMaterial color="#263c49" roughness={.65}/></mesh>
 {[-.068,.068].map(x=><mesh key={x} position={[x,0,.091]}><boxGeometry args={[.022,EarthR*2,.016]}/><meshBasicMaterial color="#c0dfd6"/></mesh>)}
 <mesh position={[0,y,.13]}><sphereGeometry args={[.072,12,10]}/><meshBasicMaterial color="#f9eed0"/></mesh>
 <mesh position={[0,y,.125]}><ringGeometry args={[.11,.13,32]}/><meshBasicMaterial color="#6edbd5" side={THREE.DoubleSide}/></mesh>
 <Arrow at={[.26,y,.14]} dir={p.depth<.5?-1:1} len={Math.abs(p.gravity)*.40} color="#ffe1a0"/>
 <mesh><sphereGeometry args={[EarthR+.018,48,32,Math.PI,Math.PI]}/><meshBasicMaterial color="#9ed4eb" transparent opacity={.09} side={THREE.BackSide} depthWrite={false}/></mesh>
 </group></>;
}

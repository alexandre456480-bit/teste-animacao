import React,{useMemo,useEffect} from "react";
import * as THREE from "three";
import {evaluatePose,evaluateCamera} from "./timeline.mjs";
const INK="#282633";
export const HERO_STYLE=Object.freeze({reference:"r-tow",height:1.68,skin:"#FFF8ED",shirt:"#438E9F",shade:"#DBD6D9",shoe:"#393038"});
// Original cutout rig derived from V6 proportions, not a human-shaped 3D model.
function Disc({at,r,scale=[1,1,1],color,cast=false}){return <mesh position={at} scale={scale} castShadow={cast}><circleGeometry args={[r,48]}/><meshBasicMaterial color={color} side={THREE.DoubleSide} toneMapped={false}/></mesh>;}
function Rod({a,b,r=.024,color=INK,cast=true}){
 const dx=b[0]-a[0],dy=b[1]-a[1],z=a[2],len=Math.hypot(dx,dy);
 return <group position={[(a[0]+b[0])/2,(a[1]+b[1])/2,z]} rotation={[0,0,Math.atan2(dy,dx)]}>
 <mesh castShadow={cast}><planeGeometry args={[len,2*r]}/><meshBasicMaterial color={color} side={THREE.DoubleSide} toneMapped={false}/></mesh>
 <Disc at={[-len/2,0,0]} r={r} color={color} cast={cast}/><Disc at={[len/2,0,0]} r={r} color={color} cast={cast}/>
 </group>;
}
function roundedShape(w,h,r){
 const x=-w/2,y=-h/2,s=new THREE.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;
}
function Rounded({at,w,h,r,color,cast=false}){
 const geo=useMemo(()=>new THREE.ShapeGeometry(roundedShape(w,h,r),16),[w,h,r]);useEffect(()=>()=>geo.dispose(),[geo]);
 return <mesh position={at} geometry={geo} castShadow={cast} dispose={null}><meshBasicMaterial color={color} side={THREE.DoubleSide} toneMapped={false}/></mesh>;
}
export function Stickman({frame,position=[2.85,0,3.3],style=HERO_STYLE}){
 const p=evaluatePose(frame),c=evaluateCamera(frame),yaw=Math.atan2(c.eye[0]-position[0],c.eye[2]-position[2]),g=p.gesture;
 const elbow=[.28+.09*g,.82+.22*g,.008],hand=[.34+.19*g,.69+.55*g,.008];
 return <group name="hero" position={position} rotation={[0,yaw,0]} scale={style.height/1.68}>
 {/* Legs remain planted. Head/body gesture is independent of the floor anchor. */}
 <Rod a={[-.105,.57,0]} b={[-.14,.055,0]} r={.029}/><Rod a={[.105,.57,0]} b={[.14,.055,0]} r={.029}/>
 <Disc at={[-.17,.046,.003]} r={.105} scale={[1,.42,1]} color={style.shoe} cast/><Disc at={[.17,.046,.003]} r={.105} scale={[1,.42,1]} color={style.shoe} cast/>
 <Rod a={[-.19,1.01,.008]} b={[-.31,.8,.008]}/><Rod a={[-.31,.8,.008]} b={[-.24,.65,.008]}/>
 <Rod a={[.19,1.01,.008]} b={elbow}/><Rod a={elbow} b={hand}/><Disc at={hand} r={.047} color={INK} cast/>
 <Rounded at={[0,.80,.016]} w={.43} h={.51} r={.115} color={INK} cast/>
 <Rounded at={[0,.80,.019]} w={.395} h={.475} r={.102} color={style.shirt}/>
 <Rod a={[-.16,.67,.023]} b={[.16,.67,.023]} r={.013} color="#326675" cast={false}/>
 <Rounded at={[.08,.91,.025]} w={.105} h={.078} r={.012} color="#E9E4D5"/>
 <group position={[0,1.35+p.breath,.025]} rotation={[0,0,p.headTilt]}>
 <Disc at={[0,0,0]} r={.326} scale={[1,.98,1]} color={INK} cast/>
 <Disc at={[0,0,.003]} r={.307} scale={[1,.98,1]} color={style.skin}/>
 <Disc at={[0,-.137,.006]} r={.159} scale={[1.6,.78,1]} color={style.shade}/>
 <Disc at={[0,.017,.009]} r={.277} scale={[1,.84,1]} color={style.skin}/>
 {[-1,1].map(s=><group key={s}><Disc at={[s*.098,.036,.013]} r={.027} scale={[1,p.blink?.13:1.25,1]} color={INK}/>
 <Rod a={[s*.065,.105+.025*g,.014]} b={[s*.139,.113+.04*g,.014]} r={.011} cast={false}/></group>)}
 {g>.35?<Disc at={[0,-.087,.014]} r={.045} scale={[.85,1.15,1]} color={INK}/>:<Rod a={[-.047,-.084,.014]} b={[.047,-.084,.014]} r={.011} cast={false}/>}
 {/* Hair silhouette, original V6-inspired cap-free variant */}
 <Disc at={[-.1,.245,.012]} r={.107} scale={[1.7,.48,1]} color={INK} cast/>
 </group></group>;
}

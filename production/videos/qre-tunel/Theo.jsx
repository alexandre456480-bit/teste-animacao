import React,{useMemo,useLayoutEffect,useEffect} from "react";
import * as THREE from "three";
import {clamp,mix,smooth} from "./timeline.mjs";
const INK="#28272d",SUIT="#329d99",DARK="#235c65",CREAM="#f5e6cc";
function path(c,d,f,s=INK,w=2){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function ellipse(c,x,y,rx,ry,f,s=INK,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,pts,s=INK,w=4){c.beginPath();c.moveTo(...pts[0]);for(const v of pts.slice(1))c.lineTo(...v);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
function grad(c,x,y,x1,y1,a,b){const g=c.createLinearGradient(x,y,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
const limb=(a,l,angle)=>[a[0]+Math.sin(angle)*l,a[1]+Math.cos(angle)*l];
// Pose drawing derives lengths and joints from the same 43-unit head and
// curved torso proportions found in V6 rActor/rHead/rTorso. Never reuse video pixels.
export function drawTheo(c,p,f,quality=2,view=0){
 c.setTransform(quality,0,0,quality,0,0);c.clearRect(0,0,260,320);c.lineCap="round";c.lineJoin="round";
 const turn=clamp(view,-.88,.88), front=1-.13*Math.abs(turn);
 const flight=clamp(Math.abs(p.velocity));const reach=p.reach||0,sw=Math.sin(f*.105)*flight;
 const arms=[-.78+.23*sw,.78-.2*sw];
 let hands=[];
 for(const s of [-1,1]){
  const shoulder=[130+s*24*front,153],i=s===-1?0:1;
  let a=arms[i]+s*(.38*flight),b=a+s*.35;
  if(s===1&&reach>0){a=mix(a,2.1,reach);b=mix(b,2.58,reach);}
  if(s===-1&&p.expression==="hope"){a=-.6;b=-.3;}
  const elbow=limb(shoulder,29,a),hand=limb(elbow,29,b);
  line(c,[shoulder,elbow,hand],INK,9);line(c,[shoulder,elbow],"#40666b",4);
  hands.push({hand,s,angle:b});
 }
 for(const s of [-1,1]){
  const hip=[130+s*13,217],a=s*(.15+p.bend*.65)+sw*.17,b=a-s*(.3+p.bend*.47);
  const knee=limb(hip,38,a),ankle=limb(knee,36,b);
  line(c,[hip,knee,ankle],INK,8);line(c,[hip,knee],"#385459",3);
  c.save();c.translate(...ankle);c.rotate(-b*.35);path(c,"M-9 -5 Q2 -8 12 -3 Q20 2 15 10 L-10 10 Q-15 7 -9 -5Z",grad(c,0,-5,0,10,"#fff0d7","#c5b6a1"),INK,2.4);line(c,[[-10,9],[15,9]],"#3f4146",3);c.restore();
 }
 path(c,"M105 151 Q130 139 155 151 Q164 172 158 213 Q130 226 102 213 Q96 172 105 151Z",grad(c,101,153,160,217,"#4bbab0","#237578"),INK,3);
 path(c,"M110 150 L130 164 150 150 M130 164 V216",null,DARK,2.3);
 path(c,"M102 193 Q130 199 158 193 L158 200 Q130 207 102 200Z","#245b65",null);
 path(c,"M137 172 h15 v10 h-15Z","#e8b951","#5e562c",1.4);line(c,[[140,176],[149,176]],"#fff3b0",1.3);
 path(c,"M108 208 h14 v6 h-14Z","#4fb4a7",null);
 // Helmet collar and transparent dome. Face remains a clear V6 cutout.
 ellipse(c,130,142,35,10,"#345963",INK,3);ellipse(c,130,139,29,6,"#85bcb8",INK,1.8);
 // All facial layers share the same pivot and projection. Never hide an eye
 // at a view threshold: the far eye narrows smoothly and remains readable.
 c.save();c.translate(130+2*turn,86);c.scale(front,1);c.translate(-130,-86);
 const skin=c.createRadialGradient(113,65,4,130,86,57);skin.addColorStop(0,"#fffdf6");skin.addColorStop(.72,"#fff4e1");skin.addColorStop(1,"#d4c8bd");
 ellipse(c,130,86,52,52,skin,INK,3.8);
 path(c,"M79 82 Q70 30 129 32 Q182 28 181 80 Q168 58 152 55 Q141 68 123 57 Q105 72 79 82Z",grad(c,92,42,161,77,"#78563c","#3d302b"),INK,3);
 path(c,"M94 51 Q117 35 143 42 M99 61 Q131 43 159 55",null,"#a17a50",2.1);
 const ey=88, shift=turn*7, em=p.expression;
 const phase=((f+17)%137+137)%137;
 const blink=1-.83*smooth(1-Math.abs(phase-68)/4);
 for(const s of [-1,1]){
  const x=130+s*24+shift, far=Math.max(0,-s*turn), eyeWidth=1-.39*far;
  if(em==="shock"){
   ellipse(c,x,ey,10.5*eyeWidth,13,"#fff",INK,2.5);
   ellipse(c,x+turn*2,ey+1,4.4*eyeWidth,6.1,INK,null);
   line(c,[[x-9*eyeWidth,ey-20],[x+7*eyeWidth,ey-17]],INK,2.8);
  } else {
   ellipse(c,x,ey,mix(6,4.2,blink)*eyeWidth,1.25+5.25*blink,INK,null);
   if(em==="focus")line(c,[[x-8*eyeWidth,ey-13-s*3],[x+7*eyeWidth,ey-13+s*3]],INK,2.8);
   if(em==="dismay")line(c,[[x-8*eyeWidth,ey-16+s*3],[x+8*eyeWidth,ey-16-s*3]],INK,3);
  }
 }
 c.save();c.translate(shift*.75,0);
 if(em==="shock")ellipse(c,130,114,8,10,"#4b2c2f",INK,2.2);
 else if(em==="hope")path(c,"M118 112 Q130 126 143 112",null,INK,3);
 else if(em==="dismay")path(c,"M116 120 Q130 103 144 120",null,INK,3);
 else path(c,"M119 112 Q130 116 141 112",null,INK,2.7);
 c.restore();c.restore();
 // transparent bubble with restrained glass highlights, no opaque mask
 ellipse(c,130,84,65,64,null,"#456c79",3.3);
 path(c,"M77 53 Q91 28 115 25",null,"rgba(210,249,255,.76)",5);
 path(c,"M177 112 Q186 100 188 88",null,"rgba(153,217,231,.55)",3.8);
 for(const {hand,s,angle} of hands){c.save();c.translate(...hand);c.rotate(-angle);path(c,"M-7 -7 Q2 -10 7 -4 L8 5 Q1 11 -7 5Z",grad(c,0,-6,0,7,"#50636b","#292e35"),INK,2);line(c,[[-4,-4],[5,-4]],"#9cb1af",1.4);c.restore()}
}
function createTexture(p,f,view){const canvas=document.createElement("canvas");canvas.width=520;canvas.height=640;drawTheo(canvas.getContext("2d"),p,f,2,view);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;return t}
export function Theo({frame,p,shot,camera}){
 const intent=shot.index===1?.19:shot.index===5?-.30:shot.index===19?.13:0;
 const view=clamp(Math.atan2(camera.eye[0],camera.eye[2])*.65+intent,-.88,.88);
 const t=useMemo(()=>createTexture(p,frame,view),[]);useLayoutEffect(()=>{drawTheo(t.image.getContext("2d"),p,frame,2,view);t.needsUpdate=true},[t,p,frame,view]);useEffect(()=>()=>t.dispose(),[t]);
 // Keep the silhouette partly facing the lens; its face supplies the turn.
 const yaw=Math.atan2(camera.eye[0],camera.eye[2])*.55;
 const x=shot.index===1?.35*p.reach:shot.index===19?.46*p.reach:shot.index===20?.46*p.reach:0;
 return <group name="theo" position={[x,0,0]} rotation={[0,yaw,0]}><group rotation={[0,0,p.angle]}>
 <mesh name="theo-cutout" castShadow position={[0,0,.012]}><planeGeometry args={[1.58,1.945]}/><meshBasicMaterial map={t} transparent alphaTest={.35} side={THREE.DoubleSide} toneMapped={false} depthWrite/><meshDepthMaterial attach="customDepthMaterial" map={t} alphaTest={.35} depthPacking={THREE.RGBADepthPacking} side={THREE.DoubleSide}/></mesh>
 </group></group>
}

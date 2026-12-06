import React,{useMemo,useLayoutEffect,useEffect} from "react";
import * as THREE from "three";
import {clamp,smooth,poseAt,jumpAt} from "./timeline.mjs";
const INK="#282629";
const COLORS=["#bf7058","#5d879d","#748e58","#9c78b0","#d29c43","#718d91","#bd7889","#66718e","#b28762","#8b9955","#a16b54","#63958e"];
export const BENTO={shirt:"#E5AD45",hair:"#69452e",skin:"#fff6e8",shoe:"#39383d",kind:"bento"};
export const CLARA={shirt:"#438E9F",hair:"#79543e",skin:"#fff6e8",shoe:"#39383d",kind:"clara"};
const variant=i=>({shirt:COLORS[i%12],hair:["#423733","#63452e","#302d32","#9a7758"][i%4],skin:["#fff6e8","#e9c9a6","#f7e4c9","#d6aa85"][i%4],shoe:"#423b38",kind:i%5===0?"cap":i%5===1?"bun":i%5===2?"glasses":"short"});
function path(c,p,fill,stroke=INK,width=2){const s=new Path2D(p);if(fill){c.fillStyle=fill;c.fill(s)}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(s)}}
function ellipse(c,x,y,rx,ry,fill,stroke=INK,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function line(c,pts,color=INK,w=4){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function grad(c,x,y,x2,y2,a,b){let g=c.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function tint(hex,s){return "#"+hex.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*s).toString(16).padStart(2,"0")).join("")}
// V6 road collection proportions: round 43-unit head, compact curved shirt,
// 6–7-unit dark limbs and small rounded hands/shoes. Original hair/wardrobe.
function joint(a,b,len,sign){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(.001,Math.hypot(dx,dy));let h=Math.sqrt(Math.max(0,len*len-d*d/4));return [(a[0]+b[0])/2-sign*dy/d*h,(a[1]+b[1])/2+sign*dx/d*h]}
export function drawActor(c,style,p,frame,quality=1){
 c.setTransform(quality,0,0,quality,0,0);c.clearRect(0,0,256,320);c.lineCap="round";c.lineJoin="round";
 const crouch=clamp(p.crouch||0),arm=p.arms||0,cy=24*crouch,blink=(frame%121>=117),look=p.look||0;
 const headY=76+cy, hipY=218+cy, shoulderY=159+cy, footY=301;
 const k=style.kind,skin=style.skin,shirt=style.shirt,hair=style.hair,shoe=style.shoe;
 for(const s of [-1,1]){let hip=[128+s*13,hipY],foot=[128+s*23,footY-7],knee=joint(hip,foot,40,-s);line(c,[hip,knee,foot],"#303038",8);ellipse(c,foot[0]+s*4,footY-5,15,7,shoe,INK,2);line(c,[[foot[0]+s*2,footY-9],[foot[0]+s*12,footY-9]],"#85796d",1.4)}
 let hands=[];
 for(const s of [-1,1]){let a=[128+s*27,shoulderY],hand=p.paper?[128+s*47,208+cy*.15]:[128+s*(47+Math.max(0,arm)*13),shoulderY+47-arm*71];let el=joint(a,hand,33,s);line(c,[a,el,hand],INK,7);hands.push(hand)}
 if(k==="clara"||k==="bun")ellipse(c,174,headY-24,18,23,hair,INK,3);
 path(c,"M101 "+(151+cy)+" Q128 "+(140+cy)+" 155 "+(151+cy)+" Q165 "+(173+cy)+" 158 "+(211+cy)+" Q128 "+(230+cy)+" 98 "+(211+cy)+" Q91 "+(173+cy)+" 101 "+(151+cy)+"Z",grad(c,99,151+cy,158,222+cy,shirt,tint(shirt,.72)),INK,3);
 path(c,"M108 "+(151+cy)+" Q128 "+(164+cy)+" 148 "+(151+cy),null,tint(shirt,.57),2.5);
 if(k==="clara"){line(c,[[115,153+cy],[135,187+cy],[145,153+cy]],"#24525c",2);path(c,"M129 "+(183+cy)+" h19 v22 h-19Z","#f4f0d6","#38505a",1.5);line(c,[[133,196+cy],[144,196+cy]],"#6f8d8e",1.5)}
 else {path(c,"M142 "+(169+cy)+" h13 v15 q-6 5 -13 0Z",null,tint(shirt,.63),1.5)}
 const g=c.createRadialGradient(109,headY-19,5,128,headY,59);g.addColorStop(0,"#fffdf4");g.addColorStop(.68,skin);g.addColorStop(1,tint(skin,.83));ellipse(c,128,headY,57,56,g,INK,4);
 if(k==="cap"){path(c,"M73 "+(headY-12)+" Q62 "+(headY-70)+" 126 "+(headY-67)+" Q184 "+(headY-65)+" 185 "+(headY-11)+" Q130 "+(headY-35)+" 73 "+(headY-12)+"Z",shirt,INK,3);path(c,"M125 "+(headY-22)+" Q168 "+(headY-37)+" 193 "+(headY-12)+" Q178 "+(headY-2)+" 125 "+(headY-22)+"Z",tint(shirt,.7),INK,2)}
 else {path(c,"M73 "+(headY-5)+" Q61 "+(headY-66)+" 126 "+(headY-62)+" Q184 "+(headY-64)+" 185 "+(headY-7)+" Q167 "+(headY-28)+" 151 "+(headY-32)+" Q137 "+(headY-14)+" 119 "+(headY-28)+" Q95 "+(headY-15)+" 73 "+(headY-5)+"Z",grad(c,90,headY-58,160,headY-9,hair,tint(hair,.65)),INK,3);path(c,"M85 "+(headY-31)+" Q106 "+(headY-54)+" 135 "+(headY-49)+" M112 "+(headY-38)+" Q141 "+(headY-58)+" 167 "+(headY-34),null,tint(hair,.88),2.2)}
 const eyeY=headY+4,ex=look*5,em=p.emotion||"neutral";
 if(em==="shock"){for(const s of [-1,1]){ellipse(c,128+s*27,eyeY,11,14,"#fff",INK,2.5);ellipse(c,128+s*27+ex,eyeY+1,4,6,INK,null)}ellipse(c,128,headY+30,8,10,"#3c2b2b",INK,2)}
 else if(em==="smile"||blink){for(const s of [-1,1]){let x=128+s*27;path(c,"M"+(x-9)+" "+eyeY+" Q"+x+" "+(eyeY-12)+" "+(x+9)+" "+eyeY,null,INK,3)}path(c,"M114 "+(headY+25)+" Q128 "+(headY+44)+" 142 "+(headY+25),null,INK,3)}
 else {for(const s of [-1,1]){ellipse(c,128+s*27+ex,eyeY,4,5.5,INK,null);if(em==="focus")line(c,[[128+s*27-9,eyeY-13-s*4],[128+s*27+9,eyeY-13+s*4]],INK,3);if(em==="confused")line(c,[[128+s*27-9,eyeY-16],[128+s*27+9,eyeY-13+s*4]],INK,2.5)}path(c,em==="confused"?"M116 "+(headY+32)+" Q128 "+(headY+22)+" 140 "+(headY+32):"M116 "+(headY+26)+" Q128 "+(headY+32)+" 140 "+(headY+26),null,INK,2.5)}
 if(k==="clara"||k==="glasses"){for(const s of [-1,1])ellipse(c,128+s*27,eyeY,16,15,null,"#333640",2.6);line(c,[[117,eyeY],[139,eyeY]],"#333640",2)}
 if(p.paper){let y=hands[0][1];path(c,"M"+hands[0][0]+" "+(y-13)+" L"+hands[1][0]+" "+(y-13)+" L"+hands[1][0]+" "+(y+42)+" L"+hands[0][0]+" "+(y+42)+"Z","#fff4d9","#7e786b",1.5);for(let n=0;n<4;n++)line(c,[[88,y+n*10],[168,y+n*10]],"#ded3ba",.7);let pts=[];for(let n=0;n<75;n++){let z=n/74,am=Math.exp(-Math.pow((z-.54)/.22,2));pts.push([91+n, y+16+Math.sin(n*1.7)*am*13])}line(c,pts,"#9c4540",1.8)}
 for(const h of hands)ellipse(c,h[0],h[1],7,7,"#37353a",INK,1.5);
}
function makeTexture(style,p,frame,quality){const canvas=document.createElement("canvas");canvas.width=256*quality;canvas.height=320*quality;drawActor(canvas.getContext("2d"),style,p,frame,quality);let tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;return tex}
function useActorTexture(style,p,frame,quality=1){const tex=useMemo(()=>makeTexture(style,p,frame,quality),[style,quality]);useLayoutEffect(()=>{drawActor(tex.image.getContext("2d"),style,p,frame,quality);tex.needsUpdate=true},[tex,style,p,frame,quality]);useEffect(()=>()=>tex.dispose(),[tex]);return tex}
export function Actor({id,position,style,p,frame,yaw=0,height=1.82}){const tex=useActorTexture(style,p,frame,2);return <group name={id} position={[position[0],position[1]+(p.air||0),position[2]]} rotation={[0,yaw,0]}><mesh position={[0,height*0.5-0.085,0]} castShadow><planeGeometry args={[height*.8,height]}/><meshBasicMaterial map={tex} transparent alphaTest={.5} depthWrite side={THREE.DoubleSide} toneMapped={false}/><meshDepthMaterial attach="customDepthMaterial" map={tex} alphaTest={.5} depthPacking={THREE.RGBADepthPacking} side={THREE.DoubleSide}/></mesh></group>}
const crowdRows=Array.from({length:12},(_,j)=>{const a=[];for(let r=0;r<38;r++)for(let c=0;c<40;c++){let n=r*40+c;if(n%12!==j)continue;let x=(c-19.5)*1.16,z=-1.65-r*1.34;let v=((n*1664525+1013904223)>>>0)/4294967296; if(r<1&&Math.abs(x)<2.8)continue;a.push({x:x+(v-.5)*.16,z:z+(v-.5)*.12,h:1.57+.3*v})}return a});
const styles=Array.from({length:12},(_,i)=>variant(i));
function CrowdGroup({index,p,frame}){const ref=React.useRef(),style=styles[index],tex=useActorTexture(style,p,frame,1),rows=crowdRows[index],geo=useMemo(()=>new THREE.PlaneGeometry(.8,1),[]),dummy=useMemo(()=>new THREE.Object3D(),[]);useLayoutEffect(()=>{let m=ref.current;if(!m)return;rows.forEach((v,i)=>{dummy.position.set(v.x,v.h*.5-.045+(p.air||0),v.z);dummy.scale.set(v.h,v.h,1);dummy.rotation.set(0,(index%3-1)*.09,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere()},[p.air,index,rows,dummy]);useEffect(()=>()=>geo.dispose(),[geo]);return <instancedMesh ref={ref} args={[geo,undefined,rows.length]} dispose={null}><meshBasicMaterial map={tex} transparent alphaTest={.5} depthWrite side={THREE.DoubleSide} toneMapped={false}/></instancedMesh>}
export function Crowd({frame,beat}){const p=poseAt(frame);return <>{styles.map((_,i)=><CrowdGroup key={i} index={i} frame={frame} p={{...p,paper:false,emotion:"neutral",look:0,crouch:clamp(p.crouch+(p.crouch>0?Math.sin(i)*.06:0))}}/>)}</>}

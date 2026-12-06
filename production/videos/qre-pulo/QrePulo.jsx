import React from "react";
import {AbsoluteFill,useCurrentFrame,useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {CameraRig,Field,Space,Atom,Ground} from "./Worlds.jsx";
import {beatAt,FRAMES,FPS,WIDTH,HEIGHT,smooth} from "./timeline.mjs";

function Graphics({frame,beat}){
 let label=beat.label;const i=beat.index;
 if(i===5)label=String(3-Math.min(2,Math.floor(beat.local/15)));
 if(i===6&&beat.local<12)label="PULOU!";
 if(i===14&&beat.u<.35)label="FORA DE ESCALA";
 const visible=!!label;
 if(!visible)return null;
 const big=i===5||i===6;
 const low=i===8||i===9||i===15;
 const color=i===5||i===6||i===2||i===14?"#F8CF73":"#FFF7E4";
 const alpha=i===0||i===5?1:Math.min(1,.65+beat.local/5);
 return <div style={{position:"absolute",left:"8%",right:"12%",top:low?"20%":i===14?"12%":big?"10%":"11%",textAlign:"center",pointerEvents:"none",color,fontFamily:"Arial, sans-serif",fontSize:big?140:i===12?74:80,lineHeight:1.03,fontWeight:900,letterSpacing:-1.2,textShadow:"0 4px 0 #27313b, 0 6px 9px #15212dcc",opacity:alpha}}>{label}{i===14&&beat.u>=.35?<div style={{fontSize:36,marginTop:18,letterSpacing:1.8}}>FORA DE ESCALA</div>:null}</div>
}
export function QrePulo(){
 const frame=useCurrentFrame(),{width,height}=useVideoConfig(),beat=beatAt(frame);
 return <AbsoluteFill style={{backgroundColor:"#142639"}}>
 <ThreeCanvas width={width} height={height} camera={{fov:40,near:.05,far:180,position:[0,2,6]}} shadows dpr={1} gl={{antialias:true,alpha:false,preserveDrawingBuffer:true}}>
 <CameraRig frame={frame}/>
 {beat.world==="field"?<Field frame={frame} beat={beat}/>:beat.world==="space"?<Space frame={frame} beat={beat}/>:beat.world==="atom"?<Atom frame={frame} beat={beat}/>:<Ground frame={frame} beat={beat}/>}
 </ThreeCanvas>
 <Graphics frame={frame} beat={beat}/>
 </AbsoluteFill>
}
export {FRAMES,FPS,WIDTH,HEIGHT};

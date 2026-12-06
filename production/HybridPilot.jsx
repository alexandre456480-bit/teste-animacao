import React from "react";
import {AbsoluteFill,Html5Audio,Sequence,staticFile,useCurrentFrame,useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {CameraRig,World} from "./World.jsx";
import {Stickman} from "./Stickman.jsx";
import {shotAt,FRAME_COUNT} from "./timeline.mjs";
export function validateMedia({narration,captions}){
 if(narration!==null&&(typeof narration!=="string"||!narration.trim()||narration.includes("..")||narration.includes(":")||narration.startsWith("/")))throw Error("narration must be a local public/ file or null");
 if(!Array.isArray(captions))throw Error("captions must be an array");
 let end=0;for(const c of captions){if(!c||!Number.isInteger(c.start)||!Number.isInteger(c.end)||c.start<end||c.start<0||c.end<=c.start||c.end>FRAME_COUNT||typeof c.text!=="string"||!c.text.trim())throw Error("invalid caption interval");end=c.end;}
}
export function HybridPilot({narration=null,captions=[]}){
 const frame=useCurrentFrame(),{width,height}=useVideoConfig(),shot=shotAt(frame);
 validateMedia({narration,captions});
 return <AbsoluteFill style={{backgroundColor:"#283C48"}}>
 <ThreeCanvas width={width} height={height} camera={{fov:45,near:.08,far:180,position:[1.8,2.4,-6.5]}} shadows dpr={1} gl={{antialias:true,alpha:false,preserveDrawingBuffer:true}}>
 <CameraRig frame={frame}/>
 <World name={shot.world} mood={shot.mood}><Stickman frame={frame}/></World>
 </ThreeCanvas>
 {narration?<Html5Audio src={staticFile(narration)}/>:null}
 {captions.map((c,i)=><Sequence key={i} from={c.start} durationInFrames={c.end-c.start} layout="none"><div style={{position:"absolute",left:"8%",right:"16%",bottom:"20%",fontFamily:"Arial, sans-serif",fontSize:58,fontWeight:800,color:"#fff",textAlign:"center",lineHeight:1.1,textShadow:"0 3px 4px #101018, 0 0 8px #101018"}}>{c.text}</div></Sequence>)}
 </AbsoluteFill>;
}

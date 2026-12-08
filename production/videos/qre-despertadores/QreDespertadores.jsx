import React from "react";
import {AbsoluteFill,useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import plan from "../../semantic-plans/QreDespertadores.json";
import {compilePlan,useSemanticFrame} from "../../semantic-runtime.mjs";
import {Scene,Camera} from "./World.jsx";
const compiled=compilePlan(plan);
export function QreDespertadores(){const {frame,beat,focus}=useSemanticFrame(compiled,plan),{width,height}=useVideoConfig();const index=Number(beat.id.slice(1))-1,u=(frame-beat.start)/(beat.end-beat.start-1);
return <AbsoluteFill style={{backgroundColor:"#27384c"}}><ThreeCanvas width={width} height={height} camera={{position:[1,2,5],fov:42,near:.05,far:100}} shadows dpr={1} gl={{antialias:true,alpha:false,preserveDrawingBuffer:true}}><Camera index={index} u={u}/><Scene frame={frame} index={index} u={u}/></ThreeCanvas></AbsoluteFill>}

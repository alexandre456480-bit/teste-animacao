import React from "react";
import {AbsoluteFill,useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import plan from "../../semantic-plans/QreChicago.json";
import {compilePlan,useSemanticFrame} from "../../semantic-runtime.mjs";
import {Camera,ChicagoWorld,heightAt} from "./ChicagoWorld.jsx";
const compiled=compilePlan(plan);
function Label({children,top=192}){return <div style={{position:"absolute",top,left:84,right:162,textAlign:"center",fontFamily:"Arial,sans-serif",fontWeight:800,fontSize:48,letterSpacing:2,color:"#fff5dd",textShadow:"0 3px 4px #252828,0 0 8px #252828",pointerEvents:"none"}}>{children}</div>}
export function QreChicago(){const {frame,beat,state}=useSemanticFrame(compiled,plan),{width,height}=useVideoConfig();const index=Number(beat.id.slice(1))-1,u=(frame-beat.start)/Math.max(1,beat.end-beat.start-1),lift=heightAt(index,u);
return <AbsoluteFill style={{backgroundColor:"#a9c3cc"}}><ThreeCanvas width={width} height={height} camera={{position:[9,4,21],fov:40,near:.04,far:110}} shadows dpr={1} gl={{antialias:true,alpha:false,preserveDrawingBuffer:true}}><Camera index={index} u={u} height={lift}/><ChicagoWorld index={index} u={u} frame={frame} state={state} height={lift}/></ThreeCanvas>{index===5?<Label>CHICAGO, 1861</Label>:index===12||index===13||index===25?<Label>ESQUEMA · FORA DE ESCALA</Label>:index===22?<Label>≈ 1,8 m</Label>:index===23?<Label>DIAS DE TRABALHO</Label>:null}</AbsoluteFill>}

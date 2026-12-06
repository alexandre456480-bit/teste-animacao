import React from "react";
import {AbsoluteFill,useCurrentFrame,useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {CameraRig,Tunnel,Earth} from "./Worlds.jsx";
import {shotAt,motionAt,cameraAt,FRAMES,FPS,WIDTH,HEIGHT,clamp,smooth} from "./timeline.mjs";
const ink="#f5f1e4",gold="#f6d084",cyan="#a5e5e6";
function Heading({children,top="10%",small=false,color=ink}){return <div style={{position:"absolute",left:"8%",right:"13%",top,textAlign:"center",fontFamily:"Arial, sans-serif",fontSize:small?48:72,fontWeight:900,lineHeight:1.06,letterSpacing:-.7,color,textShadow:"0 4px 0 #25303a, 0 7px 12px #151820bb"}}>{children}</div>}
function Pill({children,color=ink}){return <div style={{display:"inline-block",padding:"13px 22px",borderRadius:12,background:"#172b3ddd",border:"2px solid #ffffff44",fontSize:41,fontWeight:800,color}}>{children}</div>}
function Gauge({name,value,color,zero=false}){return <div style={{width:370,display:"flex",flexDirection:"column",gap:11}}><div style={{display:"flex",justifyContent:"space-between",fontSize:34,fontWeight:800,color:ink}}><span>{name}</span>{zero?<span style={{color}}>0</span>:null}</div><div style={{height:16,borderRadius:8,background:"#253341",border:"2px solid #f2e8da44",overflow:"hidden"}}><div style={{height:"100%",width:(clamp(value)*100)+"%",background:color,borderRadius:8}}/></div></div>}
function Clock({u}){const a=-Math.PI/2+Math.PI*2*smooth(u)*.63;return <div style={{position:"absolute",left:"16%",right:"20%",top:"70%",display:"flex",alignItems:"center",justifyContent:"center",gap:26,color:ink,fontFamily:"Arial,sans-serif"}}><svg width="118" height="118" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#20364c" stroke="#c4dce2" strokeWidth="4"/>{Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return <line key={i} x1={50+Math.sin(t)*35} y1={50+Math.cos(t)*35} x2={50+Math.sin(t)*41} y2={50+Math.cos(t)*41} stroke="#e4dfce" strokeWidth="2"/>})}<line x1="50" y1="50" x2={50+Math.cos(a)*34} y2={50+Math.sin(a)*34} stroke="#f6d084" strokeWidth="4" strokeLinecap="round"/><line x1="50" y1="50" x2="38" y2="29" stroke="#e4dfce" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="50" r="4" fill="#f6d084"/></svg><div><div style={{fontSize:70,fontWeight:900,color:gold,lineHeight:1}}>≈ 38 MIN</div><div style={{fontSize:32,fontWeight:700,marginTop:8}}>TEMPO TEÓRICO DA TRAVESSIA</div></div></div>}
function Graphics({frame,shot,p}){
 const i=shot.index;
 if(i===2)return <Heading small top="13%">A SAÍDA FICA LÁ EM CIMA?</Heading>;
 if(i===3)return <><Heading color={gold}>EXPERIMENTO MENTAL</Heading><Heading top="72%" small>O TÚNEL ATRAVESSA O PLANETA</Heading></>;
 if(i===4)return <Heading small color={gold}>CALOR E PRESSÃO EXTREMOS</Heading>;
 if(i===5)return <Heading small color={cyan}>PROTEÇÃO FICTÍCIA</Heading>;
 if(i===6)return <><Heading small>UM TÚNEL RETO, DE PONTA A PONTA</Heading><div style={{position:"absolute",top:"72%",left:"10%",right:"13%",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:12,fontFamily:"Arial,sans-serif"}}><Pill>VÁCUO</Pill><Pill>SEM ATRITO</Pill><Pill>SEM ROTAÇÃO</Pill></div></>;
 if(i===7)return <Heading small>MANTO SÓLIDO</Heading>;
 if(i===10)return <><Heading color={gold}>NÚCLEO EXTERNO</Heading><Heading small top="72%">METAL LÍQUIDO FORA DA BARREIRA</Heading></>;
 if(i===11||i===12)return <><Heading color={gold}>{i===11?"O CENTRO DO PLANETA":"VELOCIDADE MÁXIMA!"}</Heading><div style={{position:"absolute",left:"12%",right:"15%",top:"73%",display:"flex",justifyContent:"center",gap:22,fontFamily:"Arial,sans-serif"}}><Gauge name="GRAVIDADE" value={i===12&&shot.u<.18?0:Math.abs(p.gravity)} color={gold} zero={Math.abs(p.gravity)<.02}/><Gauge name="VELOCIDADE" value={Math.abs(p.velocity)} color={cyan}/></div>{(i===11&&shot.u>.8||i===12&&shot.u<.25)?<Heading top="20%" small color={cyan}>g = 0 NO CENTRO</Heading>:null}</>;
 if(i===14)return <><Heading small>AGORA, A GRAVIDADE FREIA</Heading><div style={{position:"absolute",top:"72%",left:"12%",right:"15%",display:"flex",justifyContent:"center",gap:18,fontFamily:"Arial,sans-serif"}}><Pill color={cyan}>VELOCIDADE</Pill><Pill color={gold}>GRAVIDADE</Pill></div></>;
 if(i===15)return <><Heading small>MODELO IDEALIZADO</Heading><Clock u={shot.u}/></>;
 return null;
}
export function QreTunel(){const frame=useCurrentFrame(),{width,height}=useVideoConfig(),shot=shotAt(frame),p=motionAt(frame),camera=cameraAt(frame);
 return <AbsoluteFill style={{backgroundColor:"#192b40"}}>
 <ThreeCanvas width={width} height={height} camera={{fov:47,near:.04,far:180,position:[1.55,-2.45,3.1]}} shadows dpr={1} gl={{antialias:true,alpha:false,preserveDrawingBuffer:true}}>
 <CameraRig frame={frame}/>
 {shot.world==="earth"?<Earth frame={frame} shot={shot} p={p}/>:<Tunnel frame={frame} shot={shot} p={p} camera={camera}/>}
 </ThreeCanvas><Graphics frame={frame} shot={shot} p={p}/>
 </AbsoluteFill>}
export {FRAMES,FPS,WIDTH,HEIGHT};

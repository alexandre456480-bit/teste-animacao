import React,{useMemo,useEffect,useLayoutEffect} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {Actor} from "./Actors.jsx";
export const clamp=x=>Math.max(0,Math.min(1,x));export const ease=x=>{x=clamp(x);return x*x*(3-2*x)};export const lerp=(a,b,u)=>a+(b-a)*u;
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function useTexture(w,h,paint){const t=useMemo(()=>{let c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t},[]);useEffect(()=>()=>t.dispose(),[t]);return t}
function Box({at,size,color="#9b8063",map,cast=true,rot=[0,0,0],metal=0}){return <mesh position={at} rotation={rot} castShadow={cast} receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} map={map||null} roughness={.86} metalness={metal}/></mesh>}
function Ball({at,r=.09,color="#d8b35e",scale=[1,1,1]}){return <mesh position={at} scale={scale} castShadow><sphereGeometry args={[r,16,12]}/><meshStandardMaterial color={color} roughness={.67}/></mesh>}
export function Rod({a,b,r=.035,color="#795d3d"}){let av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),d=bv.clone().sub(av),mid=av.clone().add(bv).multiplyScalar(.5),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return <mesh position={mid.toArray()} quaternion={q} castShadow receiveShadow><cylinderGeometry args={[r,r,Math.max(.001,d.length()),10]}/><meshStandardMaterial color={color} roughness={.72}/></mesh>}
function Coin({at,r=.075,rot=0}){return <group position={at} rotation={[0,rot,0]}><mesh rotation={[Math.PI/2,0,0]} castShadow><cylinderGeometry args={[r,r,.026,20]}/><meshStandardMaterial color="#cba858" metalness={.5} roughness={.42}/></mesh><mesh><torusGeometry args={[r*.76,.008,5,24]}/><meshStandardMaterial color="#f2d787"/></mesh></group>}
function BrickTexture(){return useTexture(512,512,(c,w,h)=>{let r=rng(729);c.fillStyle="#8a7769";c.fillRect(0,0,w,h);for(let y=0;y<16;y++){for(let x=-1;x<8;x++){let xx=x*64+(y%2)*32,yy=y*32,n=r();c.fillStyle="rgb("+Math.floor(151+n*37)+","+Math.floor(90+n*27)+","+Math.floor(68+n*20)+")";c.fillRect(xx+1,yy+1,61,29);c.fillStyle="#ffffff16";c.fillRect(xx+3,yy+3,58,2);c.fillStyle="#3b242221";c.fillRect(xx+3,yy+27,58,2)}}})}
function WoodTexture(){return useTexture(512,512,(c,w,h)=>{let r=rng(883);for(let y=0;y<8;y++){let n=r();c.fillStyle="rgb("+Math.floor(138+n*32)+","+Math.floor(102+n*22)+","+Math.floor(74+n*20)+")";c.fillRect(0,y*64,w,63);c.strokeStyle="#614a3655";c.lineWidth=1.2;for(let k=0;k<8;k++){let yy=y*64+r()*60;c.beginPath();c.moveTo(0,yy);c.bezierCurveTo(120,yy+4,360,yy-5,512,yy+1);c.stroke()}}})}
function CobbleTexture(){return useTexture(512,512,(c,w,h)=>{let r=rng(19);c.fillStyle="#494b52";c.fillRect(0,0,w,h);for(let y=0;y<9;y++)for(let x=-1;x<8;x++){let n=Math.floor(86+r()*29),xx=x*76+(y%2)*38,yy=y*58;c.fillStyle="rgb("+n+","+(n+1)+","+(n+5)+")";c.beginPath();c.roundRect(xx+2,yy+2,72,54,7);c.fill();c.fillStyle="#ffffff11";c.fillRect(xx+9,yy+5,51,2)}})}
function Window({at,w=.94,h=1.18,lit=false,inside=false,open=false}){let glass=lit?"#f4be75":"#436788";return <group position={at}>
 <Box at={[0,0,0]} size={[w+.16,h+.16,.13]} color="#6d5143"/>
 <mesh position={[0,0,.079]}><planeGeometry args={[w,h]}/><meshBasicMaterial color={glass}/></mesh>
 {[-1,1].map(s=><Box key={s} at={[s*w*.5,0,.12]} size={[.07,h+.12,.12]} color="#e1c9a7"/>)}
 {[-1,0,1].map(s=><Box key={s} at={[0,s*h*.5,.12]} size={[w,.055,.12]} color="#e1c9a7"/>)}
 <Box at={[0,0,.12]} size={[.055,h,.12]} color="#e1c9a7"/>
 <Box at={[0,-h*.55,.16]} size={[w+.26,.10,.29]} color="#9b9a90"/>
 {[-1,1].map(s=><mesh key={s} position={[s*w*.25,.05,.10]} rotation={[0,0,-.38]}><planeGeometry args={[.045,h*.64]}/><meshBasicMaterial color="#d5e6ed" transparent opacity={lit?.17:.25} depthWrite={false}/></mesh>)}
 </group>}
function Door({at}){return <group position={at}><Box at={[0,0,0]} size={[.99,1.98,.12]} color="#44392f"/><Box at={[0,0,.08]} size={[.83,1.83,.10]} color="#53695e"/>{[-.23,.23].map(x=><Box key={x} at={[x,0,.145]} size={[.018,1.65,.022]} color="#354c45"/>)}<Ball at={[.3,-.09,.18]} r={.047} color="#cba858"/><Box at={[0,-1.01,.18]} size={[1.16,.13,.43]} color="#8a8178"/></group>}
function House({x,z,brick,lit,neighbor=false}){return <group position={[x,0,z]}>
 <Box at={[0,2.20,-.61]} size={[3.25,4.4,1.8]} color="#d4b6a4" map={brick}/>
 <Box at={[0,4.42,-.61]} size={[3.45,.20,1.95]} color="#47464e"/>
 <Box at={[0,4.83,-.61]} size={[3.61,.14,2.12]} rot={[0,0,.02]} color="#4d5059"/>
 <Box at={[.99,5.04,-.95]} size={[.43,1.0,.46]} color="#ad826f" map={brick}/>
 <Box at={[.99,5.58,-.95]} size={[.55,.13,.56]} color="#5b5252"/>
 <Door at={[-.78,1.05,.32]}/><Window at={[.71,1.50,.32]} lit={false} w={.88} h={1.0}/>
 <Window at={[-.72,3.15,.32]} lit={lit} w={.91} h={1.24}/><Window at={[.76,3.15,.32]} lit={neighbor} w={.91} h={1.24}/>
 <Box at={[0,2.38,.39]} size={[3.28,.09,.10]} color="#9b8170"/>
 </group>}
function Lamp({at}){return <group position={at}><Rod a={[0,0,0]} b={[0,2.7,0]} r={.055} color="#30383e"/><Box at={[0,2.8,0]} size={[.30,.38,.30]} color="#4e4b46"/><mesh position={[0,2.8,.16]}><planeGeometry args={[.23,.29]}/><meshBasicMaterial color="#ffd89d"/></mesh><pointLight position={[0,2.7,.4]} intensity={7} color="#ffc889" distance={5} decay={2}/><Box at={[0,3.04,0]} size={[.42,.1,.42]} color="#35363d"/></group>}
function Smoke({frame,at}){return <group position={at}>{Array.from({length:8},(_,i)=>{let q=((frame*.012+i/8)%1);return <mesh key={i} position={[q*1.4, q*2.4,Math.sin(i+q)*.22]} scale={[.24+q*.40,.19+q*.32,.23+q*.35]}><sphereGeometry args={[1,9,7]}/><meshBasicMaterial color="#7e8593" transparent opacity={(1-q)*.28} depthWrite={false}/></mesh>})}</group>}
function Factory({at,brick,frame}){return <group position={at}><Box at={[0,2.0,-1.3]} size={[6.7,4,2.6]} map={brick} color="#b9a49a"/><Box at={[0,4.1,-1.3]} size={[6.9,.22,2.8]} color="#464b53"/><Box at={[2.2,5.0,-1.8]} size={[.67,3.8,.67]} color="#77645e" map={brick}/><Smoke at={[2.2,7.0,-1.8]} frame={frame}/><Box at={[-1.8,5.2,-1.8]} size={[.58,3.2,.58]} color="#74625b" map={brick}/><Smoke at={[-1.8,6.9,-1.8]} frame={frame+30}/>
 <Box at={[0,1.25,.07]} size={[1.85,2.5,.17]} color="#34363e"/><Box at={[-.98,1.25,.19]} size={[.13,2.6,.2]} color="#a48d78"/><Box at={[.98,1.25,.19]} size={[.13,2.6,.2]} color="#a48d78"/>
 {[-2.5,2.5].map(x=><Window key={x} at={[x,2.9,.10]} w={1.10} h={1.34} lit/>)}<Box at={[0,2.95,.16]} size={[2.05,.49,.16]} color="#7f827a"/>
 </group>}
function StreetSet({frame,index,u}){const brick=BrickTexture(),cobbles=CobbleTexture();cobbles.wrapS=cobbles.wrapT=THREE.RepeatWrapping;cobbles.repeat.set(9,12);
 const dawn=clamp(frame/2096),factory=[3,4].includes(index);return <>
 <color attach="background" args={[dawn>.58?"#8493a0":"#283c5b"]}/><fog attach="fog" args={["#77818b",16,55]}/>
 <hemisphereLight color={dawn>.58?"#e4dbca":"#a9c7f4"} groundColor="#76675e" intensity={1.65}/><directionalLight position={[-3,7,5]} color={dawn>.58?"#f6cf9e":"#c7dafd"} intensity={1.65} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-normalBias={.02}/>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[70,70]}/><meshStandardMaterial map={cobbles} roughness={1}/></mesh>
 <Box at={[0,.055,-.38]} size={[27,.11,1.45]} color="#898983"/><Box at={[0,.10,.38]} size={[27,.09,.16]} color="#a6a29a"/>
 {factory?<Factory at={[0,.11,-1.1]} brick={brick} frame={frame}/>:<>{[-2,-1,0,1,2].map(j=><House key={j} x={j*3.28} z={-1.65} brick={brick} lit={j===0&&(index>=9||index===1)||index===15&&u>(j+2)*.17} neighbor={j===0&&index>=10&&index<=11||index===15&&u>(j+2)*.19}/>)}</>}
 {!factory&&[-5.0,4.8].map(x=><Lamp key={x} at={[x,.13,.60]}/>)}
 {Array.from({length:6},(_,i)=><group key={i} position={[(i-2.5)*3.8,0,-10-i%2*3]}><Box at={[0,2.7,0]} size={[3.1,5.4,2.2]} color="#747681"/><Box at={[.8,5.9,0]} size={[.5,1.5,.5]} color="#686975"/><Smoke at={[.8,6.7,0]} frame={frame+i*18}/></group>)}
 </>}
function Clock({at,scale=1,frame,ring=false}){let t=(ring?frame*.08:frame*.001);return <group position={at} scale={scale}><mesh rotation={[Math.PI/2,0,0]} castShadow><cylinderGeometry args={[.39,.39,.22,48]}/><meshStandardMaterial color="#a07a4f" metalness={.35} roughness={.4}/></mesh><mesh position={[0,0,.118]}><circleGeometry args={[.348,48]}/><meshBasicMaterial color="#f4e8c7"/></mesh>{Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;return <Box key={i} at={[Math.sin(a)*.29,Math.cos(a)*.29,.13]} size={[.012,.044,.014]} rot={[0,0,-a]} color="#4f4139" cast={false}/>})}<Rod a={[0,0,.155]} b={[Math.sin(t)*.25,Math.cos(t)*.25,.155]} r={.012} color="#413a37"/><Rod a={[0,0,.16]} b={[-.1,.12,.16]} r={.019} color="#413a37"/><Ball at={[0,0,.17]} r={.025} color="#615046"/>{[-1,1].map(s=><Ball key={s} at={[s*.29,.37,0]} r={.14} color="#bc945c" scale={[1,.61,.9]}/>)}<Rod a={[-.26,-.3,0]} b={[-.33,-.46,0]} r={.035} color="#675641"/><Rod a={[.26,-.3,0]} b={[.33,-.46,0]} r={.035} color="#675641"/></group>}
function Phone({at,frame,pressed=false,scale=1}){const tex=useTexture(256,448,(c,w,h)=>{c.fillStyle="#21303e";c.fillRect(0,0,w,h)});useLayoutEffect(()=>{const c=tex.image.getContext("2d");c.fillStyle="#21303e";c.fillRect(0,0,256,448);let g=c.createLinearGradient(0,0,256,448);g.addColorStop(0,"#365970");g.addColorStop(1,"#172432");c.fillStyle=g;c.fillRect(9,9,238,430);c.textAlign="center";c.fillStyle="#f7efe3";c.font="bold 60px Arial";c.fillText(pressed?"06:05":"06:00",128,102);c.font="bold 22px Arial";c.fillText(pressed?"Próximo alarme":"ALARME",128,145);c.fillStyle=pressed?"#5d7c79":"#e4a55d";c.beginPath();c.roundRect(30,220,196,65,22);c.fill();c.fillStyle="#172432";c.font="bold 24px Arial";c.fillText(pressed?"ADIADO":"SONECA",128,260);c.fillStyle="#cbd9df";c.font="18px Arial";c.fillText("Desligar",128,325);tex.needsUpdate=true},[pressed,tex]);return <group position={at} scale={scale} rotation={[0,0,pressed?0:Math.sin(frame*.7)*.012]}><Box at={[0,0,0]} size={[.57,1.01,.09]} color="#20262e" metal={.4}/><mesh position={[0,0,.048]}><planeGeometry args={[.52,.96]}/><meshBasicMaterial map={tex} toneMapped={false}/></mesh></group>}
function Room({frame,index,u,modern=false}){const wood=WoodTexture(),sleep=index===0||index>=18,awake=index===0?ease((u-.25)/.4):index===14?ease((u-.4)/.25):index===18?.18:0;return <>
 <color attach="background" args={[modern?"#8e9a9d":"#304360"]}/><hemisphereLight color={modern?"#f6e4ca":"#b8d1f1"} groundColor="#725e52" intensity={1.5}/><directionalLight position={[2,4,4]} color={modern?"#ffe6bf":"#c0d5ff"} intensity={1.9} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-normalBias={.016}/>
 <Box at={[0,-.06,0]} size={[9,.12,8]} color="#d7bb95" map={wood}/><Box at={[0,2.4,-2.35]} size={[8,4.8,.22]} color={modern?"#b4c2ba":"#a2988b"}/><Box at={[-3.7,2.4,.2]} size={[.2,4.8,5.3]} color={modern?"#aebbb4":"#7a7775"}/><Box at={[0,.16,-2.19]} size={[8,.21,.10]} color="#726250"/>
 <Window at={[1.12,2.22,-2.19]} w={1.28} h={1.58} lit={false}/><Box at={[1.12,3.17,-2.03]} size={[1.7,.08,.08]} color="#6b5844"/>
 {[-1,1].map(s=><group key={s} position={[1.12+s*.72,2.24,-1.99]}>{Array.from({length:5},(_,i)=><Box key={i} at={[(i-2)*.055,0,.03*Math.sin(i)]} size={[.10,1.62,.075]} color={modern?"#7b9da2":"#715666"} cast={false}/>)}</group>)}
 <pointLight position={[1.1,2.2,-1.2]} intensity={9} distance={6} color="#a6c9f7" decay={2}/>
 <Box at={[-.65,.38,.02]} size={[2.60,.48,1.16]} color="#6f4931" map={wood}/><Box at={[-.65,.67,.02]} size={[2.55,.19,1.15]} color="#e3d3bc"/><Box at={[-1.96,.86,.02]} size={[.15,1.25,1.25]} color="#876044" map={wood}/>
 <Box at={[-1.47,.80,.05]} size={[.65,.16,.89]} color="#e9dfd2"/>
 {sleep?<Actor id="arthur-bed" kind={modern?"modern":"sleep"} at={[.38,.79,.20]} rotation={Math.PI*.5*(1-awake)} scale={.83} pose={{em:awake>.6?"shock":"sleep",reach:index===19?ease((u-.1)/.25):index===18?ease(u):0}} frame={frame}/>:null}
 <Box at={[.12,.91,.40]} size={[1.42,.11,1.04]} color={modern?"#72939d":"#9f7750"}/>{[0,1,2,3].map(i=><Box key={i} at={[-.45+i*.36,.97,.40]} size={[.025,.012,1.0]} color={modern?"#c0c7bf":"#c6a578"} cast={false}/>)}
 <Box at={[1.52,.48,.35]} size={[.66,.96,.71]} color="#846448" map={wood}/><Box at={[1.52,.99,.35]} size={[.76,.13,.79]} color="#98795c"/>
 {modern?<Phone at={[1.52,1.49,.47]} frame={frame} pressed={index===19&&u>.29} scale={.8}/>:<><Box at={[1.52,1.08,.35]} size={[.22,.08,.22]} color="#af8556"/><Rod a={[1.52,1.1,.35]} b={[1.52,1.35,.35]} r={.06} color="#ebd5a2"/><Ball at={[1.52,1.38,.35]} r={.07} color="#f5c67b" scale={[.55,1.5,.55]}/><pointLight position={[1.52,1.45,.4]} color="#ffc17a" intensity={5} distance={3}/></>}
 {index===0&&u<.36?<Ball at={[1.12+lerp(-.47,0,ease(u/.32)),2.24,lerp(.8,-1.99,ease(u/.32))]} color="#c9a94d" r={.084}/>:null}
 {index===0&&u>.22&&u<.52?<mesh position={[1.12,2.24,-1.98]} scale={.13+u*.3}><ringGeometry args={[.94,1,32]}/><meshBasicMaterial color="#f5e7b2" transparent opacity={1-u} side={THREE.DoubleSide}/></mesh>:null}
 </>}
function Details({frame,index,u}){const wood=WoodTexture();return <><color attach="background" args={[index>=17?"#627b84":"#48515e"]}/><hemisphereLight intensity={1.7} color="#f6e5cc" groundColor="#6d6159"/><directionalLight position={[-3,5,4]} intensity={2.1} color="#ffdfb1" castShadow shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={5} shadow-camera-bottom={-5}/><Box at={[0,-.12,0]} size={[14,.24,10]} color="#ab8968" map={wood}/><Box at={[0,2.1,-2.1]} size={[10,4.2,.22]} color="#8e847a"/>
 <Box at={[0,.72,.0]} size={[3.6,.13,1.35]} color="#9e7a56" map={wood}/>{[-1,1].map(s=><Box key={s} at={[s*1.5,.34,.2]} size={[.14,.70,.14]} color="#73573e"/>)}
 {index===8?<><Box at={[0,1.07,.16]} size={[1.12,.68,.09]} color="#d0b893" rot={[-.45,0,0]}/>{Array.from({length:5},(_,i)=><Box key={i} at={[-.1,1.27-i*.10,.25+i*.048]} size={[.63,.016,.015]} color="#756656"/>)}{[0,1,2].map(i=><Coin key={i} at={[.78+i*.14,.87,.35]} rot={i}/>)}</>:index===5?<><Clock at={[.46,1.25,.12]} frame={frame} scale={1.2}/><Actor id="arthur-cost" kind="arthur" at={[-.88,0,.56]} frame={frame} pose={{em:"tired",reach:.6}}/><Coin at={[-.49,1.13,.67]}/><Coin at={[-.39,1.04,.66]}/></>:index===16?<>{[-1.05,0,1.05].map((x,i)=><group key={i} scale={i===0?1:ease((u-i*.21)/.28)}><Clock at={[x,1.28,.10]} scale={.90} frame={frame}/></group>)}</>:<Phone at={[0,1.63,.18]} scale={1.65} frame={frame} pressed={false}/>}
 </>}
function Person({frame,kind,id,at,pose,scale=1}){return <Actor frame={frame} kind={kind} id={id} at={at} pose={pose} scale={scale}/>}
export function Scene({frame,index,u}){const room=index===0||index>=18;const detail=[5,8,16,17].includes(index);if(room)return <Room frame={frame} index={index} u={u} modern={index>=18}/>;if(detail)return <Details frame={frame} index={index} u={u}/>;
 const walk=frame*.18,thomasX=index===7?lerp(-1.3,1.1,u):-.66,maryX=-.65;const tap=index===9||index===10?Math.sin(frame*.21)*.07:0;
 return <><StreetSet frame={frame} index={index} u={u}/>
 {[2,3,15].includes(index)?Array.from({length:6},(_,i)=>{let x=(i-2.5)*.78+Math.sin(i*2)*.2+lerp(-.55,.55,u),z=index===3?lerp(1.9,-.5,clamp(u+i*.045)):.75+i%2*.45;return <Person key={i} id={"worker"+i} kind={i===2?"arthur":i%2?"thomas":"neighbor"} frame={frame+i*17} at={[x,.13,z]} scale={.76+i%2*.08} pose={{walk:1,phase:walk+i,look:.5}}/>}):null}
 {index===4?<><Person id="arthur" kind="arthur" at={[-.7,.13,1]} frame={frame} pose={{em:"tired",reach:.3}}/><Person id="boss" kind="boss" at={[.69,.13,.96]} frame={frame} pose={{em:"angry",reach:.9,look:-1}}/><Coin at={[lerp(-.31,.80,ease(u)),1.24,1.14]}/><Clock at={[0,3.0,-.8]} scale={.8} frame={frame}/></>:null}
 {index===6?<><Person id="arthur" kind="arthur" at={[-.82,.13,1.0]} frame={frame} pose={{reach:.66,look:1}}/><Person id="thomas" kind="thomas" at={[.69,.13,1.0]} frame={frame} pose={{both:.8,look:-1}}/><Coin at={[lerp(-.38,.21,ease(u)),1.26,1.09]}/><Rod a={[.95,.19,.99]} b={[1.03,3.31,.99]} r={.039}/></>:null}
 {[7,9,10,11].includes(index)?<><Person id="thomas" kind="thomas" at={[thomasX,.13,.94]} frame={frame} pose={{walk:index===7?1:0,reach:index===7?.43:.92,em:index===11?"shock":"neutral",look:1}}/><Rod a={[thomasX+.42,1.26,1.02]} b={[index===7?thomasX+.58:-.72,3.15+tap,index===7?1.0:-1.20+Math.abs(tap)]} r={.035}/>{index>=9?<Person id="upper-client" kind="sleep" at={[-.72,2.70,-1.17]} frame={frame} scale={.51} pose={{em:index===9?"tired":"shock"}}/>:null}{index>=10?<Person id="neighbor" kind="neighbor" at={[.76,2.70,-1.16]} frame={frame} scale={.51} pose={{em:"angry",reach:.8}}/>:null}</>:null}
 {[1,12,13,14].includes(index)?<><Person id="mary" kind="mary" at={[maryX,.13,.96]} frame={frame} pose={{reach:index===14?.15:.9,em:index===14?"angry":"neutral",look:1}}/><Rod a={[maryX+.18,1.55,1.05]} b={[maryX+.62,1.94,.67]} r={.045} color="#a48661"/>
 {index===12?<Ball at={[maryX+.37,1.31,1.12]} r={.045} color="#c5a34a"/>:null}
 {index===13?(()=>{let q=clamp((u-.16)/.35);return q<1&&u>.16?<Ball at={[lerp(maryX+.62,-.72,q),lerp(1.94,3.15,q)+Math.sin(Math.PI*q)*.22,lerp(.67,-1.20,q)]} r={.068} color="#c5a34a"/>:null})():null}
 {index===13&&u>.55||index===14?<Person id="client" kind="sleep" at={[-.72,2.70,-1.16]} frame={frame} scale={.51} pose={{em:index===14&&u<.50?"sleep":"shock",reach:index===14?ease((u-.55)/.23):0}}/>:null}</>:null}
 </>}
const cams=[
[[1.4,2.55,4.9],[-.9,2.0,4.0],[.8,2.02,-.7],[-.45,1.35,.05],42],
[[.6,2.4,4.1],[.4,1.8,3.6],[-.5,1.4,0],[-.55,1.25,.4],43],
[[6,4.6,10],[3.2,3.7,8.2],[0,2,-1.2],[0,1.75,-.6],48],
[[3.1,2.7,7],[.1,2.6,7],[0,1.8,-.6],[0,1.65,-.6],45],
[[1.5,2.05,4.9],[.4,1.9,4.7],[0,1.15,.5],[0,1.18,.65],44],
[[1.8,2.3,4.2],[1.1,1.95,3.6],[-.05,1.1,.1],[-.1,1.15,.15],42],
[[1.1,2.0,4.5],[.3,1.85,4.1],[0,1.12,.55],[0,1.16,.62],43],
[[.6,2.3,5.1],[2.7,2.3,5.1],[-1.0,1.65,.1],[1.1,1.65,.1],45],
[[.8,2.8,3.2],[.5,2.45,2.9],[0,1.04,.1],[.12,1.04,.1],38],
[[2.0,1.3,5.7],[1.4,1.45,5.2],[-.55,2.05,-.3],[-.55,2.14,-.3],46],
[[.2,2.4,5.8],[.2,2.8,5.1],[0,2.0,-.4],[0,2.7,-.6],46],
[[1.1,3.25,3.3],[.7,3.18,3.0],[.73,3.12,-.85],[.70,3.10,-.85],39],
[[.9,1.85,4.1],[.25,1.8,3.35],[-.48,1.22,.6],[-.48,1.35,.6],40],
[[1.8,1.7,5.3],[.5,2.9,4.3],[-.58,1.5,.3],[-.72,2.9,-.85],44],
[[.8,2.5,5.4],[.3,2.35,4.7],[-.58,2,-.2],[-.58,1.9,-.15],44],
[[6,7.6,12],[3.5,6.7,10],[0,2.0,-.6],[0,1.8,-.6],50],
[[1.3,2.1,5.1],[.7,2,4.9],[0,1.3,.05],[0,1.3,.05],45],
[[.35,2.2,3.7],[.1,2.03,3.35],[0,1.63,.15],[0,1.63,.15],39],
[[1.7,2.1,4.6],[1.1,1.9,4.3],[.4,1.22,.25],[.65,1.25,.25],43],
[[1.5,1.75,2.9],[-.25,2.1,4.8],[1.4,1.45,.45],[-.4,1.0,.1],42]
];
export function Camera({index,u}){let {camera}=useThree();useLayoutEffect(()=>{let [a,b,c,d,fov]=cams[index],v=ease(u);camera.position.set(...a.map((x,i)=>lerp(x,b[i],v)));camera.up.set(0,1,0);camera.fov=fov;camera.lookAt(...c.map((x,i)=>lerp(x,d[i],v)));camera.updateProjectionMatrix();camera.updateMatrixWorld(true)},[camera,index,u]);return null}

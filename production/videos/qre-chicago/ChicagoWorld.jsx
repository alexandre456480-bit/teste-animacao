import React,{useMemo,useLayoutEffect,useEffect} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {Actor} from "./Actors.jsx";
export const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function tex(paint,w=512,h=512){const c=document.createElement("canvas");c.width=w;c.height=h;paint(c.getContext("2d"),w,h);let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function useMaterials(){const maps=useMemo(()=>{let brick=tex((c,w,h)=>{let r=rng(35);c.fillStyle="#968374";c.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<8;i++){let x=i*64+(j%2)*32,y=j*32,v=r();c.fillStyle="rgb("+Math.floor(140+40*v)+","+Math.floor(80+28*v)+","+Math.floor(62+22*v)+")";c.fillRect(x+1,y+1,62,30);c.fillStyle="#ffffff15";c.fillRect(x+2,y+2,60,2);c.fillStyle="#35201925";c.fillRect(x+2,y+27,60,3)}}),wood=tex((c,w,h)=>{let r=rng(56);for(let j=0;j<8;j++){let v=r();c.fillStyle="rgb("+Math.floor(130+45*v)+","+Math.floor(89+35*v)+","+Math.floor(62+24*v)+")";c.fillRect(0,j*64,w,63);for(let k=0;k<12;k++){let y=j*64+r()*61;c.strokeStyle="#503b2e28";c.beginPath();c.moveTo(0,y);c.bezierCurveTo(140,y-4,360,y+6,512,y+1);c.stroke()}}}),mud=tex((c,w,h)=>{let r=rng(12);c.fillStyle="#8f775b";c.fillRect(0,0,w,h);for(let i=0;i<3000;i++){let x=r()*w,y=r()*h,z=1+r()*6;c.fillStyle=i%3?"#55412c22":"#c1a17c33";c.beginPath();c.ellipse(x,y,z*1.5,z,0,0,6.28);c.fill()}});return {brick,wood,mud}},[]);useEffect(()=>()=>Object.values(maps).forEach(t=>t.dispose()),[maps]);return maps}
function Box({at=[0,0,0],size=[1,1,1],color="#b69a79",map,rot=[0,0,0],cast=true,metal=0}){return <mesh position={at} rotation={rot} castShadow={cast} receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} map={map||null} roughness={.87} metalness={metal}/></mesh>}
function Rod({a,b,r=.04,color="#6b5746",metal=0}){const v=new THREE.Vector3(...a),w=new THREE.Vector3(...b),d=w.clone().sub(v);let q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return <mesh position={v.add(w).multiplyScalar(.5).toArray()} quaternion={q} castShadow receiveShadow><cylinderGeometry args={[r,r,Math.max(.001,d.length()),12]}/><meshStandardMaterial color={color} roughness={.62} metalness={metal}/></mesh>}
function Cyl({at,r=.2,h=.25,color="#5d5551",rot=[0,0,0],metal=0}){return <mesh position={at} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r,r,h,24]}/><meshStandardMaterial color={color} roughness={.55} metalness={metal}/></mesh>}
function Sign({at,label,w=4,h=.5,color="#efe1bd",background="#453a30"}){const t=useMemo(()=>tex((c,W,H)=>{c.fillStyle=background;c.fillRect(0,0,W,H);c.strokeStyle="#bfa97a";c.lineWidth=5;c.strokeRect(10,10,W-20,H-20);c.fillStyle=color;c.font="bold 52px Georgia";c.textAlign="center";c.textBaseline="middle";c.fillText(label,W/2,H/2,W-40)},1024,160),[label,color,background]);useEffect(()=>()=>t.dispose(),[t]);return <mesh position={at}><planeGeometry args={[w,h]}/><meshBasicMaterial map={t} toneMapped={false}/></mesh>}
function Window({at,w=.8,h=1.18,lit=false}){return <group position={at}><Box size={[w+.12,h+.14,.1]} color="#d3b595"/><Box at={[0,0,.065]} size={[w,h,.045]} color={lit?"#ddb47e":"#527281"}/>{[-1,0,1].map(i=><Box key={i} at={[i*w/2,0,.1]} size={[.045,h+.1,.055]} color="#594c43"/>)}<Box at={[0,0,.1]} size={[w,.045,.055]} color="#594c43"/><Box at={[0,-h/2-.055,.14]} size={[w+.22,.10,.20]} color="#c5b3a0"/><mesh position={[w*.2,.08,.095]} rotation={[0,0,-.30]}><planeGeometry args={[.08,h*.72]}/><meshBasicMaterial color="#f1e3ca" transparent opacity={.20} depthWrite={false}/></mesh></group>}
function Door({at,w=1.2,h=2.0}){return <group position={at}><Box size={[w+.15,h+.14,.18]} color="#bda48a"/><Box at={[0,0,.11]} size={[w,h,.12]} color="#554238"/>{[-1,1].map(s=><Box key={s} at={[s*w*.25,0,.18]} size={[.036,h-.15,.02]} color="#967153"/>)}<Cyl at={[.34,-.06,.23]} r={.035} h={.04} rot={[Math.PI/2,0,0]} color="#bc9755"/></group>}
function Building({at=[0,0,0],w=7,depth=5,stories=4,maps,hotel=false,cut=false,frame=0,index=0}){const h=stories*2.15;return <group position={at} name={hotel?"HotelRoot":"neighbor"}>
 <Box at={[0,.14,-depth/2]} size={[w,.28,depth]} color="#8d7154" map={maps.wood}/>
 {cut?<><Box at={[0,1.55,-depth+.12]} size={[w,3.1,.24]} color="#c4a989"/><Box at={[-w/2+.10,1.55,-depth/2]} size={[.2,3.1,depth]} color="#b99d7b"/><Dining maps={maps} frame={frame} index={index} at={[0,.28,-depth/2]}/></>:<>
 <Box at={[0,h/2+.28,-depth/2]} size={[w,h,depth]} color="#d3b19c" map={maps.brick}/>
 {Array.from({length:stories},(_,r)=><group key={r} position={[0,.28+r*2.15,0]}><Box at={[0,.08,.06]} size={[w+.12,.12,.17]} color="#b6a28a"/>{Array.from({length:Math.floor(w/1.32)},(_,j)=>{let x=(j-(Math.floor(w/1.32)-1)/2)*1.32;return r===0&&Math.abs(x)<.68?<Door key={j} at={[x,1.03,.11]}/>:<Window key={j} at={[x,1.13,.11]} lit={hotel&&r===0} w={.81} h={1.37}/>})}</group>)}
 {Array.from({length:stories},(_,r)=><group key={r} position={[w/2+.06,.28+r*2.15,-depth/2]} rotation={[0,Math.PI/2,0]}>{[-1.6,0,1.6].map(x=><Window key={x} at={[x,1.13,.025]} lit={hotel&&r===0}/>)}</group>)}
 <Box at={[0,h+.40,-depth/2]} size={[w+.4,.23,depth+.35]} color="#a58b76"/><Box at={[0,h+.67,-depth/2]} size={[w+.25,.38,depth+.2]} color="#5a554e"/>
 {[-1,1].map(s=><Box key={s} at={[s*w*.34,h+1.05,-depth*.76]} size={[.55,1.05,.65]} color="#916a56" map={maps.brick}/>)}
 {hotel&&<Sign at={[0,2.40,.22]} label="TREMONT HOUSE" w={4.9} h={.47}/>}
 </>}
 </group>}
function Chair({at,maps}){return <group position={at}><Box at={[0,.47,0]} size={[.46,.11,.45]} color="#a17b54" map={maps.wood}/>{[-1,1].flatMap(a=>[-1,1].map(b=><Box key={a+":"+b} at={[a*.18,.23,b*.17]} size={[.065,.46,.065]} color="#62452f"/>))}<Box at={[0,.83,-.19]} size={[.43,.52,.08]} color="#81583b" map={maps.wood}/></group>}
function Table({at,maps}){return <group position={at}><Cyl at={[0,.72,0]} r={.74} h={.12} color="#eee0c3"/><Cyl at={[0,.35,0]} r={.085} h={.68} color="#74533a"/><Cyl at={[0,.07,0]} r={.28} h={.08} color="#74533a"/><Cyl at={[.30,.80,.15]} r={.16} h={.025} color="#f5e8d1"/><Cyl at={[.30,.87,.15]} r={.085} h={.12} color="#f1e4ce"/><Cyl at={[.30,.935,.15]} r={.073} h={.012} color="#654331"/><Cyl at={[-.28,.80,.13]} r={.18} h={.025} color="#f5e8d1"/><Box at={[-.28,.83,.13]} size={[.19,.055,.12]} color="#bc8b50"/></group>}
function Dining({at,maps,frame,index}){let serve=index===2;return <group position={at}>
 <Box at={[0,-.035,0]} size={[8,.07,5.1]} color="#d4b08a" map={maps.wood}/>
 {[-2.6,0,2.6].map(x=><group key={x}><Window at={[x,1.9,-2.40]} w={1.42} h={1.65} lit/><Box at={[x-.8,1.9,-2.25]} size={[.23,1.9,.14]} color="#7b5750"/><Box at={[x+.8,1.9,-2.25]} size={[.23,1.9,.14]} color="#7b5750"/></group>)}
 <pointLight position={[-1,2.8,.4]} intensity={13} distance={8} color="#ffd29a" decay={2}/>
 {[-2.3,2.2].map((x,i)=><group key={x}><Table at={[x,0,-1.1]} maps={maps}/><Chair at={[x,0,-1.85]} maps={maps}/><Actor id={"guest"+i} kind={i?"henry":"edward"} at={[x,.10,-1.62]} pose="read" frame={frame+i*24} scale={.93}/></group>)}
 <Chair at={[-.65,0,-.1]} maps={maps}/><Actor id="edward" kind="edward" at={[-.65,.10,.12]} pose={serve?"read":"sip"} emotion="smile" frame={frame}/><Table at={[-.10,0,.49]} maps={maps}/>
 <Actor id="oliver" kind="oliver" at={[mix(.95,1.65,ease((frame%120)/120)),0,.28]} pose="serve" frame={frame} scale={.96}/>
 {[-3.5,3.5].map(x=><Box key={x} at={[x,1.5,.75]} size={[.22,3.1,.25]} color="#a78a6e"/>)}
 </group>}
function Lamp({at}){return <group position={at}><Cyl at={[0,1.2,0]} r={.045} h={2.4} color="#42413f"/><Box at={[0,2.52,0]} size={[.29,.32,.29]} color="#b78b47"/><Box at={[0,2.73,0]} size={[.37,.08,.37]} color="#3d3c39"/><pointLight position={[0,2.55,.18]} color="#ffd293" intensity={3} distance={4}/></group>}
function Street({maps,grade=0,index,frame}){let wet=index>=6&&index<=10;return <>
 <Box at={[0,-.28,-7]} size={[45,.5,20]} color="#bca48b" map={maps.mud}/>
 <Box at={[0,-.25+grade/2,7.3]} size={[48,.50+grade,14.6]} color={wet?"#8c765e":"#ad967b"} map={maps.mud}/>
 <Box at={[0,grade+.06,.82]} size={[44,.12,1.6]} color="#aa8c6a" map={maps.wood}/>
 {[-8,7.8,15,-15].map((x,i)=><Building key={x} at={[x,grade,-.65]} maps={maps} w={6.2} depth={5.2} stories={2+i%2}/>)}
 {[-8,8].map(x=><Lamp key={x} at={[x,grade,1.8]}/>)}
 {Array.from({length:8},(_,i)=><Box key={i} at={[(i-3.5)*6,3.8,-15-i%2*4]} size={[5.4,7.6,4.5]} color={i%2?"#89827c":"#9a8e83"} map={maps.brick}/>)}
 {wet&&Array.from({length:16},(_,i)=><mesh key={i} position={[(i%5-2)*2.2,grade+.009,2+Math.floor(i/5)*1.6]} rotation={[-Math.PI/2,0,i*.4]} scale={[1.7,.58,1]}><circleGeometry args={[.66,32]}/><meshStandardMaterial color="#746b56" metalness={.24} roughness={.26}/></mesh>)}
 </>}
const jackGrid=Array.from({length:40},(_,i)=>[(i%8-3.5)*1.02,-(Math.floor(i/8))*.94-.35]);
function JackArray({height,frame,permanent=false,maps,close=false}){
 const ref=React.useRef(),temp=React.useRef(),dummy=useMemo(()=>new THREE.Object3D(),[]);
 useLayoutEffect(()=>{for(let i=0;i<jackGrid.length;i++){let [x,z]=jackGrid[i];dummy.position.set(x,-1.85+(height+1.85)*.5,z);dummy.rotation.set(0,0,0);dummy.scale.set(.075,height+1.85,.075);dummy.updateMatrix();ref.current.setMatrixAt(i,dummy.matrix);dummy.position.set(x,-1.74,z);dummy.scale.set(.42,.25,.42);dummy.updateMatrix();temp.current.setMatrixAt(i,dummy.matrix)}ref.current.instanceMatrix.needsUpdate=true;temp.current.instanceMatrix.needsUpdate=true;ref.current.computeBoundingSphere();temp.current.computeBoundingSphere()},[height,dummy]);
 return <group name="LiftingSystem"><Box at={[0,-2.0,-2.6]} size={[9.5,.25,6.2]} color="#7b674c" map={maps.mud}/>
 <instancedMesh ref={temp} args={[undefined,undefined,jackGrid.length]} castShadow receiveShadow><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#665245"/></instancedMesh>
 <instancedMesh ref={ref} args={[undefined,undefined,jackGrid.length]} castShadow receiveShadow visible={!permanent}><cylinderGeometry args={[1,1,1,12]}/><meshStandardMaterial color="#5d6264" metalness={.65} roughness={.36}/></instancedMesh>
 {[-3,-1,1,3].map(x=><Box key={x} at={[x,height-.10,-2.55]} size={[.26,.20,5.8]} color="#9c784e" map={maps.wood}/>)}
 {!permanent&&jackGrid.filter((_,i)=>i<16).map(([x,z],i)=><group key={i} position={[x,-1.42,z]}><Cyl at={[0,.2,0]} r={.16} h={.60} color="#565754" metal={.65}/>{Array.from({length:7},(_,j)=><mesh key={j} position={[0,.5+j*.09+(height*.25),0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.09,.018,5,16]}/><meshStandardMaterial color="#b0a58e" metalness={.65} roughness={.36}/></mesh>)}<group rotation={[0,Math.sin(frame*.12)*.55,0]}><Rod a={[0,.44,0]} b={[.56,.44,0]} r={.035} color="#987448" metal={.28}/></group></group>)}
 {permanent&&[-3.2,0,3.2].map(x=><Box key={x} at={[x,(height-1.85)/2,-2.6]} size={[.78,height+1.85,5.4]} color="#b9a189" map={maps.brick}/>)}
 </group>
}
function Crew({frame,index,close=false}){return <>{Array.from({length:close?4:16},(_,i)=>{let row=Math.floor(i/8),col=i%8,x=(col-3.5)*1.02-.35,z=-row*.94+.14;return <Actor key={i} id={"worker"+i} kind="samuel" at={[x+.03,-1.86,z-.37]} frame={frame} pose="push" phase={row*.1} scale={.83} emotion="stern" yaw={0} grip={[.32+Math.cos(Math.sin(frame*.12)*.55)*.32,.88]}/>})}<Actor id="henry" kind="henry" at={[3.9,-1.86,1.1]} frame={frame} pose="signal" emotion="stern"/></>}
function Carriage({at,frame,stuck=false}){let spin=stuck?Math.sin(frame*.18)*.30:frame*.065;return <group position={at}>
 <Box at={[0,.69,0]} size={[1.65,.40,.85]} color="#8d633b"/><Box at={[0,1.03,0]} size={[1.25,.3,.76]} color="#b48651"/>
 {[-1,1].flatMap(s=>[-1,1].map(k=><group key={s+":"+k} position={[s*.66,.45,k*.51]} rotation={[0,0,spin]}><mesh><torusGeometry args={[.43,.055,8,30]}/><meshStandardMaterial color="#453b32"/></mesh>{Array.from({length:8},(_,i)=><Rod key={i} a={[0,0,0]} b={[Math.sin(i*Math.PI/4)*.40,Math.cos(i*Math.PI/4)*.40,0]} color="#9e7650" r={.022}/>)}</group>))}
 <Rod a={[.8,.68,.28]} b={[1.95,.75,.28]} color="#896649"/><Rod a={[.8,.68,-.28]} b={[1.95,.75,-.28]} color="#896649"/>
 <group position={[2.16,0,0]}><mesh position={[0,.86,0]} scale={[.76,.44,.30]} castShadow><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#8a6046"/></mesh><mesh position={[.52,1.36,0]} rotation={[0,0,-.5]} scale={[.24,.50,.22]} castShadow><sphereGeometry args={[1,12,10]}/><meshStandardMaterial color="#8a6046"/></mesh><mesh position={[.77,1.55,0]} scale={[.31,.20,.21]} castShadow><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color="#8a6046"/></mesh>{[-1,1].flatMap(s=>[-1,1].map(k=><Rod key={s+":"+k} a={[s*.40,.76,k*.18]} b={[s*.40+Math.sin(frame*.08+s)*.05,.06,k*.18]} r={.055} color="#644831"/>))}</group>
 <Actor id="driver" kind="henry" at={[-.30,.90,.05]} frame={frame} pose="idle" emotion={stuck?"shock":"neutral"} scale={.67}/>
 </group>}
function Rain({frame}){const pts=useMemo(()=>{let r=rng(82);return Array.from({length:145},()=>[r()*16-8,r()*5,r()*7])},[]);const geo=useMemo(()=>new THREE.BufferGeometry(),[]);useLayoutEffect(()=>{let a=[];for(let [x,y,z] of pts){let v=((y-frame*.16)%5+5)%5;a.push(x,v,z,x+.09,v+.35,z)}geo.setAttribute("position",new THREE.Float32BufferAttribute(a,3));geo.computeBoundingSphere()},[frame,geo,pts]);useEffect(()=>()=>geo.dispose(),[geo]);return <lineSegments geometry={geo}><lineBasicMaterial color="#bdd0d5" transparent opacity={.48}/></lineSegments>}
function Sewer({maps,index,u,frame}){let grade=index===13?ease(u)*1.8:index>=25?1.8:0,pipe=index>=12;return <>
 <Box at={[0,-1.7,-.9]} size={[11,.36,5.4]} color="#7e654e" map={maps.mud}/>
 <Box at={[0,-.1,-2.8]} size={[11,3.0,1.2]} color="#b3916d" map={maps.mud}/>
 <Box at={[0,grade+.05,-.1]} size={[10.7,.12,4.4]} color="#a18b70" map={maps.wood}/>
 {grade>0&&<Box at={[0,grade*.5,-.4]} size={[10.7,grade,2.2]} color="#c5a47e" map={maps.mud}/>}
 {pipe&&<><Rod a={[-5,-.65,.55]} b={[5,-1.32,.55]} r={.42} color="#a16844"/><Rod a={[-5,-.65,.57]} b={[5,-1.32,.57]} r={.29} color="#405a5c"/>{[-4,-2,0,2,4].map(x=><mesh key={x} position={[x,-.65-(x+5)*.067,.56]} rotation={[0,Math.PI/2,-.067]}><torusGeometry args={[.42,.045,8,28]}/><meshStandardMaterial color="#d0a27a"/></mesh>)}{index===25&&Array.from({length:7},(_,i)=>{let x=-4.8+((frame*.035+i*1.45)%9.6);return <mesh key={i} position={[x,-.65-(x+5)*.067,.89]} rotation={[0,0,-.067]}><coneGeometry args={[.095,.24,8]}/><meshBasicMaterial color="#88d8df"/></mesh>})}</>}
 {[-3.2,2.9].map(x=><Building key={x} at={[x,0,-3.45]} w={4.5} depth={3} stories={2} maps={maps}/>)}
 {!pipe&&<mesh position={[0,.13,1.1]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[9.8,1.25]}/><meshStandardMaterial color="#726d4a" roughness={.25}/></mesh>}
 </>}
function Planning({maps,frame}){return <><Box at={[0,-.08,0]} size={[10,.16,8]} color="#a78b6a" map={maps.wood}/><Box at={[0,2,-2.2]} size={[9,4,.15]} color="#9f9987"/><Box at={[0,.78,0]} size={[3.8,.16,1.8]} color="#a68b68" map={maps.wood}/>{[-1,1].map(s=><Box key={s} at={[s*1.4,.39,0]} size={[.13,.78,.13]} color="#76593c"/>)}<mesh position={[0,.88,.04]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[2.9,1.35]}/><meshBasicMaterial color="#e5d4aa"/></mesh>{[-.35,0,.35].map(y=><Rod key={y} a={[-1.25,.9,y]} b={[1.22,.9,y+.18]} r={.018} color="#54747c"/>)}<Actor id="planner" kind="henry" at={[-.85,0,-.65]} frame={frame} pose="signal"/><Actor id="assistant" kind="samuel" at={[.95,0,-.75]} frame={frame}/></>}
const C=[
[[9,3.5,21],[8,3.9,19],[0,3.7,-2],[0,4.1,-2],40],
[[5,6.6,16],[3,4.4,12],[0,4.0,-1],[0,2.0,-1],38],
[[2.6,2.3,3.1],[1.8,2.2,2.4],[-.25,1.25,-2],[-.25,1.2,-2],38],
[[.6,1.9,1.0],[.2,1.85,.55],[-.65,1.25,-2.38],[-.65,1.35,-2.38],32],
[[8,4.5,18],[6,1.0,15],[0,1.4,-2],[0,-.1,-2],40],
[[16,8,29],[12,6,25],[0,3,-2],[0,3,-2],44],
[[3,2.3,7],[1.5,1.8,6],[0,.4,2],[0,.35,2],42],
[[8,4,17],[6,3,14],[0,1,-1],[0,.4,-1],42],
[[1.4,1.3,5],[.7,.9,4.6],[0,.1,2.2],[0,.1,2.2],37],
[[2.4,1.6,7],[1.6,1.35,6],[0,.6,3],[.1,.55,3],39],
[[3.5,2.5,8],[2.4,2.1,7],[0,1,2],[0,1,2],43],
[[2.6,3.4,4.5],[1.2,3.7,3.3],[0,.9,0],[0,.9,0],43],
[[7,4,15],[5,3.6,13],[0,.1,0],[0,-.15,0],43],
[[7,4,15],[5,3.4,13],[0,.2,0],[0,.7,0],43],
[[2.8,2.7,7],[1.9,2.5,6],[0,1.5,0],[0,1.5,0],39],
[[8,4,20],[10,6,23],[0,3,-1],[0,4,-1],42],
[[4,0.1,8],[2,-.15,6],[0,-.7,-1],[0,-.7,-1],45],
[[6,.35,12],[4,.1,10],[0,-.45,-2],[0,-.5,-2],43],
[[1.4,-.25,4.2],[.8,-.3,3.5],[.4,-.65,-.5],[.4,-.7,-.5],38],
[[5,1.4,10],[4.2,.65,9],[0,-.3,-1],[0,-.4,-1],42],
[[10,3.7,23],[8,4,21],[0,3,-2],[0,4,-2],40],
[[2.6,3.8,3.2],[1.9,3.7,2.4],[-.25,2.8,-2],[-.25,2.8,-2],38],
[[8,2.9,20],[6,3.6,18],[0,3.1,-2],[0,3.9,-2],40],
[[6,.9,11],[5,.8,10],[0,-.2,-1.5],[0,-.1,-1.5],40],
[[17,8,33],[13,7,28],[0,3,-2],[0,3,-2],43],
[[7,4,15],[5,3.5,13],[0,.1,0],[0,.2,0],43],
[[3,3.5,7],[2.5,3.1,6],[0,2.3,.2],[0,2.5,.2],40],
[[10,7,23],[20,13,37],[0,4,-2],[0,4,-3],43]
];
export function Camera({index,u,height}){const {camera}=useThree();useLayoutEffect(()=>{let [a,b,c,d,fov]=C[index],t=ease(u);camera.position.set(...a.map((x,i)=>mix(x,b[i],t)));let target=c.map((x,i)=>mix(x,d[i],t));if(index===2||index===3){camera.position.y+=height;target[1]+=height}if(index===21){camera.position.y+=height-1.5;target[1]+=height-1.5}camera.fov=fov;camera.lookAt(...target);camera.updateProjectionMatrix();camera.updateMatrixWorld(true)},[camera,index,u,height]);return null}
export function heightAt(index,u){if(index<=4)return mix(.52,.83,(index+u)/5);if(index<=15)return 0;if(index<=20)return mix(.42,1.65,(index-16+u)/5);if(index===21)return 1.65;if(index===22)return mix(1.65,1.80,ease(u));return 1.8}
export function ChicagoWorld({index,u,frame,state,height}){let maps=useMaterials(),cut=[2,3,4,21].includes(index),underground=index>=16&&index<=19,section=[7,12,13,25].includes(index),planning=index===11,old=index>=5&&index<=15,grade=(index===14||index===15||index>=23)&&state.streetGrade==="raised"?1.8:0,showJacks=!old&&index!==25,permanent=state.foundationState==="permanent",warm=cut||underground;
 return <><color attach="background" args={[warm?"#bca88e":index>=6&&index<=10?"#8e9da5":"#a9c3cc"]}/><fog attach="fog" args={[warm?"#a58d71":"#a2b1b5",22,65]}/><hemisphereLight color={warm?"#ffdfad":"#d8e9ee"} groundColor="#81715f" intensity={1.85}/><directionalLight position={[-8,14,10]} color={warm?"#ffe0b0":"#f5e4cb"} intensity={2.0} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-normalBias={.025}/>
 {planning?<Planning maps={maps} frame={frame}/>:section?<Sewer maps={maps} index={index} u={u} frame={frame}/>:<>
 {!underground&&!cut&&<Street maps={maps} grade={grade} index={index} frame={frame}/>}
 {(underground||cut)&&<><Box at={[0,-2.08,-2.5]} size={[14,.2,12]} color="#877354" map={maps.mud}/><Box at={[0,0,-6.0]} size={[14,4,.18]} color="#78644e" map={maps.brick}/><pointLight position={[0,-.15,2]} intensity={18} distance={8} color="#ffd298" decay={2}/></>}
 <Building at={[0,height,0]} maps={maps} hotel w={8.6} depth={5.8} stories={4} cut={cut||underground} frame={frame} index={index}/>
 {showJacks&&<><JackArray height={height} frame={frame} permanent={permanent} maps={maps}/>{!permanent&&!([2,3,21].includes(index))&&<Crew frame={frame} index={index} close={index===18}/>}</>}
 {[5,6,8,9,10].includes(index)&&<><Carriage at={[index===9?-1.1:mix(-4,1,ease(u)),0,3.0]} frame={frame} stuck={index===9}/>{Array.from({length:4},(_,i)=><Actor key={i} id={"ped"+i} kind={i%2?"edward":"samuel"} at={[(i-1.5)*1.3+u*.6,0,1.6+i%2*.4]} frame={frame+i*23} pose={index===10?"idle":"walk"} emotion={index===10?"shock":"neutral"} scale={.85}/>)}</>}
 {index===6&&<Rain frame={frame}/>}
 {index===14&&<Actor id="resident" kind="edward" at={[0,.20,.42]} frame={frame} emotion="shock" pose="signal"/>}
 {index===15&&<Actor id="henry-solution" kind="henry" at={[1.5,grade,2.0]} frame={frame} pose="signal"/>}
 {index===22&&<><Rod a={[-4.9,-.03,.2]} b={[-4.9,1.8,.2]} r={.045} color="#f1d89d"/>{[0,.6,1.2,1.8].map(y=><Box key={y} at={[-4.9,y,.22]} size={[.42,.035,.065]} color="#f1d89d"/>)}</>}
 {index>=24&&<Actor id="edward-new-entry" kind="edward" at={[mix(-.3,.7,u),1.8,.75]} frame={frame} pose={index===26?"walk":"idle"} emotion="smile"/>}
 </>}
 </>}

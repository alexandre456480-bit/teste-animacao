import React,{useMemo,useLayoutEffect,useEffect} from "react";
import * as THREE from "three";
const ink="#302831";
export const styles={
 arthur:{hair:"#54362c",shirt:"#727d91",kind:"worker"},
 thomas:{hair:"#817064",shirt:"#82674d",kind:"knocker"},
 mary:{hair:"#4e332e",shirt:"#85465f",kind:"mary"},
 boss:{hair:"#493b35",shirt:"#4d5260",kind:"boss"},
 neighbor:{hair:"#695344",shirt:"#a06b62",kind:"neighbor"},
 sleep:{hair:"#54362c",shirt:"#e9d9bc",kind:"sleep"},
 modern:{hair:"#54362c",shirt:"#578c9b",kind:"modern"}
};
function shape(c,d,f,s=ink,w=2){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function oval(c,x,y,rx,ry,f,s=ink,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,pts,s=ink,w=4){c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.strokeStyle=s;c.lineWidth=w;c.stroke()}
function grad(c,x,y,x1,y1,a,b){const g=c.createLinearGradient(x,y,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
const leg=(a,b,ang)=>[a[0]+b*Math.sin(ang),a[1]+b*Math.cos(ang)];
export function draw(c,style,p,frame){
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,260,330);c.lineCap="round";c.lineJoin="round";
 let k=style.kind,walk=p.walk||0,phase=p.phase??frame*.18,sw=Math.sin(phase)*walk,bob=Math.abs(sw)*3,headY=72+bob,torsoY=155+bob,hipY=217+bob,reach=p.reach||0,look=p.look||0;
 const skirt=k==="mary",em=p.em||"neutral";
 for(const s of [-1,1]){let a=[130+s*15,hipY],b=leg(a,41,s*sw*.55),d=leg(b,39,-s*sw*.34);line(c,[a,b,d],ink,7);oval(c,d[0]+5,d[1]+1,15,7,"#6a4d36",ink,2.2)}
 let hands=[];
 for(const s of [-1,1]){let shoulder=[130+s*27,torsoY],ang=s*(.30+sw*.45),bend=s*.30;
 if(s===1){ang=ang+(2.0-ang)*reach;bend=.35*reach;}if(s===-1&&p.both){ang=-1.8*p.both;bend=.6;}
 let elbow=leg(shoulder,29,ang),hand=leg(elbow,27,ang+bend);
 line(c,[shoulder,elbow,hand],ink,8);hands.push(hand)}
 const g=grad(c,100,150,162,220,style.shirt,k==="sleep"?"#c1ab99":"#3e3945");
 shape(c,"M104 "+(torsoY-9)+" Q130 "+(torsoY-19)+" 156 "+(torsoY-9)+" Q166 "+(torsoY+17)+" 158 "+(hipY+8)+" Q130 "+(hipY+18)+" 102 "+(hipY+8)+" Q94 "+(torsoY+17)+" 104 "+(torsoY-9)+"Z",g,ink,3);
 if(skirt){shape(c,"M105 "+(hipY-4)+" Q102 267 94 296 Q130 308 166 296 L155 "+(hipY-4)+"Z",g,ink,3);line(c,[[116,228],[109,293]],"#5b354d",2);line(c,[[143,228],[149,295]],"#5b354d",2);shape(c,"M100 151 L115 140 159 164 149 179 111 161Z","#66888d",ink,2)}
 else if(k==="sleep"){for(let i=0;i<5;i++)line(c,[[112+i*9,torsoY],[110+i*10,hipY+5]],"#b39a8b",1.4)}
 else{shape(c,"M110 "+(torsoY-10)+" L130 "+(torsoY+13)+" 150 "+(torsoY-10)+"Z","#d9c6a4",ink,1.7);line(c,[[130,torsoY+13],[130,hipY+5]],ink,1.5);for(let i=0;i<3;i++)oval(c,134,torsoY+22+i*14,2,2,"#c2a47f",null);}
 if(k==="mary")oval(c,177,headY-20,19,22,style.hair,ink,3);
 let skin=c.createRadialGradient(112,headY-13,6,130,headY,57);skin.addColorStop(0,"#fff9eb");skin.addColorStop(.72,"#f4e8d3");skin.addColorStop(1,"#d3c0b3");
 oval(c,130,headY,54,52,skin,ink,3.6);
 shape(c,"M77 "+(headY-7)+" Q66 "+(headY-61)+" 130 "+(headY-60)+" Q186 "+(headY-60)+" 184 "+(headY-5)+" Q161 "+(headY-28)+" 146 "+(headY-31)+" Q124 "+(headY-14)+" 111 "+(headY-28)+" Q91 "+(headY-15)+" 77 "+(headY-7)+"Z",grad(c,90,headY-50,167,headY-9,style.hair,"#30262a"),ink,3);shape(c,"M88 "+(headY-33)+" Q119 "+(headY-54)+" 160 "+(headY-37),null,"#957b64",2);
 if(["worker","knocker","boss","sleep"].includes(k)){let col=k==="sleep"?"#a75c58":k==="knocker"?"#574a44":"#64606a";shape(c,"M73 "+(headY-20)+" Q75 "+(headY-72)+" 130 "+(headY-65)+" Q179 "+(headY-64)+" 187 "+(headY-20)+" Q130 "+(headY-30)+" 73 "+(headY-20)+"Z",col,ink,3);shape(c,"M79 "+(headY-23)+" Q145 "+(headY-37)+" 198 "+(headY-20)+" Q178 "+(headY-8)+" 79 "+(headY-23)+"Z",col,ink,2.4)}
 for(const s of [-1,1]){let x=130+s*25+look*5,y=headY+4;if(em==="sleep")line(c,[[x-8,y],[x+8,y]],ink,3);else if(em==="shock"){oval(c,x,y,10,12,"#fff",ink,2);oval(c,x+look*2,y+1,4,5,ink,null);}else{oval(c,x,y,4,6,ink,null);if(em==="angry")line(c,[[x-9,y-12-s*4],[x+9,y-12+s*4]],ink,3);if(em==="tired")line(c,[[x-9,y-5],[x+9,y-5]],ink,2.6)}}
 if(em==="shock")oval(c,130,headY+28,8,10,"#51353b",ink,2);else if(em==="angry"||em==="tired")shape(c,"M118 "+(headY+31)+" Q130 "+(headY+19)+" 142 "+(headY+31),null,ink,3);else if(em==="sleep")oval(c,130,headY+27,4,3,"#69494a",null);else shape(c,"M118 "+(headY+25)+" Q130 "+(headY+35)+" 142 "+(headY+25),null,ink,2.7);
 if(k==="knocker"||k==="boss")shape(c,"M112 "+(headY+18)+" Q122 "+(headY+9)+" 130 "+(headY+17)+" Q139 "+(headY+9)+" 148 "+(headY+18)+" Q139 "+(headY+25)+" 130 "+(headY+21)+" Q121 "+(headY+25)+" 112 "+(headY+18)+"Z","#584739",ink,1);
 for(const h of hands)oval(c,h[0],h[1],7.5,7.5,"#39333a",ink,1.5);
}
export function Actor({id,kind="arthur",at=[0,0,0],scale=1,pose={},frame,rotation=0}){
 const t=useMemo(()=>{const c=document.createElement("canvas");c.width=520;c.height=660;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t},[]);
 useLayoutEffect(()=>{draw(t.image.getContext("2d"),styles[kind],pose,frame);t.needsUpdate=true},[t,kind,frame,pose]);useEffect(()=>()=>t.dispose(),[t]);
 return <group position={at} name={id} scale={scale}><group rotation={[0,0,rotation]}><mesh position={[0,.94,0]} castShadow><planeGeometry args={[1.55,1.967]}/><meshBasicMaterial map={t} transparent alphaTest={.4} side={THREE.DoubleSide} toneMapped={false}/><meshDepthMaterial attach="customDepthMaterial" map={t} alphaTest={.4} depthPacking={THREE.RGBADepthPacking}/></mesh></group></group>
}

import React,{useMemo,useLayoutEffect,useEffect} from "react";
import * as THREE from "three";
const ink="#302b2c";
const style={edward:["#286877","#513a2d"],samuel:["#c6ad83","#775538"],henry:["#6d784d","#78716a"],oliver:["#50505a","#41352d"]};
function path(c,d,fill,stroke=ink,w=2.5){let p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}}
function ellipse(c,x,y,rx,ry,fill,stroke=ink,w=2.5){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function line(c,a,b,col=ink,w=6){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function grad(c,x,y,x2,y2,a,b){let g=c.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g}
export function Actor({id,kind="samuel",at=[0,0,0],frame=0,pose="idle",phase=0,scale=1,yaw=0,emotion="neutral",grip=null}){
 const t=useMemo(()=>{let c=document.createElement("canvas");c.width=512;c.height=640;let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t},[]);
 useEffect(()=>()=>t.dispose(),[t]);
 useLayoutEffect(()=>{let c=t.image.getContext("2d");c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,256,320);c.lineCap="round";c.lineJoin="round";let [shirt,hair]=style[kind],walk=pose==="walk"?Math.sin(frame*.16+phase):0,push=pose==="push"?.5+.5*Math.sin(frame*.12+phase):0,seated=pose==="sip"||pose==="read",cy=seated?45:push*19,dx=push*8,hy=77+cy,sy=151+cy,hip=218+cy;
 // Feet stay planted in effort poses. A seated pose folds both legs forward.
 for(let s of [-1,1]){let a=[128+s*13+dx,hip],k=[128+s*24+walk*s*12,seated?255:259],b=[128+s*26+walk*s*30,301-Math.max(0,walk*s)*12];if(seated){k=[128+s*35,264];b=[128+s*38,300]}line(c,a,k);line(c,k,b);ellipse(c,b[0]+5,b[1],12,6,"#5d4535",ink,2)}
 let hands=[];for(let s of [-1,1]){let a=[128+s*27+dx,sy+3],b=[128+s*44,sy+55],el=[128+s*43,sy+31];if(pose==="push"){b=[128+s*12+46,sy+14];el=[128+s*32+20,sy+28]}if(grip&&s===1){b=[128+grip[0]*320/(1.76*scale),320-(grip[1])*320/(1.76*scale)];el=[(a[0]+b[0])/2-8,(a[1]+b[1])/2+12]}if(pose==="signal"&&s===1){b=[195,78];el=[180,126]}if(pose==="walk"){b=[128+s*41+walk*s*12,sy+52];el=[128+s*36,sy+26]}if(pose==="sip"&&s===1){let u=.5+.5*Math.sin(frame*.065);b=[176-22*u,sy+38-61*u];el=[184,sy+34]}if(pose==="serve"){b=[128+s*49,sy+20];el=[128+s*40,sy+38]}if(pose==="read"){b=[128+s*45,sy+35];el=[128+s*41,sy+50]}line(c,a,el);line(c,el,b);hands.push(b)}
 path(c,"M"+(101+dx)+" "+(sy-10)+" Q"+(128+dx)+" "+(sy-22)+" "+(155+dx)+" "+(sy-10)+" Q"+(168+dx)+" "+(sy+22)+" "+(157+dx)+" "+(hip+5)+" Q"+(128+dx)+" "+(hip+14)+" "+(99+dx)+" "+(hip+5)+" Q"+(90+dx)+" "+(sy+20)+" "+(101+dx)+" "+(sy-10)+"Z",grad(c,99,sy,164,hip,shirt,kind==="samuel"?"#8b7353":"#34404a"),ink,3);
 path(c,"M"+(109+dx)+" "+(sy-13)+" L"+(128+dx)+" "+(sy+13)+" "+(147+dx)+" "+(sy-13)+"Z","#f1e6cb",ink,1.5);
 if(kind==="samuel"){for(const s of [-1,1])line(c,[128+dx+s*17,sy-5],[128+dx+s*22,hip+4],"#684e38",5)}else{line(c,[128+dx,sy+13],[128+dx,hip+5],ink,2);for(let i=0;i<3;i++)ellipse(c,132+dx,sy+23+i*13,2,2,"#cfb27e",null);if(kind==="oliver")path(c,"M115 "+(sy-3)+" L141 "+(sy+8)+" L141 "+(sy-3)+" L115 "+(sy+8)+"Z","#303036")}
 let g=c.createRadialGradient(108+dx,hy-18,6,128+dx,hy,57);g.addColorStop(0,"#fffdf4");g.addColorStop(.7,"#f8eee0");g.addColorStop(1,"#d8c7b4");ellipse(c,128+dx,hy,53,53,g,ink,3.5);
 path(c,"M"+(76+dx)+" "+(hy-9)+" Q"+(65+dx)+" "+(hy-61)+" "+(128+dx)+" "+(hy-62)+" Q"+(187+dx)+" "+(hy-64)+" "+(181+dx)+" "+(hy-5)+" Q"+(158+dx)+" "+(hy-29)+" "+(142+dx)+" "+(hy-30)+" Q"+(124+dx)+" "+(hy-17)+" "+(111+dx)+" "+(hy-28)+" Q"+(91+dx)+" "+(hy-14)+" "+(76+dx)+" "+(hy-9)+"Z",hair,ink,3);
 if(kind==="samuel"){path(c,"M"+(73+dx)+" "+(hy-22)+" Q"+(70+dx)+" "+(hy-70)+" "+(128+dx)+" "+(hy-65)+" Q"+(180+dx)+" "+(hy-66)+" "+(185+dx)+" "+(hy-20)+" Q"+(128+dx)+" "+(hy-32)+" "+(73+dx)+" "+(hy-22)+"Z","#8a694d");path(c,"M"+(80+dx)+" "+(hy-24)+" Q"+(148+dx)+" "+(hy-35)+" "+(195+dx)+" "+(hy-21)+" Q"+(177+dx)+" "+(hy-10)+" "+(80+dx)+" "+(hy-24)+"Z","#69503f")}
 if(kind==="henry"){ellipse(c,128+dx,hy-37,62,13,"#373638");path(c,"M"+(86+dx)+" "+(hy-38)+" L"+(91+dx)+" "+(hy-78)+" Q"+(128+dx)+" "+(hy-86)+" "+(165+dx)+" "+(hy-78)+" L"+(170+dx)+" "+(hy-38)+"Z","#444246")}
 for(let s of [-1,1]){let x=128+dx+s*24,y=hy+5;if(emotion==="shock"){ellipse(c,x,y,10,13,"#fff",ink,2);ellipse(c,x+2,y+1,4,6,ink,null)}else if(emotion==="smile"||frame%147>142){path(c,"M"+(x-8)+" "+y+" Q"+x+" "+(y-11)+" "+(x+8)+" "+y,null,ink,3)}else{ellipse(c,x+2,y,4,6,ink,null);if(pose==="push"||emotion==="stern")line(c,[x-9,y-13-s*4],[x+9,y-13+s*4],ink,3)}}
 if(kind==="henry")path(c,"M"+(110+dx)+" "+(hy+17)+" Q"+(121+dx)+" "+(hy+9)+" "+(128+dx)+" "+(hy+17)+" Q"+(139+dx)+" "+(hy+9)+" "+(146+dx)+" "+(hy+17)+" Q"+(137+dx)+" "+(hy+27)+" "+(128+dx)+" "+(hy+21)+" Q"+(118+dx)+" "+(hy+27)+" "+(110+dx)+" "+(hy+17)+"Z","#77706a");
 if(emotion==="shock")ellipse(c,128+dx,hy+29,8,9,"#503c36");else path(c,"M"+(116+dx)+" "+(hy+28)+" Q"+(128+dx)+" "+(hy+(pose==="push"?21:35))+" "+(140+dx)+" "+(hy+28),null,ink,3);
 if(pose==="read"){let x=hands[0][0],y=hands[0][1];path(c,"M"+x+" "+(y-17)+" L"+(x+44)+" "+(y-8)+" "+(x+90)+" "+(y-17)+" V"+(y+32)+" L"+(x+44)+" "+(y+39)+" "+x+" "+(y+32)+"Z","#eee1c3","#8d7b61",1.6);for(let j=0;j<4;j++)line(c,[x+8,y+j*8],[x+36,y+j*8],"#a3937e",1.5)}
 if(pose==="serve"){let y=hands[0][1];ellipse(c,128,y-7,60,9,"#b5b4b1",ink,2);path(c,"M110 "+(y-27)+" L140 "+(y-27)+" L136 "+(y-9)+" L114 "+(y-9)+"Z","#fcf1d9");ellipse(c,125,y-27,15,4,"#694c35",ink,1.5)}
 if(pose==="sip"){let [x,y]=hands[1];ellipse(c,x+15,y-7,7,7,null,"#e7dac4",4);path(c,"M"+(x-9)+" "+(y-20)+" L"+(x+11)+" "+(y-20)+" L"+(x+8)+" "+(y-2)+" L"+(x-6)+" "+(y-2)+"Z","#fff0d5",ink,1.7);ellipse(c,x+1,y-20,10,3,"#744b32",ink,1)}
 for(let [x,y] of hands)ellipse(c,x,y,7,7,"#f0e3d2",ink,1.8);
 t.needsUpdate=true;
 },[t,kind,frame,pose,phase,emotion,grip,scale]);
 return <group name={id} position={at} rotation={[0,yaw,0]} scale={scale}><mesh position={[0,.88,0]} castShadow><planeGeometry args={[1.408,1.76]}/><meshBasicMaterial map={t} transparent alphaTest={.45} side={THREE.DoubleSide} toneMapped={false}/><meshDepthMaterial attach="customDepthMaterial" map={t} alphaTest={.45} depthPacking={THREE.RGBADepthPacking} side={THREE.DoubleSide}/></mesh></group>
}

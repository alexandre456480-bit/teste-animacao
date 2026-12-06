// NOVO-QRE-TUNEL — 22 locked shots, 1800 frames, no public voice/audio.
export const FPS=30,WIDTH=1080,HEIGHT=1920,FRAMES=1800;
const rows=[
[0,60,"tunnel","impact","Queda e boca circular"],
[60,120,"tunnel","build","Mão erra a borda"],
[120,180,"tunnel","build","POV da abertura encolhendo"],
[180,255,"earth","build","Crosta e hipótese"],
[255,330,"tunnel","build","Rocha e barreira imaginária"],
[330,420,"tunnel","quiet","Visor e proteção"],
[420,510,"earth","build","Trajetória reta e condições"],
[510,579,"tunnel","build","Aceleração pelo manto sólido"],
[579,642,"tunnel","build","Travelling de Theo"],
[642,690,"tunnel","impact","Pupilas e corredor dourado"],
[690,759,"earth","build","Corte do núcleo externo líquido"],
[759,825,"tunnel","impact","Centro: gravidade chega a zero"],
[825,900,"tunnel","impact","Velocidade máxima e passagem"],
[900,990,"tunnel","build","Inversão motivada de câmera"],
[990,1110,"tunnel","build","Gravidade contrária à velocidade"],
[1110,1200,"earth","quiet","Elipse de 38 minutos"],
[1200,1275,"tunnel","build","Abertura oposta cresce"],
[1275,1350,"tunnel","impact","Theo quase parado sob a borda"],
[1350,1425,"tunnel","quiet","Pés perto da borda"],
[1425,1515,"tunnel","build","Mão estende sem alcançar"],
[1515,1665,"tunnel","quiet","Espera, frustração e retorno"],
[1665,1800,"tunnel","impact","Nova queda e match cut"]
];
export const SHOTS=Object.freeze(rows.map(([start,end,world,density,intent],index)=>Object.freeze({id:"S"+String(index+1).padStart(2,"0"),index,start,end,world,density,intent,holdReason:density==="quiet"?intent:null})));
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=x=>{let t=clamp(x);return t*t*(3-2*t)};
export function shotAt(f){if(!Number.isInteger(f)||f<0||f>=FRAMES)throw Error("invalid frame");const s=SHOTS.find(x=>f>=x.start&&f<x.end);return {...s,u:(f-s.start)/(s.end-s.start-1),local:f-s.start}}
const keys=[[0,.015],[180,.064],[420,.16],[510,.22],[642,.34],[759,.43],[825,.5],[900,.57],[990,.67],[1110,.82],[1200,.94],[1275,.975],[1350,.996],[1425,1],[1515,1],[1560,1],[1665,.997],[1799,.985]];
// Position is a qualitative editorial mapping, not numerical PREM integration.
export function depthAt(f){for(let i=1;i<keys.length;i++)if(f<=keys[i][0]){const [a,x]=keys[i-1],[b,y]=keys[i];return mix(x,y,clamp((f-a)/(b-a)))}return keys.at(-1)[1]}
export function motionAt(f){const s=shotAt(f),i=s.index,u=s.u;const depth=depthAt(f);
const roll=Math.PI*smooth((f-900)/90);const turn=Math.PI*smooth((f-1425)/90);
const returning=f>=1560;let velocity=returning?-Math.sin(Math.PI*(1-depth)):Math.sin(Math.PI*clamp(depth));
let gravity=(depth<.5?-1:1)*Math.min(1,Math.pow(Math.abs(2*depth-1),.72)*1.18);
let travel=f<1560?depth*360:360-61.4*Math.pow((f-1560)/239,2);
let aperture=depth<.5?Math.min(68,2.9+depth*150):-Math.min(68,1.15+(1-depth)*150);
if(i===21){aperture=-mix(1.6,5.15,smooth(u));}
let reach=i===1?Math.sin(Math.PI*u)*.92:i===19?smooth(u):i===20?1-smooth((u-.25)/.55):0;
let expression=i<=2||i===21?"shock":i===9||i===11||i===12?"shock":i>=17&&i<=19?"hope":i===20?"dismay":"focus";
let angle=.09*Math.sin(f*.07)*(velocity+.25)+turn;let bend=.2+.22*Math.sin(f*.065)*Math.abs(velocity);
if(i===21){const k=smooth((u-.70)/.30);reach=mix(reach,0,k);angle=mix(angle,Math.PI+.09*Math.sin(0),k);bend=mix(bend,.2,k);}
return {depth,roll,turn,velocity,gravity,travel,aperture,reach,expression,angle,bend,returning}}
const cam=[
[[1.55,-2.45,3.1],[1.2,-1.7,3.05],[0,.55,0],[0,.2,0],47],
[[2.2,.9,2.45],[2.0,.8,2.4],[.35,.55,0],[.45,.58,0],39],
[[0,0,0.18],[0,-.2,.18],[0,10,0],[0,10,0],47],
[[0,1.2,9.5],[0,.45,8.9],[0,0,0],[0,0,0],42],
[[2.2,1.2,2.3],[1.6,.7,2.6],[0,.0,0],[0,.0,0],49],
[[1.3,.85,2.5],[1.0,.75,2.0],[.05,.45,0],[.08,.48,0],35],
[[0,.45,9.2],[.35,.1,8.7],[0,0,0],[0,0,0],42],
[[2.0,2.2,2.5],[1.6,1.6,2.9],[0,-.15,0],[0,-.15,0],51],
[[1.45,.30,3.1],[.8,.35,3.2],[0,0,0],[0,0,0],43],
[[.6,.6,2.05],[.35,.55,1.85],[0,.52,0],[0,.52,0],29],
[[0,.1,8.6],[.3,0,8.1],[0,0,0],[0,0,0],42],
[[.4,1.8,3.15],[.1,1.5,3.2],[0,.05,0],[0,0,0],48],
[[.1,1.5,3.2],[-.7,1.2,3.1],[0,0,0],[0,0,0],48],
[[-.7,1.2,3.1],[.7,-1.2,3.1],[0,0,0],[0,0,0],48],
[[.7,-1.2,3.1],[1.1,-.35,3.1],[0,0,0],[0,0,0],46],
[[0,.1,9.0],[0,.1,8.6],[0,0,0],[0,0,0],42],
[[.1,.15,.15],[.1,-.1,.15],[0,-10,0],[0,-10,0],47],
[[1.5,-2.0,3.0],[1.2,-1.65,3.05],[0,-.1,0],[0,-.15,0],48],
[[1.1,-1.4,2.1],[.9,-1.35,2.0],[0,-.58,0],[0,-.62,0],34],
[[1.8,-.65,2.80],[1.5,-.55,2.85],[.25,-.1,0],[.36,-.2,0],46],
[[.9,-.45,3.1],[1.3,-1.25,3.1],[0,0,0],[0,-.1,0],43],
[[1.3,-1.25,3.1],[-1.55,2.45,3.1],[0,-.1,0],[0,-.55,0],47]
];
export function cameraAt(f){const s=shotAt(f),[a,b,c,d,fov]=cam[s.index],u=smooth(s.u),p=motionAt(f);const eye=a.map((v,j)=>mix(v,b[j],u)),target=c.map((v,j)=>mix(v,d[j],u));let up=s.world==="earth"?[0,1,0]:s.index===2||s.index===16?[0,0,s.index===2?-1:1]:[-Math.sin(p.roll),Math.cos(p.roll),0];if(s.index===19){const swing=Math.sin(p.turn);eye[0]-=.38*swing;eye[2]+=.55*swing;target[0]-=.60*swing;}if(s.index===21){let k=smooth((s.u-.7)/.3);eye[0]=mix(eye[0],-1.55,k);eye[1]=mix(eye[1],2.45,k);eye[2]=mix(eye[2],3.1,k);target[0]=mix(target[0],0,k);target[1]=mix(target[1],-.55,k)}return {eye,target,up,fov}}
let end=0;for(const s of SHOTS){if(s.start!==end||s.end<=s.start)throw Error("timeline gap");end=s.end}if(end!==FRAMES)throw Error("duration");

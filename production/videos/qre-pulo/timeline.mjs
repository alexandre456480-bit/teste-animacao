// NOVO-QRE-PULO. Timings locked to the silent 56s art-direction dossier.
export const FPS=30, WIDTH=1080, HEIGHT=1920, FRAMES=1680;
const rows=[
[0,60,"field","impact","Bento se prepara; a multidão é revelada","TODO MUNDO NUM SÓ SALTO?"],
[60,120,"field","build","Elevação sobre as fileiras",""],
[120,195,"field","build","Concentração hipotética","8+ BILHÕES"],
[195,270,"field","build","Retorno à estação científica",""],
[270,345,"field","quiet","Registro de repouso e expectativa",""],
[345,390,"field","build","Contagem regressiva e antecipação",""],
[390,420,"field","impact","Salto coletivo e aterrissagem",""],
[420,450,"field","quiet","Bento espera consequência",""],
[450,525,"field","build","Replay de impulsão","CÂMERA LENTA"],
[525,600,"field","build","Forças opostas","CÂMERA LENTA"],
[600,675,"field","build","Elevação da escala humana",""],
[675,750,"space","impact","Revelação da Terra",""],
[750,840,"space","build","Comparação de massas","TRILHÕES DE VEZES MAIS MASSA"],
[840,930,"atom","build","Escala microscópica esquemática","REPRESENTAÇÃO ESQUEMÁTICA"],
[930,1005,"atom","impact","Deslocamento idealizado ampliado","MENOR QUE UM ÁTOMO"],
[1005,1080,"field","build","Replay do pouso compensando impulso","O POUSO COMPENSA"],
[1080,1170,"field","impact","Pouso e vibração local",""],
[1170,1260,"ground","build","Ondas atenuadas no terreno","VIBRAÇÕES LOCAIS"],
[1260,1350,"field","build","Sensor e cabo até o registrador",""],
[1350,1440,"field","quiet","Clara e Bento observam o aparelho",""],
[1440,1500,"field","build","Clara retira o papel",""],
[1500,1560,"field","impact","Reação ao traçado",""],
[1560,1620,"space","quiet","Terra mantém trajetória",""],
[1620,1680,"field","impact","Bento exibe o autógrafo coletivo",""]
];
export const BEATS=Object.freeze(rows.map(([start,end,world,density,intent,label],i)=>Object.freeze({id:"B"+String(i+1).padStart(2,"0"),index:i,start,end,world,density,intent,label,holdReason:density==="quiet"?intent:null})));
export const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t));
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export const lerp=(a,b,t)=>a+(b-a)*t;
export function beatAt(f){if(!Number.isInteger(f)||f<0||f>=FRAMES)throw Error("frame fora");const b=BEATS.find(v=>f>=v.start&&f<v.end);return {...b,u:(f-b.start)/(b.end-b.start-1),local:f-b.start}}
export function jumpAt(f){let crouch=0,air=0,arms=0;if(f<390){crouch=smooth((f-376)/13);arms=-.65*crouch}else if(f<394){crouch=1-smooth((f-390)/4);arms=lerp(-.65,1,smooth((f-390)/4))}else if(f<409){let u=clamp((f-394)/14);air=.30*4*u*(1-u);arms=1-.35*u}else if(f<420){crouch=.72*Math.sin(Math.PI*clamp((f-408)/12));arms=.65*(1-smooth((f-409)/10))}return {crouch,air,arms}}
export function poseAt(f){const b=beatAt(f),i=b.index,u=b.u;let p={crouch:0,air:0,arms:0,emotion:"neutral",paper:false,look:0};
if(i===0)p.crouch=.45+.30*smooth(u);
if(i===5||i===6||i===7)Object.assign(p,jumpAt(f));
if(i===8)Object.assign(p,jumpAt(382+Math.round(u*19)));
if(i===9)Object.assign(p,jumpAt(390+Math.round(u*18)));
if(i===15||i===16)Object.assign(p,jumpAt(402+Math.round(u*17)));
if(i===5||i===6||i===8||i===9)p.emotion="focus";
if(i===7){p.emotion="confused";p.look=.8}
if(i>=19&&i<=21){p.emotion=i===21?"shock":"neutral";p.look=-.65}
if(i===23){p.emotion="smile";p.paper=true;p.arms=.4}
return p}
const cam=[
[[.4,1.45,3.3],[1,4.5,10],[.3,1.0,0],[0,1,-4],40],
[[1,4.5,10],[3,12,21],[0,1,-4],[0,0,-14],44],
[[3,12,21],[6,19,30],[0,0,-14],[0,0,-21],48],
[[4,1.95,5.4],[.7,1.8,4.6],[-.6,1.05,0],[-.55,1.05,.1],44],
[[-1.15,2.05,2.7],[-1.0,1.9,2.45],[-1.4,1.0,.65],[-1.4,1.0,.65],35],
[[1.55,1.45,3.8],[1.35,1.45,3.65],[.4,.9,.3],[.4,.9,.3],39],
[[1.6,1.45,5.9],[1.6,1.45,5.9],[.25,1.0,-.3],[.25,1.0,-.3],43],
[[1.1,1.65,3.2],[.9,1.7,3.05],[.5,1.35,.3],[.5,1.35,.3],36],
[[1.2,.58,2.25],[1.1,.62,2.1],[.5,.35,.3],[.5,.4,.3],39],
[[2.6,1.25,3.8],[2.6,1.25,3.8],[.5,.92,.3],[.5,.92,.3],43],
[[.7,3,6],[2,15,26],[0,1,-3],[0,0,-18],45],
[[0,.2,10],[0,.2,7.9],[0,0,0],[0,0,0],40],
[[0,.2,7.9],[0,.2,7.65],[0,0,0],[0,0,0],40],
[[0,0,7.8],[0,0,7.4],[0,0,0],[0,0,0],40],
[[0,0,7.4],[0,0,7.4],[0,0,0],[0,0,0],40],
[[1.2,.7,2.8],[1.2,.7,2.8],[.5,.45,.3],[.5,.45,.3],40],
[[.3,.65,4.8],[.3,.8,5.0],[.3,.6,-.4],[.3,.7,-.4],43],
[[5,4,8],[4.4,3.7,7.5],[0,0,0],[0,0,0],43],
[[-.7,.55,2.9],[-1.0,1.45,3.5],[-.15,.2,1.25],[-1.3,.95,.65],42],
[[.3,1.7,4.1],[.1,1.7,3.9],[-.5,1.05,.2],[-.5,1.05,.2],42],
[[-1.5,1.85,2.9],[-1.45,1.8,2.7],[-1.7,1.14,.3],[-1.7,1.14,.3],36],
[[.9,1.55,3.2],[.85,1.55,3.0],[.5,1.35,.3],[.5,1.35,.3],37],
[[0,.2,7.9],[0,.2,7.9],[0,0,0],[0,0,0],40],
[[.65,1.55,3.6],[.8,1.7,4.25],[.5,1.0,.3],[.25,1.0,-.2],40]
];
export function cameraAt(f){const b=beatAt(f),[a,z,c,d,fov]=cam[b.index],u=smooth(b.u);return {eye:a.map((v,i)=>lerp(v,z[i],u)),target:c.map((v,i)=>lerp(v,d[i],u)),fov}}
let end=0;for(const b of BEATS){if(b.start!==end||b.end<=b.start)throw Error("gap");end=b.end}if(end!==FRAMES)throw Error("duration");

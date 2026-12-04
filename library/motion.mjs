const sin=Math.sin, cos=Math.cos, TAU=Math.PI*2;
export function pose(id,t){
 const a=t*TAU, p={x:0,y:0,head:0,armL:8,armR:-8,elbowL:0,elbowR:0,legL:0,legR:0,kneeL:0,kneeR:0,mouth:false};
 switch(id){
 case 'idle':p.y=sin(a*.5)*2;break;
 case 'walk':p.armL=sin(a)*28;p.armR=-p.armL;p.legL=-sin(a)*32;p.legR=-p.legL;p.kneeL=Math.max(0,cos(a))*20;p.kneeR=Math.max(0,-cos(a))*20;p.y=-Math.abs(cos(a))*5;break;
 case 'run':p.armL=sin(a*1.6)*55;p.armR=-p.armL;p.legL=-sin(a*1.6)*48;p.legR=-p.legL;p.elbowL=-40;p.elbowR=40;p.y=-Math.abs(cos(a*1.6))*12;break;
 case 'wave':p.armR=-135;p.elbowR=sin(a*1.5)*25;break;
 case 'point':p.armR=-90;p.head=8;break;
 case 'talk':p.armL=25+sin(a)*18;p.armR=-25+cos(a)*18;p.mouth=sin(a*3)>0;break;
 case 'jump':p.y=-Math.max(0,sin(a*.5))*55;p.armL=50;p.armR=-50;p.kneeL=24;p.kneeR=24;break;
 case 'float':p.y=sin(a*.35)*20;p.armL=40+sin(a*.4)*10;p.armR=-40+cos(a*.4)*10;p.legL=15;p.legR=-15;p.head=sin(a*.3)*7;break;
 case 'shrug':p.armL=60;p.armR=-60;p.elbowL=55;p.elbowR=-55;p.head=8;break;
 case 'sit':p.y=30;p.legL=-65;p.legR=65;p.kneeL=70;p.kneeR=-70;break;
 case 'reach':p.armR=-75-sin(a*.5)*25;p.elbowR=-15;break;
 case 'react':p.x=-Math.max(0,sin(a*.5))*15;p.head=-12;p.armL=60;p.armR=-60;break;
 case 'nod':p.head=sin(a)*10;p.y=cos(a)*2;break;
 case 'shake':p.head=sin(a*1.5)*14;break;
 }return p;
}
export function camera(id,t){const s=Math.sin(t*.8);switch(id){case'push':return [1.08+.06*s,0,0];case'pull':return [1.08-.06*s,0,0];case'pan':return [1.13,18*s,0];case'shake':return [1.03,2*Math.sin(t*38),2*Math.cos(t*27)];case'follow':return [1.12,-12*s,0];default:return [1,0,0];}}

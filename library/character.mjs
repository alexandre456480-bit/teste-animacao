import {catalog} from './catalog.mjs';
const ink='#242936';
const stroke='stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
export function face(id,talking=false){
const eye={
neutral:'M-24 -8 h1 M24 -8 h1',happy:'M-31 -7 q7 -12 14 0 M17 -7 q7 -12 14 0',sad:'M-31 -5 q7 -8 14 2 M17 -3 q7 -10 14 -2',angry:'M-33 -16 l15 8 M18 -8 l15 -8 M-24 0 h1 M24 0 h1',surprised:'M-24 -8 h1 M24 -8 h1',fear:'M-32 -19 l14 -5 M18 -24 l14 5 M-24 -5 h1 M24 -5 h1',confused:'M-33 -18 l16 5 M17 -10 h16 M-24 0 h1 M24 0 h1',worried:'M-32 -15 l15 -8 M17 -23 l15 8 M-24 0 h1 M24 0 h1',sleepy:'M-31 -8 h14 M17 -8 h14',smile:'M-24 -8 h1 M24 -8 h1',disgust:'M-31 -9 l14 5 M17 -4 l14 -5',blink:'M-31 -8 h14 M17 -8 h14'}[id];
const mouth={neutral:'M-8 16 h16',happy:'M-15 12 Q0 32 15 12 Z',sad:'M-13 23 Q0 6 13 23',angry:'M-13 20 h26',surprised:'M0 9 a9 9 0 1 0 0 18 a9 9 0 1 0 0 -18',fear:'M-11 24 q11 -28 22 0 Z',confused:'M-11 17 q8 6 20 -3',worried:'M-13 22 q13 -12 26 0',sleepy:'M-6 15 q6 -6 12 0',smile:'M-14 14 Q0 30 14 14',disgust:'M-11 18 q12 -13 24 2',blink:'M-8 16 h16'}[id];
return '<path d="'+eye+'" fill="none" '+stroke.replace('stroke-width="3"','stroke-width="5"')+'/><path d="'+(talking?'M-9 10 Q0 4 9 10 L9 22 Q0 28 -9 22Z':mouth)+'" fill="'+(talking||['happy','surprised','fear'].includes(id)?ink:'none')+'" '+stroke+'/>';
}
export function character(config,p){
const c=catalog.clothes.find(x=>x.id===config.clothes).color;
const scale={adult:1,short:.87,tall:1.1,child:.72}[config.characters];
const limb=(x,y,r,e,isArm,side)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><path d="M0 0 V'+(isArm?25:30)+'" stroke="'+ink+'" stroke-width="'+(isArm?10:12)+'" stroke-linecap="round"/><g transform="translate(0 '+(isArm?25:30)+') rotate('+e+')"><path d="M0 0 V'+(isArm?23:29)+'" stroke="'+ink+'" stroke-width="'+(isArm?9:11)+'" stroke-linecap="round"/>'+(isArm?'<circle cy="25" r="7" fill="#e8e5dd" '+stroke+'/>':'<ellipse cx="'+side*4+'" cy="29" rx="11" ry="6" fill="#394052" '+stroke+'/>')+'</g></g>';
const clothes={
suit:'<path d="M-15 -35 L0 -13 15 -35" fill="#fff"/><path d="M0 -30 l6 8 -6 26 -6 -26Z" fill="#db5b52"/>',
astronaut:'<rect x="-16" y="-27" width="32" height="21" rx="4" fill="#6f8298"/><circle cx="-7" cy="-16" r="3" fill="#ff965c"/><path d="M-25 5 H25" stroke="#8799a9" stroke-width="7"/>',
doctor:'<path d="M-12 -35 L0 -15 12 -35 M0 -15 V20" fill="none" stroke="#8399a0" stroke-width="2"/><rect x="9" y="-12" width="12" height="10" fill="#84bac5"/>',
worker:'<path d="M-15 -34 V22 M15 -34 V22 M-26 6 H26" stroke="#fff2b7" stroke-width="6"/>',
police:'<path d="M-15 -34 L0 -20 15 -34" fill="none" stroke="#a8bfd4" stroke-width="3"/><circle cx="13" cy="-15" r="5" fill="#e7bc61"/>',
chef:'<path d="M-10 -31 V20 M10 -31 V20" stroke="#b7b1a4" stroke-width="2"/><circle cx="-10" cy="-5" r="2"/><circle cx="10" cy="-5" r="2"/>',
hoodie:'<path d="M-17 -34 Q0 -4 17 -34 M-5 -22 V2 M5 -22 V2" stroke="#e2cfe8" fill="none" stroke-width="3"/>',
pilot:'<path d="M0 -32 V22" stroke="#b5c5ad" stroke-width="3"/><rect x="8" y="-22" width="13" height="9" fill="#d8b96c"/>',
casual:'<path d="M-10 -35 Q0 -23 10 -35" stroke="#ace0df" stroke-width="4" fill="none"/>'}[config.clothes];
const accessories={none:'',helmet:'<circle r="52" fill="#a1ddf0" fill-opacity=".13" stroke="#738ca2" stroke-width="7"/><path d="M-39 -24 Q-22 -43 -4 -42" fill="none" stroke="white" stroke-width="6" opacity=".7"/>',glasses:'<rect x="-38" y="-17" width="32" height="20" rx="6" fill="none" '+stroke+'/><rect x="6" y="-17" width="32" height="20" rx="6" fill="none" '+stroke+'/><path d="M-6 -8 H6" '+stroke+'/>',cap:'<path d="M-43 -18 Q-43 -60 3 -55 Q44 -53 47 -21 L63 -15 H-43Z" fill="#4f83ab" '+stroke+'/>',hardhat:'<path d="M-44 -19 Q-44 -59 0 -58 Q44 -58 44 -19 H52 V-10 H-52 V-19Z" fill="#efb94f" '+stroke+'/>',headset:'<path d="M-44 1 V-12 Q0 -75 44 -12 V1" fill="none" stroke="#4a586a" stroke-width="6"/><rect x="-48" y="-6" width="10" height="25" rx="4" fill="#4a586a"/><rect x="38" y="-6" width="10" height="25" rx="4" fill="#4a586a"/>',chefhat:'<path d="M-28 -37 V-57 Q-57 -77 -30 -85 Q-20 -103 0 -88 Q24 -103 35 -82 Q55 -67 28 -57 V-37Z" fill="#f7f3e8" '+stroke+'/>'}[config.accessories];
return '<g transform="translate('+(180+p.x)+' '+(415+p.y)+') scale('+scale+')"><g transform="translate(0 -95)">'+limb(-25,-28,p.armL,p.elbowL,true,-1)+limb(25,-28,p.armR,p.elbowR,true,1)+limb(-13,24,p.legL,p.kneeL,false,-1)+limb(13,24,p.legR,p.kneeR,false,1)+'<rect x="-27" y="-36" width="54" height="64" rx="13" fill="'+c+'" '+stroke+'/>'+clothes+'<g transform="translate(0 -79) rotate('+p.head+')"><circle r="45" fill="#f4f1e9" '+stroke+'/><path d="M-35 19 Q0 50 35 19" fill="#d6d7d5" opacity=".4"/>'+face(config.emotions,p.mouth)+accessories+'</g></g></g>';
}

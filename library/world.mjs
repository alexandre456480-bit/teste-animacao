const s='stroke="#263744" stroke-width="2.5" stroke-linejoin="round"';
export function prop(id,x=260,y=400,scale=1){
const shapes={
none:'',box:'<path d="M-32 -45 L0 -61 32 -45 0 -29Z" fill="#dfbe87"/><path d="M-32 -45 V0 L0 14 V-29Z" fill="#b88b52"/><path d="M0 -29 L32 -45 V0 L0 14Z" fill="#987044"/><path d="M-16 -53 L16 -37" stroke="#f4daae" stroke-width="7"/>',
desk:'<path d="M-50 -55 L35 -55 50 -43 -35 -43Z" fill="#d4b18a"/><path d="M-35 -43 V0 M45 -43 V0 M-48 -55 V-10" stroke="#725841" stroke-width="8"/>',
chair:'<rect x="-22" y="-80" width="44" height="43" rx="6" fill="#66788c"/><rect x="-25" y="-39" width="50" height="12" rx="4" fill="#8294a5"/><path d="M0 -27 V0 M-24 0 H24" stroke="#354759" stroke-width="7"/>',
monitor:'<rect x="-36" y="-65" width="72" height="45" rx="4" fill="#34485d"/><rect x="-30" y="-59" width="60" height="33" fill="#a2e0e5"/><path d="M0 -20 V-4 M-18 -4 H18" stroke="#354759" stroke-width="6"/>',
laptop:'<path d="M-32 -50 H32 L26 -10 H-26Z" fill="#657a91"/><path d="M-26 -10 H26 L38 0 H-38Z" fill="#aebdca"/><rect x="-23" y="-43" width="46" height="26" fill="#a2e0e5"/>',
toilet:'<rect x="-28" y="-65" width="32" height="36" rx="5" fill="#dce9eb"/><path d="M-30 -30 H29 Q30 -7 11 -5 V6 H-16 V-5 Q-29 -12 -30 -30Z" fill="#e8f2f1"/><ellipse cy="-30" rx="29" ry="8" fill="#adc9ce"/><ellipse cy="-30" rx="19" ry="4" fill="#41596a"/>',
pipe:'<path d="M-26 0 V-45 Q-26 -60 -11 -60 H25" fill="none" stroke="#657d91" stroke-width="15"/><path d="M-26 -25 H-11 M5 -60 V-47" stroke="#becbd2" stroke-width="5"/>',
tank:'<rect x="-25" y="-76" width="50" height="76" rx="20" fill="#aabfc9"/><path d="M-25 -20 H25 M-25 -55 H25" stroke="#536b80" stroke-width="6"/><rect x="-7" y="-86" width="14" height="12" fill="#657d91"/>',
tool:'<path d="M-7 0 L-7 -35 Q-27 -45 -15 -62 L-5 -48 5 -48 15 -62 Q27 -45 7 -35 V0Z" fill="#aebdc8"/>',
clipboard:'<rect x="-24" y="-66" width="48" height="66" rx="4" fill="#bc8d60"/><rect x="-19" y="-60" width="38" height="54" fill="#f3efe4"/><rect x="-10" y="-69" width="20" height="12" rx="3" fill="#657d91"/><path d="M-11 -42 H12 M-11 -30 H12 M-11 -18 H8" stroke="#83929e"/>',
cup:'<path d="M-15 -35 H15 L11 0 H-11Z" fill="#d9a765"/><path d="M15 -28 Q36 -26 15 -10" fill="none" stroke="#b4834e" stroke-width="5"/>',
book:'<path d="M-28 -38 H26 V0 H-28Z" fill="#66939b"/><path d="M-23 -33 H21 V-4 H-23Z" fill="#f0e9d9"/><path d="M0 -33 V-4" stroke="#b2aca0"/>',
panel:'<rect x="-34" y="-65" width="68" height="65" rx="5" fill="#526b83"/><rect x="-25" y="-54" width="50" height="24" fill="#89c6d6"/><circle cx="-18" cy="-17" r="5" fill="#e57260"/><circle cy="-17" r="5" fill="#e9c565"/><circle cx="18" cy="-17" r="5" fill="#7dbb9b"/>',
bottle:'<rect x="-13" y="-45" width="26" height="45" rx="8" fill="#77b6c5"/><rect x="-6" y="-54" width="12" height="10" rx="2" fill="#d0e5e6"/><path d="M-13 -25 H13" stroke="#eef5ed" stroke-width="10"/>',
warning:'<path d="M0 -62 L32 0 H-32Z" fill="#edbc55"/><path d="M0 -43 V-17 M0 -8 h1" stroke="#39404d" stroke-width="5" stroke-linecap="round"/>'};
return '<g transform="translate('+x+' '+y+') scale('+scale+')" '+s+'>'+shapes[id]+'</g>';
}
const themes={studio:['#5a7187','#273b50','#3c5267'],office:['#92b2ad','#506f7d','#7a949b'],spacecraft:['#758ea1','#384e64','#59738a'],space:['#151e38','#222c48','#344360'],lab:['#a0b9b8','#476979','#7396a0'],bathroom:['#b6ced0','#678894','#8daeb3'],street:['#a8c4d2','#7b929b','#8293a3'],warehouse:['#a39382','#605e60','#888077'],kitchen:['#b6a99b','#66767a','#8e9a98'],classroom:['#a6b6a0','#607b73','#809891']};
export function world(id){const [wall,floor,side]=themes[id];
let details='';
if(id==='space') {for(let i=0;i<38;i++){details+='<circle cx="'+((i*83+19)%360)+'" cy="'+((i*53+17)%320)+'" r="'+(1+i%3*.45)+'" fill="#e6ecf1" opacity=".7"/>';}return '<rect width="360" height="640" fill="'+wall+'"/>'+details+'<circle cx="300" cy="410" r="120" fill="#487e99"/><path d="M203 370 Q270 310 352 380 T420 455" fill="none" stroke="#a4c4ab" stroke-width="23" opacity=".6"/>';}
if(id==='street') {for(let i=0;i<5;i++)details+='<rect x="'+(i*77)+'" y="'+(175-i%2*36)+'" width="62" height="185" fill="#6d8396" stroke="#506274"/><path d="M'+(i*77+15)+' 205 v100 m18 -100 v100" stroke="#b2d0d9" stroke-width="7" stroke-dasharray="10 12"/>';}
if(id==='spacecraft'){details+='<circle cx="180" cy="155" r="78" fill="#29374e" stroke="#b1c5d0" stroke-width="12"/><circle cx="206" cy="173" r="35" fill="#6ba5b6"/><circle cx="145" cy="118" r="2" fill="white"/>'+prop('panel',70,310,1.2)+prop('tank',290,330,1.2);}
if(id==='office'||id==='classroom'){details+='<rect x="44" y="95" width="124" height="126" fill="#d4e5e2" stroke="#56737b" stroke-width="7"/><path d="M106 95 V221 M44 158 H168" stroke="#77949a" stroke-width="5"/>'+prop('desk',275,330,1.1)+prop(id==='office'?'monitor':'book',275,275,.9);}
if(id==='bathroom'||id==='kitchen'){for(let y=70;y<340;y+=32)details+='<path d="M0 '+y+' H360" stroke="#77999f" opacity=".4"/>';for(let x=0;x<360;x+=48)details+='<path d="M'+x+' 70 V340" stroke="#77999f" opacity=".4"/>';details+=prop(id==='bathroom'?'toilet':'cup',280,325,1.2)+prop('pipe',65,310,.8);}
if(id==='lab'||id==='warehouse'){details+=prop('desk',75,330,.9)+prop(id==='lab'?'tank':'box',75,275,.8)+prop(id==='lab'?'panel':'box',295,330,1.2);}
return '<rect width="360" height="640" fill="'+wall+'"/><path d="M0 0 H45 V345 L0 405Z M360 0 H315 V345 L360 405Z" fill="'+side+'" opacity=".65"/><path d="M0 405 L45 345 H315 L360 405 V640 H0Z" fill="'+floor+'"/><path d="M0 510 H360 M0 580 H360 M180 345 L90 640 M180 345 L270 640" stroke="#dce6e4" opacity=".13" fill="none"/>'+details;
}
export function effect(id,t){const a=.5+.5*Math.sin(t*5);if(id==='spark')return '<path d="M285 235 l5 15 15 5 -15 5 -5 15 -5 -15 -15 -5 15 -5Z" fill="#fff4b9" opacity="'+a+'"/>';if(id==='lines')return '<path d="M30 260 l60 -12 M20 280 l65 -10 M290 240 l45 -15" stroke="#fff" stroke-width="4" opacity="'+a+'"/>';if(id==='bubbles')return Array.from({length:9},(_,i)=>'<circle cx="'+(30+i*36)+'" cy="'+(100+((i*69-t*25)%320+320)%320)+'" r="'+(2+i%4)+'" fill="#d8f1ff" opacity=".55"/>').join('');if(id==='alert')return '<rect width="360" height="640" fill="#fa654d" opacity="'+(a*.17)+'"/>';return '';}

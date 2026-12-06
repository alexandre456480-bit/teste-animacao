import {V,add,sub,mul,dot,normal,centroid,project,projectPolygon,lightDirection,shadowPolygon,groundEllipse,random,clamp} from "./spatial.mjs";
import {MATERIALS,MOODS,shade,blend,shadowOpacity} from "./materials.mjs";
const fmt=n=>Number(n.toFixed(3));
const stableSeed=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const points=p=>p.map(q=>fmt(q.x)+","+fmt(q.y)).join(" ");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const poly=(p,fill,extra="")=>'<polygon points="'+points(p)+'" fill="'+fill+'" '+extra+'/>';
const line=(a,b,color,width,opacity=.45)=>'<line x1="'+fmt(a.x)+'" y1="'+fmt(a.y)+'" x2="'+fmt(b.x)+'" y2="'+fmt(b.y)+'" stroke="'+color+'" stroke-width="'+fmt(width)+'" opacity="'+opacity+'"/>';
// Material marks live on each 3D surface: they obey perspective rather than screen-space tiling.
function texture(face,mat,c,depth,seed){
 if(face.length!==4||mat.pattern==="none"||depth>45)return "";
 const [a,b,d,e]=face, p=(u,v)=>add(add(a,mul(sub(b,a),u)),mul(sub(e,a),v));
 const rng=random(seed),out=[],edge=(u,v,U,W,color,w=.6,alpha=.25)=>{const s=project(p(u,v),c),t=project(p(U,W),c);if(s&&t)out.push(line(s,t,color,w,alpha));};
 const dark=blend(mat.base,"#18242C",.58),light=blend(mat.base,"#FFFFFF",.45);
 const rows=Math.min(36,Math.max(3,Math.round(Math.hypot(e.x-a.x,e.y-a.y,e.z-a.z)*5)));
 const cols=Math.min(28,Math.max(3,Math.round(Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)*4)));
 if(["grain","brick","tile","wave","stripe"].includes(mat.pattern)){
  for(let j=1;j<rows;j++){const v=j/rows;edge(0,v,1,v,mat.pattern==="stripe"||mat.pattern==="wave"?light:dark,mat.pattern==="brick"?1:.65,.23);
   if(mat.pattern==="brick"||mat.pattern==="tile")for(let i=1;i<cols;i++){const u=(i+(mat.pattern==="brick"?(j%2)*.5:0))/cols;if(u<1)edge(u,v,u,(j+1)/rows,dark,.65,.25);}
  }
 }else{
  const n=Math.min(220,rows*cols*2);
  for(let i=0;i<n;i++){const u=rng(),v=rng(),du=(rng()-.5)*.014,dv=mat.pattern==="grass"?-.012:.002;edge(u,v,clamp(u+du),clamp(v+dv),i%3?dark:light,mat.pattern==="grass"?1:.7,.23);}
 }
 return out.join("");
}
function demoActor(){
 return '<g stroke="#282633" stroke-linecap="round" stroke-linejoin="round"><path d="M42 150L32 194M58 150L68 194M35 100L19 138M65 100L81 138" stroke-width="5.5" fill="none"/><ellipse cx="29" cy="196" rx="11" ry="4" fill="#282633"/><ellipse cx="71" cy="196" rx="11" ry="4" fill="#282633"/><rect x="29" y="88" width="42" height="65" rx="13" fill="#4796A5" stroke-width="2.5"/><circle cx="50" cy="52" r="35" fill="#FFF9ED" stroke-width="2.8"/><path d="M19 65Q50 85 81 65Q75 87 50 87Q25 87 19 65Z" fill="#DEDADE" stroke="none"/><circle cx="38" cy="49" r="3.1" fill="#282633"/><circle cx="62" cy="49" r="3.1" fill="#282633"/><path d="M43 64Q50 68 57 64" fill="none" stroke-width="2.2"/></g>';
}
function actorShadow(a,c,light,ground){
 const p=a.position,side=c.right;const w=a.width*.25,h=a.height;
 const vertices=[add(p,mul(side,-w)),add(p,mul(side,w)),add(add(p,V(0,h*.7,0)),mul(side,-w)),add(add(p,V(0,h*.7,0)),mul(side,w)),add(add(p,V(0,h,0)),mul(side,-w*.7)),add(add(p,V(0,h,0)),mul(side,w*.7))];
 return shadowPolygon(vertices,light,ground);
}
export function projectActor(actor,c){
 const foot=project(actor.position,c),top=project(add(actor.position,V(0,actor.height,0)),c);
 if(!foot||!top)return null;
 const h=Math.hypot(top.x-foot.x,top.y-foot.y),w=h*actor.width/actor.height;
 // Billboard stays upright in screen space. For steep camera angles provide a hand-drawn view.
 if(h<.01)return null;return {x:foot.x-w/2,y:foot.y-h,w,h,depth:foot.depth,foot:{x:foot.x,y:foot.y}};
}
export function renderEnvironment(world,{mood="day",camera=world.camera,time=0,azimuth,elevation,ambient,focusDepth=null,weather=true}={}){
 const base=MOODS[mood];if(!base)throw new RangeError("unknown mood");
 if(!Number.isFinite(time))throw new TypeError("invalid time");
 const look={...base,azimuth:azimuth??base.azimuth,elevation:elevation??base.elevation,ambient:ambient??base.ambient};
 if(![look.azimuth,look.elevation,look.ambient].every(Number.isFinite)||look.elevation<5||look.elevation>89||look.ambient<0||look.ambient>1)throw new RangeError("invalid lighting");
 if(focusDepth!==null&&(!Number.isFinite(focusDepth)||focusDepth<=0))throw new RangeError("invalid focus");
 const c=camera,W=c.width,H=c.height,ground=world.groundY,light=lightDirection(look.azimuth,look.elevation);
 let seq=0;const surface=[],draw=[],shadows=[],contacts=[],actors=[];
 const lightingOpts={fogNear:world.fogNear??15,fogFar:world.fogFar??65};
 const fog=(depth)=>clamp((depth-lightingOpts.fogNear)/(lightingOpts.fogFar-lightingOpts.fogNear));
 const blur=(depth)=>focusDepth===null?0:Math.min(2,Math.floor(Math.abs(depth-focusDepth)/Math.max(3,focusDepth)*1.8));
 function faceItem(face,material,allowBack=false,emissive=null,seed=1){
  const mat=MATERIALS[material];if(!mat)throw new RangeError("unknown material "+material);
  const n=normal(face),mid=centroid(face);if(!allowBack&&dot(n,sub(c.eye,mid))<=0)return null;
  const q=projectPolygon(face,c);if(!q)return null;
  const color=emissive??shade(mat.base,n,look,q.depth,{...lightingOpts,point:mid,lights:world.lights??[]}),id="envclip"+seq++,marks=texture(face,mat,c,q.depth,seed);
  return {depth:q.depth,art:poly(q.points,color)+(marks?'<defs><clipPath id="'+id+'">'+poly(q.points,"#fff")+'</clipPath></defs><g clip-path="url(#'+id+')">'+marks+'</g>':"")};
 }
 for(const mesh of [world.ground,...world.decals])for(const [i,f] of mesh.faces.entries()){const q=faceItem(f,mesh.material,true,null,stableSeed(mesh.id+":"+i));if(q)surface.push(q.art);}
 for(const mesh of world.meshes){
  for(const [i,f] of mesh.faces.entries()){const q=faceItem(f,mesh.material,false,mesh.emissive,stableSeed(mesh.id+":"+i));if(q)draw.push(q);}
  if(mesh.castShadow&&mesh.vertices.every(p=>p.y>=ground-1e-8)){
   const q=projectPolygon(shadowPolygon(mesh.vertices,light,ground),c);
   if(q)shadows.push(poly(q.points,"#1A2634",'opacity="'+fmt(shadowOpacity(look)*(1-fog(q.depth)*.7))+'"'));
   if(!mesh.suspended&&Math.abs((mesh.ground??ground)-ground)<.01){
    const low=mesh.vertices.filter(p=>Math.abs(p.y-ground)<.01);
    if(low.length>2){const q=projectPolygon(hullGround(low),c);if(q)contacts.push(poly(q.points,"#17242A",'opacity=".2"'));}
   }
  }
 }
 for(const a of world.actors){
  const box=projectActor(a,c);if(!box)continue;
  if(a.castShadow&&a.position.y>=ground){const q=projectPolygon(actorShadow(a,c,light,ground),c);if(q)shadows.push(poly(q.points,"#1A2634",'opacity="'+fmt(shadowOpacity(look))+'"'));}
  if(a.grounded&&Math.abs(a.position.y-ground)<.01){const q=projectPolygon(groundEllipse(V(a.position.x,ground,a.position.z),a.width*.28,a.width*.17),c);if(q)contacts.push(poly(q.points,"#15212A",'opacity=".32"'));}
  // Trusted original SVG fragment; caller specifies exact art viewBox/foot alignment.
  const viewBox=a.viewBox??"0 0 100 200";
  if(!/^[-+\d.eE]+\s+[-+\d.eE]+\s+[+\d.eE]+\s+[+\d.eE]+$/.test(viewBox))throw new TypeError("invalid actor viewBox");
  const art='<svg x="'+fmt(box.x)+'" y="'+fmt(box.y)+'" width="'+fmt(box.w)+'" height="'+fmt(box.h)+'" viewBox="'+esc(viewBox)+'" preserveAspectRatio="xMidYMax meet" overflow="hidden">'+(a.svg??demoActor())+'</svg>';
  const actorColor=shade("#FFFFFF",mul(c.forward,-1),look,box.depth,{...lightingOpts,point:add(a.position,V(0,a.height*.6,0)),lights:world.lights??[]});
  const slopes=[1,3,5].map(i=>fmt(clamp(parseInt(actorColor.slice(i,i+2),16)/255,.52,1)));
  const filterId="envactorlight"+seq++;
  const lightingFilter='<defs><filter id="'+filterId+'" color-interpolation-filters="sRGB"><feComponentTransfer>'+["R","G","B"].map((k,i)=>'<feFunc'+k+' type="linear" slope="'+slopes[i]+'"/>').join("")+'</feComponentTransfer></filter></defs>';
  draw.push({depth:box.depth,art:a.unlit?art:lightingFilter+'<g filter="url(#'+filterId+')">'+art+'</g>'});actors.push({id:a.id,box,grounded:!!a.grounded});
 }
 draw.sort((a,b)=>b.depth-a.depth);
 const scene=draw.map(q=>{const level=blur(q.depth);return level?'<g filter="url(#envblur'+level+')">'+q.art+'</g>':q.art;}).join("");
 let fx="";
 if(weather&&look.weather!=="clear"){
  const rng=random(7301),rain=look.weather==="rain";
  for(let i=0;i<(rain?80:34);i++){const x=((rng()*W-time*(rain?65:14))%W+W)%W,y=((rng()*H+time*(rain?260:15))%H+H)%H;
   if(rain)fx+=line({x,y},{x:x-7,y:y+17},"#DCE7F1",.85,.36);
   else fx+='<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="'+fmt(.5+rng()*1.5)+'" fill="#F8D8A5" opacity=".28"/>';
  }
 }
 // Fine terrain marks in fixed world coordinates, visible only near camera.
 const detail=[],rng=random(9127),layers=[world.ground,...world.decals].reverse().map(m=>({material:m.material,minX:Math.min(...m.vertices.map(q=>q.x)),maxX:Math.max(...m.vertices.map(q=>q.x)),minZ:Math.min(...m.vertices.map(q=>q.z)),maxZ:Math.max(...m.vertices.map(q=>q.z))}));
 for(let iz=-8;iz<27;iz++)for(let ix=-13;ix<13;ix++)for(let k=0;k<4;k++){
   const x=ix+rng(),z=iz+rng(),p=V(x,ground+.012,z);
   const a=project(p,c);if(!a||a.x<0||a.x>W||a.y<0||a.y>H||a.depth>30)continue;
   const layer=layers.find(m=>x>=m.minX&&x<=m.maxX&&z>=m.minZ&&z<=m.maxZ);
   const mat=MATERIALS[layer?.material];if(!mat||!["grass","speckle","wave"].includes(mat.pattern))continue;
   const b=project(add(p,V(mat.pattern==="wave"?.14:.03,mat.pattern==="grass"?.045:0,.035)),c);
   if(!b)continue;
   detail.push(line(a,b,blend(mat.base,k%3===0?"#FFFFFF":"#182B24",.35),.55,fmt(.24*(1-fog(a.depth)))));
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><defs><linearGradient id="envsky" x2="0%" y2="100%"><stop stop-color="'+look.sky+'"/><stop offset="1" stop-color="'+look.horizon+'"/></linearGradient><filter id="envblur1"><feGaussianBlur stdDeviation=".7"/></filter><filter id="envblur2"><feGaussianBlur stdDeviation="1.6"/></filter></defs><rect width="'+W+'" height="'+H+'" fill="url(#envsky)"/>'+surface.join("")+detail.join("")+shadows.join("")+contacts.join("")+scene+fx+'</svg>';
 return {svg,actors,lighting:look,stats:{faces:draw.length,shadowPolygons:shadows.length,contactPolygons:contacts.length}};
}
function hullGround(p){
 // Box footprint from four or more coplanar lower vertices.
 const x=p.map(q=>q.x),z=p.map(q=>q.z),y=p[0].y;
 return [V(Math.min(...x),y,Math.min(...z)),V(Math.min(...x),y,Math.max(...z)),V(Math.max(...x),y,Math.max(...z)),V(Math.max(...x),y,Math.min(...z))];
}

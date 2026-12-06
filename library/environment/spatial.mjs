// Environment v1: spatial geometry, perspective and deterministic SVG helpers.
// World coordinates: x right, y up, z forward; ground y=0. Logical pixels.
export const V=(x=0,y=0,z=0)=>({x,y,z});
export const add=(a,b)=>V(a.x+b.x,a.y+b.y,a.z+b.z);
export const sub=(a,b)=>V(a.x-b.x,a.y-b.y,a.z-b.z);
export const mul=(a,s)=>V(a.x*s,a.y*s,a.z*s);
export const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
export const cross=(a,b)=>V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);
export const length=a=>Math.hypot(a.x,a.y,a.z);
export const finitePoint=p=>!!p&&[p.x,p.y,p.z].every(Number.isFinite);
export function unit(a){const n=length(a);if(!Number.isFinite(n)||n<1e-9)throw new RangeError("zero or invalid direction");return mul(a,1/n);}
export const lerp=(a,b,t)=>add(a,mul(sub(b,a),t));
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export function camera({eye=V(0,2,-8),target=V(0,1,5),width=360,height=640,fov=55,near=.1}={}){
  if(!finitePoint(eye)||!finitePoint(target)||![width,height,fov,near].every(Number.isFinite)||width<=0||height<=0||fov<=5||fov>=170||near<=0)throw new RangeError("invalid camera");
  const forward=unit(sub(target,eye)),right=unit(cross(V(0,1,0),forward)),up=unit(cross(forward,right));
  return {eye,target,width,height,fov,near,forward,right,up,focal:height/(2*Math.tan(fov*Math.PI/360))};
}
export function view(p,c){const d=sub(p,c.eye);return V(dot(d,c.right),dot(d,c.up),dot(d,c.forward));}
export function projectView(p,c){if(p.z<c.near-1e-9)return null;const k=c.focal/Math.max(c.near,p.z);return {x:c.width/2+p.x*k,y:c.height/2-p.y*k,depth:p.z,scale:k};}
export const project=(p,c)=>projectView(view(p,c),c);
// Sutherland-Hodgman against camera near plane; avoids invalid/huge behind-camera points.
export function clipNear(points,near){
  const out=[];for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],ia=a.z>=near,ib=b.z>=near;
    if(ia)out.push(a);if(ia!==ib){const p=lerp(a,b,(near-a.z)/(b.z-a.z));p.z=near;out.push(p);}
  }return out;
}
export function projectPolygon(points,c){
  const clipped=clipNear(points.map(p=>view(p,c)),c.near);
  if(clipped.length<3)return null;
  return {points:clipped.map(p=>projectView(p,c)),depth:clipped.reduce((s,p)=>s+p.z,0)/clipped.length};
}
export function box({x=0,y=0,z=0,w=1,h=1,d=1,material="wood",id="box",castShadow=true}={}){
  if(![x,y,z,w,h,d].every(Number.isFinite)||Math.min(w,h,d)<=0)throw new RangeError("invalid box");
  const p=[V(x,y,z),V(x+w,y,z),V(x+w,y+h,z),V(x,y+h,z),V(x,y,z+d),V(x+w,y,z+d),V(x+w,y+h,z+d),V(x,y+h,z+d)];
  const indices=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]];
  return {id,material,castShadow,vertices:p,faces:indices.map(f=>f.map(i=>p[i])),ground:y};
}
export function plane(id,points,material){return {id,material,castShadow:false,vertices:points,faces:[points]};}
// Low-poly organic canopy, closed convex mesh; no external image assets.
export function ellipsoid({id,x,y,z,rx,ry,rz,material="leaf",segments=9,rings=5}){
  if(![x,y,z,rx,ry,rz].every(Number.isFinite)||Math.min(rx,ry,rz)<=0||!Number.isInteger(segments)||segments<3||!Number.isInteger(rings)||rings<2)throw new RangeError("invalid ellipsoid");
  const vertices=[],faces=[],at=(j,i)=>vertices[j*segments+((i%segments)+segments)%segments];
  for(let j=0;j<=rings;j++)for(let i=0;i<segments;i++){const a=Math.PI*j/rings,b=2*Math.PI*i/segments;vertices.push(V(x+rx*Math.sin(a)*Math.cos(b),y+ry*Math.cos(a),z+rz*Math.sin(a)*Math.sin(b)));}
  for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){
    const f=j===0?[at(j,i),at(j+1,i),at(j+1,i+1)]:j===rings-1?[at(j,i),at(j+1,i),at(j,i+1)]:[at(j,i),at(j+1,i),at(j+1,i+1),at(j,i+1)];
    // Ensure outward normals irrespective of winding.
    const n=cross(sub(f[1],f[0]),sub(f[2],f[0]));if(dot(n,sub(f[0],V(x,y,z)))<0)f.reverse();faces.push(f);
  }return {id,material,castShadow:true,vertices,faces,ground:y-ry,suspended:true};
}
export function normal(face){return unit(cross(sub(face[1],face[0]),sub(face[2],face[0])));}
export function lightDirection(azimuth,elevation){const a=azimuth*Math.PI/180,e=elevation*Math.PI/180;return V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));}
export function groundProjection(p,light,ground=0){
  if(!finitePoint(p)||!finitePoint(light)||light.y<=.001||!Number.isFinite(ground)||p.y<ground-1e-8)throw new RangeError("invalid shadow projection");
  return sub(p,mul(light,(p.y-ground)/light.y));
}
export function hull(points){
  const p=[...points].sort((a,b)=>a.x-b.x||a.z-b.z);const turn=(a,b,c)=>(b.x-a.x)*(c.z-a.z)-(b.z-a.z)*(c.x-a.x);
  const half=arr=>{const h=[];for(const q of arr){while(h.length>=2&&turn(h.at(-2),h.at(-1),q)<=1e-10)h.pop();h.push(q);}return h;};
  const a=half(p),b=half([...p].reverse());return [...a.slice(0,-1),...b.slice(0,-1)];
}
export function shadowPolygon(vertices,light,ground=0){return hull(vertices.map(p=>groundProjection(p,light,ground)));}
export function groundEllipse(p,rx,rz,n=24){return Array.from({length:n},(_,i)=>V(p.x+rx*Math.cos(i*2*Math.PI/n),p.y,p.z+rz*Math.sin(i*2*Math.PI/n)));}
export function random(seed=1){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
export const centroid=pts=>mul(pts.reduce(add,V()),1/pts.length);

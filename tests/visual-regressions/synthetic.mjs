export const viewport={x:0,y:0,w:360,h:640};
export function cleanFrame(index=0){
 return {index,shot:"S01",safeBox:{x:10,y:50,w:300,h:480},expected:["hero","cup","caption","crate"],elements:[
 {id:"hero",role:"character",z:1,box:{x:80,y:120,w:110,h:270},protected:[{x:95,y:125,w:80,h:80}],anchors:{hand:{x:180,y:270}},identity:"blue"},
 {id:"cup",role:"prop",z:2,box:{x:175,y:260,w:30,h:40},anchors:{grip:{x:180,y:270}}},
 {id:"caption",role:"caption",z:4,box:{x:30,y:460,w:260,h:30},movableForQA:true},
 {id:"crate",role:"prop",z:3,box:{x:240,y:300,w:55,h:55},movableForQA:true}],
 contacts:[{a:"hero",anchorA:"hand",b:"cup",anchorB:"grip",maxGap:3}],
 depthRules:[{behind:"hero",front:"cup"}]};
}
export function manifest(frames){return {version:1,fps:30,frameCount:frames.length,viewport,frames};}
export function occluded(){const f=cleanFrame();f.elements[3].box={x:100,y:130,w:55,h:55};return f;}

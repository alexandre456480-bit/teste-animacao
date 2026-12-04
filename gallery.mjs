import {catalog,defaults} from './library/catalog.mjs';
import {render} from './library/render.mjs';
const labels={characters:'Personagem',clothes:'Roupa',accessories:'Acessório',emotions:'Emoção',motions:'Movimento',scenes:'Cenário',props:'Objeto',cameras:'Câmera',lighting:'Iluminação',effects:'Efeito'};
const stage=document.querySelector('#stage'), controls=document.querySelector('#controls');
let config={...defaults,clothes:'astronaut',accessories:'helmet',scenes:'spacecraft',motions:'float',props:'tank'}, playing=true, t=0, previous;
document.querySelector('#count').textContent=Object.values(catalog).flat().length+' opções combináveis • biblioteca v0.1';
const selectors={};for(const [key,items] of Object.entries(catalog)){const label=document.createElement('label');label.textContent=labels[key];const select=document.createElement('select');for(const item of items){const option=new Option(item.name,item.id);select.add(option);}select.value=config[key];select.onchange=()=>{config[key]=select.value;sync();};label.append(select);controls.append(label);selectors[key]=select;}
function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=()=>fn(b);controls.append(b);}
button('Pausar',b=>{playing=!playing;b.textContent=playing?'Pausar':'Reproduzir';});
button('Aleatório',()=>{for(const [k,v] of Object.entries(catalog))config[k]=v[Math.floor(Math.random()*v.length)].id;sync();});
button('Exportar preset JSON',()=>save(JSON.stringify(config,null,2),'preset.json','application/json'));
button('Exportar SVG atual',()=>save(render(config,t),'frame.svg','image/svg+xml'));
const json=document.createElement('pre');json.id='json';controls.append(json);
function save(data,name,type){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function sync(){for(const [k,v] of Object.entries(config))selectors[k].value=v;json.textContent=JSON.stringify(config,null,2);stage.innerHTML=render(config,t);}
sync();function loop(now){if(previous===undefined)previous=now;if(playing){t+=Math.min(.1,(now-previous)/1000);stage.innerHTML=render(config,t);}previous=now;requestAnimationFrame(loop);}requestAnimationFrame(loop);

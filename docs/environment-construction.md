# Construção de mundos — API histórica SVG v1
**LEGADO — não utilizar este compositor em novas produções.** Consulte [pipeline Three.js + Remotion v2](production-three-remotion.md). As geometrias dos layouts podem ser adaptadas em production/World.jsx. O restante deste documento é preservado para referência/regressão.

A camada [environment/](../library/environment/) é independente da V6; não modifica catálogo nem motor de personagens. SVG final é vetorial, com geometria 3D simplificada projetada em 2D. Sem dependências externas.

## Coordenadas e componentes
- x horizontal, y vertical (para cima), z profundidade; unidade lógica de mundo consistente (presets usam escala próxima de metros). Piso padrão y=0.
- spatial.mjs: V, operações vetoriais, camera({eye,target,width,height,fov,near}), project, projectPolygon, box, plane, ellipsoid, lightDirection, groundProjection e shadowPolygon.
- materials.mjs: MATERIALS, MOODS, shade, blend; cores, padrões e luz aproximada.
- presets.mjs: makeWorld("road"|"western"|"office"|"coast"). Retorna ground, decals, meshes, actors, lights, camera, fogNear/Far. São demonstrações originais, não recreações dos MP4.
- compositor.mjs: renderEnvironment(world,{mood,camera,time,azimuth,elevation,ambient,focusDepth,weather}) retorna {svg,actors,lighting,stats}. projectActor calcula caixa do billboard e ponto de pé.
- qa.mjs: inspectEnvironment(world,opções) checa metadados espaciais; não aprova vídeo.

## Exemplo mínimo
```js
import { makeWorld } from "./library/environment/presets.mjs";
import { V, box, camera } from "./library/environment/spatial.mjs";
import { renderEnvironment } from "./library/environment/compositor.mjs";
import { inspectEnvironment } from "./library/environment/qa.mjs";
const world = makeWorld("road");
world.meshes.push(box({id:"crate",x:-4,y:0,z:6,w:.7,h:.7,d:.7,material:"wood"}));
const cam = camera({eye:V(1,2.2,-6),target:V(-1,1,9),width:360,height:640});
const frame = renderEnvironment(world,{mood:"sunset",camera:cam,time:42/30});
const spatialQA = inspectEnvironment(world,{mood:"sunset"});
// Grave frame.svg no pipeline de render da produção; não é MP4.
```
Para outros temas, construa world com IDs estáveis, ground/decals, meshes convexos, atores, luzes e câmera. Decals devem ser quadriláteros planos; detalhes de terreno usam caixa XZ aproximada. Meshes têm vertices/faces com normais para fora, material, castShadow e suspended quando suporte/elevação intencional. suspended é declaração, não prova de suporte. Atores: id, position, height, width, grounded, castShadow, svg (fragmento SVG original confiável), viewBox, unlit (opcional para excluir a modulação cromática aproximada do ator, apenas se intencional). Sem svg, usa demonstração original. Calibrar viewBox de cada pose pelo desenho real, alinhar pés/âncoras e preservar escala. Não passar SVG de terceiros não sanitizado. Namespaciar IDs de defs quando houver vários atores. Em ângulo alto ou baixo forte, usar pose desenhada própria; billboard não gira o personagem em 3D.

Exportação de quadro sem navegador: `node scripts/render-environment.mjs road sunset preview.svg 90 30` (frame 90 a 30 fps; não sobrescreve arquivo existente). O script usa o ator demonstrativo; em produção, integrar o SVG original da pose.
 
O laboratório [environment-lab.html](../environment-lab.html) permite selecionar personagens reais da V6, medindo recorte do SVG no navegador. O recorte é aproximação, não rig; para produção usar poses/âncoras verificadas. Iniciar python -m http.server 8000 e abrir http://localhost:8000/environment-lab.html.

## Pipeline por frame
Defina câmera e posições em coordenadas de mundo; derive time=frame/fps. Faça inspeção espacial no mundo e execute compositor. Para auditoria existente, use a caixa projetada do ator como ponto de partida: retire depth/foot, converta para box {x,y,w,h}; derive as caixas reais dos demais objetos após transformações e registre anchors, regiões protegidas, z e expected conforme [contrato](visual-qa.md). O compositor não gera automaticamente todo scene-metadata.json; a ordem por face pode intercalar objetos. Não inventar z ou caixas ausentes. Validar pixels e oclusões visualmente.

## Limites conhecidos
Clipping apenas no plano próximo da câmera; SVG viewport corta extremidades. Faces convexas ordenadas por profundidade média (painter), sem z-buffer: cruzamentos podem gerar ordem incorreta. Sombras direcionais são projeções de silhuetas convexas sobre piso plano; não representam sombras em paredes, auto-oclusão, transparência, reflexos ou física. Fontes locais usam atenuação aproximada sem sombras locais. Foco por blur discreto de faces, não profundidade de campo física. Texturas são marcas projetadas, não PBR. Cenários de exemplo não equivalem à riqueza final desejada: detalhar e refinar por shot. Não alterar V6 para corrigir um plano local.

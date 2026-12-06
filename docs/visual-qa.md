# Visual QA — auditoria independente (v1)
A produção e a auditoria são duas etapas separadas, mesmo quando executadas pela mesma pessoa ou agente. O produtor entrega V1; o auditor recebe código, intenção e mídia real, procura falhas, corrige e revalida. Só chamar de final quando os gates forem comprovados. Nenhuma nota editorial elimina um bloqueador.

## Pipeline v2 obrigatório
A mídia de novas produções vem de [Three.js + Remotion](production-three-remotion.md), não do compositor SVG. Validar o backend WebGL, logs de render, frame count e dimensões, áudio, textura, shadow maps, z-fighting, oclusão, rigs e contatos. Calcular regiões a partir do scene graph, câmera e matrizes reais. Não alegar metadados completos se a instrumentação não existir. Primeiro stills/smoke, depois V1 e render integral. Corrigir fonte React/Three.js e re-renderizar via Remotion. Scripts Python/FFmpeg são inspeção; não substituem renderer oficial.

## Entrega do produtor
Manter pasta local/privada por produção, com IDs e versão da biblioteca (commit), instruções reproduzíveis de render, source/, storyboard.json, timeline.csv (frames e timecodes), scene-metadata.json, video-v1.mp4, áudio real se autorizado e legendas. Para múltiplas partes, registrar estado inicial/final e offset global. Não colocar MP4, áudio privado ou frames de terceiros no Git público. Não exigir áudio se pedido for vídeo sem som; registrar requisito. V1 é preliminar, não aprovada.

## Contrato de metadados v1
O compositor registra dados da cena **após todas as transformações, inclusive câmera** em coordenadas lógicas do viewport, mesma escala para todos. Não gerar caixas fictícias a partir do roteiro. Para SVG, obter caixas transformadas (incluindo stroke quando relevante) ou calcular pela geometria do compositor. AABB é aproximação: máscaras, transparência, formas irregulares e oclusão parcial requerem análise dos pixels. IDs estáveis por objeto/instância, z representa ordem de desenho crescente (frente maior); IDs de partes/props não são IDs de catálogo. Cada frame deve listar seus elementos e os IDs que deveriam estar visíveis, definidos independentemente do resultado do render. Use caixas menores para olhos, rosto e focos importantes. Marque elementos com opacidade/visibilidade real; não declarar tudo visível por conveniência.

```json
{
  "version": 1,
  "fps": 30,
  "frameCount": 1,
  "viewport": {"x":0,"y":0,"w":360,"h":640},
  "frames": [{
    "index":0,"shot":"S01",
    "safeBox":{"x":12,"y":64,"w":294,"h":448},
    "expected":["hero","cup"],
    "elements":[
      {"id":"hero","role":"character","z":2,"box":{"x":90,"y":180,"w":100,"h":240},"protected":[{"x":110,"y":180,"w":60,"h":70}],"anchors":{"hand":{"x":180,"y":315}},"identity":"hero-blue"},
      {"id":"cup","role":"prop","z":3,"box":{"x":175,"y":305,"w":30,"h":45},"anchors":{"grip":{"x":180,"y":315}}}
    ],
    "contacts":[{"a":"hero","anchorA":"hand","b":"cup","anchorB":"grip","maxGap":3}],
    "depthRules":[{"behind":"hero","front":"cup"}],
    "allowedOverlaps":[{"a":"hero","b":"cup","reason":"copo segurado; oclusão intencional"}]
  }]
}
```
Frame count inteiro, índices [0,N); shot muda apenas em corte real. Papéis: background, character, prop, effect, caption, text, foreground. Opcionais por elemento: visible, opacity (0..1), protected (caixas), anchors (pontos), identity (identidade persistente), clipReason, safeReason, jumpReason, identityReason (justificativa específica), movableForQA (true apenas para elemento livre autorizado). Opcionais por frame: safeBox (obrigatória na prática quando houver texto; ausência limita teste), contacts, depthRules, allowedOverlaps, blankReason. Exceções exigem motivo de direção e duração mínima; revisar manualmente. Não esconder problemas acrescentando exceções. Não usar expected para objetos intencionalmente fora de cena; entradas/saídas e cortes devem estar planejados. AABB e âncoras não comprovam anatomia ou render.

## Rodar
```sh
node scripts/visual-qa.mjs scene-metadata.json qa-report-v1.json
python scripts/visual-pixel-scan.py video-v1.mp4 pixel-report-v1.json --expected-frames 1800
node --test tests/visual-qa.test.mjs
```
Node 18+, Python 3 e FFmpeg recente para pixels. Ajustar 1800 à entrega. Relatórios não sobrescrevem evidência anterior. CLI metadata: saída 0 sem P0/P1 detectado, 1 com P0/P1, 2 erro de execução; P2 ainda requer análise. CLI pixels: decodifica todos os quadros a 64×112 e sinaliza uniformidade por canal; não é análise semântica. Usar ffprobe/medidores para resolução, fps, duração, áudio e sincronização. Nenhum script aprova o vídeo final.

## Auditoria híbrida
1. Confirmar briefing, versão de fonte, render, áudio e contrato. Bloquear se não houver material necessário; não simular inspeção.
2. Inspecionar todos os frames de metadados; decodificar vídeo real e comparar contagem. Verificar alertas do render (SVG inválido, NaN, recursos faltantes), logs e propriedades técnicas.
3. Assistir ao vídeo com e sem som. Revisar visualmente pelo menos primeiro/último frame, início/fim de cada plano, picos de movimento, contatos, transições, mudanças de escala e alertas ± alguns frames. Amostrar cenas intermediárias e ampliar até compreender defeitos; distinguir cobertura computacional de cobertura semântica efetiva. Usar contact sheets ou frames reais, não thumbnails geradas.
4. Catalogar ocorrências em intervalos contíguos, conforme [catálogo de erros](visual-error-catalog.md). Confirmar se alerta AABB corresponde a defeito real; registrar falso positivo e intenção.
5. Aplicar [protocolo de correção](correction-protocol.md), preservar V1, renderizar V2+ e repetir inspeção completa. Passar [gates editoriais](quality-control.md).
6. Entregar mídia final, código, relatórios antes/depois, cobertura e limitações. Se P0/P1 persistir ou revisão visual real faltar, status bloqueado/preliminar, nunca aprovado.

Thresholds são heurísticas v1: oclusão >12% de zona, clipping >3% da caixa, salto de posição >12% da diagonal por frame, escala >1,4×, distância de âncora padrão 1,2% da diagonal. Ajustar com evidência; não garantem detectar todos os defeitos. Não comparar movimento entre cortes distintos; revisar continuidade de cortes e partes manualmente. Module [audit.mjs](../library/visual-qa/audit.mjs) retorna finalApproved:false sempre.

## QA de ambientes híbridos
Para layouts espaciais de referência, execute `inspectEnvironment(world, opções)` em [qa.mjs](../library/environment/qa.mjs) antes de renderizar estados relevantes (ou por frame quando alterados). Sinaliza IDs/geometria/materiais inválidos, objetos sem suporte declarado, atores grounded fora do piso, fontes inválidas e falhas de projeção de sombra. Preserve o relatório espacial junto do Visual QA, sem confundir clear com aprovação. A inspeção não prova suporte real, direção artística, perspectiva de desenho, sombras corretas em paredes ou oclusão de pixels. Revise frames renderizados para contatos, cruzamentos de faces (painter), sombras, escala, luz, texturas e continuidade. Corrija fonte e re-renderize. Ver [construção](environment-construction.md) e [iluminação](lighting-and-shadows.md).

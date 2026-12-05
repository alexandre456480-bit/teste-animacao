# Direção de câmera — linguagem cinematográfica
Escolher enquadramento pelo que deve ser entendido ou sentido, não por variedade aleatória.

| Plano | Finalidade |
|---|---|
| Geral/aberto | geografia, escala, orientar antes da ação |
| Médio | interação, gestos, relação personagem/objeto |
| Close | reação, detalhe, mudança de estado |
| Detalhe | objeto decisivo ou mecanismo invisível |
| POV | experiência subjetiva, direção do olhar |
| Aéreo | trajetórias, organização espacial |
| Contra-plongée | dimensão, ameaça ou poder |

Preservar eixo de ação, direção do olhar e escala; ao cruzar eixo, reorientar com plano geral. Câmera aproxima para revelar, recua para contextualizar, acompanha deslocamento e permanece fixa quando a ação já é suficiente. Evitar zoom em todos os beats, tremor excessivo e enquadramento que corte o objeto relevante.

## API
[direction.mjs](../library/cinematic/direction.mjs): camera({from,to,start,end,progress,curve}) retorna foco x/y e zoom; project(point,cam,{width,height,depth}) retorna x/y/scale. Dimensões padrão 360×640. Depth 0 mantém plano fixo, 0.3–0.6 fundo, 1 plano de ação, >1 primeiro plano. Projetar grupos de uma composição em coordenadas globais; ajustar overscan para não revelar bordas. Presets wide, medium, close, detail, pov, overhead, lowAngle são escalas de enquadramento; POV, aéreo e contra-plongée exigem desenho/perspectiva próprios, não são rotações 3D automáticas.

Exemplo: camera({from:"wide",to:"close",start:{x:180,y:320},end:{x:145,y:260},progress:.5}); projetar cada camada separadamente, sem reescalar texto de legenda. Trave câmera na ação e confira área segura no preview.

# Pipeline de expansão
1. Obter um MP4 autorizado; manter vídeo e frames fora do Git público.
2. Executar `python scripts/extract_frames.py video.mp4 .local/frames`.
3. Usar o manifesto para identificar cortes e revisar todos os frames; agrupar ocorrências repetidas do mesmo objeto. Registrar intervalos e evidências, sem confundir suposição com observação.
4. Preencher um JSON por vídeo usando o formato: {id,url,status,framesInspected,observations:[{id,category,description,firstFrame,lastFrame,timestampStart,timestampEnd,confidence,occlusion,designNotes}]}. Usar intervalos múltiplos se necessário. Não inferir detalhes ocultos como se fossem fatos.
5. Projetar assets originais e independentes: silhueta, proporções, paleta, pontos de pivô, escala, estados, propriedades, compatibilidade, variantes. Adicionar ID ao catálogo e código ao módulo correspondente.
6. Validar na galeria e em testes; só marcar como implementado quando existir renderização. Referenciar observações por ID se houver.

## Convenções v2 — novos assets
A referência V6 é preservada. Para produção, geometria GLTF/GLB ou procedural Three.js, UVs e materiais definidos, metros lógicos, eixo Y para cima, pivôs e âncoras. Personagens 2D em planos/rigs ou texturas alfa originais, conforme [rig](character-rig.md). Animação indexada pelo frame Remotion, não relógio. Validar no pipeline oficial [Three.js + Remotion](production-three-remotion.md). As convenções abaixo pertencem ao arquivo SVG histórico.

## Convenções históricas SVG
SVG 360×640, coordenadas em pixels, origem superior esquerda; pivôs locais nas juntas; tempo em segundos. Configuração JSON contém apenas IDs estáveis. As cenas atuais são ilustrações com profundidade simulada, não malhas 3D. Para migrar para 3D real, criar adaptadores com GLTF/GLB, rig comum, unidades em metros, e animações com nomes equivalentes. Os controles atuais não implementam IK, colisão, tecido ou interação física entre objetos.

## Próximos pacotes
Partes do corpo intercambiáveis, mãos e gestos, visemas, cabelo e barba, calçados, acessórios específicos, veículos, arquitetura modular, mobília, partículas, iluminação, áudio/SFX com licença, legendas, timelines de cenas, importação de presets e exportação de vídeo. Estes itens são backlog, não assets prontos.

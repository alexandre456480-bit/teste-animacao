# Transições — continuidade por significado
A transição é uma ligação narrativa. Escolher a menos intrusiva que esclareça a próxima informação.

| Tipo | Quando usar |
|---|---|
| Cut | mudança clara de ação ou perspectiva |
| Dissolve | passagem de tempo/estado; não usar para disfarçar erro de continuidade |
| Slide/pan | acompanhar trajetória ou troca de espaço |
| Wipe/oclusão | passar atrás de porta, objeto ou camada |
| Match cut | conectar silhueta, posição, direção ou movimento |
| Mergulho/zoom | revelar interior, mudar escala com objeto-âncora |

Match cut: escolher âncora e alinhar posição, escala, eixo, luminosidade e direção do movimento nos quadros de fronteira. Desenhar os dois estados; não interpolar SVG incompatíveis automaticamente. Transição por objeto exige máscara/oclusão e geometria coerente. Planejar entrada/saída em cada beat; preservar tempo global.

## API
transition(name,t) em [direction.mjs](../library/cinematic/direction.mjs) fornece cut, dissolve, slide, wipe. outOpacity/inOpacity, outX/inX (fração da largura do quadro), reveal (fração da máscara). Compor camadas de saída/entrada nesta ordem, clipar ao viewport. No dissolve para fundos opacos, manter a saída opaca e usar inOpacity sobre ela para não escurecer; os dois pesos podem servir para mistura explícita em compositor. Wipe exige máscara da entrada. Match cut e mergulho são receitas de composição usando poses, camera e keyframes, não presets de morph automático.

Faixa de partida: corte imediato, oclusão/slide ~4–12 frames, dissolução ~8–18 frames a 30 fps; ajustar à fala e legibilidade. Evitar flashes intensos e repetidos, efeitos que cobrem legendas e transições redundantes.

# Iluminação e sombras

**Pipeline v2:** novas produções usam luzes, materiais e shadow maps Three.js, conforme [pipeline oficial](production-three-remotion.md). A seção de implementação SVG abaixo descreve apenas o legado. Calibrar shadow-camera, bias, normalBias, resolução, castShadow/receiveShadow por plano; testar silhuetas cutout e contato nos pixels reais.
## Modelo artístico
Identificar uma fonte principal, sua direção, elevação, temperatura e intensidade; fill ambiente preserva leitura; rim/backlight pode destacar silhueta quando motivado. Janelas, luminárias, faróis e fogo têm emissão aparente e queda de luz coerente. Luz não é apenas overlay colorido.

## Modelo implementado
MOODS day/sunset/night/storm fornecem céu/horizonte, névoa, luz ambiente, chave, tint, azimute/elevação e clima. shade calcula contribuição difusa direcional max(0,n·l), ambiente, fontes locais com queda aproximada por distância e mistura atmosférica por profundidade. Fontes locais: {id,position,color:"#RRGGBB",intensity,range}; emissive opcional no mesh (cor hexadecimal controlada). Não há luz global, BRDF, oclusão de fontes, reflexão especular física ou rim automático.

A sombra direcional usa projeção dos vértices do volume no plano y=groundY na direção oposta à luz, seguida de envoltória convexa e projeção de câmera. Altura maior e sol baixo alongam a sombra. Para atores, aproximação pela silhueta do billboard. Sombras de contato: footprint no solo e elipse curta nos pés; separar de sombra projetada. A opacidade varia com a chave. Em ambientes com múltiplos planos receptores, desenhar sombras de parede/móveis ou usar renderer apropriado. Não fingir física onde não existe.

## Revisão
- Fontes coerentes no mesmo shot, direção das sombras consistente, origem e contato visíveis.
- Sol baixo deve alongar sombra; luz difusa reduz contraste. Verificar luz noturna localizada sem escurecer leitura da ação.
- Sombras não cruzam paredes, água ou superfícies incompatíveis de forma indevida; se piso plano aproximado falhar, corrigir composição ou usar renderer externo.
- Âncoras de pés, cadeira, mesas e objetos; evitar floating, shadow detached e luz que muda sem evento. Validar a imagem real; qa.mjs detecta apenas parte desses erros por metadados.

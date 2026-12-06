# Materiais procedurais — riqueza sem ruído

**Pipeline v2:** usar MeshStandardMaterial, UVs espaciais, texturas sRGB de cor, dados lineares, roughness/metalness calibrados e texturas locais determinísticas. Os 17 presets abaixo são dados de referência reaproveitáveis; seu compositor SVG é legado. Evitar afirmar PBR avançado, reflexos ou mapas de normal sem implementação.
A linguagem permanece vetorial estilizada; construir superfícies com cor base, forma, textura discreta e direção da luz. Cada material deve ser legível na escala do plano.

| Material | Tratamento |
|---|---|
| wood / bark / roof | veios e juntas coerentes com superfície |
| brick / tile | padrões modulares em perspectiva |
| asphalt / sand / concrete | granularidade discreta, variação localizada |
| grass / leaf | marcas de terreno e volume orgânico por facetas |
| metal / glass | bandas de brilho estilizadas, sem reflexão física |
| water | linhas de superfície e contraste atmosférico |
| plaster / paint / dark / mark | bases de cor para volumes, detalhes e sinalização |

MATERIALS contém 17 presets com base, pattern e roughness descritiva. Roughness é metadado artístico, não parâmetro de shader PBR nesta versão. Marcas procedurais do compositor são projetadas sobre faces quadriláteras; triângulos usam cor/iluminação. Detalhes de solo usam seed fixo e coordenadas de mundo para evitar flicker entre frames. Reduza detalhe distante, mantenha bordas e contraste no foco, evite textura na legenda/rosto. Crie variantes originais, registre uso e não recolora personagens sem intenção.

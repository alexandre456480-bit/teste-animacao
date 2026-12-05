# Cores e emoções — roteiro cromático
As cores reforçam clima e contraste, mas não têm significados psicológicos universais. Escolher conforme contexto, cultura, iluminação e história.

| Paleta (ID) | Uso editorial |
|---|---|
| curiosity | ciência, exploração, descoberta |
| danger | risco, calor, tensão |
| mystery | desconhecido, suspense |
| comfort | cotidiano, acolhimento, familiaridade |
| isolation | abandono, distância, introspecção |
| wonder | natureza, grandeza, encantamento |

Em [direction.mjs](../library/cinematic/direction.mjs), PALETTES contém 6 grupos de 4 cores em ordem base escura, secundária, destaque, clara. paletteBetween(a,b,t) interpola as cores em sRGB com easing para mudanças graduais. Exemplo: comfort → mystery ao perder luz. Não recolorir automaticamente pele, roupa ou objetos de identidade: aplicar ao ambiente, luz e acentos. Não depender apenas de cor para distinguir estados; adicionar forma e contraste de luminância.

Para cada vídeo, escolher paleta de abertura, mudança principal, clímax e desfecho. Controlar contraste do texto, testar no celular e em escala de cinza. Evitar saturação constante ou mudanças cromáticas a cada corte sem justificativa. Pode criar paletas originais complementares ao tema; as 6 são presets, não limites.

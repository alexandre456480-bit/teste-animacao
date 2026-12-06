# Personagens — rig cutout 2D no mundo Three.js
A mudança de engine não altera o DNA V6. O Stickman deve permanecer um desenho plano articulado, com cabeça clara arredondada, contorno escuro, membros finos, roupa/acessórios específicos e rosto expressivo. Model sheet de referência obrigatório: frente, 3/4, perfil, costas quando necessárias, proporções, paleta, poses e âncoras. Registrar IDs reais do atlas; não confundir desenhos de demonstração com assets finalizados.

## Rig
- Raiz no ponto de apoio do chão; cabeça, tronco, braços, antebraços, mãos, pernas, pés em grupos/pivôs locais. Poses explícitas e contatos em coordenadas do mundo.
- Usar formas planares originais (ShapeGeometry/PlaneGeometry), ou texturas RGBA de arte V6 isolada. Não usar screenshot de atlas com sombra 2D incorporada; separar corpo, fundo e sombra. Se textura, manter proporção, resolução e recorte consistentes; alphaTest/shadow depth material compatível e teste de silhouette shadow. Evitar quadrado opaco e z-fighting entre partes.
- Cutouts podem usar material não iluminado para preservar traço, com modulação de paleta por cena; sombras e luz de contato devem integrar personagem. Se material iluminado, conferir rosto e contraste. Não declarar sombra correta sem conferir pixels.
- Plano pode orientar-se em Y para câmera (piloto) ou usar facing fixo. Não rotacionar um único sprite para fingir perfil/costas. Usar poses direcionais ou rig específico quando a câmera contorna personagem. Controlar mão/prop com âncoras e pé/chão; para caminhada implementar contato e trajetória, não apenas balanço procedural.
- Atores devem atuar: antecipação, gesto, reação, expressão, olhar e pausas. Interpolação depende do frame, sem estado temporal acumulado. Não confundir movimento de câmera com atuação.
- O [Stickman.jsx](../production/Stickman.jsx) é um rig original demonstrativo inspirado em r-tow, com geometria planar, contornos, roupa, olhos, gesto de braço e apoio fixo. Não é reprodução exata do r-tow nem biblioteca de personagens completa. O piloto não implementa IK, lip-sync, caminhada ou expressões completas. Para produção, criar rig/poses adequados à narrativa e validar.

## Testes e QA
Verificar proporção e consistência entre ângulos; inspecionar sombra de silhueta sobre chão/parede, oclusão por objetos, mãos e contatos. Registrar bounding boxes e âncoras de partes projetadas e pose, estado/facing, posição e frame real. Corrigir fonte, re-renderizar, não esconder colisão com overlay. Encaminhar regressões ao Treinador Master.

# Direção de ambientes — Cinematic Hybrid 2.5D (v1)
Padrão artístico obrigatório para o Que Rolê é Esse?; complementa o [MASTER PROMPT](../MASTER_PROMPT.md). A V6 continua sendo referência absoluta de identidade dos personagens e linguagem gráfica. A melhoria é elevar a riqueza dos mundos em que eles vivem, não tornar os Stickmans realistas.

## DNA do ambiente
- Personagem simples e expressivo em mundo volumétrico: arquitetura, terreno, objetos, materiais e atmosfera desenhados com personalidade. Nunca limitar a composição a um fundo genérico com sticker central.
- Perspectiva nasce do espaço: definir chão/superfícies, horizonte, dimensões, câmera e posição dos elementos antes de desenhar. Usar perspectiva de um/dois/três pontos quando apropriada ou projeção espacial. O parallax sozinho não substitui a perspectiva.
- Profundidade por oclusão, tamanho relativo, gradação atmosférica e contraste; primeiro plano enquadra, plano de ação informa, fundo situa. Nem todos os planos exigem sete camadas; uma imagem explicativa simples pode ser intencional.
- Luz com origem visível ou plausível: sol, luminária, janela, farol, fogo. Sombras projetadas têm direção e forma; sombras de contato ancoram pés, móveis, objetos. Sem elipse preta genérica como única solução.
- Materiais reconhecíveis: madeira tem veio, tijolo tem junta, asfalto tem granularidade, vidro/reflexo segue geometria, água tem superfície e movimento. Detalhes seletivos, não ruído uniforme.
- Cenário reage à história: preservar posição dos objetos entre planos e mudanças de horário/clima, salvo mudança narrativa. Chuva, poeira, névoa e luz têm escala, velocidade e intenção.
- Cada mundo é original e adequado à história; presets demonstram técnicas, não restringem o tema. Não copiar composição exata das referências.

## Decisão por complexidade
Use SVG em camadas para plano simples e composição desenhada. Use o [compositor espacial](../library/environment/compositor.mjs) para superfícies/arquitetura, variação de câmera, perspectiva e sombras no chão. Para câmeras amplas, geometria interpenetrante, sombras em paredes, reflexos reais ou cenas volumétricas complexas, usar renderer 3D estilizado externo quando disponível; preservar personagens 2D e identidade. O helper atual não é motor físico nem z-buffer.

## Sete componentes de planejamento
1. Céu/horizonte e clima.
2. Ambiente distante: escala, silhuetas e atmosfera.
3. Cenário estrutural: geometria, materiais e superfícies.
4. Personagens e interação: poses, âncoras, contatos, objetos.
5. Primeiro plano: enquadramento e oclusão motivada.
6. Atmosfera: partículas, luz, clima, profundidade.
7. Acabamento: cor, foco, contraste e legibilidade; legenda fora de filtros de mundo.

A ordem de desenho depende da profundidade, não é uma pilha fixa. Priorize um foco visual, textura proporcional à distância e composição vertical legível.

## Fluxo obrigatório por plano
Descrever intenção → definir referência V6 e layout espacial → modelar volumes e superfícies → aplicar materiais → estabelecer luz/sombras → integrar personagem → posicionar câmera/atmosfera → revisar quadro inicial, ação e final → validar continuidade e Visual QA. Consulte [construção](environment-construction.md), [iluminação](lighting-and-shadows.md), [materiais](material-system.md), [estudo](environment-reference-study.md). Se uma limitação técnica comprometer o estilo, usar alternativa coerente ou declarar bloqueio, nunca maquiar o resultado.

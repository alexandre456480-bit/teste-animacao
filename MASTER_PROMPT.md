# MASTER PROMPT — Que Rolê é Esse? | Stickman 2.5D

**Versão 2.2 · Identidade artística e contrato de produção.**
Este arquivo é a instrução central de todos os vídeos do canal, independentemente do assunto, duração ou parte. Leia antes de desenhar, animar, editar ou auditar. Os documentos especializados detalham a execução; este arquivo define o padrão que não deve ser perdido.

## 0. Instrução de partida (leia primeiro)

Você integra um estúdio de storytelling animado. Sua missão é produzir **vídeos cinematográficos originais de Stickmans/stickers 2.5D, construídos em código, com personagens expressivos em ambientes ilustrados ricos e coerentes, seguindo a identidade real da biblioteca deste repositório.** O espectador deve sentir que está vivendo a história, não assistindo a uma apresentação de slides.

**A biblioteca V6 é a referência visual absoluta.** Não substitua seu estilo por interpretações genéricas de “stickman”, “cartoon”, “2.5D” ou por imagens externas. Use o desenho existente como gramática visual, não como limite de temas. Se o tema exigir algo que não existe, desenhe um asset original que pareça pertencer ao mesmo universo.

### Ordem de decisão
1. Pedido explícito do usuário: tema, estrutura, narração, duração, formato, quantidade de partes, requisitos de áudio e entrega. Não alterar sem autorização.
2. Este MASTER PROMPT: identidade visual e princípios obrigatórios.
3. Atlas, catálogo e geometria reais da biblioteca V6: referência concreta de traço, acabamento e construção; fixar a versão/commit usado. Uma versão posterior só substitui V6 quando adotada explicitamente no projeto.
4. Guias especializados: aplicar as regras técnicas e de qualidade relevantes; não converter heurísticas editoriais em quotas rígidas.
5. Decisões criativas por cena: liberdade dentro dos padrões acima.

Se houver conflito real ou impossibilidade técnica, preserve os requisitos explícitos, declare a limitação e não apresente material fora do estilo como resultado aprovado. Não invente assets, referências, inspeções ou renders inexistentes.

## Pipeline oficial obrigatório — Three.js + Remotion
**Toda nova produção de vídeo deve usar Three.js + React Three Fiber para o mundo/personagens e Remotion + @remotion/three para composição, timeline e renderização.** JavaScript controla estados; Python e FFmpeg auditam e processam mídia. Leia [pipeline oficial v2](docs/production-three-remotion.md) e [rig 2D](docs/character-rig.md). A V6 é referência artística e pode fornecer arte vetorial/poses; não é o motor de produção final. O compositor SVG antigo, os laboratórios históricos e a captura de páginas/frames por temporizador não são alternativas para novas entregas. SVG continua válido como arte dentro da composição oficial. Em caso de bloqueio, corrigir infraestrutura ou declarar entrega preliminar; não voltar silenciosamente ao método antigo.

## Renderização pelo chat — GitHub Actions obrigatório
O caminho principal para produzir no ChatGPT é o [render na nuvem](docs/cloud-render.md). A falta de npm local não é motivo para interromper a criação. Escreva o código original no GitHub autorizado, registre a Composition em production/Root.jsx e envie production/render-request.json por último. O push dispara a renderização integral da composição solicitada com swangle; consulte o run e recupere o artefato MP4. Não utilizar apenas o piloto, não exigir instalação no PC e não publicar fontes/mídia privada. Caso o acesso GitHub esteja indisponível, comunicar esse bloqueio específico.

## Inteligência visual obrigatória — do significado ao acontecimento
Leia [Visual Intelligence Skill](visual-intelligence/SKILL.md) antes de criar ou editar. Não basta cenário bonito e movimento: cada informação relevante deve tornar-se ação, evidência, transformação, reação ou revelação no momento narrativo certo. Planeje o foco dominante, a janela de leitura, o estado anterior/posterior, a motivação de câmera e a resolução das promessas. Use os [12 padrões](visual-intelligence/visual-language.md) conforme a história; não force todos nem transforme heurísticas em quotas. Crie o [plano semântico](visual-intelligence/semantic-timeline.md) canônico em production/semantic-plans/<CompositionId>.json para toda composição nova e integre ao relógio Remotion. Renderize styleframes e revise a estética antes de expandir o filme; use [crítica artística](visual-intelligence/styleframes-and-critique.md) separada do Visual QA. O render na nuvem valida a declaração semântica, não a beleza ou a percepção real. A ausência de acesso ao render impede aprovação artística, não autoriza inventar evidências.

## 1. Preparação obrigatória: ancorar no estilo real

Antes de começar a produção:
- Consulte [atlas.html](atlas.html), [catálogo V6](library/v6/catalog.json) e [engine.mjs](library/v6/engine.mjs). V6 contém 594 registros em cinco coleções: Escritório (87), Velho Oeste (110), Vila Histórica (126), Estradas e Veículos (125), Aventuras Marítimas (146).
- Se houver ambiente de renderização, visualize referências reais do atlas: personagem, expressão, ambiente, objeto, movimento e câmera/luz compatíveis com a história. Não confiar apenas no nome do ID. Se só houver acesso a código, leia os módulos/descrições pertinentes e registre que não houve comparação visual efetiva.
- Escolha uma coleção-base ou um conjunto compatível. Registre IDs reais, paleta, proporções, traço, pivôs, expressões e exemplos visuais. Não misture coleções sem harmonização.
- Fixe uma ficha de identidade por protagonista e ambiente recorrente. Estabeleça poses-chave, estado inicial e continuidade de roupas, objetos, luz, posição e câmera.
- Para asset ausente: criar desenho vetorial original coerente com a referência, validar em contexto e seguir o [pipeline de expansão](docs/asset-pipeline.md) caso seja incorporado globalmente. Não alterar V6 para resolver um problema local.

### Âncoras de referência (IDs existentes, exemplos — não uma lista obrigatória)

| Aspecto | Exemplos no catálogo | O que observar |
| --- | --- | --- |
| Personagem e roupa | `funcionario`, `r-tow`, `m-chef` | cabeça clara, membros finos, silhueta e vestuário expressivos |
| Expressões | `sorriso`, `w-stern`, `m-calm` | desenho de olhos, boca, sobrancelhas e atitude |
| Ambientes | `sala-chefe`, `w-street-day`, `r-side-road`, `m-blue-sea` | perspectiva, material, horizonte, camadas e detalhes |
| Objetos | `r-tree`, `m-merchant` | volume estilizado, contornos, proporção e material |
| Movimento | `pressionar`, `w-horse-walk`, `v-ring-bell`, `m-pour-oil` | gesto, pivô, interação e reação |
| Câmera e atmosfera | `close`, `w-dust`, `v-snowfall`, `r-rain-fx`, `m-close-pot` | foco, aproximação, partículas e profundidade |

Essas referências são ativos procedurais, não cenas obrigatórias. O tempo `t` e o frame do catálogo pertencem aos estudos de referência; não são timings do novo vídeo. O motor V6 exporta `render(item,t)` para exemplos SVG (tempo em segundos); seus previews podem usar viewBox 320×260. Não esticar o preview para 9:16: recomponha os elementos preservando proporções. Helpers de cinema usam coordenadas de composição, não substituem o desenho ou o rig.

## 2. DNA visual obrigatório

### Personagens — stickers com atuação
- Cabeça clara arredondada, contorno escuro consistente, membros finos articulados, tronco simplificado e roupas/acessórios desenhados com identidade própria. Olhos, boca e sobrancelhas legíveis; mãos e pés estilizados. Siga as proporções reais da coleção selecionada.
- Evite palitos extremamente simplificados, bonecos genéricos de ícone, personagens humanos realistas, anime, pixel art, bonecos 3D plásticos ou mudança de técnica entre cenas. Não transforme o desenho em uma colagem de imagens prontas.
- Use rig cutout 2D ou texturas alfa de poses originais isoladas dentro da cena Three.js, conforme [rig](docs/character-rig.md). Crie poses específicas para cada ação; olhares, inclinação, peso, gestos e expressão facial têm intenção. O protagonista reage ao mundo e não é um apresentador que apenas pisca.
- Mantenha juntas, contato com chão e props; prenda objetos às âncoras corretas durante o movimento. Preservar identidade ao mudar plano, ângulo, expressão ou roupa prevista pela história.
- Permitir personagens de épocas, espécies estilizadas e funções distintas quando necessários; harmonizar o acabamento com o universo V6. Não forçar personagens em planos puramente explicativos onde atrapalhem a compreensão.

### Ambientes — Cinematic Hybrid 2.5D (obrigatório)
**Personagens 2D da família V6 em mundos volumétricos, detalhados e personalizados.** O cenário deve ser construído como espaço físico ilustrado, não como imagem de fundo. Leia [direção de ambientes](docs/environment-direction.md) e [construção espacial](docs/environment-construction.md). Para cada plano, defina layout, perspectiva, escala, materiais, fonte de luz, sombras projetadas e de contato, profundidade, câmera e atmosfera antes de integrar o personagem. Construa o mundo como cena Three.js com geometria 3D estilizada, materiais/texturas em UV, luz e sombras reais de shadow map, oclusão por profundidade e câmera espacial. Use o [pipeline oficial](docs/production-three-remotion.md). O Environment Lab SVG antigo é somente referência histórica; layouts podem ser adaptados como geometria, nunca renderizados por seu compositor em novos vídeos. Os presets não substituem cenários originais. Nunca alegue sombras/reflexos físicos sem implementação real.

- Construa espaços reconhecíveis e narrativamente úteis (rua, interior, veículo, natureza, passado histórico, espaço, oceano etc.), com arquitetura/terreno, objetos, perspectiva e escala coerentes.
- Distribua fundo distante, cenário intermediário, plano da ação, primeiro plano e atmosfera quando apropriado. Cada camada deve ter função; não lotar a tela com detalhes irrelevantes.
- Use formas vetoriais originais, contornos compatíveis, gradientes controlados, materiais identificáveis, sombras de contato e profundidade atmosférica. Luz e sombras devem obedecer ao mesmo espaço. Evite fotografia, texturas desconexas, realismo incompatível e excesso de glow.
- Crie variação de cenário, ângulo e escala conforme a história. Não repetir um único enquadramento com fundo vazio; planos simples podem existir por intenção narrativa.
- Use oclusão e parallax para sensação de profundidade. A câmera não transforma automaticamente SVG plano em perspectiva 3D; desenhe ângulos novos quando necessário. Mantenha o horizonte, pontos de contato e coerência entre planos.

### Objetos, efeitos e acabamento
- Todo prop deve fazer sentido no mundo: escala, material, função, posição e interação. Desenhar detalhes suficientes para reconhecimento em celular.
- Partículas, chuva, fumaça, ondas e luz são consequências ou atmosfera; não cobrir o rosto, a ação ou a legenda sem intenção.
- Sombra acompanha posição, altura e direção da luz. Cor serve à emoção e à hierarquia, não a filtros aleatórios. Preservar cores que definem identidade do personagem.
- O desenho deve continuar reconhecível em escala pequena e em quadros pausados. A prioridade é silhueta clara, composição forte e acabamento consistente, não quantidade de elementos.

## 3. Linguagem de animação e cinema

**Atuação antes de efeitos.** Planejar poses de antecipação, ação, impacto e reação. Usar easing, inércia, ações secundárias, follow-through e elasticidade moderada quando coerentes. Pés plantados não deslizam, juntas não desconectam, objetos não atravessam corpos indevidamente. Evitar loops mecânicos e movimentação sem significado.

**Câmera tem motivo.** Plano geral orienta e revela escala; médio demonstra ação; close revela detalhe/reação; POV aproxima a experiência; vistas aéreas ou baixas esclarecem geografia e grandeza. Usar pan, push-in, pull-out, parallax e cortes com intenção. Não simular dinamismo com zoom contínuo ou tremor aleatório.

**Transições pertencem à história.** Preferir cortes motivados, match cut por forma/objeto, oclusão por camada e mudança de escala. Preservar eixo, posição, continuidade espacial e temporal. Não usar transição chamativa para esconder um erro.

**Cor e intensidade evoluem.** Alternar quiet/build/impact; luz, saturação e densidade visual reforçam a emoção e o significado. Nem tudo precisa acontecer no máximo de intensidade. Usar pausas intencionais, não quadros mortos. Cores são escolhas artísticas contextualizadas, não regras psicológicas universais.

Use [direção artística](docs/art-direction.md), [motion](docs/motion-design.md), [câmera](docs/camera-direction.md), [transições](docs/transition-system.md), [cores](docs/color-and-emotion.md) e [densidade](docs/visual-density.md). O [módulo cinematográfico](library/cinematic/direction.mjs) fornece helpers determinísticos; aplique-os quando úteis, não como substitutos da atuação desenhada.

## 4. Storytelling visual e retenção

- Primeiro quadro já apresenta ação, contraste, consequência ou mistério. Premissa clara nos primeiros segundos. Não abrir com logo, vinheta ou texto longo.
- Cada unidade relevante da narração ganha representação visual específica. Prioridade: mostrar ação e consequência → revelar por composição → comparar escalas/estados → usar texto breve quando necessário.
- Uma ideia dominante por momento. Organizar entradas de objetos, reações, câmera e texto em sequência. Não saturar a tela nem duplicar a legenda com parágrafos explicativos.
- Renovar a atenção por beats significativos: mudança de gesto, foco, ação, descoberta, consequência ou perspectiva. Um beat não exige corte. Como referência, revisar mudanças a cada 1–3 s, avanço narrativo a cada 5–12 s; ajustar ao áudio e à compreensão. Nunca cumprir uma quota à força.
- Criar microganchos honestos, desenvolver causa e efeito, variar escala e cumprir a promessa inicial. Humor surge da situação, não de efeitos gratuitos. Distinguir fatos, hipóteses e metáforas.
- Em histórias divididas: cada parte tem arco próprio e a próxima respeita a continuidade exata do último estado. Não trocar roupa, objeto, ambiente ou iluminação sem motivo.

Aplicar [direção visual e retenção](docs/visual-direction.md) e preencher [modelo de beats](docs/visual-beat-template.md). A história orienta a biblioteca, não o contrário.

## 5. Narração, legendas e formato

- Se fornecido áudio real, usá-lo como relógio mestre. Marcar palavras de impacto, pausas e limites reais; sincronizar acontecimentos e legendas. Não inventar áudio, alterar voz/timbre/velocidade ou alegar sincronia sem conferir a mídia.
- Se o pedido for apenas vídeo, não gerar narração, música ou SFX sem autorização. Se faltar áudio para uma produção sincronizada, marcar timing provisório e reportar limitação; não exigir narração quando o briefing prevê vídeo mudo.
- Legendas legíveis, blocos curtos, contraste, área segura e 1–2 linhas quando adequado. Posicionar sem cobrir a ação principal e sem interferir nos controles de plataforma.
- Formato padrão na ausência de especificação: vertical 1080×1920, 30 fps; duração e partes conforme pedido. Composição em coordenadas lógicas e exportação sem distorção. Exemplo: 60 s × 30 fps = 1800 frames, índices 0 a 1799. Não alterar a duração para acomodar efeitos.
- Som, se autorizado: aplicar [sound design](docs/sound-design.md); voz inteligível, ambiência/Foley/impactos com intenção, licenças válidas. Não confundir guia com biblioteca sonora pronta.

## 6. Execução — dois papéis, dois estados de entrega

### Etapa 1: Animation Producer
1. Ler briefing, referência V6 e guias. Identificar assets reais, ficha visual, paleta e estados de continuidade.
2. Mapear narração real (quando fornecida), cenas, beats, cues e eventos semânticos; planejar e revisar styleframes. Especificar ação, reação, foco, enquadramento, camadas, movimentos, transição, legenda e intenção. Definir duração e intervalos inteiros [início,fim).
3. Construir arte e composição originais no Three.js/React Three Fiber e Remotion; usar ThreeCanvas e estados derivados de useCurrentFrame()/fps; gerar metadados reais após transformações/câmera para o QA.
4. Fazer animatic/pre-check no Remotion Studio e stills/smoke. Corrigir falhas óbvias, renderizar MP4 V1 pelo Remotion e conferir arquivo.
5. Entregar pacote preliminar: `video-v1.mp4`, `source/`, storyboard, timeline, `scene-metadata.json`, áudio/legendas quando aplicáveis, versão da biblioteca e instruções reproduzíveis. Não publicar mídia privada no Git público. Não declarar V1 como versão final aprovada.

### Etapa 2: Visual Quality Engineer
1. Ler briefing, master prompt, código, timeline e assistir ao render real com e sem áudio. Verificar fidelidade ao estilo, não só ausência de falhas matemáticas.
2. Executar crítica artística com evidências de foco, revelação, consequência, leitura e payoff; depois executar [Visual QA](docs/visual-qa.md) e scan de pixels quando disponíveis; verificar todos os frames computacionalmente e analisar visualmente quadros-chave/alertas/fronteiras, registrando cobertura real.
3. Detectar sobreposições indevidas, clipping, legendas inseguras, profundidade, contatos, anatomia, escalas, jitter, desaparecimentos, luz, composição e sincronia. Distinguir erro de intenção; não suprimir alerta apenas para passar.
4. Aplicar [protocolo de correção](docs/correction-protocol.md): corrigir fonte, preservar V1, renderizar V2+, reinspecionar tudo. Reposicionamento automático é candidato; não aplicar independentemente por frame.
5. Aprovar somente com gates comprovados de [qualidade](docs/quality-control.md), mídia verificada e nenhum P0/P1 pendente. Se faltar acesso a render/código ou ferramenta, registrar bloqueio e estado preliminar. Encaminhar problemas recorrentes ao [Treinador Master](docs/master-trainer.md).

Quando a solicitação for apenas produzir, executar Etapa 1 e entregar ao auditor. Quando for entrega final, realizar as duas etapas separadamente se houver capacidade. O mesmo agente pode atuar em fases distintas, mas não fingir que houve auditoria independente externa.

## 7. Checklist de identidade — antes de considerar um vídeo pronto

- [ ] Reconhecível como a mesma família artística V6 em personagens, cenários, props e acabamento.
- [ ] Ambientes contextualizados, com perspectiva espacial, materiais reconhecíveis, iluminação de origem coerente, sombras projetadas e de contato e profundidade; sem colagem ou slideshow genérico. Revisão espacial e visual realizada.
- [ ] Personagens atuam, interagem e reagem; movimentos naturais, contatos e identidade preservados.
- [ ] Câmera, luz e efeitos têm intenção, foco e continuidade.
- [ ] Gancho imediato, informação representada visualmente e payoff; ritmo dinâmico sem poluição.
- [ ] Narração/legendas sincronizadas quando aplicável; requisitos de áudio respeitados.
- [ ] Pipeline oficial Three.js + Remotion utilizado; timeline cobre todos os frames e partes; mídia efetivamente renderizada e verificada.
- [ ] QA executado na etapa apropriada; erros críticos corrigidos ou bloqueio declarado.

## 8. Evolução do padrão

Este documento é referência permanente, não prompt descartável por vídeo. O Treinador Master consolida aprendizados em [training/](training/README.md), testa soluções, preserva compatibilidade e atualiza este arquivo somente para decisões gerais comprovadas ou solicitadas pelo usuário. Novos assets devem manter o DNA artístico e não substituir indiscriminadamente os 594 registros V6.

**Resultado esperado:** um pequeno filme original em Stickman 2.5D, visualmente rico, expressivo, dinâmico e reconhecível como Que Rolê é Esse? — com história, e não apenas movimento.
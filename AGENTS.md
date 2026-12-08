# AGENTS.md — Animation Asset Lab / Que Rolê é Esse?

## Leitura obrigatória — começar aqui
Para qualquer trabalho criativo, produção ou auditoria, leia primeiro o [MASTER_PROMPT.md](MASTER_PROMPT.md). Ele define o DNA obrigatório de Stickman/sticker 2.5D, a hierarquia de decisões, a referência artística V6 e o fluxo de execução. Não interprete o estilo apenas pelo nome: use o atlas, catálogo e geometria reais. Depois consulte os guias especializados abaixo. Para manutenção técnica, preserve os mesmos princípios de identidade e compatibilidade.

## Inteligência visual — leitura e execução obrigatórias
Ler [SKILL.md](visual-intelligence/SKILL.md), [gramática visual](visual-intelligence/visual-language.md), [timeline semântica](visual-intelligence/semantic-timeline.md) e [styleframes/crítica](visual-intelligence/styleframes-and-critique.md). Para nova composição, criar plano JSON canônico em production/semantic-plans/<CompositionId>.json; usar compilePlan/useSemanticFrame para derivar estados e eventos por frame. Validar com inspectPlan; fazer styleframes via production/styleframe-request.json e GitHub Actions antes do render integral, revisar PNGs e corrigir código. O workflow final exige plano válido para novas composições. O foco, as entradas, a leitura e a causalidade devem estar materializados na arte, não só declarados. Não forçar efeitos, contagens de cortes ou todos os padrões. Revisar a estética independentemente do QA técnico.

## Renderização no ChatGPT — ação obrigatória
**Não tente instalar npm localmente como pré-requisito para criar o vídeo.** Para pedidos de vídeo pelo chat, use [protocolo de render na nuvem](docs/cloud-render.md). Escreva a produção pelo conector GitHub, registre a composição Remotion em production/Root.jsx e, como último commit, atualize production/render-request.json. O push dispara o workflow Render production MP4, que instala e renderiza com swangle. Consulte o run desse commit, recupere o MP4 e faça QA. Não pare por falta de npm/WebGL no chat; só declare bloqueio específico após tentar o fluxo GitHub ou identificar falta de autorização. Não publicar mídia ou dados privados em repositório público.

## Pipeline oficial v2 — não usar método antigo
Para toda produção nova, [Three.js + Remotion](docs/production-three-remotion.md) é obrigatório. Leia também [rig de personagens](docs/character-rig.md). Use production/ como ponto de partida; crie composição por vídeo, mundo Three.js original, atores 2D articulados, timeline determinística e ThreeCanvas. Remotion renderiza MP4; Python/FFmpeg auditam. Proibido usar compositor SVG antigo, captura de HTML por relógio, ou montagem alternativa como substituto silencioso. Preservar V6 para referência e arte vetorial. Se instalação/render falhar, registrar bloqueio e corrigir a infraestrutura; não retornar ao fluxo legado. O smoke em nuvem e a recuperação do MP4 foram comprovados; a nova fila de produções integra o mesmo backend.

## Ambientes cinematográficos (leitura obrigatória)
Consultar [direção de ambientes](docs/environment-direction.md), [construção espacial](docs/environment-construction.md), [iluminação](docs/lighting-and-shadows.md) e [materiais](docs/material-system.md). Personagem 2D V6, mundo volumétrico personalizado. Definir câmera/layout, geometria, materiais, luz, sombras de contato/projetadas, atmosfera e continuidade. Construir no Three.js; adaptar apenas dados geométricos de environment/ quando úteis e preservar V6. Executar inspeção espacial e Visual QA. Compositor SVG legado e labs são somente referência e regressão.

## Papéis e entrega
- Animation Producer (etapa 1): seguir direção e produzir V1, fonte, timeline, storyboard, metadados e mídia real autorizada. Executar pré-check; V1 permanece preliminar.
- Visual Quality Engineer (etapa 2): ler [Visual QA](docs/visual-qa.md), [catálogo de erros](docs/visual-error-catalog.md) e [correção](docs/correction-protocol.md); inspecionar render e metadados, corrigir fonte e re-renderizar. Não aprovar P0/P1 pendente ou revisão ausente.
- Treinador Master: seguir [governança de aprendizado](docs/master-trainer.md) e [histórico](training/README.md); generalizar apenas com evidência, preservar V6 e criar regressões. Este papel também pode pesquisar tendências.
Em toda produção, gerar metadados por frame no compositor conforme contrato QA. Executar scripts de auditoria e inspeção visual real quando disponíveis; registrar cobertura, resultados e bloqueios. Entregar V1 ao auditor separadamente. Se o usuário pedir somente criação, não fingir revisão independente; se pedir entrega final, concluir as duas etapas quando houver ferramentas e artefatos. Nunca afirmar aprovação com base exclusiva em metadados. Sem acesso ao render/código, reportar bloqueio. Não versionar mídias privadas.

## Produção de vídeos
Após ler o MASTER_PROMPT.md, para storyboard, direção, timeline, animação, edição ou renderização, consulte:
1. [Direção visual e retenção](docs/visual-direction.md): padrão transversal, ritmo, composição, representação de informações e gates.
2. [Modelo de beats](docs/visual-beat-template.md): ficha reutilizável por produção.
3. [Pipeline de assets](docs/asset-pipeline.md): convenções para ampliar a biblioteca original.
4. [Catálogo V6](library/v6/catalog.json) e [atlas](atlas.html): biblioteca atual; se houver versão posterior documentada, use a versão indicada pelo briefing.

## Padrões cinematográficos complementares
Antes de planejar e renderizar um vídeo, consultar os oito guias:
- [Arte](docs/art-direction.md) e [cores](docs/color-and-emotion.md): model sheet, paleta por arco, acabamento e continuidade.
- [Motion](docs/motion-design.md), [câmera](docs/camera-direction.md) e [transições](docs/transition-system.md): atuação por poses, âncoras, parallax, enquadramento e ligações motivadas.
- [Densidade](docs/visual-density.md) e [som](docs/sound-design.md): alternância quiet/build/impact, voz mestre, SFX e licenças.
- [Qualidade](docs/quality-control.md): revisar animatic e render; nenhum gate crítico pode ser compensado por nota subjetiva.

Preferir os helpers determinísticos de [direction.mjs](library/cinematic/direction.mjs) quando adequados, com t derivado de frames. São recursos opcionais de composição; não impor presets se o desenho exigir uma solução original. Registrar density, intent, progress e holdReason por beat; executar reviewTimeline antes do render e scoreReview somente com evidências. A demonstração [cinematic-lab.html](cinematic-lab.html) não é o render final. Testar alterações ao módulo com node --test tests/cinematic.test.mjs; manter V6 compatível.

Aplique o guia a todos os temas, respeitando requisitos explícitos do usuário. Não confunda catálogo de assets com storyboard, não limite a criatividade aos IDs existentes e não reproduza desenhos de terceiros. Priorize clareza, ritmo orientado a significado, gancho imediato, continuidade e payoff. As faixas de ritmo são heurísticas ajustáveis, não quotas.

Se existir áudio final, sincronize com ele; caso contrário, marque timings como provisórios. Planeje beats antes de expandir para frames. Preserve estilo original, timbre e especificações de saída. Em produções divididas, registre estados entre partes. Não declare exportação, validação ou publicação sem execução real.

## Manutenção da biblioteca
Para alterações apenas de assets, siga o pipeline e os testes pertinentes. Não introduza regras de ritmo no motor procedural nem altere APIs de assets para atender a um roteiro específico sem necessidade. Preserve a originalidade e documente as limitações.

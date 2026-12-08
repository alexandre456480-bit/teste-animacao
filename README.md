# Que Rolê é Esse? — Animation Studio v2
Biblioteca inicial de protótipos originais para storytelling animado, inspirada na linguagem de personagens simples e ambientes com profundidade. Não é uma extração dos modelos do Ricks Clips.

## Produção oficial — Three.js + Remotion
**Novos vídeos devem usar o pipeline v2, não o compositor SVG antigo.** A V6 (594 assets) permanece referência visual. Three.js renderiza mundo e personagens cutout 2D; Remotion controla timeline e exporta MP4; Python/FFmpeg auditam.
 
- [Pipeline oficial v2](docs/production-three-remotion.md) · [Rig de personagens](docs/character-rig.md) · [Código de produção](production/README.md)
- Node 22+, npm, Python e FFmpeg/ffprobe. Instalar e testar:
```sh
npm install
npm test
npm run studio
npm run render:still
npm run render:smoke
npm run render:pilot
npm run qa:pilot
```
HybridPilot: 240 quadros, 8 s, 1080×1920, 30 fps, sem áudio por padrão. **Status: render cloud com swangle validado no [run 47705557626](https://github.com/alexandre456480-bit/teste-animacao/actions/runs/47705557626): still e MP4 de 1s, 30 quadros a 540×960. MP4 recuperado e extraído no chat sem instalar no computador do usuário.** O workflow também oferece upload individual sem ZIP (validado no run 47705718629) e opção manual de piloto completo (ainda não validada). O piloto integral e qualidade artística continuam pendentes. Gerar lockfile após instalação.

## Produção pelo ChatGPT — sem instalação local
**[Procedimento obrigatório de render na nuvem](docs/cloud-render.md).** Registrar nova composição e atualizar production/render-request.json como último commit; [workflow Render production MP4](.github/workflows/render-production.yml) instala dependências, renderiza a composição solicitada com swangle, verifica especificações e publica MP4 + relatório. Recuperar o arquivo pelo conector GitHub. Não interromper produção por npm local indisponível. O smoke e upload individual já passaram; a generalização para novas composições está em validação.

## Inteligência visual — Master Prompt v2.2
Nova camada transversal de planejamento e execução: [Skill](visual-intelligence/SKILL.md), [12 padrões](visual-intelligence/visual-language.md), [timeline semântica](visual-intelligence/semantic-timeline.md), [crítica e styleframes](visual-intelligence/styleframes-and-critique.md) e [estudo das referências](visual-intelligence/reference-analysis.md).
 
Novas composições devem ter plano canônico em production/semantic-plans/<CompositionId>.json, integrado ao runtime [semantic-runtime.mjs](production/semantic-runtime.mjs). Enviar production/styleframe-request.json para renderizar quadros críticos na nuvem, avaliar e refinar; depois enviar render-request.json para o MP4. O workflow final bloqueia planos ausentes ou inválidos para composições novas. O plano não comprova que os eventos foram materializados em pixels; é obrigatório revisar arte real. Testes: `node --test tests/semantic-timeline.test.mjs`. As três composições anteriores permanecem compatíveis; não reaproveitar seus IDs para escapar ao contrato.

## Produção de vídeos — Que Rolê é Esse?
Para qualquer tema de animação vertical sticker/stickman 2.5D, **comece pelo [MASTER_PROMPT.md](MASTER_PROMPT.md)** — identidade visual obrigatória, referência V6, linguagem cinematográfica e contrato de produção e auditoria. Os guias especializados complementam essa leitura.

| Documento | Quando usar |
| --- | --- |
| [MASTER_PROMPT.md](MASTER_PROMPT.md) | Primeira leitura: identidade, personagens, ambientes, biblioteca, animação, câmera, retenção e entrega. |
| [Direção visual e retenção](docs/visual-direction.md) | Antes de escrever, planejar ou animar: gancho, ritmo, composição, informações, microganchos e qualidade. |
| [Modelo de beats visuais](docs/visual-beat-template.md) | Para organizar a narração, ações, câmera, camadas, legendas, frames e continuidade de cada vídeo. |
| [Atlas V6](atlas.html) / [catálogo](library/v6/catalog.json) | Selecionar assets originais já disponíveis (594 registros cumulativos na V6). |
| [Pipeline de assets](docs/asset-pipeline.md) | Criar novos elementos quando a história exigir. |
| [AGENTS.md](AGENTS.md) | Instruções de entrada para agentes de produção e manutenção. |

Fluxo: briefing → áudio final → beats visuais → assets/composição → animatic → timeline por frames → render → revisão. A direção é independente do tema e não exige um número fixo de cortes. O exportador oficial está em production/ (Remotion); os laboratórios históricos são somente referências.

## Sistema cinematográfico 2.5D (v1)
A direção visual é complementada por oito guias, helpers determinísticos e um laboratório interativo. A biblioteca V6 permanece independente.

| Pilar | Guia |
| --- | --- |
| Identidade e acabamento | [Direção artística](docs/art-direction.md) |
| Atuação, easing e poses | [Motion design](docs/motion-design.md) |
| Enquadramento, foco e profundidade | [Câmera](docs/camera-direction.md) |
| Paleta e clima | [Cores e emoções](docs/color-and-emotion.md) |
| Ligações narrativas | [Transições](docs/transition-system.md) |
| Narração, música e SFX | [Sound design](docs/sound-design.md) |
| Alternância de intensidade | [Densidade visual](docs/visual-density.md) |
| Gates e autocrítica | [Controle de qualidade](docs/quality-control.md) |

Código: [library/cinematic/direction.mjs](library/cinematic/direction.mjs), sem dependências. Inclui easing, keyframes, 7 movimentos, 7 escalas de câmera, parallax, 4 transições, 6 paletas, verificação de timeline e pontuação editorial. Use nos grupos de composição SVG, não como substituto da atuação ou da perspectiva desenhada.
Laboratório: após iniciar o servidor abaixo, acesse [cinematic-lab.html](cinematic-lab.html) em http://localhost:8000/cinematic-lab.html para experimentar e avançar/retroceder no tempo. O laboratório não exporta MP4; a mixagem e a composição final continuam no pipeline de cada produção.
Testes: `node --test tests/cinematic.test.mjs`; regressão V6: `node --test tests/v6.test.mjs`.

## Arquivo histórico — ambientes espaciais SVG (v1, legado)
Personagens V6 em mundos volumétricos originais: geometria 3D simplificada projetada em SVG, materiais por superfície, luz, sombras no solo, clima, câmera espacial e foco aproximado. Quatro presets de demonstração (estrada, Velho Oeste, escritório, litoral), quatro estados de luz/clima, 17 materiais. Sem dependências externas; V6 permanece intacta.

- [Direção de ambientes](docs/environment-direction.md) · [Construção e API](docs/environment-construction.md) · [Iluminação](docs/lighting-and-shadows.md) · [Materiais](docs/material-system.md)
- [Estudo dos vídeos de referência](docs/environment-reference-study.md)
- [Environment Lab](environment-lab.html): iniciar servidor abaixo e abrir http://localhost:8000/environment-lab.html; permite selecionar personagens V6 e ajustar câmera/luz/clima.
- [Módulos](library/environment/) · testes: `node --test tests/environment.test.mjs`.
- Limites: ordenação aproximada de faces, sombras no piso plano, sem z-buffer ou física de reflexos. Inspeção espacial é complementar ao Visual QA; não aprova vídeos.

## Visual QA e Treinador Master (v1)
Produção → V1 + fonte + metadados → auditoria independente → correção → V2+ e reinspeção → entrega. O Treinador Master usa os relatórios para melhorias permanentes, com testes de regressão.

| Recurso | Função |
| --- | --- |
| [Visual QA](docs/visual-qa.md) | Contrato de entrega, metadados e auditoria híbrida |
| [Catálogo de erros](docs/visual-error-catalog.md) | Taxonomia e soluções |
| [Protocolo de correção](docs/correction-protocol.md) | Correção da fonte e revalidação |
| [Treinador Master](docs/master-trainer.md) | Aprendizado e governança |
| [Histórico de aprendizado](training/README.md) | Casos e regressões |
| [audit.mjs](library/visual-qa/audit.mjs) / [correction.mjs](library/visual-qa/correction.mjs) | Inspeção determinística e sugestões de deslocamento |

```sh
node --test tests/visual-qa.test.mjs
node scripts/visual-qa.mjs scene-metadata.json qa-report-v1.json
python scripts/visual-pixel-scan.py video-v1.mp4 pixel-report-v1.json --expected-frames 1800
```
A contagem 1800 é exemplo de 60s a 30 fps. A auditoria exige metadados produzidos pelo compositor; o scan de pixels exige FFmpeg. Nenhum script substitui análise artística, inspeção audiovisual ou aprovação final. V6 permanece independente.

## Rodar laboratórios históricos (não produzir vídeos novos aqui)
```sh
python -m http.server 8000
```
Abra http://localhost:8000. Não há dependências JavaScript. A galeria permite combinar opções, animar, pausar, sortear e exportar presets JSON e SVG estático.

## Catálogo v0.1
- characters: 4
- clothes: 9
- accessories: 7
- emotions: 12
- motions: 14
- scenes: 10
- props: 16
- cameras: 6
- lighting: 4
- effects: 5
Total: 87 opções (incluindo estados sem acessório, objeto ou efeito).

## Estrutura
- library/catalog.mjs: IDs, nomes, cores e proveniência.
- library/character.mjs: personagem paramétrico, roupas, acessórios, expressões.
- library/motion.mjs: poses procedurais e câmera.
- library/world.mjs: cenários, objetos, efeitos.
- library/render.mjs: composição SVG em tempo real.
- gallery.mjs / index.html: laboratório visual.
- scripts/extract_frames.py: extração de frames e timestamps de vídeo local.
- references/: análise rastreável; primeiro Short ainda sem acesso a frames.
- docs/asset-pipeline.md: processo de ingestão e expansão.

## Testes
`node --test tests/library.test.mjs` (Node 18+). Não requer npm install.

## Escopo histórico v0.1/v1
Os módulos SVG históricos são referências procedurais, não renderizadores de produção. O pipeline v2 usa Three.js e Remotion para exportação MP4; o smoke real do piloto passou; render integral ainda pendente. O pacote espacial é original e provisório, baseado no tema do título. O vídeo específico aguarda MP4 autorizado para análise visual.

# Modelo de planejamento visual por beats

Copie este documento para cada produção. Preencha após o áudio final; se ainda não houver áudio, marque tempos como estimativas. Use junto à [direção visual](visual-direction.md). Não é um formato de entrada já suportado pelo motor SVG; é uma ficha de direção que pode alimentar o storyboard e a timeline da produção.

## Pipeline obrigatório
- Composição Remotion, versões/commit, backend GL e arquivo de entrada:
- Mundo Three.js, referências V6, rig/poses e unidades de mundo:
- Testes de still/smoke, fonte de áudio autorizada e sincronização real:
- Não usar compositor SVG legado. Ver [pipeline oficial](production-three-remotion.md).

## Briefing
- Tema / ID:
- Premissa e promessa do primeiro quadro:
- Público, idioma, plataforma:
- Formato (resolução, fps, duração, partes):
- Narração final (arquivo / versão / duração real):
- Fatos verificados, hipóteses, fontes:
- Payoff:
- Identidade visual, paleta, personagens e estados:
- Assets existentes (IDs reais do catálogo) / novos desenhos necessários:
- Restrições de áudio, legendas e exportação:

## Direção cinematográfica
- Model sheet e continuidade de personagem ([arte](art-direction.md)):
- Paletas de abertura, progressão, clímax e desfecho ([cor](color-and-emotion.md)):
- Linguagem de atuação/poses e câmera ([motion](motion-design.md), [câmera](camera-direction.md)):
- Áudio, música/SFX autorizados e intenção ([som](sound-design.md)):
- Estratégia de contraste ([densidade](visual-density.md)) e [transições](transition-system.md):

## Mapa de beats

Frames: intervalo [início, fim exclusivo). Timecode global para história em partes; local para cada arquivo. Excluir linhas de exemplo antes de produzir. Uma linha representa uma mudança de significado; subdividir se necessário.

| ID / parte | Tempo local/global e frames | Narração / palavra-chave | Função / nova informação | Ação e reação | Foco / plano / câmera | Camadas e movimento | Entrada / saída / continuidade | Legenda / SFX | Assets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B01 / 1 (exemplo) | 00:00–00:01,5; [0,45) a 30 fps | frase de abertura | gancho | personagem percebe objeto mudando | close no objeto | fundo leve, objeto em transformação | começa em ação; manter objeto na mão | texto real do áudio | verificar IDs |
| B02 / 1 (exemplo) | 00:01,5–00:03; [45,90) | próxima frase | consequência | reação e mudança de estado | plano médio, recuo motivado | sombra e movimento secundário | match no objeto; manter direção do olhar | texto real do áudio | verificar IDs |

## Plano semântico canônico (obrigatório para novas composições)
Além da ficha editorial, criar production/semantic-plans/<CompositionId>.json conforme [contrato](../visual-intelligence/semantic-timeline.md). Para cada cue de significado, declarar evento, alvo, início, revelação, tempo de leitura, fim, método, dependências, mudança de estado e foco; justificar câmera e exceções. Registrar promessa e payoff. Usar esse mesmo plano no Remotion, sem duplicar o relógio. Planejar styleframes do gancho, revelação, clímax e desfecho; revisar PNGs e registrar refinamentos.

## Registro técnico complementar
Para cada ID do mapa: density (quiet/build/impact), intent, progress (true/false), holdReason (se pausa deliberada), pose-chave/âncora, preset ou desenho próprio, camada/pivô, câmera inicial/final, cor inicial/final, transição, eventos de som (frame, fonte/licença, ganho). Usar intervalos inteiros locais e validar com reviewTimeline do módulo [direction.mjs](../library/cinematic/direction.mjs). Não tratar alertas como erros automáticos.

## Revisão de ritmo
- Primeiro quadro e instante em que a premissa fica clara:
- Beats com pouca evolução visual (>4 s como alerta, não proibição):
- Trechos sem avanço narrativo (>10 s como alerta):
- Pausas intencionais e justificativas:
- Perguntas abertas, instantes de respostas e payoff:
- Variação de escala / planos / intensidade:
- Trechos difíceis de entender sem áudio ou com texto sobreposto:

## Continuidade entre partes (se aplicável)
| Elemento | Estado final da parte anterior | Estado inicial da próxima |
| --- | --- | --- |
| Personagem (pose, emoção, roupa, posição) | | |
| Objetos (posição, integridade, propriedade) | | |
| Ambiente, luz, câmera e direção | | |
| Tempo global, frase/áudio e último acontecimento | | |

## Entrega ao auditor (V1)
- Versão do catálogo/commit, source/, render reproduzível, MP4 preliminar e áudio autorizado:
- Storyboard, timeline e scene-metadata.json conforme [contrato Visual QA](visual-qa.md):
- IDs persistentes, zonas protegidas, relações de profundidade, âncoras e exceções justificadas:
- Pré-check e limitações:
- Auditor: registrar correções, V2+, relatórios e evidências antes/depois conforme [protocolo](correction-protocol.md). Encaminhar recorrências ao [Treinador Master](master-trainer.md).

## Revisão final
- [ ] Gates editoriais do guia revisados.
- [ ] Áudio real, timeline/frames e legendas conferidos.
- [ ] Preview em celular e render integral revisados.
- [ ] Propriedades técnicas e arquivos finais verificados.
- Rubrica e gates do [controle de qualidade](quality-control.md), com nota e evidência por critério:
- Correções realizadas e nova verificação do render:
- Limitações / decisões criativas:
- Versão e resultados de publicação (quando houver):

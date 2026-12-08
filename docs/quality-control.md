# Controle de qualidade — revisão antes de entregar
Aplicar ao storyboard, animatic e render final. A pontuação orienta correções; não mede viralização nem substitui inspeção humana.

| Critério (ID) | Peso | Evidência |
|---|---:|---|
| hook | 15 | primeiro quadro e premissa clara |
| art | 15 | silhueta, composição, consistência e acabamento |
| motion | 15 | atuação, contatos, peso, easing |
| retention | 15 | beats, progressão e contraste |
| clarity | 10 | informação e leitura em celular |
| camera | 10 | profundidade, orientação e foco |
| sync | 10 | áudio real, legendas e ações |
| originality | 10 | desenho e abordagem independentes |

Atribuir 0–10 com justificativa/timecode por critério: 0 ausente, 5 insuficiente, 8 bom, 10 excepcional. scoreReview(scores,gates) em [direction.mjs](../library/cinematic/direction.mjs) calcula 0–100, exige todos os critérios e gates booleanos explicitamente verdadeiros: accuracy, rights, continuity, legibility, sync, render. Gates não avaliados bloqueiam aprovação. >=90 referência de excelência, 80–89 bom com revisão, abaixo de 80 corrigir antes de entregar; nenhuma nota compensa gate falho. No storyboard, gate render permanece pendente; não declarar aprovação final.

## Protocolo
1. Conferir premissa, fatos/hipóteses, autoria e licenças.
2. Validar timeline, contagem de frames e continuidade de partes.
3. Assistir completo com som e sem som; anotar falhas com frame/timecode, causa, correção e severidade.
4. Corrigir bloqueadores e pontos fracos, re-renderizar trechos afetados e revalidar a entrega completa.
5. Medir propriedades técnicas (dimensão, fps/CFR, duração, codecs, áudio/legendas conforme briefing); verificar primeiro/último frame e fronteiras. Não inventar resultado de medição.
6. Registrar notas, evidências e limitações. Após publicar (somente com autorização), comparar retenção, conclusão e compartilhamento por versão/plataforma, sem inferir causalidade automaticamente.

Não exigir que uma pontuação subjetiva substitua a decisão do usuário. [Direção visual](visual-direction.md) mantém os gates editoriais e técnicos detalhados.

## Auditoria independente
Aplicar também [Visual QA](visual-qa.md) e [protocolo de correção](correction-protocol.md). O resultado automático metadataClear não equivale a aprovação. Revisar pixels, áudio, semântica e gates antes de marcar final; encaminhar causas recorrentes ao [Treinador Master](master-trainer.md).

## Inteligência visual (v2.2)
Aplicar [Visual Design Critic](../visual-intelligence/styleframes-and-critique.md) aos styleframes e ao filme. A rubrica existente continua oficial; exigir evidência de inteligibilidade, foco, revelação sincronizada, estado/consequência, payoff e transições motivadas. Relatório do plano semântico valida intenção declarada, não pixels. Não chamar uma produção de final se revisão artística ou técnica estiver ausente. Usar as 12 técnicas conforme relevância, não como quotas.

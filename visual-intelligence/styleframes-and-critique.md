# Styleframes e Visual Design Critic
O crítico artístico não substitui o Visual QA técnico. Seu trabalho é encontrar decisões genéricas e oportunidades de tornar a informação visível, clara e emocionante.

## Pré-produção
Escolha quadros de gancho, contexto, maior revelação, clímax e payoff; inclua riscos de composição/oclusão, transições e cenas visualmente distintas. Para história curta, menos quadros podem bastar. Renderize quadros reais do Three.js + Remotion, não um conceito desconectado. Avalie na resolução final e em tamanho de celular. Não use arte de outra pessoa como captura do próprio resultado.

Use o fluxo [cloud styleframes](../.github/workflows/render-styleframes.yml) antes da solicitação de MP4: registrar composição e plano, depois atualizar production/styleframe-request.json com composition, frames (lista de índices inteiros), id e version=1. Recupere o artefato e avalie cada PNG; refine a fonte e repita quando necessário. Depois, envie render-request.json. Comece com até dois ciclos, ampliando quando a qualidade exigir e houver recursos. Se não houver acesso aos PNGs, declarar revisão incompleta, não inventar aprovação.

## Crítica em duas passagens
1. Ver os frames/render antes de ler a justificativa do produtor: onde o olhar vai? Qual informação chegou? O que mudou? O que parece genérico ou desconectado? Qual emoção/escala está legível?
2. Comparar com plano/cues, V6 e referência autorizada. Localizar frame ou intervalo, evidência visual, causa provável, correção concreta e prioridade. Conferir novamente depois de alterar a fonte.

Use a pontuação oficial [scoreReview](../docs/quality-control.md) (sem criar nota paralela). Para cada critério, escrever evidência. Acrescentar relatório dos 12 padrões: aplicado, precisa corrigir ou não aplicável com motivo; não obrigar todos. Critérios de acabamento: silhueta/identidade, especificidade do mundo, composição e respiro, materiais/luz, atuação, timing e leitura, consequência persistente, câmera/transição e originalidade. Checar primeiro/último quadro, fronteiras e vídeo integral com e sem som quando aplicável. Registre se a avaliação foi feita pelo próprio agente em fase separada.

## Gate e correção
VisualDesignCritic deve bloquear aprovação artística se falha relevante de identidade, narrativa, legibilidade, causalidade ou payoff persistir. Distinguir defeito técnico (QA) de problema artístico (crítica); corrigir ambos na fonte. Não usar uma nota alta para esconder falha. Relatório: composition, revisão, mídia/commit, cobertura realmente vista, critérios e evidências, padrões avaliados, correções, antes/depois, limitações. Só marcar revisão concluída com mídia real. Os testes automáticos não conferem beleza, engajamento nem equivalência ao Claude.

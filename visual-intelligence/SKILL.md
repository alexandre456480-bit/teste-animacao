---
name: cinematic-visual-intelligence
description: Planejar, criar, editar e criticar storytelling visual original Stickman 2.5D com informações reveladas no momento certo.
---
# Visual Intelligence — padrão obrigatório v1
Use com MASTER_PROMPT, V6, direção visual, Three.js + Remotion e Visual QA. Não é o modelo Claude, nem um treinamento de pesos. É uma metodologia extraída de padrões observáveis nos três vídeos de referência e refinada com evidências.

## Antes de programar
1. Identifique a promessa, o payoff, o arco emocional e as unidades de significado. Se houver áudio real, alinhe as cues à fala/pausas; se for vídeo silencioso, use o dossiê temporal. Não invente alinhamento.
2. Explore pelo menos duas direções artísticas realmente distintas quando o briefing deixar liberdade. Escolha pela história e V6, não por gosto genérico. Descreva composição, contraste, mundo, escala, personagem, materiais, luz, textura e ritmo. Se houver referência estrita, adapte sem mudar a identidade.
3. Construa o plano semântico conforme [contrato](semantic-timeline.md): beats contíguos, cues, eventos, foco, revelação, leitura, consequência, preparação e payoff. Diferencie acontecimentos de cortes.
4. Crie styleframes renderizados no pipeline oficial, com momentos de orientação, ação, revelação e consequência, e pontos críticos de transição. Critique os pixels antes de expandir o filme. Veja [protocolo](styleframes-and-critique.md).
5. Implemente a cena em Three.js + Remotion. Use compilePlan/useSemanticFrame como relógio compartilhado do conteúdo; não mantenha uma segunda timeline arbitrária. Escolha mecanismos diferentes quando o significado exigir. Aplique [gramática](visual-language.md).

## Durante e após o render
6. Conferir leitura de cada revelação, foco, reação, continuidade e payoff. Corrigir antecipações involuntárias, texto concorrente, objetos que surgem sem razão, ações sem efeito, fundos decorativos e cortes gratuitos.
7. Visual Design Critic: avaliação separada da implementação, com frames reais e correções concretas. Aplicar [rubrica existente](../docs/quality-control.md), mais o relatório específico de inteligência visual. Não criar uma nota fictícia ou compensar gates técnicos.
8. Visual QA continua obrigatório. Renderizar de novo após correções e reinspecionar o vídeo integral. Registrar limites reais. Se o mesmo agente fizer ambos os papéis, separar fases; não alegar avaliação externa.
9. Treinador Master registra padrões reutilizáveis, casos positivos/negativos, falsos positivos e métricas reais quando disponíveis.

**Regra de decisão:** se um elemento entra, move, muda de cor, recebe um close ou desaparece, deve haver um motivo perceptivo, espacial, emocional ou narrativo. O mundo pode ter vida secundária discreta. Não impor efeitos, número de cortes, texto ou os 12 mecanismos a cada beat. Pausas e planos longos são legítimos quando intencionais.

# Correção e revalidação — Visual Quality Engineer
O auditor é responsável por corrigir, não apenas listar erros. Trabalha sobre a versão de produção, com cópia imutável de V1 e rastreabilidade. Não alterar silenciosamente o roteiro, voz, duração, personagem, paleta, biblioteca ou identidade aprovada para esconder defeito.

## Ciclo
1. Reproduzir erro em frames reais e localizar arquivo/função/keyframe/asset. Agrupar sintomas da mesma causa.
2. Priorizar P0 e P1; depois P2 e P3 com benefício editorial. Distinguir problema local de problema recorrente no sistema.
3. Escolher a menor correção coerente com o plano inteiro: posição/câmera, âncora, ordem de camadas, máscara, easing, proporção, legenda, luz ou redesenho original. Modificar fonte da cena, não somente JSON de auditoria ou MP4. Manter arquivos anteriores.
4. Renderizar trecho e vizinhança para verificar a causa; renderizar novamente a entrega completa e repetir checks automáticos + inspeção visual. Comparar antes/depois, verificar fronteiras, áudio e regressões.
5. Limite inicial: até três ciclos por causa/produção, sem looping cego. Se não houver progresso, mudar abordagem ou registrar bloqueio com evidência. P0/P1 aberto não pode ser aprovado.
6. Anexar registro ao pacote de auditoria. Encaminhar padrões reutilizáveis ao [Treinador Master](master-trainer.md); não modificar globalmente o motor por um único caso local.

## Auxílio computacional de reposicionamento
[correction.mjs](../library/visual-qa/correction.mjs) exporta proposeReposition(frame,viewport,id,config). Propõe deslocamento mínimo entre candidatos discretos para clipping, texto inseguro ou objeto cobrindo zona protegida. Só aceita prop/text/caption com movableForQA:true, sem âncoras/contatos. Valida novamente as caixas no frame, rejeita novos tipos/pares de alertas e exige desaparecimento dos alertas-alvo. Não prova que movimento é esteticamente bom; não modifica fonte, nem aplica a frames adjacentes. Usar resultado dx/dy como sugestão, interpolar coerentemente no plano e validar todo o vídeo. Não aplicar deslocamento independente a cada quadro (causa jitter). Correções de rig, profundidade, escala, tempo, iluminação e semântica exigem edição do código e revisão real.

## Registro (JSON ou Markdown)
ID, versão V1/V2, intervalo de frames, categoria, severidade, evidência antes, causa confirmada/provável, arquivos/alterações, evidência depois, testes, status (open/confirmed/fixed/false-positive/deferred), impacto, recorrência e decisão de treinamento. Não marcar fixed sem render posterior e verificação. P2/P3 adiados exigem justificativa. Relatórios automáticos permanecem separados de aprovação editorial.

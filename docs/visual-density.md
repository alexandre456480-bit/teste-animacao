# Densidade visual — contraste de estímulos
Velocidade não é sinônimo de retenção. Alternar energia e informação conforme a história.

| ID | Estado | Estratégia |
|---|---|---|
| quiet | respiração | foco único, movimento ambiental/atuação sutil, tempo de leitura |
| build | progressão | ações e revelações encadeadas, mudança significativa de foco |
| impact | impacto | consequência, escala, reação, contraste breve seguido de recuperação |

Registrar density por beat, intent (o que o espectador aprende/sente), progress (se a história avança) e holdReason quando necessário. Usar apenas uma informação dominante; sequenciar textos, gestos, objetos e efeitos em vez de apresentá-los todos simultaneamente. Não impor percentual fixo dos estados. Evitar vários impactos consecutivos sem payoff/recuperação e pausas que não entregam nada.

reviewTimeline(beats,{frames,fps}) em [direction.mjs](../library/cinematic/direction.mjs) verifica intervalos inteiros contíguos, IDs, intent, density e cobertura; alerta para beats >4 s sem holdReason e >10 s sem progressão registrada. São alertas editoriais, não medição de retenção. Exemplo: [{id:"B01",start:0,end:45,density:"impact",intent:"revelar premissa",progress:true}]. Sempre revisar manualmente o animatic com e sem voz.

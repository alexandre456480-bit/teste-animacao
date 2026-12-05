# Motion design — atuação e física estilizada
A animação deve comunicar intenção, peso e emoção. Consulte [direção visual](visual-direction.md).

## Vocabulário
| Princípio | Aplicação |
|---|---|
| Antecipação | deslocar peso/olhar antes da ação; pequeno recuo antes de salto |
| Ease in/out | aceleração e frenagem coerentes; linear para movimento mecânico intencional |
| Squash & stretch | deformação breve em impacto; preservar volume percebido e identidade |
| Follow-through | roupa, acessórios e cabelo continuam após o corpo parar |
| Overlap | partes chegam em instantes diferentes; evitar tudo se mover junto |
| Arcos | mãos e pés seguem trajetórias plausíveis; contato com objetos |
| Poses-chave | silhueta clara na preparação, ação e reação |
| Holds | pausa deliberada em pose expressiva; sem idle constante |

Comece com poses-chave, desenhe trajetórias, só depois suavize. Para 30 fps, testar antecipação de 3–8 quadros e recuperação de 4–12 quadros; são parâmetros de partida, não obrigação. Ações lentas podem durar mais. Pés plantados não deslizam; mãos e props compartilham âncoras. Distinguir expressão corporal, facial e reação secundária; não repetir a mesma pose em todos os planos.

## API reutilizável
[direction.mjs](../library/cinematic/direction.mjs) exporta ease(name,t), keyframes(keys,t), motion(name,t,amount). t normalizado 0..1, amount 0..2. x/y em unidades lógicas SVG; rotation/secondary em graus; scaleX/Y multiplicativos. Presets: linear, ease, anticipate, bounce, impact, followThrough, reveal. secondary deve ser aplicado a um elemento filho em seu próprio pivô, não ao corpo inteiro.

Exemplo: motion("anticipate", frame/(N-1), .8) produz uma pose determinística; aplicar a grupos SVG do personagem ou objeto. Não usar relógio de parede para render por frames. Esses helpers não são rig, IK, lip-sync nem simulador físico. Adaptar pose, articulações e escala ao desenho real.

[Laboratório cinematográfico](../cinematic-lab.html) demonstra os presets. Verificar contatos, easing, clareza da silhueta, ausência de jitter e continuidade nos limites do beat.

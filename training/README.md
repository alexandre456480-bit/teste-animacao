# Histórico de aprendizado — Que Rolê é Esse?
Mantido pelo [Treinador Master](../docs/master-trainer.md). Casos reais somente com evidência; não publicar mídia privada. Use um arquivo por caso em training/cases/ (ID estável, ex.: QA-0001.md). Antes de criar, procurar duplicatas. O registro inicial abaixo é sintético, não um bug observado em vídeo publicado.

| ID | Estado | Escopo | Evidência / teste |
|---|---|---|---|
| SYN-001 | synthetic | Oclusão do rosto, clipping, contato, continuidade, ausência de frame | [fixtures](../tests/visual-regressions/synthetic.mjs) e [testes](../tests/visual-qa.test.mjs) |

## Modelo de caso
- ID / data / versão da biblioteca e produção:
- Estado: reported / reproduced / verified / rejected / synthetic.
- Origem e autorização da evidência; referência privada se necessário:
- Erro, severidade, frames [início,fim), IDs/asset e reprodução mínima:
- Causa (confirmada ou hipótese):
- Antes/depois (mídia local, hashes ou referência autorizada):
- Correção local / melhoria global / decisão de não mudar:
- Teste positivo + caso válido que não deve disparar:
- Commits, testes realmente executados, compatibilidade e limitações:
- Resultado em próximas produções / recorrência:

## Evolução de direção artística
- **ENV-001 — ambientes volumétricos:** estudo dos três MP4s (5520 quadros processados, 374 amostras visuais) em [environment-reference-study.md](../docs/environment-reference-study.md). Decisão: preservar Stickman V6, elevar perspectiva, geometria, materiais, luz e sombras. Implementação em [library/environment/](../library/environment/), regras no Master Prompt v1.1. Evidência técnica: [testes](../tests/environment.test.mjs), seis grupos aprovados em V8, 48 amostras de SVG geradas em quatro mundos × quatro atmosferas × três posições de câmera; integração de quatro SVGs reais V6 verificada por código. Estado: implementação técnica verificada; comparação visual em navegador e uso em vídeo final pendentes. Não é incidente real nem prova de qualidade estética equivalente às referências.

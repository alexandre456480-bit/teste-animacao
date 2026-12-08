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

- **PIPE-002 — migração oficial Three.js + Remotion:** pedido explícito do usuário, preservação dos 594 assets V6 e substituição da engine de entrega. Master Prompt v2.0, [pipeline](../docs/production-three-remotion.md), [rig](../docs/character-rig.md), [produção](../production/README.md). Quatro grupos de testes puros aprovados em V8 (240 frames, determinismo, geometria das quatro coleções de layouts e winding). Instalação npm bloqueada por DNS neste ambiente; validação Chromium/WebGL, lockfile, render MP4 e QA integral pendentes. Não afirmar conversão integral de personagens ou aprovação artística do piloto.

- **CLOUD-003 — render e entrega sem instalação local:** run 47701339986 falhou com `Error creating WebGL context` no ANGLE sem GPU. Correção: swangle em todos os scripts de render. Run 47705557626 passou instalação, testes, still e smoke; FFmpeg decodificou 30/30 quadros, zero candidatos uniformes; artefato 16010818399 recuperado no chat, MP4 H.264 confirmado por ffprobe (540×960, 30fps, 1s, 30 quadros). Estado: smoke e transferência verificados; upload individual v7 sem ZIP configurado, piloto completo/QA artística ainda pendentes. O usuário não precisou baixar código ou instalar dependências. Não publicar mídia privada no repositório público.

- **VIS-004 — inteligência visual e direção da informação:** análise de três referências (5.520 quadros comparados, 369 amostras regulares + 32 direcionadas; [registro](../visual-intelligence/reference-analysis.md)). Decisão: aplicar 12 padrões conforme narrativa, plano semântico reutilizável, foco, causalidade, revelação e estado persistente, styleframes e crítica artística separados do QA técnico. Master Prompt v2.2. [Testes nativos Node](https://github.com/alexandre456480-bit/teste-animacao/actions/runs/48081516979) passaram; o fixture é sintético, não um vídeo avaliado. Render de styleframes novo e aplicação estética em filmes futuros ainda precisam de validação real. Sem inferência de pesos/modelo ou retenção comprovada.

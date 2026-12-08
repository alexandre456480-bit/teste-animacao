# Render na nuvem — procedimento obrigatório para ChatGPT

**A renderização do ChatGPT não depende de npm, Chromium, WebGL ou terminal no ambiente do próprio chat.** GitHub Actions é o backend primário para novas produções solicitadas no chat. O caminho swangle + Remotion foi comprovado no [smoke 47705557626](https://github.com/alexandre456480-bit/teste-animacao/actions/runs/47705557626) e o upload MP4 individual no [run 47705718629](https://github.com/alexandre456480-bit/teste-animacao/actions/runs/47705718629).

## Pré-produção v2.2 — inteligência visual
Para cada composição nova, ler [Skill](../visual-intelligence/SKILL.md), criar o plano canônico production/semantic-plans/<CompositionId>.json e usar o runtime na implementação. Antes de render-request.json, enviar production/styleframe-request.json conforme [protocolo](../visual-intelligence/styleframes-and-critique.md); consultar o run Render styleframes, baixar PNGs, criticar e refinar. O workflow de MP4 valida o plano contra o pedido e anexa semantic-report.json ao artefato. Planos inválidos impedem o render; validação declarativa não comprova aplicação visual. Exceção de compatibilidade explícita: HybridPilot, QrePulo, QreTunel sem plano. Não usar IDs antigos em novas histórias.

## Protocolo do agente de criação
1. Ler AGENTS.md, MASTER_PROMPT.md, roteiro e referências autorizadas. A falta de npm local não impede escrever código.
2. Usar o conector GitHub com acesso de escrita ao repositório alexandre456480-bit/teste-animacao. Consultar o estado atual da branch main; criar os arquivos fonte da produção em production/videos/<id>/ e registrar uma Composition com ID exclusivo em production/Root.jsx. Não sobrescrever outros filmes nem o piloto.
3. Desenvolver mundo Three.js, personagens/rig 2D, animação por frames, câmera e timeline conforme pipeline v2. Usar somente código/arte/recursos cuja inclusão no repositório público esteja autorizada; não commitar MP3 privado, vídeo inédito, fontes de referência privadas, tokens ou dados pessoais. Se áudio privado for necessário, usar um canal privado autorizado ou declarar o bloqueio específico; não inventar narração ou publicar áudio para contorná-lo.
4. **Depois de confirmar os commits de fonte**, criar ou atualizar production/render-request.json (exemplo abaixo) na main como último commit de solicitação. Esse push dispara automaticamente render-production.yml. Não é necessário chamar workflow_dispatch nem obter acesso a um computador remoto. Usar ID novo em cada tentativa/correção (ex.: PULO-v1, PULO-v2). Evitar solicitações concorrentes na mesma branch.
5. Obter o SHA desse commit e consultar os runs do commit/evento push via conector GitHub. Selecionar exclusivamente o workflow "Render production MP4", não "Production v2 smoke". Consultar os jobs e logs reais; se falhar, corrigir a causa no código/infra e enviar nova solicitação. Não insistir em npm local.
6. O workflow instala dependências e testa, executa Remotion com --gl=swangle na composição pedida, valida codec, contagem integral de frames, FPS, resolução e presença/ausência de áudio via ffprobe, executa scan de pixels e publica dois artefatos: ZIP de mídia pronta e relatórios (render-<id>), e MP4 individual sem ZIP. A instalação acontece no runner, não no PC do usuário.
7. Consultar artefatos do run concluído. Preferir baixar o artefato render-<id> via conector (download_workflow_artifact), extrair somente os arquivos esperados no ambiente do chat e verificar ffprobe novamente. Inspecionar quadros críticos, movimento, continuidade e áudio, quando fornecido. Entregar o MP4 real diretamente; se não for possível transferir os bytes, oferecer link autenticado do artefato individual disponível no resumo da execução. Nunca chamar ZIP de código de vídeo.
8. QA integral ainda exige metadados de cena reais e inspeção artística/audiovisual; os relatórios do workflow são técnicos e não aprovam sozinhos um filme. Corrigir fonte e emitir nova solicitação quando necessário. Se o run ainda estiver executando ao fim da interação, declarar status e link, sem prometer entrega posterior automática. Se acesso GitHub for negado, reportar especificamente falta de autorização ao GitHub e solicitar conexão/permite acesso ao repositório; não pedir instalação local como solução padrão.

## Solicitação (JSON)
```json
{
  "version": 1,
  "id": "PULO-v1",
  "composition": "QrePulo",
  "frames": 1800,
  "fps": 30,
  "width": 1080,
  "height": 1920,
  "audio": false
}
```
Exemplo ilustrativo de contrato, não filme já implementado. ID da Composition deve corresponder ao registro real; frames, fps, dimensões e áudio devem corresponder ao briefing/arquivo efetivo. O render usa a duração integral da composição, sem escala reduzida. O manifesto é validado antes da instalação. O runner usa CPU, concorrência 1, cache npm e limite de 120 minutos; vídeos extensos podem exigir divisão autorizada em partes ou infraestrutura diferente. Não há garantia de tempo nem de sucesso para todas as cenas. Artefatos expiram em 7 dias. O repositório é público: não usar para conteúdo privado sem canal autorizado. Não usar secrets ou credenciais no manifesto.

# Contrato de timeline semântica v1
O plano é uma declaração verificável de intenção, não a prova de que ela foi renderizada. Preserva a timeline de beats existente e acrescenta cues, eventos e estado. Arquivo por composição: production/semantic-plans/<CompositionId>.json. Exemplo sintético original: [semantic-example.json](examples/semantic-example.json). Não é vídeo produzido.

## Campos
- version=1, composition (ID Remotion), frames, fps, timing: silent (sem narração), estimated (temporização provisória), aligned (alinhado ao áudio real), promise, payoff.
- initialState: dicionário de valores escalares JSON persistentes. Não contém poses ou matrizes inteiras; elas são derivadas do frame.
- beats: id, start, end (exclusivo), density, intent, progress, holdReason quando pertinente; meaning (informação nova), cameraReason (motivação), focus (ID de evento dominante). Sem lacunas; subdividir beat se foco mudar de maneira relevante.
- cues: id, start, end, meaning; timingReason para exceções de revelação deliberadas; textReason quando texto sozinho for justificado. Cues podem sobrepor-se; cada informação relevante deve ser registrada, não apenas os substantivos.
- events: id, beat (beat em que ocorre a revelação), target (ID de elemento na composição), start, reveal, readUntil, end (exclusivo), method, intent, cues (IDs), patterns (chaves de visual-language). start pode anteceder reveal; readUntil marca fim da janela mínima de leitura; end pode ser posterior.
- after: IDs de causas/antecedentes que devem revelar antes. setup: ID de preparação anterior; setupPurpose registra promessa local. change: {key,from,to} para mudança de estado persistente no frame reveal. overlapReason para entradas próximas intencionais. Não declarar eventos inexistentes só para passar validação.

## Runtime
```js
import plan from "../../semantic-plans/MinhaComposition.json"; // a partir de production/videos/<id>/
import {compilePlan,useSemanticFrame,revealAmount} from "../../semantic-runtime.mjs";
const compiled=compilePlan(plan);
function Scene(){
  const {frame,beat,focus,state,active}=useSemanticFrame(compiled,plan);
  // Exemplo: estado.valve (state.valve) controla pose/visibilidade;
  // active contém eventos e fases anticipate/read/resolve;
  // focus é o alvo planejado, não uma medição de visibilidade.
  // A arte concreta (mesh, material, câmera e overlay) é criada pelo produtor.
}
```
Importe diretamente o JSON canônico com caminho relativo correto à pasta de vídeo; não duplique a timeline. Substitua MinhaComposition pelo ID real registrado no Root.jsx. compilePlan faz snapshot, calcula estado por frame sem depender da ordem. revealAmount(e,frame,{enterFrames,exitFrames,curve}) é envelope 0..1 opcional; quando a informação precisa estar integralmente legível no reveal, use enterFrames:0 ou prepare a entrada antes do reveal com uma animação separada; não substitui ação/atuação. O foco previsto pode estar em antecipação antes de ser legível. Para objetos persistentes use estado, não remonte a malha só porque o evento terminou.

## Validação e limites
inspectPlan usa reviewTimeline existente; acusa cobertura, referência, causalidade, estado incompatível e informações sem revelação no cue. Avisos de texto isolado, janelas muito curtas, foco concorrente, setup sem payoff e ritmo precisam de análise artística. Não mede atenção humana, alinhamento fonético, oclusão, legibilidade ou informação realmente renderizada. Para cada evento, o produtor deve ligar IDs a elementos reais e revisar os pixels no frame de revelação e no fim da leitura. A ausência de áudio não exige alinhamento fictício.

O workflow de produção valida o arquivo contra composition/frames/fps/áudio da solicitação. Apenas três composições históricas são dispensadas quando não têm plano (HybridPilot, QrePulo, QreTunel); novas composições exigem plano válido. Não reutilizar IDs antigos para escapar ao contrato. Em novas revisões criativas das históricas, adotar plano quando possível. O status valid nunca aprova o filme.

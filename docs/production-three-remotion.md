# Pipeline oficial v2 — Three.js + Remotion
**Vigência:** novas produções do Que Rolê é Esse?. Este documento substitui o antigo pipeline de composição SVG para entrega de vídeo. A V6 permanece referência artística; seus 594 assets e os laboratórios antigos continuam disponíveis para consulta e regressão, não como renderizador final. Não regressar ao compositor SVG, PIL, MoviePy, HTML capturado por temporizador ou montagem direta por FFmpeg como substituto silencioso. SVG continua permitido como formato de arte de personagem/props e grafismo, dentro da composição oficial.

## Arquitetura
- JavaScript ES modules e React: lógica, componentes, poses, estados, metadados.
- Three.js / React Three Fiber: ambiente espacial real, materiais, geometria, personagem cutout articulado ou texturas alfa de poses V6, iluminação, shadow maps, câmera, fog, partículas, z-buffer.
- Remotion / @remotion/three: ThreeCanvas, composição por quadros, cenas, áudio e legendas, preview e exportação.
- Python / FFmpeg: validação do MP4, extração de quadros e auditoria. Não são a engine de criação de novos vídeos.
- Referência visual: catálogo e atlas V6, Master Prompt v2.0 e direção de ambientes. Preservar traço, proporção e expressão; não converter Stickmans em avatares 3D plásticos.

## Instalação e comandos
Node 22+, npm, Python 3 e FFmpeg/ffprobe. O package.json fixa versões diretas; gerar lockfile com npm install e versioná-lo após instalação bem-sucedida. Não usar npm ci sem lockfile. Todas as versões Remotion devem coincidir. Conferir licença conforme uso e equipe: https://www.remotion.dev/docs/license/pricing.
```sh
npm install
npm run test
npm run studio
npm run render:still
npm run render:smoke
npm run render:pilot
npm run qa:pilot
```
O piloto HybridPilot é uma demonstração de 8 s, 1080×1920, 30 fps, sem narração ou texto por padrão. Render smoke = primeiros 30 quadros em meia escala, não valida vídeo completo. A primeira execução do GitHub Actions instalou npm e passou os testes Node, mas falhou ao criar contexto WebGL com --gl=angle. A correção --gl=swangle foi validada no run 47705557626: instalação, testes, still, MP4 H.264 de 1s (540×960, 30 fps), 30 quadros decodificados, zero quadros uniformes. Artefato 16010818399 recuperado pelo conector GitHub e MP4 extraído no ambiente do chat, confirmado por ffprobe. Não equivale a aprovação artística ou validação dos 240 quadros do piloto completo. Não alegar execução bem-sucedida sem evidência. Após instalar, verificar dependências e rodar todos os comandos. Se ocorrer bloqueio, corrigir ambiente/engine, registrar estado; não trocar tecnologia.

## Render na nuvem (obrigatório para produção pelo ChatGPT)
O agente envia código ao repositório e usa [GitHub Actions](../.github/workflows/production-smoke.yml) para teste de render sem instalar no computador do usuário. Verificar o run associado ao commit, logs, conclusão, artefatos e relatório de pixels. Recuperar o MP4 do artefato quando disponível. Caminho comprovado: download do artefato ZIP pelo conector GitHub, extração segura do MP4 no ambiente do chat, ffprobe, entrega do arquivo MP4 ao usuário. O usuário não baixa o repositório nem instala npm. Workflow também configurado para upload-artifact@v7 archive:false de MP4 individual (confirmado no run 47705718629); pode entregar link autenticado do artefato. Nunca declarar entrega direta sem confirmar acesso aos bytes ou existência do link. Não publicar mídia privada, narração ou vídeos inéditos como releases públicas sem autorização explícita. **Novos vídeos não usam o workflow do piloto.** Seguir [protocolo de render na nuvem](cloud-render.md): registrar composição exclusiva e atualizar production/render-request.json no último commit. O workflow render-production.yml executa a composição solicitada integralmente. O smoke permanece regressão do piloto. O agente deve consultar o run associado ao commit que disparou o render, não presumir conclusão. Referência backend: https://www.remotion.dev/docs/gl-options.

## Contrato de produção
1. Ler briefing e fixar versão do repositório e dependências. Roteiro e áudio real fornecido definem tempo; não criar áudio sem autorização.
2. Storyboard → beats → shots com IDs e intervalos [start,end), fps, resolução, intenção, cena, câmera, luz, estados, personagem, ação, contatos, legenda. Uma composição por entrega/parte; globalOffset preserva continuidade. Validar cobertura integral.
3. Construir mundo Three.js com grupos hierárquicos, dimensões em metros lógicos, pivôs e âncoras. Coordenadas oficiais Three: mão direita, Y para cima, câmera olha -Z local. Adaptador reflete X dos layouts antigos e inverte winding; não aplicar duas vezes. Não importar compositor.mjs. Os layouts antigos são dados de referência convertidos para BufferGeometry.
4. Criar personagem 2D articulado conforme [rig](character-rig.md); geometria planar ou sprites alfa no mesmo espaço do mundo. Controle explícito de facing, profundidade, sombras, contato, identidade e câmera. Cenas com giro de câmera grande exigem poses laterais/traseiras; billboard não substitui desenho de ângulos.
5. Planejar iluminação direcional/principal, fill hemisférica, luzes locais, materiais com UVs coerentes, textura sRGB para cor e linear para dados; sombras em superfícies com castShadow/receiveShadow, frustum e bias calibrados por plano. Evitar sombras serrilhadas, acne, peter-panning e z-fighting. Não alegar reflexos, AO ou DOF se não implementados no plano.
6. Montar ThreeCanvas com dimensões da composição; derivar posições, expressões, partículas, luz e câmera de useCurrentFrame() e fps. Não usar relógio, requestAnimationFrame, Math.random sem seed, física acumulativa ou useFrame para dirigir animações. Se precisar simulação, pré-calcular estados determinísticos e indexar por frame. Recursos externos devem ser locais/autorizados, aguardar carregamento com mecanismo Remotion e falhar explicitamente. Sem rede durante render.
7. Legendas, áudio e grafismos de tela ficam fora do canvas; usar Sequence com duração real. Se Sequence dentro do ThreeCanvas, layout="none". Não inventar timings de fala. Safe area definida por composição, tipografia legível.
8. Preview em Studio; renderizar stills de pontos críticos e smoke; revisar em resolução final. Render MP4 H.264 por Remotion. No GitHub Actions sem GPU, usar --gl=swangle (SwiftShader via ANGLE); --gl=angle apenas em ambiente local com GPU compatível. Não reduzir qualidade final para mascarar falha de backend. Controlar concorrência, memória, textura, shadow map e draw calls. Limpar recursos Three em desmontagem. Fixar versão navegador/backend para produção reproduzível. Não prometer desempenho sem benchmark.
9. Auditor: validar mídia e logs, derivar caixas/âncoras realmente projetadas via matrizes world/camera e Box3 ou pontos do rig (não inventar z para objetos com oclusão parcial), executar Visual QA + inspeção visual. Renderizar novamente após correções, preservar V1. O piloto ainda não exporta scene-metadata.json completo; implementar instrumentação por produção antes da aprovação final.

## Qualidade e acabamento
Preservar um mundo persistente e iluminação espacial; usar instâncias para vegetação e elementos repetidos, materiais reaproveitados, geometria original detalhada quando próxima. Não usar presets como cena pronta em todas as histórias. Uma referência V6 deve orientar a silhueta real de cada novo rig; piloto é apenas um rig original de demonstração, não conversão automática de todos os 594 assets. Comparar poses, cenário e sombras com os vídeos autorizados. O compositor atual não implementa ray tracing, GI, AO físico, reflexos reais, física automática ou conversão integral do atlas. Essas técnicas são opcionais de evolução, não requisitos fictícios.

## Referências oficiais
https://www.remotion.dev/docs/three
https://www.remotion.dev/docs/three-canvas
https://www.remotion.dev/docs/gl-options
https://threejs.org/docs/

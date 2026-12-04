# Animation Asset Lab
Biblioteca inicial de protótipos originais para storytelling animado, inspirada na linguagem de personagens simples e ambientes com profundidade. Não é uma extração dos modelos do Ricks Clips.

## Rodar
```sh
python -m http.server 8000
```
Abra http://localhost:8000. Não há dependências JavaScript. A galeria permite combinar opções, animar, pausar, sortear e exportar presets JSON e SVG estático.

## Catálogo v0.1
- characters: 4
- clothes: 9
- accessories: 7
- emotions: 12
- motions: 14
- scenes: 10
- props: 16
- cameras: 6
- lighting: 4
- effects: 5
Total: 87 opções (incluindo estados sem acessório, objeto ou efeito).

## Estrutura
- library/catalog.mjs: IDs, nomes, cores e proveniência.
- library/character.mjs: personagem paramétrico, roupas, acessórios, expressões.
- library/motion.mjs: poses procedurais e câmera.
- library/world.mjs: cenários, objetos, efeitos.
- library/render.mjs: composição SVG em tempo real.
- gallery.mjs / index.html: laboratório visual.
- scripts/extract_frames.py: extração de frames e timestamps de vídeo local.
- references/: análise rastreável; primeiro Short ainda sem acesso a frames.
- docs/asset-pipeline.md: processo de ingestão e expansão.

## Testes
`node --test tests/library.test.mjs` (Node 18+). Não requer npm install.

## Escopo
SVG 2.5D procedural, não modelos 3D reais nem reprodução fiel de vídeo de terceiro. Sem captura de áudio ou exportação MP4 nesta versão. O pacote espacial é original e provisório, baseado no tema do título. O vídeo específico aguarda MP4 autorizado para análise visual.

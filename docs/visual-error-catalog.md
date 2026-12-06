# Catálogo de defeitos visuais — taxonomia
P0 crítico (arquivo inválido, corrupção, cobertura incompleta); P1 grave (informação/continuidade comprometida); P2 moderado (movimento/composição); P3 refinamento. Classificação computacional é hipótese até revisão. Registrar quadro inicial/final exclusivo, plano, IDs, evidência real, causa, gravidade e decisão.

| Defeito | Detecção v1 | Correção típica |
|---|---|---|
| FRAME_SCHEMA / ELEMENT_SCHEMA / CONTACT_SCHEMA | dados inválidos | consertar exportação e transformações, não preencher com números falsos |
| FRAME_COUNT / FRAME_COVERAGE / EMPTY_METADATA | cobertura/visibilidade | revisar duração, loops, compositor e render |
| MISSING_ELEMENT | expected ausente/invisível | revisar estado, IDs, keyframes, opacidade |
| CLIPPING | caixa fora do viewport | ajustar composição/câmera/overscan; preservar close intencional |
| UNSAFE_TEXT | caixa fora da região de UI | reposicionar legenda/texto, rever tipografia |
| OCCLUSION / LAYER_AMBIGUITY | zona protegida × frente | ajustar z, posição, enquadramento ou máscara; conferir pixels |
| DEPTH_ORDER / DEPTH_MISSING | relação declarada | restaurar ordem de desenho, pivô/oclusão |
| ANCHOR_GAP / CONTACT_MISSING | pontos separados | fixar prop à mão, pé ao piso, sombra ao objeto; corrigir rig |
| POSITION_JUMP / SCALE_JUMP | delta entre frames no mesmo shot | corrigir easing, estado, câmera, keyframes |
| IDENTITY_CHANGE | token de identidade diferente | restaurar roupa, cor, proporções ou estado previsto |
| PIXEL_UNIFORM / DECODE_FAIL | scan de MP4 | verificar quadro real; corrigir render, não suprimir fades legítimos |
| ANATOMY / FOOT_SLIDE / JITTER | inspeção temporal visual | corrigir juntas, contatos, poses e curvas |
| LIGHT / SHADOW / PERSPECTIVE | análise artística | unificar fonte de luz, chão, ângulos, escala |
| COMPOSITION / DENSITY / READABILITY | análise de imagem e narrativa | reorganizar foco, diminuir concorrência, ajustar ritmo |
| SYNC / CAPTION / CONTINUITY | áudio, storyboard, fronteiras | alinhar fala real, ações, texto e estado entre partes |

V1 não possui segmentação de pixels, detector de pose, avaliação automática de estética ou sincronização semântica. Não declarar essas capacidades como implementadas. Uma sobreposição de caixas não é prova de erro. Sobreposição autorizada deve ter intenção específica e ser revisada no render.

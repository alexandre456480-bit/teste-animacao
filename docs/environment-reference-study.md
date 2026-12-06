# Estudo de referência — ambientes híbridos
Fonte: três MP4 disponibilizados no projeto Teste Animações; mídias e quadros não são copiados para o Git público. Análise anterior do Treinador Master: comparação computacional de todos os quadros decodificados e inspeção visual de amostras próximas a mudanças e distribuídas no tempo. Metadados conferidos novamente por ffprobe e contagens do manifesto local. Os candidatos de corte são diferenças de imagem, não cortes semanticamente confirmados.

| Arquivo | Tema | Resolução/FPS | Quadros | Amostras | Candidatos |
|---|---|---|---:|---:|---:|
| Download (4).mp4 | Escritório | 576×1024 / 30 | 1935 | 126 | 30 |
| Download (5).mp4 | Velho Oeste | 576×1024 / 30 | 1682 | 104 | 23 |
| Download (6).mp4 | Estrada | 576×1024 / 30 | 1903 | 144 | 40 |
| Total | 184 s | | 5520 | 374 | 93 |

Não foi realizada interpretação semântica individual dos 5520 quadros. Não é possível determinar software, geometria original ou método de render a partir do MP4.

## Observações visuais aproximadas da análise anterior
- Escritório (0–13s): mesa e botão em primeiro plano, arquitetura com teto/piso/paredes, móveis, luz quente; (36–39s) exterior/interior; (49–60s) ambiente noturno azulado e iluminação localizada.
- Velho Oeste (0–13s): rua convergente, fachadas, sombras; (17–25s) elementos próximos da câmera e volumes de madeira; (26–36s) luz dourada e sombras alongadas; (37–43s) interior com iluminação quente.
- Estrada (0–9s): vegetação, textura, sombra, vista aérea e horizonte; (10–27s) integração de árvore, veículos e personagens, cabine; (44–59s) chuva, neblina, faróis e visibilidade variável.

## Decisões do projeto (inferências artísticas, não extração)
Adotar contraste entre personagem 2D simples e mundo volumétrico original. Perspectiva espacial, materiais localizados, sombras projetadas e de contato, câmera e clima persistente. Construir geometria/presets originais independentes; não reproduzir cenas, assets ou layout de terceiros. Registrar os limites do compositor e usar solução adequada à complexidade. Ver [direção de ambientes](environment-direction.md).

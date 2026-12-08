# Treino do Mestre Ronin — demonstrações em pixel art

Cada exercício ganha dois quadros do Mestre Ronin: **início** e **fim** do movimento.

## Como incluir um exercício

**Pelo console (recomendado):** entre como admin em `/console/`, menu **Artes Ronin** (`#/admin/artes`). Escolha o exercício, envie uma imagem vertical com início/fim ou dois arquivos separados, e clique em **Salvar no app**. A API grava `public/assets/mestre/<id>-{1,2}.webp` e atualiza `manifest.json`; o app do aluno passa a mostrar pixel art no card.

**Manual:**
1. Gere a arte de 2 painéis (início em cima, fim embaixo) com o prompt-base abaixo.
2. Salve os dois quadros, sem a seta, em `public/assets/mestre/<id>-1.webp` e `<id>-2.webp` (480 px de largura, horizontal).
3. Inclua o id em `public/assets/mestre/manifest.json` (ou use o console). O `app.js` carrega essa lista automaticamente.

## Prompt-base
> Pixel art 16-bit, estilo arcade de luta. O mesmo personagem da imagem de referência: guerreiro ronin jovem, cabelo castanho espetado, faixa vermelha na testa com pontas longas ao vento, regata preta de artes marciais, faixa vermelha na cintura, calça preta, canelas enfaixadas em azul-escuro, punhos com bandagem branca, descalço. Cenário fixo: varanda de madeira de um dojo à noite, lanterna laranja à esquerda, bandeira com shuriken, cidade e pagode ao fundo, lua cheia, folhas vermelhas. Vista lateral, corpo inteiro visível, mesma câmera nos dois painéis. Painel de cima: **início do movimento de {EXERCÍCIO}** ({DESCRIÇÃO DO INÍCIO}). Painel de baixo: **fim do movimento** ({DESCRIÇÃO DO FIM}). Execução tecnicamente correta: {PONTOS DE TÉCNICA}. Sem texto, sem logotipo.

Use a primeira arte (Apoio na caixa) como imagem de referência em todas as gerações. Equipamentos: halteres pretos pequenos, barra fixa de metal presa ao beiral do dojo, caixa preta com cantoneiras, tapete simples.

## Já feito
- Apoio na caixa (`xt-apoio-caixa`)
- Tríceps no banco ou cadeira (`xt-triceps-cadeira`)
- Elevação lateral em uma perna (`xt-lateral-ombro-uma-perna`) — arte em afundo + lateral
- Flexão plantar / panturrilha (`xt-flexao-plantar`)
- Remada em prancha (`xt-remada-prancha`)
- Bíceps em passada (`xt-biceps-passada`)

## Sem nenhuma mídia (76), por ordem de uso nas 21 fichas
| Exercício | Arquivo (id) | Equipamento | Fichas |
|---|---|---|---|
| Bíceps + abre/fecha | `xt-biceps-abre-fecha` | halter | 4 |
| Flexão plantar (panturrilha) | `xt-flexao-plantar` | corpo | 3 |
| Voador invertido em passada | `xt-voador-invertido-passada` | halter | 3 |
| Abs oblíquos | `xt-abs-obliquos` | corpo | 3 |
| Polichinelo com elevação de braços | `xt-polichinelo-elevacao` | corpo | 3 |
| Abs curto | `xt-abs-curto` | corpo | 3 |
| Corrida em passada com halteres | `xt-corrida-passada-halteres` | halter | 3 |
| Remada em prancha | `xt-remada-prancha` | halter | 2 |
| Barra com pulo | `xt-barra-pulo` | barra | 2 |
| Agachamento + pressão de ombro | `xt-agachamento-pressao-ombro` | halter | 2 |
| Abs rema rema | `xt-abs-rema-rema` | corpo | 2 |
| Flexão plantar com halteres | `xt-flexao-plantar-halteres` | halter | 2 |
| Tríceps coice | `xt-triceps-coice` | halter | 2 |
| Corrida no lugar | `xt-corrida-lugar` | corpo | 2 |
| 1-2-3 joelho | `xt-123-joelho` | corpo | 2 |
| Tríceps na barra | `xt-triceps-barra` | barra | 2 |
| Abs pé na barra | `xt-abs-pe-barra` | barra | 2 |
| Passada capoeira com halteres | `xt-passada-capoeira-halteres` | halter | 2 |
| Bíceps com halteres xtreme | `xt-biceps-xtreme` | halter | 2 |
| Bíceps isométrico | `xt-biceps-isometrico` | halter | 2 |
| Swing com halteres | `xt-swing-halteres` | halter | 2 |
| Apoio curto (meia amplitude) | `xt-apoio-curto` | corpo | 2 |
| Barra estática em L | `xt-barra-estatica-l` | barra | 2 |
| Apoio tríceps | `xt-apoio-triceps` | corpo | 2 |
| Tríceps na caixa com a perna estendida | `xt-triceps-caixa-perna-estendida` | caixa | 1 |
| Bíceps em passada | `xt-biceps-passada` | halter | 1 |
| Elevação lateral em uma perna | `xt-lateral-ombro-uma-perna` | halter | 1 |
| Levantamento turco | `xt-levantamento-turco` | halter | 1 |
| Elevação frontal sentado | `xt-frontal-ombro-sentado` | halter | 1 |
| Agachamento com halteres | `xt-agachamento-halteres` | halter | 1 |
| Agachamento sumô + remada alta | `xt-sumo-remada-alta` | halter | 1 |
| Abs power (na barra) | `xt-abs-power` | barra | 1 |
| Apoio nos halteres | `xt-apoio-halteres` | halter | 1 |
| Bíceps martelo em passada | `xt-biceps-martelo-passada` | halter | 1 |
| Flexão plantar em uma perna com halteres | `xt-flexao-plantar-uma-perna` | halter | 1 |
| Prancha crunch | `xt-prancha-crunch` | corpo | 1 |
| Passada plyo alternada | `xt-passada-plyo` | corpo | 1 |
| Remada + passada plyo alternada | `xt-remada-passada-plyo` | halter | 1 |
| Tapa no peito horizontal | `xt-tapa-peito-horizontal` | corpo | 1 |
| Pull over com halter | `xt-pull-over` | halter | 1 |
| Pull over na barra | `xt-pull-over-barra` | barra | 1 |
| 100 em passada | `xt-100-em-passada` | halter | 1 |
| Remada alta + elevação lateral | `xt-remada-alta-lateral` | halter | 1 |
| Agachamento com salto com peso | `xt-agachamento-salto-peso` | halter | 1 |
| Agachamento baixo com halter | `xt-agachamento-baixo-halter` | halter | 1 |
| Agachamento com salto adutor | `xt-agachamento-salto-adutor` | corpo | 1 |
| Agachamento sumô com halteres | `xt-agachamento-sumo-halteres` | halter | 1 |
| Apoio com mão invertida | `xt-apoio-mao-invertida` | corpo | 1 |
| Supino em prancha invertida | `xt-supino-prancha-invertida` | halter | 1 |
| Crucifixo em prancha invertida | `xt-crucifixo-prancha-invertida` | halter | 1 |
| Chute por dentro em prancha | `xt-chute-dentro-prancha` | corpo | 1 |
| Discuss (arremesso) | `xt-discuss` | halter | 1 |
| Joelho por fora em prancha | `xt-joelho-fora-prancha` | corpo | 1 |
| Salto power (tapa no joelho) | `xt-salto-power` | corpo | 1 |
| Tapa no pé em prancha | `xt-tapa-pe-prancha` | corpo | 1 |
| Apoio superman | `xt-apoio-superman` | corpo | 1 |
| Abs borboleta | `xt-abs-borboleta` | corpo | 1 |
| Andar na parede em bananeira | `xt-andar-parede-bananeira` | corpo | 1 |
| Bananeira (parada de mão na parede) | `xt-bananeira` | corpo | 1 |
| Salto na ponta dos pés | `xt-salto-ponta-pes` | corpo | 1 |
| Salto com um pé | `xt-salto-um-pe` | corpo | 1 |
| Prancha abre/fecha | `xt-prancha-abre-fecha` | corpo | 1 |
| Prancha goofy/regular | `xt-prancha-goofy` | corpo | 1 |
| Salto horizontal | `xt-salto-horizontal` | corpo | 1 |
| Paralela estática | `xt-paralela-estatica` | paralela | 1 |
| Barra mão virada e junta (excêntrica) | `xt-barra-supinada-fechada` | barra | 1 |
| Abs com halteres | `xt-abs-halteres` | halter | 1 |
| Passada alternada com giro de tronco | `xt-passada-giro-tronco` | halter | 1 |
| Abs giro russo | `xt-abs-giro-russo` | corpo | 1 |
| Prancha muay thai | `xt-prancha-muay-thai` | corpo | 1 |
| Snatch com halter | `xt-snatch` | halter | 1 |
| Abs soco alternado | `xt-abs-soco-alternado` | corpo | 1 |
| Passada + joelho alto | `xt-passada-joelho-alto` | corpo | 1 |
| Passada plyo no banco | `xt-passada-plyo-banco` | caixa | 1 |
| Elevação de quadril | `xt-elevacao-quadril` | corpo | 1 |
| Salto na caixa | `xt-salto-caixa` | caixa | 1 |

## Com animação 3D provisória (26) — trocar depois
| Exercício | Arquivo (id) | Equipamento | Fichas |
|---|---|---|---|
| Apoio regular (flexão) | `xt-apoio-regular` | corpo | 4 |
| Remada com halteres | `xt-remada-halteres` | halter | 4 |
| Barra (pull-up) | `xt-barra` | barra | 4 |
| Agachamento | `xt-agachamento` | corpo | 3 |
| Abs crunch | `xt-abs-crunch` | corpo | 3 |
| Passada com halteres | `xt-passada-halteres` | halter | 2 |
| Polichinelo | `xt-polichinelo` | corpo | 2 |
| Abs tapa no pé | `xt-abs-tapa-pe` | corpo | 2 |
| Tríceps na paralela | `xt-triceps-paralela` | paralela | 2 |
| Agachamento com salto | `xt-agachamento-salto` | corpo | 2 |
| Joelho alto | `xt-joelho-alto` | corpo | 2 |
| Apoio com bananeira (parede) | `xt-apoio-bananeira` | corpo | 2 |
| Apoio quadril alto (pike) | `xt-apoio-quadril-alto` | corpo | 2 |
| Tríceps testa | `xt-triceps-testa` | halter | 1 |
| Joelho no cotovelo em prancha | `xt-joelho-cotovelo-prancha` | corpo | 1 |
| Apoio declinado | `xt-apoio-declinado` | corpo | 1 |
| Prancha estática | `xt-prancha-estatica` | corpo | 1 |
| Prancha lateral | `xt-prancha-lateral` | corpo | 1 |
| Apoio diamante | `xt-apoio-diamante` | corpo | 1 |
| Apoio plyo (explosivo) | `xt-apoio-plyo` | corpo | 1 |
| Burpee | `xt-burpee` | corpo | 1 |
| Corrida em prancha (mountain climber) | `xt-corrida-prancha` | corpo | 1 |
| Barra isométrica | `xt-barra-isometrica` | barra | 1 |
| Tríceps no banco ou cadeira | `xt-triceps-cadeira` | corpo | 1 |
| Supino com halteres (no chão) | `xt-supino-halteres` | halter | 1 |
| Stiff com halteres | `xt-stiff` | halter | 1 |

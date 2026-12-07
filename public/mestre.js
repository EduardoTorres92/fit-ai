/* FIT.AI — Treino do Mestre Ronin: as 21 fichas do treinador, em ordem (3 por semana, 7 semanas).
   Cada treino tem ciclos ({ voltas, descanso no fim da volta em s, ex }); cada exercício usa um id de public/xtreme.js.
   Um id aparece uma vez por treino (onde o treinador repetia, entrou uma variação parecida). O app monta o plano
   sem IA: nível (voltas e repetições) e troca do que a pessoa não tem (ver mestrePlano em app.js). */
(function (g) {
  g.FITAI_MESTRE = [
    { n: 1, titulo: "Peito e Tríceps", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-caixa","reps":"10"}, {"id":"xt-triceps-caixa-perna-estendida","reps":"20"}, {"id":"xt-agachamento","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-regular","reps":"10"}, {"id":"xt-triceps-testa","reps":"20"}, {"id":"xt-passada-halteres","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-abs-crunch","reps":"50"}, {"id":"xt-flexao-plantar","reps":"50"}] },
    ] },
    { n: 2, titulo: "Costas e Bíceps", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-biceps-passada","reps":"10","obs":"por perna"}, {"id":"xt-remada-prancha","reps":"20"}, {"id":"xt-voador-invertido-passada","reps":"15","obs":"por perna"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-barra-pulo","reps":"10"}, {"id":"xt-biceps-abre-fecha","reps":"20"}, {"id":"xt-remada-halteres","reps":"10","obs":"por lado"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-abs-obliquos","reps":"50"}, {"id":"xt-joelho-cotovelo-prancha","reps":"50"}] },
    ] },
    { n: 3, titulo: "Ombro", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-lateral-ombro-uma-perna","reps":"15","obs":"por perna"}, {"id":"xt-levantamento-turco","reps":"20"}, {"id":"xt-polichinelo","reps":"30"}, {"id":"xt-agachamento-pressao-ombro","reps":"20"}, {"id":"xt-abs-rema-rema","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-frontal-ombro-sentado","reps":"30"}, {"id":"xt-agachamento-halteres","reps":"20"}, {"id":"xt-polichinelo-elevacao","reps":"30"}, {"id":"xt-sumo-remada-alta","reps":"20"}, {"id":"xt-abs-power","reps":"30"}] },
    ] },
    { n: 4, titulo: "Bíceps e Panturrilha", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-halteres","reps":"20"}, {"id":"xt-biceps-abre-fecha","reps":"20"}, {"id":"xt-flexao-plantar-halteres","reps":"30"}, {"id":"xt-abs-obliquos","reps":"50"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-declinado","reps":"20"}, {"id":"xt-biceps-martelo-passada","reps":"20"}, {"id":"xt-flexao-plantar-uma-perna","reps":"15","obs":"por perna"}, {"id":"xt-prancha-crunch","reps":"50"}, {"id":"xt-abs-crunch","reps":"50"}] },
    ] },
    { n: 5, titulo: "Costas, Tríceps, Perna e Abdominal", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-barra","reps":"10"}, {"id":"xt-triceps-coice","reps":"20"}, {"id":"xt-passada-plyo","reps":"30"}, {"id":"xt-abs-tapa-pe","reps":"40"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-remada-halteres","reps":"10","obs":"por lado"}, {"id":"xt-triceps-paralela","reps":"20"}, {"id":"xt-agachamento-salto","reps":"30"}, {"id":"xt-abs-curto","reps":"40"}] },
    ] },
    { n: 6, titulo: "HIIT Abdominal", ciclos: [
      { voltas: 5, descanso: 90, ex: [{"id":"xt-joelho-alto","reps":"30 s"}, {"id":"xt-prancha-estatica","reps":"30 s"}, {"id":"xt-corrida-lugar","reps":"30 s"}, {"id":"xt-prancha-lateral","reps":"30 s","obs":"direita e esquerda"}, {"id":"xt-polichinelo-elevacao","reps":"30 s"}, {"id":"xt-123-joelho","reps":"30 s"}] },
    ] },
    { n: 7, titulo: "Costas", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-barra","reps":"máx"}, {"id":"xt-triceps-barra","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-remada-passada-plyo","reps":"máx"}, {"id":"xt-tapa-peito-horizontal","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-corrida-passada-halteres","reps":"máx"}, {"id":"xt-pull-over","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-remada-halteres","reps":"máx"}, {"id":"xt-abs-pe-barra","reps":"máx"}] },
    ] },
    { n: 8, titulo: "Ombro e Costas", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-bananeira","reps":"máx"}, {"id":"xt-pull-over-barra","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-quadril-alto","reps":"máx"}, {"id":"xt-100-em-passada","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-remada-alta-lateral","reps":"máx"}, {"id":"xt-voador-invertido-passada","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-abs-curto","reps":"máx"}] },
    ] },
    { n: 9, titulo: "Perna e Abdominal", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-agachamento-salto-peso","reps":"10"}, {"id":"xt-agachamento-baixo-halter","reps":"30"}, {"id":"xt-abs-crunch","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-passada-capoeira-halteres","reps":"10","obs":"por perna"}, {"id":"xt-corrida-passada-halteres","reps":"30"}, {"id":"xt-abs-obliquos","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-agachamento-salto-adutor","reps":"10"}, {"id":"xt-agachamento-sumo-halteres","reps":"30"}, {"id":"xt-abs-curto","reps":"30"}] },
    ] },
    { n: 10, titulo: "Peito e Bíceps", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-diamante","reps":"máx"}, {"id":"xt-biceps-xtreme","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-mao-invertida","reps":"máx"}, {"id":"xt-biceps-abre-fecha","reps":"máx"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-regular","reps":"máx"}, {"id":"xt-biceps-isometrico","reps":"máx"}] },
    ] },
    { n: 11, titulo: "HIIT", ciclos: [
      { voltas: 4, descanso: 120, ex: [{"id":"xt-corrida-passada-halteres","reps":"20 s","obs":"direito, depois esquerdo","descanso":10}, {"id":"xt-supino-prancha-invertida","reps":"20 s","obs":"direito, esquerdo","descanso":10}, {"id":"xt-123-joelho","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-passada-halteres","reps":"20 s","obs":"soco em passada: direito, depois esquerdo","descanso":10}, {"id":"xt-crucifixo-prancha-invertida","reps":"20 s","obs":"direito, esquerdo","descanso":10}] },
    ] },
    { n: 12, titulo: "Perna e Abdominal", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-swing-halteres","reps":"30"}, {"id":"xt-chute-dentro-prancha","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-discuss","reps":"15","obs":"por lado"}, {"id":"xt-joelho-fora-prancha","reps":"30"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-salto-power","reps":"30","obs":"tapa no joelho"}, {"id":"xt-tapa-pe-prancha","reps":"30"}] },
    ] },
    { n: 13, titulo: "HIIT Peito", ciclos: [
      { voltas: 3, descanso: 120, ex: [{"id":"xt-apoio-superman","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-corrida-lugar","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-apoio-plyo","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-joelho-alto","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-apoio-regular","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-polichinelo","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-apoio-curto","reps":"20 s","obs":"2x seguidas","descanso":10}] },
    ] },
    { n: 14, titulo: "Costas e Abdominal", ciclos: [
      { voltas: 5, descanso: 120, ex: [{"id":"xt-barra","reps":"15"}, {"id":"xt-abs-rema-rema","reps":"50"}, {"id":"xt-remada-halteres","reps":"15"}, {"id":"xt-abs-tapa-pe","reps":"50"}, {"id":"xt-voador-invertido-passada","reps":"15"}, {"id":"xt-abs-borboleta","reps":"50"}] },
    ] },
    { n: 15, titulo: "Ombro e Panturrilha", ciclos: [
      { voltas: 4, descanso: 120, ex: [{"id":"xt-apoio-bananeira","reps":"5"}, {"id":"xt-flexao-plantar","reps":"50"}, {"id":"xt-andar-parede-bananeira","reps":"5"}, {"id":"xt-flexao-plantar-halteres","reps":"25"}, {"id":"xt-bananeira","reps":"máx"}, {"id":"xt-salto-ponta-pes","reps":"50"}, {"id":"xt-apoio-quadril-alto","reps":"20"}, {"id":"xt-salto-um-pe","reps":"20","obs":"por pé"}] },
    ] },
    { n: 16, titulo: "HIIT Perna e Abdominal", ciclos: [
      { voltas: 4, descanso: 120, ex: [{"id":"xt-burpee","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-prancha-abre-fecha","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-agachamento-salto","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-prancha-goofy","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-salto-horizontal","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-corrida-prancha","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-agachamento","reps":"20 s","obs":"2x seguidas","descanso":10}] },
    ] },
    { n: 17, titulo: "Costas, Peito e Tríceps", ciclos: [
      { voltas: 4, descanso: 30, ex: [{"id":"xt-barra-isometrica","reps":"máx"}, {"id":"xt-paralela-estatica","reps":"máx"}] },
      { voltas: 4, descanso: 30, ex: [{"id":"xt-barra-estatica-l","reps":"máx","obs":"isometria na barra"}, {"id":"xt-triceps-paralela","reps":"20"}] },
      { voltas: 4, descanso: 30, ex: [{"id":"xt-barra","reps":"20"}, {"id":"xt-apoio-triceps","reps":"máx"}] },
      { voltas: 1, descanso: 30, ex: [{"id":"xt-barra-pulo","reps":"10→1","obs":"escada 10, 9, 8 … 1, alternando com o tríceps"}, {"id":"xt-triceps-cadeira","reps":"10→1","obs":"escada, alternando com a barra"}] },
    ] },
    { n: 18, titulo: "Bíceps e Tríceps", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-barra-estatica-l","reps":"20 s"}, {"id":"xt-apoio-triceps","reps":"20"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-barra-supinada-fechada","reps":"10","obs":"excêntrica: desça devagar"}, {"id":"xt-triceps-barra","reps":"10","obs":"excêntrica: desça devagar"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-abs-pe-barra","reps":"20"}, {"id":"xt-triceps-coice","reps":"20"}] },
    ] },
    { n: 19, titulo: "Peito e Bíceps", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-biceps-abre-fecha","reps":"10"}, {"id":"xt-supino-halteres","reps":"10"}, {"id":"xt-swing-halteres","reps":"20"}, {"id":"xt-abs-halteres","reps":"20"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-apoio-regular","reps":"20"}, {"id":"xt-apoio-curto","reps":"máx"}, {"id":"xt-passada-giro-tronco","reps":"30"}, {"id":"xt-biceps-xtreme","reps":"20","obs":"por braço"}, {"id":"xt-biceps-isometrico","reps":"máx"}] },
    ] },
    { n: 20, titulo: "HIIT", ciclos: [
      { voltas: 4, descanso: 120, ex: [{"id":"xt-remada-prancha","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-agachamento-pressao-ombro","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-abs-giro-russo","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-polichinelo-elevacao","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-prancha-muay-thai","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-snatch","reps":"20 s","obs":"2x seguidas","descanso":10}, {"id":"xt-abs-soco-alternado","reps":"20 s","obs":"2x seguidas","descanso":10}] },
    ] },
    { n: 21, titulo: "Perna", ciclos: [
      { voltas: 4, descanso: 60, ex: [{"id":"xt-passada-joelho-alto","reps":"12","obs":"por perna"}, {"id":"xt-stiff","reps":"50"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-passada-plyo-banco","reps":"12","obs":"por perna"}, {"id":"xt-flexao-plantar","reps":"50"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-passada-capoeira-halteres","reps":"12","obs":"por perna"}, {"id":"xt-elevacao-quadril","reps":"50"}] },
      { voltas: 4, descanso: 60, ex: [{"id":"xt-salto-caixa","reps":"20"}, {"id":"xt-agachamento","reps":"50"}] },
    ] },
  ];
})(typeof window !== "undefined" ? window : globalThis);

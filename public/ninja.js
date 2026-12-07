/* FIT.AI — Caminho do Ninja: HIIT em casa, sem vídeo. Cada sessão é tocada pelo player do app (cronômetro por
   exercício, a animação de execução troca sozinha, bip e vibração na virada, pausas para água e o botão de Max Out).
   As sessões são nossas: seguem formatos comuns de HIIT (circuitos de 30 s em rodadas, Tabata 20/10, 45/15 e
   blocos de 1 min), com a ordem e os exercícios montados aqui. Calendário de 8 semanas, 6 dias por semana,
   com abdômen como missão extra em alguns dias.
   Movimento sem animação (anim: null) mostra só o nome, a dica e o tempo: as animações vão sendo completadas.
   Mesmo formato dos programas em vídeo (insanity.js): videos = sessões, semanas = calendário. */
window.FITAI_NINJA = (() => {
  // ---------- Movimentos: id → [nome, animação em assets/anim (sem extensão) ou null, dica] ----------
  const M = {
    // Cardio e aquecimento
    pol: ["Polichinelo", "cal-polichinelo", "Aterrisse na ponta dos pés, joelhos soltos."],
    pcr: ["Polichinelo cruzado", null, "Cruze braços e pernas na frente a cada salto, alternando quem vai na frente."],
    ski: ["Skipping", "cal-skipping", "Joelhos na altura do quadril, braços acompanhando."],
    pnb: ["Pé na bunda", "cal-pe-na-bunda", "Calcanhar no glúteo, tronco em pé."],
    cor: ["Corda imaginária", "cal-false-rope", "Saltos curtos na ponta dos pés girando os punhos."],
    ces: ["Corrida no lugar", "corr-corrida-estacionaria", "Na ponta dos pés, no ritmo mais rápido que aguentar."],
    lat: ["Deslocamento lateral", "cal-deslocamento-lateral", "Base baixa, passos rápidos, sem cruzar os pés."],
    pas: ["Passada lateral", "cal-passada-lateral", "Desça num lado com o quadril para trás e volte ao centro."],
    cam: ["Inchworm (caminhada até a prancha)", "cal-caminhada-pike", "Mãos ao chão, caminhe até a prancha e volte."],
    gir: ["Giro de tronco em pé", null, "Bola imaginária nas mãos, gire de um lado ao outro com o abdômen firme."],
    spt: ["Sprint com toque no chão", null, "Corra parado e, no comando, agache tocando o chão e volte a correr."],
    pat: ["Patinador", null, "Salto lateral de uma perna para a outra, tocando a mão no chão por fora."],
    bar: ["Saltos de barreira", null, "Salte de lado sobre uma barreira imaginária, joelhos altos."],
    // Pernas e pliometria
    agc: ["Agachamento", "cal-agachamento", "Quadril para trás, peito aberto, desça até a coxa paralela."],
    ags: ["Agachamento com salto", "cal-agachamento-salto", "Desça e exploda. Aterrisse macio, já descendo."],
    agi: ["Agachamento isométrico", "cal-agachamento-isometrico", "Segure embaixo, coxas paralelas, joelhos alinhados aos pés."],
    akc: ["Agachamento com chute", "cal-agachamento-chute", "Sobe do agachamento chutando à frente, alterne as pernas."],
    agr: ["Agachamento cruzado", "cal-agachamento-reverencia", "Perna para trás cruzando, como numa reverência; alterne."],
    afe: ["Afundo com joelho alto", "cal-afundo-elevacao", "Do afundo, suba trazendo o joelho de trás à frente."],
    afs: ["Afundo saltando", "cal-afundo-saltando", "Troque as pernas no ar, joelho de trás quase no chão."],
    afx: ["Afundo explosivo", "cal-afundo-explosivo", "Afundo com impulso forte na subida, tronco reto."],
    sfr: ["Salto à frente", "cal-salto-frontal", "Salte longe, aterrisse agachado, volte andando."],
    tuk: ["Salto grupado", null, "Salte levando os joelhos ao peito. Aterrisse macio."],
    pjp: ["Salto com tapa no joelho", null, "Salte alto e bata as mãos nos joelhos no ar."],
    sap: ["Salto do sapo", null, "Agachamento bem baixo, salte à frente e volte com pulinhos para trás."],
    pnt: ["Ponte de glúteo", "cal-ponte", "Suba o quadril apertando o glúteo, sem arquear a lombar."],
    // Luta
    jab: ["Jab e direto", null, "Guarda alta, gire o quadril no direto e volte rápido."],
    gan: ["Ganchos alternados", null, "Cotovelo na altura do ombro, gire o tronco e o pé de trás."],
    upc: ["Uppercut alternado", null, "Dobre os joelhos e suba o soco por baixo, girando o quadril."],
    jbk: ["Socos e joelho alto", null, "4 socos rápidos e 4 joelhos altos, sem parar."],
    jdh: ["Joelhada", null, "Puxe as mãos para baixo enquanto sobe o joelho com força. Troque o lado na metade."],
    cfr: ["Chute frontal alternado", null, "Suba o joelho e estique a perna com a ponta do pé para cima."],
    ctr: ["Troca de base com chute", null, "Pequeno salto trocando a perna da frente e chute com a de trás."],
    esq: ["Esquiva com agachamento", null, "Desça em U de um lado ao outro, guarda alta."],
    // Peito, ombros e tríceps
    fla: ["Flexão", "flexao", "Corpo em prancha, desça o peito até perto do chão. Pode apoiar os joelhos."],
    fjo: ["Flexão com joelhos", "cal-flexao-joelhos", "Joelhos no chão, corpo reto do joelho à cabeça."],
    fex: ["Flexão explosiva", "cal-flexao-explosiva", "Empurre forte até as mãos saírem do chão. Pode apoiar os joelhos."],
    fdi: ["Flexão diamante", "cal-flexao-diamante", "Mãos juntas sob o peito, cotovelos rentes ao corpo."],
    fpi: ["Flexão pike", "cal-flexao-pike", "Quadril alto em V invertido, desça a cabeça entre as mãos."],
    fho: ["Flexão com pausa embaixo", "cal-flexao-hold", "Desça devagar e segure perto do chão antes de subir."],
    tri: ["Tríceps na cadeira", "triceps-banco", "Mãos na cadeira, cotovelos para trás, desça até 90°."],
    // Core em prancha
    pra: ["Prancha", "cal-prancha", "Antebraços sob os ombros, glúteo e abdômen contraídos."],
    prl: ["Prancha lateral", "cal-prancha-lateral", "Quadril alto. Troque o lado na metade."],
    pal: ["Prancha com alcance", "cal-prancha-alcance", "Em prancha alta, leve um braço à frente sem girar o quadril."],
    pab: ["Prancha sobe e desce", "cal-prancha-alta-baixa", "Do antebraço para as mãos e de volta, quadril parado."],
    pjc: ["Joelho no cotovelo", "cal-prancha-joelho-cotovelo", "Em prancha alta, joelho ao cotovelo, alternando."],
    pro: ["Prancha com giro de quadril", "cal-prancha-rotacao", "Na prancha baixa, gire o quadril perto do chão de cada lado."],
    pto: ["Prancha com toque no ombro", "cal-prancha-toque-ombro", "Pés afastados, quadril parado."],
    pep: ["Prancha elevando a perna", "cal-prancha-elevacao-perna", "Suba uma perna estendida de cada vez, sem girar."],
    esc: ["Escalador", "cal-mountain-climbers", "Ombros em cima das mãos, joelhos ao peito em ritmo de corrida."],
    pjk: ["Prancha polichinelo", null, "Em prancha alta, abra e feche as pernas com pulinhos."],
    pes: ["Prancha esqui", null, "Em prancha alta, salte os dois pés de um lado ao outro."],
    bur: ["Burpee", "cal-burpee", "Prancha firme, volte os pés e salte com os braços para cima."],
    sup: ["Super-homem", "cal-superman-hold", "De bruços, eleve braços e pernas e segure."],
    // Abdômen no chão
    abs: ["Abdominal", "abdominal-supra", "Enrole o tronco aproximando as costelas do quadril."],
    abi: ["Abdominal infra", "abdominal-infra", "Eleve o quadril trazendo os joelhos ao peito, sem impulso."],
    sdc: ["Abdominal oblíquo", "cal-side-crunch", "Leve o cotovelo em direção ao quadril do mesmo lado."],
    chc: ["Abdominal cadeira", "cal-chair-crunch", "Joelhos a 90° no ar, suba o tronco até eles."],
    sit: ["Sit-up", "cal-sit-up", "Suba até sentar, braços à frente, desça controlando."],
    can: ["Canivete", "cal-canivete", "Suba tronco e pernas juntos e toque as mãos nos pés."],
    toe: ["Toque nos pés", "cal-toe-touches", "Pernas para o alto, suba o tronco tocando as pontas dos pés."],
    bik: ["Abdominal bicicleta", "cal-bike", "Cotovelo ao joelho oposto, alternando, sem puxar o pescoço."],
    lgr: ["Elevação de pernas", "cal-leg-raises", "Lombar colada, suba e desça as pernas estendidas."],
    flu: ["Tesoura", "cal-leg-flutters", "Pernas estendidas e elevadas, movimentos curtos alternados."],
    hol: ["Canoa", "cal-canoa-hold", "Lombar colada, braços e pernas estendidos no ar. Segure."],
    sva: ["Socos sentado em V", null, "Sentado com o tronco inclinado, socos alternados sem apoiar as costas."],
    jpe: ["Joelho ao peito sentado", null, "Sentado, apoie as mãos atrás, estenda e recolha as pernas."],
    // Desaquecimento
    alp: ["Alongamento de posterior", null, "Pernas estendidas, desça o tronco devagar. Respire."],
    alq: ["Alongamento de quadríceps", null, "Segure o pé atrás, joelhos juntos. Troque o lado na metade."],
    alo: ["Abertura de peito e ombros", null, "Mãos entrelaçadas atrás, abra o peito e respire fundo."],
    crc: ["Postura da criança", null, "Sente nos calcanhares, braços à frente, solte a respiração."],
  };

  // ---------- Blocos: { nome, t (trabalho em s), d (pausa entre exercícios), r (rodadas), p (pausa no fim), ex } ----------
  const B = (nome, ex, o = {}) => ({ nome, ex, t: o.t ?? 30, d: o.d ?? 0, r: o.r ?? 1, p: o.p ?? 0, ...(o.dica ? { dica: o.dica } : {}) });
  const aquec = (ex, r = 2) => B("Aquecimento", ex, { r, p: 30 });
  const circ = (n, ex, p = 30) => B(`Circuito ${n}`, ex, { r: 3, p }); // 30 s por movimento, 3 rodadas
  const tab = (n, ex, p = 30) => B(`Bloco ${n}`, ex.flatMap((x) => [x, x]), { t: 20, d: 10, p }); // Tabata: cada um 2x, 20/10
  const i45 = (n, ex, p = 30) => B(`Bloco ${n}`, ex, { t: 45, d: 15, p });
  const pm = (id) => B("Power move", [id], { t: 60, p: 30 });
  const min1 = (nome, ex, p = 0) => B(nome, ex, { t: 60, p });
  const desaq = () => B("Desaquecimento", ["alp", "alq", "alo", "crc"], { t: 40 });

  const SESSOES = {
    // Mês 1
    "nj-teste": { nome: "Teste do Ninja", tipo: "Cardio", mapa: "pernas", musculos: "Quadríceps, glúteos, posteriores, panturrilhas e abdômen",
      desc: "O teste do mês: 5 circuitos de 30 s em 3 rodadas. Marque o Max Out no primeiro momento em que precisar parar.", blocos: [
        aquec(["pol", "ski", "pnb", "lat", "cam"]),
        circ(1, ["ags", "pjc", "jab"]), circ(2, ["akc", "esc", "pjp"]), circ(3, ["afs", "pto", "spt"]),
        circ(4, ["bur", "lat", "pab"]), circ(5, ["sfr", "jbk", "tuk"], 0), desaq()] },
    "nj-tabata-potencia": { nome: "Tabata Potência", tipo: "Tabata", mapa: "pernas", musculos: "Quadríceps, glúteos, posteriores e panturrilhas (saltos), com o core firme",
      desc: "Tabata 20 s forte e 10 s de pausa, cada movimento 2 vezes: pliometria e pernas explosivas.", blocos: [
        aquec(["pol", "pas", "cam", "agr"]),
        tab(1, ["afs", "afx", "akc", "agr"]), tab(2, ["fex", "fjo", "pab", "fho"]), tab(3, ["ags", "pjp", "tuk", "agi"]),
        tab(4, ["esc", "pes", "flu", "hol"], 30), B("Final", ["afs", "pto", "ctr", "ags"], { t: 30 }), desaq()] },
    "nj-intervalos": { nome: "Intervalos do Ninja", tipo: "Cardio", mapa: "pernas", musculos: "Pernas, glúteos e abdômen, com ombros nos movimentos de braço",
      desc: "Circuitos de 30 s em 3 rodadas com pausas curtas para água: suor do começo ao fim.", blocos: [
        aquec(["pol", "cor", "ski", "pcr", "lat"]),
        circ(1, ["pat", "agc", "fla"]), circ(2, ["esq", "cam", "bar"]), circ(3, ["afe", "bur", "ctr"]),
        circ(4, ["pas", "pes", "akc"]), circ(5, ["afs", "spt", "pcr"], 0), desaq()] },
    "nj-tabata-forca": { nome: "Tabata Força", tipo: "Tabata", mapa: "forca", musculos: "Peitoral, ombros, tríceps, quadríceps, glúteos e abdômen",
      desc: "Tabata 20/10 com foco em força com o peso do corpo: flexões, ombros, pernas e core.", blocos: [
        aquec(["pol", "pas", "cam", "gir"]),
        tab(1, ["sap", "bur", "ags", "agi"]), tab(2, ["fla", "fdi", "fho", "fjo"]), tab(3, ["afx", "jdh", "afe", "agr"]),
        tab(4, ["fpi", "pal", "pto", "pab"]), tab(5, ["tri", "pep", "pjc", "esc"], 30),
        B("Desafio final", ["bur", "fla", "spt", "agi"], { t: 30 }), desaq()] },
    "nj-combate-1": { nome: "Combate de Sexta · 1", tipo: "Luta", mapa: "luta", musculos: "Ombros, oblíquos, abdômen, glúteos, quadríceps e panturrilhas",
      desc: "Movimentos de 1 min em sequência, inspirados em luta, com só duas pausas para água.", blocos: [
        aquec(["pol", "jab", "ski", "cor", "esq"]),
        min1("Round 1", ["jab", "jdh", "ctr", "esc", "gir", "gan", "pjc", "akc", "jbk", "tri"], 30),
        min1("Round 2", ["upc", "tuk", "bur", "afe", "sva", "cfr", "pjk", "esq", "pto"], 30),
        min1("Round final", ["afs", "pal", "jab", "ctr"]), desaq()] },
    pulso: { nome: "Pulso", tipo: "Recuperação", mapa: "estabilidade", musculos: "Abdômen, oblíquos, lombar, glúteos e quadríceps, em ritmo moderado",
      desc: "Sábado leve, sem saltos: força em isometria com pequenas repetições e alongamento entre elas.", blocos: [
        B("Aquecimento", ["ski", "pas", "cam"], { t: 45 }),
        B("Pernas", ["agi", "alp", "afe", "alq", "pnt", "agr"], { t: 50 }),
        B("Core e ombros", ["pra", "crc", "pto", "alo", "pab", "sup"], { t: 50 }),
        B("Chão", ["sva", "hol", "prl", "crc"], { t: 50 })] },
    // Mês 2
    "nj-cardio-limite": { nome: "Cardio no Limite", tipo: "Cardio", mapa: "pernas", musculos: "Quadríceps, glúteos, posteriores, panturrilhas e abdômen",
      desc: "Mês 2: circuitos de 2 movimentos de 30 s em 3 rodadas e um power move de 1 min no fim de cada um.", blocos: [
        B("Aquecimento", ["gir", "ski", "cor"], { r: 3 }), pm("pjk"),
        B("Circuito 1", ["afe", "esc"], { r: 3 }), pm("tuk"),
        B("Circuito 2", ["ctr", "pab"], { r: 3 }), pm("jbk"),
        B("Circuito 3", ["gan", "pat"], { r: 3 }), pm("sap"),
        B("Circuito 4", ["ski", "pjc"], { r: 3 }), B("Power move final", ["bur"], { t: 60 }), desaq()] },
    "nj-potencia-limite": { nome: "Potência no Limite", tipo: "Potência", mapa: "pernas", musculos: "Quadríceps, glúteos, posteriores e panturrilhas (pliometria), com core",
      desc: "Mês 2: 45 s de exercício e 15 s de pausa, em blocos de 6 movimentos de pliometria e flexões.", blocos: [
        i45("Aquecimento", ["ski", "ces", "gir", "cfr", "afe", "pol"]),
        i45(1, ["ags", "sfr", "akc", "agi", "afx", "pjp"]), i45(2, ["fex", "fla", "fho", "fjo", "pab", "fdi"]),
        i45(3, ["fpi", "pal", "pes", "flu", "can", "sup"]), i45(4, ["bur", "afs", "sap", "agr", "tuk", "agi"], 0), desaq()] },
    "nj-suor-limite": { nome: "Suor no Limite", tipo: "Cardio", mapa: "corpo", musculos: "Corpo inteiro: pernas, glúteos, core, ombros e peitoral",
      desc: "Mês 2: circuitos de 3 movimentos de 30 s em 3 rodadas e um power move de 1 min. O mais puxado do programa.", blocos: [
        B("Aquecimento", ["ctr", "ski", "jbk"], { r: 3 }), pm("esc"),
        B("Circuito 1", ["afx", "pjk", "jab"], { r: 3 }), pm("tuk"),
        B("Circuito 2", ["akc", "bur", "cfr"], { r: 3 }), pm("jbk"),
        B("Circuito 3", ["pto", "pat", "fla"], { r: 3 }), pm("agr"),
        B("Circuito 4", ["esq", "pes", "bar"], { r: 3 }), B("Power move final", ["pjp"], { t: 60 }), desaq()] },
    "nj-forca-limite": { nome: "Força no Limite", tipo: "Força", mapa: "forca", musculos: "Peitoral, ombros, tríceps, quadríceps, glúteos e abdômen",
      desc: "Mês 2: 45 s de exercício e 15 s de pausa: pernas, peito, core e tríceps com o peso do corpo.", blocos: [
        i45("Aquecimento", ["ski", "ces", "gir", "cfr", "afe", "pol"]),
        i45(1, ["agr", "agc", "afs", "agi", "pnt", "akc"]), i45(2, ["fla", "pjk", "fho", "pto", "fjo", "fdi"]),
        i45(3, ["pnt", "sup", "can", "lgr", "tuk", "bik"]), i45(4, ["fdi", "tri", "pal", "fho", "pab", "hol"], 0), desaq()] },
    "nj-combate-2": { nome: "Combate de Sexta · 2", tipo: "Luta", mapa: "luta", musculos: "Ombros, oblíquos, abdômen, glúteos, quadríceps e panturrilhas",
      desc: "Mês 2: a versão mais dura do combate, com rounds de 1 min seguidos e só duas pausas.", blocos: [
        aquec(["gir", "ski", "esc", "spt", "cam"]),
        min1("Round 1", ["afx", "pat", "jab", "pjk", "gan", "tuk", "afe", "bur", "pes", "ctr", "upc", "esc"], 30),
        min1("Round 2", ["cfr", "sap", "pto", "jbk", "agr", "akc", "pjp", "esq", "flu", "tri"], 30),
        min1("Round final", ["gan", "agi", "bur", "ski"]), desaq()] },
    // Extra e abdômen (missão separada nos dias que têm)
    "nj-15": { nome: "Ninja 15", tipo: "Cardio", mapa: "pernas", musculos: "Pernas, glúteos e abdômen",
      desc: "15 min de cardio intenso, 1 min por movimento e sem pausas. Para os dias sem tempo.", blocos: [
        min1("Sem pausa", ["jdh", "ctr", "ski", "afe", "pto", "pat", "tuk", "upc", "cfr", "cam", "jbk", "bar", "akc", "pes", "pjk"])] },
    "nj-abs-10": { nome: "Abdômen 10", tipo: "Abdômen", mapa: "core", musculos: "Reto abdominal, oblíquos e flexores do quadril",
      desc: "10 min de abdômen, 1 min por movimento, sem pausas. Faça depois do treino principal.", blocos: [
        min1("Abdômen", ["jpe", "pro", "can", "pjc", "bik", "pto", "flu", "pab", "abi", "hol"])] },
    "nj-abs-pe-chao": { nome: "Abdômen em Pé e no Chão", tipo: "Abdômen", mapa: "core", musculos: "Abdômen, oblíquos e flexores do quadril, sentado e em pé",
      desc: "15 min: cada movimento em pé é seguido da versão no chão. 1 min por movimento, sem pausas.", blocos: [
        min1("Em pé e no chão", ["ski", "jpe", "esc", "chc", "tuk", "abi", "pat", "pes", "jdh", "bik", "akc", "sdc", "ctr", "sva", "hol"])] },
    "nj-abs-360": { nome: "Abdômen 360", tipo: "Abdômen", mapa: "core", musculos: "Abdômen, oblíquos, lombar e ombros (pranchas)",
      desc: "15 min no chão alternando frente, lados e costas. 1 min por movimento, sem pausas.", blocos: [
        min1("360", ["bik", "sva", "sup", "toe", "sdc", "pnt", "lgr", "prl", "sup", "can", "pro", "pjc", "flu", "prl", "abs"])] },
  };

  // Duração (s) de um bloco e da sessão
  const segBloco = (b) => b.r * b.ex.length * (b.t + b.d) - (b.d || 0) + b.p;
  const segSessao = (s) => s.blocos.reduce((a, b) => a + segBloco(b), 0);
  const nomeDe = (id) => (M[id] ? M[id][0] : id);

  // Formato do app (igual ao dos vídeos): sessões viram "videos"
  const VIDEOS = Object.entries(SESSOES).map(([id, s]) => ({ id, nome: s.nome, min: Math.round(segSessao(s) / 60), tipo: s.tipo, desc: s.desc, mapa: s.mapa, musculos: s.musculos, player: true }));
  const nomeV = (id) => VIDEOS.find((v) => v.id === id).nome.replace(" · ", " ");

  // Roteiro no formato da estrutura dos vídeos ("Ver exercícios e tempos" e contexto do Sensei)
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const formatoDe = (b) => b.t === 20 && b.d === 10 ? "Tabata 20/10, cada movimento 2x" : b.d ? `${b.t} s de exercício / ${b.d} s de pausa` : `${b.t} s por movimento`;
  const unicos = (ex) => ex.filter((x, i) => ex.indexOf(x) === i || ex[i - 1] !== x);
  const ESTRUTURA = Object.fromEntries(Object.entries(SESSOES).map(([id, s]) => {
    let t = 0;
    const blocos = s.blocos.map((b) => {
      const ini = t; t += segBloco(b);
      return [mmss(ini), `${b.nome}${b.r > 1 ? ` (${b.r} rodadas)` : ""} · ${formatoDe(b)}: ${unicos(b.ex.filter((x, i) => b.t !== 20 || i % 2 === 0)).map(nomeDe).join(", ")}${b.p ? ` · pausa ${b.p} s` : ""}`];
    });
    return [id, { duracao: `${Math.round(t / 60)} min`, formato: s.desc, blocos }];
  }));

  // ---------- Calendário: 8 semanas, 6 dias de treino ----------
  const DESCANSO = { titulo: "Descanso", ids: [] };
  const dia = (titulo, ...ids) => ({ titulo, ids });
  const s = (ids) => dia(ids.map(nomeV).join(" + "), ...ids);
  const mes1 = (forca, [seg, qua, sab]) => [s(["nj-teste", ...seg]), s([forca]), s(["nj-intervalos", ...qua]), s([forca]), s(["nj-combate-1"]), s(["pulso", ...sab]), DESCANSO];
  const mes2 = ([seg, qua, sab]) => [s(["nj-cardio-limite", ...seg]), s(["nj-potencia-limite"]), s(["nj-suor-limite", ...qua]), s(["nj-forca-limite"]), s(["nj-combate-2"]), s(["pulso", ...sab]), DESCANSO];
  const A10 = ["nj-abs-10"], APC = ["nj-abs-pe-chao"], A360 = ["nj-abs-360"];
  const SEMANAS = [
    { nome: "Mês 1 · S1", dias: mes1("nj-tabata-potencia", [[], [], []]) },
    { nome: "Mês 1 · S2", dias: mes1("nj-tabata-potencia", [A10, A10, A10]) },
    { nome: "Mês 1 · S3", dias: mes1("nj-tabata-forca", [APC, A360, A10]) },
    { nome: "Mês 1 · S4", dias: mes1("nj-tabata-forca", [A360, APC, A10]) },
    { nome: "Mês 2 · S1", dias: mes2([[], [], []]) },
    { nome: "Mês 2 · S2", dias: mes2([A10, A10, A10]) },
    { nome: "Mês 2 · S3", dias: mes2([APC, A360, A10]) },
    { nome: "Mês 2 · S4", dias: mes2([A360, APC, A10]) },
  ];
  SEMANAS[7].dias[5] = dia("Teste do Ninja final", "nj-teste");
  SEMANAS[7].dias[6] = { titulo: "Caminho completo 🥷", ids: [], fim: true };

  return {
    k: "ninja",
    nome: "Caminho do Ninja",
    curto: "Ninja",
    selo: "HIIT em casa · 8 semanas",
    resumo: "HIIT em casa com cronômetro · 8 semanas · toque para começar",
    banner: "cards/cardio-2.jpg",
    maxOut: true,
    player: true,
    aberto: true, // sem direitos de terceiros: liberado para todos
    nivel: "Iniciante",
    ordem: 1,
    sobre: "30 min por dia, 6 dias por semana, sem equipamento. HIIT com o peso do corpo tocado pelo app: o cronômetro troca o exercício sozinho e mostra como fazer. O Max Out mostra até onde você aguentou.",
    extraTitulo: "Sem tempo?",
    coach: "O usuário treina com o player do app (cronômetro por exercício) e marca o Max Out: o tempo da sessão em que precisou parar pela primeira vez.",
    videos: VIDEOS,
    semanas: SEMANAS,
    trocas: {},
    extra: "nj-15",
    nota: "Toque em <b>Começar treino</b>: o app conta o tempo de cada exercício e mostra como fazer. Quando precisar parar pela primeira vez, toque em <b>Max Out</b>. A meta é empurrar esse tempo para mais tarde a cada semana.",
    movimentos: M,
    sessoes: SESSOES,
    estrutura: ESTRUTURA,
  };
})();

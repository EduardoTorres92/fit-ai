/* Nexus Quest — caderno de treino de calistenia (HTML/CSS/JS puro) */
(() => {
  "use strict";

  // ?v= força o navegador a buscar de novo as artes trocadas (assets ficam 7 dias em cache)
  // Fotos grandes (cards, banners, login) saem em WebP redimensionado: bem mais leve que o JPG original
  const A = (f) => (/^(cards\/|login|banner-)/.test(f) ? `assets/${f.replace(/\.jpg$/, ".webp")}?v=mestres2` : `assets/${f}`);
  const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
  const INICIAIS = ["S", "T", "Q", "Q", "S", "S", "D"];
  const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

  /* ---------- Programa de treino ---------- */
  // E(id, nome, séries, reps|"min–max", { un: "reps"|"s"|"min"|"tiro", lado, obs })
  const E = (id, nome, s, r, o = {}) => {
    const min = typeof r === "string" ? parseInt(r, 10) : r;
    return { id, nome, s, r, un: o.un || "reps", lado: !!o.lado, obs: o.obs || "", meta: o.un === "tiro" ? s : s * min };
  };
  const D = (foco, titulo, ex, obs = "") => ({ foco, titulo, ex, obs });
  // Programa de EXEMPLO. Se existir public/programa-pessoal.js (Caminho do Monge), ele substitui este.
  const EXEMPLO = (E, D) => {
    const BASE = D("Fullbody", "Circuito Base", [E("flexao", "Flexões", 3, "10–15"), E("agachamento", "Agachamentos", 3, "15–20"), E("abdominal", "Abdominais", 3, "15–20")], "60 s de descanso entre as séries.");
    const LIVRE = D("Opcional", "Descanso ativo", [E("caminhada", "Caminhada leve", 1, 20, { un: "min" }), E("alongamento", "Alongamento geral", 1, 10, { un: "min" })], "Dia leve: movimente o corpo sem cansar.");
    const TIRO = D("Tiro", "Tiro · 4 × 200 m", [E("trote", "Aquecimento: trote leve", 1, 10, { un: "min" }),
      E("tiro-200", "Tiro de 200 m", 4, 200, { un: "tiro", obs: "Forte, mas controlado · anote o tempo de cada tiro em segundos" })], "2 a 3 min de descanso entre os tiros");
    const PROGRAMA = [
      { nome: "Base", nota: "<b>Técnica primeiro:</b> movimento completo e controlado. Pare a série 2 repetições antes da falha.", dias: [
        D("Empurrar", "Empurrar · Base", [E("flexao-comum", "Flexão comum", 3, "8–12"), E("flexao-inclinada", "Flexão inclinada", 3, "10–15", { obs: "Mãos num banco ou degrau" }), E("mergulho-banco", "Mergulho no banco", 3, "8–12")], "90 s de descanso"),
        D("Pernas", "Pernas · Base", [E("agachamento", "Agachamento livre", 3, "15–20"), E("afundo", "Afundo alternado", 3, 10, { lado: true }), E("ponte-gluteos", "Ponte de glúteos", 3, "15–20")], "90 s de descanso"),
        BASE,
        D("Puxar", "Puxar · Base", [E("barra-australiana", "Remada australiana", 3, "8–12", { obs: "Numa mesa firme ou barra baixa" }), E("barra-negativa", "Barra negativa", 3, "3–5", { obs: "Desça em 4 s" }), E("superman", "Superman", 3, 15)], "90 s de descanso"),
        D("Core", "Core · Base", [E("prancha", "Prancha", 3, "30–45", { un: "s" }), E("elevacao-pernas", "Elevação de pernas deitado", 3, "10–15"), E("prancha-lateral", "Prancha lateral", 2, 20, { un: "s", lado: true })]),
        LIVRE, LIVRE] },
      { nome: "Volume", nota: "<b>Mais repetições:</b> tente somar 1 a 2 repetições por série em relação à semana passada.", dias: [
        D("Empurrar", "Empurrar · Volume", [E("flexao-comum", "Flexão comum", 4, "10–15"), E("flexao-diamante", "Flexão diamante", 3, "6–10"), E("flexao-pike", "Flexão pike", 3, "6–10", { obs: "Quadril alto, foco no ombro" })], "75 s de descanso"),
        D("Pernas", "Pernas · Volume", [E("agachamento", "Agachamento livre", 4, "20–25"), E("agachamento-bulgaro", "Agachamento búlgaro", 3, 10, { lado: true }), E("panturrilha-em-pe", "Panturrilha em pé", 3, "20–25")], "75 s de descanso"),
        TIRO,
        D("Puxar", "Puxar · Volume", [E("barra-australiana", "Remada australiana", 4, "10–15"), E("chin-up", "Barra supinada", 3, "3–8", { obs: "Use elástico se precisar" }), E("barra-isometrica", "Isometria no topo da barra", 3, 10, { un: "s" })], "75 s de descanso"),
        D("Core", "Core · Volume", [E("prancha", "Prancha", 3, "45–60", { un: "s" }), E("abdominal-bicicleta", "Abdominal bicicleta", 3, 20), E("hollow", "Hollow body hold", 3, "15–20", { un: "s" })]),
        BASE, LIVRE] },
      { nome: "Força", nota: "<b>Variações mais difíceis:</b> poucas repetições, descanso longo e execução perfeita.", dias: [
        D("Empurrar", "Empurrar · Força", [E("flexao-arqueiro", "Flexão arqueiro", 4, "4–6", { lado: true }), E("flexao-pes-elevados", "Flexão com pés elevados", 4, "8–10"), E("flexao-pike", "Flexão pike", 4, "6–8")], "2 min de descanso"),
        D("Pernas", "Pernas · Força", [E("pistol-squat", "Pistol squat assistido", 4, "4–6", { lado: true, obs: "Segure num batente para equilibrar" }), E("agachamento-salto", "Agachamento com salto", 4, 8), E("panturrilha-unilateral", "Panturrilha unilateral", 3, 12, { lado: true })], "2 min de descanso"),
        TIRO,
        D("Puxar", "Puxar · Força", [E("barra-pronada", "Barra fixa pronada", 5, "3–6"), E("remada-uma-mao", "Remada australiana com uma mão", 3, "4–6", { lado: true }), E("barra-negativa", "Barra negativa", 3, 3, { obs: "Desça em 6 s" })], "2 min de descanso"),
        D("Core", "Core · Força", [E("l-sit", "L-sit (progressão)", 4, "8–15", { un: "s" }), E("abdominal-pendurado", "Elevação de joelhos na barra", 4, "8–12")]),
        BASE, LIVRE] },
      { nome: "Resistência", nota: "<b>Circuito:</b> um exercício atrás do outro, descanse só no fim de cada volta.", dias: [
        D("Superior", "Superior · Circuito", [E("flexao-comum", "Flexão comum", 4, 15), E("barra-australiana", "Remada australiana", 4, 12), E("mergulho-banco", "Mergulho no banco", 4, 12)], "4 voltas · 90 s entre voltas"),
        D("Inferior", "Inferior · Circuito", [E("agachamento", "Agachamento livre", 4, 25), E("afundo", "Afundo alternado", 4, 12, { lado: true }), E("agachamento-isometrico", "Isometria na parede", 4, 30, { un: "s" })], "4 voltas · 90 s entre voltas"),
        TIRO,
        D("Superior", "Superior · Circuito", [E("flexao-diamante", "Flexão diamante", 4, 10), E("chin-up", "Barra supinada", 4, "4–8"), E("flexao-pike", "Flexão pike", 4, 8)], "4 voltas · 90 s entre voltas"),
        D("Inferior", "Inferior · Circuito", [E("agachamento-salto", "Agachamento com salto", 4, 12), E("ponte-gluteos", "Ponte de glúteos", 4, 20), E("panturrilha-em-pe", "Panturrilha em pé", 4, 25)], "4 voltas · 90 s entre voltas"),
        BASE, LIVRE] },
    ];
    const EMERGENCIA = D("Emergência", "Emergência · 15 min", [E("flexao", "Flexões", 1, 50), E("agachamento", "Agachamentos", 1, 50), E("abdominal", "Abdominais", 1, 50)],
      "Cronômetro de 15 min. Avance no seu ritmo; quando o tempo acabar, missão cumprida.");
    return { nome: "Calistenia Base", ciclo: "Depois da semana 4 o ciclo recomeça na semana 1: repita o programa tentando fazer um pouco melhor. Se ficar mais de 7 dias parado, volte com cargas mais leves.", programa: PROGRAMA, emergencia: EMERGENCIA };
  };
  const P = (typeof window.FITAI_PROGRAMA === "function" ? window.FITAI_PROGRAMA : EXEMPLO)(E, D);
  const PROGRAMA = P.programa, EMERGENCIA = P.emergencia, NOME_PROG = P.nome, CICLO = P.ciclo;
  // Calistenia no catálogo de programas (nível e descrição podem vir do programa pessoal)
  const CALI = { k: "plano", nome: NOME_PROG, curto: NOME_PROG, nivel: P.nivel || "Avançado", ordem: P.ordem || 3,
    sobre: P.sobre || "Calistenia com barra: flexões, barras, agachamentos e core, anotando as repetições de cada série com progressão semana a semana. Pede força de base (conseguir fazer algumas barras ajuda muito)." };
  // Fotos dos cards (assets/cards): várias por tipo; a variante sai de um hash do nome, para não repetir a mesma foto em todo card
  const C = (n) => `cards/${n}.jpg`;
  const varia = (lista, chave) => { let h = 0; for (const ch of String(chave)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return lista[h % lista.length]; };
  const IMG = { Empurrar: ["calistenia-paralelas"], Superior: ["calistenia-paralelas", "calistenia-barra"], Puxar: ["calistenia-barra"], Pernas: ["forca-1", "potencia-1"],
    Perna: ["forca-1", "potencia-1"], Inferior: ["forca-1", "potencia-1"], Core: ["core-1", "core-2"], Tiro: ["corrida-2", "corrida-1"] };
  const imgDe = (t) => A(C(varia(IMG[t.foco] || ["forca-1", "calistenia-barra", "core-2"], t.titulo)));
  const TODOS_EX = [...new Map(PROGRAMA.flatMap((s) => s.dias).concat([EMERGENCIA]).flatMap((d) => d.ex || []).reverse().map((e) => [e.id, e])).values()].reverse();
  const EXI = Object.fromEntries(TODOS_EX.map((e) => [e.id, e]));
  const UN = { reps: "", s: "s", min: "min", tiro: "s" };
  const prescricao = (e) => e.un === "tiro" ? `${e.s} × ${e.r} m` : `${e.s > 1 ? `${e.s} × ` : ""}${e.r}${UN[e.un]}${e.lado ? " por lado" : ""}`;

  /* Dicas do Coach: id -> [execução, erros] (orientações dos PDFs quando existem) */
  const DICAS = {
    "flexao-comum": ["Mãos um pouco mais abertas que os ombros, corpo em prancha (glúteo e abdome contraídos). Desça até o peito quase tocar o chão, cotovelos a ~45° do tronco, e empurre.", "Quadril caído ou empinado, amplitude curta e cotovelos abertos a 90°."],
    flexao: ["Corpo em prancha, mãos na linha do peito. Desça controlando e empurre sem perder o alinhamento. Se não conseguir com os pés no chão, apoie os joelhos.", "Perder a prancha no fim das séries por cansaço — se o quadril cair, pare, respire e volte com a técnica limpa."],
    "flexao-diamante": ["Mãos juntas embaixo do peito formando um diamante. Cotovelos descem rente ao corpo, descendo até encostar o peito — foco no tríceps.", "Deixar os cotovelos abrirem e não completar a descida."],
    "flexao-aberta": ["Mãos bem mais abertas que os ombros. Desça o peito entre as mãos — mais foco no peitoral.", "Abrir tanto que o ombro incomoda e encurtar a descida."],
    "flexao-mike-tyson": ["Variação dinâmica e intensa para peito, ombro e tríceps. Siga a demonstração da aula e mantenha o abdome firme.", "Acelerar e perder o controle — qualidade antes da velocidade."],
    "flexao-explosiva": ["Desça controlando e empurre com força máxima para as mãos saírem do chão. Aterrisse com cotovelos levemente flexionados.", "Aterrissar com os braços travados e perder a prancha."],
    "flexao-militar": ["Mãos na largura dos ombros e cotovelos colados ao corpo, apontando para trás. Corpo em prancha rígida.", "Abrir os cotovelos e deixar o quadril cair."],
    "flexao-pike": ["Quadril bem alto, corpo em V invertido. Desça a cabeça em direção ao chão à frente das mãos e empurre — foco no ombro.", "Quadril baixo (vira flexão comum) e cotovelos abrindo demais."],
    "flexao-leve": ["Flexões em ritmo confortável, só para manter o sangue circulando no finalizador.", "Transformar o finalizador em teste de força."],
    hspu: ["Escolha a progressão em que 6 repetições já sejam difíceis: pike push-up → pike com pés elevados → handstand push-up na parede → HSPU com maior amplitude.", "Escolher uma versão fácil demais (vira resistência, não força) ou perder o controle da descida."],
    "flexao-arqueiro": ["Mãos bem abertas: desça em direção a uma das mãos enquanto o outro braço fica quase estendido. Desça controlado e suba com força.", "Girar o quadril e deixar o braço de apoio fazer todo o trabalho."],
    "flexao-unilateral": ["Progrida: pernas mais abertas e mão de apoio mais elevada deixam mais fácil. Conforme evoluir, aproxime os pés e reduza a assistência.", "Girar o tronco para compensar e descer sem controle."],
    "pseudo-planche": ["Incline os ombros à frente das mãos durante todo o movimento. A dificuldade vem da alavanca do corpo, não do número de repetições.", "Ombros voltando para trás das mãos ao cansar."],
    "barra-aberta": ["Pegada bem mais aberta que os ombros, palmas para frente. Puxe o peito em direção à barra com descida controlada — foco na dorsal.", "Balançar o corpo e não estender os braços na descida."],
    "barra-fechada": ["Mãos próximas na barra. Puxe até o queixo passar, cotovelos rente ao corpo.", "Subir só até a metade e soltar o corpo na descida."],
    "barra-pronada": ["Palmas para frente, mãos na largura dos ombros. Escápulas para baixo antes de puxar e suba até o queixo passar da barra.", "Encolher os ombros e usar impulso das pernas."],
    "chin-up": ["Pegada supinada (palmas para você) na largura dos ombros. Puxe até o queixo passar da barra — muito bíceps.", "Encurtar a amplitude e balançar."],
    "barra-australiana": ["Barra na altura do quadril, corpo reto embaixo dela. Puxe o peito até a barra com o cotovelo junto ao corpo. Quanto mais horizontal, mais difícil.", "Quadril caindo (corpo em V) e não encostar o peito."],
    "remada-australiana-fin": ["Remada australiana em ritmo controlado no finalizador, 15 repetições.", "Perder o alinhamento do corpo."],
    "barra-isometrica": ["Suba até o queixo passar da barra e segure parado, escápulas para baixo e abdome firme.", "Ficar com os braços meio estendidos e prender a respiração."],
    "remada-aberta": ["Pegada aberta, corpo reto. Puxe o peito até a barra. Corpo mais horizontal = mais difícil.", "Quadril caindo e puxar só com os braços."],
    "remada-fechada": ["Pegada fechada, cotovelos rente ao corpo. Puxe pensando em levar os cotovelos para trás — foco na dorsal.", "Encolher os ombros."],
    "drop-aberta": ["Sem descanso: 8 barras abertas + 8 remadas abertas mais horizontal, depois 8 remadas 1 passo à frente e mais 8 com mais 1 passo à frente.", "Parar para descansar entre as etapas."],
    "drop-supinada": ["Sem descanso: 8 chin-ups + 8 remadas fechadas mais horizontal, depois 8 remadas 1 passo à frente e mais 8 com mais 1 passo à frente.", "Parar para descansar entre as etapas."],
    "barra-uma-mao": ["Uma mão na barra e a outra ajudando (no pulso, antebraço ou numa toalha). Use a assistência do outro braço conforme necessário.", "Girar o corpo e puxar com o braço de apoio."],
    "remada-uma-mao": ["Uma mão na barra baixa, corpo reto. Puxe com o cotovelo junto ao corpo, sem girar o tronco.", "Rotacionar o tronco para ajudar."],
    abdominal: ["Lombar apoiada no chão. Suba enrolando a coluna, contraindo o abdome, e desça devagar. Mãos não puxam a cabeça.", "Puxar o pescoço e usar impulso."],
    "abdominal-canivete": ["Deitado, braços estendidos atrás da cabeça. Suba tronco e pernas ao mesmo tempo, tocando as mãos nos pés, e desça controlando.", "Dobrar muito os joelhos e cair na descida."],
    "abdominal-pendurado": ["Pendurado na barra, sem balanço. Eleve as pernas enrolando a pelve; se ficar fácil, leve os pés até a barra.", "Balançar e usar impulso — se balançar, pause e estabilize."],
    "core-barra": ["Pendurado na barra: elevação de joelhos ou pernas, sem balanço, 10 por série.", "Usar impulso do balanço."],
    "l-sit": ["Mãos no chão ou paralelas, braços travados, ombros para baixo. Progressão: tuck sit → L-sit com uma perna → L-sit completo.", "Ombros subindo nas orelhas e joelhos dobrando."],
    "dragon-flag": ["Deitado no banco segurando atrás da cabeça, corpo reto como uma tábua. Progressão: tuck → uma perna → negativas → completo.", "Dobrar o quadril e despencar na descida."],
    hollow: ["Deitado, lombar pressionada contra o chão, braços e pernas estendidos e elevados — corpo em forma de banana.", "Lombar desgrudando do chão."],
    "rkc-plank": ["Prancha de curta duração com contração máxima: abdômen, glúteos, quadríceps, dorsais e braços. Imagine puxar os cotovelos em direção aos pés.", "Fazer uma prancha relaxada e longa — aqui o objetivo é tensão total."],
    agachamento: ["Pés na largura dos ombros, pontas levemente para fora. Quadril para trás e para baixo até pelo menos a paralela, joelhos na linha dos pés.", "Joelhos caindo para dentro e calcanhar saindo do chão."],
    "agachamento-sumo": ["Pés bem afastados, pontas para fora. Desça com o tronco reto, joelhos apontando para os pés.", "Joelhos caindo para dentro."],
    "agachamento-isometrico": ["Costas na parede, joelhos a 90°, segure o tempo todo sem apoiar as mãos nas pernas.", "Subir o quadril acima da linha dos joelhos."],
    "pistol-squat": ["Uma perna estendida à frente, desça até o máximo e empurre. Apoie-se em algo se precisar; sem pistol, faça agachamento padrão.", "Calcanhar saindo do chão e joelho caindo para dentro."],
    afundo: ["Passo à frente, desça até o joelho de trás quase tocar o chão, alternando as pernas.", "Joelho da frente caindo para dentro e passo curto demais."],
    "afundo-reverso": ["Passo para trás, tronco levemente inclinado, desça até roçar o joelho no chão e volte empurrando com a perna da frente.", "Perder o equilíbrio por passo muito estreito."],
    "flexao-nordica-reversa": ["De joelhos, mãos no peito, corpo reto do joelho à cabeça. Incline para trás o máximo que controlar e volte — foco no quadríceps.", "Dobrar o quadril em vez de manter o corpo reto."],
    "ponte-gluteos": ["Deitado, pés apoiados perto do quadril. Empurre o quadril para cima o máximo que conseguir, contraia o glúteo e desça.", "Arquear a lombar em vez de usar o glúteo."],
    "panturrilha-em-pe": ["Suba na ponta dos pés o máximo possível e desça tudo, esticando bem.", "Amplitude curta e quicar."],
    "panturrilha-unilateral": ["Num degrau, com apoio para a mão. Suba numa perna só, segure no topo e desça abaixo da linha do degrau.", "Amplitude curta e pressa."],
    pulos: ["Aterrisse na ponta dos pés com joelhos levemente flexionados, amortecendo. Ritmo constante.", "Aterrissar com as pernas travadas."],
    trote: ["Corrida tranquila de 10 minutos para preparar o corpo antes dos tiros.", "Começar rápido demais e chegar cansado nos tiros."],
    "tiro-200": ["Aqueça 10 min. Corra 200 m na velocidade máxima, sustentando do começo ao fim. Descanse 3–5 min entre os tiros. Anote o tempo de cada tiro.", "Pular o aquecimento e descansar pouco entre os tiros (o objetivo é explosão máxima em todos)."],
  };

  /* ---------- Datas (fuso local) ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
  const mondayOf = (d) => addDays(d, -((d.getDay() + 6) % 7));
  const diffDays = (a, b) => Math.round((parseKey(keyOf(b)) - parseKey(keyOf(a))) / 864e5);
  const ddmm = (k) => k.slice(8, 10) + "/" + k.slice(5, 7);
  const hoje = new Date();
  const hojeKey = keyOf(hoje);
  const hojeDia = (hoje.getDay() + 6) % 7;
  // "Hoje" é calculado ao abrir o app. Aba ou app aberto desde ontem (comum no tablet e no app instalado):
  // o treino de hoje seria anotado no dia errado. Quando a data muda, recarrega (o vídeo aberto reabre sozinho).
  function conferirDia() {
    if (document.visibilityState !== "visible" || keyOf(new Date()) === hojeKey) return;
    if (document.querySelector("dialog[open]:not(#video-dlg)") || cfTm) return; // com o timer do CrossFit rodando, espera ele parar (o intervalo confere de novo)
    location.reload();
  }
  document.addEventListener("visibilitychange", conferirDia);
  window.addEventListener("focus", conferirDia);
  setInterval(conferirDia, 60000);

  /* ---------- Programas em vídeo (public/insanity.js = MAX:30, public/insanity60.js = Insanity, public/ninja.js = Caminho do Ninja) ----------
     O Caminho do Ninja não tem vídeo: cada sessão é tocada pelo player do app (P.player) e fica aberta para todos (P.aberto).
     Cada um tem uma chave (k) que também é a chave do estado (S[k]), da rota (#/k/semana/dia) e do campo
     "programa" no Supabase. O MAX:30 usa "insanity" para continuar lendo os registros antigos. */
  const VPROGS = [window.FITAI_INSANITY, window.FITAI_INSANITY60, window.FITAI_NINJA].filter((p) => p && p.semanas && p.semanas.length);
  VPROGS.forEach((p) => { p.k = p.k || "insanity"; p.trocas = p.trocas || {}; p.trocaAte = p.trocaAte ?? 0; p.curto = p.curto || p.nome; });
  const VP = Object.fromEntries(VPROGS.map((p) => [p.k, p]));
  const VKEYS = VPROGS.map((p) => p.k);
  const vazioVP = () => ({ inicio: null, logs: {} });
  const vazioIA = () => ({ perfil: {}, etapa: 0, plano: null, inicio: null, logs: {}, checkins: [], msgs: [] });
  const IA_KEYS = ["hiper", "glad", "c21", "run", "xt", "coach"]; // programas montados pelo Coach AI e o plano do coach da equipe (o motor fica mais abaixo)
  // Catálogo em ordem de nível: o caminho natural é do primeiro ao último (MAX:30 → Insanity → calistenia)
  // Hipertrofia (academia) é um programa à parte: entra no catálogo (dá para escolher como principal), mas não no caminho de níveis
  const HIPER = { k: "hiper", nome: "Hipertrofia — Musculação", curto: "Musculação · Orion", nivel: "Academia · Mestre Orion", ordem: 99, extra: true,
    sobre: "Musculação na academia: o Coach AI faz uma entrevista (objetivo, dias, experiência, peso) e monta o treino semanal, com registro de carga e repetições, vídeo de execução em cada exercício e revisão semanal do plano." };
  const GLAD = { k: "glad", nome: "Desafio do Gladiador", curto: "Academia 30d · Orion", nivel: "Desafio de 30 dias · Mestre Orion", ordem: 97.5, extra: true,
    sobre: "30 dias de hipertrofia com o Orion: entrevista (casa ou academia), ficha montada pelo Coach em 4 fases — adaptação, carga, intensidade e teste de força — com registro de séries e carga. Quem chega ao fim ganha a carta do Gladiador e segue na Hipertrofia contínua." };
  const C21 = { k: "c21", nome: "Desafio 21 dias da Mei", curto: "Calistenia 21d · Mei", nivel: "Peso do corpo · Mestra Mei", ordem: 98, extra: true,
    sobre: "Calistenia de resistência em 3 semanas, montada pelo Coach AI no seu nível a partir dos treinos do treinador: circuitos com peso do corpo ou barra fixa, contador de voltas e cronômetro." };
  const RUNP = { k: "run", nome: "Corrida e Híbrido", curto: "Corrida · Zion e Kaya", nivel: "Corrida · Zion e Kaya", ordem: 96, extra: true,
    sobre: "Corrida do primeiro trote à meia maratona, ou treino híbrido: o Coach AI mistura corrida (rodagem, tiros, longão) com força na academia ou com o peso do corpo, no seu nível e nos seus dias." };
  const CF = { k: "cf", nome: "CrossFit", curto: "CrossFit · Freya", nivel: "Box ou garagem · Mestra Freya", ordem: 97, extra: true,
    sobre: "O WOD do dia do seu box: tire uma foto do quadro e a IA lança o treino (blocos, formato, movimentos e cargas); cronômetro de For Time, AMRAP, EMOM e Tabata, resultado RX/Scaled e recordes nos WODs repetidos. Sem box, o Coach monta um WOD." };
  const XT = { k: "xt", nome: "Treino do Mestre Ronin", curto: "Híbrido · Takeshi", nivel: "Força + HIIT · Mestre Takeshi", ordem: 95, extra: true,
    sobre: "As 21 fichas do treinador, na ordem dele: 3 treinos por semana durante 7 semanas, em ciclos repetidos em voltas, máximos e HIIT de 20 s, com halteres leves e barra fixa (caixa e tapete dá para improvisar). Sem entrevista: escolha o nível e os dias e comece. Aparece em todas as trilhas." };
  const CATALOGO = [...VPROGS, CALI, ...(window.FITAI_CAL21 ? [C21] : []), ...(window.FITAI_XTREME ? [XT] : []), ...(window.FITAI_ACADEMIA ? [GLAD, HIPER] : []), ...(window.FITAI_CORRIDA ? [RUNP] : []), CF].sort((a, b) => (a.ordem || 9) - (b.ordem || 9));
  const TRILHA = CATALOGO.filter((x) => !x.extra); // caminho natural de níveis
  const progDe = (k) => CATALOGO.find((x) => x.k === k) || null;
  const NIVEIS = [
    ["Iniciante", "Estou começando ou voltando agora"],
    ["Intermediário", "Já treino com regularidade"],
    ["Avançado", "Treino pesado há tempo (faço barra)"],
  ];
  const recomendado = (nivel) => (!donoAtivo() && VP.insanity ? VP.insanity : TRILHA.find((x) => x.nivel === nivel) || TRILHA[0]);
  const caminhoTxt = () => TRILHA.map((x) => x.nome).join(" → ");
  // Programa de vídeo começa na segunda desta semana; de sexta em diante, na próxima segunda
  const inicioNovo = () => keyOf(hojeDia >= 4 ? addDays(mondayOf(hoje), 7) : mondayOf(hoje));
  function escolherPrograma(k) {
    S.principal = k;
    if (VP[k] && !S[k].inicio) S[k].inicio = inicioNovo();
    save();
  }

  /* Visão de usuário comum (só o dono liga, no Perfil): as funções do servidor tratam a conta como membro
     (Coach com o modelo e o limite de membro, Hipertrofia, CrossFit e Evolução). /api/videos e /api/telegram continuam como dono. */
  {
    const f0 = window.fetch.bind(window);
    window.fetch = (u, o = {}) => {
      if (typeof u === "string" && /^\/api\/(coach|hiper|wod|evolucao)\b/.test(u) && (() => { try { return localStorage.getItem("fitai-modo-visitante") !== "1" && JSON.parse(localStorage.getItem("fitai-state-v1") || "{}").verComoMembro; } catch { return false; } })())
        o = { ...o, headers: { ...(o.headers || {}), "x-fitai-membro": "1" } };
      return f0(u, o);
    };
  }

  /* ---------- Estado ---------- */
  // Conta e visitante têm estados separados neste aparelho: entrar como visitante mostra um usuário
  // novo (quiz do zero), sem ler nem apagar o estado real da conta, e vice-versa.
  const KEY_CONTA = "fitai-state-v1";
  const KEY_VISITANTE = "fitai-state-visitante-v1";
  const MODO_VISITANTE_KEY = "fitai-modo-visitante";
  let modoVisitante = (() => { try { return localStorage.getItem(MODO_VISITANTE_KEY) === "1"; } catch { return false; } })();
  let KEY = modoVisitante ? KEY_VISITANTE : KEY_CONTA;
  function trocarModo(visitante) {
    modoVisitante = !!visitante;
    KEY = modoVisitante ? KEY_VISITANTE : KEY_CONTA;
    try { if (modoVisitante) localStorage.setItem(MODO_VISITANTE_KEY, "1"); else localStorage.removeItem(MODO_VISITANTE_KEY); } catch {}
  }
  const padrao = { user: null, logado: false, onboarded: false, inicio: keyOf(mondayOf(hoje)), logs: {}, perfil: { peso: "", altura: "", idade: "" } };
  let S = load();
  function load() {
    try {
      const s = { ...padrao, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
      if (!s.logs || typeof s.logs !== "object") s.logs = {};
      s.perfil = { ...padrao.perfil, ...(s.perfil || {}) };
      for (const k of VKEYS) {
        s[k] = { ...vazioVP(), ...(s[k] || {}) };
        if (!s[k].logs || typeof s[k].logs !== "object") s[k].logs = {};
      }
      for (const k of IA_KEYS) {
        s[k] = { ...vazioIA(), ...(s[k] || {}) };
        if (!s[k].logs || typeof s[k].logs !== "object") s[k].logs = {};
      }
      s.cf = { logs: {}, perfil: {}, ...(s.cf || {}) };
      s.corrida = { logs: {}, ...(s.corrida || {}) };
      if (!s.corrida.logs || typeof s.corrida.logs !== "object") s.corrida.logs = {};
      if (!s.cf.logs || typeof s.cf.logs !== "object") s.cf.logs = {};
      if (s.user && !s.user.id) { s.logado = false; s.user = null; s.sessao = null; } // login antigo (antes do Supabase): entra de novo
      delete s.mestreG; // elenco unificado: quem tinha Tenzin/Yuna/Tito/Lívia/Bjorn/Ayame (ou Zion/Kaya separados) passa ao mestre oficial da mesma disciplina, sem perder XP/progresso
      return s;
    } catch { return { ...padrao, ...Object.fromEntries(VKEYS.map((k) => [k, vazioVP()])), ...Object.fromEntries(IA_KEYS.map((k) => [k, vazioIA()])), cf: { logs: {}, perfil: {} }, corrida: { logs: {} } }; }
  }
  let CACHE_CHEFES = null;
  var CACHE_ARENA = null; // chefes da Arena calculados (zera a cada save)
  var CACHE_JORNADA = null; // jornada dos chefes calculada (zera a cada save)
  // Ligas (insígnias por modalidade) e chefes ficam escondidos por enquanto. O XP já ganho com eles continua valendo
  // (ninguém perde nível); para trazer de volta, é só ligar aqui.
  const LIGAS_CHEFES = false;
  // Nexus Quest 2.0 (modo enxuto): 4 abas (Hoje, Treinar, Guilda, Herói), Home com uma missão só e os recursos extras escondidos.
  // Nada foi apagado: com localStorage "fitai-enxuto" = "0" o app volta a ser o completo (para comparar e testar).
  const ENXUTO = (() => { try { return localStorage.getItem("fitai-enxuto") !== "0"; } catch { return true; } })();
  // Telas escondidas no modo enxuto -> para onde a rota vai
  const ENX_ESCONDIDAS = { vilarejo: "perfil", arena: "home", mercado: "home", cla: "grupo", chefes: "home", nutricao: "home" };
  let excluindo = false; // conta sendo excluída: nada mais é gravado neste aparelho
  function save() { if (excluindo) return; CACHE_CHEFES = null; CACHE_ARENA = null; CACHE_JORNADA = null; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} if (typeof agendarSync === "function") agendarSync(); }

  const semanasDesde = (d) => Math.floor(diffDays(parseKey(S.inicio), d) / 7);
  const semanaDe = (d) => { const n = semanasDesde(d); return n < 0 ? -1 : n % PROGRAMA.length; };
  const cicloDe = (d) => Math.max(0, Math.floor(semanasDesde(d) / PROGRAMA.length)) + 1;
  const treino = (w, d) => (w === "E" ? (d === 0 ? EMERGENCIA : null) : PROGRAMA[w] ? PROGRAMA[w].dias[d] : null);
  const nomeSemana = (w) => (w === "E" ? "Treino de emergência" : `Semana ${w + 1} · ${PROGRAMA[w].nome}`);
  const logHoje = () => S.logs[hojeKey];
  const ativoHoje = () => { const l = logHoje(); if (l) return { w: l.w, d: l.d }; const w = semanaDe(hoje); return { w: Math.max(w, 0), d: hojeDia }; };
  const soma = (a) => a.reduce((x, y) => x + y, 0);
  const d7DataOk = (k) => typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k);
  const d7Conta = (d) => (d?.dias || []).filter((x) => x?.em && d7DataOk(x.em)).length;
  // Mescla progresso do Desafio do Goblin entre aparelho e nuvem (mesmo ini: fica o mais avançado; nunca perde o em de hoje).
  function mesclarD7(local, nuvem) {
    if (!nuvem) return local || null;
    if (!local) return nuvem;
    // Desafios diferentes (ex.: run velha do Goblin neste aparelho, Kobold na nuvem): nao mesclar
    // dias nem fim, senao o Kobold herda os 7 dias do Goblin e aparece derrotado sem ter sido feito.
    // Fica a run mais nova (ini maior); em empate, a com mais dias fechados.
    if ((local.k || "recruta") !== (nuvem.k || "recruta")) {
      if ((nuvem.ini || "") !== (local.ini || "")) return (nuvem.ini || "") > (local.ini || "") ? nuvem : local;
      return d7Conta(nuvem) > d7Conta(local) ? nuvem : local;
    }
    const li = local.ini || "", ni = nuvem.ini || "";
    // Mesmo desafio, inicios diferentes = execucoes diferentes: nao mesclar dias da outra,
    // senao a run nova herda dias (e o dia 7) da antiga e o chefe aparece derrotado sem ter sido feito.
    if (li && ni && li !== ni) return ni > li ? nuvem : local;
    let base, outro;
    if (ni > li) { base = { ...nuvem, dias: [...(nuvem.dias || [])] }; outro = local; }
    else if (li > ni) { base = { ...local, dias: [...(local.dias || [])] }; outro = nuvem; }
    else {
      const localNaFrente = d7Conta(local) >= d7Conta(nuvem);
      base = localNaFrente ? { ...local, dias: [...(local.dias || [])] } : { ...nuvem, dias: [...(nuvem.dias || [])] };
      outro = localNaFrente ? nuvem : local;
    }
    const dias = base.dias || [];
    (outro.dias || []).forEach((b, i) => {
      if (!b) return;
      const a = dias[i] || {};
      const emA = d7DataOk(a.em) ? a.em : "", emB = d7DataOk(b.em) ? b.em : "";
      if (!emA && emB) dias[i] = { ...b };
      else if (emA && emB) {
        const newer = emA >= emB ? a : b, older = emA >= emB ? b : a, em = emA >= emB ? emA : emB;
        dias[i] = { ...newer, em, ok: { ...(older.ok || {}), ...(newer.ok || {}) }, max: Math.max(Number(a.max) || 0, Number(b.max) || 0) };
      } else if (emA) dias[i] = { ...a, ok: { ...(b.ok || {}), ...(a.ok || {}) }, max: Math.max(Number(a.max) || 0, Number(b.max) || 0) };
      else if (b.ok || b.max) dias[i] = { ...a, ...b };
    });
    // Dia fechado neste aparelho nunca some no merge (a nuvem pode estar atrasada: sync do config falhou ou ainda nao subiu)
    (local.dias || []).forEach((lh, ih) => {
      if (!lh?.em || !d7DataOk(lh.em)) return;
      dias[ih] = { ...(dias[ih] || {}), ...lh, em: lh.em, ok: { ...(dias[ih]?.ok || {}), ...(lh.ok || {}) }, max: Math.max(Number(dias[ih]?.max) || 0, Number(lh.max) || 0) };
    });
    const fim = [local.fim, nuvem.fim, base.fim].filter(d7DataOk).sort().pop() || null;
    return { ...base, dias, fim: fim || base.fim || null };
  }
  const d7DiaFeito = (k) => d7Runs().some(({ run }) => (run.dias || []).some((x) => x?.em === k && d7DataOk(x.em))); // dia de desafio fechado (atual ou arquivado) conta como treino do dia (feito/sequência)
  const feito = (k) => !!(S.logs[k] && S.logs[k].done) || VKEYS.some((p) => insFeito(p, k)) || iaFeito(k) || !!S.cf?.logs[k]?.done || !!(S.livres?.[k] || []).length || !!(S.extras?.[k] || []).length || d7DiaFeito(k);
  const parcial = (k) => !!(S.logs[k] && Object.values(S.logs[k].sets || {}).some((s) => s.length)) || VKEYS.some((p) => insParcial(p, k)) || iaParcial(k) || !!S.cf?.logs[k]?.wod;
  const diasVideo = () => [...VKEYS.flatMap((p) => Object.keys(S[p].logs)), ...iaDiasComLog(), ...Object.keys(S.cf?.logs || {})]; // dias dos programas fora da calistenia
  const diasTreino = () => [...new Set([...Object.keys(S.logs), ...diasVideo(), ...Object.keys(S.livres || {}), ...Object.keys(S.extras || {}), ...d7Runs().flatMap(({ run }) => (run.dias || []).map((x) => x?.em)).filter(d7DataOk)])];
  const principal = () => (S.principal && progDe(S.principal) ? S.principal : "plano");

  // Sequência com folga: em todas as modalidades, 1 dia sem treino por semana (seg a dom) é descanso e não quebra a sequência
  // (não soma na sequência, só não zera; o segundo dia sem treino zera). Hoje sem treino ainda não quebra.
  function seqFolga(tem, dias) {
    const ks = dias.filter(tem).sort();
    if (!ks.length) return { atual: 0, melhor: 0 };
    let run = 0, folga = 0, semFolga = "", melhor = 0;
    // Só os dias que já passaram: "hoje" tem hora, então comparar com ele incluía o dia de hoje no laço
    // (contava hoje duas vezes ou gastava a folga da semana antes de a pessoa treinar)
    const hojeZero = parseKey(hojeKey);
    for (let d = parseKey(ks[0]); d < hojeZero; d = addDays(d, 1)) {
      const k = keyOf(d), sem = keyOf(mondayOf(d));
      if (tem(k)) { run += 1; folga = 0; }
      else if (run && !folga && semFolga !== sem) { folga = 1; semFolga = sem; }
      else { run = 0; folga = 0; }
      melhor = Math.max(melhor, run);
    }
    const atual = run + (tem(hojeKey) ? 1 : 0);
    return { atual: run || tem(hojeKey) ? atual : 0, melhor: Math.max(melhor, run || tem(hojeKey) ? atual : 0) };
  }
  const sequencia = () => seqFolga(feito, [...new Set([...diasTreino(), hojeKey])]).atual;
  const treinosFeitos = () => diasTreino().filter(feito).length;
  const tempoTotal = () => soma(Object.values(S.logs).map((l) => l.dur || 0)) + soma(VKEYS.flatMap((p) => Object.values(S[p].logs)).map((l) => minVideo(l) * 60)) + iaMinTotal() * 60;
  function taxaConclusao() {
    const corridos = diffDays(parseKey(S.inicio), hoje) + (feito(hojeKey) ? 1 : 0), dias = corridos - Math.floor(corridos / 7); // 1 descanso por semana
    if (dias <= 0) return treinosFeitos() ? 100 : 0;
    return Math.min(100, Math.round((treinosFeitos() / dias) * 100));
  }
  function historico(id) {
    return Object.keys(S.logs).sort().filter((k) => (S.logs[k].sets?.[id] || []).length)
      .map((k) => { const s = S.logs[k].sets[id]; return { k, total: soma(s), best: menorMelhor(id) ? Math.min(...s) : Math.max(...s) }; });
  }
  const menorMelhor = (id) => EXI[id] && EXI[id].un === "tiro";
  const anterior = (id) => historico(id).filter((h) => h.k < hojeKey).pop();
  const recorde = (id) => { const b = historico(id).map((h) => h.best); return b.length ? (menorMelhor(id) ? Math.min(...b) : Math.max(...b)) : 0; };
  function ultimoTreino() { const ks = diasTreino().filter(feito).sort(); return ks.length ? ks[ks.length - 1] : null; }
  const fmtDur = (seg) => { const h = Math.floor(seg / 3600), m = Math.floor((seg % 3600) / 60); return h ? `${h}h${pad(m)}m` : `${m}min`; };

  /* ---------- Programas em vídeo: funções (p = chave do programa; IDs dos vídeos vêm de /api/videos) ---------- */
  const INS_VID = { ...(window.FITAI_INSANITY_VIDEOS || {}) }; // { idDoVideo: "idNoDrive" ou "idNoDrive|resourcekey" }
  const INSV = Object.fromEntries(VPROGS.flatMap((p) => p.videos.map((v) => [v.id, v])));
  // Arquivos antigos do Drive (antes de 2021) só abrem com a resourcekey junto
  const driveUrl = (id, modo) => {
    const [f, rk] = String(INS_VID[id] || "").split("|");
    return f ? `https://drive.google.com/file/d/${encodeURIComponent(f)}/${modo}${rk ? `?resourcekey=${encodeURIComponent(rk)}` : ""}` : "";
  };
  const insLink = (id) => driveUrl(id, "view");
  // Estrutura dos vídeos do MAX:30 (exercícios, rodadas e tempos aproximados), de insanity-estrutura.js
  const EST = { ...(window.FITAI_MAX30_ESTRUTURA || {}), ...(window.FITAI_NINJA?.estrutura || {}) };
  const EST_NINJA = window.FITAI_NINJA?.estrutura || {};
  const estHtml = (id) => { const e = EST[id]; if (!e) return "";
    return `<details class="ins-est"><summary>Ver exercícios e tempos</summary>
      <p class="ex-obs">${esc(e.formato)}${e.obs ? ` ${esc(e.obs)}` : ""}</p>
      <ol class="est-lista">${e.blocos.map(([t, b]) => `<li>${t ? `<span class="est-t">${esc(t)}</span>` : ""}<span>${esc(b)}</span></li>`).join("")}</ol>
      ${EST_NINJA[id] ? "" : `<p class="ex-obs">Tempos com "~" são aproximados.</p>`}</details>`; };
  const estTexto = (P) => { const vs = P.videos.filter((v) => EST[v.id]); if (!vs.length) return "";
    return [`## Estrutura dos vídeos do ${P.nome} (tempos aproximados desde o início do vídeo; use para saber em que exercício a pessoa estava no Max Out)`,
      ...vs.map((v) => { const e = EST[v.id]; return `### ${v.nome} (${e.duracao})\n${e.formato}${e.obs ? ` ${e.obs}` : ""}\n${e.blocos.map(([t, b]) => `- ${t ? `${t} ` : ""}${b}`).join("\n")}`; })].join("\n"); };
  const insSemanaDe = (p, d) => (S[p].inicio ? Math.floor(diffDays(parseKey(S[p].inicio), d) / 7) : -1);
  const insDia = (p, w, d) => (VP[p].semanas[w] ? VP[p].semanas[w].dias[d] : null);
  const insData = (p, w, d) => keyOf(addDays(parseKey(S[p].inicio), w * 7 + d));
  const insHoje = (p) => { const w = insSemanaDe(p, hoje); return w >= 0 && w < VP[p].semanas.length ? { w, d: hojeDia } : null; };
  const insAlt = (p, w, id) => (w < VP[p].trocaAte && VP[p].trocas[id]) || null; // MAX:30: Sweat Fest pode substituir o Sweat Intervals no mês 1
  function insFeito(p, k, soCalendario = false) {
    const l = S[p].logs[k];
    if (!l) return false;
    if (!soCalendario && (l.avulso || []).length) return true; // vídeo feito fora do calendário (extra, bônus ou de outro dia) conta como treino
    const t = insDia(p, l.w, l.d);
    // O treino do dia é o vídeo principal: o ABS (Ab Maximizer etc.) é missão à parte e não segura o dia (só conta se o dia for só de abdômen)
    const principais = (t?.ids || []).filter((id) => INSV[id]?.tipo !== "Abdômen");
    return !!(t && t.ids.length && (principais.length ? principais : t.ids).every((id) => l.feitos.includes(id) || (insAlt(p, l.w, id) && l.feitos.includes(insAlt(p, l.w, id)))));
  }
  const insParcial = (p, k) => !!(S[p].logs[k] && (S[p].logs[k].feitos.length || (S[p].logs[k].avulso || []).length));
  // Reposição: treino de um dia do calendário que já passou, feito depois. Conta no dia em que a pessoa treinou
  // (avulso de hoje, para a sequência e o XP) e l.rep guarda a sessão ("w|d") para o progresso do programa e o ✓ do calendário.
  function insRepFeito(p, l, wd) {
    const [w, d] = wd.split("|").map(Number), t = insDia(p, w, d), av = l.avulso || [];
    const principais = (t?.ids || []).filter((id) => INSV[id]?.tipo !== "Abdômen");
    return !!(t && t.ids.length && (principais.length ? principais : t.ids).every((id) => av.includes(id) || (insAlt(p, w, id) && av.includes(insAlt(p, w, id)))));
  }
  const insRepostoEm = (p, w, d) => Object.keys(S[p].logs).find((k) => (S[p].logs[k].rep || []).includes(`${w}|${d}`) && insRepFeito(p, S[p].logs[k], `${w}|${d}`)) || null;
  // A sessão do calendário daquele dia está feita? Num dia com reposição, o avulso é o treino de outro dia: não marca o deste
  const insDiaOk = (p, k) => (S[p].logs[k]?.rep?.length ? insFeito(p, k, true) : insFeito(p, k));
  const insNoDia = new Set(); // "p|k": a pessoa treinou no dia e só esqueceu de marcar: lança no dia do calendário
  const vidsDe = (l) => [...(l.feitos || []), ...(l.avulso || [])];
  // Minutos de um dia de vídeo: o cronômetro, quando usado; sem ele, a duração dos vídeos feitos
  const minVideo = (l) => (l.dur ? Math.round(l.dur / 60) : soma(vidsDe(l).map((id) => INSV[id]?.min || 0)));
  const segDe = (txt) => { const t = String(txt).trim(); const m = t.match(/^(\d{1,2})(?:[:.,h](\d{1,2}))?$/); if (m) return +(m[2] || 0) < 60 ? +m[1] * 60 + +(m[2] || 0) : null; const d = t.match(/^(\d{1,2})(\d{2})$/); return d && +d[2] < 60 ? +d[1] * 60 + +d[2] : null; }; // sem ":" no teclado numérico: 130 = 1:30, 1230 = 12:30
  const mmss = (seg) => `${Math.floor(seg / 60)}:${pad(seg % 60)}`;
  // Fit Test (Insanity): repetições por movimento, em ordem de data
  const fitHist = (p) => Object.keys(S[p].logs).sort().filter((k) => Array.isArray(S[p].logs[k].fit) && S[p].logs[k].fit.some((n) => n > 0)).map((k) => ({ k, fit: S[p].logs[k].fit }));
  const NOMES_MAXOUT = VPROGS.filter((p) => p.maxOut).map((p) => p.nome).join(" e ") || "Insanity";
  function insMaxHist(p, id) {
    return Object.keys(S[p].logs).sort().filter((k) => S[p].logs[k].max?.[id]).map((k) => ({ k, seg: S[p].logs[k].max[id] }));
  }


  /* ---------- Strava ----------
     As corridas chegam em strava.json, gerado pelo Claude a partir do MCP do Strava.
     Formato: { atualizado: ISO, corridas: [{ id, nome, data: "YYYY-MM-DD", hora: "HH:MM",
       dist: metros, tempo: segundos em movimento, elev, fc, rota: polyline, voltas: [{ dist, tempo }] }] } */
  let STRAVA = null;
  fetch("strava.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
    if (!d || !Array.isArray(d.corridas)) return;
    STRAVA = d;
    if (["home", "treino", "evolucao"].includes(location.hash.split("/")[1])) render();
  }).catch(() => {});
  const corridas = () => (STRAVA ? STRAVA.corridas.slice() : []).sort((a, b) => (b.data + (b.hora || "")).localeCompare(a.data + (a.hora || "")));
  const corridasDe = (k) => corridas().filter((c) => c.data === k);
  const km = (m) => (m / 1000).toFixed(m < 10000 ? 2 : 1).replace(".", ",");
  const ritmo = (seg, m) => { if (!m) return "—"; const p = Math.round(seg / (m / 1000)); return `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`; };
  const tirosDe = (c) => (c.voltas || []).filter((v) => v.dist >= 150 && v.dist <= 260).map((v) => Math.round(v.tempo));
  function decodePolyline(str) {
    let i = 0, lat = 0, lng = 0; const pts = [];
    while (i < str.length) {
      for (let k = 0; k < 2; k++) {
        let b, shift = 0, res = 0;
        do { b = str.charCodeAt(i++) - 63; res |= (b & 31) << shift; shift += 5; } while (b >= 32 && i < str.length);
        const dv = res & 1 ? ~(res >> 1) : res >> 1;
        if (k === 0) lat += dv; else lng += dv;
      }
      pts.push([lat / 1e5, lng / 1e5]);
    }
    return pts;
  }
  function rotaSvg(poly, W = 64, H = 64) {
    let pts = [];
    try { pts = poly ? decodePolyline(poly) : []; } catch {}
    if (pts.length < 2) return `<span class="rota vazia">${icon("timer.svg", 20)}</span>`;
    const c0 = Math.cos((pts[0][0] * Math.PI) / 180);
    const xs = pts.map((p) => p[1] * c0), ys = pts.map((p) => -p[0]);
    const mnX = Math.min(...xs), mxX = Math.max(...xs), mnY = Math.min(...ys), mxY = Math.max(...ys);
    const m = 7, sc = Math.min((W - 2 * m) / (mxX - mnX || 1e-9), (H - 2 * m) / (mxY - mnY || 1e-9));
    const ox = (W - (mxX - mnX) * sc) / 2, oy = (H - (mxY - mnY) * sc) / 2;
    const X = (i) => ((xs[i] - mnX) * sc + ox).toFixed(1), Y = (i) => ((ys[i] - mnY) * sc + oy).toFixed(1);
    const d = pts.map((_, i) => `${i ? "L" : "M"}${X(i)} ${Y(i)}`).join("");
    const z = pts.length - 1;
    return `<svg class="rota" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
      <path d="${d}" fill="none" stroke="#fc4c02" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${X(0)}" cy="${Y(0)}" r="3" fill="#fff" stroke="#fc4c02" stroke-width="1.6"/><circle cx="${X(z)}" cy="${Y(z)}" r="3" fill="#fc4c02"/></svg>`;
  }
  function corridaCard(c) {
    const dt = parseKey(c.data);
    const quando = `${DIAS[(dt.getDay() + 6) % 7].slice(0, 3)}, ${pad(dt.getDate())} ${MESES[dt.getMonth()]}${c.hora ? " · " + c.hora : ""}`;
    return `<a class="run" href="https://www.strava.com/activities/${encodeURIComponent(c.id)}" target="_blank" rel="noopener" aria-label="${esc(c.nome)}, ${km(c.dist)} km. Ver no Strava">
      ${rotaSvg(c.rota)}
      <div class="run-info">
        <strong>${esc(c.nome)}</strong><small>${quando}</small>
        <div class="run-nums"><span><b>${km(c.dist)}</b> km</span><span><b>${ritmo(c.tempo, c.dist)}</b> /km</span><span><b>${fmtDur(c.tempo)}</b></span>${c.fc ? `<span><b>${Math.round(c.fc)}</b> bpm</span>` : ""}</div>
      </div>
      <span class="run-link">Ver no Strava</span></a>`;
  }
  function secaoCorridas() {
    if (!veCorridas()) return "";
    const cs = corridas();
    const head = `<div class="sec-head"><h2>Corridas</h2><span class="strava-tag">Strava</span></div>`;
    if (!cs.length) return `<div class="section">${head}<p class="note">Nenhuma corrida sincronizada ainda. No Claude Code, peça: <b>“sincroniza minhas corridas do Strava”</b>.</p></div>`;
    const dist = soma(cs.map((c) => c.dist)), tempo = soma(cs.map((c) => c.tempo));
    const at = STRAVA.atualizado ? new Date(STRAVA.atualizado) : null;
    return `<div class="section">${head}
      <div class="stats-row">
        ${stat("circle-check.svg", cs.length, "Corridas")}
        ${stat("zap.svg", km(dist), "Km no total")}
        ${stat("timer.svg", ritmo(tempo, dist), "Ritmo médio")}
      </div>
      <div class="runs">${cs.slice(0, 5).map(corridaCard).join("")}</div>
      ${at ? `<p class="note small">Sincronizado em ${pad(at.getDate())}/${pad(at.getMonth() + 1)} às ${pad(at.getHours())}:${pad(at.getMinutes())}</p>` : ""}
    </div>`;
  }
  function corridaHoje(t) {
    if (!veCorridas()) return "";
    const cs = corridasDe(hojeKey);
    if (!cs.length) return "";
    const tem = t.ex.some((e) => e.un === "tiro");
    const tiros = tem ? cs.flatMap(tirosDe).slice(0, 5) : [];
    const botao = tiros.length ? `<button class="btn btn-blue" id="puxar-tiros" data-tiros="${tiros.join(",")}">Usar ${tiros.length} ${tiros.length > 1 ? "tiros" : "tiro"} do Strava (${tiros.join("s, ")}s)</button>`
      : tem ? `<p class="note small">Para o app puxar os tempos, marque uma volta no relógio a cada tiro de 200 m.</p>` : "";
    return `<div class="runs"><span class="field-lbl">Corrida de hoje no Strava</span>${cs.map(corridaCard).join("")}${botao}</div>`;
  }
  /* Resumo do treino para a descrição de uma atividade no Strava */
  function resumoTreino(k) {
    const l = S.logs[k]; if (!l) return "";
    const t = treino(l.w, l.d); if (!t) return "";
    const linhas = t.ex.filter((e) => (l.sets[e.id] || []).length).map((e) => {
      const s = l.sets[e.id], u = UN[e.un];
      return e.un === "tiro" ? `${e.nome}: ${s.map((n) => n + "s").join(" · ")} (melhor ${Math.min(...s)}s)` : `${e.nome}: ${s.join("+")}${u ? " " + u : ""} = ${soma(s)}${u}`;
    });
    return [`${t.titulo} — ${nomeSemana(l.w)}`, ...linhas, l.dur ? `Tempo: ${fmtDur(l.dur)}` : "", "Registrado no Nexus Quest 🔥"].filter(Boolean).join("\n");
  }

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (f, s = 14) => `<img src="${A(f)}" width="${s}" height="${s}" alt="">`;
  const check = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
  const primeiroNome = () => S.apelido || (S.user && S.user.primeiro) || "Atleta";
  const nomeCompleto = () => (S.user && S.user.nome) || "Visitante";
  // Sem foto própria: o avatar da classe atual (Recruta no começo), no lugar da foto genérica
  const fotoPerfil = () => (S.user && S.user.foto) || S.fotoLocal || (() => { try { return avatarClasse(meuNivel().slug || "recruta"); } catch { return "assets/classes/avatar/recruta-m.webp"; } })();

  function toast(msg, ms = 2500) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    $(".device").appendChild(t);
    setTimeout(() => t.remove(), ms);
  }
  // Menu: um botão só (abre a Circular Navigation) + o Coach AI ao lado
  const MENU_ITENS = () => [
    { name: "Início", icon: "house", href: "#/home", tab: "home" },
    { name: "Vilarejo", icon: "map", href: "#/vilarejo", tab: "vilarejo" },
    { name: "Treinos", icon: "calendar-days", href: `#/${principal()}`, tab: "plano" },
    { name: "CrossFit", icon: "dumbbell", href: "#/cf", tab: "cf" },
    { name: "Sensei", icon: "sparkles", href: "#/coach", tab: "coach" },
    { name: "Dojo", icon: "landmark", href: "#/dojo", tab: "dojo" },
    { name: "Evolução", icon: "chart-column", href: "#/evolucao", tab: "evolucao" },
    { name: "Guilda", icon: "users", href: "#/grupo", tab: "grupo" },
    ...(claLiberado() ? [{ name: "Clã", icon: "shield", href: "#/cla", tab: "cla" }] : []),
    { name: "Perfil", icon: "user", href: "#/perfil", tab: "perfil" },
  ];
  let tabAtual = "home", menuNav = null;
  // Modo enxuto: barra de baixo com 4 abas fixas + o Sensei ao lado (no computador, a mesma lista na barra lateral)
  const ENX_ABAS = () => [
    { k: "hoje", nome: "Hoje", icon: "house", href: "#/home" },
    { k: "treinar", nome: "Treinar", icon: "dumbbell", href: `#/${principal()}` },
    { k: "guilda", nome: "Guilda", icon: "users", href: "#/grupo" },
    { k: "heroi", nome: "Herói", icon: "user", href: "#/perfil" },
  ];
  const enxAba = (tab) => tab === "home" ? "hoje"
    : ["perfil", "ficha", "album", "recruta", "vilarejo"].includes(tab) ? "heroi"
    : tab === "evolucao" ? (location.hash.startsWith("#/grupo") ? "guilda" : "heroi")
    : ["grupo", "cla"].includes(tab) ? "guilda" : "treinar";
  function setToolbarEnxuto(tab) {
    const tb = $("#toolbar"), sb = $("#sidebar");
    tb.hidden = !tab; sb.hidden = !tab;
    document.body.classList.toggle("com-menu", !!tab);
    document.body.classList.add("enxuto");
    if (!tab) return;
    tabAtual = tab;
    const on = enxAba(tab), ic = (n, c) => (window.CircularNav ? window.CircularNav.icone(n, c) : "");
    const cgN = cgPendentesN();
    const links = (cls, icCls) => ENX_ABAS().map((x) => `<a href="${x.href}" class="${cls}${x.k === on ? " on" : ""}"${x.k === on ? ' aria-current="page"' : ""}>${ic(x.icon, icCls)}<span>${x.nome}</span>${x.k === "guilda" && cgN ? `<i class="enx-bdg" aria-label="${cgN} convite(s) de desafio esperando">${cgN > 9 ? "9+" : cgN}</i>` : ""}</a>`).join("");
    tb.innerHTML = `<div class="enx-abas">${links("enx-aba", "enx-ic")}</div>
      <button type="button" class="tb-ai enx-sensei" data-open-chat aria-label="Falar com o Sensei"><img src="assets/sparkles-white.svg" width="24" height="24" alt=""></button>`;
    $("#sb-links").innerHTML = links("sb-link", "sb-ic");
  }
  function setToolbar(tab) {
    if (ENXUTO) return setToolbarEnxuto(tab);
    const tb = $("#toolbar"), sb = $("#sidebar");
    tb.hidden = !tab; sb.hidden = !tab;
    document.body.classList.toggle("com-menu", !!tab); // no tablet e no computador, o menu vira barra lateral
    if (!tab) return;
    tabAtual = tab === "evolucao" && location.hash.startsWith("#/grupo") ? "grupo" : tab;
    const itens = MENU_ITENS(), it = itens.find((x) => x.tab === tabAtual);
    $("#tb-atual").textContent = it ? it.name : "Menu";
    if (window.CircularNav) $("#sb-links").innerHTML = itens.filter((x) => x.tab !== "coach").map((x) =>
      `<a href="${x.href}" class="sb-link${x.tab === tabAtual ? " on" : ""}"${x.tab === tabAtual ? ' aria-current="page"' : ""}>${window.CircularNav.icone(x.icon, "sb-ic")}<span>${x.name}</span></a>`).join("");
  }
  function abrirMenu() {
    if (!window.CircularNav) return;
    const itens = MENU_ITENS();
    menuNav = window.CircularNav.criar({
      itens, label: "Navegação do Nexus Quest", closeLabel: "Fechar navegação",
      onNavigate: (item, e) => {
        if (item.tab === "coach") { e.preventDefault(); setTimeout(() => openChat(), 420); }
      },
    });
    const btn = $("#tb-menu");
    btn.setAttribute("aria-expanded", "true");
    menuNav.abrir(itens.find((x) => x.tab === tabAtual)?.href);
    const obs = setInterval(() => { if (!menuNav.aberto) { btn.setAttribute("aria-expanded", "false"); clearInterval(obs); } }, 300);
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#tb-menu")) abrirMenu(); });

  /* ---------- Componentes ---------- */
  function workoutCard(w, d, { link = true, botao = "", hoje = "" } = {}) {
    const t = treino(w, d);
    const tag = link ? "a" : "div";
    const href = link ? `href="#/treino/${w}/${d}"` : "";
    const reps = soma(t.ex.filter((e) => e.un === "reps").map((e) => e.meta));
    const meta = `<span>${icon("dumbbell.svg")}${t.ex.length} ${t.ex.length > 1 ? "exercícios" : "exercício"}</span>${reps ? `<span>${icon("timer.svg")}${reps}+ reps</span>` : w === "E" ? `<span>${icon("timer.svg")}15 min</span>` : ""}`;
    return `<${tag} class="wcard${t.foco === "Opcional" ? " pending" : ""}" ${href} aria-label="${nomeSemana(w)}, ${w === "E" ? "" : DIAS[d]}: ${esc(t.titulo)}">
      <img class="cover" src="${imgDe(t)}" alt="" loading="lazy">
      <span class="pill glass">${icon("calendar-14.svg")}${w === "E" ? "Plano B" : `${DIAS[d]} · ${esc(t.foco)}`}</span>
      <div class="bottom">
        <div class="info"><h3>${esc(t.titulo)}</h3><div class="meta">${meta}</div></div>
        ${botao}
      </div></${tag}>${!link && t.ex.length ? btnOntem(`plano:${w}:${d}`, hoje) : ""}`;
  }

  function weekStrip() {
    const seg = mondayOf(hoje);
    return INICIAIS.map((l, i) => {
      const k = keyOf(addDays(seg, i));
      let c = feito(k) ? "b" : parcial(k) ? "l" : "";
      if (i === hojeDia) c += " today";
      return `<div class="day"><span class="sq ${c}"></span>${l}</div>`;
    }).join("");
  }

  /* Músculos trabalhados por exercício de calistenia (Caminho do Monge e programa de exemplo)
     e o mapa da imagem (assets/musculos/<mapa>.webp) */
  const MUSC_EX = {
    flexao: ["empurrar", "Peitoral, tríceps e ombros (frente), com o core firme"],
    "flexao-comum": ["empurrar", "Peitoral, tríceps e ombros (frente), com o core firme"],
    "flexao-leve": ["empurrar", "Peitoral, tríceps e ombros (frente)"],
    "flexao-diamante": ["empurrar", "Tríceps (ênfase), peitoral e ombros"],
    "flexao-aberta": ["empurrar", "Peitoral (ênfase), ombros e tríceps"],
    "flexao-mike-tyson": ["empurrar", "Tríceps, peitoral e ombros"],
    "flexao-explosiva": ["empurrar", "Peitoral, tríceps e ombros, com potência"],
    "flexao-arqueiro": ["empurrar", "Peitoral e tríceps com mais carga num braço, ombros e core"],
    "flexao-unilateral": ["empurrar", "Peitoral, tríceps, ombros e core (anti-rotação)"],
    "flexao-inclinada": ["empurrar", "Peitoral, tríceps e ombros (versão mais leve)"],
    "flexao-pes-elevados": ["empurrar", "Peitoral superior, ombros e tríceps"],
    "mergulho-banco": ["empurrar", "Tríceps (ênfase), peitoral e ombros"],
    "pseudo-planche": ["ombros", "Ombros (frente), peitoral, tríceps, bíceps e core"],
    "flexao-militar": ["ombros", "Ombros e tríceps, com peitoral superior"],
    "flexao-pike": ["ombros", "Ombros, tríceps e trapézio"],
    hspu: ["ombros", "Ombros, tríceps e trapézio, com core para estabilizar"],
    "barra-aberta": ["puxar", "Dorsais (largura das costas), bíceps e parte de trás dos ombros"],
    "barra-fechada": ["puxar", "Dorsais, bíceps e antebraços"],
    "barra-pronada": ["puxar", "Dorsais, bíceps, trapézio e antebraços"],
    "barra-negativa": ["puxar", "Dorsais e bíceps (fase de descida), antebraços"],
    "barra-isometrica": ["puxar", "Bíceps, dorsais e antebraços (isometria)"],
    "barra-uma-mao": ["puxar", "Dorsais e bíceps de um lado, antebraço e core"],
    "chin-up": ["puxar", "Bíceps (ênfase) e dorsais, com antebraços"],
    "drop-aberta": ["puxar", "Dorsais, meio das costas, bíceps e antebraços (até a falha)"],
    "drop-supinada": ["puxar", "Bíceps, dorsais e meio das costas (até a falha)"],
    "barra-australiana": ["puxar", "Meio das costas (romboides e trapézio), dorsais, bíceps e parte de trás dos ombros"],
    "remada-aberta": ["puxar", "Meio das costas, parte de trás dos ombros e bíceps"],
    "remada-fechada": ["puxar", "Dorsais (ênfase), bíceps e meio das costas"],
    "remada-uma-mao": ["puxar", "Dorsal e meio das costas de um lado, bíceps e core (anti-rotação)"],
    "remada-australiana-fin": ["puxar", "Meio das costas, dorsais e bíceps"],
    abdominal: ["core", "Reto abdominal"],
    "abdominal-bicicleta": ["core", "Oblíquos e reto abdominal"],
    "abdominal-canivete": ["core", "Reto abdominal inteiro e flexores do quadril"],
    "abdominal-pendurado": ["core", "Abdômen inferior, flexores do quadril e pegada (antebraços)"],
    "elevacao-pernas": ["core", "Abdômen inferior e flexores do quadril"],
    "core-barra": ["core", "Abdômen, oblíquos, flexores do quadril e pegada"],
    "l-sit": ["core", "Abdômen, flexores do quadril, tríceps e ombros"],
    "dragon-flag": ["core", "Abdômen inteiro, lombar e dorsais"],
    hollow: ["core", "Abdômen (reto e transverso) e flexores do quadril"],
    prancha: ["core", "Abdômen (transverso e reto), ombros e glúteos"],
    "prancha-lateral": ["core", "Oblíquos, quadrado lombar e ombro de apoio"],
    "rkc-plank": ["core", "Abdômen, glúteos, quadríceps e dorsais em tensão total"],
    agachamento: ["inferiores", "Quadríceps, glúteos e posteriores"],
    "agachamento-sumo": ["inferiores", "Glúteos, adutores (parte interna da coxa) e quadríceps"],
    "agachamento-bulgaro": ["inferiores", "Quadríceps e glúteos (uma perna por vez), com equilíbrio"],
    "agachamento-isometrico": ["inferiores", "Quadríceps e glúteos (isometria)"],
    "pistol-squat": ["inferiores", "Quadríceps, glúteos e equilíbrio (uma perna)"],
    afundo: ["inferiores", "Quadríceps, glúteos e posteriores"],
    "afundo-reverso": ["inferiores", "Glúteos (ênfase), quadríceps e posteriores"],
    "flexao-nordica-reversa": ["inferiores", "Quadríceps (ênfase) e flexores do quadril"],
    "ponte-gluteos": ["gluteos", "Glúteos e posteriores da coxa"],
    superman: ["gluteos", "Lombar, glúteos e posteriores"],
    "panturrilha-em-pe": ["panturrilha", "Panturrilhas (gastrocnêmio e sóleo)"],
    "panturrilha-unilateral": ["panturrilha", "Panturrilhas (uma perna por vez)"],
    "agachamento-salto": ["pernas", "Quadríceps, glúteos e panturrilhas (pliometria), com core"],
    pulos: ["pernas", "Quadríceps, glúteos e panturrilhas (pliometria), com core"],
    trote: ["pernas", "Pernas, glúteos e panturrilhas (aquecimento)"],
    caminhada: ["pernas", "Pernas e glúteos, em ritmo leve"],
    "tiro-200": ["pernas", "Quadríceps, posteriores, glúteos e panturrilhas (velocidade)"],
    alongamento: ["corpo", "Corpo inteiro (mobilidade e flexibilidade)"],
  };
  // Bloco "músculos + mapa" usado nos cards de exercício e de vídeo
  const muscHtml = (texto, mapa, nome) => texto ? `<details class="musc"><summary><span>💪 ${esc(texto)}</span></summary>
    ${mapa ? `<img src="${A(`musculos/${mapa}.webp`)}" alt="Mapa muscular de ${esc(nome)}: ${esc(texto)}" loading="lazy" width="900" height="675">` : ""}</details>` : "";
  function exCard(e, editavel) {
    const sets = editavel ? (logHoje()?.sets?.[e.id] || []) : [];
    const prev = anterior(e.id), rec = recorde(e.id);
    const tiro = e.un === "tiro";
    const total = tiro ? sets.length : soma(sets), pct = Math.min(100, Math.round((total / e.meta) * 100));
    const ok = total >= e.meta;
    const u = UN[e.un];
    const resta = e.meta - total;
    const minR = typeof e.r === "string" ? parseInt(e.r, 10) : e.r;
    const sug = tiro ? (prev ? prev.best : 35) : Math.max(1, Math.min(resta > 0 ? resta : minR, prev ? prev.best : Math.min(minR, 20)));
    return `<div class="ex${ok ? " done" : ""}" data-ex="${e.id}">
      <div class="ex-top">
        <span class="ex-name"><span class="ex-check">${check}</span>${esc(e.nome)}</span>
        <button class="ask" data-ask="${e.id}" aria-label="Perguntar ao Coach AI sobre ${esc(e.nome)}">${icon("circle-question.svg", 20)}</button>
      </div>
      <div class="ex-tags">
        <span class="pill gray">${prescricao(e)}</span>
        ${prev ? `<span class="pill gray">Última ${tiro ? prev.best : prev.total}${u}</span>` : ""}
        ${rec ? `<span class="pill gray">${icon("zap.svg")}${tiro ? "Melhor" : "Máx"} ${rec}${u}</span>` : ""}
      </div>
      ${e.obs ? `<p class="ex-obs">${esc(e.obs)}</p>` : ""}
      ${mercadoCta(equipDoEx(`${e.id} ${e.nome}`))}
      ${MUSC_EX[e.id] ? muscHtml(MUSC_EX[e.id][1], MUSC_EX[e.id][0], e.nome) : ""}
      ${editavel ? `
      <div class="sets">
        ${sets.map((s, i) => `<button class="set" data-del="${i}" title="Toque para remover" aria-label="Série ${i + 1}: ${s}${u}. Toque para remover">${s}${u}</button>`).join("")}
        <form class="add-set" data-add="${e.id}">
          <input type="number" inputmode="numeric" min="1" max="900" value="${sug}" aria-label="${tiro ? "Tempo em segundos do tiro" : e.un === "reps" ? "Repetições da série" : "Valor da série"} ${sets.length + 1} de ${esc(e.nome)}">
          <button type="submit" class="btn btn-blue">${tiro ? "+ Tiro" : "+ Série"}</button>
        </form>
      </div>
      <div class="progress"><div class="bar"><i style="width:${pct}%"></i></div><span>${tiro ? `${total}/${e.meta} tiros` : `${total}/${e.meta}${u}`}</span></div>` : ""}
    </div>`;
  }

  function stat(ic, val, lbl, { up = false, edit = "" } = {}) {
    const tag = edit ? "button" : "div";
    return `<${tag} class="stat${edit ? " editable" : ""}" ${edit ? `data-edit="${edit}" aria-label="Editar ${lbl}"` : ""}><span class="stat-ico">${icon(ic, 16)}</span>
      <div class="stat-val"><strong>${val}</strong><span${up ? ' class="up"' : ""}>${lbl}</span></div></${tag}>`;
  }

  /* Insanity: componentes */
  const INS_IMG = { Cardio: ["cardio-1", "cardio-2"], Intervalos: ["cardio-2", "cardio-1"], Tabata: ["potencia-1", "potencia-2"], Potência: ["potencia-2", "potencia-1"], Pliometria: ["potencia-1"],
    Teste: ["teste-1"], Core: ["core-2", "core-1"], Abdômen: ["core-1", "core-2"], Força: ["forca-1"], Luta: ["luta-1"], Recuperação: ["recuperacao-1"] };
  const progSwitch = (on) => {
    // Rótulo da aba diz O QUE é + quem é o mestre: usuário novo não conhece os nomes internos.
    const ROTULO_ABA = { plano: "Monge · Mei", ninja: "HIIT em casa · Kenji", insanity: "HIIT em vídeo", insanity60: "HIIT em vídeo 60d", cf: "CrossFit · Freya" };
    const abas = [["plano", ROTULO_ABA.plano], ...VPROGS.map((p) => [p.k, ROTULO_ABA[p.k] || p.curto || p.nome]), ...IAK.map((k) => [k, progDe(k)?.curto || IA[k].nome]), ["cf", ROTULO_ABA.cf]].filter(([k]) => liberado(k));
    const rolar = abas.length > 4; // muitas abas: vira uma faixa que rola para o lado
    return `<nav class="seg prog${rolar ? " rolar" : ""}" aria-label="Programa" ${rolar ? "" : `style="grid-template-columns:repeat(${abas.length},1fr)"`}>
      ${abas.map(([r, nome]) => `<a href="#/${r}" class="${on === r ? "on" : ""}"${on === r ? ' aria-current="page"' : ""}>${esc(nome)}</a>`).join("")}</nav>`;
  };
  function insCard(p, w, d, { link = true } = {}) {
    const P = VP[p], t = insDia(p, w, d), tag = link ? "a" : "div";
    const min = soma(t.ids.map((id) => INSV[id].min || 0));
    const k = S[p].inicio ? insData(p, w, d) : null;
    const ok = k && (insDiaOk(p, k) || !!insRepostoEm(p, w, d));
    const un = P.player ? ["treino", "treinos"] : ["vídeo", "vídeos"];
    const meta = t.ids.length ? `<span>${icon("timer.svg")}${min ? `${min} min` : un[0]}</span><span>${icon("zap.svg")}${t.ids.length} ${t.ids.length > 1 ? un[1] : un[0]}</span>` : `<span>${t.fim ? "Programa concluído" : "Recupere o corpo"}</span>`;
    return `<${tag} class="wcard${t.ids.length ? "" : " pending"}" ${link && t.ids.length ? `href="#/${p}/${w}/${d}"` : ""} aria-label="${esc(P.nome)}, semana ${w + 1}, ${DIAS[d]}: ${esc(t.titulo)}">
      <img class="cover" src="${A(C(t.ids.length ? (INS_IMG[INSV[t.ids[0]].tipo] || ["cardio-1"])[(Math.floor(d / 2) + w) % (INS_IMG[INSV[t.ids[0]].tipo] || ["cardio-1"]).length] : "recuperacao-1"))}" alt="" loading="lazy">
      <span class="pill glass">${icon("calendar-14.svg")}${DIAS[d]} · ${t.ids.length ? esc(INSV[t.ids[0]].tipo) : "Descanso"}${ok ? " · ✓" : ""}</span>
      <div class="bottom"><div class="info"><h3>${esc(t.titulo)}</h3><div class="meta">${meta}</div></div></div></${tag}>${!link && t.ids.length ? btnOntem(`ins:${p}:${w}:${d}`) : ""}`;
  }
  // editavel = dia do calendário que já chegou. Fora disso (extra, bônus, dia futuro, programa não iniciado),
  // o vídeo é "avulso": se fizer, conta como treino de hoje.
  function insVideoCard(p, id, k, editavel, rotulo = "", rep = "") {
    const P = VP[p], v = INSV[id], av = !editavel, kk = editavel ? k : hojeKey;
    const l = S[p].logs[kk] || { feitos: [], max: {} };
    const ok = (av ? l.avulso || [] : l.feitos).includes(id);
    const hist = P.maxOut ? insMaxHist(p, id) : [], ant = hist.filter((h) => h.k < k).pop(), best = hist.length ? Math.max(...hist.map((h) => h.seg)) : 0;
    const link = insLink(id);
    const fit = v.fitTest && P.fitTest, fitAnt = fit ? fitHist(p).filter((h) => h.k < kk).pop() : null;
    const boss = LIGAS_CHEFES && (id === "cardio-challenge" || v.fitTest) ? chefes().find((c) => c.k === (v.fitTest ? "shaunt-ft" : "shaunt-cc")) : null;
    return `${boss ? chefeBanner(boss, boss.derrotado ? "Chefe já derrotado · revanche" : "Dia de chefe!") : ""}<div class="ex ins${ok ? " done" : ""}" data-ins="${id}" data-kc="${k || ""}" data-ed="${editavel ? 1 : 0}" data-rep="${rep}">
      <div class="ex-top">
        <span class="ex-name"><span class="ex-check">${check}</span><span>${rotulo ? `<small class="ins-rot">${esc(rotulo)}</small>` : ""}${esc(v.nome)}</span></span>
        <button class="ask" data-ask-ins="${id}" data-p="${p}" aria-label="Perguntar ao Coach AI sobre ${esc(v.nome)}">${icon("circle-question.svg", 20)}</button>
      </div>
      <div class="ex-tags">
        ${v.min ? `<span class="pill gray">${v.min} min</span>` : ""}<span class="pill gray">${esc(v.tipo)}</span>
        ${ant ? `<span class="pill gray">Último Max Out ${v.min && ant.seg >= v.min * 60 ? "até o fim 🏆" : mmss(ant.seg)}</span>` : ""}
        ${best ? `<span class="pill gray">${icon("zap.svg")}Melhor ${v.min && best >= v.min * 60 ? "até o fim" : mmss(best)}</span>` : ""}
        ${fitAnt ? `<span class="pill gray">Fit Test anterior: ${soma(fitAnt.fit.map((n) => n || 0))} reps</span>` : ""}
      </div>
      <p class="ex-obs">${esc(v.desc)}</p>
      ${muscHtml(v.musculos, v.mapa, v.nome)}
      ${estHtml(id)}
      ${v.player ? `<button class="btn btn-blue ins-play" data-nj-play="${id}" data-p="${p}" data-k="${kk}" data-rep="${rep}">▶ Começar treino</button>`
        : link ? `<button class="btn btn-blue ins-play" data-ins-play="${id}">▶ Assistir</button>`
        : uid ? `<button class="btn btn-blue ins-play" data-ins-carregar>▶ Carregar vídeos</button>` : `<p class="ex-obs">Entre com sua conta para assistir aos vídeos.</p>`}
      ${fit ? `<form class="fit-test" data-fit="${id}" data-p="${p}" data-k="${kk}" data-rep="${rep}">
        <div class="fit-grid">${P.fitTest.map((m, i) => `<label><span>${esc(m)}</span><input type="number" inputmode="numeric" min="0" max="999" name="m${i}" value="${l.fit?.[i] ?? ""}" placeholder="${fitAnt?.fit[i] ?? "reps"}" aria-label="Repetições de ${esc(m)}"></label>`).join("")}</div>
        <button type="submit" class="btn btn-blue">Salvar Fit Test</button>
      </form>` : ""}
      ${av && !rep ? `<p class="ex-obs avulso">Fora do calendário de hoje: se fizer, conta como treino de hoje.</p>` : ""}
      <div class="ins-row">
        ${P.maxOut && l.max?.[id] ? `<span class="ins-max-ok" title="Registrado: não dá para alterar">${l.fim?.[id] ? "🏆 Sem Max Out · até o fim" : `🔒 Max Out ${mmss(l.max[id])}`}</span>` : P.maxOut ? `<form class="add-set ins-max" data-max="${id}" data-p="${p}" data-k="${kk}" data-rep="${rep}">
          <input type="text" inputmode="numeric" maxlength="5" placeholder="mm:ss (ex.: 130 = 1:30)" value="${l.max?.[id] ? mmss(l.max[id]) : ""}" aria-label="Tempo do Max Out em ${esc(v.nome)} (minutos:segundos)">
          <button type="submit" class="btn btn-blue">Max Out</button>
        </form>` : ""}
        ${ok && P.maxOut && l.max?.[id] ? `<span class="btn btn-outline done ins-feito travado" title="Registrado com Max Out: não dá para desmarcar">Feito ✓</span>` : `<button class="btn btn-outline${ok ? " done" : ""} ins-feito" data-ins-feito="${id}" data-p="${p}" data-k="${kk}" data-av="${av ? 1 : 0}" data-rep="${rep}">${ok ? "Feito ✓" : "Marcar feito"}</button>`}
      </div>
      ${P.maxOut && !l.max?.[id] && v.min && (editavel || rep) ? `<button class="lnk-btn ins-fim" data-ins-fim="${id}" data-p="${p}" data-k="${kk}" data-rep="${rep}">🏆 Não parei: fui até o fim</button>` : ""}
    </div>`;
  }

  /* ---------- Telas ---------- */
  let planoSemana = null; const insSemana = {};
  const telas = {
    login() {
      setToolbar(null);
      if (loginModo) return telaLoginEmail();
      return `<section class="screen login">
        <div class="login-photo"><img src="${A("login-muralha-v2.svg")}" alt="Mestres do Nexus Quest na muralha olhando a cidade à noite"></div>
        <div class="login-topo">
          <img class="login-logo" src="assets/logo-nexus-quest.svg" width="88" height="88" alt="Nexus Quest">
          <h1>Seu treino virou uma quest.</h1>
        </div>
        <div class="login-panel">
          <div class="top">
            <button class="btn btn-google" id="google">${icon("google.svg", 16)}Fazer login com Google</button>
            <button class="btn btn-email" id="email-login">Entrar com e-mail e senha</button>
            <button class="visitante" id="visitante">Entrar como visitante</button>
          </div>
          <small>©2026 Nexus Quest</small>
        </div></section>`;
    },

    onboarding() {
      setToolbar(null);
      return `<section class="screen quiz" id="quiz"></section>`;
    },

    home() {
      setToolbar("home");
      if (ENXUTO) return homeEnxuta();
      const { w, d } = ativoHoje();
      const ult = ultimoTreino();
      const parado = ult && diffDays(parseKey(ult), hoje) > 7 && !parcial(hojeKey);
      return `<section class="screen has-toolbar acamp">
        ${acampTopo()}
        ${coachAvisoHome()}
        ${aguaRapida()}
        ${acampEnergia()}
        ${acampProximo(w, d)}
        ${parado ? `<p class="note retomada ac-pad"><b>Voltou? 💪 Protocolo de retomada:</b> nem do zero, nem do máximo. Faça o treino de hoje dentro da sua capacidade atual e recupere o ritmo nos próximos dias.</p>` : ""}
        ${acampTrilhas()}
        <div class="section ac-extras">
          ${d7Convites()[0] || cgRecebidos()[0] ? d7Home() : ""}
          ${grupoHome()}
          ${desafioHome()}
          ${pesagemPendente() ? `<details class="ac-linha ac-det"><summary><span class="ac-li-ic">⚖️</span><span><b>Pesagem da semana</b><small>Anote o peso e veja a evolução · +${XP.pesagem} XP</small></span><em>Anotar</em></summary><div class="ac-pz">${pesagemForm(true)}</div></details>` : ""}
          ${auxiliarHome()}
          <div class="ac-acoes">${ativHome()}${w !== "E" && liberado("plano") ? `<a class="emerg" href="#/treino/E/0"><span>${icon("zap-blue.svg", 20)}</span><div><strong>Sem tempo hoje?</strong><small>Treino de emergência · 15 min · 100/100/100</small></div></a>` : ""}</div>
        </div></section>`;
    },

    plano(sem) {
      setToolbar("plano");
      const atual = Math.max(0, semanaDe(hoje));
      const w = sem !== undefined && PROGRAMA[sem] ? Number(sem) : planoSemana ?? atual;
      planoSemana = w;
      return `<section class="screen has-toolbar">
        <div class="banner" style="--grad: linear-gradient(238.09deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.8) 100%)">
          <div class="banner-bg"><img class="plano-img" src="${A("banner-plano.jpg")}" alt=""></div>
          <span class="logo-txt">Nexus Quest</span>
          <div class="plano-title">
            <span class="pill blue">${icon("goal.svg", 16)}${esc(NOME_PROG)}</span>
            <h1>Plano de Treino</h1>
          </div>
        </div>
        ${progSwitch("plano")}
        <div class="week-tabs" role="tablist">
          ${PROGRAMA.map((s, i) => `<a role="tab" aria-selected="${i === w}" class="wtab${i === w ? " on" : ""}" href="#/plano/${i}">
            <strong>Semana ${i + 1}${i === atual ? " •" : ""}</strong><span>${s.nome}</span></a>`).join("")}
        </div>
        <p class="note week-note">${PROGRAMA[w].nota}</p>
        <div class="list" style="padding-top:8px">${PROGRAMA[w].dias.map((_, d) => workoutCard(w, d)).join("")}</div></section>`;
    },

    treino(w, d) {
      w = w === "E" ? "E" : Number(w); d = Number(d);
      const t = treino(w, d);
      if (!t || !(d >= 0 && d < 7)) return telas.plano();
      setToolbar("plano");
      const at = ativoHoje();
      const ehHoje = at.w === w && at.d === d;
      const head = `<div class="page-head">
          <a class="icon-btn" href="${ehHoje || w === "E" ? "#/home" : `#/plano/${w}`}" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a>
          <h1>${ehHoje ? "Treino de Hoje" : w === "E" ? "Treino de Emergência" : `Semana ${w + 1} · ${DIAS[d]}`}</h1><span class="spacer"></span></div>`;
      if (!t.ex) {
        return `<section class="screen has-toolbar"><div class="list" style="gap:20px">${head}${workoutCard(w, d, { link: false })}
          <p class="note">Os exercícios da <b>Semana ${w + 1} · ${PROGRAMA[w].nome}</b> ainda não foram cadastrados. Envie o PDF dessa semana para montar o treino de ${esc(t.foco.toLowerCase())}.</p></div></section>`;
      }
      const botao = ehHoje ? `<button class="btn btn-blue" id="iniciar">${timer.ativo ? relogio() : timer.seg ? "Continuar" : "Iniciar treino"}</button>` : "";
      const notas = [w !== "E" ? PROGRAMA[w].nota : "", t.obs ? esc(t.obs) : ""].filter(Boolean);
      return `<section class="screen has-toolbar"><div class="list" style="gap:20px">
        ${head}
        ${workoutCard(w, d, { link: false, botao, hoje: ehHoje ? "" : `<button type="button" class="btn btn-outline" id="trocar" data-w="${w}" data-d="${d}" style="flex:1">Fazer este treino hoje</button>` })}
        ${notas.length ? `<div class="note-box">${notas.map((n) => `<p>${n}</p>`).join("")}</div>` : ""}
        ${ehHoje ? corridaHoje(t) : ""}
        <div class="ex-list">${t.ex.map((e) => exCard(e, ehHoje)).join("")}</div>
        ${ehHoje ? exxHtml("cal") : ""}
        ${ehHoje ? `<button class="btn btn-outline${feito(hojeKey) ? " done" : ""}" id="concluir">${feito(hojeKey) ? "Treino concluído ✓" : "Concluir treino"}</button>` : ""}
        ${ehHoje && feito(hojeKey) ? `<button class="btn btn-outline btn-strava" id="resumo">Copiar resumo para o Strava</button>` : ""}
        </div></section>`;
    },


    dojo(p1) { setToolbar("dojo"); return DOJO_MOV[p1] ? dojoMovimento(DOJO_MOV[p1]) : dojoHome(dojoAbas.has(p1) ? p1 : "como"); },
    evolucao() {
      setToolbar("evolucao");
      const seq = sequencia();
      return `<section class="screen has-toolbar">
        <header class="header"><span class="logo-txt dark">Nexus Quest</span></header>
        ${evoSwitch("eu")}
        <div style="padding:16px 20px 0">
          <div class="streak">
            <img class="cover" src="${A(seq > 0 ? "streak-fire.jpg" : "streak-gray.jpg")}" alt="">
            <span class="streak-icon">${icon(seq > 0 ? "streak-icon.svg" : "streak-icon-gray.svg", 32)}</span>
            <div class="streak-num"><strong>${seq} ${seq === 1 ? "dia" : "dias"}</strong><span>Sequência Atual</span></div>
          </div>
        </div>
        ${fichaMini()}
        <button type="button" class="evo-card" data-evo-foto><span class="stat-ico">${icon("camera.svg", 18)}</span>
          <span><strong>Evolução por foto</strong><span class="t">Check-in de frente e de lado a cada 15 dias. Só você vê.</span></span></button>
        <div class="section evo-dash">
          ${resumoEvo()}
          <div class="sec-head"><h2>Consistência</h2><span>meta ${metaSemana()} por semana</span></div>
          ${cartaoTreinos()}
          ${calendarioEvo()}
          ${cartaoMinutos()}
        </div>
        <div class="section evo-dash">
          <div class="sec-head"><h2>Equilíbrio do treino</h2><span>4 semanas</span></div>
          ${radarEquilibrio()}
        </div>
        <div class="section evo-dash">
          <div class="sec-head"><h2>Evolução nos movimentos</h2></div>
          ${radarMovimentos()}
          <div class="sec-head" style="margin-top:6px"><h2>Progresso por exercício</h2></div>
          ${cartaoExercicio()}
        </div>
        <div class="section"><div class="sec-head"><h2>Conquistas</h2></div>${medalhas()}</div>
        ${VPROGS.some((P) => P.maxOut) ? `<div class="section evo-dash"><div class="sec-head"><h2>Max Out · ${esc(NOMES_MAXOUT)}</h2></div><div id="max-box">${cartaoMaxOut()}</div></div>` : ""}
        ${VPROGS.filter((P) => P.fitTest && fitHist(P.k).length).map((P) => `<div class="section"><div class="sec-head"><h2>Fit Test · ${esc(P.nome)}</h2></div>${tabelaFitTest(P.k)}</div>`).join("")}
        ${secaoAtividades()}
        ${secaoCorridas()}</section>`;
    },

    grupo: (p1, p2) => telaGrupo(p1, p2),

    perfil() {
      setToolbar("perfil");
      const w = semanaDe(hoje);
      const P = S.perfil;
      const n = meuNivel(), T = TRILHAS[trilha()], prog = progDe(principal());
      const num = (v, l) => `<div style="background:var(--secondary);border-radius:16px;padding:14px"><strong style="display:block;font-size:20px">${v}</strong><small style="color:var(--muted)">${l}</small></div>`;
      const grupo = (t) => `<h2 style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:8px 0 -8px">${t}</h2>`;
      const item = (t, sub, corpo) => `<details style="background:var(--secondary);border-radius:16px;padding:14px 16px"><summary style="cursor:pointer;list-style:none"><strong style="display:block;font-size:16px">${t} <span style="float:right;color:var(--muted)">›</span></strong><small style="color:var(--muted)">${sub}</small></summary><div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">${corpo}</div></details>`;
      const link = (href, ic, t, sub) => `<a href="${href}" style="background:var(--secondary);border-radius:16px;padding:14px 16px;text-decoration:none;color:inherit;display:block"><strong style="display:block;font-size:16px">${ic} ${t} <span style="float:right;color:var(--muted)">›</span></strong><small style="color:var(--muted)">${sub}</small></a>`;
      const fichaResumo = S.ficha ? (() => { const f = fichaAtual(); return link("#/ficha", "🃏", "Ficha de herói", `Rank ${f.rank} → meta ${S.ficha.meta} · ${ATRIB.map(([k, r]) => `${r} ${f.attrs[k]}`).join(" · ")}`); })()
        : link("#/ficha", "🃏", "Monte a sua ficha de herói", `${QUIZ.length} perguntas rápidas · +${XP.ficha} XP · rank, atributos e meta de 30 dias`);
      return `<section class="screen has-toolbar">
        <header class="header"><span class="logo-txt dark">Nexus Quest</span></header>
        ${ENXUTO ? enxHeroiSeg("perfil") : ""}
        <div style="padding:20px;display:flex;flex-direction:column;gap:16px">
          <div style="background:var(--secondary);border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:12px">
            <div class="profile">
              <button class="foto-btn" id="trocar-foto" aria-label="Trocar foto de perfil"><img src="${esc(fotoPerfil())}" alt="Foto de ${esc(nomeCompleto())}" referrerpolicy="no-referrer"><span class="foto-cam" aria-hidden="true">📷</span><img class="foto-classe" src="${classeImg(n.slug)}" alt="" aria-hidden="true"></button>
              <input type="file" id="foto-arquivo" accept="image/*" hidden>
              <div><button class="nome-btn" id="trocar-nome" ${S.user ? "" : "disabled"}><strong>${esc(nomeCompleto())}</strong></button><span>${esc(n.classe)} · ${esc(T.nome)}${prog ? ` · ${esc(prog.nome)}` : ""}</span>${uid && S.user?.email ? `<span>${esc(S.user.email)}</span>` : `<span>${esc(NOME_PROG)} · Semana ${Math.max(w, 0) + 1}</span>`}${d7TituloDe(S) ? `<span class="pf-titulo">🎖️ ${esc(d7TituloDe(S))}</span>` : ""}</div></div>
            <div><div style="display:flex;justify-content:space-between;align-items:baseline"><strong>NÍVEL ${n.nivel}${n.nivel >= NIVEL_MAX ? " · máximo" : ""}</strong><span>${n.xp.toLocaleString("pt-BR")} XP</span></div>
            <span class="xp-bar" style="margin:8px 0 6px"><i style="width:${n.pct}%"></i></span>
            <small style="color:var(--muted)">${n.nivel < NIVEL_MAX ? `Faltam ${(n.fim - n.xp).toLocaleString("pt-BR")} XP para o nível ${n.nivel + 1}` : "Nível máximo alcançado"}</small></div>
          </div>
          ${fichaPerfil()}
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
            ${num(`${sequencia()} ${sequencia() === 1 ? "dia" : "dias"}`, "sequência")}
            ${num(`${feitosSemana()}/${metaSemana()}`, "na semana")}
            ${num(treinosFeitos(), "treinos")}
          </div>
          ${fichaResumo}
          ${S.dono ? link("pose-poc.html", "📷", "POC MediaPipe Pose (só dono)", "Câmera, esqueleto e contagem de reps — teste do Coach") : ""}
          ${grupo("Meu treino")}
          ${item("Programa principal", prog ? esc(prog.nome) : "Escolha seu programa", `
            ${trilhaHtml()}
            <div class="field">
              <span class="field-lbl">Seu programa principal</span>
              <div class="prog-cat">${CATALOGO.map((x, i) => `<button class="prog-opt${principal() === x.k ? " on" : ""}${travado(x.k) ? " lock" : ""}" data-principal="${x.k}"${travado(x.k) ? ' aria-disabled="true"' : ""}>
                <span class="po-n">${travado(x.k) ? "🔒" : i + 1}</span><span class="po-txt"><strong>${esc(x.nome)}</strong><small>${travado(x.k) ? esc(motivoTrava(x.k)[0].toUpperCase() + motivoTrava(x.k).slice(1)) : `${esc(x.nivel)}${S.nivel === x.nivel ? " · seu nível" : ""}`}</small></span>${principal() === x.k ? "<b>✓</b>" : ""}</button>`).join("")}</div>
            </div>
            ${liberado("plano") ? `<div class="field">
              <span class="field-lbl">Em qual semana do programa você está?</span>
              <div class="seg">${PROGRAMA.map((s2, i) => `<button class="${i === w ? "on" : ""}" data-semana="${i}">${i + 1}</button>`).join("")}</div>
            </div>` : ""}`)}
          ${ENXUTO ? link("#/arsenal", "🎒", "Meus equipamentos", "O Sensei monta os treinos com o que você tem") : ""}
          ${grupo("Progresso")}
          ${link("#/evolucao", "📈", "Evolução", "Peso, fotos e consistência")}
          ${link("#/album", "🏆", "Álbum e conquistas", "Cartas e medalhas")}
          ${item("Corpo e medidas", "Peso, altura, idade e evolução do corpo", `
            <div class="stats-grid">
              ${stat("weight.svg", P.peso || "—", "Peso (kg)", { edit: "peso" })}
              ${stat("ruler.svg", P.altura || "—", "Altura (cm)", { edit: "altura" })}
              ${stat("user-small.svg", P.idade || "—", "Idade (anos)", { edit: "idade" })}
              ${stat("circle-check.svg", treinosFeitos(), "Treinos feitos")}
            </div>
            ${evolucaoCorpoHtml()}`)}
          ${item("Meus recordes", uid ? "Visíveis para a sua guilda" : "Seus melhores resultados", `
            <div class="perfil-rec">
              ${recordesHtml(linhasLocais(), "Registre o Max Out no MAX:30 ou faça o Fit Test do Insanity para ver seus recordes aqui.")}
            </div>`)}
          ${item("Nível, etapa e ligas", `Nível ${n.nivel} · ${esc(n.classe)}`, `
            ${nivelCard()}
            ${ligasPerfilHtml(linhasLocais(), true, meuOpts())}`)}
          ${grupo("Conta")}
          ${ENXUTO && uid ? proCardHtml() : ""}
          ${item("Ajustes", "Tema, backup, sair e privacidade", `
            ${uid ? "" : `<div class="note-box"><p>Você está como <b>visitante</b>: seus treinos ficam só neste aparelho. Entre com uma conta para salvar na nuvem, participar de guildas e aparecer no ranking.</p><button class="btn btn-blue" id="ir-login">Entrar ou criar conta</button></div>`}
            <div class="field">
              <span class="field-lbl">Aparência</span>
              <div class="tema-seg" role="group" aria-label="Tema">${[["claro", "☀️ Claro"], ["escuro", "🌙 Escuro"], ["auto", "Automático"]].map(([v, l]) => `<button type="button" data-tema="${v}" aria-pressed="${temaEscolhido() === v}">${l}</button>`).join("")}</div>
            </div>
            ${tgCard()}
            <div class="field">
              <span class="field-lbl">${uid ? "Seus treinos ficam salvos na sua conta e neste aparelho." : "Seus dados ficam salvos neste aparelho. Faça backup de vez em quando."}</span>
              <div class="row2">
                ${uid ? `<button class="btn btn-outline" id="sincronizar-agora">Sincronizar agora</button>` : ""}
                <button class="btn btn-outline" id="exportar">Exportar backup</button>
                <button class="btn btn-outline" id="importar">Importar backup</button>
              </div>
              <input type="file" id="arquivo" accept="application/json,.json" hidden>
            </div>
            <button class="btn logout" id="sair">${uid ? "Sair da conta" : "Sair do modo visitante"}${icon("log-out.svg", 16)}</button>
            <div class="conta-legal"><a href="/privacidade" target="_blank" rel="noopener">Privacidade e seus dados</a>${uid ? `<button type="button" class="btn-excluir" id="excluir-conta">Excluir minha conta</button>` : ""}</div>`)}
        </div></section>`;
    },
  };
  VKEYS.forEach((p) => { telas[p] = (p1, p2) => telaVideo(p, p1, p2); });

  /* ==========================================================
     Programas montados pelo Coach AI: Hipertrofia (academia) e Calistenia 21 dias.
     Mesmo motor: entrevista no chat do Coach → /api/hiper monta o plano → registro de cada série (carga, repetições
     ou tempo) com contador de séries, cronômetro, descanso, grupos musculares, dicas/vídeo e revisão com o histórico.
     S[pk] = { perfil, etapa, plano, inicio, logs: { data: { d, w, sets: { id: [{ kg, r }] }, done } }, checkins, msgs, anterior, atualizado }
     plano.dias = [{ dia (0 = seg), semana? (só no 21 dias), titulo, foco, rodadas?, descansoRodada?, exercicios: [{ id, series, reps, descanso, obs }] }]
     ========================================================== */
  const ACAD = window.FITAI_ACADEMIA || [], CAL21 = window.FITAI_CAL21 || [];
  // Desafio 21 dias da Mei em 4 disciplinas (arte aprovada); cardio do catálogo é só aquecimento.
  const C21_DISC = [
    { k: "empurrar", nome: "Empurrar", objetivo: "Planche", ic: "↑", cor: "#ff8a3d", desc: "Flexões e ombros rumo ao planche.",
      prog: "flexao-joelhos flexao-inclinada flexao flexao-diamante flexao-declinada flexao-arqueira pseudo-flexao planche-lean tuck-planche".split(" ") },
    { k: "puxar", nome: "Puxar", objetivo: "Muscle-Up", ic: "T", cor: "#4db8ff", desc: "Costas e barra rumo ao muscle-up.",
      prog: "ativacao-escapular-solo escapula-barra barra-australiana barra-negativa barra-assistida barra barra-supinada barra-ombro-ombro barra-explosiva negativa-muscle-up".split(" ") },
    { k: "pernas", nome: "Pernas", objetivo: "Pistol Squat", ic: "🦵", cor: "#51e07a", desc: "Agachamentos e afundos rumo ao pistol.",
      prog: "agachamento agachamento-sumo afundo afundo-saltando agachamento-salto agachamento-reverencia pistol-suporte".split(" ") },
    { k: "centro", nome: "Centro / Técnica", objetivo: "L-Sit", ic: "◆", cor: "#c77dff", desc: "Core e controle rumo ao L-sit.",
      prog: "prancha canoa-hold tuck-lsit l-sit dragon-flag".split(" ") },
  ];
  const c21DiscDe = (e) => C21_DISC.find((d) => d.k === e?.disciplina) || null;
  const c21DiscsDoTreino = (t) => C21_DISC.filter((d) => (t?.exercicios || []).some((e) => exDe("c21", e.id)?.disciplina === d.k));
  function telaC21Disciplina(k) {
    const d = C21_DISC.find((x) => x.k === k) || C21_DISC[0];
    const doPlano = new Set((S.c21?.plano?.dias || []).flatMap((t) => t.exercicios.map((e) => e.id)));
    const todos = CAL21.filter((e) => e.disciplina === d.k);
    const ordenados = [...d.prog.map((id) => todos.find((e) => e.id === id)).filter(Boolean), ...todos.filter((e) => !d.prog.includes(e.id))];
    const linha = (e, i) => { const rec = iaRecorde("c21", e.id);
      return `<div class="c21-ex"><span class="c21-ex-n">${i + 1}</span><div><strong>${esc(e.nome)}</strong><small>${esc(e.grupo)} · ${e.equip === "corpo" ? "peso do corpo" : e.equip}${doPlano.has(e.id) ? " · no seu plano" : ""}${rec ? ` · recorde ${rec}${e.med === "s" ? "s" : " reps"}` : ""}</small></div>${doPlano.has(e.id) ? "<b>✓</b>" : ""}</div>`; };
    return `<section class="screen has-toolbar">
      <div class="page-head"><a class="icon-btn" href="#/c21" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a><h1>${esc(d.nome)}</h1><span class="spacer"></span></div>
      ${progSwitch("c21")}
      <div class="section"><div class="c21-disc-hero" style="--disc:${d.cor}"><span class="c21-disc-ic">${d.ic}</span><div><strong>Objetivo final: ${esc(d.objetivo)}</strong><p>${esc(d.desc)}</p></div></div>
      <div class="sec-head"><h2>Progressão</h2><span>${d.prog.length} degraus</span></div>
      <div class="c21-exs">${d.prog.map((id, i) => { const e = todos.find((x) => x.id === id); return e ? linha(e, i) : ""; }).join("")}</div>
      <div class="sec-head" style="margin-top:16px"><h2>Todos os exercícios</h2><span>${todos.length}</span></div>
      <div class="c21-exs">${ordenados.map(linha).join("")}</div></div></section>`;
  }
  const IA = {};
  if (ACAD.length) IA.hiper = {
    k: "hiper", nome: "Hipertrofia", rotulo: "Academia", cat: ACAD, banner: "cards/academia-costas.jpg", semanas: 0, carga: true,
    convite: "Treino de academia feito para você", resumoConvite: "O Coach AI faz {n} perguntas rápidas (objetivo, dias, experiência, peso…) e monta seu plano semanal. Depois ele acompanha suas cargas e ajusta o treino toda semana. Cada exercício tem vídeo de execução.",
    intro: "Bora montar seu treino de academia", oQue: "seu plano semanal, com vídeo de execução em cada exercício",
    passos: [
      { k: "objetivo", q: "Qual é o seu principal objetivo?", op: ["Ganhar massa muscular", "Perder gordura", "Definir (perder gordura sem perder músculo)", "Ganhar força", "Saúde e condicionamento"] },
      { k: "experiencia", q: "Há quanto tempo você treina musculação?", op: ["Nunca treinei", "Menos de 6 meses", "De 6 meses a 2 anos", "Mais de 2 anos"] },
      { k: "dias", q: "Quantos dias por semana você consegue treinar?", op: ["2", "3", "4", "5", "6"], fmt: (v) => `${v} dias por semana` },
      { k: "diasSemana", q: "Quais dias ficam melhores?", multi: true },
      { k: "tempo", q: "Quanto tempo você tem para cada treino?", op: ["45 min", "1 hora", "1h15", "1h30"] },
      { k: "local", q: "Onde você vai treinar?", op: ["Academia completa", "Academia simples (poucos aparelhos)", "Em casa com halteres"] },
      { k: "foco", q: "Quer dar prioridade a alguma parte do corpo?", op: ["Equilibrado", "Peito e braços", "Costas e ombros", "Pernas e glúteos", "Abdômen"] },
      { k: "sexo", q: "Para calibrar volume e cargas: qual o seu sexo?", op: ["Masculino", "Feminino", "Prefiro não dizer"] },
      { k: "idade", q: "Qual a sua idade?", num: [14, 99], un: "anos", perfil: "idade" },
      { k: "peso", q: "Qual o seu peso hoje, em kg?", num: [30, 300], un: "kg", perfil: "peso" },
      { k: "altura", q: "E a sua altura, em cm?", num: [120, 230], un: "cm", perfil: "altura" },
      { k: "limitacoes", q: "Tem alguma dor, lesão ou exercício que você não pode fazer? Se tiver, escreva no campo abaixo.", op: ["Nenhuma"], livre: true },
      { k: "extra", q: "Quer me contar mais alguma coisa? Rotina, cardio, exercício que ama ou odeia… Se não, é só tocar no botão.", op: ["Não, pode montar!"], livre: true },
    ],
  };
  if (ACAD.length) IA.glad = {
    k: "glad", nome: "Desafio do Gladiador", rotulo: "Gladiador · 30 dias", cat: [...ACAD, ...CAL21.filter((e) => !ACAD.some((a) => a.id === e.id))], banner: "orion-carta.svg", semanas: 5, dias: 30, carga: true,
    cargaEx: (c) => ["barra", "halter", "maquina", "polia"].includes(c?.equip),
    convite: "30 dias de hipertrofia com o Orion", resumoConvite: "O Coach AI pergunta primeiro se você treina em casa ou na academia (equipamento só se for em casa) e monta 30 dias em 4 fases: adaptação, carga, intensidade e teste de força no fim. Você registra séries e carga em cada exercício e, chegando ao fim, ganha a carta do Gladiador.",
    intro: "Bora montar seu Desafio do Gladiador", oQue: "30 dias de hipertrofia em 4 fases, com teste de força no fim",
    passos: [
      { k: "local", q: "Você treina em casa ou na academia?", op: ["Na academia", "Em casa"] },
      { k: "equipamento", q: "Em casa, o que você tem para treinar?", op: ["Halteres", "Barra fixa", "Elástico", "Halteres e barra fixa", "Só peso do corpo"], se: (perfil) => perfil.local === "Em casa" },
      { k: "objetivo", q: "Qual é o seu objetivo nesses 30 dias?", op: ["Ganhar massa muscular", "Ganhar força", "Definir (perder gordura sem perder músculo)"] },
      { k: "experiencia", q: "Há quanto tempo você treina musculação?", op: ["Nunca treinei", "Menos de 6 meses", "De 6 meses a 2 anos", "Mais de 2 anos"] },
      { k: "dias", q: "Quantos dias por semana você consegue treinar?", op: ["3", "4", "5", "6"], fmt: (v) => `${v} dias por semana` },
      { k: "diasSemana", q: "Quais dias ficam melhores?", multi: true },
      { k: "tempo", q: "Quanto tempo você tem para cada treino?", op: ["45 min", "1 hora", "1h15", "1h30"] },
      { k: "foco", q: "Quer dar prioridade a alguma parte do corpo?", op: ["Equilibrado", "Peito e braços", "Costas e ombros", "Pernas e glúteos", "Abdômen"] },
      { k: "sexo", q: "Para calibrar volume e cargas: qual o seu sexo?", op: ["Masculino", "Feminino", "Prefiro não dizer"] },
      { k: "idade", q: "Qual a sua idade?", num: [14, 99], un: "anos", perfil: "idade" },
      { k: "peso", q: "Qual o seu peso hoje, em kg?", num: [30, 300], un: "kg", perfil: "peso" },
      { k: "altura", q: "E a sua altura, em cm?", num: [120, 230], un: "cm", perfil: "altura" },
      { k: "limitacoes", q: "Tem alguma dor, lesão ou exercício que você não pode fazer? Se tiver, escreva no campo abaixo.", op: ["Nenhuma"], livre: true },
      { k: "extra", q: "Quer me contar mais alguma coisa? Rotina, cardio, exercício que ama ou odeia… Se não, é só tocar no botão.", op: ["Não, pode montar!"], livre: true },
    ],
  };
  if (CAL21.length) IA.c21 = {
    k: "c21", nome: "Desafio 21 dias da Mei", rotulo: "Desafio 21 dias da Mei", cat: CAL21, banner: "mei-topo-figma.svg", semanas: 3, dias: 21, carga: false,
    convite: "Calistenia em 21 dias, montada para você", resumoConvite: "O Coach AI faz {n} perguntas (nível, objetivo, equipamento, dias…) e monta 3 semanas com base no material do treinador: circuitos de 21 dias, Roteiro de Fortalecimento (para chegar às primeiras barras e flexões) e Calendário Calistênico (habilidades). Você marca cada série ou volta, o tempo das isometrias e vê a evolução.",
    intro: "Bora montar seu Desafio 21 dias da Mei", oQue: "3 semanas de circuitos no seu nível, baseadas nos treinos do treinador",
    passos: [
      { k: "nivel", q: "Qual o seu nível hoje?", op: ["Iniciante: ainda não faço 4–6 barras ou 15–20 flexões", "Intermediário: faço 4–6 barras e 15–20 flexões", "Avançado: faço mais de 10 barras e já treino habilidades"] },
      { k: "objetivo", q: "Qual o seu objetivo nesses 21 dias?", op: ["Resistência muscular", "Perder gordura", "Ganhar força (primeira barra, mais flexões)", "Aprender habilidades (parada de mão, front lever, planche, muscle up)", "Condicionamento e saúde"] },
      { k: "equipamento", q: "O que você tem para treinar?", op: ["Só peso do corpo", "Tenho barra fixa", "Barra fixa e paralelas"] },
      { k: "dias", q: "Quantos dias por semana você vai treinar?", op: ["3", "4", "5", "6"], fmt: (v) => `${v} dias por semana` },
      { k: "diasSemana", q: "Quais dias ficam melhores?", multi: true },
      { k: "tempo", q: "Quanto tempo você tem por treino?", op: ["20 min", "30 min", "45 min"] },
      { k: "foco", q: "Quer dar prioridade a alguma parte?", op: ["Corpo todo", "Superior (peito, costas e braços)", "Pernas e glúteos", "Abdômen e core"] },
      { k: "sexo", q: "Para calibrar o volume: qual o seu sexo?", op: ["Masculino", "Feminino", "Prefiro não dizer"] },
      { k: "idade", q: "Qual a sua idade?", num: [14, 99], un: "anos", perfil: "idade" },
      { k: "peso", q: "Qual o seu peso hoje, em kg?", num: [30, 300], un: "kg", perfil: "peso" },
      { k: "altura", q: "E a sua altura, em cm?", num: [120, 230], un: "cm", perfil: "altura" },
      { k: "limitacoes", q: "Tem alguma dor ou lesão (punho, ombro, joelho…)? Se tiver, escreva no campo abaixo.", op: ["Nenhuma"], livre: true },
      { k: "extra", q: "Quer me contar mais alguma coisa? Se não, é só tocar no botão.", op: ["Não, pode montar!"], livre: true },
    ],
  };
  // Treino do Mestre Ronin (antigo xTreme Workout): as 21 fichas do treinador (mestre.js) com os exercícios de xtreme.js.
  // Plano fixo, montado no app sem IA (mestrePlano): 3 treinos por semana, 7 semanas. Os passos abaixo não são mais usados.
  const XTC = window.FITAI_XTREME || [];
  if (XTC.length && window.FITAI_MESTRE) IA.xt = {
    k: "xt", nome: "Treino do Mestre Ronin", rotulo: "Mestre Ronin", cat: XTC, banner: "cards/cross-1.jpg", semanas: 7, carga: false, fixo: true,
    cargaEx: (c) => c?.equip === "halter", // anota a carga só nos exercícios com halter (leves, até 3 kg no material)
    convite: "Treino do Mestre Ronin: as 21 fichas do treinador", resumoConvite: "O Coach AI faz {n} perguntas (nível, objetivo, dias, tempo…) e monta a sua semana com base nas 21 fichas do treinador: ciclos repetidos em voltas, máximos e HIIT de 20 s, com halteres leves e barra fixa. Sem caixa ou paralelas, ele troca pelo equivalente. Você marca cada volta e o descanso começa sozinho.",
    intro: "Bora montar seu Treino do Mestre Ronin", oQue: "sua semana de ciclos e HIIT com halteres e barra",
    passos: [
      { k: "nivel", q: "Como está o seu condicionamento hoje?", op: ["Iniciante: estou começando ou voltando", "Intermediário: treino com regularidade", "Avançado: aguento HIIT puxado e faço algumas barras"] },
      { k: "objetivo", q: "Qual é o seu objetivo?", op: ["Perder gordura", "Definir e ganhar resistência", "Ganhar força", "Condicionamento e saúde"] },
      { k: "dias", q: "Quantos dias por semana você vai treinar? (o treinador usa 3)", op: ["3", "4", "5"], fmt: (v) => `${v} dias por semana` },
      { k: "diasSemana", q: "Quais dias ficam melhores?", multi: true },
      { k: "tempo", q: "Quanto tempo você tem por treino?", op: ["20 min", "30 min", "45 min", "1 hora"] },
      { k: "foco", q: "Quer dar prioridade a alguma parte?", op: ["Corpo todo", "Peito e braços", "Costas e ombros", "Pernas e glúteos", "Abdômen"] },
      { k: "sexo", q: "Para calibrar o volume: qual o seu sexo?", op: ["Masculino", "Feminino", "Prefiro não dizer"] },
      { k: "idade", q: "Qual a sua idade?", num: [14, 99], un: "anos", perfil: "idade" },
      { k: "peso", q: "Qual o seu peso hoje, em kg?", num: [30, 300], un: "kg", perfil: "peso" },
      { k: "altura", q: "E a sua altura, em cm?", num: [120, 230], un: "cm", perfil: "altura" },
      { k: "limitacoes", q: "Tem alguma dor ou lesão (punho, ombro, joelho, lombar…)? Se tiver, escreva no campo abaixo.", op: ["Nenhuma"], livre: true },
      { k: "extra", q: "Quer me contar mais alguma coisa? Se não, é só tocar no botão.", op: ["Não, pode montar!"], livre: true },
    ],
  };
  // Corrida e Híbrido: sessões de corrida + força do corredor + academia e calistenia (o Coach mistura os estilos)
  const RUNC = window.FITAI_CORRIDA || [];
  if (RUNC.length) {
    const ids = new Set([...RUNC, ...CAL21].map((e) => e.id));
    IA.run = {
      k: "run", nome: "Corrida e Híbrido", rotulo: "Corrida", cat: [...RUNC, ...CAL21, ...ACAD.filter((e) => !ids.has(e.id))], banner: "cards/corrida-1.jpg", semanas: 0, carga: true,
      cargaEx: (c) => ["barra", "halter", "maquina", "polia"].includes(c?.equip),
      convite: "Corrida ou treino híbrido feito para você", resumoConvite: "O Coach AI faz {n} perguntas (nível, objetivo, prova, dias, onde treina força…) e monta a sua semana misturando corrida (rodagem, tiros, longão) com força na academia ou com o peso do corpo. Você anota os minutos de cada corrida e o tempo de cada tiro, e manda o print do Strava ou do relógio para virar XP.",
      intro: "Bora montar sua corrida", oQue: "sua semana de corrida e força, no seu nível",
      passos: [
        { k: "nivel", q: "Como está a sua corrida hoje?", op: ["Nunca corri ou estou voltando", "Corro até 5 km", "Corro 10 km", "Já fiz meia maratona ou mais"] },
        { k: "objetivo", q: "Qual é o seu objetivo?", op: ["Começar a correr", "Completar 5 km", "Completar 10 km", "Meia maratona (21 km)", "Melhorar o meu tempo", "Híbrido: correr e ganhar força", "Prova híbrida (HYROX)", "Perder gordura"] },
        { k: "pace", q: "Sabe o seu tempo em 5 km ou o seu ritmo médio? Escreva abaixo (ex.: 30 min, 6:00/km).", op: ["Não sei"], livre: true },
        { k: "forca", q: "E a força, onde você treina?", op: ["Academia", "Em casa com halteres", "Só peso do corpo", "Barra fixa e peso do corpo", "Só quero correr"] },
        { k: "dias", q: "Quantos dias por semana você consegue treinar (corrida + força)?", op: ["3", "4", "5", "6"], fmt: (v) => `${v} dias por semana` },
        { k: "diasSemana", q: "Quais dias ficam melhores?", multi: true },
        { k: "tempo", q: "Quanto tempo você tem por treino?", op: ["30 min", "45 min", "1 hora", "1h30"] },
        { k: "sexo", q: "Para calibrar volume e ritmo: qual o seu sexo?", op: ["Masculino", "Feminino", "Prefiro não dizer"] },
        { k: "idade", q: "Qual a sua idade?", num: [14, 99], un: "anos", perfil: "idade" },
        { k: "peso", q: "Qual o seu peso hoje, em kg?", num: [30, 300], un: "kg", perfil: "peso" },
        { k: "altura", q: "E a sua altura, em cm?", num: [120, 230], un: "cm", perfil: "altura" },
        { k: "limitacoes", q: "Tem alguma dor ou lesão (joelho, canela, tornozelo, lombar…)? Se tiver, escreva no campo abaixo.", op: ["Nenhuma"], livre: true },
        { k: "extra", q: "Tem alguma prova marcada ou quer me contar mais alguma coisa? Se não, é só tocar no botão.", op: ["Não, pode montar!"], livre: true },
      ],
    };
  }
  // Plano do coach: montado pelo coach da equipe no painel /coach (tabela planos_coach) com exercícios de academia e
  // calistenia. Sem entrevista nem revisão pela IA; chega pelo sync e o coach ajusta séries, cargas e execução por lá.
  if (ACAD.length || CAL21.length) {
    const ids = new Set(CAL21.map((e) => e.id)), deAcad = new Set(ACAD.filter((e) => !ids.has(e.id)).map((e) => e.id));
    IA.coach = {
      k: "coach", nome: "Plano do coach", rotulo: "Plano do coach", cat: [...CAL21, ...ACAD.filter((e) => deAcad.has(e.id))], banner: "cards/academia-costas.jpg", semanas: 0, carga: true, doCoach: true,
      cargaEx: (c) => deAcad.has(c?.id) && ["barra", "halter", "maquina", "polia"].includes(c?.equip),
      convite: "Plano montado pelo seu coach", resumoConvite: "", intro: "", oQue: "", passos: [],
    };
  }
  const IAK = Object.keys(IA);
  for (const I of Object.values(IA)) I.ci = Object.fromEntries(I.cat.map((e) => [e.id, e]));
  const exDe = (pk, id) => IA[pk]?.ci[id] || null;
  /* Animações 3D de execução (certo × errado), em assets/anim/<arquivo>.mp4 + .jpg (capa).
     Academia: o arquivo tem o mesmo id do exercício. Calistenia: id do exercício → arquivo. */
  const ANIM_HIPER = "supino-reto-barra supino-reto-halteres supino-inclinado-halteres crucifixo-halteres crossover peck-deck paralelas puxada-frente barra-fixa remada-curvada remada-baixa remada-unilateral pulldown-corda levantamento-terra desenvolvimento-halteres elevacao-lateral crucifixo-inverso face-pull encolhimento rosca-direta rosca-alternada rosca-martelo rosca-scott triceps-corda triceps-testa triceps-frances agachamento-livre agachamento-goblet leg-press hack cadeira-extensora stiff afundo agachamento-bulgaro elevacao-pelvica cadeira-abdutora panturrilha-pe abdominal-supra mesa-flexora cadeira-flexora cadeira-adutora panturrilha-sentado esteira bike prancha abdominal-infra hiperextensao-lombar remada-alta rosca-concentrada rosca-polia rosca-punho triceps-coice agachamento-smith roda-abdominal".split(" ");
  // Calistenia com GIF (arquivo cal-<id>)
  const ANIM_CAL = "polichinelo skipping pe-na-bunda false-rope deslocamento-lateral mountain-climbers burpee agachamento agachamento-salto agachamento-isometrico afundo-elevacao afundo-saltando passada-lateral agachamento-reverencia agachamento-chute salto-frontal pistol-suporte ponte flexao-joelhos flexao-inclinada flexao-declinada flexao-explosiva flexao-diamante flexao-pike flexao-pike-elevada flexao-handstand extensao-triceps-barra dip-coreana-iso caminhada-pike barra-supinada escapula-barra superman-hold isometria-topo-barra barra-assistida prancha prancha-lateral prancha-alcance prancha-joelho-cotovelo prancha-rotacao prancha-toque-ombro prancha-elevacao-perna prancha-alta-baixa prancha-alta-baixa-flexao side-crunch chair-crunch sit-up canivete toe-touches bike leg-raises leg-flutters canoa-hold flexao-hold afundo-explosivo".split(" ");
  const ANIM = {
    hiper: Object.fromEntries(ANIM_HIPER.map((id) => [id, id])),
    c21: null,
    _c21: { ...Object.fromEntries(ANIM_CAL.map((id) => [id, `cal-${id}`])), "agachamento-sumo": "agachamento-sumo", afundo: "afundo-peso-corpo", "step-up": "step-up", panturrilha: "panturrilha-cal", "panturrilha-unilateral": "panturrilha-cal",
      flexao: "flexao", barra: "barra-fixa", "barra-australiana": "barra-australiana", dips: "paralelas", "triceps-banco": "triceps-banco", crunch: "abdominal-supra" },
  };
  ANIM.glad = ANIM.hiper; ANIM.c21 = ANIM._c21; delete ANIM._c21;
  ANIM.xt = { "xt-polichinelo": "cal-polichinelo", "xt-burpee": "cal-burpee", "xt-agachamento": "cal-agachamento", "xt-agachamento-salto": "cal-agachamento-salto",
    "xt-prancha-estatica": "cal-prancha", "xt-prancha-lateral": "cal-prancha-lateral", "xt-joelho-cotovelo-prancha": "cal-prancha-joelho-cotovelo", "xt-corrida-prancha": "cal-mountain-climbers",
    "xt-apoio-regular": "flexao", "xt-apoio-diamante": "cal-flexao-diamante", "xt-apoio-declinado": "cal-flexao-declinada", "xt-apoio-plyo": "cal-flexao-explosiva",
    "xt-apoio-quadril-alto": "cal-flexao-pike", "xt-apoio-bananeira": "cal-flexao-handstand", "xt-barra": "barra-fixa", "xt-barra-isometrica": "cal-isometria-topo-barra",
    "xt-abs-crunch": "abdominal-supra", "xt-abs-tapa-pe": "cal-canivete", "xt-triceps-cadeira": "triceps-banco", "xt-triceps-paralela": "paralelas", "xt-joelho-alto": "cal-skipping",
    "xt-remada-halteres": "remada-unilateral", "xt-triceps-testa": "triceps-testa", "xt-triceps-coice": "triceps-coice", "xt-stiff": "stiff", "xt-supino-halteres": "supino-reto-halteres", "xt-passada-halteres": "afundo" };
  ANIM.run = { ...ANIM.hiper, ...ANIM.c21, // no Corrida e Híbrido, a calistenia tem prioridade nos ids repetidos (o catálogo também)
    ...Object.fromEntries("regenerativo rodagem longao progressivo tempo fartlek tiro-100 tiro-200 tiro-400 tiro-800 tiro-1000 teste-5k strides".split(" ").map((x) => [`run-${x}`, "corr-corrida"])),
    "run-aquecimento": "corr-corrida-estacionaria", "run-caminhada-corrida": "corr-caminhada-rapida", "run-educativos": "corr-joelhos-altos", "run-wall-ball": "corr-wall-ball",
    "run-elevacao-pelvica-unilateral": "corr-ponte-unilateral", "run-stiff-unilateral": "corr-stiff-unilateral", "run-panturrilha-excentrica": "corr-panturrilha-uma-perna",
    "run-afundo-caminhando": "corr-afundo-caminhando", "run-bike": "bike", "run-esteira-inclinada": "esteira" };
  const animDe = (pk, id) => ANIM[pk]?.[id] || null;
  /* Treino do Mestre Ronin: artes em assets/mestre/<id>-{1,2}.webp (repo) e no bucket público
     mestre-artes do Supabase Storage (artes novas via console/agente, GET /api/v1/mestre-arte).
     A lista é a união dos dois manifests; imagem do Storage tem prioridade, com fallback local. */
  const PX_FALLBACK = ["xt-apoio-caixa", "xt-triceps-cadeira", "xt-lateral-ombro-uma-perna", "xt-flexao-plantar", "xt-remada-prancha", "xt-biceps-passada"];
  const PX_XT = new Set(PX_FALLBACK);
  const PX_STORAGE = new Set();
  const PX_BASE = "https://thckpqzvvjujuseqeusz.supabase.co/storage/v1/object/public/mestre-artes";
  const pxUrl = (id, n) => (PX_STORAGE.has(id) ? `${PX_BASE}/${id}-${n}.webp` : `assets/mestre/${id}-${n}.webp`);
  fetch("assets/mestre/manifest.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((m) => { (m?.ids || []).forEach((id) => PX_XT.add(id)); })
    .catch(() => {});
  fetch("/api/v1/mestre-arte", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((m) => { (m?.ids || []).forEach((id) => { PX_XT.add(id); PX_STORAGE.add(id); }); })
    .catch(() => {});
  const pxDe = (pk, id) => (pk === "xt" && PX_XT.has(id) ? id : null);
  const fmtKg = (n) => String(Math.round(n * 10) / 10).replace(".", ",");
  const faixa = (r) => { const n = String(r).match(/\d+/g) || []; const a = +n[0] || 0; return [a, +(n[1] || a)]; };
  const ehMax = (r) => /m[aá]x/i.test(String(r));
  // Como a série é medida: "min" (cardio), "s" (tempo) ou "reps"
  function unDe(pk, ex) {
    const c = exDe(pk, ex.id);
    if (c?.equip === "cardio" || c?.equip === "corrida") return "min";
    if (c?.equip === "tiro") return "s";
    if (/\d\s*s\b|seg/i.test(ex.reps) || (ehMax(ex.reps) && c?.med === "s")) return "s";
    return "reps";
  }
  const fmtSet = (s, un) => (un === "min" ? `${s.r} min` : un === "s" ? `${s.kg ? `${fmtKg(s.kg)}kg · ` : ""}${s.r}s` : s.kg ? `${fmtKg(s.kg)}kg×${s.r}` : `${s.r} reps`);
  const fmtDesc = (s) => (s >= 60 ? `${Math.floor(s / 60)}${s % 60 ? `:${pad(s % 60)}` : ""} min` : `${s}s`);
  const maxKg = (sets) => Math.max(0, ...sets.map((s) => s.kg || 0));
  // Duração de um tiro: "400 m" (≈ 3,5 m/s), "1 km", "45 s" ou "2 min"
  const segTiro = (r) => { const t = String(r).toLowerCase(), [a] = faixa(t); return /km/.test(t) ? a * 290 : /min/.test(t) ? a * 60 : /\d\s*m\b/.test(t) ? Math.round(a / 3.5) : a || 30; };
  // xTreme: o dia é feito em ciclos ({ voltas, descanso }); cada exercício diz o seu ciclo (índice)
  const emVoltas = (t) => !!(t?.rodadas || t?.ciclos?.length);
  const cicloDo = (t, ex) => (t?.ciclos?.length ? t.ciclos[Math.min(t.ciclos.length - 1, ex?.ciclo || 0)] : null);
  const minSess = (pk, t) => Math.round(soma(t.exercicios.map((e) => { const u = unDe(pk, e), [a] = faixa(e.reps);
    if (exDe(pk, e.id)?.equip === "tiro") return e.series * (segTiro(e.reps) + (e.descanso ?? 90));
    return u === "min" ? (a || 10) * 60 : e.series * ((u === "s" ? a || 30 : 40) + (e.descanso ?? 60)); })) / 60 + (t.rodadas ? ((t.rodadas - 1) * (t.descansoRodada || 60)) / 60 : 0) + soma((t.ciclos || []).map((c) => (c.voltas * (c.descanso || 0)) / 60)));
  const gruposDe = (pk, t) => [...new Set(t.exercicios.map((e) => exDe(pk, e.id)?.grupo).filter((g) => g && g !== "Cardio"))];

  // Semana do programa (0 = primeira), contada das segundas a partir do início do plano
  const iaSemana = (pk) => (S[pk].inicio ? Math.floor(diffDays(mondayOf(parseKey(S[pk].inicio)), hoje) / 7) : 0);
  const iaAcabou = (pk) => IA[pk].semanas > 0 && (IA[pk].dias ? !!S[pk].inicio && diffDays(parseKey(S[pk].inicio), hoje) >= IA[pk].dias : iaSemana(pk) >= IA[pk].semanas);
  const HIPER_CIRCUITOS = () => window.FITAI_CIRCUITOS_ACADEMIA || [];
  const circuitoDe = (id) => HIPER_CIRCUITOS().find((c) => c.id === id);
  function circuitoParaSessao(c) {
    if (!c) return null;
    const voltas = c.rodadas;
    return {
      dia: hojeDia,
      titulo: c.titulo,
      foco: c.foco,
      rodadas: voltas,
      descansoRodada: c.descansoRodada ?? 60,
      exercicios: c.ex.map((e) => ({
        id: e.id,
        series: voltas,
        reps: e.reps,
        descanso: e.descanso ?? 15,
        ...(e.obs ? { obs: e.obs } : {}),
      })),
    };
  }
  const circuitoFeito = (id) => Object.values(S.hiper?.logs || {}).some((l) => l.pronto === id && l.done);
  const iaSessaoPlano = (pk, d, w) => (S[pk].plano?.dias || []).find((x) => x.dia === d && (x.semana == null || x.semana === w)) || null;
  const iaSessao = (pk, d, w) => {
    const l = S[pk].logs[hojeKey];
    if (pk === "hiper" && l?.pronto && l.d === d && (l.w ?? 0) === w) return circuitoParaSessao(circuitoDe(l.pronto));
    return iaSessaoPlano(pk, d, w);
  };
  const iaSessoesSemana = (pk, w) => (S[pk].plano?.dias || []).filter((x) => x.semana == null || x.semana === w);
  const iaLogHoje = (pk) => S[pk].logs[hojeKey] || null;
  // O treino de hoje: o que já foi começado hoje ou o do calendário
  function iaHoje(pk) {
    const l = iaLogHoje(pk);
    if (l?.pronto) return { d: l.d, w: l.w ?? 0, pronto: l.pronto };
    if (l) return { d: l.d, w: l.w ?? 0 };
    const w = iaSemana(pk);
    if (iaAcabou(pk) || w < 0 || !S[pk].plano) return null;
    return iaSessaoPlano(pk, hojeDia, w) ? { d: hojeDia, w } : null;
  }
  const iaLink = (pk, d, w) => `#/${pk}/${d}/${w}`;
  const iaLinkHoje = (pk) => {
    const h = iaHoje(pk);
    if (!h) return `#/${pk}`;
    return h.pronto ? `#/${pk}/pronto/${h.pronto}` : iaLink(pk, h.d, h.w);
  };
  const iaTreinoDe = (pk, h) => (h?.pronto ? circuitoParaSessao(circuitoDe(h.pronto)) : h ? iaSessao(pk, h.d, h.w) : null);
  function iaFeito(k) { return IAK.some((pk) => !!S[pk]?.logs[k]?.done); }
  function iaParcial(k) { return IAK.some((pk) => { const l = S[pk]?.logs[k]; return !!l && Object.values(l.sets || {}).some((s) => s.length); }); }
  const iaDiasComLog = () => IAK.flatMap((pk) => Object.keys(S[pk].logs));
  // Minutos de um dia: tempo das séries + descanso; cardio conta os minutos anotados
  function iaMin(pk, l) {
    const t = iaSessao(pk, l.d, l.w ?? 0);
    let seg = 0;
    for (const [id, s] of Object.entries(l.sets || {})) {
      const ex = t?.exercicios.find((e) => e.id === id) || { id, reps: "", descanso: 60 }, u = unDe(pk, ex);
      if (u === "min") { seg += soma(s.map((x) => x.r || 0)) * 60; continue; }
      seg += soma(s.map((x) => (u === "s" ? x.r || 0 : 40) + (ex.descanso ?? 60)));
    }
    return Math.min(300, Math.round(seg / 60));
  }
  const iaMinTotal = () => soma(IAK.flatMap((pk) => Object.values(S[pk].logs).map((l) => iaMin(pk, l))));
  const iaHist = (pk, id) => Object.keys(S[pk].logs).sort().filter((k) => (S[pk].logs[k].sets?.[id] || []).length).map((k) => ({ k, sets: S[pk].logs[k].sets[id] }));
  const iaAnterior = (pk, id) => iaHist(pk, id).filter((h) => h.k < hojeKey).pop() || null;
  // Planilha do exercício: maior carga já usada e 1RM estimado (Epley, séries de até 12 reps)
  function iaPlanilha(pk, id) {
    const sets = iaHist(pk, id).flatMap((h) => h.sets).filter((s) => s.kg > 0 && s.r > 0);
    if (!sets.length) return null;
    const rm = Math.max(...sets.map((s) => s.kg * (1 + Math.min(12, s.r) / 30)));
    return { rec: maxKg(sets), rm: Math.round(rm * 2) / 2 };
  }
  const iaRecorde = (pk, id) => Math.max(0, ...iaHist(pk, id).flatMap((h) => h.sets.map((s) => s.r || 0)));
  // Meta do dia a partir da última vez: carga (dupla progressão), repetições ou tempo
  function iaMeta(pk, ex) {
    const prev = iaAnterior(pk, ex.id), un = unDe(pk, ex);
    if (!prev || un === "min") return null;
    const [, mx] = faixa(ex.reps), kg = maxKg(prev.sets), rec = iaRecorde(pk, ex.id);
    if (un === "s") return { txt: mx && rec >= mx ? `Recorde: ${rec}s, acima do alvo de ${mx}s. Tente +5s hoje.` : `Seu recorde: ${rec}s${mx ? ` (alvo ${mx}s)` : ""}. Tente segurar mais.` };
    if (!kg) {
      if (ehMax(ex.reps)) return { txt: `Seu recorde no máximo: ${rec} reps. Bora bater!` };
      if (mx && prev.sets.length >= ex.series && prev.sets.every((s) => s.r >= mx)) return { txt: `Você bateu ${mx} reps em todas as séries. Some 2 reps ou peça ao Coach uma variação mais difícil.` };
      return { txt: `Última vez: ${prev.sets.map((s) => s.r).join(", ")} reps. Tente superar pelo menos uma série.` };
    }
    const topo = prev.sets.filter((s) => s.kg === kg);
    if (topo.length >= ex.series && topo.every((s) => s.r >= mx)) {
      const inc = exDe(pk, ex.id)?.equip === "halter" ? 2 : Math.max(2.5, Math.round((kg * 0.05) / 2.5) * 2.5);
      return { kg: kg + inc, txt: `Você bateu ${mx} reps em todas as séries: suba para ${fmtKg(kg + inc)} kg.` };
    }
    return { kg, txt: `Mantenha ${fmtKg(kg)} kg e busque ${mx} reps em todas as séries.` };
  }
  const iaSessFeita = (pk, t) => Object.entries(S[pk].logs).some(([k, l]) => l.done && l.d === t.dia && (t.semana != null ? (l.w ?? 0) === t.semana : k >= keyOf(mondayOf(hoje))));
  const IA_IMG = { // [academia, calistenia/corrida]
    hibrido: [/h[ií]brid|hyrox/i, ["hibrido-1"], ["hibrido-1"]],
    corrida: [/corr|run\b|tiro|long[aã]o|rodagem|fartlek|\d\s?km/i, ["corrida-1", "corrida-2"], ["corrida-2", "corrida-1"]],
    costas: [/costa|puxar|pull|barra|remada/i, ["academia-costas"], ["calistenia-barra"]], pernas: [/perna|inferior|gl[uú]te|lower|leg|agach/i, ["academia-pernas"], ["forca-1", "potencia-1"]],
    core: [/abd|core/i, ["core-1", "core-2"], ["core-2", "core-1"]], bracos: [/bra[çc]|b[ií]ceps|tr[ií]ceps/i, ["academia-bracos"], ["calistenia-paralelas"]],
    peito: [/peito|ombro|superior|push|upper|empurr|flex/i, ["academia-peito"], ["calistenia-paralelas"]], cardio: [/cardio|corpo|full|circuito|hiit/i, ["cross-1", "cardio-1"], ["potencia-2", "cardio-2"]] };
  const iaImg = (foco, pk = "hiper") => { const g = Object.values(IA_IMG).find(([re]) => re.test(foco)); const lista = g ? g[pk === "hiper" ? 1 : 2] : pk === "hiper" ? ["academia-peito", "academia-costas"] : ["calistenia-barra", "forca-1"]; return A(C(varia(lista, foco))); };

  function iaCard(pk, t, { link = true, href, ontem, hoje = "" } = {}) {
    const tag = link ? "a" : "div", ok = iaSessFeita(pk, t), w = t.semana ?? 0, n = t.exercicios.length;
    const quando = t.semana != null ? `Dia ${w * 7 + t.dia + 1} · ${DIAS[t.dia]}` : DIAS[t.dia];
    const discs = pk === "c21" ? c21DiscsDoTreino(t) : [];
    const url = href || (link ? iaLink(pk, t.dia, w) : "");
    return `<${tag} class="wcard" ${link ? `href="${url}"` : ""} aria-label="${quando}: ${esc(t.titulo)}">
      <img class="cover" src="${iaImg(t.foco + " " + t.titulo, pk)}" alt="" loading="lazy">
      <span class="pill glass">${icon("calendar-14.svg")}${quando} · ${esc(t.foco)}${discs.length ? ` · ${discs.map((d) => esc(d.nome)).join(" + ")}` : ""}${ok ? " · ✓" : ""}</span>
      <div class="bottom"><div class="info"><h3>${esc(t.titulo)}</h3><div class="meta"><span>${icon("timer.svg")}~${minSess(pk, t)} min</span>
        <span>${icon("zap.svg")}${t.rodadas ? `${t.rodadas} voltas · ` : t.ciclos?.length > 1 ? `${t.ciclos.length} ciclos · ` : t.ciclos?.length ? `${t.ciclos[0].voltas} voltas · ` : ""}${n} ${n === 1 ? "exercício" : "exercícios"}</span></div></div></div></${tag}>${!link && n ? btnOntem(ontem || `ia:${pk}:${t.dia}:${t.semana ?? Math.max(0, iaSemana(pk))}`, hoje) : ""}`;
  }
  const iaBanner = (pk, titulo, selo) => pk === "c21" ? `<div class="banner banner-mei-topo">
      <img class="mei-topo-img" src="${A(IA[pk].banner)}" alt="${esc(titulo)}"></div>` : `<div class="banner" style="--grad: linear-gradient(238.09deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.8) 100%)">
      <div class="banner-bg"><img class="plano-img" src="${A(IA[pk].banner)}" alt=""></div>
      <span class="logo-txt">Nexus Quest</span>
      <div class="plano-title"><span class="pill blue">${icon("goal.svg", 16)}${esc(selo)}</span><h1>${esc(titulo)}</h1></div></div>`;

  /* ---------- Entrevista no chat do Coach ---------- */
  let iaGerando = false, iaRevisando = false, iaChat = null, iaUltimo = null; // iaChat = programa da entrevista em andamento
  const iaResp = (p, v) => (p.multi ? (Array.isArray(v) && v.length ? v.map((d) => DIAS[d]).join(", ") : "Tanto faz") : p.fmt ? p.fmt(v) : p.num ? `${String(v).replace(".", ",")} ${p.un}` : String(v ?? ""));
  function circuitoCard(pk, c) {
    const t = circuitoParaSessao(c), ok = circuitoFeito(c.id);
    return `<a class="wcard" href="#/${pk}/pronto/${c.id}" aria-label="Treino pronto: ${esc(c.titulo)}">
      <img class="cover" src="${iaImg(c.foco + " " + c.titulo, pk)}" alt="" loading="lazy">
      <span class="pill glass">${icon("zap.svg")}Treino pronto${ok ? " · ✓" : ""} · ${esc(c.foco)}</span>
      <div class="bottom"><div class="info"><h3>${esc(c.titulo)}</h3><div class="meta"><span>${icon("timer.svg")}~${minSess(pk, t)} min</span>
        <span>${icon("zap.svg")}${t.rodadas} voltas · ${t.exercicios.length} exercícios</span></div>
        ${c.resumo ? `<p class="meta" style="margin-top:6px;opacity:.85">${esc(c.resumo)}</p>` : ""}</div></div></a>`;
  }
  function telaHiperProntos(pk) {
    const lista = HIPER_CIRCUITOS();
    return `<section class="screen has-toolbar">
      <div class="page-head"><a class="icon-btn" href="#/${pk}" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a>
        <h1>Treinos prontos</h1><span class="spacer"></span></div>
      ${progSwitch(pk)}
      <div class="section hx-prontos-intro"><p><b>Circuitos da academia</b> montados a partir das sequências do pacote de animações: faça os exercícios em ordem, marque cada volta e descanse ao fim da volta. Não precisa do Coach AI para começar.</p></div>
      <div class="list" style="padding-top:8px">${lista.map((c) => circuitoCard(pk, c)).join("") || `<p class="note">Nenhum circuito cadastrado.</p>`}</div>
      <div class="section"><button class="btn btn-outline" data-ia-chat="${pk}">Ou montar plano semanal com o Coach AI</button></div>
    </section>`;
  }
  function hiperProntosSecao(pk) {
    if (pk !== "hiper" || !HIPER_CIRCUITOS().length) return "";
    const amostra = HIPER_CIRCUITOS().slice(0, 3).map((c) => circuitoCard(pk, c)).join("");
    return `<div class="section hx-prontos"><div class="sec-head"><h2>Treinos prontos</h2><a href="#/${pk}/prontos">Ver todos (${HIPER_CIRCUITOS().length})</a></div>
      <p class="note">Circuitos prontos com vídeo em cada exercício — ideal para variar ou treinar sem esperar o plano da semana.</p>
      <div class="list" style="padding-top:8px">${amostra}</div></div>`;
  }
  function telaIaComecar(pk) {
    const I = IA[pk], n = I.passos.length, et = Math.min(S[pk].etapa || 0, n);
    return `<section class="screen has-toolbar">
      ${iaBanner(pk, I.nome, "Coach AI")}
      ${progSwitch(pk)}
      ${hiperProntosSecao(pk)}
      <div class="section"><div class="note-box">
        <p><b>${esc(I.convite)}.</b> ${esc(I.resumoConvite.replace("{n}", n))}</p>
        <button class="btn btn-blue" data-ia-chat="${pk}" ${iaGerando ? "disabled" : ""}>${iaGerando ? "Montando seu treino…" : et ? `Continuar com o Coach (${et}/${n})` : "Montar meu treino com o Coach"}</button>
      </div></div></section>`;
  }
  /* ---------- Treino do Mestre Ronin: plano fixo das 21 fichas (sem IA) ----------
     Nível: iniciante = até 3 voltas e metade das repetições; avançado = uma volta a mais (até 5).
     O que a pessoa não tem: caixa vira banco ou cadeira firme (o salto e a passada no banco trocam pelo equivalente);
     sem paralelas, tríceps na cadeira; sem barra fixa, a variação com halteres ou no chão; sem halteres, garrafas de água. */
  const MESTRE_DIAS = { seg: [0, 2, 4], ter: [1, 3, 5] };
  const MESTRE_NIVEIS = [["ini", "Iniciante", "3 voltas e metade das repetições"], ["int", "Intermediário", "como nas fichas do mestre"], ["ava", "Avançado", "uma volta a mais"]];
  const MESTRE_SEM_BARRA = { "xt-barra": "xt-remada-halteres", "xt-barra-pulo": "xt-remada-prancha", "xt-barra-isometrica": "xt-prancha-estatica", "xt-barra-estatica-l": "xt-prancha-estatica", "xt-barra-supinada-fechada": "xt-biceps-martelo-passada", "xt-pull-over-barra": "xt-pull-over" };
  const MESTRE_PRECISA = { halter: ["halteres", "kettlebell", "passe"], barra: ["barra", "passe"], caixa: ["caixa", "passe"], paralela: ["paralelas", "passe"] };
  let mestreNivel = null, mestreDias = null;
  function mestrePlano(nivel = "int", diasK = "seg") {
    const cat = Object.fromEntries((window.FITAI_XTREME || []).map((e) => [e.id, e])), inv = inventario(), dias = MESTRE_DIAS[diasK] || MESTRE_DIAS.seg;
    const tem = (q) => !MESTRE_PRECISA[q] || MESTRE_PRECISA[q].some((i) => inv.includes(i));
    const metade = (r) => String(r).replace(/\d+/g, (n) => String(Math.max(1, Math.ceil(Number(n) / 2))));
    const out = (window.FITAI_MESTRE || []).map((f, i) => {
      const usados = new Set(), ciclos = [], exercicios = [], daFicha = new Set(f.ciclos.flatMap((c) => c.ex.map((e) => e.id)));
      f.ciclos.forEach((c, ci) => {
        const escada = c.ex.some((e) => /→/.test(e.reps)), voltas = escada ? 1 : nivel === "ini" ? Math.min(3, c.voltas) : nivel === "ava" ? Math.min(5, c.voltas + 1) : c.voltas;
        ciclos.push({ voltas, descanso: c.descanso });
        for (const e0 of c.ex) {
          let id = e0.id, obs = e0.obs ? [e0.obs] : [];
          const q = cat[id]?.equip;
          if (!tem(q)) {
            const alts = q === "halter" || (q === "caixa" && !/salto-caixa|plyo-banco/.test(id)) ? [] : q === "barra" ? [MESTRE_SEM_BARRA[id], cat[id].troca, "xt-pull-over", "xt-remada-prancha", "xt-prancha-estatica"] : [cat[id].troca];
            const alt = alts.find((x) => x && cat[x] && !daFicha.has(x) && !usados.has(x) && tem(cat[x].equip));
            if (alt) { obs.push(`no lugar de ${cat[id].nome.toLowerCase()}`); id = alt; }
            else if (q === "caixa") obs.push("sem caixa: use um banco ou cadeira firme");
            else if (q === "halter") obs.push("sem halteres: garrafas de água cheias servem para começar");
            else if (q === "barra") obs.push("precisa de barra fixa");
          }
          if (usados.has(id)) continue; usados.add(id);
          let reps = e0.reps;
          if (nivel === "ini" && !/s$/.test(reps)) reps = metade(reps);
          if (cat[id]?.med === "s" && !/s$|máx/.test(reps)) reps = nivel === "ini" ? "20 s" : "30 s"; // trocou por uma isometria
          if (nivel === "ini" && /^xt-apoio-(regular|diamante|curto|declinado|plyo|superman|mao)/.test(id)) obs.push("pode apoiar os joelhos no chão");
          exercicios.push({ id, ciclo: ci, series: voltas, reps, descanso: e0.descanso ?? 0, ...(obs.length ? { obs: obs.join(" · ").slice(0, 160) } : {}) });
        }
      });
      return { semana: Math.floor(i / 3), dia: dias[i % 3], titulo: `Ficha ${String(f.n).padStart(2, "0")} · ${f.titulo}`.slice(0, 60), foco: f.titulo.split(/[,·]| e /)[0].trim().slice(0, 20), ciclos, exercicios };
    });
    const nv = MESTRE_NIVEIS.find((x) => x[0] === nivel) || MESTRE_NIVEIS[1];
    return { nome: `Treino do Mestre Ronin · ${nv[1]}`, divisao: "21 fichas", nivel, diasK, semanas: 7,
      resumo: "As fichas do mestre na ordem: faça cada ciclo nas voltas indicadas, com o descanso no fim de cada volta, e passe ao próximo.",
      progressao: "Halteres leves (até 3 kg): o foco é o ritmo. Quando terminar as 21 fichas, recomece um nível acima.", dias: out };
  }
  function mestreComecar() {
    const pl = mestrePlano(mestreNivel || "int", mestreDias || "seg");
    iaNovoPlano("xt", pl); iaMsg("xt", `Seu Treino do Mestre Ronin começa na segunda, ${ddmm(S.xt.inicio)}: 21 fichas, 3 por semana (${MESTRE_DIAS[pl.diasK].map((d) => DIAS[d].slice(0, 3)).join(", ")}). Bom treino! 🥋`, "plano");
    save(); toast("Treino do Mestre Ronin montado! 🥋", 3000); render(); scrollTo(0, 0);
  }
  function telaMestreComecar() {
    const nv = mestreNivel || "int", dk = mestreDias || "seg";
    const item = (id, essencial, dica) => { const it = INV.ITENS.find((x) => x.id === id), ok = invTem(id) || (id !== "tapete" && invTem("passe"));
      return `<div class="ms-eq${ok ? " ok" : ""}">${it?.img ? `<img src="${it.img}" alt="">` : ""}<div><b>${esc(it?.nome || id)}</b>${essencial ? `<span class="ms-tag">essencial</span>` : `<span class="ms-tag leve">dá para improvisar</span>`}<small>${esc(dica)}</small></div>
        <div class="ms-eq-acoes">${ok ? `<span class="ms-ok">✓ Tenho</span>` : `${it?.link ? `<button type="button" class="btn btn-blue ms-btn" data-mc-oferta="${id}">Ver oferta</button>` : ""}<button type="button" class="lnk-btn" data-mestre-tenho="${id}">Já tenho</button>`}</div></div>`; };
    return `<section class="screen has-toolbar">
      ${iaBanner("xt", "Treino do Mestre Ronin", "21 fichas")}
      ${progSwitch("xt")}
      <div class="section ms-intro"><p><b>As 21 fichas do treinador, na ordem dele.</b> 3 treinos por semana durante 7 semanas: ciclos repetidos em voltas, máximos e HIIT de 20 segundos. Sem entrevista: escolha o nível e os dias e comece.</p></div>
      <div class="section"><div class="sec-head"><h2>Seu equipamento</h2></div>
        <div class="ms-eqs">
          ${item("halteres", true, "Leves, até 3 kg cada: o foco é o ritmo. Aparecem em quase todas as fichas.")}
          ${item("barra", true, "Barra de porta: costas, bíceps e abdômen pendurado. Sem ela, o app troca por variações no chão.")}
          ${item("caixa", false, "Um banco ou cadeira firme substitui no apoio e no tríceps.")}
          ${item("tapete", false, "Uma toalha ou colchonete serve para os abdominais.")}
        </div>
        <p class="note small ms-nota">Links de afiliado do Mercado Livre: o Nexus Quest ganha uma comissão e o preço para você não muda.</p></div>
      <div class="section"><div class="sec-head"><h2>Seu nível</h2></div>
        <div class="ms-opts">${MESTRE_NIVEIS.map(([k, n, d]) => `<button type="button" class="ms-opt${k === nv ? " on" : ""}" data-mestre-nivel="${k}"><b>${n}</b><small>${d}</small></button>`).join("")}</div>
        <div class="sec-head" style="margin-top:14px"><h2>Seus dias</h2></div>
        <div class="ms-opts ms-dias">${[["seg", "Seg, qua e sex", "como o mestre"], ["ter", "Ter, qui e sáb", ""]].map(([k, n, d]) => `<button type="button" class="ms-opt${k === dk ? " on" : ""}" data-mestre-dias="${k}"><b>${n}</b>${d ? `<small>${d}</small>` : ""}</button>`).join("")}</div>
        <button class="btn btn-blue ms-comecar" data-mestre-comecar>🥋 Começar o Treino do Mestre Ronin</button>
        <p class="note small">Começa na próxima segunda (ou nesta, até quinta). Dá para mudar o nível e os dias depois.</p>
      </div></section>`;
  }
  document.addEventListener("click", (e) => {
    const n = e.target.closest?.("[data-mestre-nivel]"); if (n) { mestreNivel = n.dataset.mestreNivel; render(); return; }
    const d = e.target.closest?.("[data-mestre-dias]"); if (d) { mestreDias = d.dataset.mestreDias; render(); return; }
    const t = e.target.closest?.("[data-mestre-tenho]"); if (t) { if (!invTem(t.dataset.mestreTenho)) invTrocar(t.dataset.mestreTenho); render(); return; }
    if (e.target.closest?.("[data-mestre-comecar]")) { mestreComecar(); return; }
    if (e.target.closest?.("[data-mestre-recomecar]")) {
      if (!confirm("Recomeçar o Treino do Mestre Ronin da ficha 1? Os treinos já feitos continuam no histórico.")) return;
      mestreNivel = S.xt.plano?.nivel || null; mestreDias = S.xt.plano?.diasK || null;
      if (iaAcabou("xt") && mestreNivel !== "ava") mestreNivel = mestreNivel === "ini" ? "int" : "ava";
      S.xt.anterior = S.xt.plano; S.xt.plano = null; save(); render(); scrollTo(0, 0);
    }
  });
  const DIAS_ATALHO = { 2: ["Segunda e quinta", "Terça e sexta"], 3: ["Segunda, quarta e sexta", "Terça, quinta e sábado"], 4: ["Segunda, terça, quinta e sexta"], 5: ["Segunda a sexta"], 6: ["Segunda a sábado"] };
  const DIA_NOMES = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
  // "seg, qua e sex", "segunda a sexta", "tanto faz" -> [0, 2, 4] | [] | null (não entendi)
  function diasDe(t) {
    if (/tanto faz|qualquer|sem prefer/.test(t)) return [];
    const idx = (w) => DIA_NOMES.findIndex((n) => w.startsWith(n));
    const fx = t.match(/(seg|ter|qua|qui|sex|sab|dom)\w*\s+(?:a|ate)\s+(seg|ter|qua|qui|sex|sab|dom)/);
    if (fx) { const a = idx(fx[1]), b = idx(fx[2]); if (a >= 0 && b >= a) return Array.from({ length: b - a + 1 }, (_, i) => a + i); }
    const ds = [...new Set((t.match(/[a-z]+/g) || []).map(idx).filter((i) => i >= 0))].sort();
    return ds.length ? ds : null;
  }
  // Grava a resposta da etapa atual. Devolve "" se aceitou ou o motivo de não aceitar.
  function iaResponder(pk, texto) {
    const St = S[pk], p = IA[pk].passos[St.etapa || 0], t = norm(texto);
    if (!p) return "";
    let v;
    if (p.multi) {
      v = diasDe(t);
      if (v === null) return "Não entendi os dias. Escreva, por exemplo, <b>seg, qua e sex</b>, ou toque numa opção.";
      const n = Number(St.perfil.dias) || 0;
      if (v.length && n && v.length !== n) return `Você disse ${n} dias por semana, mas escolheu ${v.length}. Escolha ${n} dias ou toque em <b>Tanto faz</b>.`;
    } else if (p.num) {
      const n = Number((String(texto).replace(",", ".").match(/\d+(\.\d+)?/) || [])[0]);
      if (!(n >= p.num[0] && n <= p.num[1])) return `Me diga um número entre ${p.num[0]} e ${p.num[1]} (${p.un}).`;
      v = String(Math.round(n * 10) / 10);
      if (p.perfil) S.perfil[p.perfil] = v;
    } else if (p.k === "dias") {
      const n = Number((t.match(/\d/) || [])[0]);
      if (!(n >= 1 && n <= 7)) return "Quantos dias por semana? Um número de 1 a 7.";
      v = String(n);
    } else v = (p.op || []).find((o) => norm(o) === t) || String(texto).trim().slice(0, 400);
    St.perfil[p.k] = v;
    St.etapa = (St.etapa || 0) + 1;
    save();
    return "";
  }
  const iaOpcoes = (pk, p) => {
    if (p.multi) return [...(DIAS_ATALHO[Number(S[pk].perfil.dias)] || []), "Tanto faz"];
    if (p.num) return p.perfil && S.perfil[p.perfil] ? [`${String(S.perfil[p.perfil]).replace(".", ",")} ${p.un}`] : [];
    return (p.op || []).map((o) => (p.fmt ? p.fmt(o) : o));
  };
  async function iaPergunta(pk, ms = 500) {
    const I = IA[pk];
    while (I.passos[S[pk].etapa || 0] && (S[pk].pre?.[I.passos[S[pk].etapa || 0].k] || (I.passos[S[pk].etapa || 0].se && !I.passos[S[pk].etapa || 0].se(S[pk].perfil)))) S[pk].etapa = (S[pk].etapa || 0) + 1; // já respondido no quiz ou pergunta que não se aplica (ex.: equipamento só em casa)
    const et = S[pk].etapa || 0, p = I.passos[et];
    const stop = typing(msgsEl); await wait(ms); stop();
    if (!p) {
      addMsg(msgsEl, "Tudo pronto! Posso montar seu treino? 💪", false, chatLog);
      setChips(chipsEl, ["Montar meu treino", "Mudar a última resposta", "Cancelar"], true);
      return;
    }
    const q = p.multi ? `${p.q} Toque numa opção ou escreva os dias (ex.: <b>seg, qua e sex</b>).` : p.num ? `${p.q} É só digitar.` : p.q;
    const vis = I.passos.filter((x) => (x === p || !S[pk].pre?.[x.k]) && (!x.se || x.se(S[pk].perfil) || !S[pk].perfil.local)); // contador só com as perguntas que de fato aparecem
    addMsg(msgsEl, `<span class="hx-passo">${vis.indexOf(p) + 1}/${vis.length}</span> ${q}`, false, chatLog);
    setChips(chipsEl, [...iaOpcoes(pk, p), ...(et ? ["Voltar"] : []), "Cancelar"]);
    const inp = $("#chat-input");
    inp.placeholder = p.num ? `Digite em ${p.un}` : "Digite sua resposta";
    inp.inputMode = p.num ? "decimal" : "text";
    if (p.num || p.livre) inp.focus();
  }
  async function iaIniciarChat(pk, refazer = false) {
    if (!IA[pk] || (!layer.hidden && iaChat === pk && chatPapel === "coach")) return;
    if (layer.hidden || chatPapel !== "coach") openChat();
    iaChat = pk;
    if (refazer) { S[pk].etapa = 0; S[pk].pre = {}; }
    // Resposta do quiz nao se repergunta: reaplica o prefill ao abrir (conta antiga, outro
    // aparelho sem o pre sincronizado, entrevista continuada), em qualquer modo. Resposta
    // diferente ja dada na entrevista fica; so completa o que falta ou confirma o do quiz.
    {
      const St = S[pk], m = QZ_COACH[pk], q = S.quiz || {};
      St.pre = St.pre || {};
      if (m) for (const [k, f] of Object.entries(m)) { const v = f(q); if (!v || St.pre[k]) continue;
        if (!St.perfil[k]) { St.perfil[k] = String(v); St.pre[k] = true; }
        else if (String(St.perfil[k]) === String(v)) St.pre[k] = true; }
      if (ENXUTO && !(St.etapa > 0)) coachPadroes(pk, q);
      save();
    }
    const I = IA[pk], et = S[pk].etapa || 0, ja = I.passos.length - coachFaltam(pk);
    const stop = typing(msgsEl); await wait(500); stop();
    addMsg(msgsEl, et && et < I.passos.length ? `Vamos continuar a montar seu <b>${esc(I.nome)}</b> de onde paramos. 💪`
      : `${refazer ? `Vamos montar um <b>${esc(I.nome)}</b> novo!` : `${esc(I.intro)}, ${esc(primeiroNome())}! 💪`} ${ja ? `Já tenho ${ja} respostas: ${I.passos.length - ja === 1 ? "falta só 1 pergunta" : `faltam só ${I.passos.length - ja} perguntas`}` : `São ${I.passos.length} perguntas rápidas`} e depois eu monto ${esc(I.oQue)}.`, false, chatLog);
    iaPergunta(pk, 600);
  }
  function iaSairChat(msg) {
    const pk = iaChat;
    iaChat = null;
    const inp = $("#chat-input"); inp.placeholder = "Digite sua mensagem"; inp.inputMode = "text";
    if (msg) addMsg(msgsEl, msg.replace("{nome}", esc(IA[pk]?.nome || "")), false, chatLog);
    setChips(chipsEl, CHIPS_HOJE);
  }
  // Mensagem digitada ou chip tocado durante a entrevista
  async function iaChatResposta(texto) {
    const pk = iaChat, t = norm(texto), et = S[pk].etapa || 0;
    if (t === "cancelar") return iaSairChat("Tudo bem! Suas respostas ficam salvas. Quando quiser continuar, é só me chamar e escolher <b>{nome}</b>.");
    if (t === "voltar" || t === "mudar a ultima resposta") {
      const pre = S[pk].pre || {}, ps = IA[pk].passos; let e = Math.max(0, et - 1);
      while (e > 0 && pre[ps[e].k]) e--;
      if (pre[ps[e]?.k]) delete pre[ps[e].k]; // voltou até uma resposta do quiz: agora ela é perguntada
      S[pk].etapa = e; save(); return iaPergunta(pk);
    }
    if (!IA[pk].passos[et]) return /montar|sim|pode|bora|manda/.test(t) ? iaGerar(pk) : iaPergunta(pk);
    const erro = iaResponder(pk, texto);
    if (erro) { const stop = typing(msgsEl); await wait(400); stop(); addMsg(msgsEl, erro, false, chatLog); return; }
    iaPergunta(pk);
  }
  async function iaApi(corpo) {
    const token = await tokenSB();
    try {
      const r = await fetch("/api/hiper", { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(Array.isArray(S.inventario) ? { ...corpo, inventario: S.inventario } : corpo) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.plano) return d;
      if (d.erro === "limite" && uid && !ehPro()) { evento("pro_limite"); toast("Você usou o Sensei grátis de hoje. Com o Pro ele não tem limite. Toque em Herói › Nexus Quest Pro.", 5500); return null; }
      toast(d.erro === "limite" ? "Você chegou ao limite do Coach por hoje. Tente amanhã. 💪" : d.erro === "ocupado" ? "O Coach está com muita gente agora. Tente de novo em 1 minuto." : "Não consegui falar com o Coach agora. Tente de novo.", 4500);
    } catch { toast("Sem conexão com o Coach. Confira a internet e tente de novo."); }
    return null;
  }
  // Etapa da trilha que o Coach usa para montar a ficha
  function etapaPerfil(pk) {
    if (pk === "hiper" && (trilha() === "academia" || trilha() === "hibrido")) return formaturas().adaptacao
      ? "Hipertrofia (já concluiu as 4 semanas de adaptação): volume e intensidade de hipertrofia, progressão de carga."
      : "Adaptação (primeiras 4 semanas da trilha Academia): técnica, cargas moderadas, longe da falha (2–3 reps de reserva), volume moderado.";
    if (pk === "glad") return "Desafio do Gladiador (30 dias de hipertrofia do Orion): semana 1 adaptação (técnica, cargas de referência, longe da falha), semanas 2–3 carga (progressão de carga/volume, registro por série), semana 4 intensidade (séries finais pesadas) e dias 29–30 teste de força (repetições máximas/1RM estimado nos básicos). Progresso é ficha, séries e carga — nada de árvore de skills.";
    if (pk === "c21" && formaturas().c21) return "Novo ciclo (já concluiu um ciclo de 21 dias): aumente a dificuldade em relação ao ciclo anterior. Cubra as 4 disciplinas (Empurrar→Planche, Puxar→Muscle-Up, Pernas→Pistol Squat, Centro/Técnica→L-Sit), rotulando foco/título de cada treino pela disciplina predominante; cardio só como aquecimento.";
    if (pk === "c21") return "Primeiro ciclo da trilha Calistenia: o último treino do plano deve ser um teste máximo (máximo de repetições nos exercícios principais). Cubra as 4 disciplinas (Empurrar→Planche, Puxar→Muscle-Up, Pernas→Pistol Squat, Centro/Técnica→L-Sit), rotulando foco/título de cada treino pela disciplina predominante; cardio só como aquecimento.";
    if (pk === "run" && formaturas()["base-corrida"]) return "Performance (já concluiu as 4 semanas de base): pode incluir tiros e tempo run com mais volume, e periodizar para a prova se houver.";
    if (pk === "run") return "Base de corrida (primeiras 4 semanas da trilha Corrida): volume leve e progressivo (no máximo +10% por semana), quase tudo em ritmo confortável, força do corredor 1 a 2x por semana. No fim da 4ª semana, um treino-teste (ex.: teste de 5 km ou o maior tempo contínuo).";
    return "";
  }
  const iaPerfil = (pk) => ({ ...S[pk].perfil, ...(etapaPerfil(pk) ? { etapa: etapaPerfil(pk) } : {}), idade: S[pk].perfil.idade || S.perfil.idade, peso: S.perfil.peso || S[pk].perfil.peso, altura: S[pk].perfil.altura || S.perfil.altura });
  function iaMsg(pk, txt, tipo) { S[pk].msgs = [...(S[pk].msgs || []), { k: hojeKey, txt: String(txt || "").slice(0, 1500), tipo }].slice(-12); }
  function iaNovoPlano(pk, plano) {
    if (S[pk].plano) S[pk].anterior = S[pk].plano;
    S[pk].plano = plano; S[pk].atualizado = Date.now();
    // O 21 dias começa numa segunda: esta semana (até quinta) ou a próxima
    S[pk].inicio = IA[pk].semanas ? inicioNovo() : hojeKey;
  }
  async function iaGerar(pk) {
    if (iaGerando) return;
    iaGerando = true; busy = true; setChips(chipsEl, []);
    addMsg(msgsEl, "Montando seu treino com base nas suas respostas… leva uns 30 a 60 segundos. ⏳", false, chatLog);
    const stop = typing(msgsEl);
    const r = await iaApi({ programa: pk, acao: "plano", perfil: iaPerfil(pk) });
    stop(); iaGerando = false; busy = false;
    if (!r) { addMsg(msgsEl, "Não consegui montar agora. Toque em <b>Montar meu treino</b> para tentar de novo.", false, chatLog); setChips(chipsEl, ["Montar meu treino", "Cancelar"], true); return; }
    iaNovoPlano(pk, r.plano); iaMsg(pk, r.mensagem, "plano"); save();
    iaSairChat(); iaUltimo = pk;
    const pl = r.plano, nDias = new Set(pl.dias.map((d) => d.dia)).size;
    const quando = IA[pk].semanas ? `${pl.dias.length} treinos em ${IA[pk].semanas} semanas, começando na segunda ${ddmm(S[pk].inicio)}` : `${pl.dias.length} treinos por semana (${pl.dias.map((d) => DIAS[d.dia].slice(0, 3)).join(", ")})`;
    const m = { html: `${md(r.mensagem)}<p>Seu plano: <b>${esc(pl.nome)}</b>, ${quando}${IA[pk].semanas ? ` (${nDias} dias por semana)` : ""}.</p>`, me: false, txt: r.mensagem };
    chatLog.push(m); msgsEl.insertAdjacentHTML("beforeend", bubbleHTML(m)); msgsEl.scrollTo({ top: msgsEl.scrollHeight, behavior: "smooth" });
    setChips(chipsEl, ["Ver meu treino", "Por que esse treino?"], true);
  }

  /* ---------- Plano e acompanhamento ---------- */
  function iaHistoricoTexto(pk, dias = 35) {
    const desde = keyOf(addDays(hoje, -dias));
    return Object.keys(S[pk].logs).sort().filter((k) => k >= desde).map((k) => {
      const l = S[pk].logs[k], t = iaSessao(pk, l.d, l.w ?? 0);
      return `${k} (${t ? t.titulo : DIAS[l.d]})${l.done ? "" : " [incompleto]"}: ` + (Object.entries(l.sets || {}).filter(([, s]) => s.length)
        .map(([id, s]) => { const ex = t?.exercicios.find((e) => e.id === id) || { id, reps: "" }; return `${exDe(pk, id)?.nome || id} ${s.map((x) => fmtSet(x, unDe(pk, ex))).join(", ")}`; }).join("; ") || "sem séries");
    }).join("\n") || "sem registros";
  }
  const iaCheckinsTexto = (pk) => (S[pk].checkins || []).slice(-10).map((c) => `${c.k}: ${String(c.peso).replace(".", ",")} kg`).join("\n") || "nenhum";
  const iaUltRevisao = (pk) => [...(S[pk].msgs || [])].reverse().find((m) => m.tipo === "revisao" || m.tipo === "plano")?.k || S[pk].inicio || hojeKey;
  const iaTreinosDesde = (pk, k) => Object.entries(S[pk].logs).filter(([d, l]) => d > k && l.done).length;
  // Por semana: toneladas (carga × reps) na academia; repetições na calistenia
  function iaPorSemana(pk, n = 8) {
    const seg = mondayOf(hoje);
    return Array.from({ length: n }, (_, i) => {
      const ini = addDays(seg, -(n - 1 - i) * 7), a = keyOf(ini), b = keyOf(addDays(ini, 6));
      const logs = Object.entries(S[pk].logs).filter(([k]) => k >= a && k <= b).map(([, l]) => l);
      const v = IA[pk].carga ? Math.round(soma(logs.map((l) => soma(Object.values(l.sets || {}).flat().map((s) => (s.kg || 0) * (s.r || 0))))) / 100) / 10
        : soma(logs.map((l) => { const t = iaSessao(pk, l.d, l.w ?? 0); return soma(Object.entries(l.sets || {}).map(([id, s]) => (unDe(pk, t?.exercicios.find((e) => e.id === id) || { id, reps: "" }) === "reps" ? soma(s.map((x) => x.r || 0)) : 0))); }));
      return { k: a, v };
    });
  }
  const iaSemSel = {};
  function telaIaPlano(pk) {
    const I = IA[pk], St = S[pk], pl = St.plano, msg = (St.msgs || [])[St.msgs.length - 1];
    const wAtual = iaSemana(pk), acabou = iaAcabou(pk);
    const w = I.semanas ? Math.min(I.semanas - 1, Math.max(0, iaSemSel[pk] ?? wAtual)) : 0;
    const sess = iaSessoesSemana(pk, w), feitos = sess.filter((t) => iaSessFeita(pk, t)).length;
    const ult = iaUltRevisao(pk), novos = iaTreinosDesde(pk, ult);
    const revisar = acabou || (diffDays(parseKey(ult), hoje) >= 7 && novos >= 2);
    const ck = St.checkins || [], ckUlt = ck[ck.length - 1], ck0 = ck[0];
    const total = Object.values(St.logs).filter((l) => l.done).length;
    const pesoSerie = ck.slice(-8).map((c) => ({ k: c.k, v: Number(c.peso) }));
    const extras = [pl.progressao && `<p><b>Progressão:</b> ${esc(pl.progressao)}</p>`, pl.cardio && `<p><b>Cardio:</b> ${esc(pl.cardio)}</p>`, pl.alimentacao && `<p><b>Alimentação:</b> ${esc(pl.alimentacao)}</p>`].filter(Boolean);
    const status = I.semanas
      ? (acabou ? (I.fixo ? `<b>As 21 fichas do mestre concluídas! 🏆</b> Recomece num nível acima quando quiser.` : `<b>${I.dias || I.semanas * 7} dias concluídos! 🏆</b> Toque em <b>Montar o próximo ciclo</b> para o Coach analisar sua evolução.`) : wAtual < 0 ? `Seu programa começa na segunda, ${ddmm(St.inicio)}.` : `${I.fixo ? `Semana ${w + 1} de ${I.semanas}` : `Dia ${Math.min(I.dias || I.semanas * 7, diffDays(parseKey(St.inicio), hoje) + 1)} de ${I.dias || I.semanas * 7}`} · <b>${feitos} de ${sess.length}</b> treinos feitos na semana ${w + 1}.`)
      : `Semana ${Math.max(1, wAtual + 1)} do plano · <b>${feitos} de ${sess.length}</b> treinos feitos nesta semana.`;
    return `<section class="screen has-toolbar">
      ${iaBanner(pk, pl.nome, pl.divisao || I.rotulo)}
      ${progSwitch(pk)}
      ${I.doCoach ? `<div class="section"><div class="note-box hx-coach"><p><b>🧑‍🏫 Plano montado pelo seu coach${St.coachNome ? `, ${esc(St.coachNome)}` : ""}</b>${St.planoEm ? ` · atualizado em ${ddmm(String(St.planoEm).slice(0, 10))}` : ""}</p>
        <p>As séries, cargas e observações de cada exercício vêm do coach. Anote o que você fez: ele acompanha os seus registros e ajusta o plano.</p></div></div>` : ""}
      ${msg && !I.doCoach ? `<div class="section"><div class="note-box hx-coach"><p><b>${icon("sparkles-blue.svg", 14)} Coach AI · ${msg.k === hojeKey ? "hoje" : ddmm(msg.k)}</b></p>${md(msg.txt)}
        ${msg.tipo === "revisao" && St.anterior ? `<button class="lnk-btn" data-ia-desfazer="${pk}">Voltar ao plano anterior</button>` : ""}</div></div>` : ""}
      ${I.semanas ? `<div class="week-tabs" role="tablist">${Array.from({ length: I.semanas }, (_, i) => `<button role="tab" aria-selected="${i === w}" class="wtab${i === w ? " on" : ""}" data-ia-sem="${i}" data-pk="${pk}">
        <strong>Semana ${i + 1}${i === wAtual ? " •" : ""}</strong><span>Dias ${i * 7 + 1}–${Math.min(I.dias || i * 7 + 7, i * 7 + 7)}</span></button>`).join("")}</div>` : ""}
      <p class="note week-note">${status}${pl.resumo ? ` ${esc(pl.resumo)}` : ""}</p>
      <div class="list" style="padding-top:8px">${sess.map((t) => iaCard(pk, t)).join("") || `<p class="note">Nenhum treino nesta semana.</p>`}</div>
      ${pk === "hiper" ? hiperProntosSecao(pk) : ""}
      ${extras.length ? `<div class="section" style="padding-top:0"><div class="note-box">${extras.join("")}</div></div>` : ""}
      <div class="section">
        <div class="sec-head"><h2>Acompanhamento</h2></div>
        ${revisar && !acabou && !I.fixo && !I.doCoach ? `<div class="note-box"><p><b>Hora da revisão!</b> Você fez ${novos} treinos desde a última análise. O Coach olha seus números e ajusta o plano.</p></div>` : ""}
        <div class="stats-row">
          ${stat("circle-check.svg", total, pk === "hiper" ? "Treinos na academia" : "Treinos feitos")}
          ${stat("weight.svg", ckUlt ? `${fmtKg(Number(ckUlt.peso))}` : "—", ckUlt && ck0 && ck.length > 1 ? `kg (${Number(ckUlt.peso) - Number(ck0.peso) >= 0 ? "+" : ""}${fmtKg(Number(ckUlt.peso) - Number(ck0.peso))})` : "kg · peso")}
        </div>
        <p class="note hx-graf">${I.carga ? "Volume por semana (toneladas: carga × repetições)" : "Repetições por semana"}</p>
        ${barras(iaPorSemana(pk), { fmt: (v) => String(v).replace(".", ","), aria: I.carga ? "Volume de treino por semana" : "Repetições por semana" })}
        ${pesoSerie.length > 1 ? `<p class="note hx-graf">Peso corporal nos check-ins (kg)</p>${barras(pesoSerie, { fmt: (v) => fmtKg(v), aria: "Peso nos check-ins" })}` : ""}
        <div class="hx-acoes">
          ${I.doCoach ? "" : I.fixo ? (acabou ? `<button class="btn btn-blue" data-mestre-recomecar>Recomeçar o Treino do Mestre Ronin</button>` : "") : `<button class="btn btn-blue" data-ia-revisar="${pk}" ${iaRevisando ? "disabled" : ""}>${iaRevisando ? "Coach analisando seus treinos…" : acabou ? "Montar o próximo ciclo com o Coach" : "Revisar meu treino com o Coach"}</button>`}
          <button class="btn btn-outline" data-ia-checkin="${pk}">Check-in de peso</button>
          <button class="btn btn-outline" data-ia-perguntar="${pk}">Perguntar ao Coach</button>
          ${I.doCoach ? "" : I.fixo ? `<button class="lnk-btn" data-mestre-recomecar>Mudar o nível ou os dias (recomeça da ficha 1)</button>` : `<button class="lnk-btn" data-ia-refazer="${pk}">Refazer a entrevista e montar outro treino</button>`}
        </div>
      </div></section>`;
  }
  async function iaRevisar(pk) {
    if (iaRevisando) return;
    const fb = prompt("Como foram os treinos? Quer mudar algo (exercício, dias, foco, alguma dor)? Pode deixar em branco.", "");
    if (fb === null) return;
    iaRevisando = true; render();
    const St = S[pk];
    const r = await iaApi({ programa: pk, acao: "revisao", perfil: iaPerfil(pk), plano: St.plano, historico: iaHistoricoTexto(pk, IA[pk].semanas ? 28 : 35), checkins: iaCheckinsTexto(pk), feedback: fb });
    iaRevisando = false;
    if (r) {
      if (IA[pk].semanas && iaAcabou(pk)) iaNovoPlano(pk, r.plano); // ciclo novo começa na próxima segunda
      else { St.anterior = St.plano; St.plano = r.plano; St.atualizado = Date.now(); }
      iaSemSel[pk] = null; iaMsg(pk, r.mensagem, "revisao"); save(); toast("Plano revisado ✓", 3000);
    }
    render(); if (r) scrollTo(0, 0);
  }
  function iaCheckin(pk) {
    const v = prompt("Seu peso hoje (kg):", S.perfil.peso || "");
    if (v === null) return;
    const n = Number(String(v).replace(",", "."));
    if (!(n >= 30 && n <= 300)) { toast("Digite um peso entre 30 e 300 kg."); return; }
    const ck = (S[pk].checkins || []).filter((c) => c.k < keyOf(mondayOf(hoje))); // um check-in por semana (o último vale)
    ck.push({ k: hojeKey, peso: Math.round(n * 10) / 10 });
    S[pk].checkins = ck.slice(-30); S.perfil.peso = String(Math.round(n * 10) / 10); S[pk].atualizado = Date.now();
    save(); render(); toast("Check-in salvo ✓");
  }

  /* ---------- Cronômetro do exercício e descanso ---------- */
  let iaTm = null, iaTmId = null; // { pk, id, tipo: "ex" | "desc", ini, alvo, avisou }
  const iaSeg = () => (iaTm ? Math.max(0, Math.round((Date.now() - iaTm.ini) / 1000)) : 0);
  const vibrar = () => { try { navigator.vibrate?.([180, 90, 180]); } catch {} };
  function iaTimerIniciar(pk, id, tipo, alvo) {
    const antes = iaTm;
    iaTm = { pk, id, tipo, ini: Date.now(), alvo: alvo || 0, avisou: false };
    if (antes && (antes.pk !== pk || antes.id !== id)) iaRefazerCard(antes.pk, antes.id); // tira o cronômetro do card anterior
    clearInterval(iaTmId); iaTmId = setInterval(iaTick, 250);
    iaRefazerCard(pk, id);
  }
  function iaTimerParar() { const t = iaTm; iaTm = null; clearInterval(iaTmId); if (t) iaRefazerCard(t.pk, t.id); }
  function iaTick() {
    if (!iaTm) return;
    const el = document.querySelector(`[data-ia-tm="${iaTm.pk}:${iaTm.id}"] b`), s = iaSeg();
    if (iaTm.tipo === "desc") {
      const resta = iaTm.alvo - s;
      if (resta <= 0) { vibrar(); toast("Descanso acabou. Bora! 💪"); iaTimerParar(); return; }
      if (el) el.textContent = mmss(resta);
    } else {
      if (el) el.textContent = `${s}s`;
      if (iaTm.alvo && s >= iaTm.alvo && !iaTm.avisou) { iaTm.avisou = true; vibrar(); el?.closest(".ia-tm")?.classList.add("alvo"); }
    }
  }
  function iaTimerHtml(pk, ex, un, editavel) {
    if (!editavel) return "";
    const ativo = iaTm && iaTm.pk === pk && iaTm.id === ex.id, [alvo] = faixa(ex.reps);
    if (ativo && iaTm.tipo === "ex") return `<div class="ia-tm${iaTm.avisou ? " alvo" : ""}" data-ia-tm="${pk}:${ex.id}"><span>⏱ <b>${iaSeg()}s</b>${alvo ? ` <small>/ alvo ${alvo}s</small>` : ""}</span>
      <button class="btn btn-blue" data-ia-parar>Parar e salvar</button><button class="lnk-btn" data-ia-cancelar>Cancelar</button></div>`;
    if (ativo && iaTm.tipo === "desc") return `<div class="ia-tm desc" data-ia-tm="${pk}:${ex.id}"><span>😮‍💨 Descanso <b>${mmss(Math.max(0, iaTm.alvo - iaSeg()))}</b></span><button class="lnk-btn" data-ia-cancelar>Pular</button></div>`;
    if (un === "s") return `<button class="btn btn-outline ia-iniciar" data-ia-cron="${ex.id}" data-alvo="${alvo}">⏱ Iniciar cronômetro${alvo ? ` (${alvo}s)` : ""}</button>`;
    return "";
  }

  /* ---------- Dia de treino ---------- */
  function iaExCard(pk, ex, editavel, sess) {
    const c = exDe(pk, ex.id) || { nome: ex.id, musculos: "", exec: "", erros: "" }, un = unDe(pk, ex), carga = un !== "min" && (IA[pk].cargaEx ? IA[pk].cargaEx(c) : IA[pk].carga);
    const sets = editavel ? (iaLogHoje(pk)?.sets?.[ex.id] || []) : [];
    const prev = iaAnterior(pk, ex.id), meta = iaMeta(pk, ex), ult = sets[sets.length - 1];
    const kgSug = ult ? ult.kg || "" : (carga && ex.carga) || (meta?.kg ?? (prev ? maxKg(prev.sets) || "" : ""));
    const plan = carga && un === "reps" ? iaPlanilha(pk, ex.id) : null;
    const [a, b] = faixa(ex.reps);
    const rSug = ult ? ult.r : un === "min" ? a || 10 : b || (ehMax(ex.reps) ? iaRecorde(pk, ex.id) || "" : 10);
    const q = encodeURIComponent(`${c.nome} execução correta`), feitoTudo = sets.length >= ex.series;
    const nome = emVoltas(sess) ? "Volta" : c.equip === "tiro" ? "Tiro" : "Série", plural = { Volta: "voltas", Tiro: "tiros", "Série": "séries" }[nome];
    return `<div class="ex hx${feitoTudo ? " done" : ""}" data-hx-ex="${ex.id}" data-pk="${pk}">
      <div class="ex-top"><span class="ex-name"><span class="ex-check">${check}</span>${esc(c.nome)}</span>
        <button class="ask" data-ia-ask="${ex.id}" data-pk="${pk}" aria-label="Perguntar ao Coach AI sobre ${esc(c.nome)}">${icon("circle-question.svg", 20)}</button></div>
      ${c.musculos ? `<p class="ia-musc">💪 ${esc(c.musculos)}</p>` : ""}
      <div class="ex-tags"><span class="pill gray">${ex.series} × ${esc(ex.reps)}</span>${carga && ex.carga ? `<span class="pill gray">🏋️ Carga sugerida: ${fmtKg(ex.carga)} kg</span>` : ""}${ex.descanso ? `<span class="pill gray">${icon("timer.svg")}${fmtDesc(ex.descanso)}</span>` : ""}
        ${prev ? `<span class="pill gray">Última: ${esc(prev.sets.map((s) => fmtSet(s, un)).join(" · "))}</span>` : ""}</div>
      ${plan ? `<div class="hx-plan"><span><small>Recorde</small><b>${fmtKg(plan.rec)} kg</b></span><span><small>1RM estimado</small><b>${fmtKg(plan.rm)} kg</b></span>${meta?.kg ? `<span class="${meta.kg > maxKg(prev.sets) ? "sobe" : ""}"><small>Hoje</small><b>${fmtKg(meta.kg)} kg${meta.kg > maxKg(prev.sets) ? " ↑" : ""}</b></span>` : ""}</div>` : ""}
      ${meta && editavel ? `<p class="hx-meta">🎯 ${esc(meta.txt)}</p>` : ""}
      ${ex.obs ? `<p class="ex-obs">${IA[pk].doCoach ? "<b>Coach:</b> " : ""}${esc(ex.obs)}</p>` : ""}
      ${mercadoCta(equipDoEx(`${ex.id} ${c.nome}`, origemEx(pk, ex.id), c))}
      ${pxDe(pk, ex.id) ? `<div class="hx-px" aria-label="Mestre Ronin mostrando ${esc(c.nome)}">
        <figure><img src="${pxUrl(ex.id, 1)}" onerror="this.onerror=null;this.src='assets/mestre/${ex.id}-1.webp'" alt="Início do movimento" loading="lazy"><figcaption>1 · Início</figcaption></figure>
        <figure><img src="${pxUrl(ex.id, 2)}" onerror="this.onerror=null;this.src='assets/mestre/${ex.id}-2.webp'" alt="Fim do movimento" loading="lazy"><figcaption>2 · Fim</figcaption></figure></div>`
      : animDe(pk, ex.id) ? `<button class="hx-anim" data-ia-anim="${animDe(pk, ex.id)}" aria-label="Ver a animação de ${esc(c.nome)}">
        <img src="assets/anim/${animDe(pk, ex.id)}.jpg" alt="" loading="lazy"><span class="hx-anim-tag">${/^(cal-|corr-|mesa-flexora|cadeira-flexora|cadeira-adutora|panturrilha-sentado|esteira|bike|prancha|abdominal-infra|hiperextensao-lombar|rosca-polia|rosca-punho|agachamento-smith)/.test(animDe(pk, ex.id)) ? "▶ Ver o movimento" : "▶ Certo × errado"}</span></button>` : ""}
      <div class="hx-video">${c.yt ? `<button class="btn btn-outline hx-play" data-ia-play="${ex.id}" data-pk="${pk}">▶ Ver como fazer</button>` : ""}
        <a class="lnk-btn" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">${c.yt ? "Mais vídeos no YouTube" : "▶ Ver vídeos de execução no YouTube"}</a></div>
      ${c.exec ? `<details class="musc hx-como"><summary><span>📋 Como fazer</span></summary>
        <div class="hx-dica"><p><b>Execução:</b> ${esc(c.exec)}</p><p><b>Evite:</b> ${esc(c.erros)}</p></div></details>` : ""}
      ${editavel ? `
      <div class="ia-contador${feitoTudo ? " ok" : ""}">${feitoTudo ? `✓ ${ex.series} ${plural} feit${nome === "Tiro" ? "os" : "as"}` : `${nome} <b>${sets.length + 1}</b> de ${ex.series}`}${iaXpProx(pk) ? `<span class="xp-serie">+${iaXpProx(pk)} XP</span>` : ""}</div>
      ${iaTimerHtml(pk, ex, un, editavel)}
      <div class="sets">
        ${sets.map((s, i) => `<button class="set" data-ia-del="${i}" title="Toque para remover" aria-label="${nome} ${i + 1}: ${esc(fmtSet(s, un))}. Toque para remover">${esc(fmtSet(s, un))}</button>`).join("")}
        <form class="add-set hx-add" data-ia-add="${ex.id}" data-pk="${pk}">
          ${carga ? `<input name="kg" type="number" inputmode="decimal" step="0.5" min="0" max="400" value="${kgSug}" placeholder="kg" aria-label="Carga em kg (deixe vazio se for sem peso)"><span class="hx-x">${un === "s" ? "kg ·" : "×"}</span>` : ""}
          <input name="r" type="number" inputmode="numeric" min="1" max="999" value="${rSug}" placeholder="${un === "s" ? "seg" : un === "min" ? "min" : "reps"}" aria-label="${un === "reps" ? "Repetições" : un === "s" ? "Segundos" : "Minutos"}">
          ${un === "s" ? `<span class="hx-x">s</span>` : ""}
          <button type="submit" class="btn btn-blue">${un === "min" ? "+ min" : `+ ${nome}`}</button></form></div>
      <div class="progress"><div class="bar"><i style="width:${Math.min(100, Math.round((sets.length / ex.series) * 100))}%"></i></div><span>${sets.length}/${ex.series} ${plural}</span></div>` : ""}
    </div>`;
  }
  /* ---------- Exercício fora do card: o que a pessoa fez além do que o Sensei passou ----------
     l.extra = [{ nome, un: "reps" | "s", sets: [{ r, kg? }] }] no log do dia (calistenia: S.logs; programas de IA: S[pk].logs) */
  function exxCatalogo() {
    const nomes = new Set();
    try { Object.values(EXI).forEach((e) => e?.nome && nomes.add(e.nome)); } catch {}
    try { IAK.forEach((pk) => Object.values(IA[pk].ci || {}).forEach((e) => e?.nome && nomes.add(e.nome))); } catch {}
    return [...nomes].sort((a, b) => a.localeCompare(b, "pt-BR")).slice(0, 600);
  }
  const exxLog = (alvo) => (alvo === "cal" ? S.logs[hojeKey] : S[alvo]?.logs[hojeKey]);
  function exxGarantir(alvo) {
    if (alvo === "cal") return garantirLog();
    return iaGarantirLog(alvo);
  }
  // Botão no treino de hoje: abre o Sensei esperando o exercício extra ("3x15 flexão, 2x60s prancha, 4x10 supino 40kg")
  function exxHtml(alvo) {
    const lista = exxLog(alvo)?.extra || [];
    return `<div class="exx-wrap" data-exx-wrap="${alvo}"><button type="button" class="btn btn-outline exx-btn" data-exx-chat="${alvo}">➕ Exercício extra</button>
      ${lista.length ? `<p class="exx-res">Fora do card: ${lista.map((x, i) => `<span>${esc(x.nome)} ${x.sets.length}×${x.sets[0]?.r}${x.un === "s" ? "s" : ""}${x.sets[0]?.kg ? ` ${String(x.sets[0].kg).replace(".", ",")}kg` : ""} <button type="button" class="lnk-btn" data-exx-del="${alvo}|${i}" aria-label="Apagar ${esc(x.nome)}">✕</button></span>`).join("")}</p>` : ""}</div>`;
  }
  let exxChat = null;
  // Treinos livres salvos antes do leitor novo: relê o texto (ex.: "100 flexões, sendo 20…" tinha virado uma série de 100)
  function livresReler() {
    if (S.livresLidos === 2 || !S.livres) return;
    for (const l of Object.values(S.livres)) for (const t of l || []) if (t.texto) { const corpo = t.texto.includes(":") ? t.texto.slice(t.texto.indexOf(":") + 1) : t.texto; const xs = exxParse(corpo.replace(/\b\d+\s*(?:h(?:oras?)?|min(?:utos)?)\b/gi, " ").replace(/\d+\s*km\b/gi, " ")); if (xs.length) t.exs = xs; }
    S.livresLidos = 2; save(); CACHE_ARENA = null;
  }
  /* ---------- Treino livre: a pessoa conta ao Sensei o treino que fez e ele vira treino do dia ----------
     S.livres[dia] = [{ titulo, min, mod, texto, exs: [{ nome, un, sets }] }]. Conta XP, sequência, meta da semana,
     missões (treino, minutos, séries), HP, recordes, chefes, incursões e o estilo (pela modalidade). */
  const LIVRE_MOD = { hipertrofia: "Academia", calistenia: "Calistenia", cross: "Cross", corrida: "Corrida", cardio: "Cardio / HIIT" };
  let livreChat = null; // { rascunho }
  function livreModDe(t) {
    const n = norm(t);
    if (/corr|esteira|\bkm\b|trote|pace|maratona/.test(n)) return "corrida";
    if (/\bwod\b|amrap|emom|for time|box jump|thruster|wall ?ball|kettlebell|kb swing|crossfit|cross\b|burpee over|du ?unders?/.test(n)) return "cross";
    if (/insanity|hiit|polichinelo|cardio|aerobic|bike|eliptico|jump/.test(n)) return "cardio";
    if (/supino|leg ?press|remada|puxada|rosca|triceps|halter|maquina|cadeira|smith|cross ?over|\bkg\b|academia|stiff|desenvolvimento|elevacao lateral|panturrilha/.test(n)) return "hipertrofia";
    if (/flex|barra fixa|\bbarras?\b|dips|paralela|prancha|australiana|calistenia|pistol|muscle|handstand|parada de mao|agachamento livre|abdominal/.test(n)) return "calistenia";
    return null;
  }
  function livreMinDe(t) {
    const n = norm(t); let m = n.match(/(\d+)\s*h(?:oras?)?\s*(?:e\s*)?(\d+)?\s*(?:min)?/); if (m && /\d\s*h/.test(m[0])) return Math.min(600, +m[1] * 60 + (+m[2] || 0));
    m = n.match(/(\d+)\s*(?:min|minutos)\b/); if (m) return Math.min(600, +m[1]);
    m = n.match(/(?:durou|foram|em)\s*(\d+)\s*min/); return m ? Math.min(600, +m[1]) : 0;
  }
  function livreResumo(r) {
    return `${r.exs.length ? r.exs.map((x) => `• <b>${esc(x.nome)}</b>: ${x.sets[0].tot ? `${x.sets[0].r} no total` : `${x.sets.length}×${x.sets[0].r}${x.un === "s" ? "s" : ""}`}${x.sets[0].kg ? ` com ${String(x.sets[0].kg).replace(".", ",")} kg` : ""}`).join("<br>") + "<br>" : ""}⏱️ ${r.min} min${r.minEst ? " (estimei pelas séries)" : ""} · ${esc(LIVRE_MOD[r.mod] || "escolha a modalidade")}`;
  }
  const livreChips = (r) => [...(r.mod ? (livreChat?.dataAlvo === ontemKey ? [`Salvar · ontem ${ddmm(ontemKey)}`, "Salvar · hoje"] : ["Salvar · hoje", `Salvar · ontem ${ddmm(ontemKey)}`]) : []), ...Object.entries(LIVRE_MOD).filter(([k]) => k !== r.mod).map(([, n]) => `É ${n.toLowerCase()}`), "Cancelar"];
  function livreAbrirChat(dataAlvo = null) {
    livreChat = { rascunho: null, dataAlvo }; exxChat = null; openChat();
    addMsg(msgsEl, `${dataAlvo === ontemKey ? `Lançando o treino de <b>ontem (${ddmm(ontemKey)})</b>: me conta o que você fez que ele entra ontem, com as séries. 💪<br>` : "Treinou por conta própria? Me conta o que você fez, do seu jeito, que eu conto como treino do dia (XP, missões, sequência e HP). 💪<br>"}Exemplos:<br>• <b>45 min de academia: 4x12 supino 40kg, 3x10 remada, 3x15 leg press 120kg</b><br>• <b>1h de calistenia: 5x10 flexão, 4x8 barras, 3x60s prancha</b><br>• <b>30 min de esteira, 5 km</b>`, false, chatLog);
    setChips(chipsEl, ["Cancelar"]);
    if (matchMedia("(hover: hover)").matches) $("#chat-input")?.focus();
  }
  function livreChatResposta(texto) {
    const t = texto.trim(), r0 = livreChat.rascunho;
    if (/^cancelar$/i.test(t)) { livreChat = null; addMsg(msgsEl, "Beleza, nada anotado. 👍", false, chatLog); setChips(chipsEl, CHIPS_PADRAO); return; }
    if (r0) {
      const mudaMod = Object.entries(LIVRE_MOD).find(([, n]) => new RegExp(`^é ${n.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}$`, "i").test(t));
      if (mudaMod) { r0.mod = mudaMod[0]; addMsg(msgsEl, `Anotado como <b>${esc(mudaMod[1])}</b>.<br>${livreResumo(r0)}`, false, chatLog); setChips(chipsEl, livreChips(r0)); return; }
      const salvarM = t.match(/^salvar(?: treino)?(?: · (hoje|ontem)(?: \d{2}\/\d{2})?)?$/i);
      if (salvarM && r0.mod) {
        // Hoje ou ontem (máx. 1 dia retroativo): as séries entram na data escolhida
        const k = salvarM[1] && /^ontem$/i.test(salvarM[1]) ? ontemKey : hojeKey;
        S.livres = S.livres || {};
        const item = { titulo: r0.titulo, min: r0.min, mod: r0.mod, texto: r0.texto, exs: r0.exs };
        const jaTem = (S.livres[k] || []).some((x) => x.texto === item.texto && x.titulo === item.titulo && x.mod === item.mod);
        if (!jaTem) (S.livres[k] = S.livres[k] || []).push(item);
        livreChat = null; save(); render();
        addMsg(msgsEl, jaTem ? `Esse treino já estava lançado em ${k === hojeKey ? "hoje" : `ontem (${ddmm(k)})`}; não dupliquei. 👍` : `Treino livre salvo ✅ Conta como treino de ${k === hojeKey ? "hoje" : `ontem (${ddmm(k)})`}: XP, sequência e meta da semana.${r0.exs.length ? " As séries também valem para recordes, chefes e incursões." : ""} 🔥`, false, chatLog);
        setChips(chipsEl, CHIPS_PADRAO);
        toast(`Treino concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`); convidarPost(); return;
      }
      const m = livreMinDe(t); if (m && /^(foram|durou|deu|em|tempo|na verdade)?[\s:]*\d+\s*(h|min)/i.test(norm(t))) { r0.min = m; r0.minEst = false; addMsg(msgsEl, `Ajustei o tempo.<br>${livreResumo(r0)}`, false, chatLog); setChips(chipsEl, livreChips(r0)); return; }
    }
    const corpo = t.includes(":") ? t.slice(t.indexOf(":") + 1) : t;
    const exs = exxParse(corpo.replace(/\b\d+\s*(?:h(?:oras?)?|min(?:utos)?)\b/gi, " ").replace(/\d+\s*km\b/gi, " "));
    let min = livreMinDe(t), minEst = false;
    if (!min) { const series = soma(exs.map((x) => x.sets.length)); if (series) { min = Math.max(15, Math.round(series * 2.5)); minEst = true; } }
    if (!min && !exs.length) { addMsg(msgsEl, "Não peguei o treino. 🤔 Me diz quanto tempo durou e o que você fez, por exemplo: <b>40 min: 4x12 supino 40kg, 3x10 remada</b>.", false, chatLog); return; }
    const mod = livreModDe(t), km = (norm(t).match(/(\d+(?:[.,]\d+)?)\s*km/) || [])[1];
    const r = { texto: t.slice(0, 400), exs: exs.filter((x) => !/^(min|minutos|km|h)$/i.test(x.nome)), min: min || 30, minEst: minEst || !min, mod,
      titulo: mod === "corrida" && km ? `Corrida livre · ${km.replace(".", ",")} km` : `Treino livre${mod ? ` de ${LIVRE_MOD[mod].toLowerCase()}` : ""}` };
    livreChat.rascunho = r;
    addMsg(msgsEl, `Entendi assim:<br>${livreResumo(r)}<br>${r.mod ? `Está certo? Foi <b>hoje</b> ou <b>ontem (${ddmm(ontemKey)})</b>? Toque em salvar na data certa, troque a modalidade ou me corrija o tempo (ex.: <b>foram 50 min</b>).` : "Qual foi a modalidade?"}`, false, chatLog);
    setChips(chipsEl, livreChips(r));
  }
  /* Lê séries escritas do jeito da pessoa:
     "3x15 flexão", "2x60s prancha", "4x10 supino 40kg", "4 séries de 10 agachamento", "100 flexões em séries de 20",
     "100 flexões, sendo 20 tradicional, 20 diamante, 20 pike" (cada parte vira uma série da variação).
     Um número solto sem séries ("100 abdominais") é o total do dia: conta volume (incursões, missões), não recorde de série. */
  function exxUma(p, base = "") {
    p = ` ${p.trim()} `;
    let kg = 0, n = 1, r = 0, un = "reps", tot = false;
    p = p.replace(/(\d+(?:[.,]\d+)?)\s*(kg|quilos?)\b/i, (m, v) => { kg = Number(v.replace(",", ".")); return " "; });
    let m = p.match(/(\d+)\s*(?:x|×|s[ée]ries?\s+de)\s*(\d+)\s*(s\b|seg\w*|min\w*|")?/i);
    if (m) { n = +m[1]; r = +m[2]; if (m[3]) { un = "s"; if (/^min/i.test(m[3])) r *= 60; } p = p.replace(m[0], " "); }
    else {
      m = p.match(/(\d+)\s*(s\b|seg\w*|min\w*|")?/i); if (!m) return null;
      r = +m[1]; if (m[2]) { un = "s"; if (/^min/i.test(m[2])) r *= 60; } p = p.replace(m[0], " ");
      const em = p.match(/(?:em|divididas?|divididos?|nas?)\s*s[ée]ries?\s*de\s*(\d+)/i);
      if (em && un === "reps" && +em[1] > 0 && +em[1] < r) { const k = +em[1]; n = Math.max(1, Math.round(r / k)); r = k; p = p.replace(em[0], " "); }
      else if (un === "reps") tot = true;
    }
    let nome = p.replace(/\b(de|repeti[çc][õo]es|reps?|s[ée]ries?|com|fiz|fazendo|sendo)\b/gi, " ").replace(/\s+/g, " ").trim();
    if (base) nome = nome ? `${base} ${nome}` : base;
    if (!nome || !(r > 0)) return null;
    return { nome: (nome[0].toUpperCase() + nome.slice(1)).slice(0, 60), un, sets: Array.from({ length: Math.min(20, Math.max(1, n)) }, () => ({ r: Math.min(999, r), ...(kg ? { kg: Math.min(500, kg) } : {}), ...(tot ? { tot: 1 } : {}) })) };
  }
  function exxParse(t) {
    const out = [];
    for (const frase of String(t).split(/[.;\n]+(?!\d)/)) {
      // "100 flexões, sendo 20 tradicional, 20 diamante…": as partes são séries da variação
      const q = frase.match(/^\s*(\d+)\s+([^,]+?)\s*,?\s*(?:sendo|divididos? em|divididas? em|entre)\s+(.+)$/i);
      if (q) {
        const base = q[2].replace(/\b(de|com)\b/gi, " ").replace(/\s+/g, " ").trim();
        const partes = q[3].split(/,|\s+e\s+/i).map((x) => x.trim()).filter(Boolean);
        const total = +q[1], xs = []; let soma_ = 0, i = 0;
        for (; i < partes.length && soma_ < total; i++) { // as partes da divisão vão até somar o total; o resto é outro exercício
          const e = exxUma(partes[i], base); if (!e) continue;
          soma_ += e.sets.reduce((t, v) => t + v.r, 0);
          if (e.sets.length === 1 && e.sets[0].r > 50) e.sets[0].tot = 1; else e.sets.forEach((v) => delete v.tot);
          xs.push(e);
        }
        if (xs.length) { out.push(...xs); for (const p of partes.slice(i)) { const e = exxUma(p); if (e) out.push(e); } continue; }
      }
      for (const p of frase.split(/[,+]|\s+e\s+/i)) { if (!p.trim()) continue; const e = exxUma(p); if (e) out.push(e); }
    }
    return out;
  }
  function exxChatResposta(texto) {
    const alvo = exxChat;
    if (/^cancelar$/i.test(texto.trim())) { exxChat = null; addMsg(msgsEl, "Beleza, nada anotado. 👍", false, chatLog); setChips(chipsEl, CHIPS_PADRAO); return; }
    const xs = exxParse(texto);
    if (!xs.length) { addMsg(msgsEl, "Não entendi as séries. 🤔 Escreve assim: <b>3x15 flexão</b>, <b>2x60s prancha</b>, <b>4x10 supino 40kg</b>.", false, chatLog); return; }
    const l = exxGarantir(alvo); (l.extra = l.extra || []).push(...xs);
    exxChat = null; save();
    const w = document.querySelector(`[data-exx-wrap="${alvo}"]`); if (w) w.outerHTML = exxHtml(alvo); // sem render(): o chat continua aberto
    addMsg(msgsEl, `Anotado no treino de hoje ✅<br>${xs.map((x) => `• <b>${esc(x.nome)}</b>: ${x.sets[0].tot ? `${x.sets[0].r} no total` : `${x.sets.length}×${x.sets[0].r}${x.un === "s" ? "s" : ""}`}${x.sets[0].kg ? ` com ${String(x.sets[0].kg).replace(".", ",")} kg` : ""}`).join("<br>")}<br>Conta para os recordes, chefes e incursões. 💪`, false, chatLog);
    setChips(chipsEl, ["Exercício extra", ...CHIPS_PADRAO.slice(0, 3)]);
  }
  function exxAbrirChat(alvo) {
    exxChat = alvo; openChat();
    addMsg(msgsEl, `Bora anotar o que você fez fora do card! 💪 Me diz o exercício e as séries, do jeito que lembrar:<br>• <b>3x15 flexão</b><br>• <b>2x60s prancha</b><br>• <b>4x10 supino 40kg</b><br>Pode mandar vários numa mensagem, separados por vírgula.`, false, chatLog);
    setChips(chipsEl, ["Cancelar"]);
    if (matchMedia("(hover: hover)").matches) $("#chat-input")?.focus();
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-exx-chat]"); if (b) exxAbrirChat(b.dataset.exxChat); if (e.target.closest("[data-livre-chat]")) livreAbrirChat(); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-exx-del]"); if (!b) return;
    const [alvo, i] = b.dataset.exxDel.split("|"), l = exxLog(alvo); if (!l?.extra) return;
    l.extra.splice(Number(i), 1); if (!l.extra.length) delete l.extra; save(); render();
  });
  function telaIaDia(pk, d, w, prontoId) {
    const t = prontoId ? circuitoParaSessao(circuitoDe(prontoId)) : iaSessao(pk, d, w), l = iaLogHoje(pk);
    const ehHoje = prontoId ? l?.pronto === prontoId : l ? l.d === d && (l.w ?? 0) === w && !l.pronto : !!iaHoje(pk) && iaHoje(pk).d === d && iaHoje(pk).w === w && !iaHoje(pk).pronto;
    const done = ehHoje && !!l?.done, grupos = gruposDe(pk, t);
    const dicaReg = IA[pk].carga ? "Anote <b>carga × repetições</b> de cada série" : "Anote as <b>repetições</b> (ou use o <b>cronômetro</b> nos exercícios de tempo) de cada volta";
    return `<section class="screen has-toolbar"><div class="list" style="gap:20px">
      <div class="page-head">
        <a class="icon-btn" href="#/${prontoId ? `${pk}/prontos` : pk}" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a>
        <h1>${ehHoje ? "Treino de Hoje" : prontoId ? "Treino pronto" : t.semana != null ? `Dia ${w * 7 + d + 1}` : DIAS[d]}</h1><span class="spacer"></span></div>
      ${iaCard(pk, t, { link: false, ...(prontoId ? { ontem: `pronto:${prontoId}` } : {}), hoje: ehHoje ? "" : prontoId ? `<button type="button" class="btn btn-outline" data-hiper-pronto-hoje="${esc(prontoId)}" style="flex:1">Fazer este circuito hoje</button>` : `<button type="button" class="btn btn-outline" data-ia-hoje="${d}" data-w="${w}" data-pk="${pk}" style="flex:1">Fazer este treino hoje</button>` })}
      ${grupos.length ? `<p class="ia-grupos">💪 <b>Grupos musculares:</b> ${grupos.map(esc).join(" · ")}</p>` : ""}
      ${t.rodadas ? `<div class="note-box"><p><b>Circuito de ${t.rodadas} voltas:</b> faça os exercícios em sequência${t.exercicios.some((e) => e.descanso) ? " com a pausa indicada entre eles" : ""} e descanse <b>${fmtDesc(t.descansoRodada || 60)}</b> ao fim de cada volta. Marque cada exercício a cada volta.</p></div>` : ""}
      ${t.ciclos?.length ? `<div class="note-box"><p><b>${t.ciclos.length > 1 ? `${t.ciclos.length} ciclos` : "Um ciclo"}:</b> faça os exercícios do ciclo em sequência e descanse ao fim de cada volta; repita o ciclo todas as voltas antes de passar para o próximo. Marque cada exercício a cada volta.</p></div>` : ""}
      ${ehHoje ? `<div class="note-box"><p>${dicaReg}. O contador mostra em qual ${emVoltas(t) ? "volta" : "série"} você está e o descanso começa sozinho. Na próxima vez, o app compara com hoje.</p></div>` : ""}
      ${t.ciclos?.length ? t.ciclos.map((c, i) => `<div class="sec-head"><h2>Ciclo ${i + 1}</h2><span class="pill gray">${c.voltas}x · ${c.descanso ? `${fmtDesc(c.descanso)} no fim da volta` : "sem descanso"}</span></div>
        <div class="ex-list">${t.exercicios.filter((ex) => (ex.ciclo || 0) === i).map((ex) => iaExCard(pk, ex, ehHoje, t)).join("")}</div>`).join("")
        : `<div class="ex-list">${t.exercicios.map((ex) => iaExCard(pk, ex, ehHoje, t)).join("")}</div>`}
      ${ehHoje ? exxHtml(pk) : ""}
      ${ehHoje ? `<button class="btn btn-outline${done ? " done" : ""}" data-ia-concluir="${pk}">${done ? "Treino concluído ✓" : "Marcar como concluído"}</button>` : ""}
      </div></section>`;
  }
  function iaRefazerCard(pk, id) {
    const el = document.querySelector(`.ex.hx[data-pk="${pk}"][data-hx-ex="${CSS.escape(id)}"]`), l = iaLogHoje(pk), h = iaHoje(pk);
    const t = l ? iaSessao(pk, l.d, l.w ?? 0) : h ? iaSessao(pk, h.d, h.w) : null, ex = t?.exercicios.find((e) => e.id === id);
    if (el && ex) { el.outerHTML = iaExCard(pk, ex, true, t); eqUmPorItem(); }
  }
  function iaGarantirLog(pk) {
    if (S[pk].logs[hojeKey]) delete S[pk].logs[hojeKey].movidoPara;
    if (!S[pk].logs[hojeKey]) {
      const h = iaHoje(pk) || { d: hojeDia, w: Math.max(0, iaSemana(pk)) };
      S[pk].logs[hojeKey] = { d: h.d, w: h.w ?? 0, ...(h.pronto ? { pronto: h.pronto } : {}), sets: {}, done: false };
    }
    return S[pk].logs[hojeKey];
  }
  // Quanto a próxima série de hoje vale (a mesma conta do xpSessao)
  function iaXpProx(pk) {
    const l = iaLogHoje(pk), n = l ? nSets(l.sets) : 0;
    return l?.done ? (n < XP.volumeMax ? 1 : 0) : (n + 1) * XP.parcialSerie <= XP.parcialMax ? XP.parcialSerie : 0;
  }
  function iaSalvarSerie(pk, id, set) {
    const exInfo = exDe(pk, id), exSess = (() => { const l0 = iaLogHoje(pk), t0 = l0 ? iaSessao(pk, l0.d, l0.w ?? 0) : null; return t0?.exercicios.find((e) => e.id === id) || { id, reps: "" }; })();
    const un0 = unDe(pk, exSess), valor = (x) => (un0 === "reps" && x.kg ? x.kg : x.r);
    const antes = iaHist(pk, id).filter((h) => h.k < hojeKey).flatMap((h) => h.sets);
    const recAntes = antes.length ? Math.max(...antes.map(valor)) : 0;
    const l = iaGarantirLog(pk), t = iaSessao(pk, l.d, l.w ?? 0), ex = t?.exercicios.find((e) => e.id === id);
    (l.sets[id] = l.sets[id] || []).push(set);
    save();
    conferirXp(false, `${exInfo?.nome || id} · ${fmtSet(set, un0)}`);
    if (un0 !== "min" && recAntes > 0 && valor(set) > recAntes) {
      const fmtV = (v) => (un0 === "s" ? `${v}s` : set.kg ? `${fmtKg(v)} kg` : `${v} reps`);
      autoPost(`rec:${pk}:${id}:${hojeKey}`, `🏆 Novo recorde no ${exInfo?.nome || id}: ${fmtV(valor(set))} (antes ${fmtV(recAntes)})`);
    }
    const tudo = t ? t.exercicios.every((e) => (l.sets[e.id] || []).length >= e.series) : false;
    // Descanso: entre séries (academia) ou até o próximo exercício / fim da volta (circuito)
    const ci = cicloDo(t, ex), doCiclo = ci ? t.exercicios.filter((e) => (e.ciclo || 0) === (ex.ciclo || 0)) : null;
    const ultimoDaVolta = (t?.rodadas && t.exercicios[t.exercicios.length - 1].id === id) || (ci && doCiclo[doCiclo.length - 1].id === id);
    const cicloAcabou = ci && doCiclo.every((e) => (l.sets[e.id] || []).length >= e.series);
    const desc = tudo ? 0 : ci ? (ultimoDaVolta ? ci.descanso : cicloAcabou ? 0 : ex?.descanso || 0)
      : ultimoDaVolta ? t.descansoRodada || 60 : (l.sets[id].length < (ex?.series || 0) || t?.rodadas) ? ex?.descanso || 0 : 0;
    if (desc > 0) iaTimerIniciar(pk, id, "desc", desc); else { if (iaTm?.pk === pk && iaTm.id === id) iaTimerParar(); iaRefazerCard(pk, id); }
    if (tudo && !l.done) toast("Todas as séries anotadas! Toque em Marcar como concluído. 💪", 3500);
  }

  /* ---------- Tela inicial e Coach ---------- */
  function iaHome(pk, principalAqui) {
    const I = IA[pk], St = S[pk], titulo = principalAqui ? "Treino de Hoje" : I.rotulo;
    if (!St.plano && I.fixo) return `<div class="sec-head"><h2>${esc(titulo)}</h2><a href="#/${pk}">${esc(I.nome)}</a></div><a class="emerg" href="#/${pk}"><span>${icon("flame.svg", 20)}</span><div><strong>Comece o ${esc(I.nome)}</strong><small>As 21 fichas do treinador, 3 por semana</small></div></a>`;
    if (!St.plano) {
      const h0 = iaHoje(pk), t0 = h0?.pronto ? iaTreinoDe(pk, h0) : null;
      const head0 = `<div class="sec-head"><h2>${esc(titulo)}</h2><a href="#/${pk}">${esc(I.nome)}</a></div>`;
      if (t0) return head0 + iaCard(pk, t0, { href: `#/${pk}/pronto/${h0.pronto}` });
      return `${head0}<a class="emerg" href="#/${pk}" data-ia-chat="${pk}"><span>${icon("sparkles-blue.svg", 20)}</span><div><strong>${pk === "hiper" ? "Monte seu treino de academia" : pk === "xt" ? "Monte seu xTreme Workout" : `Monte sua ${esc(I.nome)}`}</strong><small>${St.etapa ? "Continue a conversa com o Coach AI" : pk === "hiper" && HIPER_CIRCUITOS().length ? "Ou escolha um treino pronto na aba Hipertrofia" : "O Coach AI faz umas perguntas e monta seu plano"}</small></div></a>`;
    }
    const head = `<div class="sec-head"><h2>${esc(titulo)}</h2><a href="#/${pk}">${esc(St.plano.nome)}</a></div>`;
    if (iaAcabou(pk)) return head + `<a class="emerg" href="#/${pk}"><span>${icon("flame.svg", 20)}</span><div><strong>${I.fixo ? "21 fichas concluídas! 🏆" : `${I.dias || 21} dias concluídos! 🏆`}</strong><small>${I.fixo ? "Toque para recomeçar num nível acima" : "Toque para o Coach montar o próximo ciclo"}</small></div></a>`;
    const h = iaHoje(pk);
    if (h) {
      const t = iaTreinoDe(pk, h);
      return t ? head + iaCard(pk, t, { href: h.pronto ? `#/${pk}/pronto/${h.pronto}` : undefined }) : head;
    }
    if (iaSemana(pk) < 0) return head + `<a class="emerg" href="#/${pk}"><span>${icon("calendar-14.svg", 20)}</span><div><strong>Começa na segunda, ${ddmm(St.inicio)}</strong><small>Toque para ver a semana 1</small></div></a>`;
    const sem = iaSessoesSemana(pk, iaSemana(pk)), prox = sem.find((x) => x.dia > hojeDia) || iaSessoesSemana(pk, iaSemana(pk) + 1)[0] || sem[0];
    return head + `<a class="emerg" href="#/${pk}"><span>${icon("calendar-14.svg", 20)}</span><div><strong>Hoje é dia de descanso</strong><small>${prox ? `Próximo treino: ${DIAS[prox.dia]} · ${esc(prox.titulo)}` : "Veja o plano da semana"}</small></div></a>`;
  }
  function telaCoachSemPlano() {
    return `<section class="screen has-toolbar"><div class="list" style="gap:16px">
      <div class="page-head"><a class="icon-btn" href="#/" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a><h1>Plano do coach</h1><span class="spacer"></span></div>
      <div class="note-box"><p><b>Você não tem um plano do coach agora.</b></p><p>Quando o coach da sua equipe montar ou reativar o seu plano, ele aparece aqui e na tela inicial. Os treinos que você já registrou continuam no histórico.</p></div>
    </div></section>`;
  }
  // Tela inicial: treino de hoje do plano do coach e o aviso quando ele manda um plano novo ou atualizado
  function coachPlanoHome() {
    if (!IA.coach || !S.coach?.plano) return "";
    const St = S.coach, h = iaHoje("coach"), t = iaTreinoDe("coach", h);
    const aviso = St.novo ? `<a class="emerg" href="#/coach"><span>🧑‍🏫</span><div><strong>Seu coach ${St.primeiro ? "montou" : "atualizou"} o seu treino</strong><small>${esc(St.plano.nome)} · toque para ver</small></div></a>` : "";
    if (t) return `<div class="section">${aviso}<div class="sec-head"><h2>Treino do seu coach</h2><a href="#/coach">${esc(St.plano.nome)}</a></div>${iaCard("coach", t)}</div>`;
    if (aviso) return `<div class="section">${aviso}</div>`;
    const sem = iaSessoesSemana("coach", 0), prox = sem.find((x) => x.dia > hojeDia) || sem[0];
    return `<div class="section"><a class="emerg" href="#/coach"><span>🧑‍🏫</span><div><strong>Plano do coach: descanso hoje</strong><small>${prox ? `Próximo treino: ${DIAS[prox.dia]} · ${esc(prox.titulo)}` : "Veja o plano da semana"}</small></div></a></div>`;
  }
  function iaProgramaTexto(pk) {
    const I = IA[pk], St = S[pk], pl = St.plano;
    if (I.doCoach) {
      if (!pl) return "";
      return [`# Plano do coach da equipe: "${pl.nome}"${pl.divisao ? ` (${pl.divisao})` : ""}, montado pelo coach humano da pessoa (não pelo Coach AI). Não mude o plano: se a pessoa quiser ajustes, oriente a falar com o coach.`, pl.resumo, pl.progressao && `Progressão: ${pl.progressao}`,
        ...pl.dias.map((t) => `## ${DIAS[t.dia]} · ${t.titulo}\n${t.exercicios.map((e) => `- ${exDe(pk, e.id)?.nome || e.id} [${e.id}]: ${e.series}×${e.reps}${e.carga ? ` com ${e.carga} kg` : ""}, descanso ${e.descanso}s${e.obs ? ` — ${e.obs}` : ""}`).join("\n")}`)].filter(Boolean).join("\n");
    }
    if (!pl) return `# Programa extra: ${I.nome}\n${I.convite}. A pessoa ainda não montou o plano: para começar, toque no botão do Coach e escolha ${pk === "hiper" ? "Hipertrofia" : pk === "run" ? "Corrida" : pk === "xt" ? "Treino do Mestre Ronin" : "Calistenia → Desafio 21 dias da Mei"}.`;
    return [`# Programa extra: ${I.nome} — plano "${pl.nome}" (${pl.divisao}), ${I.fixo ? "as fichas do treinador" : "montado pelo Coach AI"}${I.semanas ? `; começou em ${St.inicio}, ${I.semanas} semanas` : ""}`, pl.resumo, `Progressão: ${pl.progressao}`, pl.cardio && `Cardio: ${pl.cardio}`, pl.alimentacao && `Alimentação: ${pl.alimentacao}`,
      ...pl.dias.map((t) => `## ${t.semana != null ? `Semana ${t.semana + 1} · ` : ""}${DIAS[t.dia]} · ${t.titulo}${t.rodadas ? ` (circuito, ${t.rodadas} voltas, ${t.descansoRodada}s entre voltas)` : ""}${t.ciclos?.length ? ` (${t.ciclos.map((c, i) => `ciclo ${i + 1}: ${c.voltas} voltas, ${c.descanso}s no fim da volta`).join("; ")})` : ""}\n${t.exercicios.map((e) => `- ${t.ciclos?.length ? `[ciclo ${(e.ciclo || 0) + 1}] ` : ""}${exDe(pk, e.id)?.nome || e.id} [${e.id}] (${exDe(pk, e.id)?.musculos || ""}${pk === "c21" && exDe(pk, e.id)?.disciplina ? `; disciplina: ${exDe(pk, e.id).disciplina}` : ""}): ${e.series}×${e.reps}, descanso ${e.descanso}s${e.obs ? ` — ${e.obs}` : ""}`).join("\n")}`),
      `Entrevista: ${I.passos.map((p) => `${p.k}: ${iaResp(p, St.perfil[p.k])}`).join("; ")}`,
      `Para mudar o plano, oriente a pessoa a tocar em "Revisar meu treino com o Coach" na aba ${I.nome} e escrever o pedido.`].filter(Boolean).join("\n");
  }
  function iaContextoTexto(pk) {
    if (!S[pk].plano) return "";
    const h = iaHoje(pk), t = iaTreinoDe(pk, h);
    return [`${IA[pk].nome}: semana ${iaSemana(pk) + 1}${IA[pk].semanas ? ` de ${IA[pk].semanas}` : ""}. Hoje: ${t ? `${t.titulo}${S[pk].logs[hojeKey]?.done ? " (feito)" : S[pk].logs[hojeKey] ? " (em andamento)" : ""}` : "descanso"}.`,
      `Registros (${IA[pk].carga ? "carga × reps" : "reps ou segundos"}):\n${iaHistoricoTexto(pk, 28)}`, `Check-ins de peso:\n${iaCheckinsTexto(pk)}`].join("\n");
  }
  const iaDados = (pk) => { const St = S[pk]; return St.plano || St.etapa || Object.keys(St.pre || {}).length ? { perfil: St.perfil, pre: St.pre || {}, etapa: St.etapa || 0, plano: St.plano, inicio: St.inicio, checkins: St.checkins || [], msgs: (St.msgs || []).slice(-6), atualizado: St.atualizado || 0 } : null; };

  IAK.forEach((pk) => {
    telas[pk] = (p1, p2) => {
      setToolbar("plano");
      if (pk === "c21" && p1 === "disc") return telaC21Disciplina(p2);
      if (pk === "hiper" && p1 === "prontos") return telaHiperProntos(pk);
      if (pk === "hiper" && p1 === "pronto" && circuitoDe(p2)) return telaIaDia(pk, hojeDia, 0, p2);
      if (!S[pk].plano) return IA[pk].doCoach ? telaCoachSemPlano() : IA[pk].fixo ? telaMestreComecar() : telaIaComecar(pk);
      if (IA[pk].doCoach && S[pk].novo) { S[pk].novo = false; save(); }
      const d = Number(p1), w = Number(p2 ?? 0);
      if (p1 !== undefined && !Number.isNaN(d) && iaSessao(pk, d, w)) return telaIaDia(pk, d, w);
      return telaIaPlano(pk);
    };
  });


  /* ==========================================================
     CrossFit: o WOD do dia (foto do quadro lida pela IA, digitado ou montado pelo Coach), cronômetro do formato
     (For Time, AMRAP, EMOM, Tabata), resultado (tempo, voltas, cargas, RX/Scaled) e histórico com recordes por WOD.
     S.cf.logs[data] = { wod: { titulo, partes: [{ nome, tipo, minutos?, rodadas?, esquema?, movimentos: [{ nome, reps?, carga? }], descricao? }], pontuado, obs? },
                         res: { tempo?, cap?, voltas?, reps?, texto?, cargas?: { [i]: kg }, rx?, notas? }, done }
     ========================================================== */
  const CF_TIPOS = { for_time: "For Time", amrap: "AMRAP", emom: "EMOM", tabata: "Tabata", intervalos: "Intervalos", forca: "Força", livre: "Livre" };
  const CF_TEMPO = ["for_time", "amrap", "emom", "tabata", "intervalos"];
  let cfLendo = false, cfEdit = null, cfTm = null, cfTmId = null, cfWake = null;
  const cfLog = (k = hojeKey) => S.cf.logs[k] || null;
  const cfParteTxt = (p) => `${CF_TIPOS[p.tipo] || p.tipo}${p.minutos ? ` ${p.minutos}'` : ""}${p.rodadas && p.tipo !== "amrap" ? ` · ${p.rodadas} ${p.tipo === "forca" ? "séries" : "voltas"}` : ""}${p.esquema ? ` · ${p.esquema}` : ""}`;
  const cfMovTxt = (m) => [m.reps, m.nome].filter(Boolean).join(" ") + (m.carga ? ` (${m.carga})` : "");
  function cfMinutos(l) {
    if (!l?.wod) return 0;
    const ps = l.wod.partes, tempo = l.res?.tempo;
    const m = soma(ps.map((p, i) => (i === l.wod.pontuado && tempo ? tempo / 60 : p.minutos || (p.tipo === "forca" ? 12 : 8))));
    return Math.max(10, Math.min(180, Math.round(m)));
  }
  // O resultado do bloco pontuado, em texto ("5:32", "8 voltas + 12", "Cap: 4 voltas + 3")
  function cfResTxt(l) {
    const r = l?.res || {}, p = l?.wod?.partes[l.wod.pontuado];
    if (!p) return "";
    let s = "";
    if (p.tipo === "for_time" && r.tempo && !r.cap) s = mmss(r.tempo);
    else if ((p.tipo === "amrap" || (p.tipo === "for_time" && r.cap)) && (r.voltas || r.reps)) s = `${r.cap ? "Cap: " : ""}${r.voltas || 0} ${r.voltas === 1 ? "volta" : "voltas"}${r.reps ? ` + ${r.reps}` : ""}`;
    else if (r.texto) s = r.texto;
    const cargas = Object.entries(r.cargas || {}).filter(([, v]) => v > 0).map(([i, v]) => `${l.wod.partes[i]?.nome || "Força"} ${v} kg`);
    return [s && `${s}${r.rx === false ? " (Scaled)" : r.rx ? " (RX)" : ""}`, ...cargas].filter(Boolean).join(" · ");
  }
  // Para comparar o mesmo WOD (benchmark): menor tempo ou mais voltas é melhor
  const cfNome = (t) => norm(String(t || "")).replace(/[^a-z0-9]+/g, " ").trim();
  function cfValor(l) {
    const r = l.res || {}, p = l.wod.partes[l.wod.pontuado];
    if (p?.tipo === "for_time" && r.tempo && !r.cap) return { v: -r.tempo, txt: mmss(r.tempo) };
    if (r.voltas || r.reps) return { v: (r.voltas || 0) * 1000 + (r.reps || 0) - (p?.tipo === "for_time" ? 1e7 : 0), txt: `${r.voltas || 0}+${r.reps || 0}` };
    return null;
  }
  function cfAnteriores(titulo, ate = hojeKey) {
    const n = cfNome(titulo);
    return Object.entries(S.cf.logs).filter(([k, l]) => k < ate && l.done && l.wod && cfNome(l.wod.titulo) === n).map(([k, l]) => ({ k, l, val: cfValor(l) })).sort((a, b) => a.k.localeCompare(b.k));
  }
  // RX de verdade: flag global + nenhum movimento escalado no bloco pontuado
  function cfResRx(l) {
    const r = l?.res || {};
    if (r.rx === false) return false;
    const movs = l?.wod?.partes?.[l.wod.pontuado]?.movimentos;
    if (!movs?.length) return true;
    const esc = r.escala || {};
    return movs.every((_, i) => !esc[i]);
  }
  function cfAnalise(l, k) {
    const v = cfValor(l), titulo = l.wod?.titulo || "WOD";
    const ant = cfAnteriores(titulo, k).filter((x) => x.val);
    const todos = [...ant, ...(v ? [{ k, l, val: v }] : [])];
    const msgs = [];
    if (!v) return { msgs, rank: 0, total: ant.length };
    const ordenado = [...todos].sort((a, b) => b.val.v - a.val.v);
    const rank = ordenado.findIndex((x) => x.k === k) + 1;
    const melhorAntes = ant.length ? [...ant].sort((a, b) => b.val.v - a.val.v)[0] : null;
    if (!ant.length) msgs.push("Primeira conclusão deste WOD com resultado comparável.");
    if (cfResRx(l) && !ant.some((x) => cfResRx(x.l))) msgs.push("Primeira vez em RX.");
    if (melhorAntes && v.v > melhorAntes.val.v) {
      const p = l.wod.partes[l.wod.pontuado];
      if (p?.tipo === "for_time" && !l.res.cap && melhorAntes.l.res?.tempo && l.res.tempo) {
        const delta = melhorAntes.l.res.tempo - l.res.tempo;
        msgs.push(delta > 0 ? `Bateu seu melhor em ${titulo} por ${delta >= 60 ? `${Math.floor(delta / 60)}:${String(delta % 60).padStart(2, "0")}` : `${delta}s`}.` : `Novo recorde em ${titulo}! 🏆 ${v.txt}`);
      } else msgs.push(`Novo recorde em ${titulo}! 🏆 ${v.txt}`);
    }
    if (todos.length > 1 && rank > 0) {
      const ord = rank === 1 ? "1ª" : rank === 2 ? "2ª" : rank === 3 ? "3ª" : `${rank}ª`;
      msgs.push(`${ord} melhor vez neste WOD.`);
    }
    return { msgs, rank, total: todos.length };
  }
  function cfAnaliseHtml(l, k) {
    if (!l?.done) return "";
    const { msgs } = cfAnalise(l, k);
    if (!msgs.length) return "";
    return `<div class="cf-analise note-box" aria-live="polite"><p><strong>📊 Análise do resultado</strong></p><ul class="cf-analise-lista">${msgs.map((m) => `<li>${esc(m)}</li>`).join("")}</ul><a class="lnk" href="#/cf/historico">Ver histórico deste WOD</a></div>`;
  }
  const cfEntrada = (wod, res) => ({ wod, res: res || {} });
  function cfCfLinhaParaEntrada(r) {
    if (!r?.detalhes?.wod) return null;
    return { id: r.usuario_id, l: cfEntrada(r.detalhes.wod, r.detalhes.res) };
  }
  function cfWodEntradasGrupo(data, tituloNorm) {
    if (!uid || !(G.membros || []).length) return [];
    const n = tituloNorm || null;
    const rows = linhasGrupo().filter((r) => r.programa === "cf" && r.concluido && r.data === data && r.detalhes?.wod?.titulo);
    const lista = (n ? rows.filter((r) => cfNome(r.detalhes.wod.titulo) === n) : rows).map(cfCfLinhaParaEntrada).filter(Boolean);
    return lista.map((e) => ({ ...e, val: cfValor(e.l) }));
  }
  function cfWodGrupoDestaque(data = hojeKey) {
    const rows = linhasGrupo().filter((r) => r.programa === "cf" && r.concluido && r.data === data && r.detalhes?.wod?.titulo);
    const porTitulo = {};
    for (const r of rows) {
      const n = cfNome(r.detalhes.wod.titulo);
      (porTitulo[n] ||= { titulo: r.detalhes.wod.titulo, ids: new Set() }).ids.add(r.usuario_id);
    }
    let melhor = null;
    for (const o of Object.values(porTitulo)) {
      if (o.ids.size >= 2 && (!melhor || o.ids.size > melhor.n)) melhor = { titulo: o.titulo, n: o.ids.size };
    }
    return melhor;
  }
  function cfWodGuildaRankHtml(entradas, tabRx) {
    const rx = tabRx !== false, pool = entradas.filter((e) => (rx ? cfResRx(e.l) : !cfResRx(e.l)));
    const ok = pool.filter((e) => e.val).sort((a, b) => b.val.v - a.val.v);
    const sem = pool.filter((e) => !e.val);
    const med = ["🥇", "🥈", "🥉"];
    const linha = (e, i, comparavel) => `<li class="${e.id === uid ? "eu" : ""}"${e.id !== uid ? ` data-membro="${e.id}" role="link" tabindex="0"` : ""}>
      <span class="pos">${comparavel && i < 3 ? med[i] : comparavel ? i + 1 : "—"}</span>${avatar(G.perfis[e.id], 36)}
      <span class="nome">${esc((G.perfis[e.id]?.nome || "Atleta").split(" ")[0])}${e.id === uid ? " <small>(você)</small>" : ""}</span>
      <strong>${esc(comparavel ? cfResTxt(e.l) || e.val.txt : "sem resultado comparável")}</strong></li>`;
    return `<ol class="rank cf-wod-rank">${ok.map((e, i) => linha(e, i, true)).join("")}${sem.map((e) => linha(e, -1, false)).join("")}</ol>`;
  }
  function cfGuildaWodSecao(data, titulo) {
    if (!titulo?.trim() || !uid) return "";
    if (!G.grupos?.length) return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2></div><p class="note small">Entre numa guilda para ver o ranking do WOD com os amigos.</p></div>`;
    if (!grupoSel()) {
      if (!G.grupos) { if (!G.carregando) carregarGrupos(); return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2></div><p class="note small">Carregando ranking da guilda…</p></div>`; }
      return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2></div><p class="note small">Escolha uma guilda na aba Evolução para ver o ranking do WOD.</p></div>`;
    }
    if (G.membros.length < 2) return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2></div><p class="note small">Convide mais gente para a guilda — o ranking do WOD precisa de pelo menos 2 atletas.</p></div>`;
    const entradas = cfWodEntradasGrupo(data, cfNome(titulo));
    if (entradas.length < 2) return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2><span>${esc(grupoSel().nome)}</span></div><p class="note small">Ninguém mais da guilda anotou <b>${esc(titulo)}</b> hoje ainda. Quando alguém fechar o treino, o ranking aparece aqui.</p></div>`;
    const temRx = entradas.some((e) => cfResRx(e.l)), temSc = entradas.some((e) => !cfResRx(e.l));
    let tabRx = S.cf.wodLbRx !== false;
    if (!temRx && temSc) tabRx = false;
    else if (temRx && !temSc) tabRx = true;
    const chips = temRx && temSc ? `<div class="chips cf-wod-chips"><button type="button" class="chip${tabRx ? " primary" : ""}" data-cf-wod-lb="rx">RX</button><button type="button" class="chip${!tabRx ? " primary" : ""}" data-cf-wod-lb="scaled">Scaled</button></div>` : "";
    const ativos = entradas.filter((e) => (tabRx ? cfResRx(e.l) : !cfResRx(e.l))).length;
    return `<div class="cf-guild-lb"><div class="sec-head"><h2>🏆 Guilda hoje</h2><span>${esc(grupoSel().nome)} · ${ativos} ${ativos === 1 ? "atleta" : "atletas"}</span></div>${chips}${cfWodGuildaRankHtml(entradas, tabRx)}
      <p class="note small">Só entram resultados concluídos e sincronizados. Tempo menor ou mais voltas/reps vence${temRx && temSc ? " (lista " + (tabRx ? "RX" : "Scaled") + ")" : ""}.</p></div>`;
  }
  function cfGuildaWodCard() {
    if (!uid || !G.membros || G.membros.length < 2 || !grupoSel()) return "";
    const d = cfWodGrupoDestaque(hojeKey);
    if (!d) return "";
    return `<a class="emerg tav-wod-lb" href="#/cf"><span>🏆</span><div><strong>WOD de hoje · ${esc(d.titulo)}</strong><small>${d.n} atletas da guilda — ver ranking na aba CrossFit</small></div></a>`;
  }

  /* ---------- API: ler a foto ou pedir um WOD ao Coach ---------- */
  async function cfApi(corpo) {
    const token = await tokenSB();
    try {
      const r = await fetch("/api/wod", { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(corpo) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.wod) return d;
      toast(d.erro === "ilegivel" ? "Não consegui ler um treino nessa foto. Tente mais perto e com o quadro inteiro, ou escreva o WOD." : d.erro === "limite" ? "Você chegou ao limite do Coach por hoje. Escreva o WOD à mão. 💪" : d.erro === "imagem" ? "Foto grande demais. Tente de novo." : "Não consegui falar com o Coach agora. Tente de novo.", 5000);
    } catch { toast("Sem conexão. Confira a internet ou escreva o WOD à mão."); }
    return null;
  }
  // Foto reduzida para 1600 px (o quadro precisa de resolução para ler letra pequena) em JPEG
  function cfReduzir(arquivo, max = 1600, q = 0.82) {
    return new Promise((ok, falha) => {
      const img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = () => {
        const f = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * f); c.height = Math.round(img.height * f);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        ok(c.toDataURL("image/jpeg", q).split(",")[1]);
      };
      img.onerror = () => { URL.revokeObjectURL(url); falha(new Error("foto")); };
      img.src = url;
    });
  }
  async function cfLerFoto(arquivo) {
    if (cfLendo) return;
    let b64;
    try { b64 = await cfReduzir(arquivo); if (b64.length > 1_300_000) b64 = await cfReduzir(arquivo, 1280, 0.75); } catch { toast("Não consegui abrir essa imagem."); return; }
    cfLendo = "foto"; render();
    const d = await cfApi({ acao: "foto", imagem: b64 });
    cfLendo = false;
    if (d) { cfSalvarWod(d.wod); toast("WOD lido! ✅ Confira e ajuste em Editar se precisar.", 4000); }
    render();
  }
  async function cfGerar(pedido) {
    if (cfLendo) return;
    cfLendo = "gerar"; render();
    const perfil = { nivel: S.cf.perfil?.nivel || S.nivel || "", equipamento: S.cf.perfil?.equip || "", idade: S.perfil.idade, peso: S.perfil.peso, ultimos: Object.entries(S.cf.logs).sort().slice(-5).map(([k, l]) => `${k} ${l.wod?.titulo}`).join("; ") };
    const d = await cfApi({ acao: "gerar", pedido, perfil });
    cfLendo = false;
    if (d) { cfSalvarWod(d.wod); if (d.mensagem) S.cf.logs[hojeKey].msg = d.mensagem; save(); toast("WOD do Coach pronto! 🔥"); }
    render();
  }
  function cfSalvarWod(wod, k = hojeKey) {
    const l = S.cf.logs[k];
    const mesmo = !!l?.wod && cfNome(l.wod.titulo) === cfNome(wod.titulo); // editar o mesmo WOD mantém o resultado
    S.cf.logs[k] = { ...(l || {}), wod, res: mesmo ? l.res || {} : {}, done: mesmo ? !!l.done : false };
    cfEdit = null; save();
  }

  /* ---------- Cronômetro do WOD ---------- */
  // { k ("avulso" no Timer do menu), i, tipo, ini (início em ms, depois dos 5 s de preparação), total (s), voltas,
  //   trab/desc/n (Tabata e intervalos: segundos de trabalho, de descanso e número de rodadas) }
  const cfSeg = () => (cfTm ? (Date.now() - cfTm.ini) / 1000 : 0);
  async function cfTimerComecar(cfg) {
    cfTm = { voltas: 0, ultimoMin: -1, fase: "", ...cfg, ini: Date.now() + 5000 };
    clearInterval(cfTmId); cfTmId = setInterval(cfTick, 200);
    try { cfWake = await navigator.wakeLock?.request("screen"); } catch {}
    render();
  }
  function cfTimerIniciar(i) {
    const l = cfLog(), p = l?.wod?.partes[i];
    if (!p) return;
    if (p.tipo === "tabata") { const n = Math.round(((p.minutos || 4 * Math.max(1, p.movimentos.length)) * 60) / 30); return cfTimerComecar({ k: hojeKey, i, tipo: "tabata", trab: 20, desc: 10, n }); }
    cfTimerComecar({ k: hojeKey, i, tipo: p.tipo, total: (p.minutos || 0) * 60 });
  }
  function cfTimerParar(salvar) {
    if (!cfTm) return;
    const t = cfTm, s = Math.max(0, Math.round(cfSeg()));
    clearInterval(cfTmId); cfTm = null;
    try { cfWake?.release(); } catch {} cfWake = null;
    if (t.k === "avulso") {
      if (salvar && s > 0) toast(t.tipo === "amrap" ? `AMRAP: ${t.voltas} ${t.voltas === 1 ? "volta" : "voltas"} ✓` : `Tempo: ${mmss(s)}${t.voltas ? ` · ${t.voltas} voltas` : ""} ✓`, 4000);
    } else if (salvar) {
      const l = cfLog(t.k);
      if (l) {
        l.res = { ...(l.res || {}) };
        if (t.tipo === "for_time") { if (t.total && s >= t.total) { l.res.cap = true; l.res.voltas = t.voltas; } else { l.res.tempo = s; l.res.cap = false; } }
        else if (t.tipo === "amrap") { l.res.voltas = t.voltas; }
        save();
      }
    }
    render();
  }
  function cfTick() {
    if (!cfTm) return;
    const s = cfSeg(), el = $("#cf-relogio");
    let grande, sub = "";
    if (s < 0) { grande = `${Math.ceil(-s)}`; sub = "Prepara…"; if (Math.ceil(-s) !== cfTm.prep) { cfTm.prep = Math.ceil(-s); try { navigator.vibrate?.(60); } catch {} } }
    else if (cfTm.tipo === "amrap") {
      const resta = cfTm.total - s;
      if (resta <= 0) { vibrar(); toast("Tempo! ⏱ Anote as repetições da volta incompleta.", 4000); cfTimerParar(true); return; }
      grande = mmss(Math.ceil(resta)); sub = `AMRAP · ${cfTm.voltas} ${cfTm.voltas === 1 ? "volta" : "voltas"}`;
    } else if (cfTm.tipo === "emom") {
      const cada = cfTm.cada || 60, min = Math.floor(s / cada), n = Math.round(cfTm.total / cada) || 10;
      if (min >= n) { vibrar(); toast(`${cada === 60 ? "EMOM" : `E${cada / 60}MOM`} concluído! 💪`); cfTimerParar(false); return; }
      if (min !== cfTm.ultimoMin) { if (cfTm.ultimoMin >= 0) vibrar(); cfTm.ultimoMin = min; }
      grande = mmss(cada - Math.floor(s % cada)); sub = `${cada === 60 ? "Minuto" : "Rodada"} ${min + 1} de ${n}`;
    } else if (cfTm.trab) { // Tabata e intervalos
      const ciclo = cfTm.trab + cfTm.desc, r = Math.floor(s / ciclo), dentro = s % ciclo, trab = dentro < cfTm.trab;
      if (r >= cfTm.n) { vibrar(); toast(cfTm.tipo === "tabata" ? "Tabata concluído! 🔥" : "Intervalos concluídos! 🔥"); cfTimerParar(false); return; }
      const fase = trab ? "t" : "d"; if (fase !== cfTm.fase) { if (cfTm.fase) vibrar(); cfTm.fase = fase; }
      grande = mmss(Math.ceil((trab ? cfTm.trab : ciclo) - dentro)); sub = `${trab ? "Trabalho 🔥" : "Descanso 😮‍💨"} · ${r + 1} de ${cfTm.n}`;
    } else {
      if (cfTm.total && s >= cfTm.total) { vibrar(); toast("Time cap! ⏱ Anote até onde chegou.", 4000); cfTimerParar(true); return; }
      grande = mmss(Math.floor(s)); sub = cfTm.tipo === "for_time" ? `For Time${cfTm.total ? ` · cap ${cfTm.total / 60}'` : ""}${cfTm.voltas ? ` · ${cfTm.voltas} ${cfTm.voltas === 1 ? "volta" : "voltas"}` : ""}` : "Cronômetro";
    }
    if (el) { el.querySelector("b").textContent = grande; el.querySelector("small").textContent = sub; el.classList.toggle("prep", s < 0); el.classList.toggle("descanso", cfTm.fase === "d"); }
  }
  const cfRelogioHtml = (voltas) => `<div class="cf-relogio" id="cf-relogio" role="timer" aria-live="off"><b>—</b><small></small>
    <div class="cf-relogio-acoes">${voltas ? `<button class="btn cf-volta" data-cf-volta>+1 volta</button>` : ""}
    <button class="btn btn-blue" data-cf-parar="1">${cfTm.tipo === "for_time" ? "Terminei" : cfTm.tipo === "amrap" ? "Parar e anotar" : "Parar"}</button>
    <button class="lnk-btn" data-cf-parar="0">Cancelar</button></div></div>`;
  function cfTimerHtml(i, p) {
    if (cfTm && cfTm.i === i && cfTm.k === hojeKey) return cfRelogioHtml(cfTm.tipo === "amrap" || (cfTm.tipo === "for_time" && (p.rodadas > 1 || !!p.minutos)));
    if (!CF_TEMPO.includes(p.tipo) || cfTm) return "";
    if ((p.tipo === "amrap" || p.tipo === "emom") && !p.minutos) return "";
    return `<button class="btn btn-outline cf-iniciar" data-cf-timer="${i}">⏱ Iniciar ${p.tipo === "amrap" ? `AMRAP ${p.minutos}'` : p.tipo === "emom" ? `EMOM ${p.minutos}'` : p.tipo === "tabata" ? "Tabata" : p.minutos ? `(cap ${p.minutos}')` : "cronômetro"}</button>`;
  }

  /* ---------- Músculos do WOD ----------
     Cada movimento (nome livre: foto, digitado ou Coach) vira pesos por grupo muscular: 3 principal, 2 secundário, 1 apoio.
     A soma do WOD é normalizada pelo maior valor e pinta um mapa de frente e costas. O primeiro padrão que bate vence. */
  const CF_MG = { quadriceps: "Quadríceps", gluteos: "Glúteos", posteriores: "Posteriores da coxa", panturrilha: "Panturrilhas", ombros: "Ombros",
    peito: "Peitoral", triceps: "Tríceps", biceps: "Bíceps", dorsais: "Dorsais", trapezio: "Trapézio", lombar: "Lombar", abdomen: "Abdômen", obliquos: "Oblíquos", antebraco: "Antebraços e pegada" };
  const MPESO = (s) => Object.fromEntries(s.split(" ").map((x) => [x.slice(0, -1), +x.slice(-1)]));
  const CF_MOV = [
    [/clean (and|e|n) jerk|\bc j\b|arremesso/, "posteriores3 gluteos3 quadriceps3 ombros3 trapezio2 triceps2 lombar2 abdomen1 panturrilha1 antebraco1"],
    [/devil press/, "gluteos3 posteriores2 ombros3 peito2 triceps2 quadriceps2 abdomen2 trapezio1"],
    [/man ?maker/, "peito2 ombros3 triceps2 dorsais2 quadriceps2 gluteos2 abdomen2"],
    [/(db|dumbbell|halter|kb|kettlebell).*snatch|snatch.*(db|dumbbell|halter|kb)/, "gluteos3 posteriores3 ombros3 trapezio2 quadriceps2 abdomen2 obliquos1 antebraco1"],
    [/snatch|arranco/, "posteriores3 gluteos3 quadriceps3 ombros3 trapezio3 lombar2 abdomen2 triceps1 panturrilha1"],
    [/clean|cargada/, "posteriores3 gluteos3 quadriceps3 trapezio3 lombar2 antebraco2 abdomen1 biceps1 panturrilha1"],
    [/thruster|cluster/, "quadriceps3 gluteos3 ombros3 triceps2 abdomen2 posteriores1"],
    [/wall ?ball/, "quadriceps3 gluteos3 ombros3 triceps2 abdomen1 peito1"],
    [/ball slam|slam ball|\bslam/, "abdomen3 dorsais2 ombros2 gluteos1 triceps1"],
    [/jerk/, "ombros3 triceps3 quadriceps2 gluteos1 abdomen1 trapezio1"],
    [/push press/, "ombros3 triceps3 quadriceps1 gluteos1 abdomen1 trapezio1"],
    [/hspu|handstand push|flexao (de|em) parada|parada.*flexao/, "ombros3 triceps3 trapezio2 abdomen1"],
    [/handstand|wall walk|parada de mao|caminhada de mao/, "ombros3 triceps2 abdomen2 trapezio2 antebraco1"],
    [/strict press|shoulder press|military|overhead press|desenvolvimento|press militar/, "ombros3 triceps3 trapezio1 abdomen1"],
    [/sdhp|sumo deadlift high pull|high pull/, "posteriores3 gluteos3 trapezio3 ombros2 lombar2 quadriceps1 biceps1"],
    [/deadlift|levantamento terra|\bterra\b|\brdl\b|stiff/, "posteriores3 gluteos3 lombar3 trapezio2 antebraco2 quadriceps1 dorsais1"],
    [/overhead squat|\bohs\b|agachamento (overhead|acima)/, "quadriceps3 gluteos3 ombros2 abdomen2 trapezio2 lombar1"],
    [/front squat|agachamento frontal/, "quadriceps3 gluteos2 abdomen2 lombar1 posteriores1"],
    [/pistol/, "quadriceps3 gluteos3 abdomen1 panturrilha1"],
    [/squat|agachamento/, "quadriceps3 gluteos3 posteriores2 lombar1 abdomen1"],
    [/lunge|afundo|passada|avanco/, "quadriceps3 gluteos3 posteriores1 panturrilha1 abdomen1"],
    [/step ?up|box step|subida no (caixote|box)/, "quadriceps3 gluteos3 panturrilha1"],
    [/burpee/, "peito2 triceps2 ombros2 quadriceps2 gluteos2 abdomen2 panturrilha1"],
    [/box jump|jump over|broad jump|salto|pulo|tuck jump/, "quadriceps3 gluteos3 panturrilha3 posteriores1"],
    [/double ?under|single ?under|\bdus?\b|pular corda|corda (dupla|simples)|jump rope|\bsu\b/, "panturrilha3 quadriceps1 ombros1 antebraco1"],
    [/rope climb|legless|(subida|escalada) (na|de) corda/, "dorsais3 biceps3 antebraco3 abdomen2 ombros1"],
    [/muscle ?up|\bb?mu\b|\brmu\b/, "dorsais3 triceps3 biceps2 peito2 ombros2 abdomen2 antebraco2"],
    [/toes ?to ?bar|\bt ?2 ?b\b|\bttb\b|knees ?to ?elbow|\bk ?2 ?e\b|knee raise|elevacao de (pernas|joelhos)/, "abdomen3 dorsais2 antebraco2 obliquos1"],
    [/chest ?to ?bar|\bc ?2 ?b\b|\bctb\b|pull ?up|chin ?up|barra fixa|\bbarra\b/, "dorsais3 biceps3 antebraco2 ombros1 abdomen1 trapezio1"],
    [/dip|mergulho|paralela/, "triceps3 peito3 ombros2"],
    [/ring row|remada/, "dorsais3 trapezio2 biceps2 ombros1"],
    [/bench|supino/, "peito3 triceps3 ombros2"],
    [/push ?up|flexao|flexoes/, "peito3 triceps2 ombros2 abdomen1"],
    [/swing/, "gluteos3 posteriores3 lombar2 ombros1 abdomen1 antebraco1"],
    [/ghd sit/, "abdomen3 quadriceps1"],
    [/ghd|hip extension|back extension|extensao (lombar|de quadril)|superman|good ?morning/, "lombar3 gluteos2 posteriores2"],
    [/russian twist|side plank|prancha lateral|windmill|obliqu/, "obliquos3 abdomen2"],
    [/sit ?up|abdominal|crunch|v ?up|hollow|l ?sit|plank|prancha|abmat/, "abdomen3 obliquos1"],
    [/farmer|carry|carregamento|suitcase/, "antebraco3 trapezio3 abdomen2 obliquos2 gluteos1"],
    [/sled|treno|prowler/, "quadriceps3 gluteos3 panturrilha2"],
    [/turkish|get ?up|levantamento turco/, "ombros3 abdomen2 obliquos2 gluteos2 quadriceps1"],
    [/mountain climber|escalador/, "abdomen2 ombros2 quadriceps1"],
    [/bear crawl|urso/, "ombros2 abdomen2 quadriceps1"],
    [/jumping jack|polichinelo/, "panturrilha2 ombros1 quadriceps1"],
    [/\bski\b|skierg/, "dorsais3 triceps2 abdomen2 ombros1"],
    [/\brow\b|rower|\bremo\b|concept/, "quadriceps2 gluteos2 posteriores2 dorsais2 biceps1 lombar1"],
    [/bike|assault|echo|bicicleta|ciclismo/, "quadriceps3 gluteos2 panturrilha1 posteriores1 ombros1"],
    [/\brun\b|running|corrida|correr|shuttle|sprint|trote|^\d+ ?(m|km)$/, "panturrilha3 quadriceps2 posteriores2 gluteos2"],
  ].map(([re, s]) => [re, MPESO(s)]);
  const cfMovMusc = (nome) => CF_MOV.find(([re]) => re.test(cfNome(nome)))?.[1] || null;
  function cfMusculos(wod) {
    const tot = {}, movs = [], fora = [];
    for (const p of wod?.partes || []) for (const m of p.movimentos || []) {
      const w = cfMovMusc(m.nome);
      if (!w) { if (!fora.includes(m.nome)) fora.push(m.nome); continue; }
      for (const [g, v] of Object.entries(w)) tot[g] = (tot[g] || 0) + v;
      if (!movs.some((x) => cfNome(x.nome) === cfNome(m.nome))) movs.push({ nome: m.nome, w });
    }
    const max = Math.max(0, ...Object.values(tot));
    const nivel = Object.fromEntries(Object.entries(tot).map(([g, v]) => [g, v / max >= 0.67 ? 3 : v / max >= 0.34 ? 2 : 1]));
    return { nivel, tot, movs, fora };
  }
  // Mesmo desenho dos mapas do Insanity: a base cinza e uma camada azul por grupo (assets/musculos/cf/<grupo>.webp),
  // empilhadas com a opacidade do nível (foco, bastante, apoio).
  const CF_OPAC = { 3: 1, 2: 0.62, 1: 0.3 };
  const cfMapaHtml = (nivel, nome) => `<div class="cf-mapa" role="img" aria-label="Mapa muscular de ${esc(nome)}">
    <img src="${A("musculos/cf/base.webp")}" alt="" loading="lazy" width="900" height="672">
    ${Object.entries(nivel).map(([g, n]) => `<img src="${A(`musculos/cf/${g}.webp`)}" alt="" loading="lazy" width="900" height="672" style="opacity:${CF_OPAC[n]}">`).join("")}</div>`;
  function cfMuscHtml(wod, compacto = false) {
    const { nivel, movs, fora } = cfMusculos(wod);
    const gs = Object.keys(nivel).sort((a, b) => nivel[b] - nivel[a] || Object.keys(CF_MG).indexOf(a) - Object.keys(CF_MG).indexOf(b));
    if (!gs.length) return "";
    const rot = { 3: "Foco", 2: "Bastante", 1: "Apoio" };
    const linha = (n) => { const x = gs.filter((g) => nivel[g] === n); return x.length ? `<li><span class="cf-musc-n m${n}">${rot[n]}</span>${x.map((g) => CF_MG[g]).join(", ")}</li>` : ""; };
    return `<section class="cf-musc${compacto ? " compacto" : ""}" aria-label="Músculos trabalhados no WOD">
      ${compacto ? "" : `<div class="cf-musc-head"><strong>💪 Músculos do WOD</strong><span>${movs.length} ${movs.length === 1 ? "movimento" : "movimentos"}</span></div>`}
      ${cfMapaHtml(nivel, wod.titulo || "WOD")}
      <div class="cf-musc-leg"><span>Frente</span><span>Costas</span></div>
      <ul class="cf-musc-lista">${linha(3)}${linha(2)}${linha(1)}</ul>
      ${compacto ? "" : `<details class="cf-musc-movs"><summary>Por movimento</summary><ul>${movs.map((m) => `<li><strong>${esc(m.nome)}</strong><span>${Object.entries(m.w).sort((a, b) => b[1] - a[1]).filter(([, v]) => v >= 2).map(([g]) => CF_MG[g]).join(", ")}</span></li>`).join("")}</ul></details>`}
      ${fora.length ? `<p class="cf-musc-fora">Fora do mapa: ${fora.map(esc).join(", ")}</p>` : ""}
    </section>`;
  }

  /* ---------- Telas ---------- */
  function cfWodHtml(l, editavel) {
    const w = l.wod;
    return `<div class="cf-wod">
      <div class="cf-wod-head"><h2>${esc(w.titulo)}</h2>${editavel ? `<button class="lnk-btn" data-cf-editar>Editar</button>` : ""}</div>
      ${w.partes.map((p, i) => `<div class="cf-parte${i === w.pontuado ? " pont" : ""}">
        <div class="cf-parte-head"><strong>${esc(p.nome)}</strong><span class="cf-tag">${esc(cfParteTxt(p))}</span>${i === w.pontuado ? `<span class="cf-tag pont">Resultado</span>` : ""}</div>
        ${p.descricao ? `<p class="cf-desc">${esc(p.descricao)}</p>` : ""}
        ${p.movimentos.length ? `<ul class="cf-movs">${p.movimentos.map((m) => `<li>${m.reps ? `<b>${esc(m.reps)}</b> ` : ""}<a class="lnk" href="#/cf/mov/${esc(cfNome(m.nome))}">${esc(m.nome)}</a>${m.carga ? ` <span>${esc(m.carga)}</span>` : ""}</li>`).join("")}</ul>` : ""}
        ${editavel && !l.done ? cfTimerHtml(i, p) : ""}
      </div>`).join("")}
      ${cfMuscHtml(w)}
      ${mercadoCta(equipDoEx(w.partes.flatMap((p) => (p.movimentos || []).map((m) => m.nome)).join(" | ")), "Equipamento do WOD", 3)}
      ${w.obs ? `<p class="note">${esc(w.obs)}</p>` : ""}
      ${l.msg ? `<div class="note-box"><p>✨ ${esc(l.msg)}</p></div>` : ""}
    </div>`;
  }
  function cfResultadoHtml(l, k) {
    const w = l.wod, p = w.partes[w.pontuado], r = l.res || {};
    const ant = cfAnteriores(w.titulo, k), melhor = ant.filter((x) => x.val).sort((a, b) => b.val.v - a.val.v)[0];
    const forcas = w.partes.map((x, i) => [x, i]).filter(([x]) => x.tipo === "forca");
    return `<form class="cf-res" id="cf-res" data-k="${k}">
      <div class="sec-head"><h2>Resultado</h2>${ant.length ? `<span>Já fez ${ant.length} ${ant.length === 1 ? "vez" : "vezes"}${melhor ? ` · melhor ${esc(melhor.val.txt)}` : ""}</span>` : ""}</div>
      ${p.tipo === "for_time" ? `<label class="cf-check"><input type="checkbox" name="cap" ${r.cap ? "checked" : ""}> Não terminei no time cap</label>
        <div class="cf-campos" data-cf-sem-cap ${r.cap ? "hidden" : ""}><label>Tempo<input name="tempo" inputmode="numeric" placeholder="mm:ss (ex.: 130 = 1:30)" value="${r.tempo ? mmss(r.tempo) : ""}"></label></div>
        <div class="cf-campos" data-cf-com-cap ${r.cap ? "" : "hidden"}><label>Voltas<input name="voltas" type="number" min="0" inputmode="numeric" value="${r.voltas ?? ""}"></label><label>+ reps<input name="reps" type="number" min="0" inputmode="numeric" value="${r.reps ?? ""}"></label></div>`
      : p.tipo === "amrap" ? `<div class="cf-campos"><label>Voltas<input name="voltas" type="number" min="0" inputmode="numeric" value="${r.voltas ?? ""}"></label><label>+ reps<input name="reps" type="number" min="0" inputmode="numeric" value="${r.reps ?? ""}"></label></div>`
      : `<label>Resultado<input name="texto" maxlength="80" placeholder="${p.tipo === "tabata" ? "Ex.: menor round 12" : p.tipo === "forca" ? "Ex.: 5×3 a 80 kg" : "Ex.: completei tudo RX"}" value="${esc(r.texto || "")}"></label>`}
      ${forcas.map(([x, i]) => `<label>${esc(x.nome)}: maior carga (kg)<input name="carga-${i}" type="number" min="0" step="0.5" inputmode="decimal" value="${r.cargas?.[i] ?? ""}"></label>`).join("")}
      ${p.movimentos?.length ? `<div class="cf-escala"><p class="note small">Escala por movimento (bloco que vale resultado):</p>${p.movimentos.map((m, i) => { const e = r.escala?.[i]; const sub = typeof e === "string" && e !== "scaled" ? e : ""; return `<div class="cf-escala-row"><label class="cf-check"><input type="checkbox" name="escala-${i}" ${e ? "checked" : ""}> Escalado</label><span class="cf-escala-mov">${esc(m.nome)}</span><input name="escala-sub-${i}" maxlength="40" placeholder="Substituto (opcional)" value="${esc(sub)}"></div>`; }).join("")}</div>` : ""}
      <div class="seg seg2 cf-rx" role="radiogroup" aria-label="RX ou Scaled">
        <label class="${r.rx !== false ? "on" : ""}"><input type="radio" name="rx" value="1" ${r.rx !== false ? "checked" : ""}>RX</label>
        <label class="${r.rx === false ? "on" : ""}"><input type="radio" name="rx" value="0" ${r.rx === false ? "checked" : ""}>Scaled</label></div>
      <textarea name="notas" maxlength="300" rows="2" placeholder="Notas: escalas, como se sentiu…">${esc(r.notas || "")}</textarea>
      <button class="btn btn-blue" type="submit">${l.done ? "Atualizar resultado" : "Salvar resultado e concluir"}</button>
      ${l.done ? `<button class="lnk-btn" type="button" data-cf-reabrir="${k}">Reabrir treino</button>` : ""}
    </form>`;
  }
  function cfEditorHtml() {
    const w = cfEdit;
    return `<form class="cf-edit" id="cf-edit">
      <label>Nome do WOD<input name="titulo" maxlength="60" value="${esc(w.titulo || "")}" placeholder="Ex.: Fran, AMRAP 15…" required data-cf-auto="titulo" autocomplete="off"></label>
      ${w.partes.map((p, i) => `<fieldset class="cf-edit-parte" data-i="${i}">
        <div class="cf-edit-linha"><input name="nome" maxlength="30" value="${esc(p.nome)}" aria-label="Nome do bloco">
          <select name="tipo" aria-label="Formato">${Object.entries(CF_TIPOS).map(([k, n]) => `<option value="${k}"${p.tipo === k ? " selected" : ""}>${n}</option>`).join("")}</select></div>
        <div class="cf-edit-linha"><label>Minutos<input name="minutos" type="number" min="0" max="120" inputmode="numeric" value="${p.minutos ?? ""}"></label>
          <label>Voltas/séries<input name="rodadas" type="number" min="0" max="100" inputmode="numeric" value="${p.rodadas ?? ""}"></label>
          <label>Esquema<input name="esquema" maxlength="40" value="${esc(p.esquema || "")}" placeholder="21-15-9"></label></div>
        <label>Movimentos (um por linha: reps, nome e carga entre parênteses)<textarea name="movs" data-cf-auto="movs" autocomplete="off" autocapitalize="sentences" rows="${Math.max(3, p.movimentos.length + 1)}" placeholder="21 Thruster (43/29 kg)&#10;21 Pull-up">${esc(p.movimentos.map(cfMovTxt).join("\n"))}</textarea></label>
        <div class="cf-edit-linha"><label class="cf-check"><input type="radio" name="pontuado" value="${i}" ${w.pontuado === i ? "checked" : ""}> Vale como resultado</label>
          ${w.partes.length > 1 ? `<button type="button" class="lnk-btn" data-cf-tirar-parte="${i}">Remover bloco</button>` : ""}</div>
      </fieldset>`).join("")}
      <button type="button" class="btn btn-outline" data-cf-mais-parte>+ Bloco</button>
      <div class="row2"><button type="button" class="btn btn-outline" data-cf-cancelar-edit>Cancelar</button><button type="submit" class="btn btn-blue">Salvar WOD</button></div>
    </form>`;
  }
  const cfParteVazia = (nome = "WOD", tipo = "for_time") => ({ nome, tipo, movimentos: [] });
  // "21 Thruster (43/29 kg)" → { reps: "21", nome: "Thruster", carga: "43/29 kg" }
  function cfLerMov(linha) {
    let s = linha.trim(), carga = "";
    const c = s.match(/\(([^)]+)\)\s*$/) || s.match(/\s@\s*(.+)$/);
    if (c) { carga = c[1].trim(); s = s.slice(0, c.index).trim(); }
    const r = s.match(/^(\d+(?:[.,]\d+)?\s*(?:m|km|cal|s|seg|min|x)?|max|máx)\b\.?\s+(.+)$/i);
    const nome = (r ? r[2] : s).slice(0, 60), canon = CF_MOVS.find((x) => cfNome(x) === cfNome(nome)) || CF_SIGLAS[norm(nome.trim())]; // "pull-up" → "Pull-up", "DU" → "Double under"
    return { nome: canon || nome, ...(r ? { reps: r[1].replace(/\s+/g, " ").slice(0, 30) } : {}), ...(carga ? { carga: carga.slice(0, 30) } : {}) };
  }
  function cfLerEditor(f) {
    const partes = [...f.querySelectorAll(".cf-edit-parte")].map((fs) => {
      const v = (n) => fs.querySelector(`[name=${n}]`).value.trim(), int = (n) => { const x = parseInt(v(n), 10); return x > 0 ? x : undefined; };
      return { nome: v("nome") || "Bloco", tipo: v("tipo"), ...(int("minutos") ? { minutos: int("minutos") } : {}), ...(int("rodadas") ? { rodadas: int("rodadas") } : {}),
        ...(v("esquema") ? { esquema: v("esquema") } : {}), movimentos: v("movs").split("\n").filter((x) => x.trim()).slice(0, 15).map(cfLerMov),
        ...(cfEdit.partes[+fs.dataset.i]?.descricao ? { descricao: cfEdit.partes[+fs.dataset.i].descricao } : {}) };
    });
    const pont = Number(f.querySelector("[name=pontuado]:checked")?.value ?? partes.length - 1);
    return { titulo: f.elements.titulo.value.trim().slice(0, 60) || "WOD", partes, pontuado: Math.min(pont, partes.length - 1), ...(cfEdit.obs ? { obs: cfEdit.obs } : {}) };
  }
  // Mantém o que já foi digitado no editor quando um bloco é incluído ou removido
  const cfGuardarEditor = () => { const f = $("#cf-edit"); if (f) cfEdit = cfLerEditor(f); };

  function cfAcoesHtml() {
    if (cfLendo) return `<div class="cf-lendo" role="status"><span class="typing"><i></i><i></i><i></i></span><p>${cfLendo === "foto" ? "Lendo o quadro… isso leva uns segundos." : "O Coach está montando seu WOD…"}</p></div>`;
    return `<div class="cf-acoes">
      <label class="cf-acao principal">📷<span><strong>Fotografar o quadro</strong><small>A IA lê o WOD e já lança para você</small></span><input type="file" accept="image/*" capture="environment" data-cf-foto hidden></label>
      <label class="cf-acao">🖼️<span><strong>Foto da galeria</strong><small>Print ou foto que alguém mandou no grupo do box</small></span><input type="file" accept="image/*" data-cf-foto hidden></label>
      <button class="cf-acao" data-cf-escrever>✍️<span><strong>Escrever o WOD</strong><small>Digite os blocos e movimentos</small></span></button>
      <button class="cf-acao" data-cf-gerar>✨<span><strong>Coach monta um WOD</strong><small>Para treinar na garagem ou no dia sem box</small></span></button>
    </div>`;
  }
  /* ---------- Menu do CrossFit: Hoje · Timer · Histórico · PRs · Benchmarks ---------- */
  const CF_MENU = [["", "📋", "Hoje"], ["timer", "⏱️", "Timer"], ["historico", "🗓️", "Histórico"], ["prs", "🏋️", "PRs"], ["benchmarks", "🏆", "Benchmarks"]];
  const cfMenu = (on) => `<nav class="cf-menu" aria-label="Menu do CrossFit">${CF_MENU.map(([r, ic, n]) =>
    `<a href="#/cf${r ? `/${r}` : ""}" class="${on === r ? "on" : ""}"${on === r ? ' aria-current="page"' : ""}><span aria-hidden="true">${ic}</span>${n}</a>`).join("")}</nav>`;

  // WODs clássicos (Girls e Heroes), no mesmo formato dos WODs lançados
  const M_ = (nome, reps, carga) => ({ nome, ...(reps ? { reps } : {}), ...(carga ? { carga } : {}) });
  const B_ = (titulo, cat, tipo, movimentos, extra = {}) => ({ titulo, cat, wod: { titulo, pontuado: 0, partes: [{ nome: "WOD", tipo, movimentos, ...extra }] } });
  const CF_BENCH = [
    B_("Fran", "Girls", "for_time", [M_("Thruster", "", "43/29 kg"), M_("Pull-up")], { esquema: "21-15-9" }),
    B_("Grace", "Girls", "for_time", [M_("Clean and jerk", "30", "61/43 kg")]),
    B_("Isabel", "Girls", "for_time", [M_("Snatch", "30", "61/43 kg")]),
    B_("Diane", "Girls", "for_time", [M_("Deadlift", "", "102/70 kg"), M_("Handstand push-up")], { esquema: "21-15-9" }),
    B_("Elizabeth", "Girls", "for_time", [M_("Clean", "", "61/43 kg"), M_("Ring dip")], { esquema: "21-15-9" }),
    B_("Helen", "Girls", "for_time", [M_("Corrida", "400 m"), M_("Kettlebell swing", "21", "24/16 kg"), M_("Pull-up", "12")], { rodadas: 3 }),
    B_("Karen", "Girls", "for_time", [M_("Wall ball", "150", "9/6 kg")]),
    B_("Annie", "Girls", "for_time", [M_("Double under"), M_("Abdominal (sit-up)")], { esquema: "50-40-30-20-10" }),
    B_("Jackie", "Girls", "for_time", [M_("Remo", "1000 m"), M_("Thruster", "50", "20/15 kg"), M_("Pull-up", "30")]),
    B_("Nancy", "Girls", "for_time", [M_("Corrida", "400 m"), M_("Overhead squat", "15", "43/29 kg")], { rodadas: 5 }),
    B_("Kelly", "Girls", "for_time", [M_("Corrida", "400 m"), M_("Box jump", "30", "60/50 cm"), M_("Wall ball", "30", "9/6 kg")], { rodadas: 5 }),
    B_("Angie", "Girls", "for_time", [M_("Pull-up", "100"), M_("Flexão", "100"), M_("Abdominal (sit-up)", "100"), M_("Agachamento", "100")]),
    B_("Cindy", "Girls", "amrap", [M_("Pull-up", "5"), M_("Flexão", "10"), M_("Agachamento", "15")], { minutos: 20 }),
    B_("Mary", "Girls", "amrap", [M_("Handstand push-up", "5"), M_("Pistol alternado", "10"), M_("Pull-up", "15")], { minutos: 20 }),
    B_("Chelsea", "Girls", "emom", [M_("Pull-up", "5"), M_("Flexão", "10"), M_("Agachamento", "15")], { minutos: 30 }),
    B_("Murph", "Heroes", "for_time", [M_("Corrida", "1,6 km"), M_("Pull-up", "100"), M_("Flexão", "200"), M_("Agachamento", "300"), M_("Corrida", "1,6 km")], { descricao: "Com colete de 9/6 kg. Pode dividir pull-ups, flexões e agachamentos como quiser (ex.: 20 voltas de 5-10-15)." }),
    B_("DT", "Heroes", "for_time", [M_("Deadlift", "12", "70/47 kg"), M_("Hang power clean", "9", "70/47 kg"), M_("Push jerk", "6", "70/47 kg")], { rodadas: 5 }),
  ];


  /* ---------- Insígnias de benchmark: fez o benchmark, ganha a insígnia. Ouro = RX; nos de carga, a barra mostra a % da carga RX usada ---------- */
  const cargaKg = (c, g) => { const n = String(c || "").match(/\d+(?:[.,]\d+)?/g); if (!n || !/kg/i.test(c)) return 0; return Number((n.length > 1 && g === "f" ? n[1] : n[0]).replace(",", ".")); };
  function insigniasBench(rows, g = "m") {
    const cf = rows.filter((r) => r.programa === "cf" && r.concluido && r.detalhes?.wod);
    return CF_BENCH.map((b) => {
      const movsRx = b.wod.partes[0].movimentos.filter((m) => cargaKg(m.carga, g));
      const feitos = cf.filter((r) => cfNome(r.detalhes.wod.titulo) === cfNome(b.titulo)).sort((x, y) => x.data.localeCompare(y.data));
      const base = { b, carga: movsRx.length > 0, vezes: feitos.length };
      if (!feitos.length) return { ...base, feito: false };
      let pct = movsRx.length ? 0 : null, rx = false, melhor = null;
      for (const r of feitos) {
        const l = { wod: r.detalhes.wod, res: r.detalhes.res || {} }, eRx = l.res.rx !== false;
        if (eRx) rx = true;
        if (movsRx.length) {
          let p = eRx ? 100 : null;
          if (!eRx) { // Scaled: compara a carga anotada em cada movimento com a carga RX
            const ms = l.wod.partes.flatMap((x) => x.movimentos || []);
            const rs = movsRx.map((mr) => { const lm = ms.find((m) => cfNome(m.nome) === cfNome(mr.nome)); const u = lm && lm.carga !== mr.carga ? cargaKg(lm.carga, g) : 0; return u ? Math.min(100, Math.round((u / cargaKg(mr.carga, g)) * 100)) : null; }).filter((x) => x != null);
            p = rs.length ? Math.min(...rs) : null;
          }
          if (p != null && p > pct) pct = p;
        }
        const v = l.wod.partes?.length ? cfValor(l) : null;
        if (v && (!melhor || v.v > melhor.v)) melhor = { ...v, rx: eRx };
      }
      const tier = rx ? "ouro" : movsRx.length ? (pct >= 70 ? "prata" : "bronze") : "prata";
      return { ...base, feito: true, rx, pct, melhor, tier, em: feitos[0].data };
    });
  }
  function insigniasHtml(rows, g, eu) {
    const ins = insigniasBench(rows, g), n = ins.filter((x) => x.feito).length;
    if (!n && !eu) return "";
    const tile = (x) => `<div class="ins-it ${x.feito ? `ins-${x.tier}` : "ins-off"}" title="${esc(x.b.titulo)}${x.feito ? ` · ${x.rx ? "RX" : "Scaled"}` : " · ainda não feito"}">
      <span class="ins-med">${x.b.cat === "Heroes" ? "🎖️" : "🏆"}</span><b>${esc(x.b.titulo)}</b>
      <small>${x.feito ? `${x.melhor ? esc(x.melhor.txt) : "feito"}${x.rx ? " · RX" : " · Scaled"}` : "—"}</small>
      ${x.carga ? `<span class="ins-hp" aria-label="Carga: ${x.feito && x.pct != null ? x.pct : 0}% da RX"><i style="width:${x.feito && x.pct != null ? x.pct : 0}%"></i></span><small class="ins-pct">${x.feito ? (x.pct != null ? `${x.pct}% da carga RX` : "carga não anotada") : "com carga"}</small>` : ""}</div>`;
    return `<div class="ins-box"><div class="sec-head"><h2>Insígnias de benchmark</h2><span>${n}/${ins.length}</span></div>
      <div class="ins-grid">${[...ins].sort((a, c) => c.feito - a.feito).map(tile).join("")}</div>
      ${eu ? `<p class="note small">Fez o benchmark, ganhou a insígnia: <b>ouro</b> em RX; nos de carga, <b>prata</b> com 70% ou mais da carga RX e <b>bronze</b> abaixo disso (anote a carga que usou no Scaled). ${sexoArte() === "f" ? "Carga RX feminina." : "Carga RX masculina."}</p>` : ""}</div>`;
  }

  /* ---------- PRs (levantamentos) ---------- */
  const CF_LIFTS = ["Back squat", "Front squat", "Overhead squat", "Deadlift", "Clean", "Power clean", "Squat clean", "Clean and jerk", "Snatch", "Power snatch", "Push press", "Push jerk", "Split jerk", "Strict press", "Bench press", "Thruster"];
  const est1rm = (kg, reps) => (reps <= 1 ? kg : Math.round(kg * (1 + reps / 30) * 2) / 2); // Epley
  function cfPrsPorMov() {
    const g = {};
    for (const x of S.cf.prs || []) (g[cfNome(x.mov)] ||= { mov: x.mov, itens: [] }).itens.push(x);
    return Object.values(g).map((m) => {
      m.itens.sort((a, b) => b.k.localeCompare(a.k) || b.kg - a.kg);
      const melhorPorReps = {};
      for (const x of m.itens) if (!melhorPorReps[x.reps] || x.kg > melhorPorReps[x.reps].kg) melhorPorReps[x.reps] = x;
      m.porReps = Object.values(melhorPorReps).sort((a, b) => a.reps - b.reps);
      m.rm1 = melhorPorReps[1]?.kg || 0; m.est = Math.max(...m.itens.map((x) => est1rm(x.kg, x.reps)));
      m.ultimo = m.itens[0].k;
      return m;
    }).sort((a, b) => b.ultimo.localeCompare(a.ultimo));
  }
  function cfAddPr(mov, reps, kg, k, origem) {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const nome = String(mov).trim().slice(0, 40);
    const antes = (S.cf.prs || []).filter((x) => cfNome(x.mov) === cfNome(mov) && x.reps === reps).sort((a, b) => b.kg - a.kg)[0];
    const novo = { id, mov: nome, reps, kg, k, ...(origem ? { origem } : {}) };
    S.cf.prs = [...(S.cf.prs || []), novo].slice(-300);
    S.cf.prsEm = Date.now();
    if ((!antes || kg > antes.kg)) autoPost(`cfpr:${id}`, `🏋️ Novo PR: ${nome} ${reps}RM ${kgTxt(kg)}`);
    return novo;
  }
  // Repetições de um bloco de força pelo esquema ("5-5-5-5-5" → 5, "5x3" → 3, "1RM" → 1); null se não der para saber
  function cfRepsForca(p) {
    const e = String(p.esquema || "").toLowerCase().replace(/\s/g, "");
    if (/^(\d+)rm$/.test(e)) return Number(e.match(/^(\d+)/)[1]);
    if (/^\d+x\d+$/.test(e)) return Number(e.split("x")[1]);
    const ns = e.split(/[-,/]/).map(Number);
    return ns.length && ns.every((n) => n > 0) ? Math.min(...ns) : null;
  }
  function cfTelaPrs() {
    const ms = cfPrsPorMov(), aberto = S.cf.prAberto;
    return `<form class="cf-res cf-pr-form" id="cf-pr-form">
      <div class="sec-head"><h2>Novo PR</h2></div>
      <label>Movimento<input name="mov" data-cf-auto="mov" autocomplete="off" maxlength="40" required placeholder="Ex.: Back squat" value="${esc(S.cf.ultimoMov || "")}"></label>
      <div class="cf-campos cf-campos3"><label>Reps<select name="reps">${[1, 2, 3, 5, 10].map((n) => `<option value="${n}">${n}RM</option>`).join("")}</select></label>
        <label>Carga (kg)<input name="kg" type="number" min="1" max="500" step="0.5" inputmode="decimal" required></label>
        <label>Data<input name="k" type="date" max="${hojeKey}" value="${hojeKey}"></label></div>
      <button class="btn btn-blue" type="submit">Salvar PR</button></form>
    ${ms.length ? `<div class="sec-head"><h2>Seus PRs</h2><span>${ms.length} ${ms.length === 1 ? "movimento" : "movimentos"}</span></div>
      <div class="cf-prs">${ms.map((m) => `<details class="cf-pr"${aberto === cfNome(m.mov) ? " open" : ""} data-cf-pr-mov="${esc(cfNome(m.mov))}">
        <summary><span><strong><a class="lnk" href="#/cf/mov/${esc(cfNome(m.mov))}">${esc(m.mov)}</a></strong><small>${m.porReps.map((x) => `${x.reps}RM ${kgTxt(x.kg)}`).join(" · ")}</small></span><b>${m.rm1 ? kgTxt(m.rm1) : `~${kgTxt(m.est)}`}</b></summary>
        <p class="note">${m.rm1 ? "1RM" : "1RM estimado (fórmula de Epley)"}: <b>${kgTxt(m.rm1 || m.est)}</b>. Porcentagens para os treinos:</p>
        <div class="cf-pct">${[50, 60, 65, 70, 75, 80, 85, 90, 95].map((p) => `<span><small>${p}%</small><b>${kgTxt(Math.round(((m.rm1 || m.est) * p) / 100 * 2) / 2)}</b></span>`).join("")}</div>
        <ul class="cf-pr-hist">${m.itens.slice(0, 12).map((x) => `<li><span>${ddmm(x.k)}</span><span>${x.reps}RM · <b>${kgTxt(x.kg)}</b>${x.origem === "wod" ? " <small>(WOD)</small>" : ""}</span><button class="lnk-btn" data-cf-pr-apagar="${x.id}" aria-label="Apagar">✕</button></li>`).join("")}</ul>
      </details>`).join("")}</div>` : `<p class="note">Anote seus PRs de levantamento (1RM, 3RM, 5RM…). O app calcula as porcentagens que o coach pede no quadro (ex.: 5×3 a 75%).</p>`}`;
  }
  const kgTxt = (n) => `${fmtKg(n)} kg`;


  /* ---------- Autocompletar nomes (movimentos, PRs e nome do WOD) ---------- */
  // Lista dos movimentos mais comuns nos quadros, mais as siglas (DU, T2B, HSPU…). Os que a pessoa já usou vêm primeiro.
  const CF_MOVS = [
    "Back squat", "Front squat", "Overhead squat", "Air squat", "Agachamento", "Goblet squat", "Pistol", "Deadlift", "Sumo deadlift", "Sumo deadlift high pull", "Romanian deadlift",
    "Clean", "Power clean", "Squat clean", "Hang power clean", "Hang squat clean", "Clean and jerk", "Squat clean and jerk",
    "Snatch", "Power snatch", "Squat snatch", "Hang power snatch", "Hang squat snatch", "Overhead lunge",
    "Push press", "Push jerk", "Split jerk", "Strict press", "Bench press", "Thruster", "Cluster", "Good morning", "Hip thrust",
    "Wall ball", "Kettlebell swing", "Russian kettlebell swing", "American kettlebell swing", "Kettlebell snatch", "Kettlebell clean", "Turkish get-up",
    "Dumbbell snatch", "Dumbbell clean", "Dumbbell clean and jerk", "Dumbbell thruster", "Dumbbell push press", "Dumbbell walking lunge", "Devil press", "Man maker",
    "Front rack lunge", "Walking lunge", "Jumping lunge", "Afundo", "Box step-up", "Farmer carry", "Sandbag carry", "Sandbag clean",
    "Pull-up", "Strict pull-up", "Kipping pull-up", "Butterfly pull-up", "Chest to bar", "Muscle up", "Bar muscle up", "Ring muscle up",
    "Toes to bar", "Knees to elbow", "Hanging knee raise", "Handstand push-up", "Strict handstand push-up", "Handstand walk", "Handstand hold", "Wall walk",
    "Ring dip", "Bar dip", "Push-up", "Flexão", "Hand release push-up", "Ring row", "Rope climb", "Legless rope climb",
    "Sit-up", "Abdominal (sit-up)", "GHD sit-up", "Hollow rock", "Hollow hold", "V-up", "L-sit", "Plank", "Prancha", "Back extension", "Hip extension", "Superman",
    "Burpee", "Bar-facing burpee", "Burpee over the bar", "Burpee box jump over", "Box jump", "Box jump over", "Broad jump", "Tuck jump", "Jumping jack", "Polichinelo", "Mountain climber", "Wall sit",
    "Double under", "Single under", "Triple under", "Corrida", "Shuttle run", "Remo", "Bike", "Assault bike", "Echo bike", "Ski erg", "Natação",
  ];
  const CF_SIGLAS = { du: "Double under", su: "Single under", t2b: "Toes to bar", ttb: "Toes to bar", k2e: "Knees to elbow", hspu: "Handstand push-up", shspu: "Strict handstand push-up",
    c2b: "Chest to bar", ctb: "Chest to bar", mu: "Muscle up", bmu: "Bar muscle up", rmu: "Ring muscle up", wb: "Wall ball", kb: "Kettlebell swing", kbs: "Kettlebell swing",
    ohs: "Overhead squat", dl: "Deadlift", pc: "Power clean", sc: "Squat clean", hpc: "Hang power clean", ps: "Power snatch", hps: "Hang power snatch", pp: "Push press", pj: "Push jerk",
    bs: "Back squat", fs: "Front squat", bj: "Box jump", bjo: "Box jump over", bbjo: "Burpee box jump over", bfb: "Bar-facing burpee", sdhp: "Sumo deadlift high pull",
    ghd: "GHD sit-up", rc: "Rope climb", hsw: "Handstand walk", cj: "Clean and jerk", "c&j": "Clean and jerk", tgu: "Turkish get-up", rdl: "Romanian deadlift",
    run: "Corrida", row: "Remo", flexao: "Flexão", abdominal: "Abdominal (sit-up)" };
  function cfUsados(tipo) {
    const n = {};
    if (tipo === "titulo") { for (const l of Object.values(S.cf.logs)) if (l.wod?.titulo) n[l.wod.titulo] = (n[l.wod.titulo] || 0) + 1; }
    else {
      for (const l of Object.values(S.cf.logs)) for (const p of l.wod?.partes || []) for (const m of p.movimentos) n[m.nome] = (n[m.nome] || 0) + 1;
      for (const x of S.cf.prs || []) n[x.mov] = (n[x.mov] || 0) + 2;
    }
    return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  }
  function cfSugestoes(q, tipo) {
    const t = cfNome(q);
    if (!t || /^\d/.test(t)) return [];
    const base = tipo === "titulo" ? [...cfUsados("titulo"), ...CF_BENCH.map((b) => b.titulo)] : tipo === "mov" ? [...cfUsados("mov"), ...CF_LIFTS, ...CF_MOVS] : [...cfUsados("mov"), ...CF_MOVS];
    const vistos = new Set(), out = [];
    const add = (x) => { const k = cfNome(x); if (!k || vistos.has(k) || out.length >= 8) return; vistos.add(k); out.push(x); };
    const sigla = CF_SIGLAS[norm(String(q).trim())];
    if (sigla && tipo !== "titulo") add(sigla);
    if (tipo !== "titulo" && t.length >= 2) for (const [k, v] of Object.entries(CF_SIGLAS)) if (k.length >= 3 && k.startsWith(t)) add(v); // run → Corrida, row → Remo
    for (const x of base) if (cfNome(x).startsWith(t)) add(x);
    for (const x of base) if (cfNome(x).split(" ").some((w) => w.startsWith(t))) add(x);
    if (t.length >= 3) for (const x of base) if (cfNome(x).includes(t)) add(x);
    return out.filter((x) => cfNome(x) !== t);
  }
  // Linha do textarea onde está o cursor: { ini, fim, pre (reps), nome (o que está sendo digitado), resto (carga) }
  function cfLinhaAtual(ta) {
    const v = ta.value, pos = ta.selectionStart, ini = v.lastIndexOf("\n", pos - 1) + 1, f = v.indexOf("\n", pos), fim = f < 0 ? v.length : f;
    const m = v.slice(ini, fim).match(/^(\s*(?:\d+(?:[.,]\d+)?\s*(?:m|km|cal|s|seg|min|x)?|max|máx)\.?\s+)?([^(@]*)(.*)$/i);
    return { ini, fim, pre: m[1] || "", nome: m[2], resto: m[3] };
  }
  function cfSugMostrar(campo) {
    const tipo = campo.dataset.cfAuto, q = tipo === "movs" ? cfLinhaAtual(campo).nome : campo.value;
    const lista = cfSugestoes(q, tipo);
    let box = campo.parentElement.querySelector(":scope > .cf-sug");
    if (!lista.length) { box?.remove(); return; }
    if (!box) { box = document.createElement("div"); box.className = "cf-sug"; box.setAttribute("role", "listbox"); box.setAttribute("aria-label", "Sugestões"); campo.insertAdjacentElement("afterend", box); }
    box.innerHTML = lista.map((x) => `<button type="button" role="option" class="cf-sug-op" data-cf-sug="${esc(x)}">${esc(x)}${CF_BENCH.some((b) => b.titulo === x) && tipo === "titulo" ? " 🏆" : ""}</button>`).join("");
    box.scrollLeft = 0;
  }
  function cfSugEscolher(campo, x) {
    const tipo = campo.dataset.cfAuto;
    if (tipo === "movs") {
      const l = cfLinhaAtual(campo), novo = l.pre + x + (l.resto.trim() ? ` ${l.resto.trim()}` : "");
      campo.value = campo.value.slice(0, l.ini) + novo + campo.value.slice(l.fim);
      const c = l.ini + l.pre.length + x.length; campo.setSelectionRange(c, c);
    } else campo.value = x;
    campo.parentElement.querySelector(":scope > .cf-sug")?.remove();
    // Escolheu um benchmark no nome do WOD e ainda não escreveu nada: preenche o treino inteiro
    const b = tipo === "titulo" && CF_BENCH.find((y) => y.titulo === x);
    if (b && cfEdit && ![...document.querySelectorAll("#cf-edit [name=movs]")].some((t) => t.value.trim())) {
      cfEdit = { k: cfEdit.k, ...JSON.parse(JSON.stringify(b.wod)) }; render(); toast(`${b.titulo} preenchido ✓`); return;
    }
    campo.focus();
  }
  document.addEventListener("input", (e) => { if (e.target.matches?.("[data-cf-auto]")) cfSugMostrar(e.target); });
  document.addEventListener("keyup", (e) => { if (e.target.matches?.("textarea[data-cf-auto]") && /Arrow|Home|End/.test(e.key)) cfSugMostrar(e.target); });
  document.addEventListener("focusout", (e) => { if (e.target.matches?.("[data-cf-auto]")) setTimeout(() => { if (document.activeElement !== e.target) e.target.parentElement?.querySelector(":scope > .cf-sug")?.remove(); }, 200); });
  // pointerdown com preventDefault: tocar na sugestão não tira o foco do campo (o teclado continua aberto)
  document.addEventListener("pointerdown", (e) => { if (e.target.closest("[data-cf-sug]")) e.preventDefault(); });
  document.addEventListener("click", (e) => {
    const op = e.target.closest("[data-cf-sug]");
    if (!op) return;
    const campo = op.parentElement.parentElement.querySelector(":scope > [data-cf-auto]");
    if (campo) cfSugEscolher(campo, op.dataset.cfSug);
  });

  
  /* ---------- Marcador de voltas (Cindy/Murphy) ---------- */
  const voltasDia = () => { const v=S.cf.voltasDia; return v&&v.k===hojeKey?v:{k:hojeKey,n:0,meta:20}; };
  function voltasHtml(){
    const v=voltasDia(), feita=v.meta>0&&v.n>=v.meta;
    return `<div class="cf-voltas" style="text-align:center;padding:16px;border:1px solid var(--line,#333);border-radius:16px;margin:12px 0">
      <div class="sec-head"><h2>Marcador de voltas</h2><span>${feita?"Meta batida ✅":"Cindy · Murphy"}</span></div>
      <div style="font-size:64px;font-weight:800;line-height:1">${v.n}<small style="font-size:28px;opacity:.6">/${v.meta||"∞"}</small></div>
      <p class="note">${feita?`Concluído: ${v.n} voltas. 🔥`:`Faltam ${Math.max(0,(v.meta||0)-v.n)} voltas`}</p>
      <button type="button" class="btn btn-blue" data-voltas-mais style="width:100%;min-height:96px;font-size:32px;font-weight:800">+1 volta</button>
      <div style="display:flex;gap:8px;margin-top:8px;align-items:center;justify-content:center">
        <button type="button" class="btn btn-outline" data-voltas-menos ${v.n?"":"disabled"} style="min-height:56px;flex:1">Desfazer</button>
        <label style="flex:1">Meta <input type="number" min="0" max="999" inputmode="numeric" value="${v.meta}" data-voltas-meta style="width:72px;min-height:48px;font-size:20px;text-align:center"></label>
        <button type="button" class="lnk-btn" data-voltas-zerar>Zerar</button>
      </div></div>`;
  }
  document.addEventListener("click",(e)=>{
    const mais=e.target.closest("[data-voltas-mais]"), menos=e.target.closest("[data-voltas-menos]"), zerar=e.target.closest("[data-voltas-zerar]");
    if(!mais&&!menos&&!zerar) return;
    const v=voltasDia();
    if(mais){v.n++; try{navigator.vibrate?.(v.meta&&v.n>=v.meta?[120,60,200]:70)}catch{} if(v.meta&&v.n===v.meta) toast(`Meta batida: ${v.n} voltas! 🔥`,4000);}
    if(menos) v.n=Math.max(0,v.n-1);
    if(zerar) v.n=0;
    S.cf.voltasDia=v; save(); render();
  });
  document.addEventListener("change",(e)=>{
    const inp=e.target.closest("[data-voltas-meta]"); if(!inp) return;
    const v=voltasDia(); v.meta=Math.max(0,Math.min(999,Number(inp.value)||0)); S.cf.voltasDia=v; save(); render();
  });

  /* ---------- Timer avulso ---------- */
  const CF_TIMER_PADRAO = { tipo: "for_time", cap: 0, min: 12, emomMin: 10, cada: 1, rodadas: 8, trab: 20, desc: 10 };
  function cfTelaTimer() {
    if (cfTm?.k === "avulso") return `<div class="sec-head"><h2>${CF_TIPOS[cfTm.tipo] || "Timer"}</h2></div>${cfRelogioHtml(cfTm.tipo === "amrap" || cfTm.tipo === "for_time")}`;
    if (cfTm) return `<p class="note">Tem um cronômetro rodando no WOD de hoje. <a class="lnk" href="#/cf">Voltar para ele</a></p>`;
    const c = { ...CF_TIMER_PADRAO, ...(S.cf.timer || {}) }, t = c.tipo;
    const campo = (n, rot, v, extra = "") => `<label>${rot}<input name="${n}" type="number" min="0" inputmode="numeric" value="${v}" ${extra}></label>`;
    return `<form class="cf-res" id="cf-timer-form">
      <div class="cf-formatos" role="radiogroup" aria-label="Formato">${["for_time", "amrap", "emom", "tabata", "intervalos"].map((k) =>
        `<label class="${t === k ? "on" : ""}"><input type="radio" name="tipo" value="${k}" ${t === k ? "checked" : ""}>${CF_TIPOS[k]}</label>`).join("")}</div>
      <div class="cf-campos">${t === "for_time" ? campo("cap", "Time cap (min, opcional)", c.cap || "", 'max="180" placeholder="sem cap"')
        : t === "amrap" ? campo("min", "Duração (min)", c.min, 'min="1" max="120" required')
        : t === "emom" ? campo("emomMin", "Duração (min)", c.emomMin, 'min="1" max="120" required') + `<label>A cada<select name="cada">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}"${c.cada === n ? " selected" : ""}>${n} min</option>`).join("")}</select></label>`
        : campo("rodadas", "Rodadas", c.rodadas, 'min="1" max="100" required') + campo("trab", "Trabalho (s)", c.trab, 'min="5" max="600" required') + campo("desc", "Descanso (s)", c.desc, 'min="0" max="600" required')}</div>
      <p class="note">${t === "for_time" ? "Conta para cima. Use +1 volta para marcar as voltas e Terminei para parar." : t === "amrap" ? "Contagem regressiva; marque cada volta com +1 volta." : t === "emom" ? "O celular vibra no começo de cada rodada." : t === "tabata" ? "Padrão: 8 rodadas de 20 s de trabalho e 10 s de descanso (4 min)." : "Trabalho e descanso alternados; o celular vibra a cada troca."}</p>
      <button class="btn btn-blue cf-iniciar" type="submit">⏱ Iniciar</button></form>`;
  }

  /* ---------- Histórico ---------- */
  function cfTelaHistorico() {
    const dias = Object.entries(S.cf.logs).filter(([, l]) => l.wod).sort((a, b) => b[0].localeCompare(a[0]));
    if (!dias.length) return `<p class="note">Os WODs que você lançar aparecem aqui, com o resultado de cada dia.</p>`;
    const feitos = dias.filter(([, l]) => l.done), rx = feitos.filter(([, l]) => l.res?.rx !== false).length;
    const mes = hojeKey.slice(0, 7), noMes = feitos.filter(([k]) => k.startsWith(mes)).length;
    const meses = {};
    for (const d of dias) (meses[d[0].slice(0, 7)] ||= []).push(d);
    const nomeMes = (m) => new Date(`${m}-15T12:00:00`).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    return `<div class="stats-row">${stat("circle-check.svg", feitos.length, "WODs feitos")}${stat("calendar-14.svg", noMes, "Neste mês")}</div>
      <div class="stats-row">${stat("flame.svg", feitos.length ? `${Math.round((rx / feitos.length) * 100)}%` : "—", "Em RX")}${stat("zap.svg", (S.cf.prs || []).length, "PRs anotados")}</div>
      ${Object.entries(meses).map(([m, ds]) => `<div class="sec-head"><h2 class="cf-mes">${esc(nomeMes(m))}</h2><span>${ds.filter(([, l]) => l.done).length} feitos</span></div>
        <ul class="cf-hist">${ds.map(([k, l]) => `<li><a href="#/cf/${k}"><span class="cf-hist-data">${ddmm(k)}</span><span><strong>${esc(l.wod.titulo)}</strong><small>${esc(cfResTxt(l) || (l.done ? "Feito" : "Sem resultado"))}</small></span>${l.done ? "✅" : ""}</a></li>`).join("")}</ul>`).join("")}`;
  }

  /* ---------- Benchmarks ---------- */
  function cfTelaBenchmarks() {
    const linha = (b) => {
      const ant = cfAnteriores(b.titulo, "9999-12-31"), m = ant.filter((x) => x.val).sort((a, c) => c.val.v - a.val.v)[0], p = b.wod.partes[0];
      return `<details class="cf-bench"><summary><span><strong>${esc(b.titulo)}</strong><small>${esc(cfParteTxt(p))}${(() => { const n = cfMusculos(b.wod).nivel, f = Object.keys(n).filter((g) => n[g] === 3).map((g) => CF_MG[g]); return f.length ? ` · 💪 ${esc(f.slice(0, 3).join(", "))}${f.length > 3 ? ` +${f.length - 3}` : ""}` : ""; })()}</small></span>${m ? `<b>🏆 ${esc(m.val.txt)}</b>` : ant.length ? "<b>✅</b>" : ""}</summary>
        <ul class="cf-movs">${p.movimentos.map((x) => `<li>${x.reps ? `<b>${esc(x.reps)}</b> ` : ""}${esc(x.nome)}${x.carga ? ` <span>${esc(x.carga)}</span>` : ""}</li>`).join("")}</ul>
        ${p.descricao ? `<p class="cf-desc">${esc(p.descricao)}</p>` : ""}
        ${cfMuscHtml(b.wod, true)}
        ${ant.length ? `<p class="note">Você já fez ${ant.length} ${ant.length === 1 ? "vez" : "vezes"}: ${ant.slice(-4).map((x) => `${ddmm(x.k)} ${x.val ? x.val.txt : "feito"}`).join(" · ")}</p>` : ""}
        <button class="btn btn-blue" data-cf-bench="${esc(b.titulo)}">Fazer hoje</button></details>`;
    };
    return `<p class="note">Os WODs de referência do CrossFit. Repita de tempos em tempos para medir a evolução: o app guarda o seu melhor resultado.</p>
      <div class="sec-head"><h2>Girls</h2></div><div class="cf-prs">${CF_BENCH.filter((b) => b.cat === "Girls").map(linha).join("")}</div>
      <div class="sec-head"><h2>Heroes</h2></div><div class="cf-prs">${CF_BENCH.filter((b) => b.cat === "Heroes").map(linha).join("")}</div>`;
  }

  function cfMovDisplay(slug) {
    const pr = (S.cf.prs || []).find((x) => cfNome(x.mov) === slug);
    if (pr) return pr.mov;
    const canon = CF_MOVS.find((x) => cfNome(x) === slug);
    if (canon) return canon;
    for (const l of Object.values(S.cf.logs)) {
      for (const p of l.wod?.partes || []) for (const m of p.movimentos || []) if (cfNome(m.nome) === slug) return m.nome;
    }
    return slug.replace(/-/g, " ");
  }
  function cfLogsComMov(slug) {
    const out = [];
    for (const [k, l] of Object.entries(S.cf.logs)) {
      if (!l.wod) continue;
      let hit = false;
      for (const p of l.wod.partes || []) {
        for (const m of p.movimentos || []) if (cfNome(m.nome) === slug) { hit = true; break; }
        if (hit) break;
      }
      if (!hit) {
        for (const [i] of Object.entries(l.res?.cargas || {})) {
          const mov = l.wod.partes[i]?.movimentos?.[0]?.nome;
          if (mov && cfNome(mov) === slug) { hit = true; break; }
        }
      }
      if (hit) out.push({ k, l });
    }
    return out.sort((a, b) => b.k.localeCompare(a.k));
  }
  function cfTelaMov(slug) {
    if (!slug) return `<p class="note">Movimento não encontrado.</p>`;
    const nome = cfMovDisplay(slug);
    const logs = cfLogsComMov(slug);
    const prs = (S.cf.prs || []).filter((x) => cfNome(x.mov) === slug).sort((a, b) => b.k.localeCompare(a.k) || b.kg - a.kg);
    const feitos = logs.filter((x) => x.l.done).length;
    const ultimo = logs.find((x) => x.l.done);
    let repsTotal = 0;
    for (const { l } of logs) if (l.done) for (const x of cfSeries({ wod: l.wod, res: l.res })) if (cfNome(x.nome) === slug) repsTotal += x.v;
    const hist = logs.slice(0, 40).map(({ k, l }) => `<li><a href="#/cf/${k}"><span class="cf-hist-data">${ddmm(k)}</span><span><strong>${esc(l.wod?.titulo || "WOD")}</strong><small>${esc(l.done ? cfResTxt(l) || "Feito" : "Sem resultado")}</small></span>${l.done ? "✅" : ""}</a></li>`).join("");
    const prList = prs.slice(0, 16).map((x) => `<li><span>${ddmm(x.k)}</span><span>${x.reps}RM · <b>${kgTxt(x.kg)}</b>${x.origem === "wod" ? " <small>(WOD)</small>" : ""}</span></li>`).join("");
    return `<div class="stats-row">${stat("calendar-14.svg", feitos, "WODs com este mov.")}${stat("zap.svg", repsTotal || "—", "Reps estimadas")}${stat("dumbbell.svg", prs.length ? kgTxt(prs[0].kg) : "—", ultimo ? `Último: ${ddmm(ultimo.k)}` : "Último resultado")}</div>
      ${hist ? `<div class="sec-head"><h2>Histórico em WODs</h2><span>${logs.length}</span></div><ul class="cf-hist">${hist}</ul>` : `<p class="note">Ainda não apareceu em nenhum WOD salvo.</p>`}
      ${prList ? `<div class="sec-head"><h2>PRs de levantamento</h2></div><ul class="cf-pr-hist">${prList}</ul>` : ""}`;
  }

  telas.cf = (p1, p2) => {
    setToolbar("cf");
    if (travado("cf") && !donoAtivo()) {
      const mt = motivoTrava("cf");
      const trilhaCross = trilha() === "cross";
      return `<section class="screen has-toolbar"><div class="list" style="gap:16px">
        <div class="page-head"><h1>CrossFit</h1><span class="spacer"></span></div>
        <div class="section cf">
          <p class="note">🔒 CrossFit ${esc(mt)}.${trilhaCross ? " Conclua a formatura da sua etapa atual para liberar." : " Escolha a trilha <b>Cross</b> no Perfil para registrar o WOD do box."}</p>
          <a class="btn btn-blue" href="#/perfil">Perfil · trilha e programa</a>
        </div></div></section>`;
    }
    if (p1 === "mov" && p2) {
      const slug = String(p2).toLowerCase().replace(/[^a-z0-9-]/g, "");
      return `<section class="screen has-toolbar"><div class="list" style="gap:16px">
        <div class="page-head"><a class="icon-btn" href="#/cf/prs" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a><h1>${esc(cfMovDisplay(slug))}</h1><span class="spacer"></span></div>
        <div class="section cf">${cfTelaMov(slug)}</div></div></section>`;
    }
    const sub = CF_MENU.some(([r]) => r && r === p1) ? p1 : null;
    const dia = !sub && /^\d{4}-\d{2}-\d{2}$/.test(p1 || "") && p1 <= hojeKey ? p1 : null;
    const k = dia || hojeKey, l = cfLog(k), ehHoje = k === hojeKey;
    if (dia && !ehHoje) {
      const corpo = cfEdit && cfEdit.k === k ? cfEditorHtml() : l?.wod ? cfWodHtml(l, true) + cfResultadoHtml(l, k) + (l.done ? cfAnaliseHtml(l, k) : "") : `<p class="note">Nenhum WOD neste dia.</p>`;
      return `<section class="screen has-toolbar"><div class="list" style="gap:16px">
        <div class="page-head"><a class="icon-btn" href="#/cf/historico" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a><h1>WOD de ${ddmm(k)}</h1><span class="spacer"></span></div>
        <div class="section cf">${corpo}${k === ontemKey && !l?.wod ? `<p class="note">Fez o WOD ontem e não lançou? Escreva o WOD e o resultado aqui que entra ontem (${ddmm(ontemKey)}).</p><button class="btn btn-blue" data-cf-escrever-ontem>Escrever o WOD de ontem</button>` : ""}</div></div></section>`;
    }
    let corpo;
    if (sub === "timer") corpo = cfTelaTimer();
    else if (sub === "historico") corpo = cfTelaHistorico();
    else if (sub === "prs") corpo = cfTelaPrs();
    else if (sub === "benchmarks") corpo = cfTelaBenchmarks();
    else if (cfEdit && cfEdit.k === k) corpo = cfEditorHtml();
    else if (l?.wod) corpo = (ehHoje?voltasHtml():"") + cfWodHtml(l, true) + cfResultadoHtml(l, k) + (l.done ? cfAnaliseHtml(l, k) : "") + (!l.done && !cfTm ? `<button class="lnk-btn cf-trocar" data-cf-trocar>Trocar o WOD de hoje</button>` : "") + (ehHoje && l.wod.titulo ? cfGuildaWodSecao(k, l.wod.titulo) : "");
    else corpo = voltasHtml() + `<div class="sec-head"><h2>WOD de hoje</h2><span>${DIAS[hojeDia]}, ${ddmm(hojeKey)}</span></div>${cfAcoesHtml()}`;
    if (uid && !sub && ehHoje && l?.wod?.titulo && G.grupos?.length && Date.now() - G.carregadoEm > 60000 && !G.carregando) carregarGrupos();
    return `<section class="screen has-toolbar"><div class="list" style="gap:16px">
      <div class="page-head"><h1>CrossFit</h1><span class="spacer"></span></div>${progSwitch("cf")}${cfMenu(sub || "")}
      <div class="section cf">${corpo}${!sub ? btnOntem("cf") : ""}</div></div></section>`;
  };
  // Card na tela inicial
  function cfHome(principalAqui) {
    const l = cfLog(), titulo = principalAqui ? "Treino de Hoje" : "CrossFit";
    const head = `<div class="sec-head"><h2>${titulo}</h2><a href="#/cf">CrossFit</a></div>`;
    if (!l?.wod) return head + `<a class="emerg" href="#/cf"><span>📷</span><div><strong>Fotografe o WOD do quadro</strong><small>A IA lê e lança o treino; você só anota o resultado</small></div></a>` + btnOntem("cf");
    const p = l.wod.partes[l.wod.pontuado];
    return head + `<a class="emerg" href="#/cf"><span>${l.done ? "✅" : "🔥"}</span><div><strong>${esc(l.wod.titulo)}</strong><small>${l.done ? esc(cfResTxt(l) || "Feito") : esc(`${p.nome} · ${cfParteTxt(p)}`)}</small></div></a>` + btnOntem("cf");
  }
  function cfContextoTexto() {
    const ds = Object.entries(S.cf.logs).filter(([, l]) => l.wod).sort().slice(-12);
    const prs = cfPrsPorMov().map((m) => `${m.mov}: ${m.porReps.map((x) => `${x.reps}RM ${fmtKg(x.kg)} kg`).join(", ")}`).join("; ");
    if (!ds.length) return prs ? `PRs de levantamento (CrossFit): ${prs}` : "";
    return (prs ? `PRs de levantamento (CrossFit): ${prs}\n` : "") + "WODs de CrossFit registrados:\n" + ds.map(([k, l]) => `- ${k} ${l.wod.titulo}: ${l.wod.partes.map((p) => `${p.nome} (${cfParteTxt(p)}): ${p.movimentos.map(cfMovTxt).join(", ")}`).join(" | ")}. Resultado: ${cfResTxt(l) || (l.done ? "feito" : "não anotado")}${l.res?.notas ? `. Notas: ${l.res.notas}` : ""}`).join("\n");
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("[data-cf-foto]") && t.files?.[0]) { cfLerFoto(t.files[0]); t.value = ""; }
    else if (t.closest("#cf-res") && t.name === "cap") { const f = t.form; f.querySelector("[data-cf-sem-cap]").hidden = t.checked; f.querySelector("[data-cf-com-cap]").hidden = !t.checked; }
    else if (t.closest(".cf-rx") && t.name === "rx") t.closest(".cf-rx").querySelectorAll("label").forEach((x) => x.classList.toggle("on", x.contains(t)));
    else if (t.closest("#cf-timer-form") && t.name === "tipo") { S.cf.timer = { ...(S.cf.timer || {}), tipo: t.value }; save(); render(); }
  });
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-cf-bench],[data-cf-pr-apagar],[data-cf-escrever],[data-cf-escrever-ontem],[data-cf-gerar],[data-cf-editar],[data-cf-trocar],[data-cf-timer],[data-cf-parar],[data-cf-volta],[data-cf-mais-parte],[data-cf-tirar-parte],[data-cf-cancelar-edit],[data-cf-reabrir],[data-cf-wod-lb]");
    if (!t) return;
    const ds = t.dataset, k = /^#\/cf\/(\d{4}-\d{2}-\d{2})/.exec(location.hash)?.[1] || hojeKey;
    if (ds.cfBench) {
      const b = CF_BENCH.find((x) => x.titulo === ds.cfBench), l = cfLog();
      if (!b) return;
      if (l?.wod && cfNome(l.wod.titulo) !== cfNome(b.titulo) && !confirm(`Trocar o WOD de hoje (${l.wod.titulo}) por ${b.titulo}?`)) return;
      cfSalvarWod(JSON.parse(JSON.stringify(b.wod))); toast(`${b.titulo} é o WOD de hoje. Bora! 🔥`); location.hash = "#/cf"; return;
    }
    if (ds.cfPrApagar) { if (!confirm("Apagar este registro?")) return; S.cf.prs = (S.cf.prs || []).filter((x) => x.id !== ds.cfPrApagar); S.cf.prsEm = Date.now(); save(); render(); return; }
    if (t.hasAttribute("data-cf-escrever")) { cfEdit = { k, titulo: "", partes: [cfParteVazia("Força", "forca"), cfParteVazia("WOD", "for_time")], pontuado: 1 }; render(); }
    else if (t.hasAttribute("data-cf-escrever-ontem")) { cfEdit = { k: ontemKey, titulo: "", partes: [cfParteVazia("Força", "forca"), cfParteVazia("WOD", "for_time")], pontuado: 1 }; render(); }
    else if (t.hasAttribute("data-cf-gerar")) {
      const pedido = prompt("O que você quer hoje? (tempo, equipamento, foco)\nEx.: 30 min, só halteres e barra fixa, foco em pernas", S.cf.ultimoPedido || "");
      if (pedido === null) return;
      S.cf.ultimoPedido = pedido.slice(0, 300); cfGerar(pedido);
    }
    else if (t.hasAttribute("data-cf-editar")) { const l = cfLog(k); cfEdit = { k, ...JSON.parse(JSON.stringify(l.wod)) }; render(); }
    else if (t.hasAttribute("data-cf-trocar")) { if (!confirm("Trocar o WOD de hoje? O resultado anotado será apagado.")) return; delete S.cf.logs[hojeKey]; save(); render(); }
    else if (ds.cfTimer) cfTimerIniciar(Number(ds.cfTimer));
    else if (ds.cfParar) cfTimerParar(ds.cfParar === "1");
    else if (t.hasAttribute("data-cf-volta")) { if (cfTm && cfSeg() >= 0) { cfTm.voltas++; try { navigator.vibrate?.(40); } catch {} cfTick(); } }
    else if (t.hasAttribute("data-cf-mais-parte")) { cfGuardarEditor(); cfEdit.partes.push(cfParteVazia("Bloco", "livre")); cfEdit.k = k; render(); }
    else if (ds.cfTirarParte) { cfGuardarEditor(); cfEdit.partes.splice(Number(ds.cfTirarParte), 1); cfEdit.pontuado = Math.min(cfEdit.pontuado, cfEdit.partes.length - 1); cfEdit.k = k; render(); }
    else if (t.hasAttribute("data-cf-cancelar-edit")) { cfEdit = null; render(); }
    else if (ds.cfReabrir) { const l = cfLog(ds.cfReabrir); if (l) { l.done = false; save(); render(); } }
    else if (ds.cfWodLb) { S.cf.wodLbRx = ds.cfWodLb === "rx"; save(); render(); }
  });
  document.addEventListener("toggle", (e) => { const d = e.target; if (d.matches?.(".cf-pr")) S.cf.prAberto = d.open ? d.dataset.cfPrMov : S.cf.prAberto === d.dataset.cfPrMov ? null : S.cf.prAberto; }, true);
  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f.id === "cf-timer-form") {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)), n = (v, a, b, pad) => { const x = parseInt(v, 10); return Number.isFinite(x) ? Math.min(b, Math.max(a, x)) : pad; };
      const tipo = d.tipo || "for_time", c = { ...CF_TIMER_PADRAO, ...(S.cf.timer || {}), tipo };
      if (tipo === "for_time") c.cap = n(d.cap, 0, 180, 0);
      else if (tipo === "amrap") c.min = n(d.min, 1, 120, 12);
      else if (tipo === "emom") { c.emomMin = n(d.emomMin, 1, 120, 10); c.cada = n(d.cada, 1, 5, 1); }
      else Object.assign(c, { rodadas: n(d.rodadas, 1, 100, 8), trab: n(d.trab, 5, 600, 20), desc: n(d.desc, 0, 600, 10) });
      S.cf.timer = c; save();
      const base = { k: "avulso", i: -1, tipo };
      cfTimerComecar(tipo === "for_time" ? { ...base, total: c.cap * 60 } : tipo === "amrap" ? { ...base, total: c.min * 60 }
        : tipo === "emom" ? { ...base, total: c.emomMin * 60, cada: c.cada * 60 } : { ...base, trab: c.trab, desc: c.desc, n: c.rodadas });
      return;
    }
    if (f.id === "cf-pr-form") {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f)), kg = Number(String(d.kg).replace(",", "."));
      if (!d.mov?.trim() || !(kg > 0)) { toast("Preencha o movimento e a carga."); return; }
      const k = /^\d{4}-\d{2}-\d{2}$/.test(d.k) && d.k <= hojeKey ? d.k : hojeKey, reps = Number(d.reps) || 1;
      const antes = cfPrsPorMov().find((m) => m.mov && cfNome(m.mov) === cfNome(d.mov));
      const melhor = antes?.porReps.find((x) => x.reps === reps)?.kg || 0;
      cfAddPr(d.mov, reps, Math.min(500, kg), k); S.cf.ultimoMov = d.mov.trim(); S.cf.prAberto = cfNome(d.mov); save(); render();
      toast(melhor && kg > melhor ? `Novo PR! 🏆 ${d.mov.trim()} ${reps}RM: ${kgTxt(kg)} (+${fmtKg(kg - melhor)} kg)` : `PR salvo ✓ ${d.mov.trim()} ${reps}RM ${kgTxt(kg)}`, 4000);
      return;
    }
    if (f.id === "cf-edit") {
      e.preventDefault();
      const w = cfLerEditor(f), k = cfEdit.k;
      if (!w.partes.some((p) => p.movimentos.length)) { toast("Escreva pelo menos um movimento."); return; }
      cfSalvarWod(w, k); toast("WOD salvo ✓"); render();
    } else if (f.id === "cf-res") {
      e.preventDefault();
      const k = f.dataset.k, l = cfLog(k), d = Object.fromEntries(new FormData(f)), int = (v) => { const n = parseInt(v, 10); return n >= 0 ? n : undefined; };
      const p = l.wod.partes[l.wod.pontuado], res = { rx: d.rx !== "0", ...(d.notas?.trim() ? { notas: d.notas.trim().slice(0, 300) } : {}) };
      const escala = {};
      for (let i = 0; (p?.movimentos || [])[i]; i++) {
        const sub = String(d[`escala-sub-${i}`] || "").trim().slice(0, 40);
        if (d[`escala-${i}`] === "on" || sub) escala[i] = sub || "scaled";
      }
      if (Object.keys(escala).length) res.escala = escala;
      if (p.tipo === "for_time" && !d.cap) {
        const m = String(d.tempo || "").trim().match(/^(\d{1,3})(?::(\d{1,2}))?$/);
        if (!m) { toast("Escreva o tempo como mm:ss (ex.: 7:42)."); return; }
        res.tempo = m[2] != null ? Number(m[1]) * 60 + Number(m[2]) : Number(m[1]) * 60; res.cap = false;
      } else if (p.tipo === "for_time" || p.tipo === "amrap") { Object.assign(res, { voltas: int(d.voltas) ?? 0, reps: int(d.reps) ?? 0 }); if (p.tipo === "for_time") res.cap = true; }
      else if (d.texto?.trim()) res.texto = d.texto.trim().slice(0, 80);
      const cargas = Object.fromEntries(Object.entries(d).filter(([n, v]) => n.startsWith("carga-") && Number(v) > 0).map(([n, v]) => [n.slice(6), Math.min(500, Number(v))]));
      if (Object.keys(cargas).length) {
        res.cargas = cargas;
        // A carga do bloco de força vira um registro de PR do 1º movimento (quando o esquema diz as repetições)
        for (const [i, kg] of Object.entries(cargas)) {
          const pf = l.wod.partes[i], mov = pf?.movimentos[0]?.nome, reps = pf && cfRepsForca(pf);
          if (!mov || !reps || l.res?.cargas?.[i] === kg) continue;
          S.cf.prs = (S.cf.prs || []).filter((x) => !(x.origem === "wod" && x.k === k && cfNome(x.mov) === cfNome(mov)));
          cfAddPr(mov, reps, kg, k, "wod");
        }
      }
      const era = l.done;
      l.res = res; l.done = true; save(); render();
      const ant = cfAnteriores(l.wod.titulo, k).filter((x) => x.val), v = cfValor(l);
      const pr = v && ant.length && v.v > Math.max(...ant.map((x) => x.val.v));
      const bench = CF_BENCH.some((b) => cfNome(b.titulo) === cfNome(l.wod.titulo));
      if (pr && v && bench) {
        const rxLbl = cfResRx(l) ? " RX" : " Scaled";
        autoPost(`cfbench:${cfNome(l.wod.titulo)}:${k}`, `🏆 Novo recorde em ${l.wod.titulo}: ${v.txt}${rxLbl}`);
      }
      const analise = cfAnalise(l, k);
      if (!era) {
        const msg = analise.msgs[0] || (pr && v ? `Novo recorde no ${l.wod.titulo}! 🏆 ${v.txt}` : `WOD concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`);
        toast(msg, 4500);
        if (k === hojeKey) convidarPost();
      } else toast(analise.msgs[0] || "Resultado atualizado ✓");
    }
  });

  document.addEventListener("click", (e) => {
    const an = e.target.closest("[data-ia-anim]");
    if (an) {
      const v = document.createElement("video");
      Object.assign(v, { src: `assets/anim/${an.dataset.iaAnim}.mp4`, poster: `assets/anim/${an.dataset.iaAnim}.jpg`, autoplay: true, loop: true, muted: true, playsInline: true, controls: true });
      v.className = "hx-anim-video"; v.setAttribute("playsinline", ""); v.setAttribute("muted", "");
      an.replaceWith(v); v.play?.().catch(() => {});
      return;
    }
    const t = e.target.closest("[data-ia-chat],[data-ia-play],[data-ia-del],[data-ia-hoje],[data-hiper-pronto-hoje],[data-ia-concluir],[data-ia-ask],[data-ia-revisar],[data-ia-checkin],[data-ia-perguntar],[data-ia-refazer],[data-ia-desfazer],[data-ia-sem],[data-ia-cron],[data-ia-parar],[data-ia-cancelar]");
    if (!t) return;
    const ds = t.dataset, card = t.closest(".ex.hx"), pk = ds.pk || card?.dataset.pk;
    if (ds.iaChat) { e.preventDefault(); iaIniciarChat(ds.iaChat); }
    else if (ds.iaPlay) {
      const c = exDe(pk, ds.iaPlay);
      t.closest(".hx-video").innerHTML = `<div class="video-frame hx-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(c.yt)}?rel=0&playsinline=1&autoplay=1" title="${esc(c.nome)}: execução"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
        <a class="lnk-btn" href="https://www.youtube.com/watch?v=${encodeURIComponent(c.yt)}" target="_blank" rel="noopener">Não carregou? Abrir no YouTube</a>`;
    } else if (ds.iaDel !== undefined) {
      const id = card.dataset.hxEx, l = iaLogHoje(pk);
      if (!l?.sets[id]) return;
      l.sets[id].splice(Number(ds.iaDel), 1); save(); iaRefazerCard(pk, id);
    } else if (ds.iaCron) iaTimerIniciar(pk, ds.iaCron, "ex", Number(ds.alvo) || 0);
    else if (t.hasAttribute("data-ia-parar")) {
      if (!iaTm) return;
      const { pk: p, id } = iaTm, s = iaSeg();
      iaTm = null; clearInterval(iaTmId);
      if (s < 1) { iaRefazerCard(p, id); return; }
      iaSalvarSerie(p, id, { r: s });
    } else if (t.hasAttribute("data-ia-cancelar")) iaTimerParar();
    else if (ds.hiperProntoHoje) {
      const id = ds.hiperProntoHoje, hp = "hiper";
      if (!circuitoDe(id)) return;
      S[hp] = S[hp] || { logs: {} };
      if (Object.values(iaLogHoje(hp)?.sets || {}).some((s) => s.length) && !confirm("Você já anotou séries hoje em outro treino. Trocar para este circuito? (as séries de hoje serão apagadas)")) return;
      S[hp].logs[hojeKey] = { d: hojeDia, w: Math.max(0, iaSemana(hp)), pronto: id, sets: {}, done: false };
      save(); render(); toast("Circuito de hoje definido! 💪");
    } else if (ds.iaHoje !== undefined) {
      const d = Number(ds.iaHoje), w = Number(ds.w || 0);
      if (Object.values(iaLogHoje(pk)?.sets || {}).some((s) => s.length) && !confirm("Você já anotou séries hoje em outro treino. Trocar para este? (as séries de hoje serão apagadas)")) return;
      S[pk].logs[hojeKey] = { d, w, sets: {}, done: false }; save(); render(); toast("Treino de hoje trocado.");
    } else if (ds.iaConcluir) {
      const pk2 = ds.iaConcluir, l = iaGarantirLog(pk2);
      if (l.done) { l.done = false; save(); render(); }
      else perguntarQuandoTreino((k) => {
        if (k === hojeKey) { l.done = true; save(); render(); toast(`Treino concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`); convidarPost(); }
        else if (moverLogParaOntem(S[pk2].logs)) { save(); conferirXp(false, `${IA[pk2].nome} · ontem`); render(); toast(`Treino lançado ontem (${ddmm(ontemKey)}) ✓ séries na data certa`); }
        else toast(`Esse treino já estava lançado ontem (${ddmm(ontemKey)}); não dupliquei.`);
      });
    } else if (ds.iaAsk) openChat(`Como executar corretamente o ${exDe(pk, ds.iaAsk)?.nome || ds.iaAsk}? Quais os erros comuns${IA[pk]?.carga ? " e que carga eu deveria usar hoje" : " e como deixar mais fácil ou mais difícil"}?`);
    else if (ds.iaRevisar) iaRevisar(ds.iaRevisar);
    else if (ds.iaCheckin) iaCheckin(ds.iaCheckin);
    else if (ds.iaPerguntar) openChat(`Como está minha evolução no ${IA[ds.iaPerguntar].nome}? O que devo focar nos próximos treinos?`);
    else if (ds.iaRefazer) {
      if (!confirm("Refazer a entrevista? Seu treino atual continua até você montar o novo.")) return;
      iaIniciarChat(ds.iaRefazer, true);
    } else if (ds.iaDesfazer) {
      const p = ds.iaDesfazer;
      if (!confirm("Voltar ao plano anterior à última revisão?")) return;
      S[p].plano = S[p].anterior; S[p].anterior = null; S[p].atualizado = Date.now();
      iaMsg(p, "Voltamos ao plano anterior. Quando quiser, peça outra revisão.", "plano"); save(); render();
    } else if (ds.iaSem !== undefined) { iaSemSel[pk] = Number(ds.iaSem); render(); }
  });
  document.addEventListener("submit", (ev) => {
    const f = ev.target;
    if (!f.matches("[data-ia-add]")) return;
    ev.preventDefault();
    const pk = f.dataset.pk, id = f.dataset.iaAdd, r = parseInt(f.elements.r.value, 10), kg = f.elements.kg ? Number(String(f.elements.kg.value).replace(",", ".")) || 0 : 0;
    if (!(r > 0 && r < 1000) || kg < 0 || kg > 999) { toast("Confira os números da série."); return; }
    if (iaTm?.pk === pk && iaTm.id === id && iaTm.tipo === "ex") { iaTm = null; clearInterval(iaTmId); }
    iaSalvarSerie(pk, id, { ...(kg ? { kg: Math.round(kg * 10) / 10 } : {}), r });
  });


  /* ==========================================================
     Nutrição: metas estimadas (calorias, macros, água), registro de água, lembrete por notificação push
     (/api/agua + sw.js) e a Nutri AI, que usa o mesmo chat do Coach com outro papel.
     S.nutri = { sexo, objetivo, atividade, refeicoes, treinoHora, restricoes, preferencias }
     S.agua = { "AAAA-MM-DD": [{ t: "HH:MM", ml }] }   S.aguaLembrete = { on, intervalo, ml, ini, fim, push }
     ========================================================== */
  const NUTRI_OBJ = ["Perder gordura", "Manter o peso", "Ganhar massa muscular"];
  const NUTRI_ATIV = [["auto", "Automático (pelos meus treinos)"], ["1.2", "Sedentário"], ["1.375", "Leve: 1 a 3 treinos por semana"], ["1.55", "Moderado: 3 a 5 treinos por semana"], ["1.725", "Ativo: 6 ou 7 treinos por semana"], ["1.9", "Muito ativo: trabalho físico ou 2 treinos por dia"]];
  const GUIA = window.FITAI_GUIA || null;
  const nutriSexo = () => S.nutri?.sexo || S.hiper?.perfil?.sexo || S.c21?.perfil?.sexo || "";
  const treinos14 = () => linhasLocais().filter((r) => r.concluido && r.data > keyOf(addDays(hoje, -14))).length;
  // Estimativas do Guia de Alimentação: TMB (Harris-Benedict) × fator de atividade; déficit de 15% ou superávit de 10%;
  // proteína 2,0 g/kg (emagrecer), 2,2 (hipertrofia) ou 1,8 (manter); gordura 0,9 g/kg (mín. 20% das calorias); carboidrato completa
  function nutriMetas() {
    const N = S.nutri || {}, peso = Number(String(S.perfil.peso).replace(",", ".")), alt = Number(S.perfil.altura), idade = Number(S.perfil.idade);
    const treinoHoje = feito(hojeKey) || parcial(hojeKey);
    const agua = Math.round(((peso > 0 ? peso * 35 : 2500) + (treinoHoje ? 500 : 0)) / 50) * 50;
    if (!(peso > 0 && alt > 0 && idade > 0)) return { falta: true, agua };
    const sx = norm(nutriSexo());
    const tmbH = 88.36 + 13.4 * peso + 4.8 * alt - 5.7 * idade, tmbM = 447.6 + 9.2 * peso + 3.1 * alt - 4.3 * idade;
    const tmb = Math.round(sx.startsWith("masc") ? tmbH : sx.startsWith("fem") ? tmbM : (tmbH + tmbM) / 2);
    const semana = treinos14() / 2, fator = N.atividade && N.atividade !== "auto" ? Number(N.atividade) : semana >= 6 ? 1.725 : semana >= 3 ? 1.55 : semana >= 1 ? 1.375 : 1.2;
    const gasto = Math.round(tmb * fator), obj = N.objetivo || "Manter o peso";
    const minimo = Math.round(Math.max(tmb * 1.1, sx.startsWith("fem") ? 1300 : 1500)); // nunca abaixo disso
    const kcal = Math.round(Math.max(minimo, obj === "Perder gordura" ? gasto * 0.85 : obj === "Ganhar massa muscular" ? gasto * 1.1 : gasto) / 10) * 10;
    const prot = Math.round(peso * (obj === "Perder gordura" ? 2 : obj === "Ganhar massa muscular" ? 2.2 : 1.8));
    const gord = Math.round(Math.max(peso * 0.9, (kcal * 0.2) / 9)), carb = Math.max(0, Math.round((kcal - prot * 4 - gord * 9) / 4));
    return { tmb, fator, gasto, kcal, minimo, prot, gord, carb, agua, obj };
  }
  const aguaHoje = () => soma((S.agua?.[hojeKey] || []).map((x) => x.ml || 0));
  // Minha água por dia, no mesmo formato da tabela "agua" do Supabase
  const aguaLinhas = () => Object.entries(S.agua || {}).map(([data, l]) => ({ data, ml: soma(l.map((x) => x.ml || 0)), meta: S.aguaMeta?.[data] || nutriMetas().agua })).filter((r) => r.ml > 0);
  const fmtL = (ml) => `${(ml / 1000).toFixed(ml % 1000 ? 1 : 0).replace(".", ",")} L`;
  function aguaAdd(ml) {
    S.agua = S.agua || {};
    const d = new Date();
    (S.agua[hojeKey] = S.agua[hojeKey] || []).push({ t: `${pad(d.getHours())}:${pad(d.getMinutes())}`, ml });
    S.aguaMeta = { ...(S.aguaMeta || {}), [hojeKey]: nutriMetas().agua };
    for (const k of Object.keys(S.agua)) if (k < keyOf(addDays(hoje, -120))) { delete S.agua[k]; delete S.aguaMeta?.[k]; } // guarda 120 dias
    save();
    aguaAvisarServidor("bebeu");
    const meta = nutriMetas().agua, tot = aguaHoje();
    toast(tot >= meta && tot - ml < meta ? `Meta de água batida! 💧 ${fmtL(tot)}` : `+${ml} ml 💧 ${fmtL(tot)} de ${fmtL(meta)}`);
    if (uid && G.grupos?.length) G.carregadoEm = 0; // o ranking de água da guilda atualiza na próxima visita
  }

  /* ---------- Stamina: a água vira uma barra que cai ao longo do dia e sobe quando a pessoa bebe ----------
     Acorda com 70%. Do início ao fim da janela do lembrete (padrão 8h às 22h) gasta o equivalente à meta de água do dia;
     um "tanque" de 50% da meta enche a barra (meta 3 L: cada 300 ml devolve 20%). Antes de treinar, 300 ml no dia. */
  const STAMINA_TREINO = 300;
  const minDe = (hm) => { const [h, m] = String(hm || "0:0").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
  function staminaJanela() { const L = { ini: "08:00", fim: "22:00", ...(S.aguaLembrete || {}) }; let a = minDe(L.ini), b = minDe(L.fim); if (b - a < 360) { a = 480; b = 1320; } return [a, b]; }
  // Simula o dia: drinks com horário (os meus) ou só o total (de outra pessoa, como se bebesse no ritmo certo)
  function staminaDe(drinks, meta, agora = new Date()) {
    const [ini, fim] = staminaJanela(), tanque = Math.max(800, 0.5 * (meta || 2500)), queda = 100 / ((0.5 * (fim - ini)) / 60) / 60; // % por minuto
    const now = agora.getHours() * 60 + agora.getMinutes(), gasto = (a, b) => Math.max(0, Math.min(b, fim) - Math.max(a, ini)) * queda;
    let v = 70, t = 0;
    for (const d of [...drinks].filter((x) => x.min <= now).sort((x, y) => x.min - y.min)) { v = Math.max(0, v - gasto(t, d.min)); v = Math.min(100, v + (d.ml / tanque) * 100); t = d.min; }
    return Math.round(Math.max(0, v - gasto(t, now)));
  }
  const minhaStamina = () => staminaDe((S.agua?.[hojeKey] || []).map((x) => ({ min: minDe(x.t), ml: x.ml || 0 })), nutriMetas().agua);
  // Outra pessoa: só sabemos o total do dia. Conta como se tivesse bebido no ritmo (70% + o que bebeu além do esperado até agora).
  function staminaTotal(ml, meta) {
    const [ini, fim] = staminaJanela(), d = new Date(), now = d.getHours() * 60 + d.getMinutes(), M = meta || 2500;
    const esperado = M * Math.max(0, Math.min(1, (now - ini) / (fim - ini)));
    return Math.round(Math.max(0, Math.min(100, 70 + ((ml - esperado) / Math.max(800, 0.5 * M)) * 100)));
  }
  const staminaCor = (v) => (v >= 60 ? "alta" : v >= 30 ? "media" : "baixa");
  function staminaHome() {
    const v = minhaStamina(), tot = aguaHoje(), meta = nutriMetas().agua, falta = tot < STAMINA_TREINO;
    return `<div class="stamina ${staminaCor(v)}">
      <div class="st-topo"><span class="st-ic">⚡</span><div><strong>Stamina ${v}%</strong><small>${falta ? `Beba ${STAMINA_TREINO - tot} ml para liberar o treino` : v < 30 ? "Exausto! Beba água para recuperar" : v < 60 ? "Cansando… um copo d'água recupera" : "Energia cheia para treinar"}</small></div>
        <button class="btn btn-blue" data-agua="300">+300 ml</button></div>
      <span class="st-bar"><i style="width:${v}%"></i></span>
      <small class="st-pe">💧 ${fmtL(tot)} de ${fmtL(meta)} hoje · cai ao longo do dia, sobe quando você bebe${S.aguaLembrete?.on ? "" : ` · <a href="#/nutricao" class="lnk">lembrete</a>`}</small>
    </div>`;
  }
  /* ---------- HP: cai ao longo do dia e sobe com as missões do dia ----------
     Acorda com 80%. Na janela do dia (a mesma da água) perde 6% por hora. Cada treino concluído: +30% e 4 horas de
     proteção (não cai). Dois treinos com até 2 horas entre eles: Modo Lendário (HP cheio e sem queda até o fim do dia).
     Cada outra missão do dia cumprida: +15%. Os horários dos treinos ficam em S.hpTreinos[dia]. */
  const HP_QUEDA = 6 / 60, HP_TREINO = 30, HP_MISSAO = 15, HP_PROTECAO = 240, HP_COMBO = 120;
  function hpTreinosHoje() { try { return feitas(linhasLocais()).filter((r) => r.data === hojeKey).length; } catch { return 0; } }
  function hpRegistrarTreinos() {
    const n = hpTreinosHoje(), l = (S.hpTreinos = S.hpTreinos || {})[hojeKey] || [];
    if (n <= l.length) return;
    const d = new Date(), agora = d.getHours() * 60 + d.getMinutes();
    S.hpTreinos[hojeKey] = [...l, ...Array(n - l.length).fill(agora)];
    for (const k of Object.keys(S.hpTreinos)) if (k < keyOf(addDays(hoje, -7))) delete S.hpTreinos[k];
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
    const e = hpEstado();
    if (e.lendario && !l.some((t, i) => i > 0 && t - l[i - 1] <= HP_COMBO)) setTimeout(() => dlgGami(`<div class="hp-dlg"><p class="gami-k">Dois treinos seguidos</p><h2>✨ Modo Lendário</h2><span class="hbar hp lendario"><i style="width:100%"></i></span><p class="note">HP cheio e sem queda até o fim do dia. Lenda!</p></div>`, "Bora!"), 900);
    else if (l.length < n) toast(`❤️ +${HP_TREINO}% de HP e ${HP_PROTECAO / 60}h de proteção`, 2800);
    if (location.hash.startsWith("#/home") || !location.hash) { if (document.getElementById("chat-input")?.offsetParent) hpPend = true; else render(); } // com o Sensei aberto, atualiza ao fechar
  }
  let hpPend = false;
  function hpEstado(agora = new Date()) {
    const [ini, fim] = staminaJanela(), now = agora.getHours() * 60 + agora.getMinutes();
    const ts = [...((S.hpTreinos || {})[hojeKey] || [])].filter((t) => t <= now).sort((a, b) => a - b);
    const lendario = ts.some((t, i) => i > 0 && t - ts[i - 1] <= HP_COMBO);
    const cai = (a, b) => Math.max(0, Math.min(b, fim) - Math.max(a, ini)) * HP_QUEDA;
    let v = 80, t = 0, protegeAte = -1;
    for (const x of ts) { v = Math.max(0, v - cai(Math.max(t, protegeAte), x)); v = Math.min(100, v + HP_TREINO); protegeAte = Math.max(protegeAte, x + HP_PROTECAO); t = x; }
    v = Math.max(0, v - cai(Math.max(t, protegeAte), Math.max(now, Math.max(t, protegeAte))));
    let extra = 0; try { extra = missoesDe(hojeKey).filter((m) => m.ok && m.id !== "treino" && m.id !== "minutos" && m.id !== "series").length * HP_MISSAO + senseiMissaoDe(hojeKey).filter((m) => m.ok).length * 4; } catch {}
    v = Math.min(100, v + extra);
    if (lendario) v = 100;
    const protegido = !lendario && protegeAte > now ? protegeAte - now : 0;
    return { v: Math.round(v), lendario, protegido, treinos: ts.length };
  }
  function hudBarras(n) {
    const hp = hpEstado(), st = minhaStamina();
    const prot = hp.lendario ? "✨ Lendário" : hp.protegido ? `🛡️ ${Math.floor(hp.protegido / 60)}h${String(hp.protegido % 60).padStart(2, "0")}` : "";
    return `<button type="button" class="hud" data-hud-info aria-label="HP ${hp.v}%, Stamina ${st}%, XP ${n.pct}%">
      <span class="hud-l"><b>HP</b><span class="hbar hp${hp.lendario ? " lendario" : hp.v < 30 ? " baixo" : ""}"><i style="width:${hp.v}%"></i></span><em>${prot || `${hp.v}%`}</em></span>
      <span class="hud-l"><b>ST</b><span class="hbar st${st < 30 ? " baixo" : ""}"><i style="width:${st}%"></i></span><em>${st}%</em></span>
      <span class="hud-l"><b>XP</b><span class="hbar xp"><i style="width:${n.pct}%"></i></span><em>${n.pct}%</em></span>
    </button>`;
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-hud-info]")) return;
    const hp = hpEstado(), st = minhaStamina(), n = meuNivel();
    dlgGami(`<div class="hp-dlg"><p class="gami-k">Seu herói</p>
      <div class="hud-info"><b>❤️ HP ${hp.v}%</b><span class="hbar hp${hp.lendario ? " lendario" : ""}"><i style="width:${hp.v}%"></i></span>
        <small>Cai ao longo do dia e sobe com as missões. Treino concluído: +${HP_TREINO}% e ${HP_PROTECAO / 60}h sem queda. Dois treinos com até 2h de intervalo: <b>Modo Lendário</b>, HP cheio até o fim do dia.${hp.lendario ? " <b>Você está no Modo Lendário!</b>" : hp.protegido ? ` Protegido por mais ${Math.floor(hp.protegido / 60)}h${String(hp.protegido % 60).padStart(2, "0")}.` : ""}</small></div>
      <div class="hud-info"><b>💧 Stamina ${st}%</b><span class="hbar st"><i style="width:${st}%"></i></span>
        <small>É a sua água: cai ao longo do dia e sobe quando você bebe. Antes de treinar, 300 ml.</small></div>
      <div class="hud-info"><b>⭐ XP ${n.xp.toLocaleString("pt-BR")} / ${n.fim.toLocaleString("pt-BR")}</b><span class="hbar xp"><i style="width:${n.pct}%"></i></span>
        <small>Faltam ${(n.fim - n.xp).toLocaleString("pt-BR")} XP para o nível ${n.nivel + 1}.</small></div></div>`, "Entendi");
  });
  // Atalho de água logo acima da Energia do dia
  function aguaRapida() {
    const tot = aguaHoje(), meta = nutriMetas().agua, st = minhaStamina(), falta = tot < STAMINA_TREINO;
    return `<div class="ac-card agua-rapida${falta ? " falta" : ""}"><span class="ar-ic">💧</span>
      <div><b>${fmtL(tot)} de ${fmtL(meta)}</b><small>${falta ? `Beba ${STAMINA_TREINO - tot} ml para liberar o treino` : `Stamina ${st}%${st < 30 ? " · beba água para recuperar" : ""}`}</small></div>
      <button class="btn btn-outline" data-agua="200">+200</button><button class="btn btn-blue" data-agua="300">+300 ml</button></div>`;
  }
  // Antes de treinar: pelo menos 300 ml no dia
  let staminaPend = null;
  function staminaPedir(refazer) {
    staminaPend = refazer;
    const v = minhaStamina();
    dlgGami(`<div class="st-dlg"><p class="gami-k">Stamina baixa</p><h2>⚡ ${v}%</h2><span class="st-bar ${staminaCor(v)}"><i style="width:${v}%"></i></span>
      <p class="note">Antes de treinar, beba pelo menos <b>300 ml</b> de água. Recupera a stamina e o corpo agradece.</p>
      <button type="button" class="btn btn-blue" data-st-bebi>💧 Bebi 300 ml, bora!</button></div>`, "Agora não");
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-st-bebi]")) { document.getElementById("gami-dlg")?.close(); aguaAdd(300); const f = staminaPend; staminaPend = null; if (f) setTimeout(f, 60); return; }
    if (ENXUTO) return; // modo enxuto: a água é só uma missão, não trava o treino
    if (aguaHoje() >= STAMINA_TREINO) return;
    const ini = e.target.closest("#iniciar, [data-vt-toggle], a[data-stamina]");
    if (!ini) return;
    if (ini.id === "iniciar" && (timer.ativo || timer.seg)) return; // já começou: pausar/continuar não pede
    if (ini.hasAttribute("data-vt-toggle") && /pausar|continuar|\d:\d/i.test(ini.textContent)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const href = ini.getAttribute("href"), id = ini.id, vt = ini.getAttribute("data-vt-toggle");
    staminaPedir(() => { if (href) location.hash = href; else if (id) document.getElementById(id)?.click(); else if (vt != null) document.querySelector(`[data-vt-toggle="${vt}"]`)?.click(); });
  }, true);

  /* ---------- Lembrete de água (push) ---------- */
  const pushOk = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  const b64u8 = (b) => { const s = atob((b + "=".repeat((4 - (b.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(s, (c) => c.charCodeAt(0)); };
  async function aguaAssinatura(criar) {
    const reg = await navigator.serviceWorker.register("sw.js");
    await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub && criar) {
      const { chave } = await fetch("/api/agua").then((r) => r.json());
      try { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u8(chave) }); }
      catch { const velha = await reg.pushManager.getSubscription(); if (velha) await velha.unsubscribe(); sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u8(chave) }); }
    }
    return sub;
  }
  async function aguaAvisarServidor(acao) {
    if (!S.aguaLembrete?.on || !S.aguaLembrete.push || !pushOk()) return;
    try { const sub = await aguaAssinatura(false); if (sub) await fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ acao, endpoint: sub.endpoint }) }); } catch {}
  }
  async function aguaLigar(cfg, testar = true) {
    const L = { intervalo: 60, ml: 300, ini: "08:00", fim: "22:00", ...(S.aguaLembrete || {}), ...cfg, on: true };
    if (L.canal === "telegram") {
      try {
        const r = await tgApi("agua", { on: true, ml: L.ml, intervalo: L.intervalo, ini: L.ini, fim: L.fim, testar });
        if (!r) throw new Error("tg");
        if (S.aguaLembrete?.push) await aguaPushCancelar(); // não recebe os dois avisos
        L.push = false; S.aguaLembrete = L; save(); render(); tgSincronizar(true);
        toast(`Lembrete no Telegram: ${L.ml} ml a cada ${L.intervalo} min, das ${L.ini} às ${L.fim}. 💧`, 4500);
      } catch { toast("Não consegui ligar o lembrete no Telegram agora."); }
      return;
    }
    if (S.aguaLembrete?.canal === "telegram" && S.aguaLembrete.on) tgApi("agua", { on: false }).catch(() => {});
    if (!pushOk()) {
      L.push = false; S.aguaLembrete = L; save(); render();
      toast(/iphone|ipad/i.test(navigator.userAgent) ? "No iPhone, adicione o Nexus Quest à tela de início (Compartilhar → Adicionar à Tela de Início) para receber notificações. Por enquanto aviso só com o app aberto." : "Este navegador não recebe notificações. Vou avisar enquanto o app estiver aberto.", 6000);
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") { toast("Sem permissão de notificação. Libere nas configurações do navegador para este site.", 5000); return; }
    try {
      const sub = await aguaAssinatura(true);
      const tk = await tokenSB().catch(() => null);
      const r = await fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json", ...(tk ? { authorization: `Bearer ${tk}` } : {}) },
        body: JSON.stringify({ acao: "assinar", assinatura: sub.toJSON(), intervalo: L.intervalo, ml: L.ml, ini: L.ini, fim: L.fim, tz: -new Date().getTimezoneOffset() }) });
      if (!r.ok) throw new Error(String(r.status));
      L.push = true; S.aguaLembrete = L; save(); render();
      if (testar) fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ acao: "testar", endpoint: sub.endpoint }) });
      toast(`Lembrete ligado: ${L.ml} ml a cada ${L.intervalo} min, das ${L.ini} às ${L.fim}. 💧`, 4500);
    } catch (e) { toast("Não consegui ligar o lembrete agora. Tente de novo."); }
  }
  async function aguaPushCancelar() {
    try { if (pushOk()) { const sub = await aguaAssinatura(false); if (sub) { await fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ acao: "cancelar", endpoint: sub.endpoint }) }); if (!S.avisosPush) await sub.unsubscribe(); } } } catch {}
  }
  /* ---------- Avisos no celular (convite de dupla, aviso do dono): a mesma notificação do lembrete de água, sem a água ---------- */
  const avisosLigados = () => pushOk() && Notification.permission === "granted" && !!S.avisosPush;
  async function avisosLigar(pedir = false) {
    if (!uid || !pushOk()) return false;
    try {
      if (Notification.permission === "default" && pedir) await Notification.requestPermission();
      if (Notification.permission !== "granted") { if (pedir) toast("As notificações estão bloqueadas neste aparelho. Libere nas configurações do navegador.", 5000); return false; }
      const sub = await aguaAssinatura(true), tk = await tokenSB();
      if (!sub || !tk) return false;
      const r = await fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tk}` }, body: JSON.stringify({ acao: "avisos", assinatura: sub.toJSON(), tz: -new Date().getTimezoneOffset() }) });
      if (!r.ok) return false;
      S.avisosPush = true; S.pushUid = uid; save();
      if (pedir) toast("🔔 Pronto! Você recebe no celular quando te desafiarem.");
      return true;
    } catch { if (pedir) toast("Não consegui ligar os avisos agora."); return false; }
  }
  const avisosCard = () => (uid && pushOk() && !avisosLigados() ? `<button type="button" class="avisos-card" data-avisos-ligar><span>🔔</span><span><b>Avisos no celular</b><small>Saiba na hora quando alguém te desafiar para a dupla.</small></span><em>Ligar</em></button>` : "");
  document.addEventListener("click", (e) => { if (e.target.closest?.("[data-avisos-ligar]")) avisosLigar(true).then((ok) => ok && render()); });
  async function aguaDesligar() {
    if (S.aguaLembrete?.canal === "telegram") await tgApi("agua", { on: false }).catch(() => {});
    await aguaPushCancelar();
    S.aguaLembrete = { ...(S.aguaLembrete || {}), on: false }; save(); render(); toast("Lembrete de água desligado.");
  }
  // Sem push (iPhone fora da tela de início, navegador antigo): avisa enquanto o app está aberto
  let aguaUltimoAviso = "";
  setInterval(() => {
    const L = S.aguaLembrete;
    if (!L?.on || L.push || L.canal === "telegram") return;
    const d = new Date(), agora = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    if (agora < L.ini || agora >= L.fim) return;
    const ult = (S.agua?.[hojeKey] || []).slice(-1)[0]?.t || L.ini, [h, m] = ult.split(":").map(Number);
    if (d.getHours() * 60 + d.getMinutes() - (h * 60 + m) >= L.intervalo && aguaUltimoAviso !== agora.slice(0, 4)) {
      aguaUltimoAviso = agora.slice(0, 4); toast(`💧 Hora de beber água: ${L.ml} ml`, 6000);
      try { if (Notification.permission === "granted") new Notification("💧 Hora de beber água", { body: `Beba ${L.ml} ml agora.` }); } catch {}
    }
  }, 60000);
  // "Bebi" na notificação com o app aberto
  if ("serviceWorker" in navigator) navigator.serviceWorker.addEventListener("message", (e) => {
    if (e.data?.tipo === "ir" && /^#\/[\w/-]*$/.test(e.data.link || "")) { location.hash = e.data.link; return; }
    if (e.data?.tipo !== "agua") return;
    if (e.data.bebi) aguaAdd(Number(e.data.ml) || 300); else location.hash = "#/nutricao";
    if (location.hash.startsWith("#/nutricao")) render();
  });

  /* ---------- Tela ---------- */
  const NUTRI_AI = false; // Nutri AI (chat de nutrição) desligada por enquanto: ninguém estava usando. Para voltar, troque para true.
  const NUTRI_PERGUNTAS = ["O que comer antes do treino?", "O que comer depois do treino?", "Monte um cardápio para hoje", "Quanto de proteína eu preciso?", "Lanches práticos e baratos"];
  telas.nutricao = (p1, p2) => {
    setToolbar("nutricao");
    if (p1 === "bebi") { aguaAdd(Math.min(1000, Number(p2) || 300)); history.replaceState(null, "", "#/nutricao"); }
    const M = nutriMetas(), N = S.nutri || {}, L = { intervalo: 60, ml: 300, ini: "08:00", fim: "22:00", ...(S.aguaLembrete || {}) };
    const tot = aguaHoje(), pct = Math.min(100, Math.round((tot / M.agua) * 100)), copos = S.agua?.[hojeKey] || [];
    const sel = (nome, ops, v) => `<select name="${nome}">${ops.map(([val, txt]) => `<option value="${esc(val)}"${String(v ?? "") === String(val) ? " selected" : ""}>${esc(txt)}</option>`).join("")}</select>`;
    return `<section class="screen has-toolbar">
      <header class="header"><span class="logo-txt dark">Nexus Quest</span></header>
      <div class="section nutri">
        <div class="sec-head"><h2>Água de hoje</h2><span>${copos.length} ${copos.length === 1 ? "copo" : "copos"}</span></div>
        <div class="agua-card">
          <div class="agua-num"><strong>${fmtL(tot)}</strong><span>de ${fmtL(M.agua)}${feito(hojeKey) || parcial(hojeKey) ? " (dia de treino +0,5 L)" : ""}</span></div>
          <div class="progress"><div class="bar"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>
          <div class="agua-btns"><button class="btn btn-blue" data-agua="300">+ 300 ml</button><button class="btn btn-outline" data-agua="500">+ 500 ml</button>${copos.length ? `<button class="lnk-btn" data-agua-desfazer>Desfazer</button>` : ""}</div>
          ${copos.length ? `<p class="note agua-hist">${copos.slice(-8).map((c) => `${c.t} · ${c.ml} ml`).join("  ·  ")}</p>` : ""}
        </div>
      </div>
      <div class="section">
        <div class="sec-head"><h2>Lembrete de água</h2>${L.on ? `<span class="pill blue">Ligado</span>` : ""}</div>
        <form class="nutri-form" id="form-agua">
          <label>Beber<input name="ml" type="number" inputmode="numeric" min="50" max="1000" step="50" value="${L.ml}"> ml</label>
          <label>A cada ${sel("intervalo", [[30, "30 min"], [45, "45 min"], [60, "1 hora"], [90, "1h30"], [120, "2 horas"]], L.intervalo)}</label>
          <label>Das <input name="ini" type="time" value="${esc(L.ini)}"> às <input name="fim" type="time" value="${esc(L.fim)}"></label>
          ${S.tg?.ligado ? `<label>Avisar por ${sel("canal", [["push", "Notificação"], ["telegram", "Telegram"]], L.canal || "push")}</label>` : ""}
          <button class="btn btn-blue" type="submit">${L.on ? "Salvar lembrete" : L.canal === "telegram" && S.tg?.ligado ? "Ligar lembrete no Telegram" : "Ligar lembrete no celular"}</button>
          ${L.on ? `<button class="btn btn-outline" type="button" data-agua-desligar>Desligar lembrete</button>` : ""}
        </form>
        <p class="note">${L.on && L.canal === "telegram" ? "Os lembretes chegam no Telegram. Toque em <b>Bebi</b> na mensagem para anotar; a água entra aqui quando você abrir o app." : L.on && L.push ? "As notificações chegam mesmo com o app fechado. Toque em <b>Bebi</b> na notificação para anotar." : L.on ? "Este aparelho só recebe o aviso com o app aberto." : "O celular vai pedir permissão para mostrar notificações."}${/iphone|ipad/i.test(navigator.userAgent) ? " No iPhone, as notificações só funcionam com o Nexus Quest adicionado à tela de início." : ""}</p>
      </div>
      <div class="section">
        <div class="sec-head"><h2>Suas metas de hoje</h2><span>estimativa</span></div>
        ${M.falta ? `<div class="note-box"><p>Preencha <b>peso, altura e idade</b> no Perfil (ou abaixo) para eu calcular calorias e macros.</p></div>` : `
        <div class="macro-grid">
          <div class="macro"><strong>${M.kcal}</strong><span>kcal</span></div>
          <div class="macro"><strong>${M.prot} g</strong><span>proteína</span></div>
          <div class="macro"><strong>${M.carb} g</strong><span>carboidrato</span></div>
          <div class="macro"><strong>${M.gord} g</strong><span>gordura</span></div>
        </div>
        <p class="note">Objetivo: <b>${esc(M.obj)}</b>. Gasto estimado ${M.gasto} kcal/dia (metabolismo ${M.tmb} kcal × atividade ${String(M.fator).replace(".", ",")}), pelas fórmulas do Guia de Alimentação. São estimativas para orientar; para um plano individual, procure um nutricionista.</p>`}
      </div>
      ${GUIA ? guiaCardapio(M) : ""}
      ${!NUTRI_AI ? "" : `<div class="section">
        <div class="sec-head"><h2>Nutri AI</h2></div>
        <div class="note-box"><p><b>Sua nutricionista virtual.</b> Pergunte o que comer, quando e quanto. Ela usa suas metas, seus treinos e a água de hoje.</p>
          <button class="btn btn-blue" data-nutri-chat>Conversar com a Nutri AI</button></div>
        <div class="chips nutri-chips">${NUTRI_PERGUNTAS.map((q) => `<button type="button" class="chip" data-nutri-q="${esc(q)}">${esc(q)}</button>`).join("")}</div>
      </div>`}
      <div class="section">
        <div class="sec-head"><h2>Meu perfil alimentar</h2></div>
        <form class="nutri-form" id="form-nutri">
          <div class="row2">
            <label>Peso (kg)<input name="peso" inputmode="decimal" value="${esc(S.perfil.peso || "")}"></label>
            <label>Altura (cm)<input name="altura" inputmode="numeric" value="${esc(S.perfil.altura || "")}"></label>
            <label>Idade<input name="idade" inputmode="numeric" value="${esc(S.perfil.idade || "")}"></label>
            <label>Sexo${sel("sexo", [["", "—"], ["Masculino", "Masculino"], ["Feminino", "Feminino"], ["Prefiro não dizer", "Prefiro não dizer"]], nutriSexo())}</label>
          </div>
          <label>Objetivo${sel("objetivo", NUTRI_OBJ.map((o) => [o, o]), N.objetivo || "Manter o peso")}</label>
          <label>Atividade${sel("atividade", NUTRI_ATIV, N.atividade || "auto")}</label>
          <div class="row2">
            <label>Refeições por dia${sel("refeicoes", [["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], N.refeicoes || "4")}</label>
            <label>Horário do treino<input name="treinoHora" type="time" value="${esc(N.treinoHora || "")}"></label>
          </div>
          <label>Restrições e alergias<input name="restricoes" maxlength="200" placeholder="Ex.: lactose, vegetariano, nenhuma" value="${esc(N.restricoes || "")}"></label>
          <label>Preferências<input name="preferencias" maxlength="200" placeholder="Ex.: gosto de ovo, não gosto de peixe" value="${esc(N.preferencias || "")}"></label>
          <button class="btn btn-outline" type="submit">Salvar perfil alimentar</button>
        </form>
      </div></section>`;
  };

  /* ---------- Cardápio do Guia de Alimentação ---------- */
  let guiaModo = null; // "emagrecer" | "hipertrofia" (padrão: pelo objetivo)
  function guiaCardapio(M) {
    const modo = guiaModo || ((S.nutri?.objetivo || "") === "Ganhar massa muscular" ? "hipertrofia" : "emagrecer");
    return `<div class="section">
      <div class="sec-head"><h2>Cardápio do guia</h2></div>
      <nav class="seg seg-guia" aria-label="Cardápio"><button class="${modo === "emagrecer" ? "on" : ""}" data-guia="emagrecer">Emagrecimento</button><button class="${modo === "hipertrofia" ? "on" : ""}" data-guia="hipertrofia">Hipertrofia</button></nav>
      <div class="guia-refs">${GUIA.refeicoes.map((r, i) => `<details class="musc guia-ref"${i === 0 ? " open" : ""}><summary><span>🍽️ ${esc(r.nome)}</span></summary><ul>
        ${r[modo].map((o) => `<li><span>${esc(o.txt)}</span><small>${o.kcal} kcal · P ${o.p} g · C ${o.c} g · G ${o.g} g</small></li>`).join("")}</ul></details>`).join("")}</div>
      <details class="musc guia-ref"><summary><span>💡 Dicas e mitos do guia</span></summary><ul>${[...GUIA.dicas, ...GUIA.mitos].map((t) => `<li><span>${esc(t)}</span></li>`).join("")}</ul></details>
      ${M.falta ? "" : `<p class="note">Some as opções do dia até chegar perto de <b>${M.kcal} kcal</b> e <b>${M.prot} g de proteína</b>. Peça à Nutri AI para montar o seu dia com elas.</p>`}
    </div>`;
  }

  /* ---------- Contexto para a Nutri AI ---------- */
  function nutriBase() {
    const M = nutriMetas(), N = S.nutri || {};
    return [`# Perfil alimentar de ${primeiroNome()}`,
      `Peso ${S.perfil.peso || "?"} kg, altura ${S.perfil.altura || "?"} cm, idade ${S.perfil.idade || "?"}, sexo ${nutriSexo() || "não informado"}.`,
      `Objetivo: ${N.objetivo || "Manter o peso"}. Refeições por dia: ${N.refeicoes || "4"}. Horário do treino: ${N.treinoHora || "não informado"}.`,
      `Restrições/alergias: ${N.restricoes || "nenhuma informada"}. Preferências: ${N.preferencias || "nenhuma informada"}.`,
      M.falta ? "Metas: faltam peso, altura ou idade para calcular calorias; peça para preencher na aba Nutrição." :
        `Metas estimadas pelo app (fórmulas do Guia de Alimentação: Harris-Benedict × fator de atividade): metabolismo ${M.tmb} kcal, gasto ${M.gasto} kcal (atividade ${M.fator}), meta ${M.kcal} kcal/dia (mínimo seguro ${M.minimo} kcal), proteína ${M.prot} g, carboidrato ${M.carb} g, gordura ${M.gord} g.`,
      `Meta de água: ${M.agua} ml/dia. Lembrete de água: ${S.aguaLembrete?.on ? `ligado, ${S.aguaLembrete.ml} ml a cada ${S.aguaLembrete.intervalo} min` : "desligado"}.`,
      `Programa principal de treino: ${progDe(principal())?.nome || NOME_PROG}.${S.hiper?.perfil?.objetivo ? ` Objetivo na academia: ${S.hiper.perfil.objetivo}.` : ""}`].join("\n");
  }
  function nutriContexto() {
    const d7 = keyOf(addDays(hoje, -7)), rows = linhasLocais().filter((r) => r.data >= d7).sort((a, b) => a.data.localeCompare(b.data));
    const hojeRows = rows.filter((r) => r.data === hojeKey);
    return [`Hoje: ${DIAS[hojeDia]}, ${hojeKey}, ${pad(new Date().getHours())}:${pad(new Date().getMinutes())}.`,
      `Treino de hoje: ${hojeRows.length ? hojeRows.map((r) => `${r.titulo} (${r.concluido ? "feito" : "em andamento"}, ~${r.minutos} min)`).join("; ") : "nenhum registrado ainda"}.`,
      `Água hoje: ${aguaHoje()} ml (${(S.agua?.[hojeKey] || []).map((c) => c.t).join(", ") || "nada anotado"}).`,
      `Treinos dos últimos 7 dias:\n${rows.filter((r) => r.concluido).map((r) => `- ${r.data}: ${r.titulo}, ~${r.minutos} min`).join("\n") || "- nenhum"}`].join("\n");
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-agua],[data-agua-desfazer],[data-agua-desligar],[data-nutri-chat],[data-nutri-q],[data-guia]");
    if (!t) return;
    if (t.dataset.guia) { guiaModo = t.dataset.guia; render(); return; }
    if (t.dataset.agua) { aguaAdd(Number(t.dataset.agua)); render(); }
    else if (t.hasAttribute("data-agua-desfazer")) { (S.agua?.[hojeKey] || []).pop(); save(); render(); }
    else if (t.hasAttribute("data-agua-desligar")) aguaDesligar();
    else if (t.hasAttribute("data-nutri-chat")) { if (NUTRI_AI) openChat(null, "nutri"); }
    else if (t.dataset.nutriQ) openChat(t.dataset.nutriQ, "nutri");
  });
  document.addEventListener("submit", (ev) => {
    const f = ev.target;
    if (f.id === "form-agua") {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      if (!(d.ini && d.fim && d.ini !== d.fim)) { toast("Confira o horário do lembrete."); return; }
      aguaLigar({ ml: Math.min(1000, Math.max(50, Number(d.ml) || 300)), intervalo: Number(d.intervalo) || 60, ini: d.ini, fim: d.fim, canal: d.canal === "telegram" && S.tg?.ligado ? "telegram" : "push" }, !S.aguaLembrete?.on || S.aguaLembrete.canal !== d.canal);
    } else if (f.id === "form-nutri") {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(f)), num = (v) => String(v || "").trim().replace(",", ".").slice(0, 6);
      S.perfil = { ...S.perfil, peso: num(d.peso), altura: num(d.altura), idade: num(d.idade) };
      S.nutri = { ...(S.nutri || {}), sexo: d.sexo, objetivo: d.objetivo, atividade: d.atividade, refeicoes: d.refeicoes, treinoHora: d.treinoHora,
        restricoes: String(d.restricoes || "").slice(0, 200), preferencias: String(d.preferencias || "").slice(0, 200) };
      save(); render(); toast("Perfil alimentar salvo ✓");
    }
  });


  /* Tela de um programa em vídeo (#/chave, #/chave/semana, #/chave/semana/dia) */
  function telaVideo(p, p1, p2) {
    setToolbar("plano");
    const P = VP[p], total = P.semanas.length;
    if (p2 !== undefined) return telaVideoDia(p, Number(p1), Number(p2));
    const atual = insSemanaDe(p, hoje);
    const w = p1 !== undefined && P.semanas[p1] ? Number(p1) : insSemana[p] ?? Math.min(Math.max(atual, 0), total - 1);
    insSemana[p] = w;
    const status = !S[p].inicio ? `<p class="note week-note">Escolha em qual semana você está para o app montar o calendário e mostrar o treino do dia na tela inicial.</p>`
      : atual >= total ? `<p class="note week-note"><b>Programa concluído! 🏆</b> Quer recomeçar? Escolha a semana abaixo.</p>`
      : atual < 0 ? `<p class="note week-note">Seu ${esc(P.nome)} começa na segunda, ${ddmm(S[p].inicio)}.</p>` : "";
    return `<section class="screen has-toolbar">
      <div class="banner" style="--grad: linear-gradient(238.09deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.8) 100%)">
        <div class="banner-bg"><img class="plano-img" src="${A(P.banner || "banner-home.jpg")}" alt=""></div>
        <span class="logo-txt">Nexus Quest</span>
        <div class="plano-title"><span class="pill blue">${icon("goal.svg", 16)}${esc(P.selo || "")}</span><h1>${esc(P.nome)}</h1></div>
      </div>
      ${progSwitch(p)}
      <div class="week-tabs" role="tablist">
        ${P.semanas.map((s, i) => `<a role="tab" aria-selected="${i === w}" class="wtab${i === w ? " on" : ""}" href="#/${p}/${i}">
          <strong>Semana ${i + 1}${i === atual ? " •" : ""}</strong><span>${s.nome.split(" · ")[0]}</span></a>`).join("")}
      </div>
      ${status}
      <p class="note week-note">${P.nota}</p>
      <div class="list" style="padding-top:8px">${P.semanas[w].dias.map((_, d) => insCard(p, w, d)).join("")}</div>
      ${P.extra ? `<div class="section">
        <div class="sec-head"><h2>${esc(P.extraTitulo || "Extra")}</h2></div>
        ${insVideoCard(p, P.extra, null, false)}
      </div>` : ""}
      <div class="section">
        <div class="field">
          <span class="field-lbl">Em qual semana do ${esc(P.nome)} você está?</span>
          <div class="seg seg8" style="grid-template-columns:repeat(${total},1fr)">${P.semanas.map((_, i) => `<button class="${S[p].inicio && i === atual ? "on" : ""}" data-ins-semana="${i}" data-p="${p}">${i + 1}</button>`).join("")}</div>
        </div>
        ${S[p].inicio ? `<button class="btn btn-outline" id="ins-parar" data-p="${p}" style="margin-top:12px">Pausar ${esc(P.nome)}</button>` : ""}
      </div></section>`;
  }
  // Tela inicial: o treino de hoje do programa principal, quando ele é em vídeo
  const linkHojeVideo = (p) => { const h = insHoje(p); return h ? `#/${p}/${h.w}/${h.d}` : `#/${p}`; };
  function treinoHojeVideo(p) {
    const P = VP[p], h = insHoje(p), w = insSemanaDe(p, hoje);
    const head = `<div class="sec-head"><h2>Treino de Hoje</h2><a href="#/${p}${h ? `/${h.w}` : ""}">${esc(P.curto)}${h ? ` · Semana ${h.w + 1}` : ""}</a></div>`;
    if (h) return head + insCard(p, h.w, h.d);
    if (S[p].inicio && w < 0) return head + `<a class="emerg" href="#/${p}"><span>${icon("calendar-14.svg", 20)}</span><div><strong>Seu ${esc(P.nome)} começa na segunda, ${ddmm(S[p].inicio)}</strong><small>Toque para ver o calendário da semana 1</small></div></a>`;
    if (S[p].inicio) return head + `<a class="emerg" href="#/${p}"><span>${icon("flame.svg", 20)}</span><div><strong>${esc(P.nome)} concluído! 🏆</strong><small>Próximo passo do caminho: ${esc(proximoDe(p)?.nome || "repetir o programa")}</small></div></a>`;
    return head + `<a class="emerg" href="#/${p}"><span>${icon("flame.svg", 20)}</span><div><strong>${esc(P.nome)}</strong><small>Toque para escolher a semana e começar</small></div></a>`;
  }
  const proximoDe = (k) => { const i = TRILHA.findIndex((x) => x.k === k); return i >= 0 ? TRILHA[i + 1] || null : null; };
  // Tela inicial: o treino de hoje dos outros programas em vídeo em andamento (ou atalhos, se nenhum começou)
  function videoHome(excluir = null) {
    const ativos = VPROGS.filter((P) => S[P.k].inicio && P.k !== excluir && liberado(P.k));
    if (!ativos.length) return excluir ? "" : VPROGS.filter((P) => liberado(P.k)).map((P) => `<a class="emerg" href="#/${P.k}"><span>${icon("flame.svg", 20)}</span><div><strong>${esc(P.nome)}</strong><small>${esc(P.resumo || "Programa em vídeo · toque para começar")}</small></div></a>`).join("");
    return ativos.map((P) => {
      const h = insHoje(P.k);
      return h ? `<div class="sec-head" style="margin-top:8px"><h2>${esc(P.nome)}</h2><a href="#/${P.k}/${h.w}">Semana ${h.w + 1} · ${P.semanas[h.w].nome.split(" · ")[0]}</a></div>${insCard(P.k, h.w, h.d)}` : "";
    }).join("");
  }
  function telaVideoDia(p, w, d) {
    const P = VP[p], t = insDia(p, w, d);
    if (!t || !t.ids.length) return telaVideo(p, String(w));
    const k = S[p].inicio ? insData(p, w, d) : null;
    // Dia que já passou e ficou sem registro: feito agora, conta como treino de hoje (sequência, XP, meta) e repõe a
    // sessão no calendário. Quem treinou no dia e só esqueceu de marcar escolhe "lançar no dia" (até 7 dias atrás).
    const repostoEm = k && k < hojeKey ? insRepostoEm(p, w, d) : null;
    const atrasado = !!k && k < hojeKey && !insParcial(p, k) && !insNoDia.has(`${p}|${k}`) && k >= keyOf(addDays(hoje, -7));
    const rep = atrasado ? `${w}|${d}` : "";
    const editavel = !!k && k <= hojeKey && !atrasado;
    const alt = t.ids.map((id) => insAlt(p, w, id)).filter(Boolean);
    const quando = k ? (k === hojeKey ? "Hoje" : ddmm(k)) : "";
    const notaDia = atrasado
      ? `<p>Este treino era de <b>${DIAS[d].toLowerCase()}, ${ddmm(k)}</b>. ${repostoEm ? `Você repôs em ${ddmm(repostoEm)}. ✓` : "Se fizer agora, conta como <b>treino de hoje</b> (sequência, XP e meta da semana) e marca o dia no calendário do programa."}</p>${repostoEm ? "" : `<p><button class="lnk-btn" data-ins-no-dia="${k}" data-p="${p}">Treinei no dia ${ddmm(k)} e esqueci de marcar</button></p>`}`
      : k && k < hojeKey && insNoDia.has(`${p}|${k}`) && !insParcial(p, k) ? `<p>Marcando como feito em <b>${ddmm(k)}</b>. <button class="lnk-btn" data-ins-no-dia="${k}" data-p="${p}" data-volta="1">Fiz hoje</button></p>`
      : quando && !editavel ? `<p>Este treino está marcado para <b>${quando}</b>. Se fizer agora, conta como treino de hoje.</p>` : "";
    return `<section class="screen has-toolbar"><div class="list" style="gap:20px">
      <div class="page-head">
        <a class="icon-btn" href="#/${p}/${w}" aria-label="Voltar">${icon("chevron-left.svg", 24)}</a>
        <h1>${k === hojeKey ? `${esc(P.curto)} de hoje` : `Semana ${w + 1} · ${DIAS[d]}`}</h1><span class="spacer"></span></div>
      ${insCard(p, w, d, { link: false })}
      <div class="note-box"><p>${P.nota}</p>${notaDia}${!k ? `<p>Escolha sua semana na tela do ${esc(P.nome)} para seguir o calendário. Dá para fazer os vídeos mesmo assim: contam como treino de hoje.</p>` : ""}</div>
      <div class="ex-list">
        ${t.ids.map((id, i) => insVideoCard(p, id, k, editavel, t.ids.length > 1 ? (i ? "Depois" : "Principal") : "", rep)).join("")}
        ${alt.map((id) => insVideoCard(p, id, k, editavel, "Alternativa", rep)).join("")}
      </div>
      ${(atrasado ? !!repostoEm : editavel ? insDiaOk(p, k) : insFeito(p, hojeKey)) ? `<p class="note" style="text-align:center">Treino concluído! 🔥</p>` : ""}
      </div></section>`;
  }

  /* Mapa de consistência: últimas 15 semanas (seg→dom) */
  function heatmap() {
    const ini = addDays(mondayOf(hoje), -14 * 7);
    const cols = Array.from({ length: 15 }, (_, i) => addDays(ini, i * 7));
    const segs = [];
    cols.forEach((c, i) => { if (!i || c.getMonth() !== cols[i - 1].getMonth()) segs.push({ i, m: c.getMonth() }); });
    const labels = segs.map((s, j) => {
      const fim = j + 1 < segs.length ? segs[j + 1].i : 15;
      return fim - s.i >= 2 ? `<span class="mlabel" style="grid-column:${s.i + 1}/${fim + 1}">${MESES[s.m]}</span>` : "";
    }).join("");
    const html = cols.map((c, i) => `<div class="col" style="grid-column:${i + 1}">${Array.from({ length: 7 }, (_, r) => {
      const d = addDays(c, r), k = keyOf(d);
      let cl = feito(k) ? "b" : parcial(k) ? "l" : "";
      if (k === hojeKey) cl += " today";
      else if (d > hoje) cl += " f";
      return `<span class="sq ${cl}" title="${ddmm(k)}"></span>`;
    }).join("")}</div>`).join("");
    return `<div class="heat" role="img" aria-label="Mapa de treinos das últimas 15 semanas">${labels}${html}</div>`;
  }

  /* Gráfico de progresso */
  let evoEx = null;
  function progresso() {
    const comHist = TODOS_EX.filter((e) => historico(e.id).length);
    if (!comHist.length) return `<p class="note">Registre as repetições de cada série no treino de hoje. Aqui você vai ver sua evolução semana a semana em cada exercício. 💪</p>`;
    if (!evoEx || !comHist.some((e) => e.id === evoEx)) evoEx = comHist[0].id;
    const ex = TODOS_EX.find((e) => e.id === evoEx);
    const h = historico(evoEx).slice(-8);
    const tiro = ex.un === "tiro";
    const val = (x) => (tiro ? x.best : x.total);
    const max = Math.max(...h.map(val), tiro ? 0 : ex.meta);
    const W = 313, H = 150, top = 22, base = H - 22, bw = Math.min(28, (W / h.length) * 0.55);
    const step = W / h.length;
    const yMeta = base - (ex.meta / max) * (base - top);
    const bars = h.map((x, i) => {
      const bh = Math.max(3, (val(x) / max) * (base - top));
      const cx = step * i + step / 2;
      return `<rect x="${cx - bw / 2}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" style="fill:${i === h.length - 1 ? "#2b54ff" : "var(--blue-soft)"}"/>
        <text x="${cx}" y="${base - bh - 6}" text-anchor="middle" class="cv">${val(x)}${UN[ex.un]}</text>
        <text x="${cx}" y="${H - 4}" text-anchor="middle" class="cd">${ddmm(x.k)}</text>`;
    }).join("");
    const primeiro = val(h[0]), ultimo = val(h[h.length - 1]);
    const evo = primeiro ? Math.round(((tiro ? primeiro - ultimo : ultimo - primeiro) / primeiro) * 100) : 0;
    return `<div class="chips evo-chips">${comHist.map((e) => `<button class="chip${e.id === evoEx ? " primary" : ""}" data-evo="${e.id}">${esc(e.nome)}</button>`).join("")}</div>
      <div class="chart">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tiro ? "Melhor tempo de tiro" : "Total"} de ${esc(ex.nome)} por treino">
          ${tiro ? "" : `<line x1="0" x2="${W}" y1="${yMeta}" y2="${yMeta}" stroke="#2b54ff" stroke-width="1" stroke-dasharray="4 4" opacity=".5"/>
          <text x="${W}" y="${yMeta - 5}" text-anchor="end" class="cm">meta ${ex.meta}${UN[ex.un]}</text>`}
          ${bars}
        </svg>
      </div>
      <div class="stats-row">
        ${stat("zap.svg", recorde(evoEx) + UN[ex.un], tiro ? "Melhor tiro" : "Melhor série")}
        ${tiro ? stat("circle-check.svg", historico(evoEx).reduce((a, x) => a + S.logs[x.k].sets[evoEx].length, 0), "Tiros feitos") : stat("circle-check.svg", Math.max(...historico(evoEx).map((x) => x.total)) + UN[ex.un], "Melhor total")}
        ${stat("circle-percent.svg", (evo > 0 ? "+" : "") + evo + "%", "Evolução")}
      </div>`;
  }

  /* ---------- Timer ---------- */
  const timer = { ativo: false, seg: 0, id: null };
  const fmt = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  const relogio = () => (ativoHoje().w === "E" ? fmt(Math.max(0, 900 - timer.seg)) : fmt(timer.seg));
  function toggleTimer() {
    if (timer.ativo) { clearInterval(timer.id); timer.ativo = false; return "Continuar"; }
    timer.ativo = true;
    timer.id = setInterval(() => {
      timer.seg++;
      const b = $("#iniciar"); if (b) b.textContent = relogio();
      if (ativoHoje().w === "E" && timer.seg >= 900) {
        clearInterval(timer.id); timer.ativo = false;
        if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
        toast("15 minutos! Missão cumprida. 🔥");
      }
    }, 1000);
    if (!timer.seg) toast(ativoHoje().w === "E" ? "15 minutos valendo! 💪" : "Treino iniciado. Bora! 💪");
    return relogio();
  }

  /* ---------- Registro ---------- */
  function garantirLog() {
    if (!S.logs[hojeKey]) { const { w, d } = ativoHoje(); S.logs[hojeKey] = { w, d, sets: {}, dur: 0, done: false }; }
    delete S.logs[hojeKey].movidoPara; // registrou de novo hoje: a lápide do treino movido para ontem sai
    return S.logs[hojeKey];
  }
  function refazerCard(id) {
    const { w, d } = ativoHoje();
    const e = treino(w, d).ex.find((x) => x.id === id);
    const el = document.querySelector(`.ex[data-ex="${id}"]`);
    if (!el || !e) return;
    const foco = document.activeElement && el.contains(document.activeElement);
    el.outerHTML = exCard(e, true); eqUmPorItem();
    if (foco) document.querySelector(`.ex[data-ex="${id}"] input`)?.focus({ preventScroll: true });
  }

  document.addEventListener("submit", async (ev) => {
    if (ev.target.id !== "form-desafio") return;
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.target));
    const titulo = String(d.titulo || "").trim().slice(0, 80), link = String(d.link || "").trim();
    if (!titulo) { toast("Dê um título ao desafio."); return; }
    if (link && !/^https:\/\//i.test(link)) { toast("O link precisa começar com https://"); return; }
    const btn = ev.target.querySelector("button[type=submit]"); btn.disabled = true;
    const campos = { titulo, descricao: String(d.descricao || "").trim().slice(0, 500), link: link || null, medida: MEDIDAS[d.medida] ? d.medida : "feito" };
    if (formDesafio === "editar" && desafioEditando) { // edição: quem lançou ou o dono da guilda
      const e0 = desafioEditando, prazo = d.prazo === "manter" ? e0.prazo || null : prazoDe(d.prazo);
      const { titulo: tituloAntes, semana: semanaAntes } = e0;
      const mud = { ...campos, prazo: prazo && prazo >= e0.semana ? prazo : keyOf(addDays(parseKey(e0.semana), 6)) };
      const { error } = await sb.from("desafios").update(mud).eq("id", e0.id);
      if (!error && d.todos && e0.criado_por === uid) // o mesmo desafio lançado junto nos outras guildas (mesma semana e título)
        await sb.from("desafios").update(mud).eq("criado_por", uid).eq("semana", semanaAntes).eq("titulo", tituloAntes);
      btn.disabled = false;
      if (error) { toast("Não consegui salvar a edição."); return; }
      formDesafio = null; desafioEditando = null; await carregarGrupos(true);
      toast("Desafio atualizado ✓"); return;
    }
    const prazo = prazoDe(d.prazo || "dom"), alvos = d.todos ? (G.grupos || []).map((g) => g.id) : [G.sel];
    let ok = 0, ja = 0, falhou = 0;
    for (const gid of alvos) {
      const capa = formDesafio === "link" && desafioRascunho?.capa ? await subirCapa(desafioRascunho.capa, gid) : null;
      const { error } = await sb.from("desafios").insert({ grupo_id: gid, semana: semanaAtual(), ...campos, prazo, criado_por: uid, ...(capa ? { capa } : {}) });
      if (!error) ok++; else if (/duplicate|unique/i.test(error.message)) ja++; else falhou++;
    }
    btn.disabled = false;
    if (!ok) { toast(ja ? (alvos.length > 1 ? "Todas as guildas já têm desafio esta semana." : "Alguém já lançou o desafio desta semana.") : "Não consegui lançar o desafio."); formDesafio = null; carregarGrupos(true); return; }
    formDesafio = null; desafioRascunho = null; await carregarGrupos(true);
    toast(alvos.length > 1 ? `Desafio lançado em ${ok} ${ok === 1 ? "guilda" : "guildas"}${ja ? ` (${ja} já ${ja === 1 ? "tinha" : "tinham"} desafio nesta semana)` : ""}. ⚔️` : "Desafio lançado! Avise a galera. ⚔️", 4000);
  });
  document.addEventListener("submit", (ev) => {
    const mx = ev.target.closest(".ins-max");
    if (mx) { ev.preventDefault(); salvarMaxOut(mx); return; }
    const ft = ev.target.closest(".fit-test");
    if (ft) { ev.preventDefault(); salvarFitTest(ft); return; }
    const f = ev.target.closest(".add-set[data-add]");
    if (!f) return;
    ev.preventDefault();
    const n = parseInt(f.querySelector("input").value, 10);
    if (!(n > 0 && n < 1000)) { toast("Digite um número de repetições."); return; }
    const l = garantirLog();
    const antes = historico(f.dataset.add).filter((h) => h.k < hojeKey).map((h) => h.best);
    const recAntes = antes.length ? (menorMelhor(f.dataset.add) ? Math.min(...antes) : Math.max(...antes)) : 0;
    (l.sets[f.dataset.add] = l.sets[f.dataset.add] || []).push(n);
    save();
    const id = f.dataset.add;
    const e = TODOS_EX.find((x) => x.id === id);
    const tot = e.un === "tiro" ? l.sets[id].length : soma(l.sets[id]);
    if (tot >= e.meta && tot - n < e.meta) toast(`${e.nome}: meta batida! ✅`);
    else if (recAntes > 0 && (menorMelhor(id) ? n < recAntes : n > recAntes)) { toast(`Novo recorde em ${e.nome}: ${n}${UN[e.un]}! 🏆`); autoPost(`rec:cali:${id}:${hojeKey}`, `🏆 Novo recorde em ${e.nome}: ${n}${UN[e.un]} (antes ${recAntes}${UN[e.un]})`); }
    refazerCard(id);
    conferirXp(false, `${e.nome} · ${n}${UN[e.un]}`);
  });

  /* Vídeos do Insanity: vêm de /api/videos para quem está logado (interativo = avisa se der erro) */
  let souDono = false; // o servidor diz se a conta é a do dono (ALLOWED_EMAIL)
  const veCorridas = () => souDono && !S.verComoMembro; // as corridas do Strava são do dono; visitante (usuário novo) não vê
  // idVideo: o vídeo cujo botão foi tocado (para explicar por que ele não veio)
  async function carregarVideos(interativo = false, idVideo = null) {
    if ((!interativo && Object.keys(INS_VID).length) || !uid || location.protocol === "file:") return false;
    const token = await tokenSB();
    if (!token) return false;
    try {
      const r = await fetch("/api/videos", { headers: { authorization: `Bearer ${token}` } });
      if (!r.ok) {
        const e = await r.json().catch(() => ({}));
        if (interativo) toast(r.status === 401 ? "Entre de novo na sua conta para ver os vídeos." : r.status === 403 ? "Os vídeos do Insanity são de um grupo fechado." : e.variaveis ? `Configuração dos vídeos com erro: ${e.variaveis.join(", ")}` : `Não consegui carregar os vídeos agora (erro ${r.status}).`);
        return false;
      }
      const dados = await r.json();
      Object.assign(INS_VID, dados.videos || {});
      souDono = !!dados.dono;
      if (S.dono !== souDono) { S.dono = souDono; save(); }
      aplicarTrava();
      tgSincronizar(); // os links dos vídeos entram na agenda do Telegram
      if (VP[location.hash.split("/")[1]]) render();
      videoRetomar();
      if (idVideo && !INS_VID[idVideo]) {
        // O vídeo pedido não veio: diz o que o servidor encontrou, para achar o erro na configuração
        const P = VPROGS.find((x) => x.videos.some((v) => v.id === idVideo));
        const esperado = P && P.k !== "insanity" ? `FITAI_VIDEOS_${P.k === "insanity60" ? "INSANITY" : P.k.toUpperCase()}` : "FITAI_INSANITY_VIDEOS";
        const lidas = Object.entries(dados.fontes || {}).map(([n, q]) => `${n} (${q} vídeos)`).join(", ") || "nenhuma";
        const erro = (dados.variaveis_com_erro || []).length ? ` Com erro: ${dados.variaveis_com_erro.join(", ")}.` : "";
        toast(`Esse vídeo não está na configuração. O servidor precisa de ${esperado}. Variáveis lidas: ${lidas}.${erro}`, 9000);
        return false;
      }
      return true;
    } catch { if (interativo) toast("Não consegui carregar os vídeos agora."); return false; }
  }

  /* Player dos vídeos dentro do app (pré-visualização do Google Drive; o arquivo precisa estar
     compartilhado como "qualquer pessoa com o link") */
  // O player só fecha pelo ✕ (ou pelo voltar do celular, com confirmação): tocar na área escura em volta do vídeo
  // fechava o player no meio do treino. Enquanto ele está aberto, a tela não apaga (Wake Lock); se o navegador
  // recarregar a página (celular bloqueou, pouca memória), o vídeo reabre sozinho.
  let videoWake = null;
  async function videoManterTela() {
    if (videoWake || document.visibilityState !== "visible" || !document.getElementById("video-dlg")?.open) return;
    try { videoWake = await navigator.wakeLock?.request("screen"); videoWake?.addEventListener("release", () => { videoWake = null; }); } catch { videoWake = null; }
  }
  document.addEventListener("visibilitychange", videoManterTela); // o Wake Lock cai quando a tela sai do app; pede de novo na volta
  function videoRetomar() {
    const a = S.videoAberto;
    if (!a || document.getElementById("video-dlg")?.open) return;
    if (Date.now() - a.em > 90 * 60 * 1000 || !INS_VID[a.id]) { delete S.videoAberto; save(); return; }
    abrirVideo(a.id);
    toast("Reabri o vídeo que estava tocando. Avance até onde você parou. ▶️", 5000);
  }
  function abrirVideo(id) {
    const v = INSV[id], drive = INS_VID[id];
    if (!v || !drive) return;
    let dlg = document.getElementById("video-dlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "video-dlg"; dlg.className = "video-dlg";
      dlg.addEventListener("close", () => { // para o vídeo ao fechar
        dlg.innerHTML = ""; delete S.videoAberto; save();
        videoWake?.release().catch(() => {}); videoWake = null;
      });
      dlg.addEventListener("click", (e) => { if (e.target.closest("[data-video-fechar]")) dlg.close(); });
      dlg.addEventListener("cancel", (e) => { e.preventDefault(); if (confirm("Fechar o vídeo?")) dlg.close(); }); // voltar do celular / Esc
      $(".device").appendChild(dlg);
    }
    dlg.setAttribute("aria-label", v.nome);
    dlg.innerHTML = `<div class="video-box">
        <div class="video-head"><strong>${esc(v.nome)}</strong><button class="video-x" data-video-fechar aria-label="Fechar vídeo">✕</button></div>
        <div class="video-frame"><iframe src="${driveUrl(id, "preview")}" title="${esc(v.nome)}" allow="autoplay; fullscreen"></iframe></div>
        <a class="video-alt" href="${driveUrl(id, "view")}" target="_blank" rel="noopener">Não carregou? Abrir no Google Drive</a>
      </div>`;
    if (!dlg.open) dlg.showModal();
    S.videoAberto = { id, em: Date.now() }; save();
    videoManterTela();
  }

  /* ---------- Player do Caminho do Ninja ----------
     Toca uma sessão (public/ninja.js) sem vídeo: cronômetro por exercício, a animação de execução troca sozinha,
     bip nos 3 últimos segundos, vibração na virada, pausas para água e o botão de Max Out (o tempo da sessão em que a
     pessoa precisou parar pela primeira vez). O tempo corre por relógio (Date.now), então bloquear a tela não atrasa.
     O andamento fica em S.njPlayer para retomar se o app recarregar; ao salvar, entra no log como os vídeos. */
  const NJ = window.FITAI_NINJA || null;
  function njPassos(id) {
    const s = NJ?.sessoes[id]; if (!s) return [];
    const out = [];
    s.blocos.forEach((b, bi) => {
      for (let r = 1; r <= b.r; r++) b.ex.forEach((x, j) => {
        out.push({ tipo: "ex", x, t: b.t, bloco: b.nome, bi, r, R: b.r });
        const ultimo = r === b.r && j === b.ex.length - 1;
        if (b.d && !ultimo) out.push({ tipo: "desc", t: b.d, bloco: b.nome, bi, r, R: b.r });
      });
      if (b.p) out.push({ tipo: "agua", t: b.p, bloco: b.nome, bi });
    });
    let ini = 0; out.forEach((p) => { p.ini = ini; ini += p.t; });
    return out;
  }
  const njMov = (x) => { const m = NJ?.movimentos[x] || [x, null, ""]; return { nome: m[0], anim: m[1], dica: m[2] }; };
  let njSt = null, njTick = null, njAc = null, njWake = null, njUltBip = 0;
  const njPos = () => (njSt ? njSt.acum + (njSt.desde ? (Date.now() - njSt.desde) / 1000 : 0) : 0);
  const njReal = () => (njSt ? njSt.real + (njSt.desde ? (Date.now() - njSt.desde) / 1000 : 0) : 0); // tempo treinado de verdade (pular não soma)
  function njBip(f = 880, d = 0.12) {
    if (S.njMudo) return;
    try { njAc = njAc || new (window.AudioContext || window.webkitAudioContext)(); const o = njAc.createOscillator(), g = njAc.createGain(); o.frequency.value = f; g.gain.value = 0.18; o.connect(g); g.connect(njAc.destination); o.start(); o.stop(njAc.currentTime + d); } catch {}
  }
  const njVib = (p) => { try { navigator.vibrate?.(p); } catch {} };
  async function njManterTela() {
    if (njWake || document.visibilityState !== "visible" || !document.getElementById("nj-dlg")?.open) return;
    try { njWake = await navigator.wakeLock?.request("screen"); njWake?.addEventListener("release", () => { njWake = null; }); } catch { njWake = null; }
  }
  document.addEventListener("visibilitychange", () => { njManterTela(); if (njSt) njDesenhar(true); });
  function njGuardar() { if (!njSt) return; S.njPlayer = { p: njSt.p, id: njSt.id, k: njSt.k, rep: njSt.rep, acum: njPos(), real: njReal(), max: njSt.max, em: Date.now() }; save(); }
  function njAbrir(p, id, k, rep = "") {
    const v = INSV[id]; if (!v || !NJ?.sessoes[id]) return;
    const passos = njPassos(id), total = passos.length ? passos[passos.length - 1].ini + passos[passos.length - 1].t : 0;
    const salvo = S.njPlayer && S.njPlayer.id === id && S.njPlayer.k === k && Date.now() - S.njPlayer.em < 3 * 3600 * 1000 ? S.njPlayer : null;
    njSt = { p, id, k, rep, passos, total, acum: salvo ? Math.min(salvo.acum, total) : 0, real: salvo?.real || 0, desde: 0, max: salvo?.max ?? null, i: -1, fim: false };
    let dlg = document.getElementById("nj-dlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "nj-dlg"; dlg.className = "nj-dlg";
      dlg.addEventListener("close", () => { clearInterval(njTick); njTick = null; if (njSt && !njSt.fim) { njSt.acum = njPos(); njSt.real = njReal(); njSt.desde = 0; njGuardar(); } njSt = null; dlg.innerHTML = ""; njWake?.release().catch(() => {}); njWake = null; });
      dlg.addEventListener("cancel", (e) => { e.preventDefault(); njSair(); });
      dlg.addEventListener("click", njClique);
      $(".device").appendChild(dlg);
    }
    dlg.setAttribute("aria-label", v.nome);
    dlg.innerHTML = `<div class="nj">
      <div class="nj-top"><button class="nj-x" data-nj="sair" aria-label="Sair do treino">✕</button><div class="nj-tit"><strong>${esc(v.nome)}</strong><small id="nj-bloco"></small></div>
        <button class="nj-som" data-nj="som" aria-pressed="${!S.njMudo}">${S.njMudo ? "🔇" : "🔊"}</button></div>
      <div class="nj-segs">${NJ.sessoes[id].blocos.map((b, bi) => `<i data-bi="${bi}" class="${b.nome === "Desaquecimento" ? "dq" : ""}" style="flex:${passos.filter((x) => x.bi === bi).reduce((a, x) => a + x.t, 0)}"><b></b></i>`).join("")}</div>
      <div class="nj-meta"><span id="nj-pos">0:00</span><span id="nj-falta"></span></div>
      <div class="nj-palco">
        <video id="nj-vid" muted loop playsinline autoplay></video>
        <div class="nj-sem" id="nj-sem" hidden><span>🥷</span><p>Animação deste movimento chegando em breve.<br>Siga a dica abaixo.</p></div>
        <div class="nj-agua" id="nj-agua" hidden><div><strong>ÁGUA</strong><p>Respira. Próximo bloco já já.</p></div></div>
        <span class="nj-tag" id="nj-tag"></span>
        <div class="nj-anel" id="nj-anel"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="fundo"/><circle id="nj-arco" cx="60" cy="60" r="52" class="arco" stroke-dasharray="326.7"/></svg><b id="nj-num"></b></div>
      </div>
      <div class="nj-ex"><h2 id="nj-nome"></h2><p id="nj-dica"></p></div>
      <div class="nj-ctl">
        <button data-nj="ant" aria-label="Exercício anterior">⏮</button>
        <button class="nj-play" data-nj="play" id="nj-play" aria-label="Começar">▶</button>
        <button data-nj="pul" aria-label="Pular exercício">⏭</button>
      </div>
      <button class="nj-max" data-nj="max" id="nj-max">Max Out: precisei parar</button>
      <div class="nj-prox" id="nj-prox"></div>
      <div class="nj-fim" id="nj-fim" hidden></div>
    </div>`;
    if (!dlg.open) dlg.showModal();
    njDesenhar(true);
    njManterTela();
    if (salvo && salvo.acum > 5) document.getElementById("nj-dica").textContent = `Retomando de onde você parou (${mmss(Math.floor(salvo.acum))}). Toque em ▶ para continuar.`;
  }
  function njTocar(on) {
    if (!njSt || njSt.fim) return;
    if (on && !njSt.desde) { njSt.desde = Date.now(); njBip(1040, 0.2); clearInterval(njTick); njTick = setInterval(() => njDesenhar(), 250); }
    if (!on && njSt.desde) { njSt.acum = njPos(); njSt.real = njReal(); njSt.desde = 0; clearInterval(njTick); njTick = null; njGuardar(); }
    njDesenhar(true);
  }
  function njIr(i) { // pula para o começo do passo i (sem passar do fim)
    const P = njSt.passos; i = Math.max(0, Math.min(P.length - 1, i));
    if (njSt.desde) { njSt.real = njReal(); njSt.desde = Date.now(); }
    njSt.acum = P[i].ini;
    njSt.i = -1; njDesenhar(true); njGuardar();
  }
  function njDesenhar(forcar = false) {
    const st = njSt; if (!st) return;
    const P = st.passos, pos = njPos();
    if (pos >= st.total) { st.real = njReal(); st.acum = st.total; st.desde = 0; clearInterval(njTick); njTick = null; return njFim(); }
    let i = P.findIndex((x) => pos < x.ini + x.t); if (i < 0) i = P.length - 1;
    const p = P[i], rest = Math.max(0, p.ini + p.t - pos), q = (s) => document.getElementById(s);
    if (i !== st.i) { // virou o passo
      if (st.i >= 0 && st.desde) { njBip(p.tipo === "ex" ? 1040 : 520, 0.25); njVib([120, 60, 120]); }
      st.i = i; njUltBip = 0;
      const ex = p.tipo === "ex" ? njMov(p.x) : null, vid = q("nj-vid");
      q("nj-agua").hidden = p.tipo !== "agua";
      if (ex?.anim) { q("nj-sem").hidden = true; vid.hidden = false; if (!vid.src.endsWith(`/${ex.anim}.mp4`)) { vid.poster = `assets/anim/${ex.anim}.jpg`; vid.src = `assets/anim/${ex.anim}.mp4`; vid.play().catch(() => {}); } }
      else if (ex) { vid.hidden = true; vid.removeAttribute("src"); q("nj-sem").hidden = false; }
      q("nj-nome").textContent = p.tipo === "ex" ? ex.nome : p.tipo === "agua" ? "Pausa para água" : "Descanso";
      const prox = P.slice(i + 1).find((x) => x.tipo === "ex");
      q("nj-dica").textContent = p.tipo === "ex" ? ex.dica : prox ? `Prepare-se: ${njMov(prox.x).nome}` : "Última parte. Bora!";
      q("nj-bloco").textContent = p.bloco + (p.R > 1 ? ` · rodada ${p.r}/${p.R}` : "");
      const tag = q("nj-tag"); tag.textContent = p.tipo === "agua" ? "Pausa" : p.tipo === "desc" ? "Descanso" : p.R > 1 ? `Rodada ${p.r}/${p.R}` : p.bloco; tag.className = `nj-tag t-${p.tipo}`;
      const n = P[i + 1], nx = n ? (n.tipo === "ex" ? njMov(n.x) : null) : null;
      q("nj-prox").innerHTML = !n ? `<span class="nb">FIM</span><div><small>Depois deste</small><b>Fim do treino</b></div>`
        : n.tipo !== "ex" ? `<span class="nb agua">${n.tipo === "agua" ? "ÁGUA" : "PAUSA"}</span><div><small>Próximo</small><b>${n.tipo === "agua" ? "Pausa para água" : "Descanso"} · ${n.t} s</b></div>`
        : `${nx.anim ? `<img src="assets/anim/${nx.anim}.jpg" alt="">` : `<span class="nb">🥷</span>`}<div><small>Próximo${n.bloco !== p.bloco ? ` · ${esc(n.bloco)}` : ""}</small><b>${esc(nx.nome)}</b></div>`;
      if (forcar !== true) njGuardar();
    }
    const s = Math.ceil(rest);
    if (st.desde && s <= 3 && s > 0 && s !== njUltBip) { njUltBip = s; njBip(660); }
    q("nj-num").textContent = s;
    q("nj-arco").style.strokeDashoffset = 326.7 * (1 - rest / p.t);
    q("nj-anel").className = `nj-anel t-${p.tipo}${p.tipo === "ex" && s <= 3 ? " ult" : ""}`;
    q("nj-pos").textContent = mmss(Math.floor(pos));
    q("nj-falta").textContent = `faltam ${mmss(Math.ceil(st.total - pos))}`;
    document.querySelectorAll("#nj-dlg .nj-segs i").forEach((el) => {
      const bi = +el.dataset.bi, ps = P.filter((x) => x.bi === bi), a = ps[0].ini, b = ps[ps.length - 1].ini + ps[ps.length - 1].t;
      el.firstChild.style.width = `${Math.max(0, Math.min(100, ((pos - a) / (b - a)) * 100))}%`;
    });
    const play = q("nj-play"); play.textContent = st.desde ? "❚❚" : "▶"; play.setAttribute("aria-label", st.desde ? "Pausar" : pos > 0 ? "Continuar" : "Começar");
    const mx = q("nj-max"); mx.disabled = st.max !== null || pos < 1; mx.textContent = st.max !== null ? `Max Out marcado em ${mmss(st.max)} · siga no seu ritmo` : "Max Out: precisei parar";
  }
  function njFim() {
    const st = njSt; if (!st || st.fim) return;
    st.fim = true; njBip(1040, 0.4); njVib([300, 120, 300]);
    const v = INSV[st.id], l = S[st.p].logs[st.k], ja = !!l?.max?.[st.id];
    document.querySelectorAll("#nj-dlg .nj-segs i b").forEach((b) => (b.style.width = "100%"));
    const q = (s) => document.getElementById(s);
    document.querySelector("#nj-dlg .nj-ctl").hidden = true; q("nj-anel").hidden = true; q("nj-tag").hidden = true;
    ["nj-max", "nj-prox"].forEach((s) => (q(s).hidden = true));
    q("nj-fim").hidden = false;
    q("nj-fim").innerHTML = `<h3>Treino concluído 🥷</h3>
      <p>${ja ? `O Max Out deste dia já estava registrado (${l.fim?.[st.id] ? "até o fim" : mmss(l.max[st.id])}).` : st.max !== null ? `Max Out em <b>${mmss(st.max)}</b>.` : "Você não marcou Max Out: foi até o fim sem parar?"}</p>
      ${ja || st.max !== null ? `<button class="btn btn-blue" data-nj="salvar">Salvar treino</button>`
        : `<button class="btn btn-blue" data-nj="salvar" data-fim="1">🏆 Fui até o fim sem parar</button>
           <form class="nj-max-form" data-nj-form><input type="text" inputmode="numeric" maxlength="5" placeholder="mm:ss (ex.: 130 = 1:30)" aria-label="Tempo do Max Out (minutos:segundos)"><button type="submit" class="btn btn-outline">Parei em…</button></form>`}`;
    S.njPlayer = null; save();
  }
  function njSalvar(maxSeg, fim) {
    const st = njSt; if (!st) return;
    const { p, id, k, rep } = st, v = INSV[id], l = insLogDe(p, k), era = insFeito(p, k);
    const antes = insMaxHist(p, id).filter((h) => h.k !== k).map((h) => h.seg);
    if (!l.max?.[id]) {
      l.max = l.max || {};
      if (fim) { l.max[id] = v.min * 60; l.fim = { ...(l.fim || {}), [id]: true }; } else l.max[id] = maxSeg;
    }
    marcarVideo(p, l, id, rep);
    l.dur = (l.dur || 0) + Math.round(st.real); // só o tempo treinado de verdade (o que foi pulado não conta)
    save();
    const seg = l.max[id];
    document.getElementById("nj-dlg")?.close();
    toast(fim ? "Até o fim, sem Max Out! 🏆 Treino salvo ✓" : antes.length && seg > Math.max(...antes) ? `Novo recorde de Max Out: ${mmss(seg)}! 🏆` : "Treino salvo ✓", 3500);
    if (insFeito(p, k) !== era) render(); else insRefazer(p, id);
  }
  function njSair() {
    if (!njSt) return;
    if (njSt.fim) { if (confirm("Sair sem salvar o treino?")) document.getElementById("nj-dlg").close(); return; }
    const tocando = !!njSt.desde; njTocar(false);
    if (njPos() < 5 || confirm("Sair do treino? Dá para continuar de onde parou depois.")) document.getElementById("nj-dlg").close();
    else if (tocando) njTocar(true);
  }
  function njClique(e) {
    const b = e.target.closest("[data-nj]"); if (!b || !njSt) return;
    const a = b.dataset.nj;
    if (a === "play") njTocar(!njSt.desde);
    else if (a === "pul") { const i = Math.max(njSt.i, 0) + 1; if (i < njSt.passos.length) njIr(i); else { njSt.real = njReal(); njSt.acum = njSt.total; njSt.desde = 0; njDesenhar(true); } }
    else if (a === "ant") njIr(njPos() - njSt.passos[Math.max(njSt.i, 0)].ini > 3 ? njSt.i : njSt.i - 1);
    else if (a === "max" && njSt.max === null) { njSt.max = Math.floor(njPos()); njVib(200); njGuardar(); njDesenhar(true); }
    else if (a === "som") { S.njMudo = !S.njMudo; save(); b.textContent = S.njMudo ? "🔇" : "🔊"; b.setAttribute("aria-pressed", String(!S.njMudo)); }
    else if (a === "sair") njSair();
    else if (a === "salvar") njSalvar(njSt.max, b.dataset.fim === "1" && njSt.max === null && !S[njSt.p].logs[njSt.k]?.max?.[njSt.id]);
  }
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-nj-form]"); if (!f) return;
    e.preventDefault();
    const seg = segDe(f.querySelector("input").value);
    if (seg === null || !njSt || seg > njSt.total) { toast("Digite o tempo como mm:ss (ex.: 12:30)."); return; }
    njSt.max = seg; njSalvar(seg, false);
  });

  /* ---------- Cronômetro dos treinos em vídeo ----------
     Fica salvo (S.vtimer = { p, k, ini }) para sobreviver a recarregar a página ou bloquear o celular.
     Ao pausar, o tempo soma em log.dur. Esse tempo vai para o Supabase e entra no ranking "Tempo" da guilda. */
  const vtDecorrido = () => (S.vtimer ? Math.max(0, Math.round((Date.now() - S.vtimer.ini) / 1000)) : 0);
  const vtAtivo = (p, k) => !!(S.vtimer && S.vtimer.p === p && S.vtimer.k === k);
  const vtTotal = (p, k) => (S[p].logs[k]?.dur || 0) + (vtAtivo(p, k) ? vtDecorrido() : 0);
  const fmtCrono = (s) => (s >= 3600 ? `${Math.floor(s / 3600)}:` : "") + `${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  function timerBox(p, k) {
    const on = vtAtivo(p, k), tot = vtTotal(p, k);
    return `<div class="vtimer${on ? " on" : ""}" data-vt-p="${p}" data-vt-k="${k}">
      <div class="vt-info"><span class="vt-lbl">Cronômetro${k !== hojeKey ? ` · ${ddmm(k)}` : ""}</span><strong class="vt-val">${fmtCrono(tot)}</strong></div>
      <div class="vt-btns">
        ${tot && !on ? `<button class="btn btn-outline vt-edit" data-vt-edit>Ajustar</button>` : ""}
        <button class="btn btn-blue" data-vt-toggle>${on ? "Pausar" : tot ? "Continuar" : "Iniciar"}</button>
      </div></div>`;
  }
  function vtParar() {
    if (!S.vtimer) return;
    const { p, k } = S.vtimer, seg = vtDecorrido();
    S.vtimer = null;
    if (VP[p] && seg > 0) { const l = insLogDe(p, k); l.dur = Math.min(6 * 3600, (l.dur || 0) + seg); }
  }
  let vtInterval = null;
  function vtTick() {
    clearInterval(vtInterval);
    if (!S.vtimer) return;
    vtInterval = setInterval(() => {
      if (!S.vtimer) return clearInterval(vtInterval);
      document.querySelectorAll(`.vtimer[data-vt-p="${S.vtimer.p}"][data-vt-k="${S.vtimer.k}"] .vt-val`).forEach((el) => (el.textContent = fmtCrono(vtTotal(S.vtimer.p, S.vtimer.k))));
    }, 1000);
  }
  function vtAlternar(box) {
    const p = box.dataset.vtP, k = box.dataset.vtK;
    if (vtAtivo(p, k)) { vtParar(); save(); toast(insFeito(p, k) ? "Cronômetro pausado ✓" : "Cronômetro pausado. Marque os vídeos como feitos para o tempo contar no ranking."); }
    else { vtParar(); S.vtimer = { p, k, ini: Date.now() }; save(); toast("Cronômetro valendo! 💪"); }
    box.outerHTML = timerBox(p, k);
    vtTick();
  }
  function vtAjustar(box) {
    const p = box.dataset.vtP, k = box.dataset.vtK, l = insLogDe(p, k);
    const r = prompt("Tempo de treino em minutos:", String(Math.round((l.dur || 0) / 60)));
    if (r === null) return;
    const min = Math.round(Number(String(r).replace(",", ".")));
    if (!Number.isFinite(min) || min < 0 || min > 360) { toast("Digite os minutos (0 a 360)."); return; }
    l.dur = min * 60; save(); box.outerHTML = timerBox(p, k);
  }

  /* ---------- Registro dos programas em vídeo ---------- */
  function insLogDe(p, k) {
    if (!S[p].logs[k]) {
      const n = S[p].inicio ? diffDays(parseKey(S[p].inicio), parseKey(k)) : -1;
      S[p].logs[k] = n >= 0 ? { w: Math.floor(n / 7), d: n % 7, feitos: [], max: {} } : { w: -1, d: -1, feitos: [], max: {} };
    }
    return S[p].logs[k];
  }
  function insRefazer(p, id) {
    const el = document.querySelector(`.ex.ins[data-ins="${id}"]`);
    if (!el) return render();
    const rot = el.querySelector(".ins-rot")?.textContent || "";
    el.outerHTML = insVideoCard(p, id, el.dataset.kc || null, el.dataset.ed === "1", rot, el.dataset.rep || "");
  }
  // Sem Max Out: a pessoa foi até o fim do vídeo. Vale o tempo do vídeo inteiro (o melhor Max Out possível) e trava.
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ins-fim]");
    if (!b) return;
    const p = b.dataset.p, id = b.dataset.insFim, k = b.dataset.k, v = INSV[id];
    const l = insLogDe(p, k), era = insFeito(p, k);
    if (l.max?.[id]) return;
    if (!b.dataset.conf) { b.dataset.conf = "1"; b.textContent = "Confirmar: fui até o fim sem parar 🔒"; b.classList.add("conf"); toast("Toque de novo para confirmar. 🔒"); return; }
    const antes = insMaxHist(p, id).filter((h) => h.k !== k).map((h) => h.seg);
    l.max[id] = v.min * 60; l.fim = { ...(l.fim || {}), [id]: true };
    marcarVideo(p, l, id, b.dataset.rep);
    save(); insRefazer(p, id);
    const primeira = !Object.keys(fimVideos(linhasLocais().filter((r) => r.data !== k))).includes(id);
    toast(primeira ? `🏆 Conquista: ${v.nome} até o fim! +${XP.fimVideo} XP` : antes.length && l.max[id] > Math.max(...antes) ? `Até o fim em ${v.nome}, sem Max Out! Novo recorde 🏆` : `Até o fim, sem Max Out! 🏆`, 3500);
    if (primeira) autoPost(`fim:${id}`, `🏆 Fui até o fim no ${v.nome} sem Max Out!`);
    if (insFeito(p, k) !== era) render();
  });
  function salvarMaxOut(f) {
    const p = f.dataset.p, id = f.dataset.max, k = f.dataset.k;
    const txt = f.querySelector("input").value, seg = segDe(txt);
    const l = insLogDe(p, k), era = insFeito(p, k);
    if (l.max?.[id]) { toast("Esse Max Out já foi registrado. 🔒"); return; }
    if (!txt.trim()) return;
    if (seg === null || seg > 60 * 60) { toast("Digite o tempo como mm:ss (ex.: 12:30)."); return; }
    const bt = f.querySelector("button");
    if (f.dataset.conf !== String(seg)) { f.dataset.conf = String(seg); bt.textContent = `Confirmar ${mmss(seg)} 🔒`; bt.classList.add("conf"); toast("Confira e toque de novo para travar. 🔒"); return; }
    const antes = insMaxHist(p, id).filter((h) => h.k !== k).map((h) => h.seg);
    l.max[id] = seg;
    marcarVideo(p, l, id, f.dataset.rep);
    save(); insRefazer(p, id);
    if (antes.length && seg > Math.max(...antes)) toast(`Novo recorde de Max Out em ${INSV[id].nome}: ${mmss(seg)}! 🏆`);
    else toast("Max Out salvo ✓");
    if (insFeito(p, k) !== era) render();
  }
  // Marca o vídeo como feito: no calendário, se ele é do dia; senão, como avulso
  function marcarVideo(p, l, id, rep = "") {
    const t = insDia(p, l.w, l.d), doDia = !rep && t && (t.ids.includes(id) || t.ids.some((x) => insAlt(p, l.w, x) === id));
    const arr = doDia ? l.feitos : (l.avulso = l.avulso || []);
    if (!arr.includes(id)) arr.push(id);
    insMarcarRep(l, rep);
  }
  function insMarcarRep(l, rep) { if (/^\d+\|\d+$/.test(rep || "") && !(l.rep = l.rep || []).includes(rep)) l.rep.push(rep); }
  function salvarFitTest(f) {
    const p = f.dataset.p, id = f.dataset.fit, k = f.dataset.k;
    const l = insLogDe(p, k), era = insFeito(p, k);
    const fit = VP[p].fitTest.map((_, i) => { const v = f.elements[`m${i}`].value.trim(); const n = Math.round(Number(v)); return v !== "" && Number.isFinite(n) && n >= 0 && n < 1000 ? n : null; });
    if (!fit.some((n) => n !== null)) { delete l.fit; save(); insRefazer(p, id); toast("Fit Test apagado."); return; }
    const ant = fitHist(p).filter((h) => h.k < k).pop();
    l.fit = fit;
    marcarVideo(p, l, id, f.dataset.rep);
    save(); insRefazer(p, id);
    const tot = soma(fit.map((n) => n || 0)), dif = ant ? tot - soma(ant.fit.map((n) => n || 0)) : 0;
    toast(ant ? `Fit Test salvo ✓ ${tot} reps (${dif >= 0 ? "+" : ""}${dif} desde o último)` : `Fit Test salvo ✓ ${tot} reps no total`);
    if (insFeito(p, k) !== era) render();
  }
  // Evolução: tabela com os meus Fit Tests (linhas = movimentos, colunas = testes)
  const tabelaFitTest = (p) => tabelaFit(fitTests(linhasLocais()).filter((x) => x.p === p), VP[p].fitTest);


  /* ==========================================================
     Comunidade (Supabase): sincronização, métricas, medalhas, grupos, foto
     ========================================================== */

  /* Cada dia de treino vira uma linha: { data, programa, titulo, concluido, minutos, detalhes } */
  // Minutos da calistenia: o cronômetro, quando usado; sem ele, 3 min por série registrada (estimativa).
  const minCalistenia = (l) => (l.dur ? Math.round(l.dur / 60) : Math.min(120, 3 * soma(Object.values(l.sets || {}).map((s) => s.length))));
  function linhasLocais() {
    const out = [];
    for (const [k, l] of Object.entries(S.logs)) {
      const t = treino(l.w, l.d);
      out.push({ data: k, programa: "calistenia", titulo: (t ? t.titulo : "Treino").slice(0, 120), concluido: !!l.done, minutos: Math.min(600, minCalistenia(l)),
        detalhes: { w: l.w, d: l.d, sets: l.sets || {}, dur: l.dur || 0, done: !!l.done, ...(l.retro ? { retro: true } : {}), ...(l.movidoPara ? { movidoPara: l.movidoPara } : {}), ...(l.extra?.length ? { extra: l.extra } : {}) } });
    }
    for (const p of VKEYS) for (const [k, l] of Object.entries(S[p].logs)) {
      const t = insDia(p, l.w, l.d), av = (l.avulso || []).map((id) => INSV[id]?.nome || id);
      const titulo = t && t.ids.length && l.feitos.length ? t.titulo + (av.length ? ` + ${av.join(" + ")}` : "") : av.length ? av.join(" + ") : t ? t.titulo : VP[p].nome;
      out.push({ data: k, programa: p, titulo: titulo.slice(0, 120), concluido: insFeito(p, k), minutos: Math.min(600, minVideo(l)),
        detalhes: { w: l.w, d: l.d, feitos: l.feitos, max: l.max || {}, ...(l.avulso?.length ? { avulso: l.avulso } : {}), ...(l.dur ? { dur: l.dur } : {}), ...(l.fit ? { fit: l.fit } : {}), ...(l.fim ? { fim: l.fim } : {}), ...(l.rep?.length ? { rep: l.rep } : {}) } });
    }
    for (const pk of IAK) for (const [k, l] of Object.entries(S[pk].logs)) {
      const t = iaSessao(pk, l.d, l.w ?? 0);
      out.push({ data: k, programa: pk, titulo: (t ? t.titulo : IA[pk].rotulo).slice(0, 120), concluido: !!l.done, minutos: Math.min(600, iaMin(pk, l)),
        detalhes: { d: l.d, ...(l.w != null ? { w: l.w } : {}), sets: l.sets || {}, done: !!l.done, ...(l.retro ? { retro: true } : {}), ...(l.movidoPara ? { movidoPara: l.movidoPara } : {}), ...(l.extra?.length ? { extra: l.extra } : {}) } });
    }
    for (const [k, l] of Object.entries(S.livres || {})) for (const mod of Object.keys(LIVRE_MOD)) {
      const it = (l || []).filter((t) => t.mod === mod); if (!it.length) continue;
      out.push({ data: k, programa: `livre-${mod}`, titulo: (it.length > 1 ? `Treino livre (${it.length})` : it[0].titulo || "Treino livre").slice(0, 120), concluido: true, minutos: Math.min(600, soma(it.map((t) => Number(t.min) || 0))),
        detalhes: { itens: it.map((t) => ({ titulo: t.titulo, min: t.min, mod, texto: (t.texto || "").slice(0, 400), exs: t.exs || [] })), done: true } });
    }
    for (const [k, l] of Object.entries(S.extras || {})) for (const gr of Object.keys(EXTRA_GR)) {
      const it = (l || []).filter((a) => EXTRA_DE(a).gr === gr); if (!it.length) continue;
      out.push({ data: k, programa: `extra-${gr}`, titulo: it.map((a) => EXTRA_DE(a).nome).join(" + ").slice(0, 120), concluido: true, minutos: Math.min(600, soma(it.map((a) => Number(a.min) || 0))),
        detalhes: { itens: it.map((a) => ({ id: a.id, ...(a.nome ? { nome: a.nome } : {}), gr: EXTRA_DE(a).gr, min: Number(a.min) || 0, int: a.int || "moderada" })), done: true } });
    }
    for (const [k, l] of Object.entries(S.cf.logs)) {
      if (!l.wod) continue;
      out.push({ data: k, programa: "cf", titulo: String(l.wod.titulo || "WOD").slice(0, 120), concluido: !!l.done, minutos: Math.min(600, cfMinutos(l)),
        detalhes: { wod: l.wod, res: l.res || {}, done: !!l.done, ...(l.msg ? { msg: l.msg } : {}) } });
    }
    for (const [k, l] of Object.entries(S.corrida.logs)) {
      const it = (l.itens || []).slice(0, 10);
      if (!it.length) continue;
      out.push({ data: k, programa: "corrida", titulo: it.map(ativTitulo).join(" + ").slice(0, 120), concluido: true,
        minutos: Math.min(600, Math.round(soma(it.map((a) => a.tempo || 0)) / 60)), detalhes: { itens: it, done: true } });
    }
    // Dias de desafio (a execução atual primeiro, depois as conclusões arquivadas); uma linha por data
    const d7Datas = new Set();
    for (const { D, run } of d7Runs()) { let ultD7 = "";
      for (const [i, x] of (run.dias || []).entries()) {
      // Dia fora de sequencia (herdado de outra run/aparelho) nao vira linha: sem isso o
      // Kobold aparecia no dia 7 com so o dia 1 feito. Para no primeiro buraco.
      if (!x?.em || !d7DataOk(x.em) || x.em > hojeKey || (run.ini && x.em < run.ini) || (ultD7 && x.em <= ultD7)) break;
      ultD7 = x.em;
      if (d7Datas.has(x.em)) continue;
      d7Datas.add(x.em);
      out.push({ data: x.em, programa: "recruta", titulo: `${D.nome} dia ${i + 1}`.slice(0, 120), concluido: true, minutos: 18,
        detalhes: { d7: true, k: D.k, dia: i + 1, ini: run.ini || null, ok: x.ok || {}, ...(x.retro ? { retro: true } : {}), ...(x.max ? { max: x.max } : {}) } });
      } }
    return out;
  }

  /* ---------- Sincronização com o Supabase ---------- */
  const SYNC_KEY = "fitai-sync-v1";
  let enviados = (() => { try { return JSON.parse(localStorage.getItem(SYNC_KEY) || "{}"); } catch { return {}; } })();
  const guardarEnviados = () => { try { localStorage.setItem(SYNC_KEY, JSON.stringify(enviados)); } catch {} };
  let syncTimer = null, sincronizando = false, deNovo = false;
  function agendarSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { hpRegistrarTreinos(); verificarConquistas(); let mud = registrarMissoes() || registrarSensei(); if (mud) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} } conferirXp(); if (uid) { sincronizar(); if (typeof incSincronizar === "function" && IG.lista) incSincronizar(); } }, 1200);
  }
  // Mescla o config da conta (perfis.config) no estado local, componente a componente, sempre ficando
  // com o mais avancado. O XP e derivado de varios pedacos locais (missoes, sensei, d7, jornada, ficha,
  // conquistas, veterano...): se um aparelho nao recebe o pedaco do outro, cada tela mostra um XP.
  function mesclarConfigConta(c) {
    if (!c || typeof c !== "object") return;
    if (c.inicio && !Object.keys(S.logs).length) S.inicio = c.inicio;
    for (const pk of VKEYS) if (c[pk] !== undefined && !Object.keys(S[pk].logs).length) S[pk].inicio = c[pk];
    if (c.principal && !S.principal) S.principal = c.principal;
    if (c.nivel && !S.nivel) S.nivel = c.nivel;
    if (c.incXp && typeof c.incXp === "object") { S.incXp = S.incXp || {}; for (const [k, v] of Object.entries(c.incXp)) S.incXp[k] = Math.max(Number(S.incXp[k]) || 0, Number(v) || 0); }
    if (c.conquistas && typeof c.conquistas === "object") { S.conquistas = S.conquistas || {}; for (const [k, v] of Object.entries(c.conquistas)) if (!S.conquistas[k] || String(v) < S.conquistas[k]) S.conquistas[k] = v; }
    if (c.veterano) S.veterano = true; // bonus de veterano vale na conta, nao so no aparelho que tem o treino antigo
    if (Number(c.arenaXpCong) > (Number(S.arenaXpCong) || 0)) S.arenaXpCong = Number(c.arenaXpCong);
    if (c.incCartas && typeof c.incCartas === "object") S.incCartas = { ...c.incCartas, ...(S.incCartas || {}) };
    if (c.cartasGuilda && typeof c.cartasGuilda === "object") S.cartasGuilda = { ...c.cartasGuilda, ...(S.cartasGuilda || {}) };
    if (Number(c.desafiosN) > (Number(S.desafiosN) || 0)) S.desafiosN = Number(c.desafiosN);
    if (c.arena && typeof c.arena === "object") { S.arena = S.arena || {}; for (const [k, v] of Object.entries(c.arena)) if (Array.isArray(v)) { const tem = new Set((S.arena[k] || []).map((x) => JSON.stringify(x))); S.arena[k] = [...(S.arena[k] || []), ...v.filter((x) => !tem.has(JSON.stringify(x)))]; } S.arenaVisto = S.arenaVisto || c.arenaVisto; }
    {
      // Tier da jornada: merge por máximo, MAS tier sem o desafio de 7 dias do chefe concluído
      // não é carta ganha — é estado inválido (ex.: Kobold "Diamante" com o desafio no dia 2).
      // Sem limpar aqui, o merge por máximo propagava o tier inválido PC -> conta -> celular para
      // sempre, e ele ressuscitaria como Diamante ao concluir o dia 7. Só descarta com evidência
      // positiva (desafio daquele chefe em andamento e não concluído, neste aparelho ou no config
      // recebido); sem evidência, mantém (a exibição/XP já ignoram tier sem conclusão, PR #90) para
      // não apagar carta legítima cujo arquivo de conclusão ainda não chegou a este aparelho.
      const d7DoChefe = { "goblin-taverna": "recruta", kobold: "kobold", "troll-ponte": "troll" };
      const concluido = (k) => !!(d7Concluido(d7DoChefe[k]) || d7Concluido(d7DoChefe[k], c));
      const emAndamento = (k) => [S.d7, c.d7].some((d) => d && !d.espera && d7Def(d).k === d7DoChefe[k] && !d.fim && d7Conta(d) < 7);
      const j = {}, chaves = new Set([...Object.keys(S.jornada || {}), ...Object.keys(c.jornada || {})]);
      for (const k of chaves) {
        const loc = S.jornada?.[k], rem = c.jornada?.[k];
        const maior = (Number(rem?.tier) || 0) > (Number(loc?.tier) || 0) ? rem : loc;
        if (!maior || !(Number(maior.tier) > 0)) continue;
        if (d7DoChefe[k] && !concluido(k) && emAndamento(k)) continue; // tier inválido: não entra nem fica
        j[k] = { tier: Math.min(4, Number(maior.tier)), em: String(maior.em || "") };
      }
      S.jornada = j;
      // "Visto" converge entre aparelhos (máximo), mas nunca acima do tier válido: visto Diamante
      // de um tier inválido suprimiria o aviso da carta legítima quando ela for conquistada.
      const visto = {}, vChaves = new Set([...Object.keys(S.jornadaVisto || {}), ...Object.keys(c.jornadaVisto || {})]);
      for (const k of vChaves) {
        const tierVisto = Math.max(Number(S.jornadaVisto?.[k]?.tier) || 0, Number(c.jornadaVisto?.[k]?.tier) || 0);
        const feitasVisto = Math.max(Number(S.jornadaVisto?.[k]?.feitas) || 0, Number(c.jornadaVisto?.[k]?.feitas) || 0);
        visto[k] = tierVisto > (j[k]?.tier || 0) ? { tier: j[k]?.tier || 0, feitas: 0 } : { tier: tierVisto, feitas: feitasVisto };
      }
      if (vChaves.size) S.jornadaVisto = visto;
    }
    if (Array.isArray(c.inventario) && !Array.isArray(S.inventario)) S.inventario = c.inventario.filter((x) => typeof x === "string").slice(0, 30);
    if (c.nutri && !S.nutri) S.nutri = c.nutri;
    if (c.graduado && !S.graduadoMax30) S.graduadoMax30 = c.graduado;
    if (c.formaturas && typeof c.formaturas === "object") S.formaturas = { ...c.formaturas, ...(S.formaturas || {}) };
    if (c.trilha && !S.trilha) S.trilha = c.trilha;
    if (c.forca && !S.forca) S.forca = c.forca;
    if (c.quiz && !S.quiz) S.quiz = c.quiz;
    if (c.auxiliar && !S.auxiliar) S.auxiliar = c.auxiliar;
    if (c.auxiliarRecusado && !S.auxiliar && !S.auxiliarRecusado) S.auxiliarRecusado = c.auxiliarRecusado;
    if (c.ficha && (!S.ficha || (c.ficha.criada && (!S.ficha.criada || c.ficha.criada < S.ficha.criada)))) S.ficha = c.ficha;
    if (Number(c.nivel_xp) > (S.nivelPiso || 1)) S.nivelPiso = Math.min(NIVEL_MAX, Math.round(Number(c.nivel_xp)));
    if (c.arte && !S.arte) S.arte = c.arte;
    if (c.d7) S.d7 = mesclarD7(S.d7, c.d7);
    if (Array.isArray(c.cgEnviados)) { const tem = new Set((S.cgEnviados || []).map((x) => `${x.para}:${x.em}:${x.k}`)); S.cgEnviados = [...(S.cgEnviados || []), ...c.cgEnviados.filter((x) => x && !tem.has(`${x.para}:${x.em}:${x.k}`))].slice(-40); }
    if (c.cgResp && typeof c.cgResp === "object") S.cgResp = { ...c.cgResp, ...(S.cgResp || {}) };
    if (c.desafio3km && (c.desafio3km.dias?.length || 0) > (S.desafio3km?.dias?.length || 0)) S.desafio3km = c.desafio3km;
    if (c.desafio3kmFeito && !S.desafio3kmFeito) S.desafio3kmFeito = c.desafio3kmFeito;
    if (c.d7Feito && (!S.d7Feito || (Number(c.d7Feito.xp) || 0) > (Number(S.d7Feito.xp) || 0))) S.d7Feito = c.d7Feito;
    if (c.d7FeitoK) for (const [k, f] of Object.entries(c.d7FeitoK)) if (f && D7[k] && (!S.d7FeitoK?.[k] || (Number(f.xp) || 0) > (Number(S.d7FeitoK[k].xp) || 0))) S.d7FeitoK = { ...(S.d7FeitoK || {}), [k]: f };
    if (c.album) { S.album = { ...(S.album || {}) }; for (const [k, v] of Object.entries(c.album)) S.album[k] = Math.max(S.album[k] ?? -1, Number(v)); }
    if (c.perfil) for (const [k, v] of Object.entries(c.perfil)) if (v && !S.perfil[k]) S.perfil[k] = v;
    if (Array.isArray(c.medidas)) { const por = Object.fromEntries((S.medidas || []).map((m) => [m.d, m])); c.medidas.forEach((m) => { if (m?.d && !por[m.d]) por[m.d] = m; }); S.medidas = Object.values(por).sort((a, b) => a.d.localeCompare(b.d)); }
    if (c.pesagemPulada && !S.pesagemPulada) S.pesagemPulada = c.pesagemPulada;
    if (c.missoes) { S.missoes = S.missoes || {}; for (const [k, n] of Object.entries(c.missoes)) S.missoes[k] = Math.max(S.missoes[k] || 0, Number(n) || 0); }
    if (c.missoesTot) { S.missoesTot = S.missoesTot || {}; for (const [k, n] of Object.entries(c.missoesTot)) S.missoesTot[k] = Math.max(S.missoesTot[k] || 0, Number(n) || 0); }
    if (c.missoesXpAnt > (S.missoesXpAnt || 0)) S.missoesXpAnt = c.missoesXpAnt;
    if (c.sensei && typeof c.sensei === "object") { S.sensei = S.sensei || {}; for (const [k, v] of Object.entries(c.sensei)) { const dia = { ...(S.sensei[k] || {}) }; for (const [id, ok] of Object.entries(v || {})) dia[id] = !!(dia[id] || ok); S.sensei[k] = dia; } }
    if (c.senseiN) { S.senseiN = S.senseiN || {}; for (const [k, n] of Object.entries(c.senseiN)) S.senseiN[k] = Math.max(S.senseiN[k] || 0, Number(n) || 0); }
    if (c.senseiXpAnt > (S.senseiXpAnt || 0)) S.senseiXpAnt = c.senseiXpAnt;
    if (c.principal) S.onboarded = true;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
    CACHE_CHEFES = null; CACHE_ARENA = null; CACHE_JORNADA = null;
  }
  // Traz o config da conta e mescla (login e volta para a tela). Sem isso o XP de cada aparelho diverge.
  async function puxarConfig() {
    if (!uid || !sb) return;
    try {
      const perfil = (await sb.from("perfis").select("config").eq("id", uid).maybeSingle()).data;
      let cfg = perfil?.config || null;
      try { const priv = (await sb.from("perfil_privado").select("dados").eq("id", uid).maybeSingle()).data?.dados || null;
        if (cfg && priv) cfg = { ...cfg, ...Object.fromEntries(Object.entries(priv).filter(([, v]) => v)) }; else if (priv) cfg = priv; } catch {}
      if (cfg) mesclarConfigConta(cfg);
    } catch {}
  }
  // Ultimo erro de sync fica gravado neste aparelho (sem dado pessoal): sem isso, falha de
  // envio era invisivel (catch vazio) e o treino "sumia" todo dia sem ninguem saber o motivo.
  function registrarErroSync(onde, error, r) {
    try { localStorage.setItem("fitai-sync-erro", JSON.stringify({ em: new Date().toISOString(), onde, codigo: error?.code || null, mensagem: String(error?.message || error || "").slice(0, 300), data: r?.data || null, programa: r?.programa || null })); } catch {}
    console.error("sync", onde, error?.code || "", error?.message || error || "");
  }
  async function sincronizar() {
    if (!uid || !sb) return { ok: false, motivo: "sem-login", pendentes: 0 };
    if (sincronizando) { deNovo = true; return { ok: false, motivo: "em-andamento", pendentes: 0 }; }
    sincronizando = true;
    const resultado = { ok: true, motivo: null, pendentes: 0, erro: null };
    try {
      if (!(await puxarTreinos())) { resultado.ok = false; resultado.motivo = "leitura"; } // mescla o servidor antes de subir: retroativo vazio deste aparelho nao apaga as series do outro
      const chave = (r) => `${uid}|${r.data}|${r.programa}`;
      // O banco só aceita treino de até 7 dias atrás (trava do XP): o que for mais antigo fica só neste aparelho, sem travar o resto do envio
      const desde7 = keyOf(addDays(hoje, -7));
      // Mesmos limites do banco nas séries (≤ 900 reps/segundos, ≤ 300 reps, ≤ 400 kg): uma linha fora disso seria recusada e travaria o lote
      const serieOk = (x) => (typeof x === "number" ? x >= 0 && x <= 900 : !x || typeof x !== "object" || (!(x.r > 300 || x.r < 0) && !(x.kg > 400 || x.kg < 0)));
      const linhaOk = (r) => Object.values(r.detalhes?.sets || {}).every((s) => !Array.isArray(s) || s.every(serieOk));
      // Serie fora do limite do banco e ajustada ao limite em vez de a linha inteira ficar de fora do envio para sempre
      const clampSerie = (x) => (typeof x === "number" ? Math.min(900, Math.max(0, x)) : x && typeof x === "object" ? { ...x, ...(x.r != null ? { r: Math.min(300, Math.max(0, x.r)) } : {}), ...(x.kg != null ? { kg: Math.min(400, Math.max(0, x.kg)) } : {}) } : x);
      const clampLinha = (r) => linhaOk(r) ? r : { ...r, detalhes: { ...r.detalhes, sets: Object.fromEntries(Object.entries(r.detalhes?.sets || {}).map(([k, v]) => [k, Array.isArray(v) ? v.map(clampSerie) : v])) } };
      const linhas = linhasLocais().filter((r) => r.data >= desde7 && enviados[chave(r)] !== JSON.stringify(r));
      if (linhas.length) {
        const agora = new Date().toISOString();
        const subir = (r) => sb.from("treinos").upsert({ ...clampLinha(r), usuario_id: uid, atualizado_em: agora });
        const { error } = await sb.from("treinos").upsert(linhas.map((r) => ({ ...clampLinha(r), usuario_id: uid, atualizado_em: agora })));
        if (!error) { linhas.forEach((r) => (enviados[chave(r)] = JSON.stringify(r))); guardarEnviados(); G.carregadoEm = 0; }
        else {
          // Lote e tudo-ou-nada: UMA linha recusada (constraint/RLS/sessao) derrubava o envio
          // inteiro, todo dia, em silencio -- o treino novo ia junto com a linha problematica.
          // Tenta linha a linha: as boas sobem, a recusada fica na fila com o erro registrado.
          registrarErroSync("treinos-lote", error);
          let subiram = 0;
          for (const r of linhas) {
            const { error: erroLinha } = await subir(r);
            if (!erroLinha) { enviados[chave(r)] = JSON.stringify(r); subiram++; }
            else { resultado.ok = false; resultado.motivo = "treinos"; resultado.pendentes++; resultado.erro = erroLinha; registrarErroSync("treinos", erroLinha, r); }
          }
          guardarEnviados();
          if (subiram) G.carregadoEm = 0;
          // Nada subiu (rede/sessao): tenta de novo em 30s. Linha isolada recusada nao entra
          // em loop: volta na proxima abertura/foco/online/save ou no "Sincronizar agora".
          if (!subiram) setTimeout(() => { if (uid) sincronizar(); }, 30000);
        }
      }
      for (const pk of IAK) { // planos dos programas do Coach (tabela "hiper", uma linha por programa); o do coach da equipe vem de planos_coach
        if (IA[pk].doCoach) continue;
        const dd = iaDados(pk);
        if (!dd || enviados[`${uid}|ia|${pk}`] === JSON.stringify(dd)) continue;
        const { error } = await sb.from("hiper").upsert({ usuario_id: uid, programa: pk, dados: dd, atualizado_em: new Date().toISOString() });
        if (!error) { enviados[`${uid}|ia|${pk}`] = JSON.stringify(dd); guardarEnviados(); }
      }
      if ((S.cf.prs || []).length || S.cf.prsEm) { // PRs do CrossFit: uma linha "cf" na tabela hiper
        const dd = { prs: S.cf.prs || [], atualizado: S.cf.prsEm || 0 };
        if (enviados[`${uid}|ia|cf`] !== JSON.stringify(dd)) {
          const { error } = await sb.from("hiper").upsert({ usuario_id: uid, programa: "cf", dados: dd, atualizado_em: new Date().toISOString() });
          if (!error) { enviados[`${uid}|ia|cf`] = JSON.stringify(dd); guardarEnviados(); }
        }
      }
      const aguaPend = aguaLinhas().filter((r) => r.data >= keyOf(addDays(hoje, -30)) && enviados[`${uid}|agua|${r.data}`] !== `${r.ml}/${r.meta}`);
      if (aguaPend.length) {
        const { error } = await sb.from("agua").upsert(aguaPend.map((r) => ({ usuario_id: uid, data: r.data, ml: Math.min(20000, r.ml), meta: Math.min(10000, Math.max(500, r.meta)), atualizado_em: new Date().toISOString() })));
        if (!error) { aguaPend.forEach((r) => (enviados[`${uid}|agua|${r.data}`] = `${r.ml}/${r.meta}`)); guardarEnviados(); }
      }
      jSalvar();
      // Config da conta primeiro: mescla o que outro aparelho gravou antes de montar o nosso.
      // Sem isso, o aparelho desatualizado sobrescrevia xp/missoes/d7 do outro (ultimo a sincronizar vencia)
      // e cada tela mostrava um XP. A comparacao e com o servidor, nao com o cache local de enviados:
      // se outro aparelho regrediu o config, este reenvia o mesclado e conserta.
      let cfgServidor = null;
      try { cfgServidor = (await sb.from("perfis").select("config").eq("id", uid).maybeSingle()).data?.config || null; } catch {}
      mesclarConfigConta(cfgServidor || {}); // mesmo sem config no servidor: sanitiza tier inválido local antes de subir
      const cfg = { inicio: S.inicio, ...Object.fromEntries(VKEYS.map((p) => [p, S[p].inicio])), principal: S.principal || null, nivel: S.nivel || null, ...(() => { const n = meuNivel(); return { xp: n.xp, nivel_xp: n.nivel, classe: n.slug, estilo: estiloAtual().slug, trilha: trilha(), forca: S.forca || null, formaturas: formaturas() }; })(), quiz: S.quiz || null, auxiliar: S.auxiliar || null, auxiliarRecusado: typeof S.auxiliarRecusado === "string" ? S.auxiliarRecusado : !!S.auxiliarRecusado, ficha: S.ficha || null, missoes: S.missoes || null, missoesTot: S.missoesTot || null, missoesXpAnt: S.missoesXpAnt || 0, sensei: S.sensei || null, senseiN: S.senseiN || null, senseiXpAnt: S.senseiXpAnt || 0, meta: metaSemana(), d7: S.d7 || null, d7Feito: S.d7Feito || null, d7FeitoK: S.d7FeitoK || null, d7Recusa: S.d7Recusa || null, cgEnviados: S.cgEnviados || null, cgResp: S.cgResp || null, desafio3km: S.desafio3km || null, desafio3kmFeito: S.desafio3kmFeito || null, arte: S.arte || null, album: S.album || null, pesagemPulada: S.pesagemPulada || null, inventario: Array.isArray(S.inventario) ? S.inventario : null, arena: S.arena || null, arenaVisto: S.arenaVisto || null, jornada: S.jornada || null, jornadaVisto: S.jornadaVisto || null, incXp: S.incXp || null, conquistas: S.conquistas || null, veterano: !!(S.veterano || veterano()), arenaXpCong: S.arenaXpCong ?? null, incCartas: S.incCartas || null, cartasGuilda: S.cartasGuilda || null, desafiosN: Math.max(Number(S.desafiosN) || 0, Number(G.meusDesafios) || 0) };
      // XP da conta nunca regride: se o servidor tinha mais (componente que este aparelho ainda nao tem),
      // mantem o maior ate a mescla alcancar. Nivel segue o mesmo piso.
      if (Number(cfgServidor?.xp) > cfg.xp) { cfg.xp = Number(cfgServidor.xp); cfg.nivel_xp = Math.max(cfg.nivel_xp || 1, Number(cfgServidor.nivel_xp) || 1); }
      if (JSON.stringify(cfgServidor) !== JSON.stringify(cfg)) {
        const { error } = await sb.from("perfis").update({ config: cfg }).eq("id", uid);
        if (!error) { enviados[`${uid}|cfg`] = JSON.stringify(cfg); guardarEnviados(); }
      }
      // Peso, altura, idade, medidas e dados da nutrição: tabela só da pessoa (o config do perfil os amigos da guilda leem)
      const priv = { perfil: S.perfil || null, medidas: (S.medidas || []).slice(-60), nutri: S.nutri || null };
      if (enviados[`${uid}|priv`] !== JSON.stringify(priv)) {
        const { error } = await sb.from("perfil_privado").upsert({ id: uid, dados: priv, atualizado_em: new Date().toISOString() });
        if (!error) { enviados[`${uid}|priv`] = JSON.stringify(priv); guardarEnviados(); }
      }
      eventosEnviar();
      tgSincronizar();
    } catch (e) { resultado.ok = false; resultado.motivo = resultado.motivo || "excecao"; resultado.erro = e; registrarErroSync("sincronizar", e); }
    finally { sincronizando = false; }
    if (deNovo) { deNovo = false; return sincronizar(); }
    if (resultado.ok) { try { localStorage.removeItem("fitai-sync-erro"); } catch {} }
    return resultado;
  }
  // Ao entrar: traz os treinos da conta que ainda não estão neste aparelho
  // Treinos feitos em outro aparelho (celular e tablet, por exemplo): busca de novo quando o app volta para a tela
  let puxadoEm = 0;
  async function atualizarDaConta() {
    if (!sb || document.visibilityState !== "visible") return { ok: false, motivo: "oculto", pendentes: 0 };
    if (!uid) return { ok: false, motivo: "sem-login", pendentes: 0 }; // estado local sem sessao neste navegador: nada sobe nem desce
    if (Date.now() - puxadoEm < 60000) return { ok: true, motivo: "recente", pendentes: 0 };
    const antes = JSON.stringify(S);
    await puxarConfig(); // xp/missoes/d7/etc. de outro aparelho (antes o config so vinha no login: telas divergiam)
    const leu = await puxarTreinos();
    const r = await sincronizar(); // conta atrasada em relacao a este aparelho: sobe o que falta (aguardado: quem chamou sabe se subiu)
    await tgSincronizar(true);
    if (JSON.stringify(S) !== antes) { G.carregadoEm = 0; render(); }
    return leu ? r : { ...r, ok: false, motivo: r.motivo || "leitura" };
  }
  document.addEventListener("visibilitychange", atualizarDaConta);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && uid) sincronizar(); });
  window.addEventListener("pagehide", () => { if (uid) sincronizar(); });
  window.addEventListener("focus", atualizarDaConta);
  window.addEventListener("online", () => { puxadoEm = 0; atualizarDaConta(); }); // rede voltou: sobe o que ficou na fila
  setInterval(atualizarDaConta, 5 * 60 * 1000);
  // Plano do coach (tabela planos_coach, escrita só pelo coach): troca o plano quando chega um novo ou editado; os registros ficam
  async function puxarPlanoCoach() {
    if (!uid || !sb || !IA.coach) return false;
    try {
      const { data: p, error } = await sb.from("planos_coach").select("id, coach_id, nome, dados, atualizado_em").eq("aluno_id", uid).eq("ativo", true).maybeSingle();
      if (error) return false;
      const St = S.coach;
      if (!p) {
        if (!St.plano) return false;
        Object.assign(St, { plano: null, planoId: null, planoEm: null, novo: false });
        return true;
      }
      if (St.planoId === p.id && St.planoEm === p.atualizado_em && St.plano) return false;
      const dias = (Array.isArray(p.dados?.dias) ? p.dados.dias : []).map((d) => ({ ...d, exercicios: (d.exercicios || []).filter((e) => exDe("coach", e?.id)) })).filter((d) => d.exercicios.length && d.dia >= 0 && d.dia <= 6);
      if (!dias.length) return false;
      let coachNome = St.coachNome || "";
      if (St.coachId !== p.coach_id) { const { data: pf } = await sb.from("perfis").select("nome").eq("id", p.coach_id).maybeSingle(); coachNome = String(pf?.nome || "").trim().split(/\s+/)[0] || ""; }
      const primeiro = !St.planoId;
      Object.assign(St, { plano: { ...p.dados, nome: p.dados.nome || p.nome, dias }, inicio: St.planoId === p.id && St.inicio ? St.inicio : hojeKey, atualizado: Date.now(),
        planoId: p.id, planoEm: p.atualizado_em, coachId: p.coach_id, coachNome, novo: true, primeiro });
      return true;
    } catch { return false; }
  }
  async function puxarTreinos() {
    if (!uid || !sb) return false;
    const { data, error } = await sb.from("treinos").select("data, programa, titulo, concluido, minutos, detalhes").eq("usuario_id", uid);
    if (error || !data) { registrarErroSync("puxar-treinos", error || new Error("sem dados")); return false; }
    puxadoEm = Date.now();
    let mudou = false;
    const localMaior = new Set(); // dias em que este aparelho tem mais que a conta: continuam na fila de envio
    for (const r of data) {
      const d = r.detalhes || {};
      if (!/^\d{4}-\d{2}-\d{2}$/.test(r.data)) continue;
      // Concluído em outro aparelho: o registro da conta substitui o deste aparelho, que estava incompleto
      if (d.done) {
        if (r.programa === "calistenia" && S.logs[r.data] && !S.logs[r.data].done) delete S.logs[r.data];
        if (r.programa === "cf" && S.cf.logs[r.data] && !S.cf.logs[r.data].done) delete S.cf.logs[r.data];
        if (IA[r.programa] && S[r.programa].logs[r.data] && !S[r.programa].logs[r.data].done) delete S[r.programa].logs[r.data];
      }
      if (VP[r.programa] && S[r.programa].logs[r.data]) { // vídeos: junta o que foi marcado nos dois aparelhos
        const l = S[r.programa].logs[r.data], antes = vidsDe(l).length;
        const fe = (Array.isArray(d.feitos) ? d.feitos : []).filter((x) => INSV[x] && !l.feitos.includes(x));
        const av = (Array.isArray(d.avulso) ? d.avulso : []).filter((x) => INSV[x] && !(l.avulso || []).includes(x));
        if (fe.length || av.length) { l.feitos.push(...fe); if (av.length) l.avulso = [...(l.avulso || []), ...av]; mudou = true; }
        if (!l.dur && Number(d.dur) > 0) { l.dur = Number(d.dur); mudou = true; }
        const rp = (Array.isArray(d.rep) ? d.rep : []).filter((x) => /^\d+\|\d+$/.test(x) && !(l.rep || []).includes(x));
        if (rp.length) { l.rep = [...(l.rep || []), ...rp]; mudou = true; }
        if (antes > (d.feitos || []).length + (d.avulso || []).length) localMaior.add(`${r.data}|${r.programa}`);
      }
      // Ja existe neste aparelho (ex.: retroativo vazio no PC, series reais no celular): mescla
      // ficando com as series mais ricas, nunca so o primeiro registro que chegou.
      // Treino movido para ontem em outro aparelho: a linha de hoje vira lápide vazia.
      // Sem isso, as séries que este aparelho ainda tem em hoje ressuscitariam duplicadas.
      if (d.movidoPara && (r.programa === "calistenia" || IA[r.programa])) {
        const logs = r.programa === "calistenia" ? S.logs : S[r.programa].logs;
        if (!logs[r.data]?.done) { logs[r.data] = { ...(r.programa === "calistenia" ? { w: d.w === "E" ? "E" : Number(d.w) || 0, dur: 0 } : { ...(d.w != null ? { w: Number(d.w) || 0 } : {}) }), d: Number(d.d) || 0, sets: {}, done: false, movidoPara: d.movidoPara }; mudou = true; }
        continue;
      }
      const mesclarSets = (l) => {
        if (!l || l.movidoPara || !d.sets || typeof d.sets !== "object") return;
        l.sets = l.sets || {};
        const tot = (v) => (Array.isArray(v) ? v.reduce((a, x) => a + (typeof x === "number" ? x : Number(x?.r) || 0), 0) : 0);
        for (const [id, v] of Object.entries(d.sets)) if (Array.isArray(v) && v.length && (tot(v) > tot(l.sets[id]) || v.length > (l.sets[id] || []).length)) { l.sets[id] = v; mudou = true; }
        if (d.done && !l.done) { l.done = true; mudou = true; }
        if (Number(d.dur) > (Number(l.dur) || 0)) { l.dur = Number(d.dur); mudou = true; }
        if (Array.isArray(d.extra) && d.extra.length && !(l.extra || []).length) { l.extra = d.extra.slice(0, 20); mudou = true; }
        if (l.retro && Object.values(l.sets).some((v) => Array.isArray(v) && v.length)) { delete l.retro; mudou = true; }
      };
      if (r.programa === "calistenia" && S.logs[r.data]) mesclarSets(S.logs[r.data]);
      if (IA[r.programa] && S[r.programa].logs[r.data]) mesclarSets(S[r.programa].logs[r.data]);
      if (r.programa === "calistenia" && !S.logs[r.data]) {
        S.logs[r.data] = { w: d.w === "E" ? "E" : Number(d.w) || 0, d: Number(d.d) || 0, sets: d.sets && typeof d.sets === "object" ? d.sets : {}, dur: Number(d.dur) || 0, done: !!d.done, ...(d.retro ? { retro: true } : {}), ...(Array.isArray(d.extra) ? { extra: d.extra.slice(0, 20) } : {}) }; mudou = true;
      }
      if (r.programa === "cf" && !S.cf.logs[r.data] && d.wod && Array.isArray(d.wod.partes)) {
        S.cf.logs[r.data] = { wod: d.wod, res: d.res && typeof d.res === "object" ? d.res : {}, done: !!d.done, ...(d.msg ? { msg: String(d.msg) } : {}) }; mudou = true;
      }
      if (r.programa === "corrida" && !S.corrida.logs[r.data] && Array.isArray(d.itens)) {
        const itens = d.itens.map(ativLimpa).filter(Boolean);
        if (itens.length) { S.corrida.logs[r.data] = { itens }; mudou = true; }
      }
      if (/^livre-/.test(r.programa) && Array.isArray(d.itens) && LIVRE_MOD[r.programa.slice(6)]) {
        const mod = r.programa.slice(6), tem = (S.livres?.[r.data] || []).some((t) => t.mod === mod);
        if (!tem) { const it = d.itens.slice(0, 6).map((t) => ({ titulo: String(t.titulo || "Treino livre").slice(0, 80), min: Math.min(600, Number(t.min) || 0), mod, texto: String(t.texto || "").slice(0, 400), exs: Array.isArray(t.exs) ? t.exs.slice(0, 20) : [] }));
          if (it.length) { S.livres = S.livres || {}; S.livres[r.data] = [...(S.livres[r.data] || []), ...it]; mudou = true; } }
      }
      if (/^extra-/.test(r.programa) && Array.isArray(d.itens)) {
        const tem = (S.extras?.[r.data] || []).some((a) => EXTRA_DE(a).gr === r.programa.slice(6));
        if (!tem) { const it = d.itens.filter((a) => a && (EXTRA[a.id] || a.nome)).slice(0, 10).map((a) => ({ id: EXTRA[a.id] ? a.id : "outra", ...(a.nome ? { nome: String(a.nome).slice(0, 40) } : {}), ...(EXTRA[a.id] ? {} : { gr: EXTRA_GR[a.gr] ? a.gr : "individual" }), min: Math.min(600, Number(a.min) || 0), int: a.int || "moderada" }));
          if (it.length) { S.extras = S.extras || {}; S.extras[r.data] = [...(S.extras[r.data] || []), ...it]; mudou = true; } }
      }
      if (IA[r.programa] && !S[r.programa].logs[r.data]) {
        const sets = {};
        for (const [id, v] of Object.entries(d.sets && typeof d.sets === "object" ? d.sets : {})) if (Array.isArray(v)) sets[id] = v.filter((x) => x && Number(x.r) > 0).map((x) => ({ ...(Number(x.kg) > 0 ? { kg: Number(x.kg) } : {}), r: Number(x.r) }));
        S[r.programa].logs[r.data] = { d: Number(d.d) || 0, ...(d.w != null ? { w: Number(d.w) || 0 } : {}), sets, done: !!d.done, ...(d.retro ? { retro: true } : {}), ...(Array.isArray(d.extra) ? { extra: d.extra.slice(0, 20) } : {}) }; mudou = true;
      }
      if (VP[r.programa] && !S[r.programa].logs[r.data]) {
        S[r.programa].logs[r.data] = { w: Number(d.w) || 0, d: Number(d.d) || 0, feitos: Array.isArray(d.feitos) ? d.feitos.filter((x) => INSV[x]) : [], max: d.max && typeof d.max === "object" ? d.max : {},
          ...(Array.isArray(d.fit) ? { fit: d.fit.map((n) => (Number.isFinite(n) ? n : null)) } : {}),
          ...(Array.isArray(d.avulso) ? { avulso: d.avulso.filter((x) => INSV[x]) } : {}), ...(Number(d.dur) > 0 ? { dur: Number(d.dur) } : {}), ...(d.fim && typeof d.fim === "object" ? { fim: d.fim } : {}),
          ...(Array.isArray(d.rep) ? { rep: d.rep.filter((x) => /^\d+\|\d+$/.test(x)) } : {}) }; mudou = true;
      }
    }
    try {
      const { data: ag } = await sb.from("agua").select("data, ml, meta").eq("usuario_id", uid).gte("data", keyOf(addDays(hoje, -120)));
      for (const r of ag || []) {
        if (!S.agua?.[r.data]?.length && r.ml > 0) { S.agua = { ...(S.agua || {}), [r.data]: [{ t: "--:--", ml: r.ml }] }; S.aguaMeta = { ...(S.aguaMeta || {}), [r.data]: r.meta }; mudou = true; }
        enviados[`${uid}|agua|${r.data}`] = `${r.ml}/${r.meta}`;
      }
    } catch {}
    // Planos dos programas do Coach: traz da conta se este aparelho não tem plano ou tem um mais antigo
    try {
      const { data: planos } = await sb.from("hiper").select("programa, dados").eq("usuario_id", uid);
      for (const row of planos || []) {
        const pk = row.programa, r = row.dados;
        if (pk === "cf" && r && Array.isArray(r.prs)) {
          if ((r.atualizado || 0) > (S.cf.prsEm || 0)) { S.cf.prs = r.prs.filter((x) => x && x.mov && x.kg > 0 && /^\d{4}-\d{2}-\d{2}$/.test(x.k)); S.cf.prsEm = r.atualizado; mudou = true; }
          enviados[`${uid}|ia|cf`] = JSON.stringify({ prs: S.cf.prs || [], atualizado: S.cf.prsEm || 0 });
          continue;
        }
        if (!IA[pk] || IA[pk].doCoach || !r) continue;
        if ((r.plano || r.etapa) && (!S[pk].plano || (r.atualizado || 0) > (S[pk].atualizado || 0))) {
          Object.assign(S[pk], { perfil: r.perfil || {}, pre: r.pre || S[pk].pre || {}, etapa: r.etapa || 0, plano: r.plano || null, inicio: r.inicio || null, checkins: r.checkins || [], msgs: r.msgs || [], atualizado: r.atualizado || 0 });
          mudou = true;
        }
        enviados[`${uid}|ia|${pk}`] = JSON.stringify(iaDados(pk));
      }
    } catch {}
    if (await puxarPlanoCoach()) mudou = true;
    // Registro que este aparelho já tinha enviado e que não está mais na conta: foi apagado ou mudado de data
    // (em outro aparelho ou pelo suporte). Apaga aqui também, senão ele contaria em dobro neste aparelho.
    const naContaTodos = new Set(data.map((r) => `${r.data}|${r.programa}`));
    // Fetch vazio com historico enviado = leitura falhou (sessao/RLS), nao conta apagada: nao apaga nada local
    for (const ch of data.length ? Object.keys(enviados) : []) {
      const m = ch.match(/^([^|]+)\|(\d{4}-\d{2}-\d{2})\|(.+)$/);
      if (!m || m[1] !== uid || naContaTodos.has(`${m[2]}|${m[3]}`)) continue;
      const [, , dia, prog] = m;
      const logs = prog === "calistenia" ? S.logs : prog === "cf" ? S.cf.logs : IA[prog] || VP[prog] ? S[prog].logs : null;
      const linhaLocal = linhasLocais().find((r) => r.data === dia && r.programa === prog);
      // Treino concluido neste aparelho nunca e apagado so porque nao apareceu no fetch (pode ser leitura parcial/atrasada)
      if (logs && logs[dia] && !linhaLocal?.concluido && JSON.stringify(linhaLocal) === enviados[ch]) { delete logs[dia]; mudou = true; }
      delete enviados[ch];
    }
    if (mudou) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
    const daConta = new Map(data.map((r) => [`${r.data}|${r.programa}`, r]));
    linhasLocais().forEach((r) => {
      const k = `${r.data}|${r.programa}`, c = daConta.get(k);
      if (!c || localMaior.has(k)) return;
      const canon = (v) => Array.isArray(v) ? `[${v.map(canon).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(",")}}` : JSON.stringify(v);
      const igual = c.titulo === r.titulo && !!c.concluido === !!r.concluido && Number(c.minutos) === Number(r.minutos) && canon(c.detalhes || {}) === canon(r.detalhes || {});
      if (igual) enviados[`${uid}|${k}`] = JSON.stringify(r);
      else if (enviados[`${uid}|${k}`] === JSON.stringify(r)) delete enviados[`${uid}|${k}`]; // conta atrasada: volta para a fila de envio
    });
    guardarEnviados();
    return true;
  }

  /* ---------- Métricas (servem para mim e para cada pessoa da guilda) ---------- */
  const feitas = (rows) => rows.filter((r) => r.concluido);
  function sequencias(rows) {
    const dias = new Set(feitas(rows).map((r) => r.data));
    return seqFolga((k) => dias.has(k), [...dias]);
  }
  const maxOuts = (rows) => rows.filter((r) => VP[r.programa]?.maxOut)
    .flatMap((r) => Object.entries(r.detalhes?.max || {}).map(([v, s]) => ({ k: r.data, v, s: Number(s) || 0 }))).filter((m) => m.s > 0 && INSV[m.v]);
  // Vídeos feitos até o fim, sem Max Out: { id: primeira data }
  function fimVideos(rows) {
    const out = {};
    rows.filter((r) => VP[r.programa]?.maxOut).sort((a, b) => a.data.localeCompare(b.data))
      .forEach((r) => Object.keys(r.detalhes?.fim || {}).forEach((v) => { if (INSV[v] && r.detalhes.fim[v] && !out[v]) out[v] = r.data; }));
    return out;
  }
  const VIDS_FIM = () => Object.values(INSV).filter((v) => v.min && VPROGS.some((P) => P.maxOut && P.semanas?.some((sm) => sm.dias.some((t) => t.ids.includes(v.id))) )).map((v) => v.id);
  const FIM_TIERS = [[1, 0], [5, 100], [10, 200]];
  const fimXp = (rows = linhasLocais()) => { const n = Object.keys(fimVideos(rows)).length, todos = VIDS_FIM().length;
    return n * XP.fimVideo + soma(FIM_TIERS.filter(([q]) => n >= q).map(([, b]) => b)) + (todos && n >= todos ? XP.fimTodos : 0); };
  // Fit Tests das linhas (Insanity): [{ k, p, fit, total }] em ordem de data
  const fitTests = (rows) => rows.filter((r) => VP[r.programa]?.fitTest && Array.isArray(r.detalhes?.fit) && r.detalhes.fit.some((n) => n > 0))
    .map((r) => ({ k: r.data, p: r.programa, fit: r.detalhes.fit, total: soma(r.detalhes.fit.map((n) => Number(n) || 0)) })).sort((a, b) => a.k.localeCompare(b.k));
  // Melhor Max Out por vídeo: [{ v, best, ultimo, n }]
  function melhoresMax(rows) {
    const por = {};
    maxOuts(rows).sort((a, b) => a.k.localeCompare(b.k)).forEach((m) => { const x = (por[m.v] = por[m.v] || { v: m.v, best: 0, ultimo: 0, n: 0 }); x.best = Math.max(x.best, m.s); x.ultimo = m.s; x.n++; });
    return Object.values(por).sort((a, b) => b.best - a.best);
  }
  function tabelaFit(lista, mov) {
    const h = lista.slice(-5), tot = (f) => soma(f.map((n) => Number(n) || 0));
    return `<div class="fit-tab-wrap"><table class="fit-tab">
      <thead><tr><th>Movimento</th>${h.map((x, i) => `<th>${i + 1}º<small>${ddmm(x.k)}</small></th>`).join("")}</tr></thead>
      <tbody>${mov.map((m, i) => `<tr><td>${esc(m)}</td>${h.map((x) => `<td>${x.fit[i] ?? "—"}</td>`).join("")}</tr>`).join("")}
      <tr class="tot"><td>Total</td>${h.map((x) => `<td>${tot(x.fit)}</td>`).join("")}</tr></tbody></table></div>
      ${h.length > 1 ? `<p class="note small">Do 1º ao último teste: ${tot(h[h.length - 1].fit) - tot(h[0].fit) >= 0 ? "+" : ""}${tot(h[h.length - 1].fit) - tot(h[0].fit)} repetições no total.</p>` : ""}`;
  }
  // Bloco "Recordes": Max Out (melhor por vídeo) e Fit Test. Usado no meu perfil e no perfil de quem está na guilda.
  function recordesHtml(rows, vazio) {
    const mb = melhoresMax(rows), ft = fitTests(rows);
    if (!mb.length && !ft.length) return `<p class="note">${vazio}</p>`;
    const max = mb.length ? `<div class="sec-head" style="margin-top:4px"><h2>Max Out</h2><span>${mb.length} ${mb.length === 1 ? "vídeo" : "vídeos"}</span></div>
      <ul class="rec-list">${mb.map((x) => `<li><span>${esc(INSV[x.v].nome)}<small>${x.n} ${x.n === 1 ? "registro" : "registros"} · último ${mmss(x.ultimo)}</small></span><strong>${icon("zap.svg")}${mmss(x.best)}</strong></li>`).join("")}</ul>` : "";
    const fit = VPROGS.filter((P) => P.fitTest).map((P) => { const l = ft.filter((x) => x.p === P.k); return l.length ? `<div class="sec-head" style="margin-top:12px"><h2>Fit Test · ${esc(P.nome)}</h2><span>${l[l.length - 1].total} reps</span></div>${tabelaFit(l, P.fitTest)}` : ""; }).join("");
    return max + fit;
  }
  function kpis(rows) {
    const f = feitas(rows), mx = maxOuts(rows);
    const ft = fitTests(rows);
    return { treinos: f.length, minutos: soma(f.map((r) => r.minutos || 0)), dias: new Set(f.map((r) => r.data)).size, maxMedio: mx.length ? Math.round(soma(mx.map((m) => m.s)) / mx.length) : 0, maxouts: mx.length,
      fit: ft.length ? ft[ft.length - 1].total : 0, fitEvo: ft.length > 1 ? ft[ft.length - 1].total - ft[0].total : 0, fits: ft.length };
  }
  const PERIODOS = {
    semana: ["Semana", () => keyOf(mondayOf(hoje))],
    mes: ["Mês", () => keyOf(new Date(hoje.getFullYear(), hoje.getMonth(), 1))],
    tudo: ["12 semanas", () => keyOf(addDays(mondayOf(hoje), -7 * 11))],
  };
  const noPeriodo = (rows, p) => { const ini = PERIODOS[p][1](); return rows.filter((r) => r.data >= ini && r.data <= hojeKey); };
  function porSemana(rows, n = 8, campo = "treinos") {
    const seg = mondayOf(hoje), f = feitas(rows);
    return Array.from({ length: n }, (_, i) => {
      const ini = addDays(seg, -(n - 1 - i) * 7), a = keyOf(ini), b = keyOf(addDays(ini, 6));
      const s = f.filter((r) => r.data >= a && r.data <= b);
      return { k: a, v: campo === "minutos" ? soma(s.map((r) => r.minutos || 0)) : s.length };
    });
  }
  const fmtMin = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${pad(m % 60)}` : `${m}min`);

  /* Gráfico de barras simples (SVG) */
  function barras(serie, { fmt = (v) => v, rotulo = (x) => ddmm(x.k), meta = 0, aria = "Gráfico" } = {}) {
    const W = 313, H = 120, top = 20, base = H - 20;
    const max = Math.max(1, meta, ...serie.map((x) => x.v));
    const step = W / serie.length, bw = Math.min(28, step * 0.55);
    const bars = serie.map((x, i) => {
      const bh = x.v ? Math.max(8, (x.v / max) * (base - top)) : 4, cx = step * i + step / 2;
      return `<rect x="${cx - bw / 2}" y="${base - bh}" width="${bw}" height="${bh}" rx="3" style="fill:${i === serie.length - 1 ? "#2b54ff" : "var(--blue-soft)"}"/>
        <text x="${cx}" y="${base - bh - 5}" text-anchor="middle" class="cv">${fmt(x.v)}</text>
        <text x="${cx}" y="${H - 4}" text-anchor="middle" class="cd">${esc(rotulo(x))}</text>`;
    }).join("");
    const yMeta = base - (meta / max) * (base - top);
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(aria)}">
      <line x1="0" x2="${W}" y1="${base}" y2="${base}" stroke="var(--line)" stroke-width="1"/>${meta ? `<line x1="0" x2="${W}" y1="${yMeta}" y2="${yMeta}" stroke="#2b54ff" stroke-width="1" stroke-dasharray="4 4" opacity=".5"/><text x="${W}" y="${yMeta - 5}" text-anchor="end" class="cm">meta ${meta}</text>` : ""}
      ${bars}</svg></div>`;
  }

  /* ---------- Medalhas pessoais ---------- */
  function metricasConquista(rows) {
    const f = feitas(rows), mx = maxOuts(rows).sort((a, b) => a.k.localeCompare(b.k));
    const semanas = {};
    f.forEach((r) => { const s = keyOf(mondayOf(parseKey(r.data))); semanas[s] = (semanas[s] || 0) + 1; });
    let recordes = 0; const best = {};
    mx.forEach((m) => { if (best[m.v] && m.s > best[m.v]) recordes++; best[m.v] = Math.max(best[m.v] || 0, m.s); });
    return { treinos: f.length, melhor: sequencias(rows).melhor, horas: Math.floor(soma(f.map((r) => r.minutos || 0)) / 60),
      melhorSemana: Math.max(0, ...Object.values(semanas)), maxouts: mx.length, recordes, fim: Object.keys(fimVideos(rows)).length, fimTodos: VIDS_FIM().length,
      insanity: f.filter((r) => VP[r.programa]).length, grupos: (G.grupos || []).length, fits: fitTests(rows).length,
      fitEvo: (() => { const ft = fitTests(rows); return ft.length > 1 ? ft[ft.length - 1].total - ft[0].total : 0; })(), desafios: G.meusDesafios || 0, ...aguaMetricas(),
      max30s1: (() => { const P = VP.insanity; if (!P) return 0; const ds = new Set(f.filter((r) => r.programa === "insanity" && r.detalhes?.w === 0).map((r) => r.detalhes.d)); return P.semanas[0].dias.every((t, d) => !t.ids.length || ds.has(d)) ? 1 : 0; })(),
      grad: graduado() ? 1 : 0, ...corridaMetricas(rows),
      barras: rows.some((r) => r.programa === "calistenia" && Object.entries(r.detalhes?.sets || {}).some(([id, v]) => /^barra-(pronada|aberta|fechada|negativa|uma-mao)$/.test(id) && (v || []).some((n) => n > 0))) ? 1 : 0 };
  }
  // Corrida (prints e plano de Corrida e Híbrido): maior corrida, km no total, 5 km mais rápido, semana, bike e dia híbrido
  function corridaMetricas(rows) {
    const it = rows.filter((r) => r.programa === "corrida").flatMap((r) => (Array.isArray(r.detalhes?.itens) ? r.detalhes.itens : []).map((a) => ({ ...a, data: r.data })));
    const runs = it.filter((a) => ehCorrida(a.tipo)), sem = {};
    const planoRun = rows.filter((r) => r.programa === "run" && r.concluido);
    [...runs.map((a) => a.data), ...planoRun.map((r) => r.data)].forEach((d) => { const k = keyOf(mondayOf(parseKey(d))); (sem[k] = sem[k] || new Set()).add(d); });
    const cincoK = runs.filter((a) => (a.tipo === "corrida" || a.tipo === "esteira") && a.km >= 5 && a.tempo > 0).map((a) => (a.tempo / a.km) * 5);
    const tipoN = (t) => it.filter((a) => a.tipo === t).length, hy = it.filter((a) => a.tipo === "hyrox" && a.tempo > 0).map((a) => a.tempo);
    const forca = new Set(rows.filter((r) => r.concluido && r.programa !== "corrida").map((r) => r.data));
    return { corridas: runs.length + planoRun.length, maiorCorrida: Math.floor(Math.max(0, ...runs.map((a) => a.km || 0)) * 10) / 10, kmCorrida: Math.floor(soma(runs.map((a) => a.km || 0))),
      melhor5k: cincoK.length ? Math.min(...cincoK) : 0, corridasSemana: Math.max(0, ...Object.values(sem).map((x) => x.size)),
      maiorBike: Math.floor(Math.max(0, ...it.filter((a) => a.tipo === "bike").map((a) => a.km || 0))), planoRun: planoRun.length,
      maiorElev: Math.max(0, ...runs.map((a) => a.elev || 0)), elevTotal: soma(runs.map((a) => a.elev || 0)),
      esteiras: tipoN("esteira"), obstaculos: tipoN("obstaculos"), hyrox: tipoN("hyrox"), melhorHyrox: hy.length ? Math.min(...hy) : 0,
      diaHibrido: runs.some((a) => forca.has(a.data)) || planoRun.some((r) => (r.detalhes?.sets && Object.keys(r.detalhes.sets).some((id) => !/^run-/.test(id)) && Object.keys(r.detalhes.sets).some((id) => /^run-/.test(id)))) ? 1 : 0 };
  }
  // Água: melhor semana (litros), total e maior sequência de dias batendo a meta
  function aguaMetricas() {
    const linhas = aguaLinhas(), sem = {};
    linhas.forEach((r) => { const k = keyOf(mondayOf(parseKey(r.data))); sem[k] = (sem[k] || 0) + r.ml; });
    const ok = new Set(linhas.filter((r) => r.ml >= r.meta).map((r) => r.data));
    let seq = 0, melhor = 0;
    for (const k of [...ok].sort()) { seq = ok.has(keyOf(addDays(parseKey(k), -1))) ? seq + 1 : 1; melhor = Math.max(melhor, seq); }
    return { aguaSemana: Math.floor(Math.max(0, ...Object.values(sem)) / 1000), aguaTotal: Math.floor(soma(linhas.map((r) => r.ml)) / 1000), aguaSeq: melhor, aguaMetas: ok.size };
  }
  /* ==========================================================
     Gamificação: XP, níveis e classes (calculados a partir do histórico, então valem para treinos antigos)
     ========================================================== */
  const CLASSES = [
    ["recruta", "Recruta", "bronze"], ["escudeiro", "Escudeiro", "bronze"], ["guerreiro", "Guerreiro", "bronze"],
    ["cavaleiro", "Cavaleiro", "prata"], ["paladino", "Paladino", "prata"], ["campeao", "Campeão", "prata"],
    ["mestre-de-armas", "Mestre de Armas", "ouro"], ["tita", "Titã", "ouro"], ["lenda", "Lenda", "diamante"], ["imortal", "Imortal", "diamante"],
  ];
  const NIVEL_MAX = 50;
  // XP total para chegar ao nível n. O nível 2 pede 300 XP (a ficha + uns 3 dias de treino com as missões);
  // depois, os mesmos intervalos de antes. Quem já tinha chegado a um nível pela curva antiga não cai (piso).
  const xpPara = (n) => (n <= 1 ? 0 : 40 * n * (n - 1) + 220);
  const xpParaAntigo = (n) => 40 * n * (n - 1);
  // Ficha de atleta: 60 XP (não sobe de nível antes do primeiro treino); quem fez a ficha antes de 26/11/2026 mantém os 105
  const xpFicha = () => (S.ficha ? (S.ficha.criada && S.ficha.criada < "2026-11-26" ? XP.fichaAntiga : XP.ficha) : 0);
  // Uma sessão completa vale parecido em qualquer modalidade (~50 de base + volume), para o ranking ser justo entre trilhas.
  // Calibrado para o MAX:30 inteiro levar ao nível 10 e a formatura (+500) empurrar para Guerreiro (nível 11).
  const XP = { video: 50, pulse: 30, abs: 20, sessao: 50, volumeMax: 20, parcialSerie: 2, parcialMax: 40, metaEx: 5, metaExMax: 15, cf: 70,
    recorde: 25, recordeMax: 50, teste: 25, semana: 150, semanaSeguida: 10, semanaSeguidaMax: 50, agua: 5, desafio: 50, formatura: 500, ficha: 60, fichaAntiga: 105, chefe: 100, missao: 25, missoesTodas: 50, senseiMin: 5, senseiMax: 10, veterano: 300, chefeBonus: 50, pesagem: 15, fimVideo: 50, fimTodos: 500 };
  /* ---------- Corrida, caminhada e bike pelo print (a IA lê a captura; a imagem não é guardada) ---------- */
  // XP: base + por km (até o máximo). Sem distância no print, estima os km pelo tempo.
  const ATIV = {
    corrida: { nome: "Corrida", ic: "🏃", base: 30, porKm: 8, max: 40, minKm: 6 },
    esteira: { nome: "Esteira", ic: "🏃", base: 30, porKm: 8, max: 40, minKm: 6 },
    caminhada: { nome: "Caminhada", ic: "🚶", base: 20, porKm: 4, max: 20, minKm: 12 },
    bike: { nome: "Bike", ic: "🚴", base: 30, porKm: 2, max: 40, minKm: 2.5 },
    obstaculos: { nome: "Obstáculos", ic: "🧗", base: 40, porKm: 10, max: 60, minKm: 10 },
    hyrox: { nome: "Hyrox", ic: "🏋️", base: 80, porKm: 5, max: 40, minKm: 10 },
  };
  // Tudo que é correr: conta nos km, nas insígnias e nas conquistas de distância (o pace de 5 km só vale na rua e na esteira)
  const ehCorrida = (t) => t === "corrida" || t === "esteira" || t === "obstaculos" || t === "hyrox";
  XP.ativMax = 120;
  function xpAtiv(a) {
    const t = ATIV[a?.tipo]; if (!t) return 0;
    const kms = Number(a.km) > 0 ? Number(a.km) : Number(a.tempo) > 0 ? a.tempo / 60 / t.minKm : 0;
    return t.base + Math.min(t.max, Math.round(t.porKm * kms));
  }
  function ativLimpa(a) {
    if (!a || !ATIV[a.tipo]) return null;
    const km = Number(a.km) > 0 && Number(a.km) <= 500 ? Math.round(Number(a.km) * 100) / 100 : 0, tempo = Number(a.tempo) > 0 && Number(a.tempo) <= 86400 ? Math.round(Number(a.tempo)) : 0;
    if (!km && !tempo) return null;
    const n = (v, a1, b) => (Number(v) >= a1 && Number(v) <= b ? Math.round(Number(v)) : 0);
    return { tipo: a.tipo, ...(km ? { km } : {}), ...(tempo ? { tempo } : {}), ...(n(a.elev, 1, 10000) ? { elev: n(a.elev, 1, 10000) } : {}), ...(n(a.fc, 40, 230) ? { fc: n(a.fc, 40, 230) } : {}),
      ...(n(a.kcal, 1, 10000) ? { kcal: n(a.kcal, 1, 10000) } : {}), ...(a.app ? { app: String(a.app).slice(0, 30) } : {}), ...(a.titulo ? { titulo: String(a.titulo).slice(0, 60) } : {}), ...(a.prova === true ? { prova: true } : {}) };
  }
  function ativTitulo(a) { const t = ATIV[a.tipo] || ATIV.corrida; return `${t.nome}${a.km ? ` ${String(a.km).replace(".", ",")} km` : a.tempo ? ` ${fmtDur(a.tempo)}` : ""}`; }
  const hmsDe = (s) => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return h ? `${h}:${pad(m)}:${pad(x)}` : `${m}:${pad(x)}`; };
  const segAtiv = (t) => { const p = String(t || "").trim().split(":").map(Number); if (!p.length || p.some((x) => !Number.isFinite(x) || x < 0)) return 0; return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 60; };
  let ativLendo = false;
  /* Expand "Manter consistência": fechado por padrão pra limpar a tela; o estado
     sobrevive aos re-renders (ex.: lendo o print) como nos outros expands do app. */
  let consistenciaAberto = false;
  document.addEventListener("toggle", (e) => { if (e.target.classList?.contains("consistencia-det")) consistenciaAberto = e.target.open; }, true);
  /* ---------- Atividades extras: esporte sem métrica (aula de bike, dança, futebol, tênis…) ----------
     Contam como treino do dia (XP, sequência, missão, HP) e puxam o estilo: cardio = Ninja, coletivo = Berserker, individual = Ronin. */
  const EXTRA_GR = { cardio: { nome: "Cardio", estilo: "ninja" }, coletivo: { nome: "Esporte coletivo", estilo: "berserker" }, individual: { nome: "Esporte individual", estilo: "ronin" } };
  const EXTRA = {
    bike: { nome: "Aula de bike", ic: "🚴", gr: "cardio" }, danca: { nome: "Dança", ic: "💃", gr: "cardio" }, zumba: { nome: "Zumba", ic: "🪩", gr: "cardio" },
    aerobico: { nome: "Aeróbico / step", ic: "🤸", gr: "cardio" }, jump: { nome: "Jump", ic: "🦘", gr: "cardio" }, funcional: { nome: "Funcional / HIIT", ic: "🔥", gr: "cardio" },
    eliptico: { nome: "Elíptico / remo", ic: "🚣", gr: "cardio" },
    futebol: { nome: "Futebol", ic: "⚽", gr: "coletivo" }, futevolei: { nome: "Futevôlei", ic: "🏐", gr: "coletivo" }, volei: { nome: "Vôlei", ic: "🏐", gr: "coletivo" },
    basquete: { nome: "Basquete", ic: "🏀", gr: "coletivo" }, handebol: { nome: "Handebol", ic: "🤾", gr: "coletivo" },
    tenis: { nome: "Tênis", ic: "🎾", gr: "individual" }, beach: { nome: "Beach tennis", ic: "🏖️", gr: "individual" }, luta: { nome: "Luta (jiu-jitsu, muay thai, boxe)", ic: "🥊", gr: "individual" },
    natacao: { nome: "Natação", ic: "🏊", gr: "individual" }, escalada: { nome: "Escalada", ic: "🧗", gr: "individual" }, yoga: { nome: "Yoga / pilates", ic: "🧘", gr: "individual" },
    skate: { nome: "Skate / surf", ic: "🛹", gr: "individual" },
  };
  const EXTRA_DE = (a) => (EXTRA[a.id] ? EXTRA[a.id] : { nome: a.nome || "Atividade", ic: "🏅", gr: EXTRA_GR[a.gr] ? a.gr : "individual" });
  function extraAbrir(sel = "", gr = "", dataKey = hojeKey) {
    const hojeIt = S.extras?.[dataKey] || [];
    dlgGami(`<form class="ex-form" data-extra-form>
      <p class="gami-k">Atividade extra</p><h2>O que você fez ${dataKey === ontemKey ? `ontem (${ddmm(ontemKey)})` : "hoje"}?</h2>
      ${Object.entries(EXTRA_GR).map(([g, G0]) => `<p class="ex-gr">${esc(G0.nome)} <small>conta para o estilo ${esc(ESTILOS[G0.estilo].nome)} ${ESTILOS[G0.estilo].ic}</small></p>
        <div class="ex-ops">${Object.entries(EXTRA).filter(([, x]) => x.gr === g).map(([id, x]) => `<button type="button" class="chip${sel === id ? " primary" : ""}" data-extra-sel="${id}" data-extra-data="${dataKey}">${x.ic} ${esc(x.nome)}</button>`).join("")}</div>`).join("")}
      <p class="ex-gr">Outra</p><div class="ex-ops"><button type="button" class="chip${sel === "outra" ? " primary" : ""}" data-extra-sel="outra" data-extra-data="${dataKey}">🏅 Outra atividade</button></div>
      <input type="hidden" name="id" value="${esc(sel)}"><input type="hidden" name="data" value="${dataKey}">
      ${sel === "outra" ? `<label>Qual atividade?<input name="nome" maxlength="40" required placeholder="Ex.: Canoagem"></label>
        <label>Ela é mais…<select name="gr">${Object.entries(EXTRA_GR).map(([g, G0]) => `<option value="${g}"${g === gr ? " selected" : ""}>${esc(G0.nome)}</option>`).join("")}</select></label>` : ""}
      <label>Quanto tempo?<div class="ex-ops">${[30, 45, 60, 90].map((m) => `<label class="chip ex-min"><input type="radio" name="min" value="${m}"${m === 60 ? " checked" : ""}> ${m} min</label>`).join("")}</div></label>
      <label>Intensidade<select name="int"><option value="leve">Leve</option><option value="moderada" selected>Moderada</option><option value="intensa">Intensa</option></select></label>
      <button type="submit" class="btn btn-blue"${sel ? "" : " disabled"}>Lançar atividade</button>
      ${hojeIt.length ? `<p class="ex-gr">${dataKey === ontemKey ? "Ontem" : "Hoje"}</p><ul class="ex-hoje">${hojeIt.map((a, i) => `<li>${EXTRA_DE(a).ic} ${esc(EXTRA_DE(a).nome)} · ${a.min} min <button type="button" class="lnk-btn" data-extra-del="${i}" data-extra-data="${dataKey}" aria-label="Apagar">✕</button></li>`).join("")}</ul>` : ""}
    </form>`, "Fechar");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-extra-abrir],[data-extra-sel],[data-extra-del]"); if (!b) return;
    if (b.hasAttribute("data-extra-abrir")) extraAbrir();
    else if (b.dataset.extraSel) extraAbrir(b.dataset.extraSel, "", b.dataset.extraData || hojeKey);
    else if (b.dataset.extraDel) {
      const dk = b.dataset.extraData || hojeKey, l = S.extras?.[dk] || [], [a] = l.splice(Number(b.dataset.extraDel), 1);
      if (!l.length) delete S.extras[dk];
      if (a && uid && sb && !l.some((x) => EXTRA_DE(x).gr === EXTRA_DE(a).gr)) sb.from("treinos").delete().eq("usuario_id", uid).eq("data", dk).eq("programa", `extra-${EXTRA_DE(a).gr}`).then(() => {});
      save(); extraAbrir("", "", dk); render();
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-extra-form]"); if (!f) return;
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f)), id = d.id;
    if (!id) return;
    const a = { id, min: Math.max(5, Math.min(600, Number(d.min) || 60)), int: d.int || "moderada", ...(id === "outra" ? { nome: String(d.nome || "").trim().slice(0, 40) || "Atividade", gr: EXTRA_GR[d.gr] ? d.gr : "individual" } : {}) };
    const dk = d.data === ontemKey ? ontemKey : hojeKey;
    S.extras = S.extras || {}; (S.extras[dk] = S.extras[dk] || []).push(a);
    save(); document.getElementById("gami-dlg")?.close(); render();
    const x = EXTRA_DE(a); toast(`${x.ic} ${x.nome} lançada ${dk === ontemKey ? `ontem (${ddmm(ontemKey)})` : "hoje"} · conta como treino do dia e para o estilo ${ESTILOS[EXTRA_GR[x.gr].estilo].nome}`, 3800);
  });
  function ativHome() {
    const hojeIt = S.corrida.logs[hojeKey]?.itens || [];
    const ex = S.extras?.[hojeKey] || [];
    const lv = S.livres?.[hojeKey] || [];
    const jaContou = hojeIt.length + ex.length + lv.length > 0;
    /* Atividades feitas fora do app ficam num expand fechado por padrão: a tela
       fica limpa e elas seguem contando pra consistência do usuário. */
    return `<details class="ac-linha ac-det consistencia-det"${consistenciaAberto ? " open" : ""}>
      <summary><span class="ac-li-ic">🔥</span><span><b>Manter consistência</b><small>${jaContou ? "Hoje já contou ✓ · toque para lançar outra atividade" : "Corrida, treino livre ou esporte fora do app contam pra sequência"}</small></span><em>Ver</em></summary>
      <div class="consistencia-corpo">
        <div class="consistencia-item"><label class="emerg ativ-home${ativLendo ? " lendo" : ""}"><span>${ativLendo ? "⏳" : "🏃"}</span><div><strong>${ativLendo ? "Lendo o print…" : hojeIt.length ? `Hoje: ${esc(hojeIt.map(ativTitulo).join(" + "))} ✓` : "Correu, caminhou ou pedalou?"}</strong>
          <small>${ativLendo ? "O Coach está conferindo os números" : "Mande o print do Strava, do relógio ou da esteira e vira XP"}</small></div>
          <em class="btn btn-blue">${hojeIt.length ? "+ Outra" : "Enviar print"}</em><input type="file" accept="image/*" data-ativ-print hidden${ativLendo ? " disabled" : ""}></label>${btnOntem("corrida")}</div>
        <div class="consistencia-item"><button type="button" class="emerg extra-home" data-livre-chat><span>📝</span><div><strong>${lv.length ? `Hoje: ${esc(lv.map((t) => t.titulo).join(" + "))} ✓` : "Treinou por conta própria?"}</strong><small>Conte ao Sensei o treino que você fez, hoje ou ontem, e ele vale na data certa</small></div><em class="btn btn-outline">${lv.length ? "+ Outro" : "Contar"}</em></button>${btnOntem("livre")}</div>
        <div class="consistencia-item"><button type="button" class="emerg extra-home" data-extra-abrir><span>🏅</span><div><strong>${ex.length ? `Hoje: ${esc(ex.map((a) => EXTRA_DE(a).nome).join(" + "))} ✓` : "Fez aula, dança ou esporte?"}</strong><small>Aula de bike, dança, futebol, tênis, luta… vale como treino do dia</small></div><em class="btn btn-outline">${ex.length ? "+ Outra" : "Lançar"}</em></button>${btnOntem("extra")}</div>
      </div>
    </details>`;
  }
  function secaoAtividades() {
    const dias = Object.entries(S.corrida.logs).filter(([, l]) => l.itens?.length).sort((a, b) => b[0].localeCompare(a[0]));
    if (!dias.length) return "";
    const todas = dias.flatMap(([k, l]) => l.itens.map((a, i) => ({ k, i, a })));
    const kmTot = soma(todas.map((x) => x.a.km || 0)), runs = todas.filter((x) => ehCorrida(x.a.tipo));
    const kmR = soma(runs.map((x) => x.a.km || 0)), tR = soma(runs.filter((x) => x.a.km).map((x) => x.a.tempo || 0));
    return `<div class="section"><div class="sec-head"><h2>Corridas e pedaladas</h2><span class="strava-tag">pelo print</span></div>
      <div class="stats-row">${stat("circle-check.svg", todas.length, "Atividades")}${stat("zap.svg", km(kmTot * 1000), "Km no total")}${stat("timer.svg", kmR && tR ? ritmo(tR, kmR * 1000) : "—", "Ritmo médio")}</div>
      <div class="runs">${todas.slice(0, 8).map(({ k, i, a }) => `<div class="run ativ-run"><span class="ativ-ic">${(ATIV[a.tipo] || ATIV.corrida).ic}</span>
        <div class="ativ-txt"><strong>${esc(a.titulo || ativTitulo(a))}</strong><small>${diaCurto(k)}${a.km ? ` · ${km(a.km * 1000)} km` : ""}${a.tempo ? ` · ${hmsDe(a.tempo)}` : ""}${a.km && a.tempo && a.tipo !== "bike" ? ` · ${ritmo(a.tempo, a.km * 1000)}/km` : ""}${a.fc ? ` · ${a.fc} bpm` : ""} · +${xpAtiv(a)} XP</small></div>
        <button class="lnk-btn" data-ativ-del="${k}|${i}" aria-label="Apagar">✕</button></div>`).join("")}</div></div>`;
  }
  function diaCurto(k) { const d = parseKey(k); return k === hojeKey ? "Hoje" : `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; }
  async function ativLerPrint(arquivo) {
    if (ativLendo) return;
    let b64;
    try { b64 = await cfReduzir(arquivo); if (b64.length > 1_300_000) b64 = await cfReduzir(arquivo, 1280, 0.75); } catch { toast("Não consegui abrir essa imagem."); return; }
    ativLendo = true; render();
    let d = null;
    try {
      const token = await tokenSB();
      const r = await fetch("/api/corrida", { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ imagem: b64, hoje: hojeKey }) });
      d = await r.json().catch(() => ({}));
      if (!d.atividade) toast(d.erro === "ilegivel" ? "Não achei distância ou tempo nesse print. Tente o print da tela da atividade aberta." : d.erro === "limite" ? "Você chegou ao limite do Coach por hoje. Preencha à mão." : d.erro === "imagem" ? "Imagem grande demais. Tente de novo." : "Não consegui ler agora. Preencha à mão.", 5000);
    } catch { toast("Sem conexão. Preencha à mão."); }
    ativLendo = false; render();
    ativConfirmar(d?.atividade || { tipo: "corrida" });
  }
  function ativConfirmar(a) {
    let dl = document.getElementById("ativ-dlg");
    if (!dl) {
      dl = document.createElement("dialog"); dl.id = "ativ-dlg"; dl.className = "ativ-dlg"; document.body.appendChild(dl);
      dl.addEventListener("click", (e) => { if (e.target === dl || e.target.closest("[data-ativ-cancelar]")) dl.close(); });
      dl.addEventListener("input", () => { const f = dl.querySelector("form"), kmv = Number(String(f.km.value).replace(",", ".")), t = segAtiv(f.tempo.value), p = dl.querySelector(".ativ-prev");
        if (p) p.textContent = kmv > 0 && t > 0 && f.tipo.value !== "bike" ? `Ritmo ${ritmo(t, kmv * 1000)}/km · +${xpAtiv({ tipo: f.tipo.value, km: kmv, tempo: t })} XP` : `+${xpAtiv({ tipo: f.tipo.value, km: kmv, tempo: t })} XP`; });
      dl.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = e.target, dia = /^\d{4}-\d{2}-\d{2}$/.test(f.data.value) && f.data.value <= hojeKey && f.data.value >= keyOf(addDays(hoje, -7)) ? f.data.value : hojeKey;
        const it = ativLimpa({ ...JSON.parse(f.dataset.extra || "{}"), tipo: f.tipo.value, km: Number(String(f.km.value).replace(",", ".")), tempo: segAtiv(f.tempo.value), elev: f.elev.value, fc: f.fc.value, prova: !!f.prova?.checked });
        if (!it) { toast("Preencha a distância ou o tempo."); return; }
        const l = S.corrida.logs[dia] || { itens: [] };
        l.itens = [...(l.itens || []), it].slice(0, 10); S.corrida.logs[dia] = l;
        save(); dl.close(); render(); toast(`${ATIV[it.tipo].ic} ${ativTitulo(it)} registrada · +${xpAtiv(it)} XP`, 3500);
        setTimeout(() => cgChecar(), 1200);
      });
    }
    const extra = { ...(a.app ? { app: a.app } : {}), ...(a.titulo ? { titulo: a.titulo } : {}), ...(a.kcal ? { kcal: a.kcal } : {}) };
    const dia = a.data && a.data <= hojeKey && a.data >= keyOf(addDays(hoje, -7)) ? a.data : hojeKey;
    dl.innerHTML = `<form class="ativ-box" data-extra='${esc(JSON.stringify(extra))}'>
      <h2>${a.km || a.tempo ? "Confira os números" : "Registrar atividade"}</h2>
      ${a.app ? `<p class="note small">Lido do print${a.app ? ` (${esc(a.app)})` : ""}. Ajuste se algo saiu errado.</p>` : ""}
      <div class="seg ativ-tipos">${Object.entries(ATIV).map(([k, t]) => `<label><input type="radio" name="tipo" value="${k}"${(a.tipo || "corrida") === k ? " checked" : ""}><span>${t.ic} ${t.nome}</span></label>`).join("")}</div>
      <div class="ativ-grid">
        <label class="field"><span class="field-lbl">Distância (km)</span><input name="km" inputmode="decimal" value="${a.km ? String(a.km).replace(".", ",") : ""}" placeholder="5,0"></label>
        <label class="field"><span class="field-lbl">Tempo (h:mm:ss)</span><input name="tempo" inputmode="numeric" value="${a.tempo ? hmsDe(a.tempo) : ""}" placeholder="30:00"></label>
        <label class="field"><span class="field-lbl">Data</span><input name="data" type="date" value="${dia}" min="${keyOf(addDays(hoje, -7))}" max="${hojeKey}"></label>
        <label class="field"><span class="field-lbl">Elevação (m)</span><input name="elev" inputmode="numeric" value="${a.elev || ""}" placeholder="opcional"></label>
        <label class="field"><span class="field-lbl">FC média</span><input name="fc" inputmode="numeric" value="${a.fc || ""}" placeholder="opcional"></label>
      </div>
      <label class="ativ-prova"><input type="checkbox" name="prova"${a.prova ? " checked" : ""}><span><b>🏅 Foi uma prova</b><small>Corrida de rua, trail ou outra prova com largada e número de peito</small></span></label>
      <p class="ativ-prev note"></p>
      <div class="ativ-acoes"><button type="button" class="btn btn-outline" data-ativ-cancelar>Cancelar</button><button class="btn btn-blue">Salvar</button></div></form>`;
    if (!dl.open) dl.showModal();
    dl.dispatchEvent(new Event("input"));
  }
  document.addEventListener("change", (e) => { const f = e.target.closest?.("[data-ativ-print]"); if (f && f.files?.[0]) { const arq = f.files[0]; f.value = ""; ativLerPrint(arq); } });
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-ativ-del]"); if (!b) return;
    const [k, i] = b.dataset.ativDel.split("|"), l = S.corrida.logs[k];
    if (!l || !confirm("Apagar esta atividade?")) return;
    l.itens.splice(Number(i), 1); if (!l.itens.length) delete S.corrida.logs[k];
    save(); render();
  });
  const EX_META = Object.fromEntries(TODOS_EX.map((e) => [e.id, e]));
  const nSets = (sets) => soma(Object.values(sets || {}).map((s) => (Array.isArray(s) ? s.length : 0)));
  const xpSessao = (done, n) => (done ? XP.sessao + Math.min(XP.volumeMax, n) : Math.min(XP.parcialMax, n * XP.parcialSerie));
  // XP de cada linha de treino (sem recordes, meta da semana e bônus)
  function xpLinha(r) {
    const d = r.detalhes || {};
    let xp = 0;
    if (VP[r.programa]) {
      for (const id of [...(d.feitos || []), ...(d.avulso || [])]) { const v = INSV[id]; if (!v) continue; xp += id === "pulse" ? XP.pulse : v.tipo === "Abdômen" ? XP.abs : XP.video; }
      if (Array.isArray(d.fit) && d.fit.some((n) => n > 0)) xp += XP.teste;
      if (d.max?.["cardio-challenge"]) xp += XP.teste;
    } else if (r.programa === "calistenia") {
      xp += xpSessao(!!d.done, nSets(d.sets));
      let metas = 0;
      for (const [id, s] of Object.entries(d.sets || {})) { const e = EX_META[id]; if (e && Array.isArray(s) && s.length && (e.un === "tiro" ? s.length : soma(s)) >= e.meta) metas += XP.metaEx; }
      xp += Math.min(XP.metaExMax, metas);
    } else if (IA[r.programa]) xp += xpSessao(!!d.done, nSets(d.sets));
    else if (r.programa === "cf" && d.done) xp += XP.cf;
    else if (r.programa === "corrida") xp += Math.min(XP.ativMax, soma((Array.isArray(d.itens) ? d.itens : []).map(xpAtiv)));
    return xp;
  }
  // Recordes nas linhas (em ordem de data): Max Out, carga na academia/calistenia do Coach e repetições no Caminho do Monge
  // Travas contra XP fácil: Max Out só vale até a duração do vídeo; nos outros, o salto tem que ser plausível
  // (até +50% ou +5 reps / +15 s / +10 kg, o que for maior) e cada exercício rende recorde no máximo 1 vez por semana.
  // Um salto fora disso (erro de digitação ou trapaça) não vira recorde nem sobe a marca.
  const recordePlausivel = (ant, v, folga) => v <= Math.max(ant * 1.5, ant + folga);
  function xpRecordes(rows) {
    let xp = 0;
    const best = {};
    maxOuts(rows).sort((a, b) => a.k.localeCompare(b.k)).forEach((m) => {
      const lim = INSV[m.v]?.min ? INSV[m.v].min * 60 : 3600; if (m.s > lim) return;
      if (best[m.v] && m.s > best[m.v]) xp += XP.recorde; best[m.v] = Math.max(best[m.v] || 0, m.s); });
    const melhor = {}, semanaRec = {};
    for (const r of [...rows].sort((a, b) => a.data.localeCompare(b.data))) {
      if (!IA[r.programa] && r.programa !== "calistenia") continue;
      let ganho = 0;
      const sem = keyOf(mondayOf(parseKey(r.data)));
      for (const [id, s] of Object.entries(r.detalhes?.sets || {})) {
        if (!Array.isArray(s) || !s.length || (r.programa === "calistenia" && EX_META[id]?.un === "tiro")) continue;
        const kg = s.some((x) => typeof x !== "number"), v = Math.max(...s.map((x) => (typeof x === "number" ? x : x?.kg || 0))), ch = `${r.programa}|${id}`;
        if (!(v > 0)) continue;
        const ant = melhor[ch];
        if (ant) {
          const un = r.programa === "calistenia" ? EX_META[id]?.un : exDe(r.programa, id)?.un;
          if (!recordePlausivel(ant, v, kg ? 10 : un === "s" ? 15 : 5)) continue;
          if (v > ant && semanaRec[ch] !== sem) { ganho += XP.recorde; semanaRec[ch] = sem; }
        }
        melhor[ch] = Math.max(ant || 0, v);
      }
      xp += Math.min(XP.recordeMax, ganho);
    }
    return xp;
  }
  // XP total de uma pessoa: rows = linhas de treino; agua = linhas de água; desafios = quantos fez; meta = treinos por semana da trilha
  function xpDe(rows, agua = [], desafios = 0, meta = 6) {
    const porDia = {};
    rows.forEach((r) => (porDia[r.data] = porDia[r.data] || []).push(xpLinha(r)));
    let xp = 0;
    for (const lista of Object.values(porDia)) lista.sort((a, b) => b - a).slice(0, 2).forEach((v, i) => (xp += i ? Math.round(v / 2) : v)); // 2º treino no mesmo dia vale metade; do 3º em diante não rende XP
    meta = Math.min(7, Math.max(2, Math.round(Number(meta)) || 6)); // a meta vem do perfil de cada um: trava entre 2 e 7 treinos
    xp += xpRecordes(rows);
    // Meta da semana batida (dias com treino concluído de segunda a domingo) e semanas seguidas batendo a meta
    const sem = {};
    feitas(rows).forEach((r) => (sem[keyOf(mondayOf(parseKey(r.data)))] = sem[keyOf(mondayOf(parseKey(r.data)))] || new Set()).add(r.data));
    let seguidas = 0, prev = null;
    for (const s of Object.keys(sem).sort()) {
      if (sem[s].size < meta) { seguidas = 0; prev = s; continue; }
      seguidas = prev && diffDays(parseKey(prev), parseKey(s)) === 7 && seguidas ? seguidas + 1 : 1;
      xp += XP.semana + Math.min(XP.semanaSeguidaMax, (seguidas - 1) * XP.semanaSeguida);
      prev = s;
    }
    xp += agua.filter((a) => a.ml >= a.meta).length * XP.agua;
    xp += desafios * XP.desafio;
    return xp;
  }
  function nivelDe(xp, piso = 1) {
    let n = 1; while (n < NIVEL_MAX && xp >= xpPara(n + 1)) n++;
    n = Math.min(NIVEL_MAX, Math.max(n, Math.round(Number(piso)) || 1));
    const ci = Math.min(CLASSES.length - 1, Math.floor((n - 1) / 5)), [slug, nome, metal] = CLASSES[ci];
    const ini = xpPara(n), fim = n < NIVEL_MAX ? xpPara(n + 1) : ini;
    return { xp, nivel: n, classe: nome, slug, metal, ci, rank: ((n - 1) % 5) + 1, ini, fim, pct: fim > ini ? Math.max(0, Math.min(100, Math.round(((xp - ini) / (fim - ini)) * 100))) : 100 };
  }
  const xpSemJornada = () => xpDe(linhasLocais(), aguaLinhas(), G.meusDesafios ?? S.desafiosN ?? 0, metaSemana())
    + Object.keys(formaturas()).length * XP.formatura + (S.cf?.prs || []).length * XP.recorde + xpFicha() + chefesXp() + arenaXp() + incXp() + missoesXp() + senseiXp() + pesagemXp() + fimXp() + conqXp() + d7Xp() + desafio3kmXp() + ((S.veterano || veterano()) ? XP.veterano : 0);
  const meuXp = () => xpSemJornada() + jornadaXp();
  // Piso: o nível que a pessoa já tinha antes da curva nova (calculado uma vez pela curva antiga) ou o que a conta já mostrava
  function nivelPiso(xp) {
    if (S.nivelPiso == null) { let n = 1; if (S.ficha) while (n < NIVEL_MAX && xp >= xpParaAntigo(n + 1)) n++; S.nivelPiso = n; }
    return S.nivelPiso;
  }
  const meuNivel = () => { const xp = meuXp(); return nivelDe(xp, nivelPiso(xp)); };
  const classeImg = (slug) => `assets/classes/${slug}.svg`;
  const molduraImg = (metal) => `assets/classes/moldura-${metal}.svg`;
  // Artes das classes (cartas desenhadas pelo Eduardo): versão masculina ou feminina pelo sexo informado, ou pela escolha no Perfil
  const sexoArte = () => (S.arte === "f" || S.arte === "m" ? S.arte : /^fem/.test(norm(S.quiz?.sexo === "f" ? "feminino" : S.quiz?.sexo === "m" ? "masculino" : nutriSexo())) ? "f" : "m");
  // Estilos que já têm uma carta para cada classe (Ninja Recruta … Ninja Imortal): o personagem evolui dentro do próprio estilo.
  // Os outros estilos continuam com as cartas genéricas das classes até ganharem as suas.
  const NIVEIS_ARTE = new Set(["ninja", "ronin", "monge", "batedor", "berserker", "gladiador"]);
  // Antes do primeiro treino, o estilo vem da trilha escolhida (Insanos → Ninja…), para a arte já ser a do mestre dela
  const ESTILO_DA_TRILHA = { insanos: "ninja", academia: "gladiador", calistenia: "monge", cross: "berserker", corrida: "batedor", hibrido: "ronin" };
  const estiloComNiveis = () => { try { const e = estiloAtual().slug || ESTILO_DA_TRILHA[trilha()]; return NIVEIS_ARTE.has(e) ? e : null; } catch { return null; } };
  const avatarClasse = (slug) => { const e = estiloComNiveis(), g = sexoArte(); return e ? `assets/estilos/niveis/avatar/${e}-${g}-${slug}.webp` : `assets/classes/avatar/${slug}-${g}.webp`; };
  // Miniatura (200 px) das cartas para galerias e álbum: a carta inteira (600x900) só abre ao tocar
  const mini = (src) => String(src || "").replace(/^(assets\/(?:estilos\/niveis|classes\/cartas))\/([^/]+\.webp)/, "$1/mini/$2");
  const cartaClasse = (slug, g = sexoArte()) => { const e = estiloComNiveis(); return e ? `assets/estilos/niveis/${e}-${g}-${slug}.webp` : `assets/classes/cartas/${slug}-${g}.webp`; };
  /* ==========================================================
     Álbum de cartas. S.album = { estilo: índice da classe mais alta já alcançada nesse estilo }.
     Chegar a uma classe num estilo libera todas as cartas até ela nesse estilo; treinar outra modalidade
     muda o estilo e abre outra coleção. Masculino e feminino são a mesma carta (segue a escolha do Perfil).
     ========================================================== */
  const ESTILOS_ORDEM = ["ninja", "monge", "gladiador", "batedor", "berserker", "ronin"];
  const albumTotal = () => ESTILOS_ORDEM.length * CLASSES.length;
  const albumTem = (e, ci) => (S.album?.[e] ?? -1) >= ci;
  const albumQtdEstilo = (e) => Math.min(CLASSES.length, (S.album?.[e] ?? -1) + 1);
  const albumQtd = () => soma(ESTILOS_ORDEM.map(albumQtdEstilo));
  const cartaDe = (e, slug, g = sexoArte()) => `assets/estilos/niveis/${e}-${g}-${slug}.webp`;
  // Guarda o estilo e a classe de agora no álbum; devolve as cartas novas ([[estilo, índice], ...])
  function albumAtualizar() {
    const e = estiloComNiveis(); if (!e) return [];
    const n = meuNivel(), antes = S.album?.[e] ?? -1;
    if (n.ci <= antes) return [];
    S.album = { ...(S.album || {}), [e]: n.ci };
    save();
    return CLASSES.slice(antes + 1, n.ci + 1).map((_, i) => [e, antes + 1 + i]);
  }
  function galeriaCartas(n) {
    return `<div class="carta-gal">${CLASSES.map(([slug, nome], i) => `<div class="carta-it${i === n.ci ? " on" : i > n.ci ? " off" : ""}"><img src="${mini(cartaClasse(slug))}" alt="${esc(nome)}${i > n.ci ? " (bloqueada)" : ""}" loading="lazy" decoding="async" width="96" height="144">${i > n.ci ? `<span class="carta-lock">🔒</span>` : ""}</div>`).join("")}</div>
      <a class="alb-link" href="#/album">🃏 Ver álbum de cartas · ${albumQtd()}/${albumTotal()} ›</a>
      <p class="arte-lbl">Gênero do personagem</p><div class="seg arte-seg"><button class="${sexoArte() === "m" ? "on" : ""}" data-arte="m">♂ Masculino</button><button class="${sexoArte() === "f" ? "on" : ""}" data-arte="f">♀ Feminino</button></div>`;
  }

  /* ==========================================================
     Trilhas: cada pessoa escolhe como treina; cada trilha tem etapas com formatura (80% das sessões + um teste de saída).
     O XP é um só (troca de trilha mantém o XP e as formaturas). O Caminho do Monge ("plano") só libera
     depois de concluir o Desafio 21 dias da Mei (usuário novo começa só pela Mei).
     ========================================================== */
  const TRILHAS = {
    insanos: { get nome() { return temInsanity() ? "Insanos" : "Ninja"; }, ic: "🔥", get desc() { return temInsanity() ? "MAX:30 e depois o Insanity: treinos em vídeo, em casa" : "Caminho do Ninja: HIIT em casa, com cronômetro e o movimento na tela"; } },
    academia: { nome: "Academia", ic: "🏋️", desc: "Desafio do Gladiador (30 dias) e depois Hipertrofia contínua" },
    calistenia: { nome: "Calistenia", ic: "🤸", desc: "Desafio 21 dias da Mei no seu nível e depois o Caminho do Monge" },
    cross: { nome: "Cross", ic: "⏱️", desc: "O WOD do seu box: tire uma foto do quadro e eu lanço o treino" },
    hibrido: { nome: "Híbridos", ic: "⚡", get desc() { return temInsanity() ? "Vídeos do Insanos + academia ou calistenia (3 + 2 dias)" : "HIIT do Ninja + academia ou calistenia (3 + 2 dias)"; } },
    ...(RUNC.length ? { corrida: { nome: "Corrida", ic: "🏃", desc: "Corrida ou treino híbrido: o Coach mistura corrida com força (academia ou peso do corpo)" } } : {}),
  };
  // Insanity (vídeos com direitos de terceiros): só para o grupo fechado, liberado pelo admin no console.
  // Sem acesso, as trilhas Insanos e Híbridos seguem com o Caminho do Ninja (HIIT do app, sem vídeo) no lugar do MAX:30 e do Insanity.
  // Enquanto o app não perguntou ao banco (S.acessoInsanity indefinido), quem já tem treinos do Insanity continua com acesso.
  // Atenção: S.insanity é o programa (logs e início), por isso o acesso fica em S.acessoInsanity.
  const temInsanity = () => S.acessoInsanity === true || donoAtivo()
    || (S.acessoInsanity === undefined && ["insanity", "insanity60"].some((k) => Object.keys(S[k]?.logs || {}).length > 0));
  const trilhaOk = (k) => !!TRILHAS[k];
  const trilhasVisiveis = () => Object.entries(TRILHAS).filter(([k]) => trilhaOk(k));
  const trilha = () => (trilhaOk(S.trilha) ? S.trilha : temInsanity() ? "insanos" : "calistenia");
  const forcaHibrido = () => (S.forca === "c21" && IA.c21 ? "c21" : "hiper");
  const formaturas = () => { const f = { ...(S.formaturas || {}) }; if (S.graduadoMax30 && !f.max30) f.max30 = S.graduadoMax30; if (f.adaptacao && !f.glad) f.glad = f.adaptacao; return f; };
  // Programa de vídeo: 80% das sessões do calendário + a última sessão (MAX:30: Cardio Challenge final; Insanity: Fit Test final)
  function progVideo(p) {
    const P = VP[p]; if (!P) return { feitas: 0, precisa: 0, total: 0, final: true, ok: false };
    const sessoes = []; P.semanas.forEach((s, w) => s.dias.forEach((t, d) => t.ids.length && sessoes.push([w, d])));
    const feitosWD = new Set();
    for (const [k, l] of Object.entries(S[p].logs)) if (insDiaOk(p, k) && Number.isInteger(l.w) && insDia(p, l.w, l.d)?.ids.length) feitosWD.add(`${l.w}|${l.d}`);
    for (const l of Object.values(S[p].logs)) for (const wd of l.rep || []) if (insRepFeito(p, l, wd)) feitosWD.add(wd);
    const ult = sessoes[sessoes.length - 1], final = !ult || feitosWD.has(ult.join("|"));
    const feitas = sessoes.filter(([w, d]) => feitosWD.has(`${w}|${d}`)).length, precisa = Math.ceil(sessoes.length * 0.8);
    const tf = ult ? insDia(p, ult[0], ult[1]) : null;
    return { feitas, precisa, total: sessoes.length, final, teste: tf ? `${tf.titulo} (última sessão do calendário)` : "", ok: feitas >= precisa && final };
  }
  const max30Progresso = () => progVideo("insanity");
  // Programa do Coach: 80% das sessões das primeiras semanas (Calistenia 21 dias: 3; academia: 4 de adaptação) + o teste de saída
  function progIA(pk, semanas) {
    const St = S[pk];
    const testeTxt = pk === "glad" ? "o teste de força dos dias 29–30" : pk === "hiper" ? "um recorde de carga em qualquer exercício" : pk === "run" ? "o último treino da 4ª semana" : "o último treino do plano (teste máximo)";
    if (!St?.plano || !St.inicio) return { feitas: 0, precisa: 0, total: 0, final: false, teste: testeTxt, ok: false, semPlano: true };
    const ini = mondayOf(parseKey(St.inicio)), semDe = (k, l) => (Number.isInteger(l.w) && (pk === "c21" || pk === "glad") ? l.w : Math.floor(diffDays(ini, parseKey(k)) / 7));
    const total = soma([...Array(semanas)].map((_, w) => iaSessoesSemana(pk, w).length)), precisa = Math.ceil(total * 0.8);
    const dentro = Object.entries(St.logs).filter(([k, l]) => l.done && semDe(k, l) >= 0 && semDe(k, l) < semanas);
    const feitas = Math.min(total, dentro.length);
    let final;
    if (pk === "hiper") { // teste de saída: bater um recorde de carga em algum exercício
      const melhor = {}; final = false;
      for (const [, l] of Object.entries(St.logs).sort(([a], [b]) => a.localeCompare(b))) for (const [id, s] of Object.entries(l.sets || {})) {
        const kg = Math.max(0, ...(s || []).map((x) => x?.kg || 0)); if (kg > 0 && melhor[id] && kg > melhor[id]) final = true; if (kg) melhor[id] = Math.max(melhor[id] || 0, kg);
      }
    } else { // Calistenia 21 dias: o último treino do plano (teste máximo)
      const ult = iaSessoesSemana(pk, semanas - 1).map((x) => x.dia).sort((a, b) => a - b).pop();
      final = dentro.some(([k, l]) => semDe(k, l) === semanas - 1 && l.d === ult);
    }
    return { feitas, precisa, total, final, teste: testeTxt, ok: total > 0 && feitas >= precisa && final };
  }
  // Etapas de cada trilha: { k (chave da formatura), prog (programa), nome, p (progresso; null = etapa contínua) }
  function etapasDe(t = trilha()) {
    const max30 = { k: "max30", prog: "insanity", nome: "MAX:30", p: () => progVideo("insanity") };
    const ins = VP.insanity60 ? [{ k: "insanity", prog: "insanity60", nome: "Insanity", p: () => progVideo("insanity60") }] : [];
    if (t === "academia") return [...(IA.glad ? [{ k: "glad", prog: "glad", nome: "Desafio do Gladiador · 30 dias", p: () => progIA("glad", 5) }] : []), { k: "hipertrofia", prog: "hiper", nome: "Hipertrofia", p: null }];
    if (t === "calistenia" && IA.c21) return [{ k: "c21", prog: "c21", nome: "Desafio 21 dias da Mei", p: () => progIA("c21", 3) }, { k: "fera", prog: "plano", nome: "Caminho do Monge", p: null }];
    if (t === "calistenia") return [{ k: "fera", prog: "plano", nome: "Caminho do Monge", p: null }];
    if (t === "cross") return [{ k: "box", prog: "cf", nome: "WOD do box", p: null }];
    if (t === "corrida" && IA.run) return [{ k: "base-corrida", prog: "run", nome: "Base de corrida", p: () => progIA("run", 4) }, { k: "performance", prog: "run", nome: "Performance", p: null }]; // o WOD vem do box: sem etapas, XP por sessão
    if (!temInsanity() && VP.ninja) return [{ k: "ninja", prog: "ninja", nome: "Caminho do Ninja", p: () => progVideo("ninja") }, { k: "ciclos", prog: "ninja", nome: "Novos ciclos", p: null }]; // sem o grupo fechado
    return [max30, ...ins, { k: "ciclos", prog: VP.insanity60 ? "insanity60" : "insanity", nome: "Novos ciclos", p: null }]; // insanos e híbridos
  }
  function etapaAtual(t = trilha()) {
    const es = etapasDe(t), f = formaturas();
    const i = es.findIndex((e) => e.p && !f[e.k]);
    return { ...(es[i >= 0 ? i : es.length - 1]), i: i >= 0 ? i : es.length - 1, n: es.length };
  }
  // Treinos por semana que valem a "meta da semana"
  function metaSemana() {
    const t = trilha(), dias = (pk) => Number(String(S[pk]?.perfil?.dias || "").match(/\d/)?.[0]) || 0;
    if (t === "academia") return dias("glad") || dias("hiper") || 4;
    if (t === "calistenia") return dias("c21") || 5;
    if (t === "cross") return 3;
    if (t === "corrida") return dias("run") || 4;
    if (t === "hibrido") return 5;
    return 6;
  }
  const graduado = () => !!formaturas().max30; // formado no MAX:30 (emblema)
  // O dono pode ver o app como um usuário comum (Perfil → "Ver como usuário comum")
  function donoAtivo() { return !!S.dono && !S.verComoMembro; }
  // xTreme Workout: extra do Ninja, liberado com halteres + barra fixa (ou o Passe da Academia) no Arsenal
  function xtArsenal() {
    const inv = Array.isArray(S.inventario) ? S.inventario : S.quiz?.local === "casa-equipamentos" ? (S.quiz.arsenal || []).filter((x) => x !== "nada") : ({ barra: ["barra"], halteres: ["halteres"], academia: ["passe"], praca: ["barra", "paralelas"] }[S.quiz?.local] || []);
    return inv.includes("passe") || ((inv.includes("halteres") || inv.includes("kettlebell")) && inv.includes("barra"));
  }
  const xtLiberado = () => !!IA.xt && ["insanos", "hibrido"].includes(trilha()) && xtArsenal();
  // Caminho do Monge: só após concluir o Desafio 21 dias da Mei. Exceções: dono, quem já
  // treinava no Monge antes da trava (logs existentes) e o fallback sem o catálogo da Mei.
  const mongeLiberado = () => donoAtivo() || !IA.c21 || !!formaturas().c21 || Object.keys(S.logs || {}).length > 0;
  function liberado(k) {
    if (k === "coach") return !!S.coach?.plano;
    if (k === "plano") return mongeLiberado();
    if (donoAtivo()) return true;
    if (VP[k]?.aberto) return true; // Caminho do Ninja: sem direitos de terceiros, liberado para todos
    if (VP[k] && !temInsanity()) return false; // vídeos do Insanity: só o grupo fechado
    if ((k === "glad" || k === "hiper") && ["academia", "hibrido"].includes(trilha())) return true;
    if (k === "xt") return !!IA.xt; // Treino do Mestre Ronin: aparece em todas as trilhas
    const es = etapasDe(), at = etapaAtual();
    if (es.slice(0, at.i + 1).some((e) => e.prog === k)) return true;
    return trilha() === "hibrido" && k === forcaHibrido();
  }
  const travado = (k) => !liberado(k);
  const motivoTrava = (k) => (k === "plano" ? "libera ao concluir o Desafio 21 dias da Mei" : etapasDe().some((e) => e.prog === k) ? `libera na formatura de ${etapaAtual().nome}` : `fora da trilha ${TRILHAS[trilha()].nome}`);
  function aplicarTrava() {
    if (donoAtivo() || liberado(principal())) return;
    escolherPrograma(etapaAtual().prog);
  }
  // Depois de salvar: XP ganho, subida de nível/classe e formatura
  let xpAntes = null;
  function conferirXp(silencioso = false, det = "") {
    const at = etapaAtual();
    if (at.p && at.p().ok) {
      S.formaturas = { ...formaturas(), [at.k]: hojeKey };
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
      const prox = etapaAtual();
      if (!silencioso) setTimeout(() => modalFormatura(at, prox), 600);
    }
    const n = meuNivel(), antes = xpAntes; xpAntes = n;
    const novas = albumAtualizar(); // na abertura do app (silencioso) só registra o que a pessoa já alcançou
    if (silencioso || !antes) return;
    const ganho = n.xp - antes.xp;
    if (ganho > 0) xpToast(ganho, n, det);
    if (n.nivel > antes.nivel) {
      setTimeout(() => modalNivel(n, n.ci > antes.ci, novas.length > 0), 1400);
      setTimeout(() => cgChecar(), 3200);
    }
    else if (novas.length && feitas(linhasLocais()).length) { // trocou de estilo: abriu outra coleção (antes do 1º treino, a carta entra em silêncio)
      setTimeout(() => modalCartasNovas(novas), 1400);
      const E = ESTILOS[novas[0][0]];
      autoPost(`colecao:${novas[0][0]}`, `🃏 Virei ${E.nome} ${E.ic} e ganhei ${novas.length === 1 ? "uma carta nova" : `${novas.length} cartas novas`} no álbum!`);
    }
    if (n.ci > antes.ci) autoPost(`classe:${n.slug}`, `⬆️ Subi para o nível ${n.nivel} e virei ${n.classe}!`);
  }
  function xpToast(ganho, n, det = "") {
    const t = document.createElement("div");
    t.className = "xp-toast"; t.setAttribute("role", "status");
    t.innerHTML = `<img class="xp-av" src="${avatarClasse(n.slug)}" alt="" width="34" height="34"><div><strong>+${ganho} XP</strong>${det ? `<small class="xp-det">${esc(det)}</small>` : ""}<small>Nível ${n.nivel} · ${esc(n.classe)}</small><span class="xp-bar"><i style="width:${n.pct}%"></i></span></div>`;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("on"));
    setTimeout(() => { t.classList.remove("on"); setTimeout(() => t.remove(), 400); }, 2600);
  }
  const DLG_FILA = [];
  function dlgGami(html, ok = "Bora!") {
    let d = document.getElementById("gami-dlg");
    if (!d) { d = document.createElement("dialog"); d.id = "gami-dlg"; document.body.appendChild(d); d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-gami-ok]")) d.close(); });
      d.addEventListener("close", () => { const prox = DLG_FILA.shift(); if (prox) setTimeout(() => dlgGami(...prox), 250); }); }
    // Já tem um modal aberto (nível, classe, carta): o novo entra na fila em vez de atropelar
    // (só entre modais de comemoração; formulários e escolhas continuam trocando o conteúdo na hora)
    const celebra = (h) => /gami-carta|class="htc|gami-crest|ar-dlg/.test(h);
    if (d.open && celebra(html) && celebra(d.innerHTML)) { DLG_FILA.push([html, ok]); return; }
    d.innerHTML = `<div class="gami-box">${html}<button class="btn btn-blue" data-gami-ok>${esc(ok)}</button></div>`;
    if (!d.open) d.showModal();
    requestAnimationFrame(() => { htcInit(); tiltCartas(d); });
  }
  function modalNivel(n, novaClasse, cartaNova = false) {
    dlgGami(`<div class="gami-carta"><img src="${cartaClasse(n.slug)}" alt="Carta da classe ${esc(n.classe)}"></div>
      <p class="gami-k">${novaClasse ? "Nova classe!" : "Subiu de nível!"}</p><h2>${novaClasse ? esc(n.classe) : `Nível ${n.nivel}`}</h2>
      <p class="note">${novaClasse ? `Você agora é <b>${esc(n.classe)}</b> (nível ${n.nivel}).` : `${esc(n.classe)} · faltam ${n.fim - n.xp} XP para o nível ${n.nivel + 1}.`}</p>
      ${cartaNova ? `<a class="gami-tag" href="#/album" data-gami-ok>🃏 Nova carta no álbum ›</a>` : ""}`);
  }
  function modalCartasNovas(novas) {
    const [e, ci] = novas[novas.length - 1], E = ESTILOS[e];
    dlgGami(`<div class="gami-carta"><img src="${cartaDe(e, CLASSES[ci][0])}" alt="Carta ${esc(E.nome)} ${esc(CLASSES[ci][1])}"></div>
      <p class="gami-k">Nova coleção!</p><h2>${E.ic} ${esc(E.nome)}</h2>
      <p class="note">Seu treino mudou e você virou <b>${esc(E.nome)}</b>: ${novas.length === 1 ? "ganhou uma carta nova" : `ganhou ${novas.length} cartas novas`} no álbum.</p>
      <a class="gami-tag" href="#/album" data-gami-ok>🃏 Ver álbum ›</a>`);
  }
  // Carta aberta no álbum: grande, com baixar e compartilhar
  function abrirCarta(e, ci) {
    const [slug, nome, metal] = CLASSES[ci], E = ESTILOS[e];
    dlgGami(`<div class="gami-carta alb-grande"><img src="${cartaDe(e, slug)}" alt="Carta ${esc(E.nome)} ${esc(nome)}"></div>
      <p class="gami-k">${E.ic} ${esc(E.nome)} · ${esc(metal)}</p><h2>${esc(nome)}</h2>
      <div class="alb-acoes"><button class="btn btn-outline" data-carta-baixar="${e}|${ci}|carta">⬇️ Baixar carta</button><button class="btn btn-outline" data-carta-baixar="${e}|${ci}|story">📲 Compartilhar</button></div>`, "Fechar");
  }
  const carregarImg = (src) => new Promise((ok, falha) => { const i = new Image(); i.onload = () => ok(i); i.onerror = falha; i.src = src; });
  // Gera a imagem: "carta" (só a carta) ou "story" (1080x1920 com nome, nível e números reais, para Instagram/WhatsApp)
  async function cartaExportar(e, ci, modo) {
    const [slug, nome] = CLASSES[ci], E = ESTILOS[e], arq = `nexus-quest-${e}-${slug}`;
    try {
      const img = await carregarImg(cartaDe(e, slug));
      const c = document.createElement("canvas"), x = c.getContext("2d");
      if (modo === "carta") { c.width = img.naturalWidth; c.height = img.naturalHeight; x.drawImage(img, 0, 0); }
      else {
        try { await document.fonts.ready; } catch {}
        const fonte = getComputedStyle(document.documentElement).getPropertyValue("--font").trim() || "system-ui, sans-serif";
        const W = 1080, H = 1920; c.width = W; c.height = H;
        const fundo = x.createLinearGradient(0, 0, 0, H); fundo.addColorStop(0, "#111a4a"); fundo.addColorStop(1, "#05060f");
        x.fillStyle = fundo; x.fillRect(0, 0, W, H);
        const brilho = x.createRadialGradient(W / 2, 900, 80, W / 2, 900, 760); brilho.addColorStop(0, "rgba(255,200,90,0.30)"); brilho.addColorStop(1, "rgba(255,200,90,0)");
        x.fillStyle = brilho; x.fillRect(0, 0, W, H);
        x.textAlign = "center";
        x.fillStyle = "#ffd76a"; x.font = `700 34px ${fonte}`; x.fillText(`${E.ic}  ${E.nome.toUpperCase()} · ${nome.toUpperCase()}`, W / 2, 250);
        const cw = 740, ch = cw * 1.5, cx = (W - cw) / 2, cy = 310;
        x.save(); x.shadowColor = "rgba(0,0,0,0.65)"; x.shadowBlur = 70; x.shadowOffsetY = 24;
        x.beginPath(); if (x.roundRect) x.roundRect(cx, cy, cw, ch, 28); else x.rect(cx, cy, cw, ch); x.fillStyle = "#000"; x.fill(); x.restore();
        x.save(); x.beginPath(); if (x.roundRect) x.roundRect(cx, cy, cw, ch, 28); else x.rect(cx, cy, cw, ch); x.clip(); x.drawImage(img, cx, cy, cw, ch); x.restore();
        const n = meuNivel(), k = kpis(linhasLocais());
        x.fillStyle = "#ffffff"; x.font = `800 60px ${fonte}`; x.fillText(nomeCompleto().split(" ")[0], W / 2, cy + ch + 110);
        x.fillStyle = "#b9c3ff"; x.font = `600 36px ${fonte}`;
        x.fillText(k.treinos ? `Nível ${n.nivel} · ${k.treinos} ${k.treinos === 1 ? "treino" : "treinos"} · ${k.dias} ${k.dias === 1 ? "dia" : "dias"} de treino` : `Nível ${n.nivel}`, W / 2, cy + ch + 170);
        x.fillStyle = "#ffd76a"; x.font = `700 32px ${fonte}`; x.fillText("Nexus Quest · fitai.eduardotorres-dev.com.br", W / 2, H - 90);
      }
      const tipo = modo === "carta" ? "image/png" : "image/jpeg";
      const blob = await new Promise((ok) => c.toBlob(ok, tipo, 0.92));
      if (!blob) throw new Error("imagem");
      const file = new File([blob], `${arq}.${modo === "carta" ? "png" : "jpg"}`, { type: tipo });
      if (modo === "story" && navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: "Nexus Quest", text: `Minha carta ${E.nome} ${nome} no Nexus Quest 🃏` }); return; } catch (err) { if (err?.name === "AbortError") return; }
      }
      const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: file.name });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast(modo === "carta" ? "Carta baixada ✓" : "Imagem baixada ✓");
    } catch { toast("Não consegui gerar a imagem da carta."); }
  }
  document.addEventListener("click", (ev) => {
    const ab = ev.target.closest?.("[data-carta]");
    if (ab) { const [e, ci] = ab.dataset.carta.split("|"); abrirCarta(e, Number(ci)); return; }
    const bx = ev.target.closest?.("[data-carta-baixar]");
    if (bx) { const [e, ci, modo] = bx.dataset.cartaBaixar.split("|"); cartaExportar(e, Number(ci), modo); }
  });
  function modalFormatura(et, prox) {
    dlgGami(`<div class="gami-crest metal-ouro"><img class="gm-cls" src="assets/emblemas/graduado-max30.svg" alt=""></div>
      <p class="gami-k">Formatura · +${XP.formatura} XP</p><h2>${esc(et.nome)} concluído!</h2>
      <p class="note">${prox && prox.k !== et.k ? `Próxima etapa liberada: <b>${esc(prox.nome)}</b>. Ela já está na tela inicial.` : "Você fechou a trilha. Agora é bater os próprios recordes."}</p>`);
    if (prox && prox.prog !== principal() && liberado(prox.prog)) { escolherPrograma(prox.prog); render(); }
  }
  // Escolha da trilha (perfil)
  function trilhaHtml() {
    const t = trilha();
    return `<div class="field"><span class="field-lbl">Sua trilha · dá para trocar quando quiser, o XP continua</span>
      <div class="trilhas">${trilhasVisiveis().map(([k, x]) => `<button class="trilha-opt${t === k ? " on" : ""}" data-trilha="${k}"><span class="tr-ic">${x.ic}</span><span class="tr-txt"><strong>${esc(x.nome)}</strong><small>${esc(x.desc)}</small></span>${t === k ? "<b>✓</b>" : ""}</button>`).join("")}</div>
      ${t === "hibrido" ? `<div class="seg" style="margin-top:8px"><button class="${forcaHibrido() === "hiper" ? "on" : ""}" data-forca="hiper">Força na academia</button>${IA.c21 ? `<button class="${forcaHibrido() === "c21" ? "on" : ""}" data-forca="c21">Força na calistenia</button>` : ""}</div>` : ""}</div>`;
  }
  // Card do nível no perfil
  function nivelCard() {
    const n = meuNivel(), at = etapaAtual(), g = at.p ? at.p() : null, prox = CLASSES[n.ci + 1], T = TRILHAS[trilha()];
    const etapas = etapasDe(), f = formaturas();
    return `<div class="nivel-card metal-${n.metal}">
      ${S.ficha ? "" : `<div class="nc-crest nc-arte metal-${n.metal}"><img src="${avatarClasse(n.slug)}" alt="Classe ${esc(n.classe)}"></div>`}
      <div class="nc-txt"><span class="nc-k">Nível ${n.nivel}${n.nivel >= NIVEL_MAX ? " · máximo" : ""} · ${T.ic} ${esc(T.nome)}</span><strong>${esc(n.classe)}${estiloTxt() ? ` <span class="nc-estilo">${esc(estiloTxt())}</span>` : ""}</strong>
        <span class="xp-bar"><i style="width:${n.pct}%"></i></span>
        <small>${n.xp.toLocaleString("pt-BR")} XP${n.nivel < NIVEL_MAX ? ` · faltam ${(n.fim - n.xp).toLocaleString("pt-BR")} para o nível ${n.nivel + 1}` : ""}${prox ? ` · ${esc(prox[1])} no nível ${(n.ci + 1) * 5 + 1}` : ""}</small></div></div>
      ${galeriaCartas(n)}
      ${S.dono ? `<button class="btn btn-outline ver-membro" id="ver-membro">${S.verComoMembro ? "👁️ Vendo como usuário comum · voltar à visão de dono" : "👁️ Ver como usuário comum"}</button>` : ""}
      ${at.n === 1 && !g ? `<div class="grad-box"><div class="sec-head"><h2>${esc(at.nome)}</h2></div>
        <p class="note small">Cada WOD concluído vale ${XP.cf} XP, e cada PR (carga ou WOD repetido mais rápido) +${XP.recorde}. Bata a meta de ${metaSemana()} treinos na semana para ganhar +${XP.semana}.</p></div>` : `<div class="grad-box"><div class="sec-head"><h2>Etapa ${at.i + 1} de ${at.n} · ${esc(at.nome)}</h2>${g && !g.semPlano ? `<span>${g.feitas}/${g.precisa} sessões</span>` : ""}</div>
        <ol class="etapas">${etapas.map((e, i) => `<li class="${f[e.k] ? "ok" : i === at.i ? "on" : ""}">${f[e.k] ? "✓ " : ""}${esc(e.nome)}</li>`).join("")}</ol>
        ${g ? `<span class="xp-bar"><i style="width:${Math.min(100, Math.round((g.feitas / Math.max(1, g.precisa)) * 100))}%"></i></span>
        <p class="note small">${g.semPlano ? `Monte seu treino com o Coach (tela inicial) para começar a contar. ` : ""}Formatura: ${g.precisa ? `${g.precisa} de ${g.total} sessões` : "80% das sessões"} e <b>${esc(g.teste)}</b>${g.final ? " ✓" : ""}. Vale +${XP.formatura} XP${etapas[at.i + 1] ? ` e libera <b>${esc(etapas[at.i + 1].nome)}</b>` : ""}.</p>` : `<p class="note small">Etapa contínua: o Coach renova o plano em ciclos. Bata a meta da semana e os seus recordes para subir de nível.</p>`}
        <p class="note small">${liberado("plano") ? "O Caminho do Monge está liberado como apoio para as barras." : "O Caminho do Monge libera ao concluir o Desafio 21 dias da Mei."}</p></div>`}
      <details class="xp-regras"><summary>Como ganhar XP</summary><ul class="note small">
        <li>Vídeo principal: ${XP.video} · Pulse: ${XP.pulse} · Abdômen: ${XP.abs}</li>
        <li>Treino concluído (academia, calistenia): ${XP.sessao} + até ${XP.volumeMax} pelo volume · WOD do Cross: ${XP.cf}</li>
        <li>Recorde (Max Out, carga, repetições ou PR do Cross): +${XP.recorde} · Cardio Challenge ou Fit Test: +${XP.teste}</li>
        <li>Meta da semana (${metaSemana()} treinos de seg a dom): +${XP.semana}, e +${XP.semanaSeguida} por semana seguida (até +${XP.semanaSeguidaMax})</li>
        <li>Corrida ou esteira pelo print: ${ATIV.corrida.base} + ${ATIV.corrida.porKm} por km (até +${ATIV.corrida.max}) · Bike: ${ATIV.bike.base} + ${ATIV.bike.porKm} por km · Caminhada: ${ATIV.caminhada.base} + ${ATIV.caminhada.porKm} por km</li>
        <li>Meta de água: +${XP.agua} · Desafio da guilda: +${XP.desafio} · 2º treino no mesmo dia vale metade</li>
        <li>Formatura de cada etapa: +${XP.formatura}</li>
        <li>Classe nova a cada 5 níveis: ${CLASSES.map((c) => c[1]).join(" → ")}</li></ul></details>
      <details class="xp-regras"><summary>O que é cada coisa</summary><ul class="note small">
        <li><b>Nível</b>: quanto você treina. Sobe com o XP, do 1 ao ${NIVEL_MAX}.</li>
        <li><b>Classe</b>: o título do seu nível, com carta nova a cada 5 níveis (Recruta, Escudeiro…).</li>
        <li><b>Estilo</b>: como você treina: ${Object.values(ESTILOS).map((e) => `${e.ic} ${e.nome} (${LIGA_T[e.liga].nome})`).join(", ")}. Você vira Ronin com duas modalidades com 25% ou mais dos treinos, ou com 3 modalidades com 2 treinos ou mais em cada.</li>
        <li><b>Trilha</b>: o plano que o app te passa (etapas e formaturas).</li>
        <li><b>Guilda</b>: os amigos com quem você compete no ranking e nos desafios.</li></ul></details>`;
  }
  // Selo pequeno de nível (ranking da guilda, perfil de membro)
  const nivelSelo = (cfg) => (cfg && cfg.nivel_xp ? `<span class="nv-selo metal-${esc(CLASSES[Math.min(9, Math.floor((cfg.nivel_xp - 1) / 5))][2])}" title="${esc(CLASSES[Math.min(9, Math.floor((cfg.nivel_xp - 1) / 5))][1])}${ESTILOS[cfg.estilo] ? ` · ${ESTILOS[cfg.estilo].nome}` : ""}"><img src="${classeImg(CLASSES[Math.min(9, Math.floor((cfg.nivel_xp - 1) / 5))][0])}" alt="" width="16" height="16">${Number(cfg.nivel_xp) || 1}${ESTILOS[cfg.estilo] ? `<span class="nv-es">${ESTILOS[cfg.estilo].ic}</span>` : ""}</span>` : "");

  const CONQ = [
    ["primeiro", "🎯", "Primeiro treino", (m) => [m.treinos, 1]],
    ["t10", "💪", "10 treinos", (m) => [m.treinos, 10]],
    ["t25", "🔥", "25 treinos", (m) => [m.treinos, 25]],
    ["t50", "⚡", "50 treinos", (m) => [m.treinos, 50]],
    ["t100", "🏆", "100 treinos", (m) => [m.treinos, 100]],
    ["seq3", "📅", "3 dias seguidos", (m) => [m.melhor, 3]],
    ["seq7", "🗓️", "7 dias seguidos", (m) => [m.melhor, 7]],
    ["seq14", "🧱", "14 dias seguidos", (m) => [m.melhor, 14]],
    ["seq30", "👑", "30 dias seguidos", (m) => [m.melhor, 30]],
    ["semana5", "🚀", "5 treinos numa semana", (m) => [m.melhorSemana, 5]],
    ["h10", "⏱️", "10 horas de treino", (m) => [m.horas, 10]],
    ["h50", "⌛", "50 horas de treino", (m) => [m.horas, 50]],
    ["maxout", "🥵", "Primeiro Max Out", (m) => [m.maxouts, 1]],
    ["maxrec", "📈", "Recorde de Max Out", (m) => [m.recordes, 1]],
    ["fim1", "🏆", "Primeiro treino até o fim, sem Max Out", (m) => [m.fim, 1]],
    ["fim5", "🦘", "5 vídeos até o fim (+100 XP)", (m) => [m.fim, 5]],
    ["fim10", "🔥", "10 vídeos até o fim (+200 XP)", (m) => [m.fim, 10]],
    ["fimtodos", "👑", "Todos os vídeos até o fim (+500 XP)", (m) => [m.fim, m.fimTodos || 99]],
    ["ins24", "🌀", "24 treinos de Insanity", (m) => [m.insanity, 24]],
    ["ins48", "💀", "Insanity completo (48)", (m) => [m.insanity, 48]],
    ["fit1", "📋", "Primeiro Fit Test", (m) => [m.fits, 1]],
    ["fit50", "📈", "+50 reps no Fit Test", (m) => [m.fitEvo, 50]],
    ["fit5", "🏁", "5 Fit Tests (Insanity completo)", (m) => [m.fits, 5]],
    ["grupo", "🤝", "Entrou numa guilda", (m) => [m.grupos, 1]],
    ["desafio1", "⚔️", "Primeiro desafio", (m) => [m.desafios, 1]],
    ["desafio5", "🥋", "5 desafios", (m) => [m.desafios, 5]],
    ["desafio10", "🦾", "10 desafios", (m) => [m.desafios, 10]],
    ["agua1", "💧", "Bateu a meta de água", (m) => [m.aguaMetas, 1]],
    ["aguas10", "🥤", "10 L de água numa semana", (m) => [m.aguaSemana, 10]],
    ["aguas15", "🚰", "15 L de água numa semana", (m) => [m.aguaSemana, 15]],
    ["aguas20", "🌊", "20 L de água numa semana", (m) => [m.aguaSemana, 20]],
    ["aguaseq7", "🐳", "7 dias seguidos na meta de água", (m) => [m.aguaSeq, 7]],
    ["agua100", "🏝️", "100 L de água no total", (m) => [m.aguaTotal, 100]],
    ["max30s1", "🛡️", "1ª semana do MAX:30 completa", (m) => [m.max30s1, 1]],
    ["barra1", "🧗", "Primeira barra registrada", (m) => [m.barras, 1]],
    ["grad30", "🎓", "Formado no MAX:30", (m) => [m.grad, 1]],
    ["run1", "👟", "Primeira corrida", (m) => [m.corridas, 1]],
    ["run3k", "🌱", "3 km numa corrida", (m) => [m.maiorCorrida, 3]],
    ["run5k", "🥉", "5 km numa corrida", (m) => [m.maiorCorrida, 5]],
    ["run7k", "🎽", "7 km numa corrida", (m) => [m.maiorCorrida, 7]],
    ["run10k", "🥈", "10 km numa corrida", (m) => [m.maiorCorrida, 10]],
    ["run21k", "🥇", "Meia maratona (21 km)", (m) => [m.maiorCorrida, 21]],
    ["run42k", "🏅", "Maratona (42 km)", (m) => [m.maiorCorrida, 42]],
    ["sub30", "⚡", "5 km abaixo de 30 min", (m) => [m.melhor5k && m.melhor5k < 1800 ? 1 : 0, 1]],
    ["sub25", "💨", "5 km abaixo de 25 min", (m) => [m.melhor5k && m.melhor5k < 1500 ? 1 : 0, 1]],
    ["km50", "🛣️", "50 km correndo", (m) => [m.kmCorrida, 50]],
    ["km100", "🌎", "100 km correndo", (m) => [m.kmCorrida, 100]],
    ["km250", "🚀", "250 km correndo", (m) => [m.kmCorrida, 250]],
    ["runsem3", "📆", "3 corridas numa semana", (m) => [m.corridasSemana, 3]],
    ["elev100", "⛰️", "100 m de subida numa corrida", (m) => [m.maiorElev, 100]],
    ["elev300", "🏔️", "300 m de subida numa corrida", (m) => [m.maiorElev, 300]],
    ["elev1000", "🦅", "Rei da montanha: 1.000 m de subida no total", (m) => [m.elevTotal, 1000]],
    ["esteira1", "🏃", "Primeira corrida na esteira", (m) => [m.esteiras, 1]],
    ["esteira10", "⚙️", "10 corridas na esteira", (m) => [m.esteiras, 10]],
    ["obst1", "🧗", "Primeira corrida com obstáculos", (m) => [m.obstaculos, 1]],
    ["obst3", "🪢", "3 corridas com obstáculos", (m) => [m.obstaculos, 3]],
    ["hyrox1", "🏋️", "Primeiro Hyrox", (m) => [m.hyrox, 1]],
    ["hyrox90", "⏱️", "Hyrox abaixo de 1h30", (m) => [m.melhorHyrox && m.melhorHyrox < 5400 ? 1 : 0, 1]],
    ["hyrox75", "🚀", "Hyrox abaixo de 1h15", (m) => [m.melhorHyrox && m.melhorHyrox < 4500 ? 1 : 0, 1]],
    ["bike50", "🚴", "50 km de bike numa saída", (m) => [m.maiorBike, 50]],
    ["hibrido1", "🦾", "Dia híbrido: corrida + força", (m) => [m.diaHibrido, 1]],
    ["planorun10", "🧭", "10 treinos do plano de corrida", (m) => [m.planoRun, 10]],
  ];
  // Emblemas desenhados (assets/emblemas); as outras conquistas usam o emoji
  const CONQ_IMG = { seq7: "sequencia-7", maxrec: "recorde-max-out", aguaseq7: "hidratado-7", max30s1: "max30-semana-1", barra1: "primeira-barra", grad30: "graduado-max30" };
  const conqIc = (id, ic) => (CONQ_IMG[id] ? `<img class="b-img" src="assets/emblemas/${CONQ_IMG[id]}.svg" alt="" width="44" height="44">` : ic);
  const CONQI = Object.fromEntries(CONQ.map((c) => [c[0], c]));
  // XP das conquistas de corrida (uma vez cada)
  const CONQ_XP = { run1: 20, run3k: 25, run5k: 40, run7k: 50, run10k: 75, run21k: 150, run42k: 300, sub30: 50, sub25: 75, km50: 50, km100: 100, km250: 200, runsem3: 40,
    elev100: 30, elev300: 60, elev1000: 100, esteira1: 20, esteira10: 50, obst1: 60, obst3: 100, hyrox1: 100, hyrox90: 100, hyrox75: 150, planorun10: 50 };
  const conqXp = () => soma(Object.keys(S.conquistas || {}).map((k) => CONQ_XP[k] || 0));
  function verificarConquistas(silencioso = false) {
    const m = metricasConquista(linhasLocais());
    S.conquistas = S.conquistas || {};
    const novas = CONQ.filter(([id, , , f]) => { const [v, alvo] = f(m); return v >= alvo && !S.conquistas[id]; });
    novas.forEach(([id]) => (S.conquistas[id] = hojeKey));
    if (novas.length) {
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
      if (!silencioso) novas.slice(0, 2).forEach(([id, ic, nome], i) => setTimeout(() => toast(`${ic} Nova conquista: ${nome}!${CONQ_XP[id] ? ` +${CONQ_XP[id]} XP` : ""}`), i * 2600));
    }
    if (uid && sb) {
      const todas = Object.keys(S.conquistas).filter((c) => CONQI[c] && enviados[`${uid}|conq|${c}`] !== "1");
      if (todas.length) sb.from("conquistas").upsert(todas.map((codigo) => ({ usuario_id: uid, codigo })), { onConflict: "usuario_id,codigo", ignoreDuplicates: true })
        .then(({ error }) => { if (!error) { todas.forEach((c) => (enviados[`${uid}|conq|${c}`] = "1")); guardarEnviados(); } });
    }
  }
  // Um selo por vídeo do MAX:30: acende quando a pessoa vai até o fim sem Max Out (+50 XP cada)
  function fimGrade() {
    const ids = VIDS_FIM(); if (!ids.length) return "";
    const fz = fimVideos(linhasLocais()), n = ids.filter((id) => fz[id]).length;
    return `<div class="fim-box"><div class="fim-head"><b>🏆 Até o fim · sem Max Out</b><small>${n}/${ids.length} vídeos · +${XP.fimVideo} XP cada</small></div>
      <div class="fim-grid">${ids.map((id) => `<div class="fim-v${fz[id] ? " on" : ""}" title="${esc(INSV[id].nome)}"><span>${fz[id] ? "🏆" : "🔒"}</span><strong>${esc(INSV[id].nome)}</strong><small>${fz[id] ? ddmm(fz[id]) : `+${XP.fimVideo} XP`}</small></div>`).join("")}</div></div>`;
  }
  function medalhas() {
    const m = metricasConquista(linhasLocais()), S2 = S.conquistas || {};
    const ganhas = CONQ.filter(([id]) => S2[id]).length;
    return `${fimGrade()}<p class="note small">${ganhas} de ${CONQ.length} conquistas</p><div class="badges">${CONQ.map(([id, ic, nome, f]) => {
      const [v, alvo] = f(m), ok = !!S2[id];
      return `<div class="badge${ok ? " on" : ""}" title="${esc(nome)}"><span class="b-ic">${conqIc(id, ic)}</span><strong>${esc(nome)}</strong><small>${ok ? `Desde ${ddmm(S2[id])}` : `${Math.min(v, alvo)}/${alvo}`}</small>${CONQ_XP[id] ? `<em class="b-xp">+${CONQ_XP[id]} XP</em>` : ""}</div>`;
    }).join("")}</div>`;
  }

  /* ---------- Avatar e foto de perfil ---------- */
  const iniciais = (n) => String(n || "?").trim().split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase() || "?";
  /* Avatar Group (ProfitizeBuild), portado do componente React para JS puro: fotos redondas sobrepostas; a do mouse,
     do foco ou do toque sobe 10 px, passa para a frente e mostra o nome num balão que salta (mola em CSS); o resto vira "+N".
     ids: ids de G.perfis. opts: { max, size, overlap, label, link (abre o perfil do membro), estatico (dentro de um link) } */
  function avatarGroup(ids, { max = 5, size = 40, overlap = 14, label = "Participantes", link = false, estatico = false } = {}) {
    const vis = ids.slice(0, max), extra = ids.length - vis.length;
    return `<ul class="ag-group" aria-label="${esc(label)}"${estatico ? " data-ag-estatico" : ""}>${vis.map((id, i) => {
      const p = G.perfis[id] || CL.perfis[id] || (id === uid ? { nome: nomeCompleto(), foto_url: S.user?.foto } : null), nome = (p?.nome || "Atleta").split(" ")[0] + (id === uid ? " (você)" : "");
      const foto = p?.foto_url ? `<img class="ag-photo" src="${esc(p.foto_url)}" alt="${esc(p.nome || "Atleta")}" width="${size}" height="${size}" draggable="false" referrerpolicy="no-referrer" loading="lazy">`
        : `<span class="ag-photo ag-ini" style="font-size:${Math.round(size * 0.34)}px" role="img" aria-label="${esc(p?.nome || "Atleta")}">${esc(iniciais(p?.nome))}</span>`;
      const tag = link && !estatico ? "a" : "span", attrs = link && !estatico ? `href="#/grupo/membro/${esc(id)}"` : estatico ? "" : 'tabindex="0"';
      return `<li class="ag-item" style="width:${size}px;height:${size}px;z-index:${vis.length - i};margin-left:${i ? -overlap : 0}px">
        <${tag} class="ag-avatar" ${attrs}>${foto}</${tag}><span class="ag-tip" style="top:${Math.round(-size * 0.7)}px" aria-hidden="true">${esc(nome)}</span></li>`;
    }).join("")}${extra > 0 ? `<li class="ag-item ag-extra" role="img" aria-label="Mais ${extra}" style="width:${size}px;height:${size}px;margin-left:-${overlap}px;z-index:0;font-size:${Math.round(size * 0.32)}px">+${extra}</li>` : ""}</ul>`;
  }
  {
    const ativar = (li) => { document.querySelectorAll(".ag-item[data-active]").forEach((x) => x !== li && x.removeAttribute("data-active")); li?.setAttribute("data-active", ""); };
    const item = (e) => { const li = e.target.closest?.(".ag-item:not(.ag-extra)"); return li && li.closest(".ag-group") ? li : null; };
    document.addEventListener("pointerover", (e) => { if (e.pointerType !== "touch") { const li = item(e); if (li) ativar(li); } });
    document.addEventListener("pointerout", (e) => { if (e.pointerType === "touch") return; const li = item(e); if (li && !li.contains(e.relatedTarget)) li.removeAttribute("data-active"); });
    document.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      const li = item(e);
      if (li && !li.closest("[data-ag-estatico]")) ativar(li); else ativar(null); // toque fora esconde
    });
    document.addEventListener("focusin", (e) => { const li = item(e); if (li && e.target.matches(":focus-visible")) ativar(li); });
    document.addEventListener("focusout", (e) => { const li = item(e); if (li) li.removeAttribute("data-active"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const li = item(e); if (li?.hasAttribute("data-active")) { e.preventDefault(); li.removeAttribute("data-active"); } } });
  }
  const avatar = (p, s = 36) => p && p.foto_url
    ? `<img class="av" src="${esc(p.foto_url)}" width="${s}" height="${s}" alt="" referrerpolicy="no-referrer" loading="lazy">`
    : `<span class="av av-ini" style="width:${s}px;height:${s}px;font-size:${Math.round(s * 0.38)}px">${esc(iniciais(p && p.nome))}</span>`;
  function reduzirFoto(arquivo, lado = 320) {
    return new Promise((ok, falha) => {
      const img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = () => {
        const c = document.createElement("canvas"); c.width = c.height = lado;
        const m = Math.min(img.width, img.height);
        c.getContext("2d").drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, lado, lado);
        URL.revokeObjectURL(url);
        c.toBlob((b) => (b ? ok(b) : falha(new Error("foto"))), "image/jpeg", 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); falha(new Error("foto")); };
      img.src = url;
    });
  }
  async function trocarFoto(arquivo) {
    if (!arquivo || !/^image\//.test(arquivo.type)) { toast("Escolha uma imagem."); return; }
    try {
      const blob = await reduzirFoto(arquivo);
      if (uid && sb) {
        toast("Enviando foto…");
        const caminho = `${uid}/perfil.jpg`;
        const up = await sb.storage.from("fotos").upload(caminho, blob, { upsert: true, contentType: "image/jpeg", cacheControl: "3600" });
        if (up.error) throw up.error;
        const url = `${sb.storage.from("fotos").getPublicUrl(caminho).data.publicUrl}?v=${Date.now()}`;
        const { error } = await sb.from("perfis").update({ foto_url: url }).eq("id", uid);
        if (error) throw error;
        S.user.foto = url; G.carregadoEm = 0;
      } else {
        S.fotoLocal = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });
      }
      save(); render(); toast("Foto atualizada ✓");
    } catch { toast("Não consegui trocar a foto. Tente outra imagem."); }
  }
  async function trocarNome() {
    const n = prompt("Seu nome:", S.user ? S.user.nome : "");
    if (n === null) return;
    const nome = n.trim().slice(0, 60);
    if (!nome) return;
    if (uid && sb) { const { error } = await sb.from("perfis").update({ nome }).eq("id", uid); if (error) { toast("Não consegui salvar o nome."); return; } G.carregadoEm = 0; }
    if (S.user) { S.user.nome = nome; S.user.primeiro = nome.split(" ")[0]; }
    save(); render();
  }

  /* ---------- Grupos ---------- */
  const G = { grupos: null, sel: null, membros: [], perfis: {}, linhas: [], agua: [], conq: [], desafios: [], feitos: [], meusDesafios: null, carregadoEm: 0, carregando: false, erro: false, periodo: "semana", rank: "treinos" };
  async function carregarGrupos(forcar = false) {
    if (!uid || !sb || G.carregando) return;
    if (!forcar && G.grupos && Date.now() - G.carregadoEm < 60000) return;
    G.carregando = true;
    try {
      const { data, error } = await sb.from("grupos").select("id, nome, codigo, meta_semanal, dono, criado_em").order("criado_em");
      if (error) throw error;
      G.grupos = data || [];
      if (!G.grupos.some((g) => g.id === G.sel)) G.sel = G.grupos[0]?.id || null;
      const meus = await sb.from("desafio_feitos").select("desafio_id").eq("usuario_id", uid);
      if (!meus.error) { G.meusDesafios = (meus.data || []).length; if (S.desafiosN !== G.meusDesafios) { S.desafiosN = G.meusDesafios; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} } }
      if (G.sel) await carregarGrupo(G.sel);
      else { G.desafios = []; G.feitos = []; }
      // Pessoas de todas as minhas guildas (para convidar para a dupla quem está em outra guilda)
      const gids = G.grupos.map((g) => g.id);
      if (gids.length > 1) {
        const mm = await sb.from("membros").select("usuario_id, grupo_id").in("grupo_id", gids);
        G.todosMembros = mm.data || [];
        const ids = [...new Set(G.todosMembros.map((m) => m.usuario_id))].filter((id) => !G.perfis[id]);
        const pf = ids.length ? await sb.from("perfis").select("id, nome, foto_url, config").in("id", ids) : { data: [] };
        G.perfisT = { ...Object.fromEntries((pf.data || []).map((x) => [x.id, x])), ...G.perfis };
      } else { G.todosMembros = (G.membros || []).map((id) => ({ usuario_id: id, grupo_id: G.sel })); G.perfisT = { ...G.perfis }; }
      G.carregadoEm = Date.now(); G.erro = false;
    } catch (e) { console.error("grupos", e); G.erro = true; G.carregadoEm = Date.now(); if (!G.grupos) G.grupos = []; }
    G.carregando = false;
    if (/^#\/(grupo|home|recruta)/.test(location.hash)) render();
    if (tabAtual) setToolbar(tabAtual);
    if (!G.erro) { setTimeout(d7PopupConvite, 700); setTimeout(cgChecar, 1500); }
  }
  async function carregarGrupo(id) {
    const ms = await sb.from("membros").select("usuario_id").eq("grupo_id", id);
    const ids = (ms.data || []).map((m) => m.usuario_id);
    const desde = PERIODOS.tudo[1]();
    const [pf, tr, cq] = await Promise.all([
      sb.from("perfis").select("id, nome, foto_url, config").in("id", ids),
      sb.from("treinos").select("usuario_id, data, programa, titulo, concluido, minutos, detalhes, atualizado_em").in("usuario_id", ids).gte("data", keyOf(addDays(parseKey(desde), -35))),
      sb.from("conquistas").select("usuario_id, codigo, ganha_em").in("usuario_id", ids).order("ganha_em", { ascending: false }).limit(30),
    ]);
    const ag = await sb.from("agua").select("usuario_id, data, ml, meta, atualizado_em").in("usuario_id", ids).gte("data", desde);
    G.agua = ag.data || [];
    const ds = await sb.from("desafios").select("id, semana, titulo, descricao, link, medida, capa, prazo, criado_por, criado_em").eq("grupo_id", id).gte("semana", keyOf(addDays(mondayOf(hoje), -7 * 11))).order("semana", { ascending: false });
    const dids = (ds.data || []).map((d) => d.id);
    const fs = dids.length ? await sb.from("desafio_feitos").select("desafio_id, usuario_id, resultado, prova, feito_em").in("desafio_id", dids) : { data: [] };
    G.desafios = ds.data || []; G.feitos = fs.data || [];
    const capas = G.desafios.filter((d) => d.capa).slice(0, 6).map((d) => d.capa); // capa do vídeo (bucket "posts", só a guilda vê)
    G.capas = {};
    if (capas.length) { const { data } = await sb.storage.from("posts").createSignedUrls(capas, 6 * 3600); (data || []).forEach((x) => x.signedUrl && (G.capas[x.path] = x.signedUrl)); }
    G.membros = ids;
    G.perfis = Object.fromEntries((pf.data || []).map((p) => [p.id, p]));
    G.linhas = tr.data || [];
    G.conq = cq.data || [];
    try { await carregarMural(id); } catch (e) { console.error("mural", e); M.posts = []; }
  }
  const grupoSel = () => (G.grupos || []).find((g) => g.id === G.sel) || null;
  const linhasDe = (id) => (id === uid ? linhasLocais().map((r) => ({ ...r, usuario_id: uid })) : (G.membros.includes(id) ? G.linhas : CL.linhas).filter((r) => r.usuario_id === id));
  const linhasGrupo = () => G.membros.flatMap(linhasDe);
  // Água de cada pessoa da guilda (a minha vem do aparelho, que está sempre em dia)
  const aguaDe = (id) => (id === uid ? aguaLinhas().map((r) => ({ ...r, usuario_id: uid })) : (G.membros.includes(id) ? G.agua : CL.agua).filter((r) => r.usuario_id === id));
  const aguaGrupo = () => G.membros.flatMap(aguaDe);
  const mlNoPeriodo = (lista, ini, fim = hojeKey) => soma(lista.filter((r) => r.data >= ini && r.data <= fim).map((r) => r.ml));
  // Plano grátis: até 2 guildas (criadas ou de outros). O banco também barra (gatilho membros_limite).
  const LIMITE_GUILDAS_GRATIS = 2;
  function guildaLimite() {
    evento("pro_limite");
    dlgGami(`<div class="hp-dlg"><p class="gami-k">Plano grátis</p><h2>🏰 ${LIMITE_GUILDAS_GRATIS} guildas</h2>
      <p class="note">No grátis você participa de até ${LIMITE_GUILDAS_GRATIS} guildas. Com o <b>Nexus Quest Pro</b>, as guildas são ilimitadas. Para entrar em outra agora, saia de uma das suas.</p>
      <a class="gami-tag" href="#/pro" data-gami-ok>⭐ Conhecer o Pro ›</a></div>`, "Entendi");
  }
  const guildaCheia = () => uid && !ehPro() && (G.grupos || []).length >= LIMITE_GUILDAS_GRATIS;
  async function entrarComCodigo(codigo) {
    codigo = String(codigo || "").trim().toUpperCase();
    if (!codigo) return;
    if (!uid) { S.convite = codigo; S.logado = false; save(); toast("Entre com sua conta para participar da guilda."); location.hash = "#/login"; return; }
    if (guildaCheia() && !(G.grupos || []).some((g) => g.codigo === codigo)) { S.convite = null; save(); guildaLimite(); return; }
    const { data, error } = await sb.rpc("entrar_grupo", { p_codigo: codigo });
    S.convite = null; save();
    if (error && /limite_grupos_gratis/.test(error.message)) { guildaLimite(); return; }
    if (error) { toast(/codigo_invalido/.test(error.message) ? "Código não encontrado. Confira com quem te convidou." : /muitos_grupos/.test(error.message) ? "Você já está em guildas demais." : "Não consegui entrar na guilda agora."); return; }
    G.sel = data.id; await carregarGrupos(true); verificarConquistas();
    toast(`Você entrou na guilda ${data.nome}! 🤝`);
    location.hash = "#/grupo";
  }
  async function criarGrupo() {
    if (guildaCheia()) { guildaLimite(); return; }
    const nome = (prompt("Nome da guilda (ex.: Amigos do treino):") || "").trim().slice(0, 40);
    if (!nome) return;
    const meta = parseInt(prompt("Meta de treinos da guilda por semana (somando todo mundo):", "12"), 10);
    const { data, error } = await sb.rpc("criar_grupo", { p_nome: nome, p_meta: meta > 0 && meta <= 500 ? meta : 12 });
    if (error && /limite_grupos_gratis/.test(error.message)) { guildaLimite(); return; }
    if (error) { toast(/muitos_grupos/.test(error.message) ? "Você já criou guildas demais." : "Não consegui criar a guilda agora."); return; }
    G.sel = data.id; await carregarGrupos(true); verificarConquistas();
    toast("Guilda criada! Agora convide a galera. 🔥");
  }
  function convidar(g) {
    const link = `${location.origin}/#/grupo/entrar/${g.codigo}`;
    const txt = `Bora treinar comigo no Nexus Quest? 💪 Entra na guilda "${g.nome}": ${link} (código ${g.codigo})`;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title: "Nexus Quest", text: txt }).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Convite copiado. Cole no WhatsApp. 📲"), () => prompt("Copie o convite:", txt));
    else prompt("Copie o convite:", txt);
  }

  // Medalhas da guilda (calculadas nas últimas 12 semanas)
  function medalhasGrupo(g) {
    const rows = feitas(linhasGrupo()).filter((r) => r.data >= PERIODOS.tudo[1]());
    const semanas = {}, porDia = {};
    rows.forEach((r) => { const s = keyOf(mondayOf(parseKey(r.data))); semanas[s] = (semanas[s] || 0) + 1; (porDia[r.data] = porDia[r.data] || new Set()).add(r.usuario_id); });
    const metas = Object.entries(semanas).filter(([s, n]) => s < keyOf(mondayOf(hoje)) && n >= g.meta_semanal).length + ((semanas[keyOf(mondayOf(hoje))] || 0) >= g.meta_semanal ? 1 : 0);
    const todos = G.membros.length > 1 ? Object.values(porDia).filter((s) => s.size >= G.membros.length).length : 0;
    const seq = sequencias(rows.map((r) => ({ ...r, concluido: true }))).melhor;
    const lista = [
      ["🎯", "Meta da semana", metas, 1, `${metas} ${metas === 1 ? "semana" : "semanas"}`],
      ["🙌", "Todo mundo treinou", todos, 1, `${todos} ${todos === 1 ? "dia" : "dias"}`],
      ["🔥", "Guilda em chamas", seq, 7, seq >= 7 ? `${seq} dias seguidos` : `${seq}/7 dias seguidos`],
      ["💯", "100 treinos juntos", rows.length, 100, `${Math.min(rows.length, 100)}/100`],
      ...(() => { const sem = {}, dias = {};
        aguaGrupo().filter((r) => r.data >= PERIODOS.tudo[1]()).forEach((r) => { const k = keyOf(mondayOf(parseKey(r.data))); sem[k] = (sem[k] || 0) + r.ml; if (r.ml >= r.meta) (dias[r.data] = dias[r.data] || new Set()).add(r.usuario_id); });
        const melhor = Math.max(0, ...Object.values(sem)), todos = G.membros.length > 1 ? Object.values(dias).filter((x) => x.size >= G.membros.length).length : 0;
        return [["💧", "100 L numa semana", melhor, 100000, `${fmtL(Math.min(melhor, 100000))}/100 L`], ["🌊", "Todo mundo hidratado", todos, 1, `${todos} ${todos === 1 ? "dia" : "dias"}`]]; })(),
      ["⚔️", "4 desafios da semana", ...(() => { const n = G.desafios.filter((d) => G.feitos.some((f) => f.desafio_id === d.id)).length; return [n, 4, `${Math.min(n, 4)}/4 semanas`]; })()],
    ];
    return `<div class="badges">${lista.map(([ic, nome, v, alvo, txt]) => `<div class="badge${v >= alvo ? " on" : ""}"><span class="b-ic">${ic}</span><strong>${nome}</strong><small>${txt}</small></div>`).join("")}</div>`;
  }
  function atividade() {
    const nomeDe = (id) => esc((G.perfis[id]?.nome || "Alguém").split(" ")[0]);
    const tr = feitas(G.linhas).filter((r) => r.data >= keyOf(addDays(hoje, -10))).map((r) => {
      const mx = Object.entries(r.detalhes?.max || {}).filter(([v]) => INSV[v]);
      const crono = Number(r.detalhes?.dur) > 0 ? ` · ⏱ ${fmtMin(Math.round(r.detalhes.dur / 60))}` : "";
      const txt = crono + (mx.length === 1 ? ` · cansou aos ${mmss(Number(mx[0][1]))}` : mx.length ? ` · Max Out: ${esc(mx.map(([v, s]) => `${INSV[v].nome} ${mmss(Number(s))}`).join(", "))}` : "");
      return { t: r.atualizado_em || r.data, id: r.usuario_id, html: `<b>${nomeDe(r.usuario_id)}</b> concluiu <b>${esc(r.titulo)}</b>${txt}`, k: r.data };
    });
    const cq = G.conq.filter((c) => CONQI[c.codigo]).map((c) => ({ t: c.ganha_em, id: c.usuario_id, html: `<b>${nomeDe(c.usuario_id)}</b> ganhou ${CONQI[c.codigo][1]} <b>${esc(CONQI[c.codigo][2])}</b>`, k: c.ganha_em.slice(0, 10) }));
    const df = G.feitos.map((f) => { const d = G.desafios.find((x) => x.id === f.desafio_id); return d && { t: f.feito_em, id: f.usuario_id, html: `<b>${nomeDe(f.usuario_id)}</b> cumpriu o desafio <b>${esc(d.titulo)}</b>${f.resultado ? ` · ${esc(fmtRes(d, f.resultado))}` : ""} ⚔️`, k: String(f.feito_em || hojeKey).slice(0, 10) }; }).filter(Boolean);
    const ag = G.agua.filter((r) => r.data >= keyOf(addDays(hoje, -10)) && r.ml >= r.meta).map((r) => ({ t: r.atualizado_em || r.data, id: r.usuario_id, html: `<b>${nomeDe(r.usuario_id)}</b> bateu a meta de água: <b>${fmtL(r.ml)}</b> 💧`, k: r.data }));
    const itens = [...tr, ...cq, ...df, ...ag].sort((a, b) => String(b.t).localeCompare(String(a.t))).slice(0, 12);
    if (!itens.length) return `<p class="note">Ainda sem atividade. Conclua um treino e puxe a guilda! 💪</p>`;
    return `<ul class="feed">${itens.map((i) => `<li>${avatar(G.perfis[i.id], 32)}<p>${i.html}<small>${ddmm(i.k)}</small></p></li>`).join("")}</ul>`;
  }
  const RANKS = {
    treinos: ["Treinos", (k) => k.treinos, (v) => `${v}`],
    minutos: ["Tempo", (k) => k.minutos, (v) => fmtMin(v)],
    sequencia: ["Sequência", (k) => k.seq, (v) => `${v} ${v === 1 ? "dia" : "dias"}`],
    maxout: ["Max Out", (k) => k.maxMedio, (v) => (v ? mmss(v) : "—")],
    fit: ["Fit Test", (k) => k.fit, (v) => (v ? `${v} reps` : "—")],
    fitevo: ["Evolução Fit Test", (k) => k.fitEvo, (v) => (v ? `${v > 0 ? "+" : ""}${v} reps` : "—")],
    agua: ["💧 Água", (k) => k.agua, (v) => (v ? fmtL(v) : "—")],
    xp: ["🛡️ XP", (k) => k.xp, (v) => (v ? `${v.toLocaleString("pt-BR")} XP` : "—")],
  };
  // Nível de quem está na guilda: o meu é calculado aqui; o dos outros vem do que cada um sincronizou (perfis.config)
  const cfgNivel = (id) => (id === uid ? (() => { const n = meuNivel(); return { xp: n.xp, nivel_xp: n.nivel, estilo: estiloAtual().slug }; })() : pfDe(id)?.config || null);
  function ranking() {
    const [, val, fmt] = RANKS[G.rank];
    const lista = G.membros.map((id) => { const rows = linhasDe(id); return { id, p: G.perfis[id], k: { ...kpis(noPeriodo(rows, G.periodo)), seq: sequencias(rows).atual, agua: mlNoPeriodo(aguaDe(id), PERIODOS[G.periodo][1]()), xp: Number(cfgNivel(id)?.xp) || 0 } }; })
      .sort((a, b) => val(b.k) - val(a.k) || b.k.treinos - a.k.treinos);
    const med = ["🥇", "🥈", "🥉"];
    return `<ol class="rank">${lista.map((x, i) => `<li class="${x.id === uid ? "eu" : ""}" data-membro="${x.id}" role="link" tabindex="0" aria-label="Ver perfil de ${esc(x.p?.nome || "Atleta")}">
      <span class="pos">${val(x.k) && i < 3 ? med[i] : i + 1}</span>${avatar(x.p, 36)}
      <span class="nome">${esc(x.p?.nome || "Atleta")}${x.id === uid ? " <small>(você)</small>" : ""} ${nivelSelo(cfgNivel(x.id))}</span>
      <strong>${fmt(val(x.k))}</strong></li>`).join("")}</ol>
      ${G.rank === "maxout" ? `<p class="note small">Média do Max Out nos vídeos do ${esc(NOMES_MAXOUT)} no período: quanto mais tarde a pessoa cansou, melhor.</p>` : ""}
      ${G.rank === "fit" ? `<p class="note small">Total de repetições no último Fit Test do Insanity feito no período.</p>` : ""}
      ${G.rank === "fitevo" ? `<p class="note small">Quantas repetições a pessoa ganhou do primeiro ao último Fit Test do período.</p>` : ""}
      ${G.rank === "minutos" ? `<p class="note small">Tempo dos vídeos concluídos e do cronômetro. Na calistenia sem cronômetro, conta 3 min por série.</p>` : ""}
      ${G.rank === "xp" ? `<p class="note small">XP total desde o começo (vídeos, séries, recordes, sequência e metas). O de cada pessoa atualiza quando ela abre o app.</p>` : ""}
      ${G.rank === "agua" ? `<p class="note small">Litros de água anotados no período (aba Nutrição ou “Bebi” na notificação).</p>` : ""}`;
  }
  // Hidratação do dia na guilda: quem está bebendo mais hoje e quem já bateu a meta
  function hidratacaoGrupo() {
    const lista = G.membros.map((id) => { const r = aguaDe(id).find((x) => x.data === hojeKey), meta = r?.meta || (id === uid ? nutriMetas().agua : 2500), ml = r?.ml || 0;
      return { id, ml, meta, st: id === uid ? minhaStamina() : staminaTotal(ml, meta) }; }).sort((a, b) => b.st - a.st || b.ml - a.ml);
    const cheios = lista.filter((x) => x.st >= 60).length, semana = mlNoPeriodo(aguaGrupo(), keyOf(mondayOf(hoje)));
    return `<div class="hidra">
      <div class="sec-head"><h2>⚡ Stamina da guilda</h2><span>${cheios}/${lista.length} com energia</span></div>
      <ol class="hidra-lista">${lista.map((x, i) => `<li class="${x.id === uid ? "eu" : ""}"><span class="pos">${i + 1}</span>${avatar(G.perfis[x.id], 28)}
          <div class="hidra-bar st-${staminaCor(x.st)}"><span>${esc((G.perfis[x.id]?.nome || "Atleta").split(" ")[0])}${x.id === uid ? " (você)" : ""} · ${fmtL(x.ml)}</span><div class="bar"><i style="width:${x.st}%"></i></div></div>
          <strong>${x.st}%</strong></li>`).join("")}</ol>
      <div class="hidra-pe"><span>Água da guilda na semana: <b>${fmtL(semana)}</b></span><button class="btn btn-blue" data-agua="300">+300 ml</button></div>
      <p class="note small">A stamina cai ao longo do dia e sobe quando a pessoa bebe. Antes de treinar, 300 ml.</p>
    </div>`;
  }
  // Aba Herói do modo enxuto: perfil, evolução e álbum lado a lado
  const enxHeroiSeg = (on) => `<nav class="seg prog enx-seg" aria-label="Herói" style="grid-template-columns:repeat(3,1fr)">
      ${[["perfil", "Herói"], ["evolucao", "Evolução"], ["album", "Álbum"]].map(([r, n]) => `<a href="#/${r}" class="${on === r ? "on" : ""}"${on === r ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>`;
  const evoSwitch = (on) => ENXUTO ? (on === "eu" ? enxHeroiSeg("evolucao") : "") : `<nav class="seg prog" aria-label="Evolução">
      <a href="#/evolucao" class="${on === "eu" ? "on" : ""}">Minha evolução</a>
      <a href="#/grupo" class="${on === "grupo" ? "on" : ""}">Guilda</a></nav>`;
  function telaGrupo(p1, p2) {
    setToolbar("evolucao");
    if (p1 === "entrar" && p2) { setTimeout(() => entrarComCodigo(p2), 0); return `<section class="screen has-toolbar"><p class="note" style="padding:40px 20px">Entrando na guilda…</p></section>`; }
    if (p1 === "membro" && p2 && uid && G.grupos) return telaMembro(p2);
    const head = `<header class="header"><span class="logo-txt dark">Nexus Quest</span></header>${evoSwitch("grupo")}`;
    if (!uid) return `<section class="screen has-toolbar">${head}<div class="section">
      <p class="note">As guildas juntam amigos num ranking de treinos, tempo, sequência, Max Out e água. Para participar, entre com uma conta.</p>
      <button class="btn btn-blue" id="ir-login" style="width:100%">Entrar ou criar conta</button></div></section>`;
    if (!G.grupos || (Date.now() - G.carregadoEm > 60000 && !G.carregando)) carregarGrupos();
    if (!G.grupos) return `<section class="screen has-toolbar">${head}<p class="note" style="padding:20px">Carregando suas guildas…</p></section>`;
    if (!G.grupos.length) return `<section class="screen has-toolbar">${head}<div class="section">
      ${G.erro ? `<p class="note">Não consegui carregar as guildas agora. Confira a internet e tente de novo.</p>` : ""}
      <div class="note-box"><p><b>Treinar junto rende mais.</b> Crie uma guilda e mande o convite no WhatsApp, ou entre com o código que um amigo te mandou.</p></div>
      <div class="row2" style="margin-top:12px"><button class="btn btn-blue" id="g-criar">Criar guilda</button><button class="btn btn-outline" id="g-codigo">Tenho um código</button></div>
      </div></section>`;
    if (p1 === "desafiar") return telaDesafiarGuilda();
    if (p1 === "mural") return telaMural();
    if (p1 === "missoes") { if (p2 && p2 !== G.sel && G.grupos.some((x) => x.id === p2)) { G.sel = p2; G.carregadoEm = 0; carregarGrupos(true); } return telaProcura(); }
    const g = grupoSel(), rows = linhasGrupo(), kp = kpis(noPeriodo(rows, G.periodo));
    const semana = feitas(rows).filter((r) => r.data >= keyOf(mondayOf(hoje)) && r.data <= hojeKey).length;
    const ativos = new Set(feitas(noPeriodo(rows, G.periodo)).map((r) => r.usuario_id)).size;
    const ativosSem = new Set(feitas(rows).filter((r) => r.data >= keyOf(mondayOf(hoje)) && r.data <= hojeKey).map((r) => r.usuario_id)).size;
    const pct = Math.min(100, Math.round((semana / g.meta_semanal) * 100));
    const nivel = pct >= 100 ? "alta" : pct >= 50 ? "media" : "baixa";
    const R = 30, C = 2 * Math.PI * R;
    const aguaOk = G.membros.filter((id) => { const r = aguaDe(id).find((x) => x.data === hojeKey); return r && r.ml >= (r.meta || (id === uid ? nutriMetas().agua : 2500)); }).length;
    const det = (k, ic, t, sub, corpo) => `<details class="ac-linha ac-det tav-det" data-tav="${k}"${TAV_ABERTO.has(k) ? " open" : ""}><summary><span class="ac-li-ic">${ic}</span><span><b>${t}</b><small>${sub}</small></span><em>Ver</em></summary><div class="tav-corpo">${corpo}</div></details>`;
    return `<section class="screen has-toolbar acamp tav">
      ${tavTopo(g)}
      <div class="ac-card tav-meta">
        <p class="ac-k">🍺 Meta da semana <span>renova na segunda</span></p>
        <div class="ac-pront tav-pront">
          <svg class="ac-anel ${nivel}" viewBox="0 0 72 72" aria-label="${pct}%"><circle cx="36" cy="36" r="${R}" class="fundo"/><circle cx="36" cy="36" r="${R}" class="valor" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/><text x="36" y="41">${pct}%</text></svg>
          <div><b>${semana} de ${g.meta_semanal} treinos</b><small>${pct >= 100 ? "Meta da guilda batida! 🏆" : `Faltam ${g.meta_semanal - semana} para a guilda bater a meta`}</small>
            <small>👥 ${ativosSem}/${G.membros.length} já treinaram · 💧 ${aguaOk}/${G.membros.length} bateram a água hoje</small>
            ${g.dono === uid ? `<button class="lnk-btn tav-lnk" id="g-meta">Mudar meta</button>` : ""}</div>
        </div>
      </div>
      ${tavMissao(g)}
      ${cgCardGuilda()}
      ${cgMissaoHtml(g)}
      ${cfGuildaWodCard()}
      ${rankingSemanaHtml()}
      <div class="section ac-extras tav-extras">
        ${det("numeros", "📊", "Números da guilda", `${kp.treinos} treinos · ${fmtMin(kp.minutos)} · ${PERIODOS[G.periodo][0].toLowerCase()}`, `
          <div class="seg seg3">${Object.entries(PERIODOS).map(([k, [n]]) => `<button class="${G.periodo === k ? "on" : ""}" data-g-periodo="${k}">${n}</button>`).join("")}</div>
          <div class="stats-row" style="margin-top:12px">${stat("circle-check.svg", kp.treinos, "Treinos da guilda")}${stat("hourglass.svg", fmtMin(kp.minutos), "Tempo total")}</div>
          <div class="stats-row">${stat("user-small.svg", `${ativos}/${G.membros.length}`, "Pessoas ativas")}${stat("flame.svg", kp.maxMedio ? mmss(kp.maxMedio) : "—", "Max Out médio")}</div>
          <div class="sec-head"><h2>Ranking · ${PERIODOS[G.periodo][0]}</h2></div>
          <div class="chips">${Object.entries(RANKS).map(([k, [n]]) => `<button class="chip${G.rank === k ? " primary" : ""}" data-g-rank="${k}">${n}</button>`).join("")}</div>
          ${ranking()}
          <div class="sec-head"><h2>Treinos por semana</h2></div>
          ${barras(porSemana(rows, 8), { meta: g.meta_semanal, aria: "Treinos da guilda nas últimas 8 semanas" })}`)}
        ${det("agua", "⚡", "Stamina da guilda", `Água: ${aguaOk} de ${G.membros.length} bateram a meta hoje`, hidratacaoGrupo())}
        ${det("conq", "🏅", "Conquistas da guilda", "Medalhas que a guilda já ganhou", medalhasGrupo(g))}
        ${det("ativ", "🕒", "Atividade recente", "Quem treinou e o quê", `${atividade()}<button class="lnk-btn" id="g-atualizar">Atualizar</button>`)}
        <button class="btn btn-outline tav-sair" id="g-sair">Sair da guilda</button>
      </div>
    </section>`;
  }
  const TAV_ABERTO = new Set();
  document.addEventListener("toggle", (e) => { const d = e.target; if (d.matches?.("details[data-tav]")) TAV_ABERTO[d.open ? "add" : "delete"](d.dataset.tav); }, true);
  // Mural: posts de outras pessoas depois da última visita ao mural daquela guilda
  const muralNovos = () => { const v = (S.muralVisto || {})[G.sel] || ""; return M.posts.filter((p) => p.usuario_id !== uid && p.criado_em > v).length; };
  const desafioMeuPendente = () => { const d = desafioDaSemana(); return d && !feitosDe(d).some((f) => f.usuario_id === uid); };
  function tavTopo(g) {
    incCarregar();
    const nm = muralNovos(), incs = (IG.lista || []).filter((i) => i.grupo_id === G.sel && !(hojeKey > i.fim)).length, pend = (desafioMeuPendente() ? 1 : 0) + incs;
    return `<div class="ac-topo tav-topo">
      <div class="ac-bg"><img src="${A("taverna-cena.webp")}" alt=""></div>
      <div class="ac-chips tav-gs">${G.grupos.map((x) => `<button class="ac-chip${x.id === G.sel ? " on" : ""}" data-g-sel="${x.id}">${esc(x.nome)}</button>`).join("")}<button class="ac-chip" id="g-criar" aria-label="Criar guilda">＋</button><button class="ac-chip" id="g-codigo">Código</button></div>
      <div class="ac-hero tav-hero">
        <div class="ac-id">
          <p class="ac-oi">Taverna</p><h1>${esc(g.nome)}</h1>
          <p class="tav-sub">${G.membros.length} ${G.membros.length === 1 ? "aventureiro" : "aventureiros"} · código <b>${esc(g.codigo)}</b></p>
          ${avatarGroup(G.membros, { max: 6, size: 36, overlap: 10, label: `Membros da guilda ${g.nome}`, link: true })}
        </div>
        <nav class="ac-lado tav-lado" aria-label="Taverna">
          <a href="#/grupo/missoes" class="tav-procura"><span class="tav-cartaz">📜</span>Procura-se${pend ? `<i class="tav-bdg">${pend}</i>` : ""}</a>
          <a href="#/grupo/mural"><span>📣</span>Mural${nm ? `<i class="tav-bdg">${nm > 9 ? "9+" : nm}</i>` : ""}</a>
          <a href="#/cla"><span>${claLiberado() ? "🏯" : "🔒"}</span>Clã</a>
          <button type="button" id="g-convidar"><span>🤝</span>Convidar</button>
        </nav>
      </div>
      <a class="tav-evo" href="#/evolucao">‹ Minha evolução</a>
    </div>`;
  }
  // Card de destaque: o desafio da semana (ou a incursão aberta) como cartaz de procura-se
  function tavMissao(g) {
    const d = desafioDaSemana(), inc = (IG.lista || []).find((i) => i.grupo_id === G.sel && !(hojeKey > i.fim)), x = inc && INC_DE[inc.chefe];
    const capa = d?.capa && G.capas?.[d.capa];
    let img, titulo, txt, botao = "Ver";
    if (d) { const fs = feitosDe(d), eu = fs.some((f) => f.usuario_id === uid);
      img = capa || (x ? arCarta(x.k) : null); titulo = d.titulo;
      txt = `${eu ? "✓ Você cumpriu" : faltaDesafio(d)} · ${fs.length ? `${fs.length} ${fs.length === 1 ? "cumpriu" : "cumpriram"}` : "ninguém cumpriu ainda"}`; botao = eu ? "Ver" : "Caçar"; }
    else if (x) { img = arCarta(x.k); titulo = x.nome; txt = "Incursão aberta. Entre e some no ataque."; botao = "Atacar"; }
    else { titulo = "Nenhum procurado esta semana"; txt = "Lance o desafio da semana ou uma incursão contra um chefe."; botao = "Lançar"; }
    return `<a class="ac-card ac-prox tav-missao" href="#/grupo/missoes">
      <span class="tav-poster">${img ? `<img src="${esc(img)}" alt="">` : `<b>?</b>`}<small>PROCURA-SE</small></span>
      <div><p class="ac-k dourado">Procura-se</p><b>${esc(titulo)}</b><small>${esc(txt)}</small>${x && d ? `<span class="ac-ganho">👹 + incursão aberta: ${esc(x.nome)}</span>` : ""}</div>
      <span class="btn btn-blue ac-prox-btn">${botao}</span>
    </a>`;
  }
  const tavHead = (t, sub) => `<div class="tav-pg-head"><a class="icon-btn" href="#/grupo" aria-label="Voltar à Taverna">${icon("chevron-left.svg", 24)}</a><div><small>${esc(grupoSel()?.nome || "Taverna")}</small><h1>${t}</h1></div>${sub || ""}</div>`;
  function telaMural() {
    const top = M.posts[0]?.criado_em;
    if (top && G.sel && (S.muralVisto || {})[G.sel] !== top) { S.muralVisto = { ...(S.muralVisto || {}), [G.sel]: top }; save(); }
    return `<section class="screen has-toolbar acamp tav tav-pg">${tavHead("📣 Mural")}${muralHtml()}</section>`;
  }
  function telaProcura() {
    const g = grupoSel();
    return `<section class="screen has-toolbar acamp tav tav-pg">${tavHead("📜 Procura-se")}
      <div class="tav-quadro">
        <p class="tav-q-k">Desafio da semana</p>
        ${cardDesafio(g)}
        <div class="sec-head"><h2>Conquistas da semana</h2><span>${G.desafios.filter((d) => G.feitos.some((f) => f.desafio_id === d.id)).length} de 12 semanas</span></div>
        ${historicoDesafios()}
      </div>
      <div class="tav-quadro">${incSecao(G.sel)}</div>
    </section>`;
  }
  // Perfil de alguém da guilda: números, Max Out e Fit Test (o que a pessoa sincronizou)
  function telaMembro(id, viaCla = false) {
    const daGuilda = (G.membros || []).includes(id), p = daGuilda ? G.perfis[id] : CL.perfis[id];
    if (!p || (!daGuilda && !CL.membros.includes(id))) return viaCla ? telaCla() : telaGrupo();
    viaCla = viaCla || !daGuilda;
    const rows = linhasDe(id), k = kpis(rows), sq = sequencias(rows), eu = id === uid;
    if (!eu && !G.conqDe?.[id] && sb) { G.conqDe = G.conqDe || {}; G.conqDe[id] = "carregando";
      sb.from("conquistas").select("codigo, ganha_em").eq("usuario_id", id).then(({ data }) => { G.conqDe[id] = data || []; if (location.hash.endsWith(`/membro/${id}`)) render(); }); }
    const nome1 = esc((p.nome || "Atleta").split(" ")[0]), c = membroCfg(id), g = membroG(id);
    const n = eu ? meuNivel() : nivelDe(Number(c.xp) || 0, Number(c.nivel_xp) || 1), est = estiloDe(rows), E = est.slug && ESTILOS[est.slug];
    const sp = (() => { try { return spriteDe(NIVEIS_ARTE.has(est.slug) ? est.slug : null, g, n.slug); } catch { return null; } })();
    const carta = est.slug && NIVEIS_ARTE.has(est.slug) ? cartaDe(est.slug, n.slug, g) : `assets/classes/cartas/${n.slug}-${g}.webp`;
    const seg = keyOf(mondayOf(hoje)), meta = Number(eu ? metaSemana() : c.meta) || 3;
    const semana = feitas(rows).filter((r) => r.data >= seg && r.data <= hojeKey).length, pct = Math.min(100, Math.round((semana / meta) * 100));
    const rk = (viaCla ? CL.membros : G.membros).map((m) => ({ m, xp: xpSemanaDe(m) })).sort((x, y) => y.xp - x.xp), pos = rk.findIndex((x) => x.m === id) + 1, xpSem = rk[pos - 1]?.xp || 0;
    const al = c.album || {}, nCartas = ESTILOS_ORDEM.reduce((t, e) => t + Math.min(CLASSES.length, (al[e] ?? -1) + 1), 0);
    const nConq = eu ? null : Array.isArray(G.conqDe?.[id]) ? G.conqDe[id].filter((x) => CONQI[x.codigo]).length : null;
    const R = 30, C = 2 * Math.PI * R, nivelCor = pct >= 100 ? "alta" : pct >= 50 ? "media" : "baixa";
    const ultimos = feitas(rows).sort((x, y) => y.data.localeCompare(x.data)).slice(0, 5);
    const desafiosOk = (G.feitos || []).filter((f) => f.usuario_id === id).length;
    const golpes = (IG.golpes || []).filter((x) => x.usuario_id === id), incs = new Set(golpes.map((x) => x.incursao_id)).size;
    const inv = (eu ? S.inventario : c.inventario) || [], itens = inv.map((i) => INV.ITENS.find((x) => x.id === i)).filter(Boolean);
    const f = membroFicha(id, rows, c);
    const progN = (pk) => progDe(pk)?.curto || IA[pk]?.nome || (pk === "calistenia" || pk === "plano" ? NOME_PROG : pk === "cf" ? "Cross" : pk || "");
    return `<section class="screen has-toolbar acamp mb-pg">
      <div class="ac-topo">
        <div class="ac-bg"><img src="${A("banner-home-cena.jpg")}" alt=""></div>
        <div class="ac-chips"><a class="ac-chip" href="${viaCla ? "#/cla" : "#/grupo"}" aria-label="Voltar">‹ ${viaCla ? "Clã" : "Taverna"}</a><span class="ac-chip fogo">🔥 ${sq.atual} ${sq.atual === 1 ? "dia" : "dias"}</span><span class="ac-chip">🎯 ${semana}/${meta} na semana</span></div>
        <div class="ac-hero">
          <div class="ac-id">
            <p class="ac-oi">${esc(viaCla ? CLAS[CL.meu]?.nome || "Clã" : grupoSel()?.nome || "Guilda")}</p><h1>${esc(p.nome || "Atleta")}${eu ? " (você)" : ""}</h1>
            <p class="ac-nv-k">Nível</p><p class="ac-nv">${n.nivel}</p>
            <p class="ac-classe">${esc(n.classe)}${E ? ` · ${E.ic} ${esc(E.nome)}` : ""}</p>
            ${membroTitulo(id)}
            <p class="ac-xp">${n.xp.toLocaleString("pt-BR")} XP</p>
            <span class="ac-bar"><i style="width:${n.pct}%"></i></span>
          </div>
          <div class="ac-sprite">${sp ? `<img src="${sp}" alt="${esc(n.classe)} animado">` : `<img class="ac-av mb-carta-hero" src="${carta}" alt="">`}</div>
          <nav class="ac-lado" aria-label="Atalhos do perfil">
            <button type="button" data-mb-ir="mb-album"><span>🃏</span>${nCartas} cartas</button><button type="button" data-mb-ir="mb-conq"><span>🏅</span>${nConq ?? "…"}</button><button type="button" data-mb-ir="mb-rec"><span>🏆</span>Recordes</button>
          </nav>
        </div>
        ${E ? `<p class="mb-lema">${E.titulo} <b>${esc(E.mestre)}</b> · ${esc(E.lema)}</p>` : ""}
      </div>
      ${!eu && uid && d7Ids().includes(id) ? cgBotaoMembro(id, nome1) : ""}
      <div class="ac-card">
        <p class="ac-k">⚡ Esta semana <span>${pos ? `${pos}º de ${rk.length} no ranking` : ""}</span></p>
        <div class="ac-pront">
          <svg class="ac-anel ${nivelCor}" viewBox="0 0 72 72" aria-label="${pct}%"><circle cx="36" cy="36" r="${R}" class="fundo"/><circle cx="36" cy="36" r="${R}" class="valor" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/><text x="36" y="41">${pct}%</text></svg>
          <div><b>${semana} de ${meta} treinos · ${xpSem} XP</b><small>💧 ${fmtL(mlNoPeriodo(aguaDe(id), seg))} na semana · ${fmtL(aguaDe(id).find((x) => x.data === hojeKey)?.ml || 0)} hoje</small></div>
        </div>
        <div class="mb-nums">
          <span><b>${k.treinos}</b><small>treinos</small></span><span><b>${fmtMin(k.minutos)}</b><small>de treino</small></span>
          <span><b>${sq.melhor}</b><small>melhor sequência</small></span><span><b>${viaCla ? sq.atual : desafiosOk}</b><small>${viaCla ? "sequência atual" : "desafios da guilda"}</small></span>
        </div>
      </div>
      ${f ? `<div class="ac-card mb-ficha">
        <p class="ac-k">📜 Ficha de herói <span>${c.ficha?.meta ? `meta ${esc(c.ficha.meta)}` : ""}</span></p>
        <div class="mb-ficha-g"><b class="rk rk-${f.rank}">${f.rank}</b><div>${ATRIB.map(([a, r]) => `<div class="pf-attr"><b>${r}</b><span class="fc-bar"><i style="width:${f.attrs[a]}%"></i></span><strong>${f.attrs[a]}</strong></div>`).join("")}</div></div>
      </div>` : ""}
      ${est.treinos ? `<div class="ac-card">
        <p class="ac-k">🧭 Estilo de treino <span>${est.treinos} treinos</span></p>
        <span class="es-bar">${TIPOS_TREINO.map(([t, , cor]) => (est.pct[t] ? `<i style="width:${est.pct[t]}%;background:${cor}"></i>` : "")).join("")}</span>
        <span class="es-leg">${TIPOS_TREINO.filter(([t]) => est.pct[t]).map(([t, nm, cor]) => `<span><i style="background:${cor}"></i>${esc(nm)} ${est.pct[t]}%</span>`).join("")}</span>
        ${E ? `<p class="mb-desc">${esc(E.desc || "")}</p>` : ""}
      </div>` : ""}
      <div class="ac-card">
        <p class="ac-k">🗓️ Últimos treinos <span>${c.principal ? esc(progN(c.principal)) : ""}</span></p>
        ${ultimos.length ? `<ul class="mb-ult">${ultimos.map((r) => `<li><span class="mb-dia">${r.data === hojeKey ? "Hoje" : ddmm(r.data)}</span><span class="mb-tt"><b>${esc(r.titulo || "Treino")}</b><small>${esc(progN(r.programa))}</small></span><em>${r.minutos ? fmtMin(r.minutos) : "✓"}</em></li>`).join("")}</ul>` : `<p class="note small">Nenhum treino registrado ainda.</p>`}
        <p class="ac-k mb-sub">Treinos por semana</p>
        ${barras(porSemana(rows, 8), { meta, aria: `Treinos de ${nome1} nas últimas 8 semanas` })}
      </div>
      ${incs || itens.length ? `<div class="ac-card">
        ${incs ? `<p class="ac-k">👹 Incursões <span>${incs} ${incs === 1 ? "incursão" : "incursões"}</span></p><p class="mb-desc">Somou golpes em ${incs} ${incs === 1 ? "chefe" : "chefes"} da guilda nas últimas semanas.</p>` : ""}
        ${itens.length ? `<p class="ac-k${incs ? " mb-sub" : ""}">🎒 Arsenal <span>${itens.length} ${itens.length === 1 ? "item" : "itens"}</span></p><div class="mb-inv">${itens.slice(0, 12).map((it) => `<span title="${esc(it.nome)}">${INV.icone(it.id)}<small>${esc(it.curto || it.nome)}</small></span>`).join("")}</div>` : ""}
      </div>` : ""}
      <div class="section mb-resto">
        <div id="mb-album">${albumMembroHtml(id)}</div>
        <div id="mb-conq">${conquistasMembroHtml(id)}</div>
        ${eu ? ligasPerfilHtml(linhasLocais(), true, meuOpts()) : ligasPerfilHtml(rows, false, { g, peso: 0, form: c.formaturas || {}, prs: [] })}
        <div id="mb-rec"><div class="sec-head"><h2>Recordes</h2></div>${recordesHtml(rows, `${nome1} ainda não registrou Max Out nem Fit Test.`)}</div>
      </div>
    </section>`;
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-mb-ir]"); if (b) document.getElementById(b.dataset.mbIr)?.scrollIntoView({ behavior: "smooth", block: "start" }); });
  // Ficha de outra pessoa: a base do quiz dela misturada com o que ela treinou nas últimas 4 semanas
  function membroFicha(id, rows, c) {
    if (id === uid) return S.ficha ? fichaAtual() : null;
    if (!c.ficha && !c.quiz) return null;
    try {
      const base = c.ficha?.base || fichaBase(c.quiz || {}), ini = keyOf(addDays(hoje, -27)), r28 = rows.filter((r) => r.data >= ini && r.data <= hojeKey), fe = feitas(r28);
      const dias = new Set(fe.map((r) => r.data)).size, v = volumePadroes(r28), metcon = fe.filter((r) => r.programa === "cf" || VP[r.programa]).length;
      const nota = (x, alvo) => 100 * Math.sqrt(Math.min(1, x / alvo)), meta = Number(c.meta) || 3;
      const real = { for: nota(v.empurrar + v.puxar + v.pernas, 360), agi: nota(v.core + metcon * 6 + v.cardio * 0.3, 150), res: nota(v.cardio, 150), dis: 85 * Math.min(1, dias / (meta * 4)) + Math.min(15, sequencias(rows).atual * 2) };
      const w = Math.min(1, dias / 8), attrs = Object.fromEntries(ATRIB.map(([a]) => [a, clampA(base[a] * (1 - w) + real[a] * w)]));
      return { attrs, rank: rankDe(Math.round(soma(Object.values(attrs)) / ATRIB.length)) };
    } catch { return null; }
  }
  // Perfil de outra pessoa: a carta e o álbum saem do que ela sincronizou (perfis.config) e dos treinos dela
  const membroCfg = (id) => (id === uid ? { xp: meuNivel().xp, arte: sexoArte(), album: S.album, incCartas: S.incCartas, cartasGuilda: S.cartasGuilda, d7Feito: S.d7Feito, d7FeitoK: S.d7FeitoK } : pfDe(id)?.config || {});
  const membroG = (id) => { const c = membroCfg(id); return id === uid ? sexoArte() : c.arte === "f" || (c.arte !== "m" && c.quiz?.sexo === "f") ? "f" : "m"; };
  function membroTitulo(id) { const t = d7TituloDe(membroCfg(id)); return t ? `<span class="pf-titulo">🎖️ ${esc(t)}</span>` : ""; }
  function cartaMembroHtml(id, rows) {
    const c = membroCfg(id), n = nivelDe(Number(c.xp) || 0, Number(c.nivel_xp) || 1), est = estiloDe(rows), e = est.slug, E = e && ESTILOS[e], g = membroG(id);
    const img = e && NIVEIS_ARTE.has(e) ? cartaDe(e, n.slug, g) : `assets/classes/cartas/${n.slug}-${g}.webp`;
    return `<div class="mb-carta"><img src="${img}" alt="Carta ${esc(n.classe)}${E ? ` ${esc(E.nome)}` : ""}" loading="lazy">
      <div class="mb-info"><span class="qz-kicker">Classe e estilo</span><b>${esc(n.classe)}${E ? ` · ${E.ic} ${esc(E.nome)}` : ""}</b>
        <small>Nível ${n.nivel} · ${n.xp.toLocaleString("pt-BR")} XP</small><span class="xp-bar mb-xp"><i style="width:${n.pct}%"></i></span>
        ${E ? `<small class="mb-mestre">${E.titulo}: <b>${esc(E.mestre)}</b> · ${esc(E.lema)}</small>` : `<small class="mb-mestre">Estilo aparece no primeiro treino</small>`}</div></div>`;
  }
  function albumMembroHtml(id) {
    const cfg = membroCfg(id), al = cfg.album || {}, g = membroG(id), incC = cfg.incCartas || {};
    const cartas = ESTILOS_ORDEM.flatMap((e) => CLASSES.slice(0, Math.min(CLASSES.length, (al[e] ?? -1) + 1)).map(([slug, nome]) => ({ e, slug, nome })));
    const incOk = (k) => !!incC[k] || INC_CLA.some((c) => c.img === k && incC[c.k]);
    const incDesbloq = INC_ARTE.filter((x) => incOk(x.k)), cgDe = CARTAS_GUILDA.filter((x) => cfg.cartasGuilda?.[x.k]);
    return `<div><div class="sec-head"><h2>Álbum de cartas</h2><span>${cartas.length}/${albumTotal()}</span></div>
      ${cartas.length ? `<div class="mb-album">${cartas.map((x) => `<img src="${cartaDe(x.e, x.slug, g)}" alt="${esc(ESTILOS[x.e].nome)} ${esc(x.nome)}" title="${esc(ESTILOS[x.e].nome)} ${esc(x.nome)}" loading="lazy">`).join("")}</div>` : `<p class="note small">Nenhuma carta ainda.</p>`}
      ${cgDe.length ? `<div class="sec-head mb-sub"><h2>Cartas de guilda</h2><span>${cgDe.length}</span></div><div class="mb-album mb-inc">${cgDe.map((x) => `<img src="${x.img}" alt="${esc(x.nome)}" title="${esc(x.nome)}" loading="lazy">`).join("")}</div>` : ""}
      ${incDesbloq.length ? `<div class="sec-head mb-sub"><h2>Cartas de incursão</h2><span>${incDesbloq.length}</span></div><div class="mb-album mb-inc">${incDesbloq.map((x) => `<img src="${incArte(x.k)}" alt="${esc(x.nome)}" title="${esc(x.nome)}" loading="lazy">`).join("")}</div>` : ""}</div>`;
  }
  function conquistasMembroHtml(id) {
    if (id === uid) return "";
    const l = G.conqDe?.[id];
    const ganhas = Array.isArray(l) ? l.filter((c) => CONQI[c.codigo]) : [];
    return `<div><div class="sec-head"><h2>Conquistas</h2><span>${Array.isArray(l) ? `${ganhas.length} de ${CONQ.length}` : ""}</span></div>
      ${l === "carregando" ? `<p class="note small">Carregando…</p>` : ganhas.length ? `<div class="badges">${ganhas.map((c) => { const [cid, ic, nome] = CONQI[c.codigo];
        return `<div class="badge on" title="${esc(nome)}"><span class="b-ic">${conqIc(cid, ic)}</span><strong>${esc(nome)}</strong><small>${ddmm(String(c.ganha_em).slice(0, 10))}</small></div>`; }).join("")}</div>` : `<p class="note small">Nenhuma conquista ainda.</p>`}</div>`;
  }
  // Desafio da semana em destaque no Início (com a capa do vídeo, quando tem)
  function desafioHome() {
    if (!uid || !G.grupos || !grupoSel()) return "";
    const d = desafioDaSemana();
    const inc = incHome();
    if (!d) return `<div class="ac-guilda-painel"><div class="sec-head"><h2>Desafios da guilda</h2></div><a class="emerg" href="#/grupo/missoes"><span>⚔️</span><div><strong>Desafio da semana</strong><small>Ninguém lançou ainda. Cole o link de um reel e o Coach monta.</small></div></a>${inc}</div>`;
    const fs = feitosDe(d), eu = fs.some((f) => f.usuario_id === uid), capa = d.capa && G.capas?.[d.capa];
    return `<div class="ac-guilda-painel"><div class="sec-head"><h2>Desafios da guilda</h2><a href="#/grupo/missoes">${faltaDesafio(d, true)}</a></div>
      <a class="dsf-home${capa ? " com-capa" : ""}" href="#/grupo/missoes">
        ${capa ? `<img src="${esc(capa)}" alt="" loading="lazy">` : ""}
        <div class="dh-txt"><span class="dh-tag">⚔️ ${esc(MEDIDAS[d.medida].split(" (")[0])}${eu ? " · ✓ você cumpriu" : ""}</span>
          <strong>${esc(d.titulo)}</strong><small>${fs.length ? `🏅 ${fs.length} ${fs.length === 1 ? "pessoa cumpriu" : "pessoas cumpriram"}` : "Ninguém cumpriu ainda. Seja o primeiro!"}</small></div></a>${inc}</div>`;
  }
  function grupoHome() {
    if (!uid) return "";
    if (!G.grupos) { carregarGrupos(); return ""; }
    const g = grupoSel();
    if (!g) return `<a class="emerg" href="#/grupo"><span>${icon("user-small.svg", 20)}</span><div><strong>Treine com os amigos</strong><small>Crie uma guilda ou entre com um código</small></div></a>`;
    const semana = feitas(linhasGrupo()).filter((r) => r.data >= keyOf(mondayOf(hoje)) && r.data <= hojeKey).length;
    const pct = Math.min(100, Math.round((semana / g.meta_semanal) * 100));
    return `<a class="g-card" href="#/grupo"><div class="sec-head"><h2>${esc(g.nome)}</h2><span>${semana}/${g.meta_semanal} na semana</span></div>
      <div class="progress"><div class="bar"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>
      ${(() => { const top = G.membros.map((id) => ({ id, ml: aguaDe(id).find((x) => x.data === hojeKey)?.ml || 0 })).sort((a, b) => b.ml - a.ml)[0];
        return `<p class="d-mini">💧 ${top?.ml ? `${top.id === uid ? "Você lidera" : `${esc((G.perfis[top.id]?.nome || "Alguém").split(" ")[0])} lidera`} a água de hoje com ${fmtL(top.ml)}` : "Ninguém anotou água hoje ainda"}</p>`; })()}
      ${avatarGroup(G.membros, { max: 6, size: 34, overlap: 12, label: "Membros da guilda", estatico: true })}</a>`;
  }

  /* ==========================================================
     Mural da guilda (rede social entre amigos): post com texto, foto e o treino do dia; reações e comentários.
     Supabase: posts, post_reacoes, post_comentarios; fotos no bucket privado "posts" (grupo/usuario/arquivo.jpg),
     mostradas por link assinado. Só quem está na guilda vê.
     ========================================================== */
  const REACOES = ["🔥", "💪", "👏", "😂", "❤️"];
  const M = { posts: [], reacoes: [], coments: [], urls: {}, abertos: new Set() };
  async function carregarMural(gid) {
    const ps = await sb.from("posts").select("id, grupo_id, usuario_id, texto, foto, treino, criado_em").eq("grupo_id", gid).order("criado_em", { ascending: false }).limit(30);
    M.posts = ps.data || [];
    const ids = M.posts.map((p) => p.id);
    const [rs, cs] = ids.length ? await Promise.all([
      sb.from("post_reacoes").select("post_id, usuario_id, emoji").in("post_id", ids),
      sb.from("post_comentarios").select("id, post_id, usuario_id, texto, criado_em").in("post_id", ids).order("criado_em"),
    ]) : [{ data: [] }, { data: [] }];
    M.reacoes = rs.data || []; M.coments = cs.data || [];
    const fotos = M.posts.map((p) => p.foto).filter((f) => f && !M.urls[f]);
    if (fotos.length) {
      const { data } = await sb.storage.from("posts").createSignedUrls(fotos, 6 * 3600);
      (data || []).forEach((x) => { if (x.signedUrl) M.urls[x.path] = x.signedUrl; });
    }
  }
  const quando = (iso) => {
    const s = Math.max(0, (Date.now() - new Date(iso)) / 1000);
    return s < 60 ? "agora" : s < 3600 ? `${Math.floor(s / 60)} min` : s < 86400 ? `${Math.floor(s / 3600)} h` : s < 7 * 86400 ? `${Math.floor(s / 86400)} d` : ddmm(String(iso).slice(0, 10));
  };
  const nomeCurto = (id) => esc((G.perfis[id]?.nome || "Alguém").split(" ")[0]);
  function postHtml(p) {
    const g = grupoSel(), meu = p.usuario_id === uid, podeApagar = meu || g?.dono === uid;
    const rs = M.reacoes.filter((r) => r.post_id === p.id), cs = M.coments.filter((c) => c.post_id === p.id);
    const aberto = M.abertos.has(p.id), mostra = aberto ? cs : cs.slice(-2);
    const t = p.treino;
    return `<article class="post" data-post="${p.id}">
      <header class="post-head">${avatar(G.perfis[p.usuario_id], 36)}<div><strong>${esc(G.perfis[p.usuario_id]?.nome || "Atleta")}</strong><small>${quando(p.criado_em)}</small></div>
        ${podeApagar ? `<button class="lnk-btn post-del" data-post-apagar="${p.id}" aria-label="Apagar post">Apagar</button>` : ""}</header>
      ${t?.titulo ? `<p class="post-treino">${t.concluido === false ? "⏳" : "✅"} ${esc(t.titulo)}${t.minutos ? ` · ${fmtMin(t.minutos)}` : ""}${t.programa ? ` · ${esc(progDe(t.programa)?.curto || IA[t.programa]?.nome || (t.programa === "calistenia" ? NOME_PROG : t.programa))}` : ""}</p>` : ""}
      ${t?.auto ? `<p class="post-auto">Conquista</p>` : ""}
      ${p.texto ? `<p class="post-txt${t?.auto ? " auto" : ""}">${esc(p.texto)}</p>` : ""}
      ${t?.coach === "video" && /^https:\/\//i.test(t.url || "") ? `<a class="btn btn-outline post-video" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">▶ Assistir vídeo do coach</a>` : ""}
      ${p.foto ? (M.urls[p.foto] ? `<img class="post-foto" src="${esc(M.urls[p.foto])}" alt="Foto de ${nomeCurto(p.usuario_id)}" loading="lazy">` : `<div class="post-foto vazia">📷</div>`) : ""}
      <div class="post-reacoes">${REACOES.map((e) => { const n = rs.filter((r) => r.emoji === e).length, eu = rs.some((r) => r.emoji === e && r.usuario_id === uid);
        return `<button class="reacao${eu ? " on" : ""}" data-reagir="${e}" data-post-id="${p.id}" aria-pressed="${eu}" title="${rs.filter((r) => r.emoji === e).map((r) => (G.perfis[r.usuario_id]?.nome || "").split(" ")[0]).join(", ")}">${e}${n ? ` <b>${n}</b>` : ""}</button>`; }).join("")}</div>
      ${rs.length ? (() => { const quem = [...new Set(rs.map((r) => r.usuario_id))];
        return `<div class="post-quem">${avatarGroup(quem, { max: 5, size: 28, overlap: 9, label: "Quem reagiu" })}<small>${quem.length === 1 ? `${esc((G.perfis[quem[0]]?.nome || "Alguém").split(" ")[0])} reagiu` : `${quem.length} pessoas reagiram`}</small></div>`; })() : ""}
      ${cs.length > 2 && !aberto ? `<button class="lnk-btn" data-post-coments="${p.id}">Ver os ${cs.length} comentários</button>` : ""}
      ${mostra.length ? `<ul class="coments">${mostra.map((c) => `<li><b>${nomeCurto(c.usuario_id)}</b> ${esc(c.texto)} <small>${quando(c.criado_em)}</small>${c.usuario_id === uid || meu ? ` <button class="lnk-btn" data-coment-apagar="${c.id}" aria-label="Apagar comentário">✕</button>` : ""}</li>`).join("")}</ul>` : ""}
      <form class="coment-form" data-comentar="${p.id}" autocomplete="off"><input name="t" maxlength="300" placeholder="Comente…" aria-label="Escreva um comentário"><button type="submit" class="btn btn-blue">Enviar</button></form>
    </article>`;
  }
  // Conquistas viram post no mural de todas as guildas (recorde, chefe derrotado, nova classe). Uma vez por chave;
  // dá para desligar no mural.
  async function autoPost(chave, texto) {
    if (!uid || !sb || S.autoPost === false || !(G.grupos || []).length) return;
    S.autoPostados = S.autoPostados || {};
    if (S.autoPostados[chave]) return;
    S.autoPostados[chave] = hojeKey;
    const ks = Object.keys(S.autoPostados); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach((k) => delete S.autoPostados[k]);
    save();
    let ok = 0;
    for (const g of G.grupos) { try { const { error } = await sb.from("posts").insert({ grupo_id: g.id, usuario_id: uid, texto, foto: null, treino: { auto: true } }); if (!error) ok++; } catch {} }
    if (ok) { toast("📣 Conquista postada no mural da guilda", 2600); G.carregadoEm = 0; }
    else { delete S.autoPostados[chave]; save(); }
  }
  function muralHtml() {
    return `<div class="section mural">
      <div class="sec-head"><h2>📣 Mural da guilda</h2><button class="lnk-btn" data-mural-atualizar>Atualizar</button></div>
      <button class="mural-auto${S.autoPost === false ? "" : " on"}" data-autopost aria-pressed="${S.autoPost !== false}"><span class="tg"><i></i></span><span><b>Postar minhas conquistas</b><small>Recorde, PRs e benchmarks CrossFit, chefe derrotado e nova classe aparecem aqui sozinhos</small></span></button>
      <button class="mural-novo" data-post-novo>${avatar(G.perfis[uid] || { nome: nomeCompleto(), foto_url: S.user?.foto }, 32)}<span>Como foi o treino? Poste uma foto ou um comentário…</span><b>📸</b></button>
      ${M.posts.length ? M.posts.map(postHtml).join("") : `<p class="note">Ninguém postou ainda. Depois do treino, mostre para a galera! 💪</p>`}
    </div>`;
  }
  const refazerPost = (id) => { const el = document.querySelector(`.post[data-post="${id}"]`), p = M.posts.find((x) => x.id === id); if (el && p) el.outerHTML = postHtml(p); };

  /* ---------- Novo post ---------- */
  let postFoto = null; // Blob já reduzido
  function treinosParaPost() {
    const ontem = keyOf(addDays(hoje, -1));
    return linhasLocais().filter((r) => r.data >= ontem && (r.concluido || r.minutos > 0)).sort((a, b) => b.data.localeCompare(a.data) || b.concluido - a.concluido);
  }
  function reduzirParaPost(arquivo, max = 1080) {
    return new Promise((ok, falha) => {
      const img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = () => {
        const esc_ = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * esc_); c.height = Math.round(img.height * esc_);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => (b ? ok(b) : falha(new Error("foto"))), "image/jpeg", 0.8);
      };
      img.onerror = () => { URL.revokeObjectURL(url); falha(new Error("foto")); };
      img.src = url;
    });
  }
  function abrirNovoPost(msg = "") {
    if (!uid || !sb) { toast("Entre com uma conta para postar na guilda."); return; }
    if (!(G.grupos || []).length) { toast("Entre numa guilda para postar."); location.hash = "#/grupo"; return; }
    postFoto = null;
    const tr = treinosParaPost();
    let dlg = $("#post-dlg");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "post-dlg"; dlg.className = "post-dlg"; $(".device").appendChild(dlg); }
    dlg.innerHTML = `<form class="post-form" id="post-form">
      <div class="post-form-head"><strong>${G.grupos.length > 1 ? "Postar nas guildas" : "Postar na guilda"}</strong><button type="button" class="icon-btn" data-post-fechar aria-label="Fechar">${icon("x.svg", 22)}</button></div>
      ${msg ? `<p class="note">${msg}</p>` : ""}
      ${G.grupos.length > 1 ? `<label>Guilda<select name="grupo"><option value="*"${S.postTodos ? " selected" : ""}>Todas as minhas guildas (${G.grupos.length})</option>${G.grupos.map((g) => `<option value="${g.id}"${!S.postTodos && g.id === G.sel ? " selected" : ""}>${esc(g.nome)}</option>`).join("")}</select></label>` : `<input type="hidden" name="grupo" value="${G.grupos[0].id}">`}
      <label>Treino<select name="treino"><option value="">Sem treino</option>${tr.map((r, i) => `<option value="${i}"${i === 0 ? " selected" : ""}>${r.data === hojeKey ? "Hoje" : "Ontem"} · ${esc(r.titulo)}${r.concluido ? "" : " (em andamento)"}</option>`).join("")}</select></label>
      <textarea name="texto" maxlength="500" rows="3" placeholder="Como foi? Bateu recorde? Sofreu? 😅"></textarea>
      <div class="post-foto-prev" id="post-prev"></div>
      <div class="post-form-acoes"><label class="btn btn-outline post-foto-btn">📷 Foto<input type="file" id="post-arquivo" accept="image/*" hidden></label>
        <button type="submit" class="btn btn-blue">Postar</button></div>
    </form>`;
    dlg._treinos = tr;
    dlg.showModal();
  }
  async function enviarPost(f) {
    const d = Object.fromEntries(new FormData(f)), texto = String(d.texto || "").trim().slice(0, 500);
    if (!texto && !postFoto) { toast("Escreva algo ou escolha uma foto."); return; }
    const btn = f.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Postando…";
    try {
      const todos = d.grupo === "*", alvos = todos ? G.grupos.map((g) => g.id) : [d.grupo];
      const r = d.treino !== "" ? $("#post-dlg")._treinos[Number(d.treino)] : null;
      const treino = r ? { data: r.data, programa: r.programa, titulo: r.titulo, minutos: r.minutos, concluido: r.concluido } : null;
      if ((G.grupos || []).length > 1 && !!S.postTodos !== todos) { S.postTodos = todos; save(); } // lembra a escolha para a próxima
      // Um post por guilda; a foto vai para a pasta de cada guilda (só os membros de uma guilda veem as fotos dele)
      let ok = 0, primeiro = null;
      for (const gid of alvos) {
        try {
          let foto = null;
          if (postFoto) {
            foto = `${gid}/${uid}/${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}.jpg`;
            const up = await sb.storage.from("posts").upload(foto, postFoto, { contentType: "image/jpeg", cacheControl: "86400" });
            if (up.error) throw up.error;
          }
          const { error } = await sb.from("posts").insert({ grupo_id: gid, usuario_id: uid, texto, foto, treino });
          if (error) throw error;
          ok++; primeiro = primeiro || gid;
        } catch (e) { console.error("post", gid, e); }
      }
      if (!ok) throw new Error("nenhuma guilda");
      $("#post-dlg").close(); postFoto = null;
      G.sel = alvos.includes(G.sel) ? G.sel : primeiro; G.carregadoEm = 0; await carregarGrupos(true);
      toast(!todos ? "Postado na guilda! 📣" : ok === alvos.length ? `Postado nas ${ok} guildas! 📣` : `Postado em ${ok} de ${alvos.length} guildas. As outras falharam; tente de novo nelas.`, 4000);
      if (location.hash !== "#/grupo/mural") location.hash = "#/grupo/mural";
    } catch (e) { console.error("post", e); toast("Não consegui postar agora. Tente de novo."); btn.disabled = false; btn.textContent = "Postar"; }
  }
  // Depois de concluir um treino: convida a postar na guilda
  function convidarPost() {
    if (!uid || !(G.grupos || []).length) return;
    setTimeout(() => {
      if ($("#post-dlg")?.open) return;
      abrirNovoPost("Treino concluído! 🔥 Quer contar para a guilda? Pode mandar uma foto também.");
    }, 1400);
  }

  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-post-novo],[data-post-fechar],[data-reagir],[data-post-coments],[data-post-apagar],[data-coment-apagar],[data-mural-atualizar],[data-autopost]");
    if (!t) return;
    const ds = t.dataset;
    if (t.hasAttribute("data-autopost")) { S.autoPost = S.autoPost === false; save(); render(); toast(S.autoPost ? "Suas conquistas vão para o mural." : "Posts automáticos desligados."); }
    else if (t.hasAttribute("data-post-novo")) abrirNovoPost();
    else if (t.hasAttribute("data-post-fechar")) $("#post-dlg")?.close();
    else if (t.hasAttribute("data-mural-atualizar")) { G.carregadoEm = 0; carregarGrupos(true); toast("Atualizando…"); }
    else if (ds.reagir) {
      const pid = ds.postId, e2 = ds.reagir, ja = M.reacoes.find((r) => r.post_id === pid && r.usuario_id === uid && r.emoji === e2);
      // otimista: muda na tela e depois grava
      if (ja) M.reacoes = M.reacoes.filter((r) => r !== ja); else M.reacoes.push({ post_id: pid, usuario_id: uid, emoji: e2 });
      refazerPost(pid);
      const { error } = ja ? await sb.from("post_reacoes").delete().eq("post_id", pid).eq("usuario_id", uid).eq("emoji", e2)
        : await sb.from("post_reacoes").insert({ post_id: pid, usuario_id: uid, emoji: e2 });
      if (error) { toast("Não consegui reagir agora."); G.carregadoEm = 0; carregarGrupos(true); }
    } else if (ds.postComents) { M.abertos.add(ds.postComents); refazerPost(ds.postComents); }
    else if (ds.postApagar) {
      if (!confirm("Apagar este post?")) return;
      const p = M.posts.find((x) => x.id === ds.postApagar);
      const { error } = await sb.from("posts").delete().eq("id", ds.postApagar);
      if (error) { toast("Não consegui apagar."); return; }
      if (p?.foto && p.usuario_id === uid) sb.storage.from("posts").remove([p.foto]);
      M.posts = M.posts.filter((x) => x.id !== ds.postApagar); render();
    } else if (ds.comentApagar) {
      const c = M.coments.find((x) => x.id === ds.comentApagar);
      const { error } = await sb.from("post_comentarios").delete().eq("id", ds.comentApagar);
      if (error) { toast("Não consegui apagar o comentário."); return; }
      M.coments = M.coments.filter((x) => x !== c); if (c) refazerPost(c.post_id);
    }
  });
  document.addEventListener("change", async (e) => {
    if (e.target.id !== "post-arquivo" || !e.target.files[0]) return;
    const a = e.target.files[0];
    if (!/^image\//.test(a.type)) { toast("Escolha uma imagem."); return; }
    try {
      postFoto = await reduzirParaPost(a);
      if (postFoto.size > 1500000) postFoto = await reduzirParaPost(a, 800);
      $("#post-prev").innerHTML = `<img src="${URL.createObjectURL(postFoto)}" alt="Prévia da foto"><button type="button" class="lnk-btn" data-post-tirar>Remover foto</button>`;
    } catch { toast("Não consegui abrir essa imagem."); }
  });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-post-tirar]")) { postFoto = null; $("#post-prev").innerHTML = ""; } });
  document.addEventListener("submit", async (ev) => {
    const f = ev.target;
    if (f.id === "post-form") { ev.preventDefault(); enviarPost(f); return; }
    if (!f.matches("[data-comentar]")) return;
    ev.preventDefault();
    const pid = f.dataset.comentar, texto = String(f.elements.t.value || "").trim().slice(0, 300);
    if (!texto) return;
    f.elements.t.value = "";
    const { data, error } = await sb.from("post_comentarios").insert({ post_id: pid, usuario_id: uid, texto }).select("id, post_id, usuario_id, texto, criado_em").single();
    if (error) { toast("Não consegui comentar agora."); f.elements.t.value = texto; return; }
    M.coments.push(data); M.abertos.add(pid); refazerPost(pid);
  });

  /* ---------- Desafio da semana (por guilda) ---------- */
  // medida: feito (só cumprir) | reps (mais é melhor) | tempo (completar no menor tempo) | duracao (aguentar mais tempo)
  const MEDIDAS = { feito: "Só cumprir", reps: "Repetições (mais é melhor)", tempo: "Tempo para completar (menor é melhor)", duracao: "Tempo aguentando (mais é melhor)" };
  const MODELOS = [
    { titulo: "100 burpees", descricao: "100 burpees completos (peito no chão e salto no fim). Pode descansar quando quiser; vale o tempo total.", medida: "tempo" },
    { titulo: "Prancha máxima", descricao: "Prancha com antebraços no chão e corpo reto. Para quando o quadril cair.", medida: "duracao" },
    { titulo: "Flexões em 2 minutos", descricao: "Máximo de flexões com técnica limpa em 2 minutos. Pode pausar no alto.", medida: "reps" },
    { titulo: "Max Out Cardio sem parar", descricao: "Faça o Max Out Cardio e anote o minuto em que precisou parar pela primeira vez.", medida: "duracao" },
    { titulo: "300 agachamentos no dia", descricao: "300 agachamentos ao longo do dia, divididos como quiser.", medida: "feito" },
  ];
  const semanaAtual = () => keyOf(mondayOf(hoje));
  const fmtRes = (d, v) => (v == null ? "" : d.medida === "reps" ? `${v} reps` : mmss(v));
  const melhorPrimeiro = (d) => (a, b) => d.medida === "tempo" ? (a.resultado ?? 1e9) - (b.resultado ?? 1e9) : d.medida === "feito" ? String(a.feito_em).localeCompare(String(b.feito_em)) : (b.resultado ?? 0) - (a.resultado ?? 0);
  const feitosDe = (d) => G.feitos.filter((f) => f.desafio_id === d.id).sort(melhorPrimeiro(d));
  // Prazo do desafio: o último dia para cumprir (sem prazo, o domingo da semana em que foi lançado)
  const fimDesafio = (d) => d.prazo || keyOf(addDays(parseKey(d.semana), 6));
  const desafioDaSemana = () => (G.desafios || []).filter((d) => d.semana <= hojeKey && fimDesafio(d) >= hojeKey).sort((a, b) => b.semana.localeCompare(a.semana))[0] || null;
  const faltaDesafio = (d, curto = false) => { const n = diffDays(hoje, parseKey(d ? fimDesafio(d) : keyOf(addDays(mondayOf(hoje), 6))));
    return n <= 0 ? "termina hoje" : curto ? `${n} ${n === 1 ? "dia" : "dias"}` : `${n} ${n === 1 ? "dia" : "dias"} para acabar`; };
  // Opções de prazo do formulário: até domingo ou N dias a partir de hoje (o último dia conta)
  const PRAZOS = [["dom", "Até domingo"], ["3", "3 dias"], ["5", "5 dias"], ["7", "7 dias"], ["10", "10 dias"], ["14", "14 dias"], ["21", "21 dias"]];
  const prazoDe = (v) => (v === "dom" ? keyOf(addDays(mondayOf(hoje), 6)) : keyOf(addDays(hoje, Math.max(1, Number(v) || 7) - 1)));
  let desafioEditando = null; // o desafio aberto no formulário de edição
  let formDesafio = null; // null | índice do modelo ("" = em branco) | "link" (montado pelo Coach a partir de um vídeo)
  let desafioRascunho = null; // { titulo, descricao, medida, link, nota, duvida }
  const LINK_VIDEO = /(?:https?:\/\/)?(?:www\.|m\.|vm\.)?(?:instagram\.com\/(?:reel|reels|p|tv)\/[\w-]+|tiktok\.com\/\S+|youtube\.com\/(?:shorts\/|watch\?v=)[\w-]+|youtu\.be\/[\w-]+)\S*/i;
  const linkCompleto = (l) => (/^https?:\/\//i.test(l) ? l.replace(/^http:/i, "https:") : `https://${l}`);
  // Capa do vídeo: vira JPEG (até 720 px de largura) e vai para o bucket "posts" na pasta da guilda
  async function subirCapa(dataUrl, gid) {
    try {
      const img = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = dataUrl; });
      const k = Math.min(1, 720 / img.naturalWidth), c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.82));
      const caminho = `${gid}/${uid}/desafio-${Date.now().toString(36)}.jpg`;
      const { error } = await sb.storage.from("posts").upload(caminho, blob, { contentType: "image/jpeg", cacheControl: "86400" });
      return error ? null : caminho;
    } catch { return null; }
  }
  // O Coach lê a legenda e a capa do vídeo (o servidor busca) e devolve título, regra e medida
  async function desafioDoLink(link, nota = "") {
    const token = await tokenSB();
    if (!token) throw new Error("Entre na sua conta para montar desafios.");
    const r = await fetch("/api/desafio", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ link, nota }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.desafio) return j;
    throw new Error({ site: "Por enquanto leio links do Instagram, TikTok e YouTube.", link: "Esse link não parece válido.", sem_conteudo: "Não consegui ler esse vídeo (pode ser privado). Descreva o que acontece nele e toque de novo.",
      limite: "Você chegou ao limite de hoje do Coach. Tente amanhã.", ocupado: "O Coach está ocupado. Tente de novo em um minuto.", login: "Entre na sua conta para montar desafios." }[j.erro] || "Não consegui montar o desafio agora.");
  }
  function cardDesafio(g) {
    const d = desafioDaSemana();
    const prazo = faltaDesafio(d);
    if (formDesafio !== null) {
      const ed = formDesafio === "editar" && desafioEditando;
      const m = ed ? desafioEditando : formDesafio === "link" && desafioRascunho ? desafioRascunho : MODELOS[formDesafio] || { titulo: "", descricao: "", medida: "feito" };
      const outros = !ed && (G.grupos || []).length > 1;
      return `<form class="desafio form-desafio" id="form-desafio">
        <div class="sec-head"><h2>${ed ? "Editar desafio" : "Lançar desafio"}</h2></div>
        ${ed ? "" : `<div class="chips">${MODELOS.map((x, i) => `<button type="button" class="chip${String(i) === String(formDesafio) ? " primary" : ""}" data-modelo="${i}">${esc(x.titulo)}</button>`).join("")}<button type="button" class="chip${formDesafio === "" ? " primary" : ""}" data-modelo="">Em branco</button></div>`}
        ${!ed && m.capa ? `<div class="dsf-capa prev"><img src="${esc(m.capa)}" alt="Capa do vídeo"></div>` : ""}
        <div class="dsf-link"><label>Tem um reel? Cole o link e o Coach monta o desafio<input name="link" type="url" inputmode="url" maxlength="300" value="${esc(m.link || "")}" placeholder="https://www.instagram.com/reel/..."></label>
          <details${m.nota ? " open" : ""}><summary>A legenda não explica o exercício? Descreva o vídeo</summary><textarea name="nota" maxlength="600" rows="2" placeholder="Ex.: 10 burpees + 20 agachamentos, 5 rodadas, contra o relógio">${esc(m.nota || "")}</textarea></details>
          <button type="button" class="btn btn-outline" id="desafio-link">✨ Montar pelo link</button>
          ${m.duvida ? `<p class="note small dsf-duvida">⚠️ ${esc(m.duvida)}</p>` : ""}</div>
        <label>Título<input name="titulo" required maxlength="80" value="${esc(m.titulo)}" placeholder="Ex.: Desafio do reel"></label>
        <label>Como fazer<textarea name="descricao" maxlength="500" rows="3" placeholder="Explique a regra do desafio">${esc(m.descricao)}</textarea></label>
        <label>Como medir<select name="medida">${Object.entries(MEDIDAS).map(([k, n]) => `<option value="${k}"${k === m.medida ? " selected" : ""}>${n}</option>`).join("")}</select></label>
        <label>Tempo para cumprir<select name="prazo">${ed ? `<option value="manter" selected>Manter: até ${ddmm(fimDesafio(m))}</option>` : ""}${PRAZOS.map(([v, n]) => `<option value="${v}"${!ed && v === "dom" ? " selected" : ""}>${n} · até ${ddmm(prazoDe(v))}</option>`).join("")}</select></label>
        ${ed && G.feitos.some((f) => f.desafio_id === m.id) ? `<p class="note small">Já tem gente que cumpriu: trocar a forma de medir pode deixar os resultados antigos sem sentido.</p>` : ""}
        ${outros ? `<label class="dsf-todos"><input type="checkbox" name="todos" value="1"> Lançar em todas as minhas guildas (${G.grupos.length})</label>` : ""}
        ${ed && m.criado_por === uid && (G.grupos || []).length > 1 ? `<label class="dsf-todos"><input type="checkbox" name="todos" value="1" checked> Aplicar também nos outras guildas onde lancei este desafio</label>` : ""}
        <div class="row2"><button type="button" class="btn btn-outline" id="desafio-cancelar">Cancelar</button><button type="submit" class="btn btn-blue">${ed ? "Salvar" : "Lançar"}</button></div>
      </form>`;
    }
    if (!d) return `<div class="desafio vazio"><div class="sec-head"><h2>⚔️ Desafio da semana</h2><span>${prazo}</span></div>
      <p class="note">Ninguém lançou o desafio desta semana. Basta <b>uma pessoa</b> cumprir para a guilda ganhar a conquista da semana.</p>
      <button class="btn btn-blue" id="desafio-novo">Lançar desafio</button></div>`;
    const fs = feitosDe(d), eu = fs.find((f) => f.usuario_id === uid), med = ["🥇", "🥈", "🥉"];
    const podeApagar = d.criado_por === uid || g.dono === uid;
    const capa = d.capa && G.capas?.[d.capa];
    return `<div class="desafio${fs.length ? " ok" : ""}${capa ? " com-capa" : ""}">
      ${capa ? `<a class="dsf-capa" ${d.link ? `href="${esc(d.link)}" target="_blank" rel="noopener"` : ""}><img src="${esc(capa)}" alt="Capa do vídeo do desafio" loading="lazy"><span>${d.link ? "▶ Ver o vídeo" : ""}</span></a>` : ""}
      <div class="sec-head"><h2>⚔️ ${esc(d.titulo)}</h2><span>${prazo}</span></div>
      ${d.descricao ? `<p class="d-desc">${esc(d.descricao)}</p>` : ""}
      <div class="ex-tags"><span class="pill gray">${esc(MEDIDAS[d.medida].split(" (")[0])}</span><span class="pill gray">até ${ddmm(fimDesafio(d))}</span><span class="pill gray">por ${esc((G.perfis[d.criado_por]?.nome || "alguém").split(" ")[0])}</span></div>
      ${d.link && !capa ? `<a class="btn btn-outline" href="${esc(d.link)}" target="_blank" rel="noopener">▶ Ver o desafio</a>` : ""}
      <p class="d-status">${fs.length ? `🏅 <b>Conquista da semana garantida!</b> ${fs.length} ${fs.length === 1 ? "pessoa cumpriu" : "pessoas cumpriram"}.` : "Ninguém cumpriu ainda. Bora ser o primeiro? 💪"}</p>
      ${fs.length ? `<ol class="rank">${fs.map((f, i) => `<li class="${f.usuario_id === uid ? "eu" : ""}"><span class="pos">${d.medida !== "feito" && i < 3 ? med[i] : "✓"}</span>${avatar(G.perfis[f.usuario_id], 32)}
        <span class="nome">${esc(G.perfis[f.usuario_id]?.nome || "Atleta")}</span>${f.prova ? `<a class="lnk-btn" href="${esc(f.prova)}" target="_blank" rel="noopener">prova</a>` : ""}<strong>${esc(fmtRes(d, f.resultado))}</strong></li>`).join("")}</ol>` : ""}
      ${eu ? `<button class="btn btn-outline done" id="desafio-desfazer" data-id="${d.id}">Você cumpriu ✓ (toque para desfazer)</button>` : `<button class="btn btn-blue" id="desafio-cumpri" data-id="${d.id}">✅ Cumpri o desafio</button>`}
      ${podeApagar ? `<div class="dsf-acoes"><button class="lnk-btn" id="desafio-editar" data-id="${d.id}">Editar desafio</button><button class="lnk-btn" id="desafio-apagar" data-id="${d.id}">Apagar desafio</button></div>` : ""}
    </div>`;
  }
  function historicoDesafios() {
    const semanas = Array.from({ length: 8 }, (_, i) => keyOf(addDays(mondayOf(hoje), -(7 - i) * 7)));
    const ok = (s) => G.desafios.some((d) => d.semana === s && G.feitos.some((f) => f.desafio_id === d.id));
    return `<div class="semanas">${semanas.map((s) => {
      const d = G.desafios.find((x) => x.semana === s), c = ok(s), atual = s === semanaAtual();
      return `<div class="sem${c ? " on" : ""}${atual ? " atual" : ""}" title="${d ? esc(d.titulo) : "Sem desafio"}"><span>${c ? "🏅" : atual ? "⏳" : "—"}</span><small>${ddmm(s)}</small></div>`;
    }).join("")}</div>`;
  }
  async function cumprirDesafio(id) {
    const d = G.desafios.find((x) => x.id === id);
    if (!d) return;
    let resultado = null;
    if (d.medida === "reps") {
      const n = parseInt(prompt("Quantas repetições?") || "", 10);
      if (!(n > 0 && n <= 100000)) { toast("Digite o número de repetições."); return; }
      resultado = n;
    } else if (d.medida !== "feito") {
      const t = prompt(d.medida === "tempo" ? "Em quanto tempo você completou? (mm:ss)" : "Quanto tempo você aguentou? (mm:ss)");
      if (t === null) return;
      resultado = segDe(t);
      if (!resultado) { toast("Digite o tempo como mm:ss (ex.: 6:30)."); return; }
    }
    let prova = (prompt("Link da prova (opcional): vídeo no Instagram, Drive, YouTube…") || "").trim();
    if (prova && !/^https:\/\//i.test(prova)) prova = "";
    const { error } = await sb.from("desafio_feitos").upsert({ desafio_id: id, usuario_id: uid, resultado, prova: prova || null });
    if (error) { toast("Não consegui salvar. Tente de novo."); return; }
    const primeiro = !G.feitos.some((f) => f.desafio_id === id);
    G.meusDesafios = (G.meusDesafios || 0) + 1;
    await carregarGrupos(true); verificarConquistas(); setTimeout(() => conferirXp(), 2700); // +XP depois do aviso do desafio
    toast(primeiro ? "🏅 Conquista da semana garantida para a guilda!" : "Desafio cumprido! 🔥");
  }

  /* ---------- Tema claro, escuro ou automático (segue o sistema). O <head> do app.html já aplica antes de pintar. ---------- */
  const temaEscolhido = () => { try { return localStorage.getItem("fitai-tema") || "escuro"; } catch { return "escuro"; } };
  const MQ_ESCURO = matchMedia("(prefers-color-scheme: dark)");
  function aplicarTema() {
    const t = temaEscolhido(), esc_ = t === "escuro" || (t === "auto" && MQ_ESCURO.matches);
    document.documentElement.dataset.tema = esc_ ? "escuro" : "claro";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", esc_ ? "#0b0b0d" : "#000000");
  }
  MQ_ESCURO.addEventListener?.("change", () => temaEscolhido() === "auto" && aplicarTema());
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("button[data-tema]");
    if (!b) return;
    try { localStorage.setItem("fitai-tema", b.dataset.tema); } catch {}
    aplicarTema();
    document.querySelectorAll("button[data-tema]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  });
  aplicarTema();

  /* ---------- Painel de evolução ----------
     Cartão de indicador (no desenho do Progress Metric Card da ProfitizeBuild, portado para JS puro): o número grande
     à esquerda e, atrás dele, a curva com a área em degradê ou as barras, sobre um fundo de pontos; a variação no
     período, a troca curva/barras e os períodos; no rodapé, a variação do último ponto e o máximo, o mínimo e a média.
     O balão segue o dedo (pointer). Mais o calendário de consistência e dois radares (equilíbrio e movimentos). */
  const EVO = { per: {}, vista: {}, mes: 0, ex: null };
  const EVO_COR = { up: ["#10b981", "#059669"], down: ["#ef4444", "#dc2626"], flat: ["#64748b", "#475569"], azul: ["#2b54ff", "#2b54ff"] };
  // A curva monotone (curveMonotoneX do d3), a mesma do componente: passa por todos os pontos sem inventar picos
  function curvaMonotone(pts) {
    const n = pts.length, r = (v) => Math.round(v * 100) / 100;
    if (!n) return "";
    if (n < 3) return pts.map((p, i) => `${i ? "L" : "M"}${r(p.x)},${r(p.y)}`).join("");
    const sg = (v) => (v < 0 ? -1 : 1), t = new Array(n);
    for (let i = 1; i < n - 1; i++) {
      const h0 = pts[i].x - pts[i - 1].x, h1 = pts[i + 1].x - pts[i].x;
      const s0 = (pts[i].y - pts[i - 1].y) / (h0 || 1e-9), s1 = (pts[i + 1].y - pts[i].y) / (h1 || 1e-9), p = (s0 * h1 + s1 * h0) / (h0 + h1);
      t[i] = (sg(s0) + sg(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
    }
    const fim = (a, b, tt) => { const hx = b.x - a.x; return hx ? ((3 * (b.y - a.y)) / hx - tt) / 2 : tt; };
    t[0] = fim(pts[0], pts[1], t[1]); t[n - 1] = fim(pts[n - 2], pts[n - 1], t[n - 2]);
    let d = `M${r(pts[0].x)},${r(pts[0].y)}`;
    for (let i = 0; i < n - 1; i++) { const a = pts[i], b = pts[i + 1], dx = (b.x - a.x) / 3; d += `C${r(a.x + dx)},${r(a.y + dx * t[i])},${r(b.x - dx)},${r(b.y - dx * t[i + 1])},${r(b.x)},${r(b.y)}`; }
    return d;
  }
  const evoNum = (v) => (Math.round(v * 10) / 10).toLocaleString("pt-BR");
  /* o: { titulo, un, pts: [{ v, data (texto do balão) }], per: [[rótulo, nº de pontos ou 0 = todos]], perPadrao,
          total: "soma" | "ultimo" | "melhor", fmt, menorMelhor, meta, rodape: "esta semana" } */
  function metricCard(id, o) {
    const per = o.per || [["Tudo", 0]], pi = Math.min(EVO.per[id] ?? o.perPadrao ?? per.length - 1, per.length - 1), n = per[pi][1];
    const pts = n ? o.pts.slice(-n) : o.pts, vista = EVO.vista[id] || o.vista || "curva", fmt = o.fmt || evoNum;
    const head = `<div class="mc-head"><div class="mc-head-a"><h3>${esc(o.titulo)}</h3>
        <div class="mc-toggle" role="group" aria-label="Tipo de gráfico">${[["curva", "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3"], ["barras", "M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3"]].map(([v, d]) =>
          `<button type="button" data-mc-vista="${id}|${v}" aria-pressed="${vista === v}" aria-label="${v === "curva" ? "Curva" : "Barras"}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></button>`).join("")}</div></div>
      ${per.length > 1 ? `<div class="mc-per" role="group" aria-label="Período">${per.map(([l], i) => `<button type="button" data-mc-per="${id}|${i}" aria-pressed="${i === pi}">${esc(l)}</button>`).join("")}</div>` : ""}</div>`;
    if (pts.length < 2 || !pts.some((p) => p.v)) return `<div class="mc" data-mc="${id}">${head}<div class="mc-vazio"><strong>Ainda sem dados</strong><span>${esc(o.vazio || "O gráfico aparece depois de alguns registros.")}</span></div></div>`;
    const vals = pts.map((p) => p.v), last = vals[vals.length - 1], prev = vals[vals.length - 2];
    // parcial: o último ponto é a semana em andamento; a tendência compara a média da 2ª metade com a da 1ª, sem ele
    const base = o.parcial ? vals.slice(0, -1) : vals, meio = Math.floor(base.length / 2) || 1;
    const first = o.parcial ? soma(base.slice(0, meio)) / meio : vals[0], fim = o.parcial ? soma(base.slice(meio)) / (base.length - meio || 1) : last;
    const net = o.menorMelhor ? first - fim : fim - first, pct = first ? (net / first) * 100 : fim ? 100 : 0;
    const tend = Math.abs(pct) < (o.parcial ? 3 : 0.5) ? "flat" : net > 0 ? "up" : "down", [cor, corTxt] = EVO_COR[tend];
    const tot = o.total === "ultimo" ? last : o.total === "melhor" ? (o.menorMelhor ? Math.min(...vals.filter(Boolean)) : Math.max(...vals)) : soma(vals);
    const passo = (o.menorMelhor ? prev - last : last - prev);
    // a escala: a curva usa do mínimo −14% ao máximo +2%; as barras partem do zero com 8% de folga em cima
    const W = 240, H = 150, topo = 46, meta = o.meta || 0;
    const hi = Math.max(...vals, meta), lo = Math.min(...vals, meta || Infinity);
    const [d0, d1] = vista === "barras" ? [0, hi + (hi || 1) * 0.08] : [lo - (hi - lo || hi || 1) * 0.14, hi + (hi - lo || hi || 1) * 0.06];
    const y = (v) => topo + ((d1 - v) / (d1 - d0 || 1)) * (H - topo);
    const band = W / pts.length, xs = vista === "barras" ? pts.map((_, i) => (i + 0.5) * band) : pts.map((_, i) => (pts.length > 1 ? 6 + (i * (W - 14)) / (pts.length - 1) : W / 2));
    const ys = vals.map(y);
    let grafico;
    if (vista === "barras") {
      const bw = Math.min(26, band * 0.62);
      grafico = pts.map((p, i) => { const top = ys[i], h = Math.max(p.v ? 3 : 1.5, H - top), rr = Math.min(6, bw / 2, h);
        const x = xs[i] - bw / 2, yy = H - h;
        return `<path class="mc-bar${i === pts.length - 1 ? " on" : ""}" style="--d:${i * 30}ms" d="M${x},${yy + rr}A${rr},${rr},0,0,1,${x + rr},${yy}L${x + bw - rr},${yy}A${rr},${rr},0,0,1,${x + bw},${yy + rr}L${x + bw},${H}L${x},${H}Z" fill="url(#mcb-${id})"/>`; }).join("");
    } else {
      const linha = curvaMonotone(xs.map((x, i) => ({ x, y: ys[i] })));
      grafico = `<path d="${linha}L${W},${H}L0,${H}Z" fill="url(#mcg-${id})" class="mc-area"/><path d="${linha}" pathLength="1" class="mc-linha" fill="none" stroke="${cor}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`;
    }
    const yMeta = meta ? y(meta) : 0;
    const unDe1 = (v) => (o.un ? " " + (v === 1 && o.un1 ? o.un1 : o.un) : "");
    const dados = { x: xs.map((x) => +(x / W * 100).toFixed(2)), y: ys.map((v) => +(v / H * 100).toFixed(2)), v: vals.map((v) => `${fmt(v)}${unDe1(v)}`), d: pts.map((p, i) => p.data + (o.parcial && i === pts.length - 1 ? " (em andamento)" : "")) };
    const pctTxt = `${Math.abs(pct).toFixed(1).replace(".", ",")}%`;
    const seta = tend === "flat" ? "M5 12h14M12 5l7 7-7 7" : tend === "down" ? "M12 5v14M19 12l-7 7-7-7" : "M5 12l7-7 7 7M12 19V5";
    const iUlt = pts.length - 1;
    return `<div class="mc" data-mc="${id}" style="--mc:${cor};--mc-t:${corTxt}">
      <div class="mc-area-graf">
        <div class="mc-brilho"></div><div class="mc-pontos"></div>
        <svg class="mc-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" data-mc-dados='${esc(JSON.stringify(dados))}' role="img" aria-label="${esc(o.titulo)}: ${esc(dados.v.join(", "))}">
          <defs><linearGradient id="mcg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cor}" stop-opacity=".3"/><stop offset="60%" stop-color="${cor}" stop-opacity=".07"/><stop offset="100%" stop-color="${cor}" stop-opacity="0"/></linearGradient>
            <linearGradient id="mcb-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cor}" stop-opacity=".9"/><stop offset="100%" stop-color="${cor}" stop-opacity=".3"/></linearGradient></defs>
          ${grafico}
          <line x1="0" x2="${W}" y1="${base}" y2="${base}" stroke="var(--line)" stroke-width="1"/>${meta ? `<line x1="0" x2="${W}" y1="${yMeta}" y2="${yMeta}" class="mc-meta" vector-effect="non-scaling-stroke"/>` : ""}
        </svg>
        ${meta ? `<span class="mc-meta-rot" style="top:${(yMeta / H * 100).toFixed(1)}%">meta ${fmt(meta)}</span>` : ""}
        <span class="mc-ponto${vista === "barras" ? " barra" : ""}" style="left:${dados.x[iUlt]}%;top:${vista === "barras" ? 100 : dados.y[iUlt]}%"></span>
        <div class="mc-tip" style="left:${dados.x[iUlt]}%;top:${Math.max(38, Math.min(70, dados.y[iUlt]))}%"><b>${esc(dados.v[iUlt])}</b><small>${esc(dados.d[iUlt])}</small></div>
      </div>
      ${head}
      <div class="mc-total">${esc(o.fmtTotal ? o.fmtTotal(tot) : fmt(tot))}<small>${esc(o.totalRot || "")}</small></div>
      <div class="mc-trend"><span class="mc-pct"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="${seta}"/></svg>${pctTxt}</span><small>${esc(o.compRot || "no período")}</small></div>
      <div class="mc-foot"><span>${o.parcial ? `<b style="color:var(--fg)">${esc(fmt(last))}</b>` : `<b>${passo >= 0 ? "+" : "−"}${esc(fmt(Math.abs(passo)))}</b>`} ${esc(o.rodape || "no último")}</span>
        <span class="mc-stats"><b>${esc(fmt(Math.max(...vals)))}</b> máx · <b>${esc(fmt(Math.min(...vals)))}</b> mín · <b>${esc(fmt(Math.round(soma(vals) / vals.length * 10) / 10))}</b> média</span></div>
    </div>`;
  }
  // O balão e o ponto seguem o dedo ou o mouse; ao sair, voltam para o último ponto
  function mcMarcar(svg, i) {
    const c = svg.closest(".mc"), d = JSON.parse(svg.dataset.mcDados), n = d.x.length;
    i = Math.max(0, Math.min(n - 1, i ?? n - 1));
    const p = c.querySelector(".mc-ponto"), t = c.querySelector(".mc-tip");
    p.style.left = t.style.left = d.x[i] + "%";
    if (!p.classList.contains("barra")) p.style.top = d.y[i] + "%";
    t.style.top = Math.max(38, Math.min(70, d.y[i])) + "%";
    t.classList.toggle("dir", d.x[i] < 45);
    t.innerHTML = `<b>${esc(d.v[i])}</b><small>${esc(d.d[i])}</small>`;
    c.querySelectorAll(".mc-bar").forEach((b, j) => b.classList.toggle("on", j === i));
  }
  document.addEventListener("pointermove", (e) => {
    const svg = e.target.closest?.(".mc-area-graf")?.querySelector(".mc-svg");
    if (!svg) return;
    const r = svg.getBoundingClientRect(), d = JSON.parse(svg.dataset.mcDados), f = ((e.clientX - r.left) / r.width) * 100;
    let best = 0; d.x.forEach((x, i) => { if (Math.abs(x - f) < Math.abs(d.x[best] - f)) best = i; });
    mcMarcar(svg, best);
  });
  document.addEventListener("pointerout", (e) => { const a = e.target.closest?.(".mc-area-graf"); if (a && !a.contains(e.relatedTarget)) mcMarcar(a.querySelector(".mc-svg")); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-mc-vista],[data-mc-per],[data-evo-ex],[data-cal-mes]");
    if (!b) return;
    if (b.dataset.mcVista) { const [id, v] = b.dataset.mcVista.split("|"); EVO.vista[id] = v; }
    else if (b.dataset.mcPer) { const [id, i] = b.dataset.mcPer.split("|"); EVO.per[id] = Number(i); }
    else if (b.dataset.evoEx) EVO.ex = b.dataset.evoEx;
    else EVO.mes = Math.min(0, EVO.mes + Number(b.dataset.calMes));
    const y = window.scrollY, box = b.closest("[data-evo-bloco]");
    if (box) box.outerHTML = EVO_BLOCOS[box.dataset.evoBloco](); else render();
    window.scrollTo(0, y);
  });

  /* Calendário de consistência: o mês com os dias da semana, cada dia treinado na cor do tipo de treino */
  const CAL_TIPO = (p) => (p === "corrida" || p === "run" ? "cardio" : VP[p] ? "video" : p === "cf" ? "cf" : "forca");
  const CAL_ROT = { forca: "Força", video: "Vídeo", cf: "CrossFit", cardio: "Corrida" };
  function calendarioEvo() {
    const rows = feitas(linhasLocais()), ini = new Date(hoje.getFullYear(), hoje.getMonth() + EVO.mes, 1);
    const fim = new Date(ini.getFullYear(), ini.getMonth() + 1, 0), off = (ini.getDay() + 6) % 7;
    const porDia = {}; rows.forEach((r) => (porDia[r.data] ||= new Set()).add(CAL_TIPO(r.programa)));
    const cel = [];
    for (let i = 0; i < off; i++) cel.push(`<span class="cal-d vazio"></span>`);
    let feitosMes = 0, passados = 0;
    for (let d = 1; d <= fim.getDate(); d++) {
      const dt = new Date(ini.getFullYear(), ini.getMonth(), d), k = keyOf(dt), tps = [...(porDia[k] || [])];
      if (dt <= hoje) passados++;
      if (tps.length) feitosMes++;
      cel.push(`<span class="cal-d${tps.length ? " on t-" + tps[0] : parcial(k) ? " meio" : ""}${k === hojeKey ? " hoje" : ""}${dt > hoje ? " fut" : ""}" title="${ddmm(k)}${tps.length ? " · " + tps.map((t) => CAL_ROT[t]).join(" + ") : ""}">${d}${tps.length > 1 ? "<i></i>" : ""}</span>`);
    }
    // semanas do mês que bateram a meta semanal
    const meta = metaSemana(), semanas = {};
    rows.forEach((r) => { const s = keyOf(mondayOf(parseKey(r.data))); (semanas[s] ||= new Set()).add(r.data); });
    const segs = []; for (let s = mondayOf(ini); s <= fim; s = addDays(s, 7)) if (s <= hoje) segs.push(keyOf(s));
    const naMeta = segs.filter((s) => (semanas[s]?.size || 0) >= meta).length, sq = sequencias(linhasLocais());
    const tipos = [...new Set(rows.map((r) => CAL_TIPO(r.programa)))];
    return `<div class="cal" data-evo-bloco="cal">
      <div class="cal-head"><button type="button" class="icon-btn" data-cal-mes="-1" aria-label="Mês anterior">${icon("chevron-left.svg", 20)}</button>
        <strong>${["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][ini.getMonth()]} ${ini.getFullYear()}</strong>
        <button type="button" class="icon-btn" data-cal-mes="1" aria-label="Próximo mês" ${EVO.mes >= 0 ? "disabled" : ""}>${icon("chevron-left.svg", 20).replace("<img", '<img style="transform:scaleX(-1)"')}</button></div>
      <div class="cal-sem">${["S", "T", "Q", "Q", "S", "S", "D"].map((x) => `<span>${x}</span>`).join("")}</div>
      <div class="cal-grade">${cel.join("")}</div>
      ${tipos.length ? `<div class="cal-leg">${tipos.map((t) => `<span><i class="t-${t}"></i>${CAL_ROT[t]}</span>`).join("")}</div>` : ""}
      <div class="cal-resumo"><span><b>${feitosMes}</b> de ${passados} dias</span><span><b>${naMeta}</b> de ${segs.length} semanas na meta (${meta}/sem)</span><span><b>${sq.atual}</b> ${sq.atual === 1 ? "dia seguido" : "dias seguidos"}</span></div>
    </div>`;
  }

  /* Radar: eixos com 0 a 100, a forma de agora (azul) por cima da de antes (cinza tracejada) */
  function radarSvg(eixos, agora, antes, rot = ["Agora", "Antes"]) {
    const n = eixos.length, R = 96, cx = 160, cy = 128, ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const pt = (i, v) => [cx + Math.cos(ang(i)) * R * (v / 100), cy + Math.sin(ang(i)) * R * (v / 100)];
    const poli = (vs) => vs.map((v, i) => pt(i, Math.max(3, v)).map((c) => c.toFixed(1)).join(",")).join(" ");
    const aneis = [25, 50, 75, 100].map((v) => `<polygon points="${poli(eixos.map(() => v))}" class="rd-anel"/>`).join("");
    const raios = eixos.map((_, i) => { const [x, y] = pt(i, 100); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="rd-raio"/>`; }).join("");
    const rots = eixos.map((e, i) => { const [x, y] = pt(i, 122), a = Math.cos(ang(i)); const anc = Math.abs(a) < 0.2 ? "middle" : a > 0 ? "start" : "end";
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anc}" class="rd-rot">${esc(e.nome)}</text><text x="${x.toFixed(1)}" y="${(y + 18).toFixed(1)}" text-anchor="${anc}" class="rd-val ${e.cls || ""}">${esc(e.txt || "")}</text>`; }).join("");
    return `<svg class="radar" viewBox="-24 0 368 262" role="img" aria-label="${esc(eixos.map((e) => `${e.nome} ${e.txt || ""}`).join(", "))}">
      ${aneis}${raios}
      ${antes ? `<polygon points="${poli(antes)}" class="rd-antes"/>` : ""}
      <polygon points="${poli(agora)}" class="rd-agora"/>
      ${agora.map((v, i) => { const [x, y] = pt(i, Math.max(3, v)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" class="rd-pt"/>`; }).join("")}
      ${rots}</svg>
      <div class="rd-leg"><span><i class="agora"></i>${esc(rot[0])}</span>${antes ? `<span><i class="antes"></i>${esc(rot[1])}</span>` : ""}</div>`;
  }
  const deltaTxt = (a, b) => { if (!b && !a) return ["—", ""]; if (!b) return ["novo", "up"]; const p = Math.round(((a - b) / b) * 100); return [`${p > 0 ? "+" : p < 0 ? "−" : ""}${Math.abs(p)}%`, p > 4 ? "up" : p < -4 ? "down" : ""]; };

  /* Radar 1, equilíbrio: volume por padrão de movimento (séries de força, movimentos do WOD, minutos de cardio) */
  const PADROES = [["empurrar", "Empurrar"], ["puxar", "Puxar"], ["pernas", "Pernas"], ["core", "Core"], ["cardio", "Cardio"]];
  const GRUPO_PADRAO = { peito: "empurrar", ombros: "empurrar", triceps: "empurrar", dorsais: "puxar", biceps: "puxar", trapezio: "puxar", antebraco: "puxar",
    quadriceps: "pernas", gluteos: "pernas", posteriores: "pernas", panturrilha: "pernas", abdomen: "core", obliquos: "core", lombar: "core" };
  const CAT_PADRAO = { empurrar: "empurrar", ombros: "empurrar", superior: ["empurrar", "puxar"], puxar: "puxar", core: "core", estabilidade: "core", inferiores: "pernas", gluteos: "pernas", panturrilha: "pernas", pernas: "pernas", forca: "pernas", corpo: ["empurrar", "puxar", "pernas", "core"], luta: ["empurrar", "core"] };
  const GRUPO_CAT = (g) => ({ Peito: "empurrar", Ombros: "empurrar", "Tríceps": "empurrar", Costas: "puxar", "Bíceps": "puxar", Pernas: "pernas", "Glúteos": "pernas", Panturrilha: "pernas", "Força do corredor": "pernas", "Abdômen": "core", Core: "core" }[g] || "cardio");
  function volumePadroes(rows) {
    const v = { empurrar: 0, puxar: 0, pernas: 0, core: 0, cardio: 0 }, add = (c, x) => { (Array.isArray(c) ? c : [c]).forEach((k) => (v[k] += x / (Array.isArray(c) ? c.length : 1))); };
    for (const r of feitas(rows)) {
      const d = r.detalhes || {};
      if (r.programa === "calistenia") for (const [id, s] of Object.entries(d.sets || {})) {
        if (!s.length) continue;
        const e = EXI[id];
        if (e?.un === "min" || ["trote", "caminhada", "tiro-200"].includes(id)) add("cardio", e?.un === "min" ? soma(s) / 4 : s.length * 1.5);
        else add(CAT_PADRAO[MUSC_EX[id]?.[0]] || "core", s.length);
      }
      else if (VP[r.programa]) for (const id of d.feitos || []) { const vd = INSV[id], m = vd?.min || 30; add("cardio", m / 4); add(CAT_PADRAO[vd?.mapa] || ["empurrar", "puxar", "pernas", "core"], m / 10); }
      else if (IA[r.programa]) for (const [id, s] of Object.entries(d.sets || {})) {
        if (!s.length) continue;
        const e = IA[r.programa].ci[id], cat = GRUPO_CAT(e?.grupo);
        if (cat === "cardio") { const w = e && cfMovMusc(e.nome); if (w && e.grupo === "Híbrido") { const t = soma(Object.values(w)); for (const [g, x] of Object.entries(w)) add(GRUPO_PADRAO[g], (x / t) * s.length); } else add("cardio", unDe(r.programa, e || { id }) === "min" ? soma(s.map((x) => x.r || 0)) / 4 : s.length * 1.5); }
        else add(cat, s.length);
      }
      else if (r.programa === "cf") {
        for (const p of d.wod?.partes || []) for (const m of p.movimentos || []) {
          const w = cfMovMusc(m.nome); if (!w) continue;
          const t = soma(Object.values(w));
          for (const [g, x] of Object.entries(w)) add(GRUPO_PADRAO[g], (x / t) * 3);
          if (/corrida|run|row|remo|bike|ski|double|under|corda|burpee|sprint/.test(cfNome(m.nome))) add("cardio", 2);
        }
        add("cardio", (r.minutos || 0) / 6);
      }
      else if (r.programa === "corrida") add("cardio", (r.minutos || 0) / 4);
    }
    return v;
  }
  function radarEquilibrio() {
    const rows = linhasLocais(), a = keyOf(addDays(hoje, -27)), b = keyOf(addDays(hoje, -55));
    const agora = volumePadroes(rows.filter((r) => r.data >= a && r.data <= hojeKey)), antes = volumePadroes(rows.filter((r) => r.data >= b && r.data < a));
    const max = Math.max(...Object.values(agora), ...Object.values(antes));
    if (!max) return `<p class="note">Treine algumas vezes e aqui aparece o equilíbrio entre empurrar, puxar, pernas, core e cardio.</p>`;
    const temAntes = Object.values(antes).some(Boolean);
    const eixos = PADROES.map(([k, nome]) => { const [txt, cls] = temAntes ? deltaTxt(agora[k], antes[k]) : [`${Math.round((agora[k] / max) * 100)}`, ""]; return { nome, txt, cls }; });
    const fraco = PADROES.filter(([k]) => agora[k] < max * 0.25).map(([, n]) => n.toLowerCase());
    return `<div class="rd-card">${radarSvg(eixos, PADROES.map(([k]) => (agora[k] / max) * 100), temAntes ? PADROES.map(([k]) => (antes[k] / max) * 100) : null, ["Últimas 4 semanas", "4 semanas antes"])}
      <p class="note small">Volume de treino por padrão de movimento: séries de força, movimentos dos WODs e minutos de cardio.${fraco.length ? ` Pouco trabalhado: <b>${esc(fraco.join(", "))}</b>.` : ""}</p></div>`;
  }

  /* Radar 2, movimentos: a melhor marca de agora (últimos 3 registros) contra a do começo, por exercício.
     Também serve de lista para o cartão "Progresso por exercício". */
  function seriesExercicios() {
    const out = [];
    for (const e of TODOS_EX) { const h = historico(e.id); if (!h.length || e.un === "min") continue;
      const tiro = e.un === "tiro"; out.push({ id: "c|" + e.id, nome: e.nome, un: tiro ? "s" : UN[e.un] || "reps", menor: tiro, pts: h.map((x) => ({ v: tiro ? x.best : x.best, data: ddmm(x.k) })), total: h.map((x) => x.total) }); }
    for (const pk of IAK) for (const id of new Set(Object.values(S[pk].logs).flatMap((l) => Object.keys(l.sets || {})))) {
      const e = IA[pk].ci[id], h = iaHist(pk, id); if (!e || !h.length) continue;
      const u = unDe(pk, e); if (u === "min") continue;
      const kg = h.some((x) => x.sets.some((s) => s.kg > 0));
      out.push({ id: pk + "|" + id, nome: e.nome, un: kg ? "kg" : u === "s" ? "s" : "reps", pts: h.map((x) => ({ v: Math.max(0, ...x.sets.map((s) => (kg ? s.kg || 0 : s.r || 0))), data: ddmm(x.k) })) });
    }
    const prs = {}; for (const x of S.cf?.prs || []) (prs[cfNome(x.mov)] ||= { nome: x.mov, itens: [] }).itens.push(x);
    for (const [k, g] of Object.entries(prs)) { const it = g.itens.filter((x) => x.kg > 0).sort((a, b) => a.k.localeCompare(b.k)); if (it.length) out.push({ id: "pr|" + k, nome: g.nome, un: "kg", pts: it.map((x) => ({ v: x.kg, data: `${ddmm(x.k)} · ${x.reps}RM` })) }); }
    return out.filter((x) => x.pts.some((p) => p.v > 0)).sort((a, b) => b.pts.length - a.pts.length);
  }
  function radarMovimentos() {
    const cands = seriesExercicios().filter((x) => x.pts.length >= 2).slice(0, 6);
    const ft = fitTests(linhasLocais());
    if (cands.length < 3) {
      if (ft.length < 2) return `<p class="note">Com 3 exercícios registrados em pelo menos 2 treinos, este radar compara a sua melhor marca de agora com a do começo.</p>`;
      const P = VP[ft[0].p], a = ft[ft.length - 1].fit, b = ft[0].fit, mx = P.fitTest.map((_, i) => Math.max(Number(a[i]) || 0, Number(b[i]) || 0) || 1);
      return `<div class="rd-card">${radarSvg(P.fitTest.map((m, i) => { const [txt, cls] = deltaTxt(Number(a[i]) || 0, Number(b[i]) || 0); return { nome: m.length > 14 ? m.slice(0, 13) + "…" : m, txt, cls }; }),
        mx.map((m, i) => ((Number(a[i]) || 0) / m) * 100), mx.map((m, i) => ((Number(b[i]) || 0) / m) * 100), [`Fit Test ${ddmm(ft[ft.length - 1].k)}`, `1º teste ${ddmm(ft[0].k)}`])}
        <p class="note small">Repetições em cada movimento do Fit Test: o último contra o primeiro.</p></div>`;
    }
    const val = (x, fim) => { const vs = (fim ? x.pts.slice(-3) : x.pts.slice(0, 1)).map((p) => p.v).filter(Boolean); return vs.length ? (x.menor ? Math.min(...vs) : Math.max(...vs)) : 0; };
    const eixos = [], agora = [], antes = [];
    for (const x of cands) {
      const a = val(x, true), b = val(x, false), mx = Math.max(a, b) || 1;
      const [txt, cls] = x.menor ? deltaTxt(b, a) : deltaTxt(a, b);
      eixos.push({ nome: x.nome.length > 14 ? x.nome.slice(0, 13).trim() + "…" : x.nome, txt: `${evoNum(a)} ${x.un} · ${txt}`, cls });
      agora.push(x.menor ? (Math.min(a, b) / a) * 100 : (a / mx) * 100); antes.push(x.menor ? (Math.min(a, b) / b) * 100 : (b / mx) * 100);
    }
    return `<div class="rd-card">${radarSvg(eixos, agora, antes, ["Melhor marca agora", "No começo"])}
      <p class="note small">Os ${cands.length} exercícios com mais registros: a melhor marca dos 3 últimos treinos contra a do primeiro.</p></div>`;
  }

  /* Os cartões do painel */
  const PER_SEM = [["4 sem", 4], ["8 sem", 8], ["12 sem", 12]];
  const semRot = (k) => `semana de ${ddmm(k)}`;
  function cartaoTreinos() {
    const rows = linhasLocais(), sem = porSemana(rows, 12);
    return `<div data-evo-bloco="treinos">${metricCard("treinos", { titulo: "Treinos por semana", un: "treinos", pts: sem.map((x) => ({ v: x.v, data: semRot(x.k) })), per: PER_SEM, perPadrao: 1,
      meta: metaSemana(), un1: "treino", parcial: true, totalRot: " treinos", rodape: "nesta semana", compRot: "média recente × anterior", vista: "barras", vazio: "Conclua treinos e acompanhe a semana contra a sua meta." })}</div>`;
  }
  function cartaoMinutos() {
    const rows = linhasLocais(), sem = porSemana(rows, 12, "minutos");
    return `<div data-evo-bloco="minutos">${metricCard("minutos", { titulo: "Tempo treinando", un: "min", pts: sem.map((x) => ({ v: x.v, data: semRot(x.k) })), per: PER_SEM, perPadrao: 1,
      fmtTotal: (v) => fmtMin(Math.round(v)), fmt: (v) => String(Math.round(v)), parcial: true, rodape: "min nesta semana", compRot: "média recente × anterior" })}</div>`;
  }
  function cartaoExercicio() {
    const xs = seriesExercicios();
    if (!xs.length) return `<div data-evo-bloco="ex"><p class="note">Registre as repetições ou as cargas das séries. Aqui você vê a evolução treino a treino em cada exercício. 💪</p></div>`;
    if (!xs.some((x) => x.id === EVO.ex)) EVO.ex = xs[0].id;
    const x = xs.find((y) => y.id === EVO.ex);
    return `<div data-evo-bloco="ex"><div class="chips evo-chips">${xs.slice(0, 24).map((y) => `<button class="chip${y.id === EVO.ex ? " primary" : ""}" data-evo-ex="${esc(y.id)}">${esc(y.nome)}</button>`).join("")}</div>
      ${metricCard("ex-" + x.id.replace(/[^a-z0-9]/gi, ""), { titulo: x.nome, un: x.un, pts: x.pts, per: [["Últimos 5", 5], ["Últimos 10", 10], ["Tudo", 0]], perPadrao: 2, total: "melhor", menorMelhor: x.menor,
        totalRot: ` ${x.un} · melhor`, rodape: "no último treino", compRot: "1º × último registro", vazio: "Faça este exercício mais uma vez para ver a curva." })}</div>`;
  }
  function cartaoMaxOut() {
    const mx = maxOuts(linhasLocais());
    if (!mx.length) return `<div data-evo-bloco="max"><p class="note">Registre o Max Out nos vídeos do ${esc(NOMES_MAXOUT)} para ver aqui em que minuto você cansou em cada treino. 🥵</p></div>`;
    const vids = [...new Set(mx.map((m) => m.v))];
    if (!vids.includes(evoMax)) evoMax = vids[0];
    const h = mx.filter((m) => m.v === evoMax).sort((a, b) => a.k.localeCompare(b.k));
    return `<div data-evo-bloco="max"><div class="chips evo-chips">${vids.map((v) => `<button class="chip${v === evoMax ? " primary" : ""}" data-evo-max="${v}">${esc(INSV[v].nome)}</button>`).join("")}</div>
      ${metricCard("max-" + evoMax.replace(/[^a-z0-9]/gi, ""), { titulo: "Max Out", pts: h.map((m) => ({ v: m.s, data: ddmm(m.k) })), per: [["Tudo", 0]], total: "melhor", fmt: (v) => mmss(Math.round(v)),
        meta: (INSV[evoMax].min || 0) * 60 || 0, totalRot: " melhor", rodape: "no último", compRot: "1º × último registro", vazio: "Registre o Max Out deste vídeo de novo para ver a curva." })}</div>`;
  }
  const EVO_BLOCOS = { treinos: cartaoTreinos, minutos: cartaoMinutos, ex: cartaoExercicio, max: cartaoMaxOut, cal: calendarioEvo };
  function resumoEvo() {
    const rows = linhasLocais(), mes = kpis(noPeriodo(rows, "mes")), sq = sequencias(rows);
    return `<div class="evo-kpis">${[["circle-check.svg", mes.treinos, "treinos no mês"], ["hourglass.svg", fmtMin(mes.minutos), "no mês"], ["flame.svg", sq.melhor, "melhor sequência"], ["circle-percent.svg", taxaConclusao() + "%", "dias com treino"]]
      .map(([ic, v, l]) => `<div class="evo-kpi"><span class="stat-ico">${icon(ic, 16)}</span><strong>${esc(String(v))}</strong><small>${esc(l)}</small></div>`).join("")}</div>`;
  }

  /* ---------- Minha evolução: KPIs e gráficos ---------- */
  let evoMax = null;
  function painelPessoal() {
    const rows = linhasLocais(), mes = kpis(noPeriodo(rows, "mes")), sq = sequencias(rows);
    const sem = porSemana(rows, 8), media = Math.round((soma(sem.map((x) => x.v)) / 8) * 10) / 10;
    return `<div class="stats-row">${stat("circle-check.svg", mes.treinos, "Treinos no mês")}${stat("hourglass.svg", fmtMin(mes.minutos), "Tempo no mês")}</div>
      <div class="stats-row">${stat("flame.svg", `${sq.melhor}`, "Melhor sequência")}${stat("calendar.svg", String(media).replace(".", ","), "Treinos/semana")}</div>
      <div class="sec-head" style="margin-top:8px"><h2>Treinos por semana</h2></div>
      ${barras(sem, { aria: "Treinos por semana nas últimas 8 semanas" })}
      <div class="sec-head" style="margin-top:8px"><h2>Minutos por semana</h2></div>
      ${barras(porSemana(rows, 8, "minutos"), { aria: "Minutos de treino por semana", fmt: (v) => v })}`;
  }
  function graficoMaxOut() {
    const mx = maxOuts(linhasLocais());
    if (!mx.length) return `<p class="note">Registre o Max Out nos vídeos do ${esc(NOMES_MAXOUT)} para ver aqui em que minuto você cansou em cada treino. 🥵</p>`;
    const vids = [...new Set(mx.map((m) => m.v))];
    if (!vids.includes(evoMax)) evoMax = vids[0];
    const h = mx.filter((m) => m.v === evoMax).sort((a, b) => a.k.localeCompare(b.k)).slice(-8);
    const best = Math.max(...h.map((m) => m.s)), dur = (INSV[evoMax].min || 0) * 60;
    const evo = h.length > 1 ? h[h.length - 1].s - h[0].s : 0;
    return `<div class="chips evo-chips">${vids.map((v) => `<button class="chip${v === evoMax ? " primary" : ""}" data-evo-max="${v}">${esc(INSV[v].nome)}</button>`).join("")}</div>
      ${barras(h.map((m) => ({ k: m.k, v: m.s })), { fmt: mmss, meta: dur, aria: `Max Out em ${INSV[evoMax].nome}` }).replace(/meta (\d+)/, () => `fim ${mmss(dur)}`)}
      <div class="stats-row">${stat("zap.svg", mmss(best), "Melhor Max Out")}${stat("arrow-up.svg", (evo >= 0 ? "+" : "−") + mmss(Math.abs(evo)), "Desde o 1º registro")}</div>`;
  }

  /* ---------- Router ---------- */
  function render() {
    CACHE_CHEFES = null;
    let [, rota = "", p1, p2] = location.hash.split("/");
    if (rota === "grupo" && p1 === "entrar" && /^[A-Za-z0-9]{4,12}$/.test(p2 || "") && !uid) { S.convite = p2.toUpperCase(); save(); }
    if (rota === "grupo" && p1 === "novo" && p2) { // desafio montado no Telegram: abre o formulário preenchido
      try {
        const j = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(p2.replace(/-/g, "+").replace(/_/g, "/")), (ch) => ch.charCodeAt(0))));
        desafioRascunho = { titulo: String(j.t || "").slice(0, 80), descricao: String(j.d || "").slice(0, 500), medida: MEDIDAS[j.m] ? j.m : "feito", link: /^https:\/\//.test(j.l || "") ? String(j.l).slice(0, 300) : "" };
        formDesafio = "link";
        const r0 = desafioRascunho;
        if (r0.link) tokenSB().then((tk) => tk && fetch("/api/desafio", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tk}` }, body: JSON.stringify({ link: r0.link, soCapa: true }) }))
          .then((r) => r?.json()).then((j) => { if (j?.capa && desafioRascunho === r0 && formDesafio === "link") { r0.capa = j.capa; if (location.hash.startsWith("#/grupo")) render(); } }).catch(() => {});
      } catch {}
      p1 = p2 = undefined;
    }
    if (!S.logado) rota = "login";
    else if (!S.onboarded && rota !== "login") rota = "onboarding";
    else if (!telas[rota] || rota === "login" || rota === "onboarding") rota = "home";
    if (ENXUTO && ENX_ESCONDIDAS[rota]) { rota = ENX_ESCONDIDAS[rota]; p1 = p2 = undefined; }
    if (ENXUTO && rota === "dojo" && !(p1 && DOJO_MOV[p1])) { rota = telas[principal()] || VP[principal()] || IA[principal()] ? principal() : "plano"; p1 = p2 = undefined; }
    if (S.logado && S.onboarded) aplicarTrava(); // principal travado (ex.: Monge antes da Mei) volta para a etapa atual
    if ((rota === "plano" || rota === "treino") && travado("plano")) { rota = IA.c21 ? "c21" : "home"; p1 = p2 = undefined; setTimeout(() => toast("🔒 O Caminho do Monge libera ao concluir o Desafio 21 dias da Mei."), 50); }
    if ((VP[rota] || IA[rota]) && !IA[rota]?.doCoach && travado(rota)) { rota = liberado(principal()) ? principal() : etapaAtual().prog; p1 = p2 = undefined; setTimeout(() => toast("🔒 Esse programa libera na formatura do MAX:30."), 50); }
    if (rota === "treino" && (p2 === undefined || !treino(p1 === "E" ? "E" : Number(p1), Number(p2)))) rota = "home";
    let alvo = `#/${rota}`;
    if (rota === "treino") alvo += `/${p1}/${p2}`;
    else if (VP[rota] && p1 !== undefined) alvo += `/${p1}` + (p2 !== undefined ? `/${p2}` : "");
    else if (rota === "grupo" && (p1 === "entrar" || p1 === "membro") && p2) alvo += `/${p1}/${p2}`;
    else if (rota === "grupo" && (p1 === "mural" || p1 === "missoes")) alvo += `/${p1}` + (p2 ? `/${p2}` : "");
    else if (rota === "cla" && p1 === "membro" && p2) alvo += `/${p1}/${p2}`;
    else if (rota === "plano" && p1 !== undefined) alvo += `/${p1}`;
    else if (IA[rota] && p1 !== undefined) alvo += `/${p1}` + (p2 !== undefined ? `/${p2}` : "");
    else if (rota === "cf" && p1 !== undefined) alvo += `/${p1}` + (p2 !== undefined ? `/${p2}` : "");
    else if (rota === "dojo" && p1 && DOJO_MOV[p1]) alvo += `/${p1}`;
    if (location.hash !== alvo) history.replaceState(null, "", alvo);
    closeChat(true);
    app.innerHTML = telas[rota](p1, p2);
    eqUmPorItem();
    if (rota === "onboarding") startQuiz("onboarding");
    if (rota === "ficha" && $("#quiz")) startQuiz("ficha");
    if (LIGAS_CHEFES && (rota === "home" || rota === "chefes")) setTimeout(chefesNovos, 700);
    htcInit();
    const tab = document.querySelector(".wtab.on");
    if (tab) tab.scrollIntoView({ inline: "center", block: "nearest" });
    const aba = document.querySelector(".seg.prog.rolar a.on");
    if (aba) aba.parentElement.scrollLeft = aba.offsetLeft - (aba.parentElement.clientWidth - aba.offsetWidth) / 2;
    if (!preCarregado) preCarregarAbas();
  }
  window.addEventListener("hashchange", render);
  // Depois da primeira tela, baixa em segundo plano as imagens das outras abas: a troca de aba fica instantânea
  let preCarregado = false;
  function preCarregarAbas() {
    if (preCarregado || !S.logado || !S.onboarded) return;
    preCarregado = true;
    const vai = () => {
      const n = meuNivel(), pk = principal(), x = progDe(pk);
      const lista = [A("banner-home-cena.jpg"), A("banner-plano.jpg"), meuSprite(), cartaClasse(n.slug), avatarClasse(n.slug), x?.banner ? A(x.banner) : null];
      for (const src of new Set(lista.filter(Boolean))) { const i = new Image(); i.decoding = "async"; i.src = src; }
    };
    (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(() => { try { vai(); } catch {} }, { timeout: 3000 });
  }

  /* ---------- Contas (Supabase Auth): e-mail e senha ou Google ---------- */
  const SB_URL = "https://thckpqzvvjujuseqeusz.supabase.co";
  const SB_KEY = "sb_publishable_t8SLyWZNLgSHj_4B158EyA_tpHm_DmV";
  const sb = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
  let uid = null; // id do usuário logado no Supabase (null = visitante)
  const tokenSB = async () => (sb ? (await sb.auth.getSession()).data.session?.access_token || null : null);
  /* ---------- Excluir a conta: servidor (Telegram e lembretes), fotos guardadas e, por fim, os dados no Supabase ---------- */
  function excluirConta() {
    if (!uid || !sb) return;
    let dl = document.getElementById("exc-dlg");
    if (!dl) { dl = document.createElement("dialog"); dl.id = "exc-dlg"; dl.className = "exc-dlg"; document.body.appendChild(dl); }
    dl.innerHTML = `<form class="exc-box" method="dialog">
      <h2>Excluir sua conta?</h2>
      <p class="note">Isso não tem volta. Vamos apagar:</p>
      <ul><li>treinos, recordes, XP, cartas e conquistas</li><li>peso, medidas e fotos de evolução</li><li>posts, comentários e reações nas guildas</li><li>a conexão com o bot do Telegram e os lembretes de água</li></ul>
      <p class="note small">Guilda que você criou passa para o membro mais antigo. Se você está sozinho nela, a guilda some. Quer guardar seus treinos antes? Use “Exportar backup”.</p>
      <label class="field"><span class="field-lbl">Para confirmar, digite EXCLUIR</span><input name="conf" autocomplete="off" autocapitalize="characters"></label>
      <div class="exc-acoes"><button type="button" class="btn btn-outline" data-exc-cancelar>Cancelar</button><button type="button" class="btn btn-perigo" data-exc-ok disabled>Excluir para sempre</button></div>
    </form>`;
    const ok = dl.querySelector("[data-exc-ok]");
    dl.querySelector("input").addEventListener("input", (e) => { ok.disabled = e.target.value.trim().toUpperCase() !== "EXCLUIR"; });
    dl.querySelector("[data-exc-cancelar]").addEventListener("click", () => dl.close());
    ok.addEventListener("click", async () => {
      ok.disabled = true; ok.textContent = "Excluindo…";
      try {
        const token = await tokenSB();
        await fetch("/api/conta", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ acao: "excluir" }) }).catch(() => {});
        // Fotos: perfil e evolução ficam na pasta da pessoa; as dos posts, em cada guilda
        const tirar = async (bucket, pasta) => { const { data } = await sb.storage.from(bucket).list(pasta, { limit: 1000 }); const nomes = (data || []).filter((f) => f.id).map((f) => `${pasta}/${f.name}`); if (nomes.length) await sb.storage.from(bucket).remove(nomes); };
        await tirar("fotos", uid).catch(() => {}); await tirar("evolucao", uid).catch(() => {});
        const { data: gs } = await sb.from("membros").select("grupo_id").eq("usuario_id", uid);
        for (const g of gs || []) await tirar("posts", `${g.grupo_id}/${uid}`).catch(() => {});
        const { error } = await sb.rpc("excluir_minha_conta");
        if (error) throw error;
        excluindo = true; clearTimeout(syncTimer);
        await sb.auth.signOut().catch(() => {});
        try { Object.keys(localStorage).filter((k) => k.startsWith("fitai")).forEach((k) => localStorage.removeItem(k)); } catch {}
        location.replace("/?conta=excluida");
      } catch (e) {
        console.error("excluir conta", e); ok.disabled = false; ok.textContent = "Excluir para sempre";
        toast("Não consegui excluir agora. Tente de novo em instantes.", 5000);
      }
    });
    dl.showModal();
  }
  /* ---------- Métricas de uso (tabela eventos): marcos para medir ativação e retenção, sem conteúdo pessoal ----------
     Fica numa fila neste aparelho (o quiz de entrada vem antes do login) e sobe quando houver conta. */
  const EV_KEY = "fitai-eventos";
  function evento(nome, dados = null) {
    try {
      const fila = JSON.parse(localStorage.getItem(EV_KEY) || "[]");
      if (["abriu", "quiz_inicio", "quiz_fim", "recruta_dia"].includes(nome) && fila.some((e) => e.nome === nome && e.dia === hojeKey)) return;
      if (nome === "abriu" && S.abriuEm === hojeKey) return;
      if (nome === "abriu") S.abriuEm = hojeKey;
      fila.push({ nome, dia: hojeKey, ...(dados ? { dados } : {}) });
      localStorage.setItem(EV_KEY, JSON.stringify(fila.slice(-200)));
    } catch {}
    if (uid) setTimeout(eventosEnviar, 2000);
  }
  let evEnviando = false;
  async function eventosEnviar() {
    if (!uid || !sb || evEnviando) return;
    evEnviando = true;
    try {
      const lim = keyOf(addDays(hoje, -30));
      let fila = []; try { fila = JSON.parse(localStorage.getItem(EV_KEY) || "[]"); } catch {}
      const resto = [];
      for (const e of fila) {
        if (e.dia < lim) continue; // velho demais para o banco: descarta
        const { error } = await sb.from("eventos").insert({ nome: e.nome, dia: e.dia, dados: e.dados || null });
        if (error && error.code !== "23505") resto.push(e); // 23505 = já anotado hoje
      }
      localStorage.setItem(EV_KEY, JSON.stringify(resto));
    } catch {} finally { evEnviando = false; }
  }

  let loginModo = null; // null | "entrar" | "cadastro"
  function telaLoginEmail() {
    const cad = loginModo === "cadastro";
    return `<section class="screen login">
      <div class="login-photo"><img src="${A("login-muralha-v2.svg")}" alt=""></div>
      <div class="login-topo">
        <img class="login-logo" src="assets/logo-nexus-quest.svg" width="88" height="88" alt="Nexus Quest">
      </div>
      <div class="login-panel form-mode">
        <div class="seg seg-login" role="tablist">
          <button type="button" role="tab" aria-selected="${!cad}" class="${cad ? "" : "on"}" data-modo="entrar">Entrar</button>
          <button type="button" role="tab" aria-selected="${cad}" class="${cad ? "on" : ""}" data-modo="cadastro">Criar conta</button>
        </div>
        <form id="form-login" class="form-login" novalidate>
          ${cad ? `<label>Nome<input name="nome" autocomplete="name" required maxlength="60" placeholder="Seu nome"></label>` : ""}
          <label>E-mail<input name="email" type="email" inputmode="email" autocomplete="email" required placeholder="voce@email.com"></label>
          <label>Senha<input name="senha" type="password" autocomplete="${cad ? "new-password" : "current-password"}" required minlength="${cad ? 8 : 1}" placeholder="${cad ? "Mínimo 8 caracteres" : "Sua senha"}"></label>
          <p class="form-erro" id="login-erro" role="alert"></p>
          <button class="btn btn-google" type="submit">${cad ? "Criar conta" : "Entrar"}</button>
        </form>
        ${cad ? "" : `<button class="visitante" id="esqueci">Esqueci a senha</button>`}
        <button class="visitante" id="voltar-login">Voltar</button>
      </div></section>`;
  }
  function erroLogin(e) {
    const m = String(e?.message || e || "").toLowerCase();
    if (m.includes("invalid login")) return "E-mail ou senha incorretos.";
    if (m.includes("already registered") || m.includes("already been registered")) return "Esse e-mail já tem conta. Toque em Entrar.";
    if (m.includes("email not confirmed")) return "Confirme seu e-mail pelo link que enviamos e tente de novo.";
    if (m.includes("password")) return "A senha precisa ter pelo menos 8 caracteres.";
    if (m.includes("rate") || m.includes("too many")) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
    if (m.includes("email")) return "Confira o e-mail.";
    return "Não foi possível entrar agora. Tente de novo.";
  }
  document.addEventListener("submit", async (ev) => {
    if (ev.target.id !== "form-login") return;
    ev.preventDefault();
    const f = ev.target, btn = f.querySelector("button[type=submit]"), erro = $("#login-erro");
    const d = Object.fromEntries(new FormData(f));
    if (!sb) { erro.textContent = "Sem conexão com o servidor de contas. Tente de novo."; return; }
    if (loginModo === "cadastro" && !String(d.nome || "").trim()) { erro.textContent = "Digite seu nome."; return; }
    erro.textContent = ""; btn.disabled = true; btn.style.opacity = ".7";
    try {
      if (loginModo === "cadastro") {
        const { data, error } = await sb.auth.signUp({ email: d.email.trim(), password: d.senha, options: { data: { nome: d.nome.trim().slice(0, 60) }, emailRedirectTo: location.origin + "/" } });
        if (error) throw error;
        if (!data.session) { loginModo = "entrar"; render(); toast("Conta criada! Confirme pelo link que mandamos no seu e-mail. 📩"); return; }
      } else {
        const { error } = await sb.auth.signInWithPassword({ email: d.email.trim(), password: d.senha });
        if (error) throw error;
      }
      loginModo = null; // onAuthStateChange cuida do resto
    } catch (e) {
      erro.textContent = erroLogin(e);
      btn.disabled = false; btn.style.opacity = "";
    }
  });
  async function loginGoogle(btn) {
    if (!sb) { toast("Sem conexão com o servidor de contas."); return; }
    btn.disabled = true; btn.style.opacity = ".7";
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/" } });
    if (error) { btn.disabled = false; btn.style.opacity = ""; toast("Não foi possível entrar com o Google."); }
  }
  async function esqueciSenha() {
    const email = prompt("Seu e-mail para receber o link de nova senha:");
    if (!email || !sb) return;
    const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + "/#/nova-senha" });
    toast(error ? erroLogin(error) : "Se o e-mail tiver conta, o link chega em instantes. 📩");
  }
  function entrar(user) {
    S.logado = true; S.user = user; save();
    location.hash = S.onboarded ? "#/home" : "#/onboarding";
  }
  // Visitante = usuário novo limpo a cada entrada (para testar a experiência sem login):
  // grava o estado atual na chave dele, encerra a sessão da conta e começa do zero na chave do visitante.
  // O estado real da conta fica intacto em KEY_CONTA e volta ao sair do modo visitante / entrar na conta.
  async function entrarVisitante() {
    save(); // estado atual (conta) preservado na própria chave
    if (sb) await sb.auth.signOut().catch(() => {});
    uid = null; souDono = false; xpAntes = null; G.grupos = null; chatLog = []; chatLogs.coach = chatLog; chatLogs.nutri = [];
    try { localStorage.removeItem(KEY_VISITANTE); } catch {}
    trocarModo(true);
    S = load(); // sem nada gravado: padrao (onboarded false, sem logs/XP/mestre)
    entrar(null); // vai para o quiz, como usuário novo
    render();
  }
  // Sai do visitante de volta ao estado da conta guardado neste aparelho (sem apagar nenhum dos dois).
  function voltarParaConta() {
    save(); // progresso do visitante fica na chave dele
    uid = null; souDono = false; xpAntes = null; G.grupos = null; chatLog = []; chatLogs.coach = chatLog; chatLogs.nutri = [];
    trocarModo(false);
    S = load();
    S.logado = false; S.user = null; S.sessao = null;
    save();
    location.hash = "#/login";
    render();
  }
  // Sessão do Supabase -> estado do app
  async function aoLogar(session) {
    if (modoVisitante) return; // visitante não herda a sessão/estado da conta neste aparelho
    const u = session.user, novo = uid !== u.id;
    // Outra conta neste aparelho: não mistura os treinos de uma pessoa com os da outra
    if (S.contaId && S.contaId !== u.id) { S.logs = {}; VKEYS.forEach((p) => (S[p] = vazioVP())); S.conquistas = {}; S.cartasGuilda = null; S.cgEntrou = null; S.onboarded = false; S.dono = false; S.graduadoMax30 = null; S.formaturas = {}; S.trilha = null; S.forca = null; S.desafiosN = 0; xpAntes = null; G.grupos = null; }
    const tinhaEstadoConta = !!(S.contaId || S.onboarded);
    S.contaId = u.id;
    uid = u.id;
    evento("abriu");
    carregarPlano();
    if (pushOk() && Notification.permission === "granted" && (!S.avisosPush || S.pushUid !== uid)) setTimeout(() => avisosLigar(false), 3500);
    setTimeout(() => carregarGrupos(), 2500); // traz os convites de dupla para o pop-up
    // Aparelho com notificação ligada: liga ao id da conta, para receber avisos da dupla
    if (S.aguaLembrete?.push && S.pushUid !== uid && pushOk()) setTimeout(async () => { try { const sub = await aguaAssinatura(false), tk = await tokenSB();
      if (sub && tk) { await fetch("/api/agua", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tk}` }, body: JSON.stringify({ acao: "conta", endpoint: sub.endpoint }) }); S.pushUid = uid; save(); } } catch {} }, 3000);
    let perfil = null, priv = null;
    try { perfil = (await sb.from("perfis").select("nome, foto_url, config").eq("id", uid).maybeSingle()).data; } catch {}
    try { priv = (await sb.from("perfil_privado").select("dados").eq("id", uid).maybeSingle()).data?.dados || null; } catch {}
    if (perfil?.config && priv) perfil.config = { ...perfil.config, ...Object.fromEntries(Object.entries(priv).filter(([, v]) => v)) };
    else if (priv) perfil = { ...(perfil || {}), config: priv };
    // Sem peso no aparelho e nem na conta: usa o último peso das fotos de evolução
    setTimeout(() => { if (!S.perfil.peso && uid) sb.from("evolucao").select("peso, data").eq("usuario_id", uid).order("data", { ascending: false }).limit(10).then(({ data }) => { const v = (data || []).find((x) => Number(x.peso) > 0)?.peso; if (v && !S.perfil.peso) { S.perfil.peso = String(Number(v)); save(); if (location.hash.startsWith("#/perfil")) render(); } }, () => {}); }, 2000);
    // Visitante que cria conta nova neste aparelho leva o progresso; conta que já existia
    // (config na nuvem ou estado local da conta) descarta o visitante e restaura o real.
    if (!perfil?.config && !tinhaEstadoConta) {
      try {
        const bruto = localStorage.getItem(KEY_VISITANTE);
        if (bruto && JSON.parse(bruto)?.onboarded) { KEY = KEY_VISITANTE; const vis = load(); KEY = KEY_CONTA; vis.contaId = u.id; S = vis; }
      } catch { KEY = KEY_CONTA; }
    }
    try { localStorage.removeItem(KEY_VISITANTE); } catch {}
    const meta = u.user_metadata || {};
    const nome = (perfil?.nome || meta.nome || meta.full_name || meta.name || u.email.split("@")[0]).trim();
    const user = { id: uid, nome, primeiro: nome.split(" ")[0], foto: perfil?.foto_url || meta.avatar_url || null, email: u.email };
    if (perfil?.config) mesclarConfigConta(perfil.config);
    if (!S.logado || !S.user || S.user.id !== uid) entrar(user);
    else { S.user = user; save(); }
    if (novo) { await puxarTreinos(); conferirXp(true); tgCarregar().then(() => tgSincronizar(true)); setTimeout(conferirAvisos, 1500); sincronizar(); verificarConquistas(true); if (S.convite) entrarComCodigo(S.convite); carregarVideos(); }
    render();
  }
  if (sb) {
    sb.auth.onAuthStateChange((evento, session) => {
      if (session && (evento === "SIGNED_IN" || evento === "INITIAL_SESSION")) setTimeout(() => aoLogar(session), 0);
      if (evento === "PASSWORD_RECOVERY") setTimeout(async () => {
        const nova = prompt("Digite a nova senha (mínimo 8 caracteres):");
        if (nova) { const { error } = await sb.auth.updateUser({ password: nova }); toast(error ? erroLogin(error) : "Senha trocada ✓"); }
      }, 300);
      if (evento === "SIGNED_OUT") uid = null;
    });
  }

  /* ---------- Bot do Telegram (@treinosfit_bot) ----------
     O app manda ao servidor a agenda dos próximos 8 dias do programa principal e os dias já feitos; o servidor manda o
     treino do dia, lembra à noite e recebe "✅ Feito". O Feito tocado no Telegram volta para cá e vira o treino registrado.
     Qualquer pessoa com conta pode conectar; o token do bot e o painel (/admin) são só do dono. */
  let tgInfo, tgUltimo = "", tgEspera = null, tgCoachEm = 0;
  async function tgApi(acao, extra = {}) {
    const token = await tokenSB();
    if (!token) return null;
    const r = await fetch("/api/telegram", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ acao, ...extra }) });
    const j = await r.json().catch(() => ({}));
    if (r.status === 403 || r.status === 401) { tgInfo = null; return null; }
    if (!r.ok) throw Object.assign(new Error(j.erro || r.status), { j });
    return j;
  }
  function tgDia(dt) {
    const k = keyOf(dt), d = (dt.getDay() + 6) % 7, pk = principal(), base = `${location.origin}/`;
    if (VP[pk]) {
      const w = insSemanaDe(pk, dt), t = w >= 0 && w < VP[pk].semanas.length ? insDia(pk, w, d) : null;
      if (!t) return null;
      if (!t.ids.length) return { data: k, prog: VP[pk].nome, titulo: "Descanso", descanso: true };
      return { data: k, prog: VP[pk].nome, titulo: t.titulo || INSV[t.ids[0]]?.nome || "", itens: t.ids.map((id) => `${INSV[id]?.nome || id}${INSV[id]?.min ? ` · ${INSV[id].min} min` : ""}`), link: `${base}#/${pk}/${w}/${d}`,
        ex: t.ids.map((id) => ({ id, nome: INSV[id]?.nome || id, un: "video", maxOut: !!VP[pk].maxOut })),
        videos: t.ids.filter((id) => INS_VID[id]).map((id) => ({ nome: INSV[id]?.nome || id, url: insLink(id) })) };
    }
    if (IA[pk]) {
      if (!S[pk].plano) return null;
      const w = S[pk].inicio ? Math.floor(diffDays(mondayOf(parseKey(S[pk].inicio)), dt) / 7) : 0;
      if (w < 0 || (IA[pk].semanas > 0 && w >= IA[pk].semanas)) return null;
      const t = iaSessao(pk, d, w);
      if (!t) return { data: k, prog: IA[pk].nome, titulo: "Descanso", descanso: true };
      return { data: k, prog: IA[pk].nome, titulo: t.titulo, itens: t.exercicios.map((e) => `${exDe(pk, e.id)?.nome || e.id}: ${e.series} × ${e.reps}`), link: `${base}${iaLink(pk, d, w)}`,
        ex: t.exercicios.map((e) => ({ id: e.id, nome: exDe(pk, e.id)?.nome || e.id, un: unDe(pk, e), carga: !!IA[pk].carga })) };
    }
    if (pk === "cf") return { data: k, prog: "CrossFit", titulo: "WOD do box", itens: ["Tire uma foto do quadro e o app lança o WOD."], link: `${base}#/cf` };
    if (semanasDesde(dt) < 0) return null;
    const w = semanaDe(dt), t = treino(w, d);
    if (!t) return null;
    return { data: k, prog: NOME_PROG, titulo: t.titulo, descanso: t.foco === "Opcional" && /descanso/i.test(t.titulo),
      itens: (t.ex || []).map((e) => `${e.nome}: ${e.s} × ${e.r}${UN[e.un]}${e.lado ? " cada lado" : ""}`), link: `${base}#/treino/${w}/${d}`, obs: t.obs || "",
      ex: (t.ex || []).map((e) => ({ id: e.id, nome: e.nome, un: e.un === "tiro" ? "s" : e.un })) };
  }
  // O "Feito" do Telegram vira o treino do programa principal naquele dia
  function tgMarcar(k) {
    if (feito(k)) return true;
    const dt = parseKey(k), d = (dt.getDay() + 6) % 7, pk = principal();
    if (VP[pk]) {
      const l = insLogDe(pk, k), t = insDia(pk, l.w, l.d);
      if (!t || !t.ids.length) { delete S[pk].logs[k]; return false; }
      t.ids.forEach((id) => marcarVideo(pk, l, id));
    } else if (IA[pk]) {
      if (!S[pk].plano) return false;
      const w = S[pk].inicio ? Math.max(0, Math.floor(diffDays(mondayOf(parseKey(S[pk].inicio)), dt) / 7)) : 0;
      S[pk].logs[k] = { d, w, sets: {}, ...(S[pk].logs[k] || {}), done: true };
    } else if (pk === "cf") S.cf.logs[k] = { res: {}, ...(S.cf.logs[k] || {}), done: true };
    else S.logs[k] = { w: Math.max(0, semanaDe(dt)), d, sets: {}, dur: 0, ...(S.logs[k] || {}), done: true };
    return true;
  }
  function tgRegistrar(x) {
    const k = x.data, dt = parseKey(k), d = (dt.getDay() + 6) % 7, pk = principal();
    const nums = (Array.isArray(x.valores) ? x.valores : []).map(Number).filter((n) => Number.isFinite(n) && n > 0 && n < 10000).slice(0, 20);
    if (x.tipo === "max" && VP[pk]) {
      const seg = Math.round(Number(x.seg));
      if (!(seg > 0 && seg <= 3600) || !INSV[x.ex]) return false;
      const l = insLogDe(pk, k);
      l.max = l.max || {}; l.max[x.ex] = seg;
      marcarVideo(pk, l, x.ex);
      return true;
    }
    if (x.tipo !== "series" || !nums.length) return false;
    if (IA[pk]) {
      if (!S[pk].plano || !exDe(pk, x.ex)) return false;
      const w = S[pk].inicio ? Math.max(0, Math.floor(diffDays(mondayOf(parseKey(S[pk].inicio)), dt) / 7)) : 0;
      const l = (S[pk].logs[k] = S[pk].logs[k] || { d, w, sets: {}, done: false });
      const kg = Array.isArray(x.kg) ? x.kg.map(Number) : [];
      (l.sets[x.ex] = l.sets[x.ex] || []).push(...nums.map((r, i) => (kg[i] > 0 && kg[i] < 1000 ? { kg: kg[i], r } : { r })));
      return true;
    }
    if (VP[pk] || pk === "cf" || !EXI[x.ex]) return false;
    const l = (S.logs[k] = S.logs[k] || { w: Math.max(0, semanaDe(dt)), d, sets: {}, dur: 0, done: false });
    (l.sets[x.ex] = l.sets[x.ex] || []).push(...nums);
    return true;
  }
  async function tgSincronizar(forcar = false) {
    if (!uid || !S.tg?.ligado) return;
    const agenda = [...Array(8)].map((_, i) => tgDia(addDays(new Date(), i))).filter(Boolean);
    const feitos = [...Array(14)].map((_, i) => keyOf(addDays(new Date(), -i))).filter(feito);
    const kHoje = keyOf(new Date());
    const corpo = { agenda, feitos, tz: -new Date().getTimezoneOffset(), nome: S.user?.primeiro || "", aguaHoje: soma((S.agua?.[kHoje] || []).map((x) => x.ml || 0)), aguaMeta: nutriMetas().agua, comoMembro: !!S.verComoMembro, gami: (() => { const n = meuNivel(), at = etapaAtual(), g = at.p ? at.p() : null; return { xp: n.xp, nivel: n.nivel, classe: n.classe, ini: n.ini, fim: n.fim, trilha: TRILHAS[trilha()].nome, etapa: at.nome, etapaN: `${at.i + 1}/${at.n}`, grad: !g, feitas: g?.feitas || 0, precisa: g?.precisa || 0, final: !!g?.final, teste: g?.teste || "" }; })() };
    const assinatura = JSON.stringify(corpo);
    const coachVelho = Date.now() - tgCoachEm > 10 * 60000;
    if (!forcar && assinatura === tgUltimo && !coachVelho) return;
    // Material do Coach AI no Telegram (programa e histórico), no máximo a cada 10 min
    if (forcar || coachVelho) {
      try { Object.assign(corpo, { coachProg: programaTexto(), coachCtx: contextoTexto(true), nutriProg: nutriBase(), nutriCtx: nutriContexto() }); } catch {}
    }
    try {
      const r = await tgApi("agenda", corpo);
      if (corpo.coachProg) tgCoachEm = Date.now();
      if (!r) return;
      tgUltimo = assinatura;
      if (r.ligado === false) { S.tg.ligado = false; save(); return; }
      tgInfo = { ...tgInfo, ...r };
      if (r.agua && !r.agua.on && S.aguaLembrete?.on && S.aguaLembrete.canal === "telegram") { S.aguaLembrete = { ...S.aguaLembrete, on: false }; save(); }
      // Água anotada pelo botão "Bebi" do Telegram
      const pend = (r.aguaPend || []).filter((x) => x && /^\d{4}-\d{2}-\d{2}$/.test(x.data) && x.ml > 0 && x.ml <= 1000);
      if (pend.length) {
        S.agua = S.agua || {};
        for (const x of pend) {
          (S.agua[x.data] = S.agua[x.data] || []).push({ t: /^\d{2}:\d{2}$/.test(x.t) ? x.t : "--:--", ml: x.ml });
          S.agua[x.data].sort((a, b) => String(a.t).localeCompare(String(b.t)));
          S.aguaMeta = { ...(S.aguaMeta || {}), [x.data]: S.aguaMeta?.[x.data] || nutriMetas().agua };
        }
        save();
        await tgApi("aguaok", { ids: pend.map((x) => x.id) });
        const tot = pend.reduce((a, x) => a + x.ml, 0);
        toast(`+${tot} ml de água anotados pelo Telegram 💧`);
        if (location.hash.startsWith("#/nutricao") || location.hash.startsWith("#/home") || !location.hash) render();
      }
      // Séries e Max Out anotados pelo Coach no Telegram
      const regs = (r.regPend || []).filter((x) => x && /^\d{4}-\d{2}-\d{2}$/.test(x.data) && x.data <= keyOf(new Date()));
      if (regs.length) {
        const feitosReg = regs.filter(tgRegistrar);
        save();
        await tgApi("regok", { ids: regs.map((x) => x.id) });
        if (feitosReg.length) { toast(`${feitosReg.length} ${feitosReg.length === 1 ? "registro anotado" : "registros anotados"} pelo Telegram ✓`); render(); }
      }
      const marcar = (r.marcar || []).filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k) && k <= keyOf(new Date()));
      if (marcar.length) {
        const ok = marcar.filter(tgMarcar);
        save();
        await tgApi("ok", { datas: marcar });
        if (ok.length) { toast(ok.length === 1 ? `Treino de ${ddmm(ok[0])} marcado pelo Telegram ✓` : `${ok.length} treinos marcados pelo Telegram ✓`); G.carregadoEm = 0; render(); }
      }
    } catch {}
  }
  async function tgCarregar() {
    if (!uid || tgInfo !== undefined) return;
    tgInfo = false; // carregando
    try { const r = await tgApi("estado"); tgInfo = r; if (r) { S.tg = { ...(S.tg || {}), ligado: !!r.ligado }; save(); } } catch { tgInfo = null; }
    if (location.hash.startsWith("#/perfil")) render();
  }
  function tgCard() {
    if (!uid) return "";
    if (tgInfo === undefined) { setTimeout(tgCarregar, 0); return ""; }
    if (!tgInfo) return "";
    const topo = `<span class="field-lbl">Treinos e Coach AI no Telegram</span>`;
    if (!tgInfo.token && !tgInfo.dono) return "";
    if (!tgInfo.token) return `<div class="field tg-card">${topo}<p class="tg-txt">Cole o token que o @BotFather mandou. Ele fica só no servidor.</p>
      <form id="tg-token" class="tg-linha"><input name="token" type="password" autocomplete="off" placeholder="123456:ABC…" required><button class="btn btn-blue">Salvar</button></form></div>`;
    if (!tgInfo.ligado) return `<div class="field tg-card">${topo}<p class="tg-txt">Receba o treino do dia, lembretes de água e converse com o Coach AI pelo Telegram.</p>
      <button class="btn btn-blue" id="tg-ligar">${tgEspera ? "Esperando você tocar em Iniciar no Telegram…" : "Conectar Telegram"}</button></div>`;
    return `<div class="field tg-card">${topo}<p class="tg-txt">Conectado ao <b>@${esc(tgInfo.bot || "treinosfit_bot")}</b> ✓</p>
      <div class="tg-horas"><label>Treino do dia<input type="time" id="tg-hora" value="${esc(tgInfo.hora || "07:00")}"></label>
      <label>Lembrete da noite<input type="time" id="tg-noite" value="${esc(tgInfo.noite || "")}"></label></div>
      <p class="tg-txt">O lembrete da noite só vai se o treino ainda não estiver feito. Apague o horário para desligar.</p>
      <p class="tg-txt">💧 Água: ${S.aguaLembrete?.on && S.aguaLembrete.canal === "telegram" ? `<b>${S.aguaLembrete.ml} ml a cada ${S.aguaLembrete.intervalo} min</b> no Telegram` : "escolha <b>Telegram</b> no lembrete de água, na aba Nutrição"}.</p>
      <div class="row2"><button class="btn btn-outline" id="tg-testar">Enviar teste</button><button class="btn btn-outline" id="tg-desligar">Desconectar</button></div></div>`;
  }
  async function tgLigar() {
    let janela = null;
    try {
      janela = window.open("", "_blank");
      const r = await tgApi("vincular");
      if (!r?.link) { janela?.close(); toast("Não consegui gerar o link agora."); return; }
      if (janela) janela.location.href = r.link; else location.href = r.link;
    } catch { janela?.close(); toast("Não consegui gerar o link agora."); return; }
    clearInterval(tgEspera);
    const ate = Date.now() + 3 * 60000;
    tgEspera = setInterval(async () => {
      const r = await tgApi("estado").catch(() => null);
      if (r?.ligado || Date.now() > ate) {
        clearInterval(tgEspera); tgEspera = null;
        if (r?.ligado) { tgInfo = r; S.tg = { ...(S.tg || {}), ligado: true }; save(); tgSincronizar(true); toast("Telegram conectado ✓"); }
        if (location.hash.startsWith("#/perfil")) render();
      }
    }, 3000);
    render();
  }
  document.addEventListener("submit", async (e) => {
    if (e.target.id !== "tg-token") return;
    e.preventDefault();
    const b = e.target.querySelector("button"); b.disabled = true;
    try { await tgApi("token", { token: e.target.elements.token.value.trim() }); tgInfo = undefined; toast("Bot configurado ✓"); render(); }
    catch (x) { b.disabled = false; toast(x.j?.erro === "token_recusado" ? "O Telegram recusou esse token." : x.j?.erro === "ja_configurado" ? "O bot já está configurado." : "Token inválido."); }
  });
  document.addEventListener("change", async (e) => {
    if (e.target.id !== "tg-hora" && e.target.id !== "tg-noite") return;
    try {
      const r = await tgApi("config", e.target.id === "tg-hora" ? { hora: e.target.value || "07:00" } : { noite: e.target.value || null });
      if (r) { tgInfo = { ...tgInfo, ...r }; toast(e.target.id === "tg-noite" && !e.target.value ? "Lembrete da noite desligado." : "Horário salvo ✓"); }
    } catch { toast("Não consegui salvar o horário."); }
  });
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("#tg-ligar, #tg-testar, #tg-desligar");
    if (!t) return;
    if (t.id === "tg-ligar") tgLigar();
    else if (t.id === "tg-testar") { await tgSincronizar(true); tgApi("testar").then(() => toast("Mensagem enviada no Telegram ✓")).catch(() => toast("Não consegui enviar.")); }
    else if (t.id === "tg-desligar") {
      if (!confirm("Parar de receber os treinos no Telegram?")) return;
      try { await tgApi("desligar"); tgInfo = { ...tgInfo, ligado: false }; S.tg = { ...(S.tg || {}), ligado: false };
        if (S.aguaLembrete?.canal === "telegram") S.aguaLembrete = { ...S.aguaLembrete, on: false, canal: "push" }; save(); render(); } catch { toast("Não consegui desconectar."); }
    }
  });

  /* ---------- Avisos do dono (tabela "avisos"): aparecem uma vez, ao abrir o app ---------- */
  let avisoBuscadoEm = 0;
  async function conferirAvisos() {
    if (!uid || !sb || Date.now() - avisoBuscadoEm < 5 * 60000) return;
    avisoBuscadoEm = Date.now();
    let data, error;
    try { ({ data, error } = await sb.from("avisos").select("id, titulo, texto, criado_em").gte("criado_em", new Date(Date.now() - 14 * 864e5).toISOString()).order("id", { ascending: true }).limit(10)); } catch { return; }
    if (error || !data) return;
    if (S.avisoVisto == null) { S.avisoVisto = data.length ? data[data.length - 1].id - 1 : 0; save(); } // conta nova: só o último
    const novos = data.filter((a) => a.id > S.avisoVisto);
    if (!novos.length || document.querySelector("dialog[open]")) return;
    let dlg = $("#aviso-dlg");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "aviso-dlg"; dlg.className = "post-dlg aviso-dlg"; ($(".device") || document.body).appendChild(dlg); }
    dlg.innerHTML = `<div class="post-form">${novos.map((a) => `<div class="aviso-item"><strong>📣 ${esc(a.titulo)}</strong><p>${esc(a.texto).replace(/\n/g, "<br>")}</p><span class="aviso-data">${ddmm(keyOf(new Date(a.criado_em)))}</span></div>`).join("")}
      <button type="button" class="btn btn-blue" data-aviso-ok>Entendi</button></div>`;
    dlg._ultimo = novos[novos.length - 1].id;
    dlg.showModal();
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-aviso-ok]")) return;
    const dlg = $("#aviso-dlg");
    S.avisoVisto = Math.max(S.avisoVisto || 0, dlg?._ultimo || 0); save();
    dlg?.close();
  });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") conferirAvisos(); });

  /* ---------- Cliques ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a, [data-membro]");
    if (!t) return;
    if (t.id === "google") loginGoogle(t);
    else if (t.id === "visitante") entrarVisitante();
    else if (t.id === "email-login") { loginModo = "entrar"; render(); }
    else if (t.id === "voltar-login") { loginModo = null; render(); }
    else if (t.dataset.modo) { loginModo = t.dataset.modo; render(); }
    else if (t.id === "esqueci") esqueciSenha();
    else if (t.id === "ir-login") { if (modoVisitante) voltarParaConta(); else { S.logado = false; save(); location.hash = "#/login"; } }
    else if (t.id === "trocar-foto") $("#foto-arquivo").click();
    else if (t.id === "trocar-nome") trocarNome();
    else if (t.id === "g-criar") criarGrupo();
    else if (t.id === "desafio-novo") { formDesafio = 0; render(); }
    else if (t.dataset.modelo !== undefined) { formDesafio = t.dataset.modelo === "" ? "" : Number(t.dataset.modelo); render(); }
    else if (t.id === "desafio-cancelar") { formDesafio = null; desafioRascunho = null; desafioEditando = null; render(); }
    else if (t.id === "desafio-editar") { desafioEditando = G.desafios.find((x) => x.id === t.dataset.id) || null; if (desafioEditando) { formDesafio = "editar"; render(); document.getElementById("form-desafio")?.scrollIntoView({ block: "start" }); } }
    else if (t.id === "desafio-link") {
      const f = t.closest("form"), link = linkCompleto(f.elements.link.value.trim()), nota = f.elements.nota.value.trim();
      if (!LINK_VIDEO.test(link)) { toast("Cole o link de um reel do Instagram, TikTok ou YouTube."); return; }
      t.disabled = true; t.textContent = "Assistindo ao vídeo…";
      desafioDoLink(link, nota).then((j) => { desafioRascunho = { ...j.desafio, link, nota, duvida: j.duvida, capa: j.capa || "" }; formDesafio = "link"; render(); toast(j.entendeu ? "Desafio montado. Confira e lance! ⚔️" : "Montei com o que deu para entender. Confira a regra.", 3500); })
        .catch((e) => { t.disabled = false; t.textContent = "✨ Montar pelo link"; toast(e.message, 5000); });
    }
    else if (t.id === "desafio-cumpri") cumprirDesafio(t.dataset.id);
    else if (t.id === "desafio-desfazer") {
      if (!confirm("Desfazer seu cumprimento do desafio?")) return;
      sb.from("desafio_feitos").delete().eq("desafio_id", t.dataset.id).eq("usuario_id", uid).then(({ error }) => { if (error) toast("Não consegui desfazer."); else { G.meusDesafios = Math.max(0, (G.meusDesafios || 1) - 1); carregarGrupos(true); } });
    } else if (t.id === "desafio-apagar") {
      if (!confirm("Apagar o desafio desta semana? Os cumprimentos dele também somem.")) return;
      const capaDel = G.desafios.find((x) => x.id === t.dataset.id)?.capa;
      sb.from("desafios").delete().eq("id", t.dataset.id).then(({ error }) => { if (error) toast("Não consegui apagar."); else { if (capaDel) sb.storage.from("posts").remove([capaDel]); carregarGrupos(true); } });
    }
    else if (t.id === "g-codigo") entrarComCodigo(prompt("Código da guilda:") || "");
    else if (t.dataset.gSel) { G.sel = t.dataset.gSel; G.carregadoEm = 0; carregarGrupos(true); }
    else if (t.id === "g-convidar") convidar(grupoSel());
    else if (t.dataset.gPeriodo) { G.periodo = t.dataset.gPeriodo; render(); }
    else if (t.dataset.gRank) { G.rank = t.dataset.gRank; render(); }
    else if (t.dataset.membro) location.hash = `#/grupo/membro/${t.dataset.membro}`;
    else if (t.dataset.trilha) {
      const k = t.dataset.trilha, T = TRILHAS[k];
      if (!T || k === trilha()) return;
      if (!confirm(`Trocar para a trilha ${T.nome}? Seu XP, nível e formaturas continuam.`)) return;
      S.trilha = k; escolherPrograma(etapaAtual().prog); save(); render();
      toast(`${T.ic} Trilha ${T.nome}: ${etapaAtual().nome} é o seu programa agora.`, 4000);
    }
    else if (t.dataset.forca) { S.forca = t.dataset.forca; save(); render(); }
    else if (t.id === "ver-membro") {
      S.verComoMembro = !S.verComoMembro;
      if (S.verComoMembro) { S.principalDono = principal(); aplicarTrava(); }
      else if (S.principalDono) { escolherPrograma(S.principalDono); S.principalDono = null; }
      save(); render();
      toast(S.verComoMembro ? "Visão de usuário comum: sem os extras do dono. 👁️" : "De volta à visão de dono: tudo liberado.", 3500);
    }
    else if (t.dataset.principal) {
      const x = progDe(t.dataset.principal);
      if (x && travado(x.k)) { toast(`🔒 ${x.nome}: ${motivoTrava(x.k)}.`, 4500); return; }
      if (!x || x.k === principal()) return;
      escolherPrograma(x.k);
      toast(VP[x.k] && insSemanaDe(x.k, hoje) < 0 ? `${x.nome} é seu programa principal. Começa na segunda, ${ddmm(S[x.k].inicio)}. 💪` : `${x.nome} é seu programa principal agora. 💪`, 4000);
      render();
    }
    else if (t.id === "g-atualizar") { carregarGrupos(true); toast("Atualizando…"); }
    else if (t.id === "g-meta") {
      const g = grupoSel(), n = parseInt(prompt("Meta de treinos da guilda por semana:", g.meta_semanal), 10);
      if (n > 0 && n <= 500) sb.from("grupos").update({ meta_semanal: n }).eq("id", g.id).then(({ error }) => { if (error) toast("Não consegui mudar a meta."); else { g.meta_semanal = n; render(); } });
    } else if (t.id === "g-sair") {
      const g = grupoSel();
      if (!confirm(`Sair da guilda ${g.nome}?${g.dono === uid ? " Você criou esta guilda; ela continua para os outros." : ""}`)) return;
      sb.from("membros").delete().eq("grupo_id", g.id).eq("usuario_id", uid).then(({ error }) => { if (error) toast("Não consegui sair da guilda."); else { G.sel = null; carregarGrupos(true); toast("Você saiu da guilda."); } });
    } else if (t.dataset.evoMax) { evoMax = t.dataset.evoMax; $("#max-box").innerHTML = cartaoMaxOut(); }
    else if (t.id === "excluir-conta") excluirConta();
    else if (t.id === "sincronizar-agora") { t.disabled = true; t.textContent = "Sincronizando…"; puxadoEm = 0; atualizarDaConta().then((r) => { render(); toast(r?.ok ? "Sincronizado com a conta ✓" : r?.motivo === "sem-login" ? "Não sincronizou: sem login neste navegador. Entre na conta e tente de novo." : `Não sincronizou${r?.pendentes ? ` (${r.pendentes} treino(s) na fila)` : ""}: ${String(r?.erro?.message || r?.motivo || "erro desconhecido").slice(0, 140)}`, r?.ok ? 2500 : 7000); }).catch(() => { render(); toast("Não sincronizou: erro inesperado.", 7000); }); }
    else if (t.id === "sair") { if (modoVisitante) voltarParaConta(); else { if (sb && uid) sb.auth.signOut(); uid = null; souDono = false; S.logado = false; S.user = null; S.sessao = null; save(); chatLog = []; location.hash = "#/login"; } }
    else if (t.id === "iniciar") t.textContent = toggleTimer();
    else if (t.hasAttribute("data-ins-carregar")) { t.disabled = true; carregarVideos(true, t.closest(".ex.ins")?.dataset.ins).then((ok) => { if (ok) toast("Vídeos carregados ✓ Toque em Assistir."); else t.disabled = false; }); }
    else if (t.hasAttribute("data-ins-play")) abrirVideo(t.dataset.insPlay);
    else if (t.hasAttribute("data-nj-play")) njAbrir(t.dataset.p, t.dataset.njPlay, t.dataset.k, t.dataset.rep || "");
    else if (t.hasAttribute("data-vt-toggle")) vtAlternar(t.closest(".vtimer"));
    else if (t.hasAttribute("data-vt-edit")) vtAjustar(t.closest(".vtimer"));
    else if (t.dataset.insNoDia) {
      const key = `${t.dataset.p}|${t.dataset.insNoDia}`;
      t.dataset.volta ? insNoDia.delete(key) : insNoDia.add(key);
      render();
    } else if (t.dataset.insFeito) {
      const p = t.dataset.p, id = t.dataset.insFeito, k = t.dataset.k, l = insLogDe(p, k), era = insFeito(p, k);
      if (l.max?.[id] && (l.feitos.includes(id) || (l.avulso || []).includes(id))) { toast("Esse vídeo já tem Max Out registrado. 🔒"); return; }
      const arr = t.dataset.av === "1" ? (l.avulso = l.avulso || []) : l.feitos, i = arr.indexOf(id);
      i >= 0 ? arr.splice(i, 1) : arr.push(id);
      if (i < 0) insMarcarRep(l, t.dataset.rep);
      save();
      if (insFeito(p, k) !== era) { render(); if (insFeito(p, k)) { toast(`Treino concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`); convidarPost(); }; }
      else insRefazer(p, id);
    } else if (t.dataset.insSemana !== undefined) {
      const p = t.dataset.p, n = Number(t.dataset.insSemana);
      S[p].inicio = keyOf(addDays(mondayOf(hoje), -n * 7));
      insSemana[p] = null; save(); render();
      toast(`${VP[p].nome}: você está na Semana ${n + 1}.`);
    } else if (t.id === "ins-parar") {
      const p = t.dataset.p;
      if (!confirm(`Pausar o ${VP[p].nome}? Seus registros continuam salvos.`)) return;
      S[p].inicio = null; insSemana[p] = null; save(); render();
    } else if (t.dataset.askIns) {
      const P = VP[t.dataset.p];
      openChat(`Como fazer o treino ${INSV[t.dataset.askIns].nome} do ${P.nome}? ${P.maxOut ? "Dicas para aguentar mais tempo antes do Max Out?" : "Dicas para dar o máximo e evoluir no Fit Test?"}`);
    }
    else if (t.id === "trocar") {
      const l = logHoje();
      if (l && parcial(hojeKey) && !confirm("Você já registrou séries hoje em outro treino. Trocar para este? (as séries de hoje serão apagadas)")) return;
      S.logs[hojeKey] = { w: t.dataset.w === "E" ? "E" : Number(t.dataset.w), d: Number(t.dataset.d), sets: {}, dur: 0, done: false };
      save(); render(); toast("Treino de hoje trocado.");
    } else if (t.id === "concluir") {
      const l = garantirLog();
      if (l.done) { l.done = false; save(); render(); }
      else perguntarQuandoTreino((k) => {
        if (timer.seg) { l.dur = timer.seg; clearInterval(timer.id); Object.assign(timer, { ativo: false, seg: 0 }); }
        if (k === hojeKey) { l.done = true; save(); render(); toast(`Treino concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`); convidarPost(); }
        else if (moverLogParaOntem(S.logs)) { save(); conferirXp(false, `${NOME_PROG} · ontem`); render(); toast(`Treino lançado ontem (${ddmm(ontemKey)}) ✓ séries na data certa`); }
        else toast(`Esse treino já estava lançado ontem (${ddmm(ontemKey)}); não dupliquei.`);
      });
    } else if (t.id === "puxar-tiros") {
      const l = garantirLog();
      const atuais = l.sets["tiro-200"] || [];
      if (atuais.length && !confirm(`Substituir os ${atuais.length} tiros já anotados pelos tempos do Strava?`)) return;
      l.sets["tiro-200"] = t.dataset.tiros.split(",").map(Number).filter((n) => n > 0);
      save(); render(); toast("Tiros importados do Strava ✓");
    } else if (t.id === "resumo") {
      const txt = resumoTreino(hojeKey);
      const ok = () => toast("Resumo copiado. Cole na descrição da atividade ou peça ao Claude para postar.");
      if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title: "Treino Nexus Quest", text: txt }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, () => prompt("Copie o resumo:", txt));
      else prompt("Copie o resumo:", txt);
    } else if (t.dataset.del !== undefined) {
      const id = t.closest(".ex").dataset.ex;
      const l = garantirLog();
      l.sets[id].splice(Number(t.dataset.del), 1);
      save(); refazerCard(id);
    } else if (t.dataset.evo) {
      evoEx = t.dataset.evo;
      const sec = t.closest(".section");
      sec.innerHTML = `<div class="sec-head"><h2>Progresso por exercício</h2></div>${progresso()}`;
    } else if (t.dataset.edit) {
      const campo = t.dataset.edit;
      const lbl = { peso: "Seu peso (kg)", altura: "Sua altura (cm)", idade: "Sua idade" }[campo];
      const v = prompt(lbl, S.perfil[campo] || "");
      if (v !== null) {
        S.perfil[campo] = v.trim().replace(",", ".").slice(0, 6);
        const pz = numBr(v);
        if (campo === "peso" && pz) { const ant = (S.medidas || []).find((m) => m.d === hojeKey) || {}; S.medidas = [...(S.medidas || []).filter((m) => m.d !== hojeKey), { ...ant, d: hojeKey, peso: pz }].sort((a, b) => a.d.localeCompare(b.d)); }
        save(); render();
      }
    } else if (t.dataset.semana !== undefined) {
      S.inicio = keyOf(addDays(mondayOf(hoje), -Number(t.dataset.semana) * 7));
      planoSemana = null; save(); render();
      toast(`Você está na Semana ${Number(t.dataset.semana) + 1}.`);
    } else if (t.id === "exportar") {
      const blob = new Blob([JSON.stringify({ app: "fitai", versao: 1, inicio: S.inicio, perfil: S.perfil, logs: S.logs, ...Object.fromEntries(VKEYS.map((p) => [p, S[p]])), ...Object.fromEntries(IAK.map((k) => [k, S[k]])), conquistas: S.conquistas || {} }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `nexus-quest-backup-${hojeKey}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else if (t.id === "importar") {
      $("#arquivo").click();
    } else if (t.dataset.ask) {
      const ex = TODOS_EX.find((x) => x.id === t.dataset.ask);
      openChat(`Como executar corretamente o exercício ${ex.nome}? Quais são os erros comuns?`);
    } else if (t.hasAttribute("data-open-chat")) openChat();
    else if (t.hasAttribute("data-evo-foto")) openChat("Evolução por foto");
    else if (t.hasAttribute("data-close-chat")) closeChat();
  });
  document.addEventListener("change", async (e) => {
    if (e.target.id === "foto-arquivo" && e.target.files[0]) { trocarFoto(e.target.files[0]); e.target.value = ""; return; }
    if (e.target.id !== "arquivo" || !e.target.files[0]) return;
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (d.app !== "fitai" || typeof d.logs !== "object") throw 0;
      S.logs = { ...S.logs, ...d.logs }; if (d.inicio) S.inicio = d.inicio; if (d.perfil) S.perfil = { ...S.perfil, ...d.perfil };
      for (const p of VKEYS) if (d[p] && typeof d[p].logs === "object") S[p] = { inicio: d[p].inicio ?? S[p].inicio, logs: { ...S[p].logs, ...d[p].logs } };
      for (const k of IAK) if (d[k] && typeof d[k].logs === "object") S[k] = { ...S[k], ...(S[k].plano ? {} : d[k]), logs: { ...S[k].logs, ...d[k].logs } };
      save(); render(); toast("Backup importado ✓");
    } catch { toast("Arquivo de backup inválido."); }
  });
  $(".chat-backdrop").addEventListener("click", () => closeChat());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeChat();
    if ((e.key === "Enter" || e.key === " ") && e.target.dataset?.membro) { e.preventDefault(); location.hash = `#/grupo/membro/${e.target.dataset.membro}`; }
  });

  /* ---------- Chat (Coach AI) ---------- */
  const layer = $("#chat-layer"), msgsEl = $("#chat-msgs"), chipsEl = $("#chat-chips");
  const CHIPS_PADRAO = ["Treino livre", "Anotar meu treino", "Treino de hoje", "Minha evolução", "Evolução por foto", "Como funciona o programa?"];
  const CHIPS_HOJE = ["Insanity", ...(window.FITAI_MESTRE ? ["Treino do Mestre Ronin"] : []), "Calistenia", "Hipertrofia", ...(window.FITAI_CORRIDA ? ["Corrida"] : []), "CrossFit", "Minha evolução", "Evolução por foto"];
  const CHIPS_NUTRI = ["O que comer antes do treino?", "O que comer depois do treino?", "Monte um cardápio para hoje", "Quanto de proteína eu preciso?"];
  let chatLog = [], chatPapel = "coach"; // "coach" ou "nutri" (Nutri AI): cada papel tem a sua conversa
  const chatLogs = { coach: chatLog, nutri: [] };
  function trocarPapel(papel) {
    chatLogs[chatPapel] = chatLog; chatPapel = papel; chatLog = chatLogs[papel];
    const nutri = papel === "nutri";
    senseiCabecalho();
    chipsEl.innerHTML = "";
    if (!nutri && iaChat) setTimeout(() => iaPergunta(iaChat, 0), 0); // volta para a entrevista que estava aberta
  }
  let busy = false;
  // Cabeçalho do chat: a Nutri AI ou o Sensei do estilo (nome e carta do mestre)
  function senseiCabecalho() {
    const nutri = chatPapel === "nutri", s = nutri ? null : senseiDe(), nome = nutri ? "Nutri AI" : `Sensei ${s.nome}`;
    $("#chat-nome").textContent = nome;
    $(".chat-sheet").setAttribute("aria-label", nome);
    const av = $(".chat-head .coach-avatar"), img = av.querySelector("img");
    av.classList.toggle("sensei", !nutri);
    img.src = nutri ? A("nutri-active.svg") : s.carta; img.alt = nutri ? "" : `Carta de ${s.nome}`;
  }
  // Registros que o Sensei anotou pela conversa (mesmo formato do bot do Telegram)
  function senseiAplicar(regs) {
    const feitos = [];
    for (const x of regs) {
      try {
        if (x.tipo === "agua" && x.ml > 0) { aguaAdd(Math.min(2000, x.ml)); feitos.push(`💧 ${x.ml} ml de água`); }
        else if (x.tipo === "feito" && tgMarcar(x.data)) feitos.push(`✅ treino de ${ddmm(x.data)} concluído`);
        else if ((x.tipo === "series" || x.tipo === "max") && tgRegistrar(x)) feitos.push(x.tipo === "max" ? `⏱️ Max Out de ${x.nome} em ${mmss(x.seg)}` : `💪 ${x.nome}: ${x.valores.map((v, i) => (x.kg?.[i] > 0 ? `${fmtKg(x.kg[i])} kg × ${v}` : v)).join(", ")}`);
      } catch (e) { console.error("sensei registro", e); }
    }
    if (!feitos.length) return "";
    save(); conferirXp(false, "Anotado pelo Sensei");
    if (!/^#\/(home|perfil)?$/.test(location.hash)) setTimeout(render, 300);
    return `<p class="sensei-reg">Anotado no app:<br>${feitos.map(esc).join("<br>")}</p>`;
  }

  // Texto solto (com <b>, <br>…) vai dentro de um <p>: a bolha é flex em coluna e quebraria a frase em pedaços
  const bubbleHTML = (m) => `<div class="msg${m.me ? " me" : ""}"><div class="bubble">${/^\s*<(p|ul|ol|div|h\d)\b/i.test(m.html) ? m.html : `<p>${m.html}</p>`}</div></div>`;
  function addMsg(box, html, me = false, log = null) {
    const m = { html, me };
    if (log) log.push(m);
    box.insertAdjacentHTML("beforeend", bubbleHTML(m));
    box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }
  function typing(box) {
    box.insertAdjacentHTML("beforeend", `<div class="msg" data-typing><div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div></div>`);
    box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    return () => box.querySelector("[data-typing]")?.remove();
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function setChips(box, list, primary = false) {
    box.innerHTML = list.map((c) => `<button type="button" class="chip${primary ? " primary" : ""}" data-chip="${esc(c)}">${esc(c)}</button>`).join("");
    box.scrollLeft = 0;
    box.classList.toggle("wrap", box === chipsEl && !!iaChat); // na entrevista as opções quebram linha (todas à vista)
  }
  function openChat(pergunta, papel = "coach") {
    if (papel !== chatPapel) trocarPapel(papel); else senseiCabecalho();
    layer.hidden = false;
    layer.classList.remove("closing");
    if (!chatLog.length) chatLog.push({ html: chatPapel === "nutri"
      ? `Oi, ${esc(primeiroNome())}! Sou a Nutri AI 🥗 Posso te ajudar com o que comer, quando e quanto, de acordo com os seus treinos e objetivos.`
      : `Olá, ${esc(primeiroNome())}! O que vamos fazer hoje? 💪`, me: false });
    const analisar = chatPapel === "coach" && !pergunta && !iaChat && chatLog.length === 1 && !chatLog[0].analise && ultimoTreinoInfo();
    if (analisar) chatLog[0] = { html: `Olá, ${esc(primeiroNome())}! Dei uma olhada no seu último treino (${esc(analisar.quando)} · ${esc(analisar.titulo)}). 👀`, me: false, analise: true };
    msgsEl.innerHTML = chatLog.filter((m) => !m.oculto).map(bubbleHTML).join("");
    msgsEl.scrollTop = msgsEl.scrollHeight;
    if (!chipsEl.children.length) setChips(chipsEl, chatPapel === "nutri" ? CHIPS_NUTRI : CHIPS_HOJE);
    if (analisar) analisarUltimo(analisar);
    else if (pergunta) send(pergunta);
    else if (matchMedia("(hover: hover)").matches) $("#chat-input").focus();
  }
  function closeChat(instant = false) {
    if (layer.hidden) return;
    if (instant) { layer.hidden = true; return; }
    layer.classList.add("closing");
    setTimeout(() => { layer.hidden = true; layer.classList.remove("closing"); if (hpPend) { hpPend = false; render(); } }, 200);
  }
  async function send(texto) {
    texto = texto.trim();
    if (!texto || busy) return;
    const coach = chatPapel === "coach";
    if (coach && iaChat) { addMsg(msgsEl, esc(texto), true, chatLog); iaChatResposta(texto); return; }
    if (coach && exxChat) { addMsg(msgsEl, esc(texto), true, chatLog); exxChatResposta(texto); return; }
    if (coach && livreChat) { addMsg(msgsEl, esc(texto), true, chatLog); livreChatResposta(texto); return; }
    if (coach && /^treino livre$/i.test(texto)) { livreAbrirChat(); return; }
    if (coach && /^exerc[ií]cio extra$/i.test(texto)) { const pk = principal(); exxAbrirChat(IA[pk] ? pk : "cal"); return; }
    if (coach && (LINK_VIDEO.test(texto) || (desafioRascunho && /^(lançar na guilda|lançar em todas as guildas|editar antes de lançar)$/i.test(texto)))) { desafioNoChat(texto); return; }
    if (coach && atalhoHoje(texto)) return;
    busy = true;
    addMsg(msgsEl, esc(texto), true, chatLog);
    chatLog[chatLog.length - 1].txt = texto;
    if (!iaOff) {
      const ok = await coachIA();
      if (ok) { setChips(chipsEl, coach ? CHIPS_PADRAO : CHIPS_NUTRI); busy = false; return; }
    }
    const r = coach ? responder(texto) : { html: "A Nutri AI está offline agora. Enquanto isso, veja suas metas de calorias, proteína e água na aba Nutrição. 🥗", chips: CHIPS_NUTRI };
    const stop = typing(msgsEl);
    await wait(650 + Math.min(1200, r.html.length * 3));
    stop();
    addMsg(msgsEl, r.html, false, chatLog);
    setChips(chipsEl, r.chips || CHIPS_PADRAO);
    busy = false;
  }
  /* O Coach começa sempre pela análise do último treino concluído (de qualquer programa). A análise fica guardada
     por treino: reabrir o chat mostra a mesma sem gastar o limite; um treino novo (ou editado) pede outra. */
  const NOME_PROGRAMA = (p) => ({ calistenia: NOME_PROG, cf: "CrossFit", corrida: "Atividade pelo print" }[p] || progDe(p)?.nome || VP[p]?.nome || IA[p]?.nome || p);
  function ultimoTreinoInfo() {
    const rows = feitas(linhasLocais());
    if (!rows.length) return null;
    const k = rows.map((r) => r.data).sort().pop(), doDia = rows.filter((r) => r.data === k);
    const dif = diffDays(parseKey(k), hoje);
    return { k, quando: dif === 0 ? "hoje" : dif === 1 ? "ontem" : `${DIAS[parseKey(k).getDay() === 0 ? 6 : parseKey(k).getDay() - 1]}, ${ddmm(k)}`,
      titulo: doDia.map((r) => r.titulo).join(" + ").slice(0, 70),
      assin: k + "|" + doDia.map((r) => `${r.programa}:${r.minutos}:${JSON.stringify(r.detalhes).length}`).join(","),
      texto: doDia.map((r) => `- ${NOME_PROGRAMA(r.programa)} · ${r.titulo} · ${r.minutos} min.${r.detalhes?.retro ? " Registro RETROATIVO lançado depois, sem séries anotadas: não conclua evolução, queda nem conclusão de desafio a partir dele." : ""} Registro: ${JSON.stringify(r.detalhes).slice(0, 1800)}`).join("\n") };
  }
  async function analisarUltimo(u) {
    const salva = S.coachAnalise?.assin === u.assin ? S.coachAnalise.txt : "";
    const pedido = { html: "", me: true, oculto: true, txt: `Analise o meu último treino concluído (${u.k}, ${u.quando}):\n${u.texto}\n\nCompare com os treinos anteriores do mesmo tipo que estão no contexto (cargas, repetições, tempos, resultado do WOD, ritmo). Diga em poucas linhas: como foi, o que evoluiu ou caiu (com números), 1 ponto forte, 1 ponto a melhorar e o que fazer no próximo treino. Termine perguntando o que vamos fazer hoje.` };
    if (salva) { chatLog.push(pedido, { html: md(salva), txt: salva, me: false }); msgsEl.insertAdjacentHTML("beforeend", bubbleHTML(chatLog[chatLog.length - 1])); msgsEl.scrollTop = msgsEl.scrollHeight; return; }
    const desistir = () => { const i = chatLog.indexOf(pedido); if (i >= 0) chatLog.splice(i, 1); addMsg(msgsEl, "O que vamos fazer hoje? 💪", false, chatLog); };
    if (iaOff) { desistir(); return; }
    busy = true; chatLog.push(pedido);
    const ok = await coachIA();
    const resp = chatLog[chatLog.length - 1];
    if (ok && resp && !resp.me && resp.txt) { S.coachAnalise = { assin: u.assin, txt: resp.txt.slice(0, 4000) }; save(); }
    else desistir();
    setChips(chipsEl, CHIPS_HOJE); busy = false;
  }
  // Link de reel no chat do Coach: monta o desafio da guilda e oferece lançar ou editar
  async function desafioNoChat(texto) {
    busy = true;
    addMsg(msgsEl, esc(texto), true, chatLog);
    const fala = async (html, chips = CHIPS_PADRAO) => { const stop = typing(msgsEl); await wait(500); stop(); addMsg(msgsEl, html, false, chatLog); setChips(chipsEl, chips); busy = false; };
    if (!uid) return fala("Desafio é coisa de guilda: entre na sua conta e entre numa guilda para lançar. 🤝");
    if (!G.grupos) await carregarGrupos(true);
    const g = grupoSel();
    if (!g) return fala("Você ainda não está em nenhuma guilda. Crie um ou entre com um código na aba <b>Guilda</b> e me mande o link de novo. 🤝", ["Abrir a guilda"]);
    if (/^editar antes de lançar$/i.test(texto)) { formDesafio = "link"; busy = false; closeChat(); location.hash = "#/grupo/missoes"; render(); return; }
    if (/^lançar (na guilda|em todas as guildas)$/i.test(texto)) {
      const d = desafioRascunho, todos = /todos/i.test(texto), alvos = todos ? G.grupos : [g];
      let ok = 0, ja = 0;
      for (const gr of alvos) {
        const capa = d.capa ? await subirCapa(d.capa, gr.id) : null;
        const { error } = await sb.from("desafios").insert({ grupo_id: gr.id, semana: semanaAtual(), titulo: d.titulo, descricao: d.descricao, link: d.link, medida: d.medida, prazo: prazoDe("dom"), criado_por: uid, ...(capa ? { capa } : {}) });
        if (!error) ok++; else if (/duplicate|unique/i.test(error.message)) ja++;
      }
      if (!ok) return fala(ja ? `${todos ? "Todas as guildas já têm" : "A guilda já tem"} o desafio desta semana. Ele fica guardado: toque em <b>Editar antes de lançar</b> na semana que vem.` : "Não consegui lançar agora. Tente de novo.");
      desafioRascunho = null; formDesafio = null; carregarGrupos(true);
      return fala(todos ? `Desafio lançado em <b>${ok} ${ok === 1 ? "guilda" : "guildas"}</b>${ja ? ` (${ja} já ${ja === 1 ? "tinha" : "tinham"} o desta semana)` : ""}! ⚔️ Vale até domingo; para mudar o prazo, toque em <b>Editar desafio</b> na guilda.` : `Desafio lançado na guilda <b>${esc(g.nome)}</b>! ⚔️ Vale até domingo; para mudar o prazo, toque em <b>Editar desafio</b> na guilda.`, ["Abrir a guilda"]);
    }
    const bruto = texto.match(LINK_VIDEO)[0], link = linkCompleto(bruto), nota = texto.replace(bruto, "").trim();
    const stop = typing(msgsEl);
    try {
      const j = await desafioDoLink(link, nota);
      stop();
      desafioRascunho = { ...j.desafio, link, nota, duvida: j.duvida, capa: j.capa || "" };
      const ja = desafioDaSemana();
      addMsg(msgsEl, `${j.capa ? `<img class="dsf-capa-chat" src="${esc(j.capa)}" alt="Capa do vídeo">` : ""}Montei o desafio a partir do vídeo${j.fonte?.leu ? "" : " (não consegui ler a legenda, usei a capa e o que você escreveu)"}:<br><br><b>${esc(j.desafio.titulo)}</b><br>${esc(j.desafio.descricao)}<br><small>Como medir: ${esc(MEDIDAS[j.desafio.medida])}</small>${j.duvida ? `<br><br>⚠️ ${esc(j.duvida)}` : ""}${ja ? `<br><br>A guilda <b>${esc(g.nome)}</b> já tem o desafio desta semana (<b>${esc(ja.titulo)}</b>).` : ""}`, false, chatLog);
      setChips(chipsEl, ja ? ["Editar antes de lançar", ...(G.grupos.length > 1 ? ["Lançar em todas as guildas"] : [])] : ["Lançar na guilda", ...(G.grupos.length > 1 ? ["Lançar em todas as guildas"] : []), "Editar antes de lançar"], true);
    } catch (e) { stop(); addMsg(msgsEl, esc(e.message), false, chatLog); setChips(chipsEl, CHIPS_PADRAO); }
    busy = false;
  }
  // Chips "O que vamos fazer hoje?": abrem o treino do programa escolhido (ou a entrevista do Hipertrofia)
  function atalhoHoje(texto) {
    const t = norm(texto);
    const fera = norm(NOME_PROG);
    if (t === "nutricao") { if (NUTRI_AI) openChat(null, "nutri"); else { closeChat(); location.hash = "#/nutricao"; } return true; }
    if (t === "abrir a guilda") { closeChat(); location.hash = "#/grupo"; return true; }
    if (t === "evolucao por foto" || t === "ver ultima analise" || t === "apagar minhas fotos") { evoChip(t, texto); return true; }
    if (!["insanity", "calistenia", "hipertrofia", "academia", "crossfit", "ver meu treino", "calistenia 21 dias", "desafio 21 dias da mei", "desafio da mei", "corrida", "corrida e hibrido", "xtreme", "xtreme workout", "treino do mestre", "treino do mestre ronin", "mestre ronin", "mestre", fera].includes(t)) return false;
    addMsg(msgsEl, esc(texto), true, chatLog);
    const ir = async (msg, hash) => {
      const stop = typing(msgsEl); await wait(450); stop();
      addMsg(msgsEl, msg, false, chatLog);
      await wait(900);
      setChips(chipsEl, CHIPS_HOJE); // na próxima vez que abrir, o Coach oferece de novo as opções do dia
      if (location.hash === hash) closeChat(); else location.hash = hash;
    };
    const irIA = (pk) => {
      if (!S[pk].plano && IA[pk].fixo) { ir(`O <b>${esc(IA[pk].nome)}</b> são as 21 fichas do treinador. Escolha o nível e os dias e comece. Abrindo… 🥋`, `#/${pk}`); return; }
      if (!S[pk].plano) { iaIniciarChat(pk); return; }
      const h = iaHoje(pk), t = h && iaTreinoDe(pk, h);
      ir(t ? `Bora de <b>${esc(IA[pk].nome)}</b>! Hoje é <b>${esc(t.titulo)}</b>. Abrindo… 💪` : iaAcabou(pk) ? `Você concluiu os 21 dias! 🏆 Abrindo para montar o próximo ciclo.` : `Hoje é dia de descanso no ${esc(IA[pk].nome)}. Abrindo o plano da semana.`, iaLinkHoje(pk));
    };
    if (t === "calistenia") {
      // Duas calistenias: pergunta qual (o 21 dias montado pelo Coach ou o programa fixo)
      (async () => {
        const stop = typing(msgsEl); await wait(450); stop();
        addMsg(msgsEl, !liberado("plano") ? `Na calistenia você começa pelo <b>Desafio 21 dias da Mei</b> no seu nível (peso do corpo ou barra fixa). O <b>${esc(NOME_PROG)}</b> libera quando você concluir os 21 dias.` : IA.c21 && S.c21.plano ? "Qual calistenia hoje?" : `Qual calistenia? Posso seguir o <b>${esc(NOME_PROG)}</b> ou montar com você uma <b>Desafio 21 dias da Mei</b> no seu nível (peso do corpo ou barra fixa).`, false, chatLog);
        setChips(chipsEl, [...(IA.c21 ? ["Desafio 21 dias da Mei"] : []), ...(liberado("plano") ? [NOME_PROG] : [])]);
      })();
    } else if (t === fera && !liberado("plano")) {
      ir(`O <b>${esc(NOME_PROG)}</b> ainda está travado: ele libera ao concluir o <b>Desafio 21 dias da Mei</b>. Bora começar por ela? 🥋`, IA.c21 ? "#/c21" : "#/home");
    } else if (t === fera) {
      const { w, d } = ativoHoje(), tr = treino(w, d);
      ir(tr ? `Bora de <b>${esc(NOME_PROG)}</b>! Hoje é <b>${esc(tr.titulo)}</b>. Abrindo… 💪` : `Abrindo o <b>${esc(NOME_PROG)}</b>… 💪`, tr ? `#/treino/${w}/${d}` : "#/plano");
    } else if (t === "calistenia 21 dias" || t === "desafio 21 dias da mei" || t === "desafio da mei") irIA("c21");
    else if (t === "insanity") {
      const P = VP[principal()] || VPROGS.find((x) => S[x.k].inicio) || VPROGS[0];
      if (!P) { ir("Nenhum programa do Insanity disponível.", "#/home"); return true; }
      const h = insHoje(P.k), tit = h ? insDia(P.k, h.w, h.d).titulo : "";
      ir(`Bora de <b>${esc(P.nome)}</b>!${tit ? ` Hoje é <b>${esc(tit)}</b>.` : ""} Abrindo… 🔥`, linkHojeVideo(P.k));
    } else if (t === "crossfit") {
      const l = cfLog();
      ir(l?.wod ? `Bora de <b>CrossFit</b>! Hoje é <b>${esc(l.wod.titulo)}</b>. Abrindo… 🔥` : `Bora de <b>CrossFit</b>! Tire uma foto do quadro do box e eu lanço o WOD para você. 📷`, "#/cf");
    } else if (["xtreme", "xtreme workout", "treino do mestre", "treino do mestre ronin", "mestre ronin", "mestre"].includes(t) && IA.xt) {
      irIA("xt");
    } else if ((t === "corrida" || t === "corrida e hibrido") && IA.run) irIA("run");
    else if (t === "ver meu treino") irIA(iaUltimo || "hiper");
    else irIA("hiper");
    return true;
  }

  /* ---------- Evolução por foto (check-in de frente e de lado a cada 15 dias, só a pessoa vê) ---------- */
  // Fotos no bucket privado "evolucao" (<uid>/<data>-frente.jpg); a tabela "evolucao" guarda data, peso e a análise.
  // As regras do Supabase só deixam a própria pessoa ler, enviar e apagar. Nada disso aparece na guilda.
  const EVO_DIAS = 15;
  let evoRows = null, evoArq = {}, evoOcupado = false;
  const evoData = (k) => parseKey(k).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
  const evoDias = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 864e5);
  async function evoCarregar() {
    const { data, error } = await sb.from("evolucao").select("data,frente,lado,peso,analise").order("data");
    if (error) throw error;
    return (evoRows = data || []);
  }
  async function evoUrls(rows) {
    const caminhos = rows.flatMap((r) => [r.frente, r.lado]).filter(Boolean);
    if (!caminhos.length) return {};
    const { data } = await sb.storage.from("evolucao").createSignedUrls(caminhos, 3600);
    return Object.fromEntries((data || []).filter((x) => x.signedUrl).map((x) => [x.path, x.signedUrl]));
  }
  const evoFotosHtml = (rows, urls) => `<div class="evo-cks">${rows.map((r) => `<figure class="evo-ck">
      <div class="evo-par">${["frente", "lado"].map((k) => r[k] && urls[r[k]] ? `<img src="${esc(urls[r[k]])}" alt="Foto de ${k} de ${evoData(r.data)}" loading="lazy">` : "").join("")}</div>
      <figcaption>${evoData(r.data)}${r.peso ? ` · ${String(r.peso).replace(".", ",")} kg` : ""}</figcaption></figure>`).join("")}</div>`;
  const evoFormHtml = () => `<form class="evo-form" data-evo-form>
      <div class="evo-slots">${["frente", "lado"].map((k) => `<label class="evo-slot"><input type="file" accept="image/*" name="${k}" hidden>
        <span class="evo-ph">${icon("camera.svg", 22)}<b>${k === "frente" ? "De frente" : "De lado"}</b></span></label>`).join("")}</div>
      <p class="evo-dica">Pode mandar só uma. Para comparar melhor: mesma luz, mesma distância, roupa de treino e corpo relaxado.</p>
      <button class="btn btn-blue" type="submit" disabled>Analisar evolução</button></form>`;
  async function evoBolha(html, chips) {
    const stop = typing(msgsEl); await wait(350); stop();
    addMsg(msgsEl, html, false, chatLog);
    if (chips) setChips(chipsEl, chips);
  }
  async function evoChip(t, texto) {
    addMsg(msgsEl, esc(texto), true, chatLog);
    if (!uid || !sb) { evoBolha(`<p>A análise de evolução por foto precisa de uma conta, para guardar suas fotos com segurança. 🔒</p><p>Entre no <b>Perfil</b> e volte aqui.</p>`, CHIPS_PADRAO); return; }
    if (Number(S.perfil.idade) > 0 && Number(S.perfil.idade) < 18) { evoBolha("A análise de evolução por foto é só para maiores de 18 anos. Sigo te ajudando com os treinos! 💪", CHIPS_PADRAO); return; }
    const stop = typing(msgsEl);
    let rows;
    try { rows = await evoCarregar(); } catch (e) { console.error("evolucao", e); stop(); addMsg(msgsEl, "Não consegui abrir suas fotos agora. Tente de novo em instantes.", false, chatLog); return; }
    stop();
    if (t === "apagar minhas fotos") return evoApagar(rows);
    if (t === "ver ultima analise") {
      const r = [...rows].reverse().find((x) => x.analise);
      if (!r) { evoBolha("Ainda não há análise salva.", ["Evolução por foto"]); return; }
      const urls = await evoUrls([r]).catch(() => ({}));
      addMsg(msgsEl, `<p><b>Check-in de ${evoData(r.data)}</b></p>${evoFotosHtml([r], urls)}${md(r.analise)}`, false, chatLog);
      setChips(chipsEl, ["Evolução por foto", "Apagar minhas fotos", "Treino de hoje"]);
      return;
    }
    const ult = rows[rows.length - 1];
    const falta = ult ? EVO_DIAS - evoDias(ult.data, hojeKey) : 0;
    const pode = !ult || falta <= 0 || (ult.data === hojeKey && !ult.analise);
    const urls = rows.length ? await evoUrls(rows.slice(-3)).catch(() => ({})) : {};
    const intro = !rows.length
      ? `<p>Vamos acompanhar sua evolução por foto! 📸 Mande uma foto <b>de frente</b> e uma <b>de lado</b>; a cada ${EVO_DIAS} dias você manda outras e eu comparo.</p><p>🔒 As fotos são <b>só suas</b>: ficam guardadas na sua conta e <b>não aparecem na guilda</b>. Você pode apagar quando quiser.</p>`
      : `<p>Seus check-ins (${rows.length}):</p>${evoFotosHtml(rows.slice(-3), urls)}`;
    const chips = rows.some((r) => r.analise) ? ["Ver última análise", "Apagar minhas fotos"] : rows.length ? ["Apagar minhas fotos"] : CHIPS_PADRAO;
    if (pode) {
      evoArq = {};
      msgsEl.querySelectorAll("[data-evo-form]").forEach((f) => f.closest(".msg")?.remove()); // um formulário por vez
      for (const m of chatLog) if (m.evoForm) { m.html = m.html.replace(/<form class="evo-form"[\s\S]*<\/form>/, ""); m.evoForm = false; }
      await evoBolha(`${intro}${evoFormHtml()}`, chips);
      chatLog[chatLog.length - 1].evoForm = true;
    } else {
      const prox = new Date(parseKey(ult.data).getTime() + EVO_DIAS * 864e5);
      evoBolha(`${intro}<p>Próximo check-in liberado em <b>${prox.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}</b> (${falta === 1 ? "falta 1 dia" : `faltam ${falta} dias`}). Intervalo de ${EVO_DIAS} dias deixa a mudança aparecer na foto. 😉</p>`, chips);
    }
  }
  async function evoBlob(arquivo) {
    let b64 = await cfReduzir(arquivo, 1280, 0.8);
    if (b64.length > 1_300_000) b64 = await cfReduzir(arquivo, 960, 0.7);
    const bin = atob(b64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return new Blob([u], { type: "image/jpeg" });
  }
  msgsEl.addEventListener("change", async (e) => {
    const inp = e.target.closest("[data-evo-form] input[type=file]");
    if (!inp || !inp.files[0]) return;
    if (!/^image\//.test(inp.files[0].type)) { toast("Escolha uma imagem."); return; }
    try { evoArq[inp.name] = await evoBlob(inp.files[0]); } catch { toast("Não consegui abrir essa imagem."); return; }
    const ph = inp.parentElement.querySelector(".evo-ph");
    ph.innerHTML = `<img src="${URL.createObjectURL(evoArq[inp.name])}" alt=""><b>${inp.name === "frente" ? "De frente" : "De lado"} ✓</b>`;
    inp.form.querySelector("button[type=submit]").disabled = false;
  });
  msgsEl.addEventListener("submit", (e) => { if (e.target.matches("[data-evo-form]")) { e.preventDefault(); evoEnviar(e.target); } });
  async function evoEnviar(form) {
    if (evoOcupado || busy || !(evoArq.frente || evoArq.lado)) return;
    evoOcupado = busy = true;
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = "Enviando fotos…";
    const data = hojeKey, rows = evoRows || [];
    const reg = { usuario_id: uid, data, frente: null, lado: null, peso: Number(S.perfil.peso) || null, analise: null };
    try {
      for (const k of ["frente", "lado"]) {
        const caminho = `${uid}/${data}-${k}.jpg`;
        if (evoArq[k]) {
          const up = await sb.storage.from("evolucao").upload(caminho, evoArq[k], { upsert: true, contentType: "image/jpeg", cacheControl: "60" });
          if (up.error) throw up.error;
          reg[k] = caminho;
        } else if (rows.some((r) => r.data === data && r[k])) await sb.storage.from("evolucao").remove([caminho]); // refez hoje sem esse ângulo
      }
      const { error } = await sb.from("evolucao").upsert(reg, { onConflict: "usuario_id,data" });
      if (error) throw error;
    } catch (e) {
      console.error("evolucao envio", e); toast("Não consegui enviar as fotos. Tente de novo.");
      btn.disabled = false; btn.textContent = "Analisar evolução"; evoOcupado = busy = false; return;
    }
    // O formulário vira as miniaturas do que foi enviado
    const m = chatLog.find((x) => x.evoForm);
    if (m) { m.evoForm = false; m.html = m.html.replace(/<form class="evo-form"[\s\S]*<\/form>/, `<p>Fotos de ${evoData(data)} enviadas ✓</p>`); }
    form.outerHTML = `<p>Fotos de ${evoData(data)} enviadas ✓</p>`;
    evoArq = {};
    const ant = rows.filter((r) => r.data < data);
    const anteriores = [ant[0], ant[ant.length - 1]].filter((x, i, a) => x && a.indexOf(x) === i).map(({ data, frente, lado, peso }) => ({ data, frente, lado, peso }));
    const token = await tokenSB(), stop = typing(msgsEl);
    let r;
    try {
      r = await fetch("/api/evolucao", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
        body: JSON.stringify({ atual: reg, anteriores, idade: S.perfil.idade || null, contexto: contextoTexto(false).slice(0, 3000) }) });
    } catch { r = null; }
    if (!r || !r.ok || !r.body) {
      stop();
      const e = r ? await r.json().catch(() => ({})) : {};
      addMsg(msgsEl, e.erro === "limite" ? "Você chegou ao limite de análises de hoje. Suas fotos ficaram salvas: volte amanhã e toque em <b>Evolução por foto</b> para analisar." : "Suas fotos ficaram salvas, mas não consegui analisar agora. Toque em <b>Evolução por foto</b> para tentar de novo.", false, chatLog);
      setChips(chipsEl, ["Evolução por foto"]); evoOcupado = busy = false; return;
    }
    stop();
    const msg = { html: "", me: false, txt: "" };
    chatLog.push(msg);
    msgsEl.insertAdjacentHTML("beforeend", bubbleHTML(msg));
    const bolha = msgsEl.lastElementChild.querySelector(".bubble");
    const leitor = r.body.getReader(), dec = new TextDecoder();
    for (;;) {
      const { value, done } = await leitor.read();
      if (done) break;
      msg.txt += dec.decode(value, { stream: true });
      if (!msg.txt.trim()) continue;
      msg.html = md(msg.txt); bolha.innerHTML = msg.html;
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }
    msg.txt = msg.txt.trim();
    const falhou = !msg.txt || /^\[Falha|\[Muitos pedidos/.test(msg.txt);
    if (!msg.txt) { msg.txt = "Não consegui analisar agora. Toque em Evolução por foto para tentar de novo."; msg.html = md(msg.txt); bolha.innerHTML = msg.html; }
    if (!falhou) {
      const { error } = await sb.from("evolucao").update({ analise: msg.txt.slice(0, 8000) }).eq("usuario_id", uid).eq("data", data);
      if (error) console.error("evolucao analise", error);
      else { const i = rows.findIndex((x) => x.data === data); const novo = { ...reg, analise: msg.txt }; if (i >= 0) rows[i] = novo; else rows.push(novo); }
    }
    setChips(chipsEl, ["Evolução por foto", "Treino de hoje", "Minha evolução"]);
    evoOcupado = busy = false;
  }
  async function evoApagar(rows) {
    if (!rows.length) { evoBolha("Você não tem fotos de evolução salvas.", CHIPS_PADRAO); return; }
    if (!confirm(`Apagar suas ${rows.length === 1 ? "fotos do check-in" : `fotos dos ${rows.length} check-ins`} e as análises? Não dá para desfazer.`)) { evoBolha("Tudo certo, nada foi apagado.", ["Evolução por foto"]); return; }
    try {
      const caminhos = rows.flatMap((r) => [r.frente, r.lado]).filter(Boolean);
      if (caminhos.length) { const { error } = await sb.storage.from("evolucao").remove(caminhos); if (error) throw error; }
      const { error } = await sb.from("evolucao").delete().eq("usuario_id", uid);
      if (error) throw error;
      evoRows = [];
      for (const m of chatLog) if (/class="evo-cks"/.test(m.html)) m.html = m.html.replace(/<div class="evo-cks">[\s\S]*?<\/figure><\/div>/, "<p><i>Fotos apagadas.</i></p>");
      msgsEl.querySelectorAll(".evo-cks").forEach((el) => { el.outerHTML = "<p><i>Fotos apagadas.</i></p>"; });
      evoBolha("Pronto: suas fotos e análises de evolução foram apagadas. 🗑️", CHIPS_PADRAO);
    } catch (e) { console.error("evolucao apagar", e); evoBolha("Não consegui apagar agora. Tente de novo.", ["Apagar minhas fotos"]); }
  }
  $("#chat-form").addEventListener("submit", (e) => { e.preventDefault(); const i = $("#chat-input"); send(i.value); i.value = ""; });
  chipsEl.addEventListener("click", (e) => { const c = e.target.closest("[data-chip]"); if (c) send(c.dataset.chip); });

  /* ---------- Coach AI de verdade (Claude, via /api/coach) ---------- */
  let iaOff = location.protocol === "file:";
  function md(t) {
    const linhas = esc(t.trim()).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").split("\n");
    let html = "", lista = false;
    for (const l of linhas) {
      const item = l.match(/^\s*[-•*]\s+(.*)/);
      if (item) { if (!lista) { html += "<ul>"; lista = true; } html += `<li>${item[1]}</li>`; continue; }
      if (lista) { html += "</ul>"; lista = false; }
      if (l.trim()) html += `<p>${l}</p>`;
    }
    return html + (lista ? "</ul>" : "");
  }
  function linhaEx(e) {
    const alvo = typeof e.r === "string" ? e.r : e.r;
    const mu = MUSC_EX[e.id] ? ` (músculos: ${MUSC_EX[e.id][1]})` : "";
    return `${e.nome} [${e.id}]${mu}: ${e.un === "tiro" ? `${e.s} tiros de 200 m (tempo em s, menor é melhor)` : `${e.s}×${alvo}${e.un === "reps" ? " reps" : " " + e.un}${e.lado ? " por lado" : ""}`}${e.obs ? ` — ${e.obs}` : ""}`;
  }
  function programaTexto() {
    const sem = PROGRAMA.map((s, w) => [`## Semana ${w + 1} · ${s.nome}`, s.nota.replace(/<[^>]+>/g, ""),
      ...s.dias.map((t, d) => `### ${DIAS[d]} · ${t.foco} · ${t.titulo}${t.obs ? ` (${t.obs})` : ""}\n${(t.ex || []).map((e) => "- " + linhaEx(e)).join("\n")}`)].join("\n"));
    const ins = VPROGS.map((P) => [`# Programa paralelo: ${P.nome} (${P.player ? "HIIT tocado pelo player do app, sem vídeo" : "vídeos"}, ${P.semanas.length} semanas${P.selo ? `, ${P.selo}` : ""})`,
      P.coach || "",
      ...P.semanas.map((s, w) => `## Semana ${w + 1} (${s.nome}): ${s.dias.map((t, d) => `${DIAS[d]}: ${t.titulo}`).join(" | ")}`),
      `Vídeos: ${P.videos.map((v) => `${v.nome}${v.min ? ` (${v.min} min)` : ""} — ${v.desc}${v.musculos ? ` Músculos: ${v.musculos}.` : ""}`).join("; ")}`,
      estTexto(P)].filter(Boolean).join("\n")).join("\n\n");
    const caminho = [`# Programas do app e caminho recomendado (do mais acessível ao mais avançado)`,
      ...TRILHA.map((x, i) => `${i + 1}. ${x.nome} — nível ${x.nivel}. ${x.sobre}`),
      `Caminho natural: ${caminhoTxt()}. Quem está começando ou voltando começa pelo ${TRILHA[0].nome}.`,
      `Fora do caminho, montados pelo Coach AI depois de uma entrevista: ${HIPER.nome} (academia) — ${HIPER.sobre} | ${C21.nome} — ${C21.sobre}`,
      `Também fora do caminho: ${CF.nome} — ${CF.sobre} Fica na aba CrossFit (menu → Treinos → CrossFit).`,
      "Como recomendar: pergunte (ou use o contexto) o nível e a rotina da pessoa e indique UM programa para começar, explicando o porquê em uma frase. Iniciante → 1º programa; já treina com regularidade → 2º; treina pesado e faz barra → 3º. Na dúvida, o mais acessível.",
      "Quando avançar: ao terminar o programa atual com constância (poucas faltas) e evolução clara (Max Out mais tarde nos vídeos do MAX:30; mais repetições no Fit Test do Insanity), sugira o próximo do caminho. Se a pessoa falhou muitos treinos ou parou mais de 2 semanas, sugira repetir o programa atual em vez de avançar.",
      "Para trocar o programa principal no app: Perfil → Seu programa principal."].join("\n");
    return [caminho, `# Programa: ${NOME_PROG} (nível ${CALI.nivel})`, ...sem, `## Treino de emergência (15 min)\n${EMERGENCIA.ex.map((e) => "- " + linhaEx(e)).join("\n")}`,
      CICLO, ins, ...IAK.map(iaProgramaTexto)].filter(Boolean).join("\n\n");
  }
  function contextoTexto(comCorridas) {
    const { w, d } = ativoHoje(), t = treino(w, d);
    const P = S.perfil, out = [];
    out.push(`Hoje: ${DIAS[hojeDia]}, ${hojeKey}. ${nomeSemana(w)}, ciclo ${cicloDe(hoje)}. Treino de hoje: ${t ? t.titulo : "—"}.`);
    out.push(`Perfil: ${P.peso || "?"} kg, ${P.altura || "?"} cm, ${P.idade || "?"} anos. Sequência atual: ${sequencia()} dias. Treinos concluídos: ${treinosFeitos()}.`);
    { const ms = medidas().slice(-8); if (ms.length) out.push(`Pesagens semanais (data: peso kg, medidas cm): ${ms.map((m) => `${m.d}: ${m.peso ?? "?"}${CORPO_MED.filter(([k]) => m[k]).map(([k, l]) => ` ${l.toLowerCase()} ${m[k]}`).join("")}`).join("; ")}. Comente a tendência quando fizer sentido.`); }
    out.push(`Nível informado: ${S.nivel || "não informado"}. Programa principal: ${progDe(principal())?.nome || NOME_PROG}.`);
    if (S.quiz) { const q = S.quiz; out.push(`Quiz de entrada: objetivo ${qzTxt("objetivo", q.objetivo)}; treina ${qzTxt("local", q.local).toLowerCase()}; ${q.dias || "?"} dias por semana; ${q.tempo || "?"} min por treino; o que atrapalha: ${(q.obst || []).map((o) => qzTxt("obst", o)).join(", ") || "—"}; o que motiva: ${qzTxt("estilo", q.estilo)}.`); }
    if (LIGAS_CHEFES) { const cs = chefes(), vivos = cs.filter((c) => c.tem && !c.derrotado).sort((a, b) => a.hp - b.hp).slice(0, 3);
      out.push(`Chefes (metas de recorde): ${cs.filter((c) => c.derrotado).length} de ${cs.length} derrotados.${vivos.length ? ` Mais perto: ${vivos.map((c) => `${c.nome} (${c.desc}; marco ${fmtMarca(c.met, c.melhor)}, HP ${c.hp}%)`).join("; ")}.` : ""} Missões de hoje: ${missoesDe(hojeKey).map((m) => `${m.t} ${m.ok ? "(feita)" : `(${m.fmt(m.valor, m.alvoV)})`}`).join("; ")}.`); }
    out.push(semanaContexto());
    { const e = estiloAtual(); out.push(`Estilo de treino (pelo que ele treina): ${e.slug ? `${e.nome} (${e.desc})` : "ainda sem estilo"}; divisão: ${TIPOS_TREINO.map(([k, nome]) => `${nome} ${e.pct[k]}%`).join(", ")}.`); }
    if (S.ficha) { const f = fichaAtual(); out.push(`Ficha de atleta: rank ${f.rank} (meta ${S.ficha.meta} até ${ddmm(keyOf(addDays(parseKey(S.ficha.metaIni), 30)))}), ${ATRIB.map(([k, r]) => `${r} ${f.attrs[k]}`).join(", ")} (0 a 100). Use os atributos mais baixos para sugerir o que treinar.`); }
    { const n = meuNivel(), at = etapaAtual(), g = at.p ? at.p() : null, T = TRILHAS[trilha()];
      const libs = CATALOGO.filter((x) => liberado(x.k)).map((x) => x.nome).join(", ");
      out.push(`Gamificação: nível ${n.nivel} (${n.classe}), ${n.xp} XP, faltam ${Math.max(0, n.fim - n.xp)} XP para o próximo nível. Trilha: ${T.nome}${trilha() === "hibrido" ? ` (força: ${progDe(forcaHibrido())?.nome})` : ""}. Etapa ${at.i + 1} de ${at.n}: ${at.nome}${g ? ` (${g.feitas}/${g.precisa} sessões para a formatura; teste de saída: ${g.teste}${g.final ? ", feito" : ", ainda não feito"})` : " (etapa contínua)"}. Meta da semana: ${metaSemana()} treinos. ${donoAtivo() ? "Conta do dono: todos os programas liberados." : `Programas liberados: ${libs}. Não recomende programas travados; se a pessoa quiser outro estilo, diga que dá para trocar de trilha no Perfil sem perder o XP.`}`); }
    const lh = logHoje();
    if (lh) out.push(`Registrado hoje (${lh.done ? "concluído" : "em andamento"}): ${Object.entries(lh.sets || {}).filter(([, v]) => v.length).map(([id, v]) => `${EXI[id]?.nome || id} ${v.join("+")}`).join("; ") || "nada ainda"}.`);
    const dias = Object.keys(S.logs).sort().filter((k) => k < hojeKey).slice(-21);
    out.push("Últimos treinos:");
    out.push(dias.length ? dias.map((k) => { const l = S.logs[k], tt = treino(l.w, l.d);
      return `- ${k} ${tt ? tt.titulo : ""}${l.done ? "" : " (incompleto)"}: ${Object.entries(l.sets || {}).filter(([, v]) => v.length).map(([id, v]) => `${EXI[id]?.nome || id} ${v.join("+")}`).join("; ") || "sem séries"}`; }).join("\n") : "- nenhum registro ainda");
    const recs = TODOS_EX.filter((e) => historico(e.id).length).map((e) => { const h = historico(e.id), u = UN[e.un] || "";
      return `- ${e.nome}: recorde ${recorde(e.id)}${u} (${menorMelhor(e.id) ? "melhor tiro" : "melhor série"}), último total ${h[h.length - 1].total}${u} em ${h[h.length - 1].k}, ${h.length} treinos`; });
    if (recs.length) out.push("Recordes por exercício:\n" + recs.join("\n"));
    for (const P of VPROGS) {
      const p = P.k, ih = insHoje(p);
      if (!S[p].inicio) continue;
      out.push(ih ? `${P.nome}: semana ${ih.w + 1} de ${P.semanas.length}. Hoje: ${insDia(p, ih.w, ih.d).titulo}${insFeito(p, hojeKey) ? " (feito)" : insParcial(p, hojeKey) ? " (em andamento)" : ""}.` : `${P.nome}: fora do calendário (início ${S[p].inicio}).`);
      const ik = Object.keys(S[p].logs).sort().slice(-21);
      if (ik.length) out.push(`Registros do ${P.nome}:\n` + ik.map((k) => { const l = S[p].logs[k];
        const fit = l.fit && P.fitTest ? ` | Fit Test: ${P.fitTest.map((m, i) => `${m} ${l.fit[i] ?? "—"}`).join(", ")}` : "";
        return `- ${k}: ${l.feitos.map((id) => `${INSV[id]?.nome || id}${l.max?.[id] ? ` (Max Out ${mmss(l.max[id])})` : ""}`).join("; ") || "nada"}${fit}`; }).join("\n"));
    }
    for (const pk of IAK) { const c = iaContextoTexto(pk); if (c) out.push(c); }
    { const c = cfContextoTexto(); if (c) out.push(c); }
    { const a = Object.entries(S.corrida.logs).sort().slice(-12).flatMap(([k, l]) => (l.itens || []).map((x) => `- ${k} ${ativTitulo(x)}${x.tempo ? `, ${fmtDur(x.tempo)}` : ""}${x.km && x.tempo && x.tipo !== "bike" ? `, ritmo ${ritmo(x.tempo, x.km * 1000)}/km` : ""}${x.fc ? `, FC ${x.fc}` : ""}`));
      if (a.length) out.push("Corridas, caminhadas e pedaladas registradas pelo print:\n" + a.join("\n")); }
    const cs = comCorridas ? corridas().slice(0, 10) : [];
    if (comCorridas) out.push("Corridas do Strava:\n" + (cs.length ? cs.map((c) => `- ${c.data} ${c.nome}: ${km(c.dist)} km, ${fmtDur(c.tempo)}, ritmo ${ritmo(c.tempo, c.dist)}/km${c.fc ? `, FC ${Math.round(c.fc)}` : ""}`).join("\n") : "- nenhuma sincronizada"));
    return out.join("\n");
  }
  async function coachIA() {
    // Logado com Google: manda o token (se for o dono, o servidor usa o modelo completo). Visitante: vai sem token.
    const token = await tokenSB();
    const mensagens = chatLog.filter((m) => m.txt).map((m) => ({ role: m.me ? "user" : "assistant", content: m.txt }));
    const stop = typing(msgsEl);
    let r;
    try {
      evento("coach", { papel: chatPapel === "nutri" ? "nutri" : "coach" });
      r = await fetch("/api/coach", { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(chatPapel === "nutri" ? { papel: "nutri", mensagens, programa: nutriBase(), contexto: nutriContexto() }
          : { mensagens, programa: programaTexto(), contexto: contextoTexto(!!token && souDono), hoje: hojeKey,
            sensei: (() => { const s = senseiDe(); return { estilo: s.e, genero: s.g }; })(),
            agenda: [...Array(8)].map((_, i) => { try { return tgDia(addDays(hoje, -i)); } catch { return null; } }).filter(Boolean).map(({ data, titulo, descanso, ex }) => ({ data, titulo, descanso, ex })) }) });
    } catch { stop(); return false; }
    if (!r.ok || !r.body) {
      stop();
      const e = await r.json().catch(() => ({}));
      iaOff = true;
      if (e.erro === "limite" && uid && !ehPro()) { evento("pro_limite"); addMsg(msgsEl, `Você usou as perguntas grátis do Sensei hoje. Amanhã elas voltam. Com o <b>Nexus Quest Pro</b> o Sensei não tem limite. <a href="#/pro" class="lnk-pro">Conhecer o Pro ›</a>`, false, chatLog); return false; }
      toast(e.erro === "limite" ? "Você chegou ao limite de perguntas de hoje. Seguimos com respostas prontas. 💪" : "Sensei offline. Usando respostas prontas.");
      return false;
    }
    stop();
    const m = { html: "", me: false, txt: "" };
    chatLog.push(m);
    msgsEl.insertAdjacentHTML("beforeend", bubbleHTML(m));
    const bolha = msgsEl.lastElementChild.querySelector(".bubble");
    const leitor = r.body.getReader(), dec = new TextDecoder();
    let bruto = "";
    for (;;) {
      const { value, done } = await leitor.read();
      if (done) break;
      bruto += dec.decode(value, { stream: true });
      m.txt = bruto.split("\u001eREG")[0];
      m.html = md(m.txt);
      bolha.innerHTML = m.html;
      msgsEl.scrollTop = msgsEl.scrollHeight;
    }
    const iReg = bruto.indexOf("\u001eREG");
    if (iReg >= 0) {
      let regs = []; try { regs = JSON.parse(bruto.slice(iReg + 4)); } catch {}
      const extra = Array.isArray(regs) ? senseiAplicar(regs) : "";
      if (extra) { m.html = md(m.txt) + extra; bolha.innerHTML = m.html; msgsEl.scrollTop = msgsEl.scrollHeight; }
    }
    if (!m.txt.trim()) { m.txt = "Não consegui responder agora. Tente de novo."; m.html = md(m.txt); bolha.innerHTML = m.html; }
    return true;
  }

  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const EX_POR_NOME = [...TODOS_EX].sort((a, b) => b.nome.length - a.nome.length);

  function responder(texto) {
    const t = norm(texto);
    const ex = EX_POR_NOME.find((e) => t.includes(norm(e.nome))) || (t.includes("flex") ? TODOS_EX.find((e) => e.id === "flexao") : null);
    if (ex && DICAS[ex.id]) {
      const [exec, erros] = DICAS[ex.id];
      const q = encodeURIComponent(`${ex.nome} calistenia execução`);
      const prev = anterior(ex.id), rec = recorde(ex.id);
      let html = `<p><b>Execução:</b> ${exec}</p><p><b>Erros:</b> ${erros}</p>`;
      if (prev) html += `<p><b>Seu histórico:</b> no último treino você fez ${prev.total} no total (melhor série: ${prev.best}). Recorde: ${rec}. Tente superar pelo menos 1 repetição na melhor série hoje!</p>`;
      html += `<p>Quer ver na prática? <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener" class="lnk">Veja vídeos de ${esc(ex.nome)} no YouTube</a>.</p>`;
      return { html };
    }
    if (t.includes("evolu") || t.includes("progresso") || t.includes("recorde")) {
      const linhas = TODOS_EX.map((e) => ({ e, h: historico(e.id) })).filter((x) => x.h.length)
        .map(({ e, h }) => {
          const a = h[0].total, b = h[h.length - 1].total;
          const p = a ? Math.round(((b - a) / a) * 100) : 0;
          return `• <b>${esc(e.nome)}</b>: melhor série ${recorde(e.id)}${h.length > 1 ? `, total ${a} → ${b} (${p >= 0 ? "+" : ""}${p}%)` : ""}`;
        });
      if (!linhas.length) return { html: "Ainda não tenho registros seus. Abra o treino de hoje e anote as repetições de cada série — a partir do segundo treino já consigo te mostrar a evolução. 💪", chips: ["Treino de hoje"] };
      return { html: `<p>Sua evolução até agora (${treinosFeitos()} treinos concluídos, sequência de ${sequencia()} dias):</p><p>${linhas.join("<br>")}</p>` };
    }
    if (t.includes("hoje")) {
      const { w, d } = ativoHoje(); const tr = treino(w, d);
      const quando = w === "E" ? "Hoje você escolheu o <b>Treino de emergência</b>" : `Hoje é <b>${DIAS[d]} da Semana ${w + 1} (${PROGRAMA[w].nome})</b>`;
      return { html: `${quando}: <b>${esc(tr.titulo)}</b>.<br>${tr.ex.map((e) => `• ${esc(e.nome)}: ${prescricao(e)}`).join("<br>")}${tr.obs ? `<br><br>${esc(tr.obs)}` : ""}<br><br>Anote cada série no treino. Bora! 🔥` };
    }
    if (t.includes("comec") || t.includes("nivel") || t.includes("qual programa") || t.includes("qual treino") || t.includes("iniciante") || t.includes("proximo programa")) {
      const r = recomendado(S.nivel || "Iniciante");
      return { html: `O caminho natural no Nexus Quest é <b>${esc(caminhoTxt())}</b>.<br>${TRILHA.map((x, i) => `${i + 1}. <b>${esc(x.nome)}</b> (${esc(x.nivel)}): ${esc(x.sobre)}`).join("<br>")}<br><br>${S.nivel ? `Pelo seu nível (${esc(S.nivel)}), comece pelo <b>${esc(r.nome)}</b>.` : `Começando ou voltando? Vá de <b>${esc(TRILHA[0].nome)}</b>.`} Prefere academia? O <b>${esc(HIPER.nome)}</b> monta um treino de musculação só para você. E a <b>${esc(C21.nome)}</b> monta circuitos de calistenia no seu nível. Para trocar: Perfil → Seu programa principal.` };
    }
    if (t.includes("programa") || t.includes("funciona") || t.includes("semana")) {
      return { html: `O <b>${esc(NOME_PROG)}</b> tem ${PROGRAMA.length} semanas: ${PROGRAMA.map((s, i) => `<b>${i + 1}. ${s.nome}</b>`).join(", ")}. Você está na <b>Semana ${Math.max(0, semanaDe(hoje)) + 1}</b>${cicloDe(hoje) > 1 ? ` do ciclo ${cicloDe(hoje)}` : ""}. ${esc(CICLO)} Só aumente a dificuldade quando ficar claramente fácil.` };
    }
    if (/^(oi|ola|e ai|eai|bom dia|boa tarde|boa noite|hey)\b/.test(t)) return { html: `Fala, ${esc(primeiroNome())}! 👋 Bora treinar? Posso te mostrar o treino de hoje ou sua evolução.` };
    if (t.includes("dor") || t.includes("lesao") || t.includes("machuc")) return { html: "Se sentir dor aguda, pare o exercício. Dor articular ou que não passa merece avaliação de um profissional de saúde. Em dias assim, prefira uma variação mais leve (ex.: flexão com joelhos apoiados ou barra australiana)." };
    return { html: "Posso te ajudar com a execução dos exercícios (toque no <b>?</b> ao lado de cada um), mostrar o treino de hoje ou sua evolução. 😉" };
  }

  /* ---------- Onboarding ---------- */
  /* ==========================================================
     Insígnias de calistenia: cada dia do Caminho do Monge vira um benchmark. Conta sozinho quando os treinos de um mesmo dia
     (Calistenia do Coach, Caminho do Monge ou programa de exemplo) somam o que o dia pede. Bronze = valendo versões mais fáceis,
     prata = versões completas, ouro = completas em até o número de séries do programa. A Fera (chefe) cai com as 16.
     ========================================================== */
  // Categorias de movimento pelo nome do exercício. facil = versão mais fácil (vale bronze); seg = medido em segundos; conta = cada série vale 1
  const FCAT = {
    flexao: { re: /flex/, nao: /nordic|parada de mao|handstand|isometric|hold/, facil: /joelho|inclinad|negativ/ },
    diamante: { re: /diamante/ }, pike: { re: /pike/ },
    hspu: { re: /handstand push|flexao na parada|parada de mao com flex|hspu|pike/, facil: /pike/ },
    arqueiro: { re: /flex.*arque|arque.*flex/ },
    unilateral: { re: /flex.*(uma mao|unilateral|one.?arm)|push.?up com uma mao|flex.*arque/, facil: /arque/ },
    pseudo: { re: /pseudo/ },
    barra: { re: /barra|chin.?up|pull.?up/, nao: /escapul|bicep|tricep|joelho|knee|elevac|topo|panturrilha/, facil: /australiana|negativ|isometric|elastico/ },
    remada: { re: /remada|australiana/ },
    agachamento: { re: /agachamento|squat/, nao: /pistol|isometri|cadeirinha/ },
    pistol: { re: /pistol/, facil: /apoio|suporte|assist/ },
    afundo: { re: /afundo|lunge|bulgaro/ },
    abdominal: { re: /abdomina|crunch|sit.?up|canivete|v.?up/, nao: /pendurad/ },
    canivete: { re: /canivete|v.?up|jackknife/ },
    abdPend: { re: /pendurad|hanging|elevacao de (pernas|joelhos) na barra|knee.?raise|leg raise/, facil: /joelho|knee/ },
    pulos: { re: /pulo|polichinelo|jumping|corda|salto|double.?under|single.?under|box jump/ },
    ponte: { re: /ponte|glute bridge|elevacao pelvica/ }, panturrilha: { re: /panturrilha|calf/ },
    lsit: { re: /l.?sit/, seg: true }, dragon: { re: /dragon/ }, hollow: { re: /hollow/, seg: true },
    prancha: { re: /^prancha$|rkc|^plank/, seg: true },
    tiro: { re: /tiro/, conta: true },
  };
  // r: [categoria, total, séries do programa (ouro), mínimo por série]
  const FERA = [
    { k: "f100", nv: 1, nome: "100 Flexões", dia: "100 Flexões", r: [["flexao", 100, 5]] },
    { k: "b50", nv: 1, nome: "50 Barras", dia: "50 Barras", r: [["barra", 50, 5]] },
    { k: "desafio", nv: 1, nome: "Desafio do Monge", dia: "Desafio do Monge", r: [["flexao", 100, 5], ["abdominal", 100, 5], ["agachamento", 100, 5]] },
    { k: "core", nv: 1, nome: "Core de Ferro", dia: "Treino de Core", r: [["abdPend", 100, 5]] },
    { k: "p100", nv: 1, nome: "100 Pulos", dia: "100 Pulos", r: [["pulos", 100, 2]] },
    { k: "empurrar", nv: 2, nome: "Empurrar em Volume", dia: "Treino de Empurrar", r: [["flexao", 180, 12], ["pike", 45, 3], ["diamante", 45, 3]] },
    { k: "pernas", nv: 2, nome: "Pernas em Volume", dia: "Treino de Pernas", r: [["agachamento", 50, 1], ["pistol", 40, 4], ["afundo", 64, 4]] },
    { k: "disciplina", nv: 2, nome: "Disciplina", dia: "Treino de Disciplina", r: [["flexao", 100, 4, 25]] },
    { k: "puxar", nv: 2, nome: "Puxar em Volume", dia: "Treino de Puxar", r: [["barra", 64, 8], ["remada", 54, 6]] },
    { k: "autodisc", nv: 2, nome: "Autodisciplina", dia: "Autodisciplina", r: [["agachamento", 100, 10, 10]] },
    { k: "forca", nv: 3, nome: "Empurrada de Força", dia: "Empurrada de Força", r: [["hspu", 15, 5], ["unilateral", 12, 4], ["pseudo", 15, 3]] },
    { k: "discforca", nv: 3, nome: "Disciplina da Força", dia: "Disciplina da Força", r: [["pistol", 50, 5], ["unilateral", 50, 5], ["canivete", 50, 5]] },
    { k: "tensao", nv: 3, nome: "Core e Tensão", dia: "Core e Tensão Corporal", r: [["lsit", 50, 5], ["dragon", 12, 4], ["abdPend", 20, 4], ["hollow", 60, 3], ["prancha", 40, 4]] },
    { k: "superior", nv: 4, nome: "Supersérie Superior", dia: "Superior · Supersérie", r: [["flexao", 99, 11], ["barra", 30, 6], ["remada", 36, 3]] },
    { k: "inferior", nv: 4, nome: "Triset Inferior", dia: "Inferior · Triset", r: [["agachamento", 120, 6], ["ponte", 60, 3], ["panturrilha", 75, 6], ["afundo", 36, 3]] },
    { k: "tiros", nv: 4, nome: "5 Tiros de 200 m", dia: "Tiro · 5 × 200 m", r: [["tiro", 5, 5]] },
  ];
  const FERA_NV = ["", "Ativação", "Volume", "Densidade", "Vascularização"];
  // Séries de calistenia por dia, a partir das linhas (minhas ou de um membro): { data: [{ nome, v, seg }] }
  // Séries de peso do corpo de um WOD concluído: cada volta (ou cada número do esquema 21-15-9) vira uma série de cada movimento.
  // Movimento com carga, distância, calorias ou tempo fica de fora.
  function cfSeries(det) {
    const out = [], res = det?.res || {};
    for (const [pi, pt] of (det?.wod?.partes || []).entries()) {
      const movs = (pt.movimentos || []).map((m) => { const ok = !(/\d\s*(m|km|cal|s|seg|min)\b|kg/i.test(String(m.reps || "")) || m.carga); return { nome: m.nome, ok, n: ok ? Number(String(m.reps || "").match(/\d+/)?.[0]) || 0 : 0 }; });
      const esq = String(pt.esquema || "").match(/\d+/g)?.map(Number) || [];
      const pontuada = pi === (det.wod.pontuado || 0);
      if (esq.length > 1) { for (const n of esq) for (const m of movs) if (m.ok) out.push({ nome: m.nome, v: m.n || n }); continue; }
      let voltas = pt.rodadas || 1, parcial = 0;
      if (pontuada && (pt.tipo === "amrap" || res.cap) && (res.voltas || res.reps)) { voltas = res.voltas || 0; parcial = res.reps || 0; }
      else if (pt.tipo === "emom" && pt.minutos) voltas = pt.minutos;
      for (let v = 0; v < voltas; v++) for (const m of movs) if (m.n) out.push({ nome: m.nome, v: m.n });
      for (const m of movs) { if (parcial <= 0) break; if (!m.n) continue; const x = Math.min(m.n, parcial); out.push({ nome: m.nome, v: x }); parcial -= x; }
    }
    return out;
  }
  function seriesCaliPorDia(rows) {
    const out = {};
    for (const r of rows) {
      const d = r.detalhes || {}, add = (nome, v, seg) => v > 0 && (out[r.data] ||= []).push({ nome: norm(nome || ""), v, seg });
      if (r.programa === "calistenia") for (const [id, s] of Object.entries(d.sets || {})) { const e = EXI[id]; for (const v of s || []) add(e?.nome || id, Number(v) || 0, e?.un === "s" || e?.un === "min" ? true : e?.un === "tiro" ? "tiro" : false); }
      else if (r.programa === "cf" && r.concluido) for (const x of cfSeries(d)) add(x.nome, x.v, false);
      else if (IA[r.programa] && r.programa !== "hiper") for (const [id, s] of Object.entries(d.sets || {})) {
        const e = IA[r.programa].ci[id]; if (!e) continue; const un = e.med === "s" ? "s" : unDe(r.programa, e);
        for (const x of s || []) if (x && !x.kg) add(e.nome, Number(x.r) || 0, un === "s" || un === "min");
      }
    }
    return out;
  }
  function feraAvalia(ins, series) {
    let tier = 3; // 3 ouro, 2 prata, 1 bronze, 0 nada
    for (const [c, total, nSer, minSer = 0] of ins.r) {
      const C = FCAT[c], da = series.filter((x) => C.re.test(x.nome) && !(C.nao && C.nao.test(x.nome)) && (C.conta ? x.seg === "tiro" : !!C.seg === (x.seg === true)) && (C.conta || x.v >= minSer));
      const val = (x) => (C.conta ? 1 : x.v), cheias = da.filter((x) => !(C.facil && C.facil.test(x.nome)));
      const tudo = soma(da.map(val)), cheio = soma(cheias.map(val));
      const t = cheio >= total ? (cheias.length <= nSer ? 3 : 2) : tudo >= total ? 1 : 0;
      tier = Math.min(tier, t);
      if (!tier) break;
    }
    return tier;
  }
  const TIERS = ["", "bronze", "prata", "ouro"];
  function feraInsignias(rows) {
    const dias = seriesCaliPorDia(rows), ks = Object.keys(dias).sort();
    return FERA.map((ins) => {
      let melhor = 0, em = null;
      for (const k of ks) { const t = feraAvalia(ins, dias[k]); if (t > melhor) { melhor = t; em = k; } if (melhor === 3) break; }
      return { ...ins, tier: melhor, feito: melhor > 0, em };
    });
  }
  // Dia do Caminho do Monge para "Tentar insígnia" (só quando o programa instalado é o Caminho do Monge)
  function feraDiaWD(titulo) {
    if (!/fera/i.test(NOME_PROG)) return null;
    for (let w = 0; w < PROGRAMA.length; w++) { const d = PROGRAMA[w].dias.findIndex((x) => x && x.titulo === titulo); if (d >= 0) return [w, d]; }
    return null;
  }
  function feraHtml(rows, eu) {
    const ins = feraInsignias(rows), n = ins.filter((x) => x.feito).length;
    if (!n && !eu) return "";
    const tile = (x) => { const wd = eu && !x.feito ? feraDiaWD(x.dia) : null;
      return `<div class="ins-it ${x.feito ? `ins-${TIERS[x.tier]}` : "ins-off"}" title="${esc(x.nome)}${x.feito ? ` · ${TIERS[x.tier]} em ${ddmm(x.em)}` : ""}">
        <span class="ins-med">🦁</span><b>${esc(x.nome)}</b><small>${x.feito ? `${TIERS[x.tier][0].toUpperCase() + TIERS[x.tier].slice(1)} · ${ddmm(x.em)}` : esc(x.r.map(([c, t]) => `${t}${FCAT[c].seg ? " s" : ""} ${({ flexao: "flexões", barra: "barras", agachamento: "agach.", abdominal: "abdominais", abdPend: "abd. pendurado", pulos: "pulos", pike: "pike", diamante: "diamante", pistol: "pistols", afundo: "afundos", remada: "remadas", hspu: "HSPU", unilateral: "flexões 1 mão", pseudo: "pseudo planche", canivete: "canivetes", lsit: "L-sit", dragon: "dragon flag", hollow: "hollow", prancha: "prancha", ponte: "pontes", panturrilha: "panturrilhas", tiro: "tiros" })[c]}`).join(" · "))}</small>
        ${wd ? `<a class="ins-try" href="#/treino/${wd[0]}/${wd[1]}">Tentar</a>` : ""}</div>`; };
    return `<div class="ins-box fera-box">
      <div class="fera-capa"><img src="assets/chefes/fera.webp" alt=""><div><span class="ch-bn-k">Insígnias de calistenia</span><b>Caminho do Monge</b><small>${n} de ${FERA.length} conquistadas</small></div></div>
      ${[1, 2, 3, 4].map((nv) => `<div class="sec-head" style="margin-top:12px"><h2>Nível ${nv} · ${FERA_NV[nv]}</h2><span>${ins.filter((x) => x.nv === nv && x.feito).length}/${ins.filter((x) => x.nv === nv).length}</span></div>
        <div class="ins-grid">${ins.filter((x) => x.nv === nv).map(tile).join("")}</div>`).join("")}
      ${eu ? `<p class="note small">Cada dia do Caminho do Monge vira uma insígnia. Ela vem sozinha quando os seus treinos de calistenia de um mesmo dia somam o que o dia pede: <b>bronze</b> valendo versões mais fáceis (flexão de joelhos, barra australiana ou negativa, pistol com apoio), <b>prata</b> com as versões completas e <b>ouro</b> completas em até o número de séries do programa.</p>` : ""}</div>`;
  }

  /* ==========================================================
     Ligas: cada modalidade tem insígnias (bronze, prata, ouro) e um chefe que cai quando todas são conquistadas.
     Cross = Lobo (benchmarks), Calistenia = Fera (dias do Caminho do Monge + recordes), Corrida = Pantera,
     Híbrido = Jacaré, Hipertrofia = Gorila, Insanity = Canguru. Tudo sai das linhas de treino, então vale para o perfil dos membros.
     ========================================================== */
  const tierPor = (v, lim, menor = false) => (menor ? (v > 0 && v < lim[2] ? 3 : v > 0 && v < lim[1] ? 2 : v > 0 && v < lim[0] ? 1 : 0) : v >= lim[2] ? 3 : v >= lim[1] ? 2 : v >= lim[0] ? 1 : 0);
  const fmtKm = (v) => `${String(Math.round(v * 10) / 10).replace(".", ",")} km`;
  const semanaDe_ = (k) => keyOf(mondayOf(parseKey(k)));
  // Maior sequência de semanas seguidas dentro de um conjunto de segundas-feiras
  function semanasSeguidas(segundas) {
    const s = [...new Set(segundas)].sort(); let melhor = 0, atual = 0, prev = null;
    for (const k of s) { atual = prev && diffDays(parseKey(prev), parseKey(k)) === 7 ? atual + 1 : 1; melhor = Math.max(melhor, atual); prev = k; }
    return melhor;
  }
  const corridasLiga = (rows) => rows.filter((r) => r.programa === "corrida").flatMap((r) => (r.detalhes?.itens || []).filter((a) => /corrida|esteira/.test(a.tipo || "") && a.km > 0).map((a) => ({ data: r.data, km: Number(a.km) || 0, tempo: Number(a.tempo) || 0 })));

  // Calistenia: os recordes que antes eram chefes (meta numa série); bronze 60%, prata 80%, ouro 100% da meta
  const RECORDES_CALI = ["goblin", "troll", "gargula", "sentinela", "lich", "espectro"];
  function recordesCali(rows) {
    const dias = seriesCaliPorDia(rows), todas = Object.entries(dias).flatMap(([data, s]) => s.map((x) => ({ ...x, data })));
    return RECORDES.filter((c) => RECORDES_CALI.includes(c.k)).map((c) => {
      const meta = c.meta(), mine = todas.filter((x) => c.re.test(x.nome) && !(c.nao && c.nao.test(x.nome)) && (c.met === "s" ? x.seg === true : x.seg === false));
      let melhor = 0, em = null; for (const x of mine.sort((a, b) => a.data.localeCompare(b.data))) if (x.v > melhor) { melhor = x.v; em = x.data; }
      const tier = tierPor(melhor / meta, [0.6, 0.8, 1]);
      return { k: c.k, nome: c.nome, grupo: "Recordes", ic: c.ic, tier, em: tier ? em : null, pct: Math.min(100, Math.round((melhor / meta) * 100)), det: melhor ? `${fmtMarca(c.met, melhor)} de ${fmtMarca(c.met, meta)}` : c.desc };
    });
  }
  function caliIns(rows) {
    return [...feraInsignias(rows).map((x) => ({ k: x.k, nome: x.nome, grupo: `Nível ${x.nv} · ${FERA_NV[x.nv]}`, ic: "🦁", tier: x.tier, em: x.em, try: x.dia,
      det: x.feito ? "" : x.r.map(([c, t]) => `${t}${FCAT[c].seg ? " s" : ""} ${FERA_ROT[c]}`).join(" · ") })), ...recordesCali(rows)];
  }
  const FERA_ROT = { flexao: "flexões", barra: "barras", agachamento: "agach.", abdominal: "abdominais", abdPend: "abd. pendurado", pulos: "pulos", pike: "pike", diamante: "diamante", pistol: "pistols", afundo: "afundos", remada: "remadas", hspu: "HSPU", unilateral: "flexões 1 mão", pseudo: "pseudo planche", canivete: "canivetes", lsit: "L-sit", dragon: "dragon flag", hollow: "hollow", prancha: "prancha", ponte: "pontes", panturrilha: "panturrilhas", tiro: "tiros" };

  // Cross: os 17 benchmarks
  const crossIns = (rows, g) => insigniasBench(rows, g).map((x) => ({ k: cfNome(x.b.titulo), nome: x.b.titulo, grupo: x.b.cat, ic: x.b.cat === "Heroes" ? "🎖️" : "🏆", tier: x.feito ? { ouro: 3, prata: 2, bronze: 1 }[x.tier] : 0, em: x.em,
    pct: x.carga && x.feito && x.pct != null ? x.pct : undefined, det: x.feito ? `${x.melhor ? x.melhor.txt : "feito"} · ${x.rx ? "RX" : "Scaled"}${x.carga && x.pct != null ? ` · ${x.pct}% da carga RX` : ""}` : x.carga ? "com carga" : "" }));

  // Corrida (Pantera): distâncias, ritmo nos 5 e 10 km, volume do mês, constância e longão
  function corridaIns(rows) {
    const cs = corridasLiga(rows).sort((a, b) => a.data.localeCompare(b.data)), out = [];
    for (const [k, nome, d] of [["d5", "5 km", 5], ["d10", "10 km", 10], ["d15", "15 km", 15], ["d21", "Meia maratona", 21.1], ["d42", "Maratona", 42.2]]) {
      const x = cs.find((c) => c.km >= d * 0.98);
      out.push({ k, nome, grupo: "Distância", ic: "🏁", tier: x ? 3 : 0, em: x?.data || null, det: x ? "" : `correr ${d < 20 ? nome : nome.toLowerCase()} de uma vez` });
    }
    for (const [k, nome, d, lim] of [["r5", "5 km rápido", 5, [2100, 1800, 1500]], ["r10", "10 km rápido", 10, [4200, 3600, 3000]]]) {
      const ts = cs.filter((c) => c.km >= d * 0.98 && c.tempo).map((c) => ({ t: Math.round((c.tempo * d) / c.km), data: c.data })), best = ts.sort((a, b) => a.t - b.t)[0];
      const tier = best ? tierPor(best.t, lim, true) : 0;
      out.push({ k, nome, grupo: "Ritmo", ic: "⚡", tier, em: tier ? best.data : null, det: best ? `melhor: ${mmss(best.t)} · ouro abaixo de ${mmss(lim[2])}` : `bronze abaixo de ${mmss(lim[0])}, ouro abaixo de ${mmss(lim[2])}` });
    }
    const mes = {}; for (const c of cs) mes[c.data.slice(0, 7)] = (mes[c.data.slice(0, 7)] || 0) + c.km;
    const melhorMes = Math.max(0, ...Object.values(mes));
    out.push({ k: "vol", nome: "Volume do mês", grupo: "Constância", ic: "📅", tier: tierPor(melhorMes, [25, 50, 100]), det: melhorMes ? `melhor mês: ${fmtKm(melhorMes)} · ouro com 100 km` : "bronze 25 km, prata 50, ouro 100 num mês" });
    const sem = {}; for (const c of cs) (sem[semanaDe_(c.data)] ||= new Set()).add(c.data);
    const seguidas = semanasSeguidas(Object.entries(sem).filter(([, d]) => d.size >= 3).map(([k]) => k));
    out.push({ k: "const", nome: "3 corridas por semana", grupo: "Constância", ic: "🔁", tier: tierPor(seguidas, [2, 3, 4]), det: `${seguidas} ${seguidas === 1 ? "semana seguida" : "semanas seguidas"} · ouro com 4` });
    const longao = Math.max(0, ...cs.map((c) => c.tempo));
    out.push({ k: "longao", nome: "Longão", grupo: "Constância", ic: "⏳", tier: tierPor(longao, [1800, 2700, 3600]), det: longao ? `maior corrida: ${mmss(longao)} · ouro com 1 hora` : "bronze 30 min, prata 45, ouro 1 hora sem parar" });
    return out;
  }

  // Híbrido (Jacaré): corrida e força juntas
  const FORCA_PROG = ["hiper", "glad", "c21", "calistenia", "cf"];
  function hibridoIns(rows) {
    const feitos = rows.filter((r) => r.concluido), forca = new Set(feitos.filter((r) => FORCA_PROG.includes(r.programa)).map((r) => r.data));
    const corre = new Set([...corridasLiga(rows).map((c) => c.data), ...feitos.filter((r) => r.programa === "run").map((r) => r.data)]);
    const duplo = [...corre].filter((k) => forca.has(k)).sort()[0];
    const sem = {}; for (const k of corre) (sem[semanaDe_(k)] ||= { c: new Set(), f: new Set() }).c.add(k); for (const k of forca) (sem[semanaDe_(k)] ||= { c: new Set(), f: new Set() }).f.add(k);
    const seguidas = semanasSeguidas(Object.entries(sem).filter(([, x]) => x.c.size >= 3 && x.f.size >= 2).map(([k]) => k));
    const sessao = feitos.filter((r) => r.programa === "run" && IA.run).find((r) => { const ids = Object.entries(r.detalhes?.sets || {}).filter(([, s]) => (s || []).some(Boolean)).map(([id]) => IA.run.ci[id]).filter(Boolean);
      return ids.some((e) => unDe("run", e) === "min") && ids.some((e) => unDe("run", e) !== "min"); });
    const murph = feitos.filter((r) => r.programa === "cf" && cfNome(r.detalhes?.wod?.titulo) === "murph").sort((a, b) => a.data.localeCompare(b.data));
    const murphRx = murph.find((r) => r.detalhes?.res?.rx !== false);
    const km = soma(corridasLiga(rows).map((c) => c.km)), nf = feitos.filter((r) => FORCA_PROG.includes(r.programa)).length;
    return [
      { k: "duplo", nome: "Dia duplo", grupo: "Híbrido", ic: "🐊", tier: duplo ? 3 : 0, em: duplo || null, det: duplo ? "" : "corrida e força no mesmo dia" },
      { k: "semana", nome: "Semana híbrida", grupo: "Híbrido", ic: "📆", tier: tierPor(seguidas, [1, 2, 4]), det: `3 corridas + 2 forças na semana · ${seguidas} ${seguidas === 1 ? "seguida" : "seguidas"}, ouro com 4` },
      { k: "sessao", nome: "Sessão híbrida", grupo: "Híbrido", ic: "⚙️", tier: sessao ? 3 : 0, em: sessao?.data || null, det: sessao ? "" : "um treino da Corrida e Híbrido com corrida e força" },
      { k: "murph", nome: "Murph", grupo: "Híbrido", ic: "🎖️", tier: murphRx ? 3 : murph.length ? 2 : 0, em: (murphRx || murph[0])?.data || null, det: murph.length ? (murphRx ? "RX" : "Scaled") : "o benchmark Murph, do Cross" },
      { k: "marca", nome: "Marca híbrida", grupo: "Híbrido", ic: "🏅", tier: Math.min(tierPor(km, [25, 50, 100]), tierPor(nf, [25, 50, 100])), det: `${fmtKm(km)} corridos e ${nf} treinos de força · ouro com 100 + 100` },
    ];
  }

  // Hipertrofia (Gorila): força relativa, clube dos 450, tonelagem, progressão e formatura da Adaptação
  const LIFTS = [["supino", "Supino com o seu peso", /supino reto com barra|bench press/, null, 1], ["agachamento", "Agachamento com 1,5x", /agachamento livre|back squat|front squat/, null, 1.5], ["terra", "Terra com 2x", /levantamento terra|deadlift/, /stiff|romeno|romanian/, 2]];
  function hipertrofiaIns(rows, peso, form, prs = []) {
    const hip = rows.filter((r) => r.programa === "hiper" && IA.hiper);
    const series = hip.flatMap((r) => Object.entries(r.detalhes?.sets || {}).flatMap(([id, s]) => (s || []).filter((x) => x && x.kg > 0).map((x) => ({ data: r.data, id, nome: norm(IA.hiper.ci[id]?.nome || id), kg: x.kg, r: x.r || 0 }))));
    const pc = peso || 75, out = [], bests = [];
    for (const [k, nome, re, nao, mult] of LIFTS) {
      const kgs = [...series.filter((x) => re.test(x.nome) && !(nao && nao.test(x.nome))), ...prs.filter((p) => re.test(norm(p.mov || "")) && !(nao && nao.test(norm(p.mov || ""))))].map((x) => Number(x.kg) || 0);
      const best = Math.max(0, ...kgs), meta = Math.round(pc * mult); bests.push(best);
      out.push({ k, nome, grupo: "Força relativa", ic: "🦍", tier: tierPor(best / meta, [0.6, 0.8, 1]), pct: Math.min(100, Math.round((best / meta) * 100)), det: best ? `${fmtKg(best)} kg de ${meta} kg${peso ? "" : " (peso padrão 75 kg)"}` : `meta: ${meta} kg` });
    }
    const total = soma(bests);
    out.push({ k: "clube", nome: "Clube dos 450", grupo: "Força relativa", ic: "🏋️", tier: tierPor(total, [300, 375, 450]), pct: Math.min(100, Math.round((total / 450) * 100)), det: `supino + agachamento + terra: ${fmtKg(total)} kg` });
    const porTreino = {}, porMes = {};
    for (const x of series) { porTreino[x.data] = (porTreino[x.data] || 0) + x.kg * x.r; porMes[x.data.slice(0, 7)] = (porMes[x.data.slice(0, 7)] || 0) + x.kg * x.r; }
    const tt = Math.max(0, ...Object.values(porTreino)), tm = Math.max(0, ...Object.values(porMes)), ton = (v) => `${String(Math.round(v / 100) / 10).replace(".", ",")} t`;
    out.push({ k: "tonTreino", nome: "Tonelagem num treino", grupo: "Volume", ic: "⚖️", tier: tierPor(tt, [5000, 7500, 10000]), det: tt ? `melhor treino: ${ton(tt)} · ouro com 10 t` : "bronze 5 t, prata 7,5 t, ouro 10 t" });
    out.push({ k: "tonMes", nome: "Tonelagem no mês", grupo: "Volume", ic: "🗓️", tier: tierPor(tm, [50000, 75000, 100000]), det: tm ? `melhor mês: ${ton(tm)} · ouro com 100 t` : "bronze 50 t, prata 75 t, ouro 100 t" });
    // Progressão: semanas seguidas em que algum exercício passou da maior carga que já tinha
    const maxEx = {}, subiu = new Set();
    for (const x of [...series].sort((a, b) => a.data.localeCompare(b.data))) { if (maxEx[x.id] && x.kg > maxEx[x.id]) subiu.add(semanaDe_(x.data)); maxEx[x.id] = Math.max(maxEx[x.id] || 0, x.kg); }
    const sp = semanasSeguidas([...subiu]);
    out.push({ k: "prog", nome: "Sobrecarga progressiva", grupo: "Volume", ic: "📈", tier: tierPor(sp, [2, 3, 4]), det: `${sp} ${sp === 1 ? "semana" : "semanas"} seguidas subindo carga · ouro com 4` });
    out.push({ k: "adapt", nome: "Formatura da Adaptação", grupo: "Volume", ic: "🎓", tier: form?.adaptacao ? 3 : 0, em: form?.adaptacao || null, det: form?.adaptacao ? "" : "as 4 semanas de adaptação da Hipertrofia" });
    return out;
  }

  const LIGAS = [
    { k: "cross", nome: "Cross", chefe: "loba", rot: "Loba", art: "a", banner: "loba", tag: "Chefe do Cross", cor: "#5fb4ff", ins: (rows, o) => crossIns(rows, o.g),
      vis: () => trilha() === "cross" || Object.values(S.cf?.logs || {}).some((l) => l.done) },
    { k: "calistenia", nome: "Calistenia", chefe: "fera", rot: "Fera", art: "a", banner: "fera", tag: "Chefe da calistenia", cor: "#ff6b2c", ins: (rows) => caliIns(rows),
      vis: () => ["calistenia", "hibrido"].includes(trilha()) || Object.keys(S.logs || {}).length > 0 || Object.keys(S.c21?.logs || {}).length > 0 },
    { k: "corrida", nome: "Corrida", chefe: "pantera", rot: "Pantera", art: "a", banner: "pantera", tag: "Chefe da corrida", cor: "#a66bff", ins: (rows) => corridaIns(rows),
      vis: () => ["corrida", "hibrido"].includes(trilha()) || Object.keys(S.corrida?.logs || {}).length > 0 },
    { k: "hibrido", nome: "Híbrido", chefe: "jacare", rot: "Jacaré", art: "o", banner: "jacare", tag: "Chefe do híbrido", cor: "#4ee39b", ins: (rows) => hibridoIns(rows),
      vis: () => ["hibrido", "corrida"].includes(trilha()) || (Object.keys(S.corrida?.logs || {}).length > 0 && Object.keys(S.hiper?.logs || {}).length + Object.keys(S.logs || {}).length > 0) },
    { k: "hipertrofia", nome: "Hipertrofia", chefe: "gorila", rot: "Gorila", art: "o", banner: "gorila", tag: "Chefe da hipertrofia", cor: "#ff8a5b", ins: (rows, o) => hipertrofiaIns(rows, o.peso, o.form, o.prs),
      vis: () => trilha() === "academia" || (trilha() === "hibrido" && forcaHibrido() === "hiper") || Object.keys(S.hiper?.logs || {}).length > 0 },
  ];
  const meuOpts = () => ({ g: sexoArte(), peso: pesoCorpo(), form: formaturas(), prs: S.cf?.prs || [] });
  const TIER_TXT = ["", "Bronze", "Prata", "Ouro"];
  function insTile(x, eu) {
    const wd = eu && !x.tier && x.try ? feraDiaWD(x.try) : null;
    return `<div class="ins-it ${x.tier ? `ins-${TIERS[x.tier]}` : "ins-off"}" title="${esc(x.nome)}">
      <span class="ins-med">${x.ic}</span><b>${esc(x.nome)}</b>
      <small>${x.tier ? `${TIER_TXT[x.tier]}${x.em ? ` · ${ddmm(x.em)}` : ""}` : ""}${x.tier && x.det ? "<br>" : ""}${esc(x.det || (x.tier ? "" : "—"))}</small>
      ${x.pct != null ? `<span class="ins-hp"><i style="width:${x.pct}%"></i></span>` : ""}
      ${wd ? `<a class="ins-try" href="#/treino/${wd[0]}/${wd[1]}">Tentar</a>` : ""}</div>`;
  }
  function ligaHtml(L, rows, eu, o) {
    const ins = L.ins(rows, o), n = ins.filter((x) => x.tier).length;
    if (!n && !eu) return "";
    const grupos = [...new Set(ins.map((x) => x.grupo))];
    return `<div class="ins-box liga-box" style="--liga:${L.cor}">
      <div class="fera-capa liga-capa"><img src="assets/chefes/${L.banner}.webp" alt=""><div><span class="ch-bn-k">Liga ${esc(L.nome)}</span><b>${esc(L.rot)}: ${n} de ${ins.length} insígnias</b><small>${n === ins.length ? "Chefe derrotado! 🏆" : `Conquiste todas para derrotar ${L.art} ${esc(L.rot)}`}</small></div></div>
      ${grupos.map((g) => { const gi = ins.filter((x) => x.grupo === g); return `<div class="sec-head" style="margin-top:12px"><h2>${esc(g)}</h2><span>${gi.filter((x) => x.tier).length}/${gi.length}</span></div>
        <div class="ins-grid">${gi.map((x) => insTile(x, eu)).join("")}</div>`; }).join("")}
    </div>`;
  }
  // Seções das ligas no Perfil (as que fazem sentido para a pessoa) e no perfil de membro (as que têm alguma insígnia)
  function ligasPerfilHtml(rows, eu, o) {
    if (!LIGAS_CHEFES) return "";
    return LIGAS.filter((L) => (eu ? L.vis() || L.ins(rows, o).some((x) => x.tier) : true)).map((L) => ligaHtml(L, rows, eu, o)).join("") +
      (eu ? `<p class="note small">Cada liga tem insígnias de bronze, prata e ouro, e um chefe que cai quando todas são conquistadas, em qualquer faixa. Tudo sai dos seus treinos registrados.</p>` : "");
  }

  /* ==========================================================
     Ranking da semana na guilda: XP ganho de segunda até hoje (zera toda segunda, justo para quem entra depois).
     Conta treinos, recordes, meta da semana, água, desafio da guilda e o desafio de 7 dias. O dos outros sai
     das linhas de treino e do que cada um sincronizou (perfis.config).
     ========================================================== */
  const MOD_DE = (pr) => (/^livre-/.test(pr) ? (pr.slice(6) === "cardio" ? "insanity" : pr.slice(6)) : pr === "extra-cardio" ? "insanity" : pr === "extra-coletivo" ? "cross" : pr === "extra-individual" ? "hibrido" : pr === "cf" ? "cross" : VP[pr] || pr === "xt" ? "insanity" : (pr === "hiper" || pr === "glad") ? "hipertrofia" : pr === "corrida" || pr === "run" ? "corrida" : pr === "calistenia" || pr === "c21" ? "calistenia" : null);
  const LIGA_T = {
    insanity: { nome: "Insanity", rot: "Canguru", img: "assets/chefes/canguru-rosto.webp" },
    cross: { nome: "Cross", rot: "Loba", img: "assets/chefes/loba-rosto.webp" },
    calistenia: { nome: "Calistenia", rot: "Fera", img: "assets/chefes/fera-rosto.webp" },
    corrida: { nome: "Corrida", rot: "Pantera", img: "assets/chefes/pantera-rosto.webp" },
    hipertrofia: { nome: "Hipertrofia", rot: "Gorila", img: "assets/chefes/gorila-rosto.webp" },
    hibrido: { nome: "Híbrido", rot: "Jacaré", img: "assets/chefes/jacare-rosto.webp" },
  };
  const noIntervalo = (rows, a, b) => rows.filter((r) => r.data >= a && r.data <= b);
  // Data em que o app abriu para todos: quem treinou antes ganhou o bônus de veterano
  const INICIO_ABERTO = "2026-11-23";
  function xpSemanaDe(id) {
    const seg = semanaAtual(), eu = id === uid, cfg = eu ? { meta: metaSemana(), ...d7Meu() } : pfDe(id)?.config || {};
    const meta = Number(cfg.meta) || 6, rows = linhasDe(id);
    const agua = aguaDe(id).filter((a) => a.data >= seg && a.ml && a.meta);
    const desafios = (G.feitos || []).filter((f) => f.usuario_id === id && f.feito_em && keyOf(new Date(f.feito_em)) >= seg).length;
    return Math.max(0, xpDe(rows, agua, desafios, meta) - xpDe(rows.filter((r) => r.data < seg), [], 0, meta) + d7XpDesde(cfg, seg));
  }
  function rankingSemanaHtml() {
    const lista = G.membros.map((id) => ({ id, xp: xpSemanaDe(id) })).sort((a, b) => b.xp - a.xp);
    const fim = addDays(mondayOf(hoje), 6), faltam = diffDays(hoje, fim);
    const q = LIGAS_CHEFES && chefes().find((c) => c.k === "sr-q");
    return `<div class="section tp-box">
      <div class="tp-head"><span class="tp-ic">⚡</span><div><span class="tp-k">Ranking da semana</span><b>XP de segunda até hoje</b><small>${faltam ? `zera em ${faltam} ${faltam === 1 ? "dia" : "dias"} (segunda)` : "último dia: zera amanhã"}</small></div></div>
      ${q ? `<a class="tp-srq" href="#/chefes"><img src="${q.img}" alt=""><span><b>Sr. Q · desafios da guilda</b><span class="ch-hp"><i style="width:${q.hp}%"></i></span></span><em>${q.melhor}/8</em></a>` : ""}
      <ol class="tp-rank">${lista.map((x, i) => `<li class="${x.id === uid ? "eu" : ""}" data-membro="${x.id}" role="link" tabindex="0"><span class="tp-pos">${i + 1}º</span>${avatar(G.perfis[x.id], 32)}<span class="tp-nome"><b>${esc((G.perfis[x.id]?.nome || "Atleta").split(" ")[0])}${x.id === uid ? " (você)" : ""}</b><small>${esc(cfgNivel(x.id)?.nivel_xp ? `Nível ${cfgNivel(x.id).nivel_xp}` : "")}</small></span><strong>${x.xp}<small> XP</small></strong></li>`).join("")}</ol>
      <details class="xp-regras"><summary>Como funciona</summary><ul class="note small">
        <li>Vale o XP ganho na semana: treinos, recordes, meta da semana batida, água, desafio da guilda e os desafios de 7 dias, ${esc(Object.values(D7).map((D) => D.nome).join(" e "))} (cada dia fechado na semana, + bônus se completar os 7).</li>
        <li>Refazer um desafio de 7 dias depois da primeira vez não rende XP de novo, mas os dias da primeira conclusão ainda contam na semana em que caírem.</li>
        <li>Zera toda segunda, então quem chegou agora disputa de igual para igual.</li>
        <li>O XP de cada pessoa atualiza quando ela abre o app.</li></ul></details>
    </div>`;
  }
  // Contexto para o Coach: ranking da semana, Sr. Q, desafio da guilda e desafio de 7 dias
  function semanaContexto() {
    const out = [];
    if (uid && G.membros?.length) { const l = G.membros.map((id) => ({ id, xp: xpSemanaDe(id) })).sort((a, b) => b.xp - a.xp), i = l.findIndex((x) => x.id === uid);
      if (i >= 0) out.push(`Ranking da semana da guilda (XP de segunda até hoje): ${i + 1}º de ${l.length} com ${l[i].xp} XP${i > 0 ? `, ${l[i - 1].xp - l[i].xp} XP atrás de quem está na frente` : ""}.`); }
    const q = LIGAS_CHEFES && chefes().find((c) => c.k === "sr-q"), d = uid && desafioDaSemana();
    if (q) out.push(`Sr. Q (chefe dos desafios da guilda): ${q.melhor}/8 desafios cumpridos.${d ? ` Desafio desta semana: "${d.titulo}" (${(G.feitos || []).some((f) => f.desafio_id === d.id && f.usuario_id === uid) ? "já cumprido" : `ainda não cumprido, ${faltaDesafio(d)}`}).` : ""}`);
    out.push(d7Contexto());
    out.push("Quando fizer sentido, dê 1 ou 2 dicas concretas tiradas daqui (desafio pendente, o que falta no desafio de 7 dias). Sem inventar números que não estão aqui.");
    return out.filter(Boolean).join("\n");
  }
  // Card da home: desafio de 7 dias e o chefe da modalidade principal
  function semanaHome() {
    const liga = estiloAtual().liga;
    const bk = liga === "insanity" ? (VP.insanity && (principal() === "insanity" || !VP.insanity60) ? "shaunt-cc" : "shaunt-ft") : liga ? LIGAS.find((L) => L.k === liga)?.chefe : null;
    const boss = LIGAS_CHEFES && bk && chefes().find((c) => c.k === bk);
    const bossHtml = boss ? `<a class="tp-srq tp-boss" href="#/chefes"><img src="${boss.img}" alt=""><span><b>${esc(boss.nome)}${boss.derrotado ? " · derrotado!" : ""}</b><span class="ch-hp"><i style="width:${boss.hp}%"></i></span></span><em>HP ${boss.hp}%</em></a>` : "";
    const d7 = d7Home();
    return d7 || bossHtml ? `<div class="tp-home-wrap">${d7}${bossHtml}</div>` : "";
  }

  /* ==========================================================
     Desafios de 7 dias (dinâmicas curtas, no lugar da temporada). O primeiro é o Desafio do Goblin:
     Taverna (dias 1-2), Dungeon (3-5) e Arena (6-7), onde o chefe final é o Goblin da Taverna. Um dia por data: as missões do dia
     cumpridas fecham o dia e o próximo abre amanhã. Dá para chamar alguém da guilda para a dupla:
     quem completar os 7 dias primeiro vence. S.d7 = execução atual (d.k diz qual desafio); a primeira conclusão
     de cada um fica arquivada (o Goblin em S.d7Feito, os seguintes em S.d7FeitoK[k]) e o XP vale uma vez.
     O Desafio do Kobold é a continuação: só aparece depois de concluir o do Goblin (requer).
     ========================================================== */
  const D7 = {
    recruta: { nome: "Desafio do Goblin", sub: "7 dias · sem academia", titulo: "Recruta Forjado", bonus: 100, maxRot: "flexões",
      chefe: { nome: "Goblin da Taverna", ic: "👺", img: "assets/chefes/jornada/goblin-taverna-rosto.webp" },
      fases: [
        { nome: "Taverna", dias: [1, 2], xp: 30, itens: [["flex", "💪", "20 flexões"], ["agach", "🦵", "30 agachamentos"], ["prancha", "🧱", "30 s de prancha"]],
          vol: { flex: { reps: 20 }, agach: { reps: 30 }, prancha: { s: 30 } } },
        { nome: "Dungeon", dias: [3, 4, 5], xp: 45, itens: [["flex", "💪", "3×12 flexões"], ["agach", "🦵", "3×20 agachamentos"], ["abd", "🔥", "3×10 abdominais"], ["prancha", "🧱", "45 s de prancha"]],
          vol: { flex: { reps: 36 }, agach: { reps: 60 }, prancha: { s: 45 } } },
        { nome: "Arena", dias: [6, 7], xp: 60, chefe: true, itens: [["max", "💪", "Flexões seguidas (máx.)", true], ["agach", "🦵", "100 agachamentos no total"], ["prancha", "🧱", "1 min de prancha"]],
          vol: { agach: { reps: 100 }, prancha: { s: 60 } } },
      ] },
    kobold: { nome: "Desafio do Kobold", sub: "7 dias · sem academia · mais pesado", titulo: "Caçador de Kobolds", bonus: 150, requer: "recruta",
      capa: "assets/chefes/jornada/kobold.webp", maxNome: "burpee", maxRot: "burpees",
      chefe: { nome: "Kobold", ic: "🦎", img: "assets/chefes/jornada/kobold-rosto.webp" },
      fases: [
        { nome: "Mina", dias: [1, 2], xp: 40, itens: [["flex", "💪", "30 flexões"], ["agach", "🦵", "50 agachamentos"], ["burpee", "🔥", "10 burpees"], ["prancha", "🧱", "45 s de prancha"]],
          vol: { flex: { reps: 30 }, agach: { reps: 50 }, burpee: { reps: 10 }, prancha: { s: 45 } } },
        { nome: "Túneis", dias: [3, 4, 5], xp: 55, itens: [["flex", "💪", "4×12 flexões"], ["agach", "🦵", "4×20 agachamentos"], ["burpee", "🔥", "3×10 burpees"], ["prancha", "🧱", "1 min de prancha"]],
          vol: { flex: { reps: 48 }, agach: { reps: 80 }, burpee: { reps: 30 }, prancha: { s: 60 } } },
        { nome: "Covil", dias: [6, 7], xp: 75, chefe: true, itens: [["max", "🔥", "Burpees seguidos (máx.)", true], ["agach", "🦵", "150 agachamentos no total"], ["flex", "💪", "50 flexões no total"], ["prancha", "🧱", "90 s de prancha"]],
          vol: { agach: { reps: 150 }, flex: { reps: 50 }, prancha: { s: 90 } } },
      ] },
    troll: { nome: "Desafio do Troll da Ponte", sub: "7 dias · sem academia · níveis 11 a 15", titulo: "Guardião da Ponte", bonus: 200, requer: "kobold", nivelMin: 11,
      capa: "assets/chefes/jornada/troll-ponte.svg", maxNome: "burpee", maxRot: "burpees",
      chefe: { nome: "Troll da Ponte", ic: "🧌", img: "assets/chefes/jornada/troll-ponte-rosto.svg" },
      fases: [
        { nome: "Margem", dias: [1, 2], xp: 50, itens: [["flex", "💪", "40 flexões"], ["agach", "🦵", "60 agachamentos"], ["burpee", "🔥", "15 burpees"], ["prancha", "🧱", "1 min de prancha"]],
          vol: { flex: { reps: 40 }, agach: { reps: 60 }, burpee: { reps: 15 }, prancha: { s: 60 } } },
        { nome: "Travessia", dias: [3, 4, 5], xp: 70, itens: [["flex", "💪", "5×12 flexões"], ["agach", "🦵", "5×20 agachamentos"], ["burpee", "🔥", "4×10 burpees"], ["prancha", "🧱", "75 s de prancha"]],
          vol: { flex: { reps: 60 }, agach: { reps: 100 }, burpee: { reps: 40 }, prancha: { s: 75 } } },
        { nome: "Ponte", dias: [6, 7], xp: 90, chefe: true, itens: [["max", "🔥", "Burpees seguidos (máx.)", true], ["agach", "🦵", "200 agachamentos no total"], ["flex", "💪", "60 flexões no total"], ["prancha", "🧱", "2 min de prancha"]],
          vol: { agach: { reps: 200 }, flex: { reps: 60 }, prancha: { s: 120 } } },
      ] },
  };
  for (const [k, D] of Object.entries(D7)) D.k = k;
  const d7Def = (d) => D7[d?.k] || D7.recruta;
  // Primeira conclusão de um desafio (c = meu estado ou o config sincronizado de outra pessoa)
  const d7Concluido = (k, c = S) => (k === "recruta" ? c?.d7Feito : c?.d7FeitoK?.[k]) || null;
  // A execução atual já terminou? Além do estado local (fim / 7 dias), vale a conclusão
  // arquivada/sincronizada da conta (d7Feito/d7FeitoK, restaurados do servidor): se o
  // aparelho ficou com a run velha sem fim e com 6 dias, o card não pode voltar a cobrar
  // o dia 7. A guarda por ini/fim preserva uma repetição nova do mesmo desafio.
  const d7RunConcluida = () => {
    if (!S.d7) return false;
    if (S.d7.fim || d7Feitos(S.d7) >= 7) return true;
    const f = d7Concluido(d7Def(S.d7).k);
    return !!(f && (!f.ini || !S.d7.ini || f.ini === S.d7.ini || (f.fim && f.fim >= S.d7.ini)));
  };
  // Trava do desafio: pré-requisito concluído e, quando houver, nível mínimo (Troll da Ponte: níveis 11 a 15)
  const d7Bloqueio = (k) => { const D = D7[k]; if (!D) return "Desafio indisponível.";
    if (D.requer && !d7Concluido(D.requer)) return `Conclua o ${D7[D.requer].nome} para liberar.`;
    if (D.nivelMin && meuNivel().nivel < D.nivelMin) return `Nível ${D.nivelMin} necessário — você está no nível ${meuNivel().nivel}. Suba de nível para enfrentar o ${D.chefe.nome}.`;
    return ""; };
  const d7Liberado = (k) => !d7Bloqueio(k);
  // O desafio a oferecer quando não há um em andamento: o primeiro com pré-requisito cumprido e
  // ainda não concluído (mesmo travado por nível, para mostrar a trava), ou o último
  const d7Proximo = () => { const l = Object.values(D7).filter((D) => !D.requer || d7Concluido(D.requer)); return l.find((D) => !d7Concluido(D.k)) || l[l.length - 1]; };
  const d7Seguinte = (k) => Object.values(D7).find((D) => D.requer === k) || null;
  // Título mais alto conquistado (o último desafio concluído na ordem)
  const d7TituloDe = (c) => { const D = [...Object.values(D7)].reverse().find((x) => d7Concluido(x.k, c)); return D ? D.titulo : ""; };
  const d7ChefeIc = (D, cls = "d7-ch-img") => (D.chefe.img ? `<img class="${cls}" src="${D.chefe.img}" alt="">` : D.chefe.ic);
  const d7Fase = (n, D = d7Def(S.d7)) => D.fases.find((f) => f.dias.includes(n));
  const d7Teto = (D) => D.fases.reduce((t, f) => t + f.xp * f.dias.length, D.bonus);
  const d7Feitos = (d) => (d?.dias || []).filter((x) => x?.em).length;
  // Run do desafio (d7 ativo ou d7Feito arquivado) para somar XP por dia
  function d7FeitoRun(f) {
    if (!f?.ini) return null;
    if (Array.isArray(f.dias) && f.dias.some((x) => x?.em)) return { k: f.k, ini: f.ini, fim: f.fim, dias: f.dias };
    if (!f.fim) return null;
    const dias = [];
    for (let i = 0; i < 7; i++) dias.push({ em: keyOf(addDays(parseKey(f.ini), i)) });
    return { k: f.k, ini: f.ini, fim: f.fim, dias };
  }
  function d7XpDeRun(run, D, desde = "0000") {
    if (!run || !D || !Array.isArray(run.dias)) return 0;
    // Cada dia fechado precisa de data própria, em sequência e a partir do início (um dia por dia, como no app)
    let xp = 0, ok = 0, ult = String(run.ini || "0000");
    for (let i = 0; i < Math.min(7, run.dias.length); i++) {
      const em = run.dias[i]?.em; if (!em) break;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(em) || em < ult || (i && em === ult)) break;
      ult = em; ok++; if (em >= desde) xp += d7Fase(i + 1, D).xp;
    }
    if (run.fim && run.fim >= desde && ok === 7) xp += D.bonus;
    return Math.min(d7Teto(D), xp);
  }
  // XP de uma pessoa nos desafios desde uma data (c = { d7, d7Feito, d7FeitoK }, o meu ou o sincronizado de outra pessoa).
  // Cada desafio soma o seu: a execução atual, se for dele, e a primeira conclusão arquivada.
  function d7XpDesde(c, desde = "0000") {
    return soma(Object.values(D7).map((D) => d7XpUm(D, c?.d7 && d7Def(c.d7) === D ? c.d7 : null, d7Concluido(D.k, c), desde)));
  }
  function d7XpUm(D, d, f, desde = "0000") {
    if (!d && !f) return 0;
    const teto = d7Teto(D), xpSalvo = () => Math.min(teto, Number(f?.xp) || 0);
    if (f && d && d.ini === f.ini) {
      const run = d.dias?.some((x) => x?.em) ? d : d7FeitoRun(f);
      return run ? d7XpDeRun(run, D, desde) : 0;
    }
    if (f && d && d.ini !== f.ini) return desde === "0000" ? xpSalvo() : (d7XpDeRun(d7FeitoRun(f), D, desde) || 0);
    if (f && !d) return desde === "0000" ? xpSalvo() : (d7XpDeRun(d7FeitoRun(f), D, desde) || 0);
    if (d) return d7XpDeRun(d, D, desde);
    return 0;
  }
  const d7Meu = () => ({ d7: S.d7, d7Feito: S.d7Feito, d7FeitoK: S.d7FeitoK });
  const d7Xp = () => d7XpDesde(d7Meu());
  // Todas as execuções com dias fechados: a atual e as conclusões arquivadas (sem repetir a mesma execução)
  function d7Runs() {
    const out = [], d = S.d7 && !S.d7.espera ? S.d7 : null;
    if (d) out.push({ D: d7Def(d), run: d });
    for (const D of Object.values(D7)) {
      const f = d7Concluido(D.k);
      if (f?.dias?.some((x) => x?.em) && !(d && d7Def(d) === D && d.ini === f.ini)) out.push({ D, run: { k: D.k, ini: f.ini, dias: f.dias } });
    }
    return out;
  }
  // Dia que está valendo: o fechado hoje (para mostrar "volte amanhã") ou o próximo
  function d7Estado(d = S.d7) {
    if (!d) return null;
    const n = d7Feitos(d), hojeOk = d.dias.some((x) => x?.em === hojeKey);
    const dia = d.fim ? 7 : hojeOk ? n : n + 1;
    return { n, hojeOk, dia, fase: d7Fase(dia, d7Def(d)), reg: d.dias[dia - 1] || {}, fim: d.fim };
  }
  const d7Nome = (id) => esc((pfDe(id)?.nome || "Atleta").split(" ")[0]);
  const pfDe = (id) => G.perfis[id] || G.perfisT?.[id] || CL.perfis[id] || null;
  // Todo mundo dos minhas guildas, menos eu
  const d7Ids = () => [...new Set([...(G.todosMembros || []).map((m) => m.usuario_id), ...(G.membros || [])])].filter((id) => id !== uid);
  const d7Cfg = (id) => pfDe(id)?.config || {};
  // Aviso para a dupla (Telegram e push, pelo servidor); falha em silêncio
  async function d7Avisar(para, tipo, n, desafio = d7Def(S.d7).nome) {
    try { const tk = await tokenSB(); if (tk && para) fetch("/api/dupla", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tk}` }, body: JSON.stringify({ para, tipo, n, desafio }) }).catch(() => {}); } catch {}
  }
  // Desafio de um convite que chegou (o da execução de quem convidou) e se eu já posso aceitar
  const d7DoConvite = (id) => d7Def(d7Cfg(id).d7);
  const d7BloqueioConvite = (id) => d7Bloqueio(d7DoConvite(id).k);
  // Pop-up do convite de dupla ao abrir o app (uma vez por abertura, até a pessoa responder)
  function d7PopupConvite() {
    if (!uid || document.getElementById("dupla-pop") || location.hash.startsWith("#/recruta")) return;
    const id = d7Convites().find((x) => { try { return sessionStorage.getItem(`nexus-quest-pop-${x}-${d7Cfg(x).d7?.convidou}`) !== "1"; } catch { return true; } });
    if (!id) { cgPopupConvite(); return; }
    try { sessionStorage.setItem(`nexus-quest-pop-${id}-${d7Cfg(id).d7?.convidou}`, "1"); } catch {}
    const D = d7DoConvite(id), trava = d7Ocupado() ? "Termine o seu desafio atual para aceitar." : d7BloqueioConvite(id), dl = document.createElement("dialog");
    dl.id = "dupla-pop"; dl.className = "dupla-pop";
    dl.innerHTML = `<div class="dp-arte"><img src="${A("dupla-desafio.webp")}" alt=""><span class="dp-av">${avatar(pfDe(id), 64)}</span></div>
      <div class="dp-txt"><span class="qz-kicker">⚔️ Desafio em dupla</span>
        <h2>${d7Nome(id)} te desafiou!</h2>
        <p>${esc(D.nome)}: ${esc(D.sub)}. Vocês começam juntos hoje e quem completar os 7 dias primeiro vence.</p>
        ${trava ? `<p class="note small">${esc(trava)}</p><div class="dp-acoes"><button class="btn btn-blue" data-dp-fechar>Entendi</button></div>`
          : `<div class="dp-acoes"><button class="btn btn-blue" data-d7-aceitar="${id}" data-dp-ir>Aceitar ⚔️</button><button class="btn btn-outline" data-d7-recusar="${id}" data-dp-fechar>Agora não</button></div>`}
        <button type="button" class="lnk-btn" data-dp-fechar>Ver depois</button>
        ${avisosLigados() || !pushOk() ? "" : `<button type="button" class="lnk-btn dp-avisos" data-avisos-ligar>🔔 Me avisar no celular nos próximos desafios</button>`}
      </div>`;
    document.body.appendChild(dl);
    dl.addEventListener("click", (e) => {
      if (e.target === dl || e.target.closest("[data-dp-fechar]")) { setTimeout(() => dl.remove(), 0); dl.close(); }
      else if (e.target.closest("[data-dp-ir]")) { setTimeout(() => { dl.close(); dl.remove(); location.hash = "#/recruta"; }, 0); }
    });
    dl.addEventListener("cancel", () => setTimeout(() => dl.remove(), 0));
    dl.showModal();
  }
  // Convites que chegaram para mim: alguém da guilda me marcou e está esperando
  function d7Convites() {
    if (!uid || !G.membros) return [];
    return d7Ids().filter((id) => { const o = d7Cfg(id).d7; return id !== uid && o?.espera && o.dupla === uid && !o.fim && S.d7Recusa?.[id] !== o.convidou && !(S.d7?.dupla === id && !S.d7.espera && S.d7.ini >= o.convidou); });
  }
  const d7Ocupado = () => !!(S.d7 && !S.d7.fim && (d7Feitos(S.d7) > 0 || S.d7.espera));
  /* ---------- Desafiar a guilda ----------
     Além da dupla (um contra um, mesmo desafio), dá para desafiar uma ou mais pessoas
     da guilda para o desafio de 7 dias que está disponível PARA CADA UMA (pré-requisito
     concluído, nível mínimo e não estar em outro desafio). Quem aceita começa o desafio
     dela hoje, sozinha; quem desafiou acompanha o estado (aguardando/aceito/recusado/
     expirado/concluído). Convites moram no config sincronizado, igual à dupla:
     S.cgEnviados = [{ para, k, em }] no perfil de quem desafia e
     S.cgResp = { "<de>:<em>": { r: "aceito"|"recusado", em } } no de quem recebe.
     O aviso no celular vai pelo /api/dupla (push + Telegram), que confere no servidor
     a disponibilidade dela e barra duplicado ativo; sem push, o convite aparece no app
     (card na home, badge na aba Guilda, pop-up ao abrir). Convite vale 7 dias. */
  const CG_VALIDADE = 7, CG_MAX = 10;
  const cgExpirado = (em) => !d7DataOk(em) || keyOf(addDays(parseKey(em), CG_VALIDADE)) < hojeKey;
  // Desafio disponível para uma pessoa, pelo config sincronizado dela (mesma regra do servidor)
  function cgDisponivel(c = {}) {
    const d = c?.d7;
    if (d && !d.fim && d7Feitos(d) < 7) { const atual = d7Def(d);
      return { k: null, motivo: d.espera ? "convite de dupla pendente" : `já está no ${atual.nome} · dia ${Math.min(7, d7Feitos(d) + 1)} de 7` }; }
    const prox = Object.values(D7).find((x) => (!x.requer || d7Concluido(x.requer, c)) && !d7Concluido(x.k, c));
    if (!prox) return { k: null, motivo: "já concluiu todos os desafios 🏆" };
    if (prox.nivelMin && (Number(c?.nivel_xp) || 1) < prox.nivelMin)
      return { k: null, motivo: `${prox.nome} pede nível ${prox.nivelMin} · está no nível ${Number(c?.nivel_xp) || 1}` };
    return { k: prox.k, D: prox };
  }
  // Meu convite ainda aguardando resposta desta pessoa (não dá para desafiar de novo)
  const cgMeuPendente = (id) => (S.cgEnviados || []).find((x) => x.para === id && D7[x.k] && !cgExpirado(x.em) && !d7Cfg(id).cgResp?.[`${uid}:${x.em}`]);
  // Convites que chegaram para mim e ainda esperam resposta
  function cgRecebidos() {
    if (!uid) return [];
    return d7Ids().flatMap((de) => (d7Cfg(de).cgEnviados || [])
      .filter((x) => x?.para === uid && D7[x.k] && !cgExpirado(x.em) && !S.cgResp?.[`${de}:${x.em}`]
        && !(S.d7 && (S.d7.k || "recruta") === x.k && S.d7.ini && S.d7.ini >= x.em))
      .map((x) => ({ de, k: x.k, em: x.em })));
  }
  const cgPendentesN = () => { try { return cgRecebidos().length + d7Convites().length; } catch { return 0; } };
  // Estado de um convite que eu enviei (resposta dela ou ela já ter começado/concluído)
  function cgEstado(x) {
    const resp = d7Cfg(x.para).cgResp?.[`${uid}:${x.em}`]?.r;
    if (resp === "aceito" || resp === "recusado") return resp;
    const d = d7Cfg(x.para).d7;
    if (d && (d.k || "recruta") === x.k && d.ini && d.ini >= x.em) return d.fim || d7Feitos(d) >= 7 ? "concluido" : "aceito";
    return cgExpirado(x.em) ? "expirado" : "aguardando";
  }
  const CG_ESTADO = { aguardando: "⏳ aguardando resposta", aceito: "⚔️ aceitou", recusado: "recusou", expirado: "expirado", concluido: "🏆 concluiu" };
  // Aviso pelo servidor (push + Telegram); devolve a resposta para saber se chegou no celular
  async function cgAvisar(para, tipo, k) {
    try {
      const tk = await tokenSB(); if (!tk) return null;
      const r = await fetch("/api/dupla", { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${tk}` }, body: JSON.stringify({ para, tipo, k, desafio: D7[k]?.nome }) });
      return { status: r.status, corpo: await r.json().catch(() => ({})) };
    } catch { return null; }
  }
  const CG_SEL = new Set();
  let cgEnviando = false;
  // Desafia cada pessoa selecionada para o desafio disponível dela. O servidor confere
  // disponibilidade e duplicado antes de notificar; só registra o convite que ele aceitou.
  async function cgEnviar(ids) {
    if (cgEnviando || !uid) return;
    const alvos = [...new Set(ids)].filter((id) => id !== uid && d7Ids().includes(id)).slice(0, CG_MAX);
    if (!alvos.length) return;
    cgEnviando = true; render();
    let enviados = 0, noCelular = 0; const falhas = [];
    for (const id of alvos) {
      const nome = (pfDe(id)?.nome || "Atleta").split(" ")[0], disp = cgDisponivel(d7Cfg(id));
      if (!disp.k) { falhas.push(`${nome}: ${disp.motivo}`); continue; }
      if (cgMeuPendente(id)) { falhas.push(`${nome}: já tem convite seu aguardando`); continue; }
      const r = await cgAvisar(id, "desafio", disp.k);
      if (r?.status === 200 && r.corpo?.ok) {
        S.cgEnviados = [...(S.cgEnviados || []), { para: id, k: disp.k, em: hojeKey }];
        enviados++; if (r.corpo.push > 0 || r.corpo.telegram) noCelular++;
      } else if (r?.corpo?.erro === "duplicado") falhas.push(`${nome}: já tem convite seu aguardando`);
      else if (r?.corpo?.erro === "indisponivel") falhas.push(`${nome}: ${r.corpo.motivo || "desafio indisponível agora"}`);
      else if (r?.corpo?.erro === "limite") falhas.push(`${nome}: limite de avisos de hoje`);
      else falhas.push(`${nome}: não consegui enviar agora`);
    }
    if (enviados) {
      const corte = keyOf(addDays(hoje, -60));
      S.cgEnviados = S.cgEnviados.filter((x) => x.em >= corte).slice(-40);
      save(); await sincronizar().catch(() => {});
      autoPost(`cg:${hojeKey}:${alvos.join(",")}`, `⚔️ Desafiei ${alvos.map((id) => (pfDe(id)?.nome || "").split(" ")[0]).join(", ")} para o desafio de 7 dias da guilda!`);
    }
    cgEnviando = false; CG_SEL.clear();
    toast(enviados
      ? `Desafio enviado para ${enviados} ${enviados === 1 ? "pessoa" : "pessoas"} ⚔️ ${noCelular ? `${noCelular} avisada(s) no celular; o resto vê no app.` : "O convite aparece no app quando abrirem."}${falhas.length ? ` Não foi: ${falhas.join("; ")}.` : ""}`
      : `Nenhum desafio enviado. ${falhas.join("; ")}.`, 5200);
    if (location.hash !== "#/grupo/desafiar") location.hash = "#/grupo/desafiar"; else render();
  }
  // Aceitar começa o desafio hoje (sozinho, XP pelas regras de sempre); recusar só registra
  function cgResponder(de, em, k, aceitou) {
    const D = D7[k]; if (!D || !uid) return;
    if (aceitou) {
      if (d7Ocupado()) { toast("Termine o seu desafio atual para aceitar."); return; }
      const bl = d7Bloqueio(k); if (bl) { toast(`🔒 ${bl}`); return; }
    }
    S.cgResp = { ...(S.cgResp || {}), [`${de}:${em}`]: { r: aceitou ? "aceito" : "recusado", em: hojeKey } };
    if (aceitou) S.d7 = d7Novo({ k });
    save(); sincronizar().catch(() => {});
    cgAvisar(de, aceitou ? "desafio_aceitou" : "desafio_recusou", k);
    if (aceitou) { toast(`⚔️ Desafio aceito! ${D.nome} começa hoje.`); location.hash = "#/recruta"; }
    render();
  }
  const cgRecebidoHtml = (cv) => {
    const D = D7[cv.k], trava = d7Ocupado() ? "Termine o seu desafio atual para aceitar." : d7Bloqueio(cv.k);
    const ref = `${cv.de}|${cv.em}|${cv.k}`;
    return `<div class="d7-dupla d7-convite"><span class="qz-kicker">⚔️ Você foi desafiado</span>
      <div class="d7-cv-top">${avatar(pfDe(cv.de), 44)}<p><b>${d7Nome(cv.de)}</b> te desafiou para o <b>${esc(D.nome)}</b> (${esc(D.sub)}). Aceitando, você começa hoje: uma missão por dia, 7 dias.</p></div>
      ${trava ? `<p class="note small">${esc(trava)}</p><div class="row2"><button class="btn btn-outline" data-cg-recusar="${ref}">Agora não</button></div>`
        : `<div class="row2"><button class="btn btn-blue" data-cg-aceitar="${ref}">Aceitar ⚔️</button><button class="btn btn-outline" data-cg-recusar="${ref}">Agora não</button></div>`}</div>`;
  };
  // Pop-up do convite da guilda ao abrir o app (uma vez por abertura, até responder)
  function cgPopupConvite() {
    if (!uid || document.getElementById("dupla-pop") || location.hash.startsWith("#/recruta") || location.hash.startsWith("#/grupo/desafiar")) return;
    const cv = cgRecebidos().find((x) => { try { return sessionStorage.getItem(`nexus-quest-pop-cg-${x.de}-${x.em}`) !== "1"; } catch { return true; } });
    if (!cv) return;
    try { sessionStorage.setItem(`nexus-quest-pop-cg-${cv.de}-${cv.em}`, "1"); } catch {}
    const D = D7[cv.k], trava = d7Ocupado() ? "Termine o seu desafio atual para aceitar." : d7Bloqueio(cv.k), ref = `${cv.de}|${cv.em}|${cv.k}`, dl = document.createElement("dialog");
    dl.id = "dupla-pop"; dl.className = "dupla-pop";
    dl.innerHTML = `<div class="dp-arte"><img src="${A("dupla-desafio.webp")}" alt=""><span class="dp-av">${avatar(pfDe(cv.de), 64)}</span></div>
      <div class="dp-txt"><span class="qz-kicker">⚔️ Desafio da guilda</span>
        <h2>${d7Nome(cv.de)} te desafiou!</h2>
        <p>${esc(D.nome)}: ${esc(D.sub)}. Uma missão por dia, sem equipamento. Aceitando, você começa hoje.</p>
        ${trava ? `<p class="note small">${esc(trava)}</p><div class="dp-acoes"><button class="btn btn-blue" data-dp-fechar>Entendi</button></div>`
          : `<div class="dp-acoes"><button class="btn btn-blue" data-cg-aceitar="${ref}" data-dp-fechar>Aceitar ⚔️</button><button class="btn btn-outline" data-cg-recusar="${ref}" data-dp-fechar>Agora não</button></div>`}
        <button type="button" class="lnk-btn" data-dp-fechar>Ver depois</button>
        ${avisosLigados() || !pushOk() ? "" : `<button type="button" class="lnk-btn dp-avisos" data-avisos-ligar>🔔 Me avisar no celular nos próximos desafios</button>`}
      </div>`;
    document.body.appendChild(dl);
    dl.addEventListener("click", (e) => { if (e.target === dl || e.target.closest("[data-dp-fechar]")) { setTimeout(() => dl.remove(), 0); dl.close(); } });
    dl.addEventListener("cancel", () => setTimeout(() => dl.remove(), 0));
    dl.showModal();
  }
  // Card na Taverna (aba Guilda): entrada visível da função + badge de convites recebidos
  function cgCardGuilda() {
    const rec = cgRecebidos().length, agu = (S.cgEnviados || []).filter((x) => cgEstado(x) === "aguardando").length;
    return `<a class="ac-card ac-prox tav-missao cg-card" href="#/grupo/desafiar">
      <span class="tav-poster"><b>⚔️</b><small>DESAFIO</small></span>
      <div><p class="ac-k dourado">Desafiar a guilda</p><b>Chame a galera pro boss</b><small>${rec ? `${rec} convite(s) esperando sua resposta` : agu ? `${agu} convite(s) seu(s) aguardando resposta` : "Escolha uma ou mais pessoas: cada uma recebe o desafio dela"}</small></div>
      ${rec ? `<i class="tav-bdg cg-bdg">${rec > 9 ? "9+" : rec}</i>` : ""}
      <span class="btn btn-blue ac-prox-btn">Desafiar</span></a>`;
  }
  // Botão no perfil de quem está na guilda: desafia para o desafio disponível dela
  function cgBotaoMembro(id, nome1) {
    const pend = cgMeuPendente(id);
    if (pend) return `<p class="note small mb-desafiar-nota">⏳ Você já desafiou ${nome1} no ${esc(D7[pend.k].nome)} em ${ddmm(pend.em)} — aguardando resposta.</p>`;
    const disp = cgDisponivel(d7Cfg(id));
    if (!disp.k) return `<p class="note small mb-desafiar-nota">⚔️ ${esc(nome1)}: ${esc(disp.motivo)} — sem desafio para lançar agora.</p>`;
    return `<button class="btn btn-blue mb-desafiar" data-cg-desafiar="${id}" ${cgEnviando ? "disabled" : ""}>⚔️ Desafiar ${nome1} no ${esc(disp.D.nome)}</button>`;
  }
  // Tela de desafiar: recebidos, seleção múltipla e acompanhamento dos enviados
  function telaDesafiarGuilda() {
    if (uid && (!G.grupos || Date.now() - G.carregadoEm > 30000)) carregarGrupos(true);
    const recebidos = cgRecebidos(), ids = d7Ids();
    const linhas = ids.map((id) => ({ id, disp: cgDisponivel(d7Cfg(id)), pend: cgMeuPendente(id) }))
      .sort((a, b) => (!!b.disp.k && !b.pend) - (!!a.disp.k && !a.pend) || String(pfDe(a.id)?.nome || "").localeCompare(String(pfDe(b.id)?.nome || "")))
      .map(({ id, disp, pend }) => { const pode = !!disp.k && !pend, sel = CG_SEL.has(id);
        return `<label class="cg-linha${pode ? "" : " off"}${sel ? " sel" : ""}">
          <input type="checkbox" data-cg-sel="${id}" ${sel ? "checked" : ""} ${pode ? "" : "disabled"} aria-label="Desafiar ${esc(pfDe(id)?.nome || "Atleta")}">
          ${avatar(pfDe(id), 36)}
          <span class="cg-nm"><b>${esc(pfDe(id)?.nome || "Atleta")}</b><small>${pend ? `⏳ convite enviado em ${ddmm(pend.em)} · aguardando resposta` : disp.k ? `⚔️ ${esc(disp.D.nome)} · ${esc(disp.D.sub)}` : esc(disp.motivo)}</small></span>
          ${disp.k && !pend ? `<span class="cg-chefe">${d7ChefeIc(disp.D, "d7-fase-img")}</span>` : ""}
        </label>`; }).join("");
    const enviados = [...(S.cgEnviados || [])].reverse().slice(0, 15);
    const enviadosHtml = enviados.length ? `<div class="tav-quadro"><p class="tav-q-k">Convites que você enviou</p>
      <ul class="cg-enviados">${enviados.map((x) => `<li>${avatar(pfDe(x.para), 32)}<span><b>${esc((pfDe(x.para)?.nome || "Atleta").split(" ")[0])}</b><small>${esc(D7[x.k]?.nome || "Desafio")} · ${ddmm(x.em)}</small></span><em>${CG_ESTADO[cgEstado(x)]}</em></li>`).join("")}</ul></div>` : "";
    return `<section class="screen has-toolbar acamp tav tav-pg">${tavHead("⚔️ Desafiar a guilda")}
      ${recebidos.map(cgRecebidoHtml).join("")}
      <div class="tav-quadro">
        <p class="tav-q-k">Quem vai encarar o boss?</p>
        <p class="note small">Marque uma ou mais pessoas. Cada uma recebe o desafio de 7 dias que está disponível <b>para ela</b> e é avisada no celular (notificação ou Telegram, se tiver ligado) e no app. O convite vale ${CG_VALIDADE} dias.</p>
        ${ids.length ? `<div class="cg-lista">${linhas}</div>
        <button class="btn btn-blue fc-btn grande" data-cg-enviar ${CG_SEL.size && !cgEnviando ? "" : "disabled"}>${cgEnviando ? "Enviando…" : CG_SEL.size ? `⚔️ Desafiar ${CG_SEL.size} ${CG_SEL.size === 1 ? "pessoa" : "pessoas"}` : "Marque quem você quer desafiar"}</button>
        ${avisosCard()}`
        : `<p class="note">Sua guilda ainda só tem você. Convide a galera para a guilda e depois lance o desafio.</p>`}
      </div>
      ${enviadosHtml}
    </section>`;
  }
  document.addEventListener("change", (e) => {
    const cb = e.target.closest?.("[data-cg-sel]"); if (!cb) return;
    if (cb.checked && CG_SEL.size >= CG_MAX) { cb.checked = false; toast(`No máximo ${CG_MAX} pessoas por vez.`); return; }
    CG_SEL[cb.checked ? "add" : "delete"](cb.dataset.cgSel); render();
  });
  document.addEventListener("click", (e) => {
    const um = e.target.closest?.("[data-cg-desafiar]"); if (um) { cgEnviar([um.dataset.cgDesafiar]); return; }
    if (e.target.closest?.("[data-cg-enviar]")) { cgEnviar([...CG_SEL]); return; }
    const ac = e.target.closest?.("[data-cg-aceitar]"), rc = e.target.closest?.("[data-cg-recusar]");
    const ref = (ac || rc)?.dataset[ac ? "cgAceitar" : "cgRecusar"];
    if (ref) { const [de, em, k] = ref.split("|"); cgResponder(de, em, k, !!ac); }
  });

  // Quem convidou: quando a dupla aceita (ou recusa), a largada (ou o cancelamento) chega pelo perfil dela
  function d7SyncDupla() {
    const d = S.d7; if (!d?.espera || !d.dupla || !pfDe(d.dupla)) return;
    const c = d7Cfg(d.dupla), o = c.d7;
    if (o && o.dupla === uid && !o.espera && o.ini && o.ini >= d.convidou) { d.ini = o.ini; delete d.espera; save(); setTimeout(() => toast(`🤝 ${(pfDe(d.dupla)?.nome || "").split(" ")[0]} aceitou! O desafio de vocês começou.`), 300); }
    else if (c.d7Recusa?.[uid] === d.convidou) { const nome = (pfDe(d.dupla)?.nome || "").split(" ")[0]; S.d7 = null; save(); setTimeout(() => toast(`${nome} não pode agora. Chame outra pessoa ou comece sozinho.`, 4000), 300); }
  }
  // Dupla: o progresso da outra pessoa vem do que ela sincronizou (perfis.config.d7)
  function d7Dupla() {
    const d = S.d7, id = d?.dupla; if (!id || d.espera) return null;
    const o = d7Cfg(id).d7, dela = o && o.dupla === uid && o.ini === d.ini ? o : null;
    const eu = d.fim, ela = dela?.fim;
    const venc = eu && ela ? (eu < ela ? "eu" : ela < eu ? "ela" : "empate") : eu ? "eu" : ela ? "ela" : null;
    return { id, n: dela ? d7Feitos(dela) : 0, junto: !!dela, venc };
  }
  function d7Home() {
    d7SyncDupla();
    const cv = d7Convites()[0];
    if (cv) return `<a class="tp-home d7-home d7-conv" href="#/recruta"><span class="d7-ic">⚔️</span><span><b>${d7Nome(cv)} te chamou</b><small>${esc(d7DoConvite(cv).nome)} em dupla · toque para responder</small></span><strong class="d7-go">Ver ›</strong></a>`;
    const cg = cgRecebidos()[0];
    if (cg) return `<a class="tp-home d7-home d7-conv" href="#/recruta"><span class="d7-ic">⚔️</span><span><b>${d7Nome(cg.de)} te desafiou</b><small>${esc(D7[cg.k].nome)} · toque para responder</small></span><strong class="d7-go">Ver ›</strong></a>`;
    const e0 = d7Estado(), prox = d7Proximo();
    // Concluiu e o próximo desafio foi liberado: a home passa a oferecer o próximo
    const novo = d7RunConcluida() && prox !== d7Def(S.d7) && !d7Concluido(prox.k);
    const D = novo || !S.d7 ? prox : d7Def(S.d7), e = novo ? null : e0;
    if (novo) { const bl = d7Bloqueio(D.k); return `<a class="tp-home d7-home" href="#/recruta"><span class="d7-ic">${bl ? "🔒" : d7ChefeIc(D, "d7-fase-img")}</span><span><b>${esc(D.nome)}</b><small>${bl ? esc(bl) : `Desbloqueado · ${esc(D.sub)}`}</small></span><strong class="d7-go">${bl ? "Ver" : "Começar"} ›</strong></a>`; }
    if (e?.fim && S.d7.fim < keyOf(addDays(hoje, -7))) return "";
    const du = d7Dupla();
    const txt = !e ? `${D.sub} · sozinho ou em dupla` : S.d7.espera ? `Esperando ${d7Nome(S.d7.dupla)} aceitar` : e.fim ? `Concluído! Título: ${D.titulo}` : e.hojeOk ? `Dia ${e.dia} feito ✓ · o dia ${e.dia + 1} abre amanhã` : `Dia ${e.dia} de 7 · ${e.fase.nome}${du ? ` · ${d7Nome(du.id)} ${du.n}/7` : ""}`;
    return `<a class="tp-home d7-home" href="#/recruta"><span class="d7-ic">${e?.fim ? "🎖️" : S.d7?.espera ? "⏳" : d7ChefeIc(D, "d7-fase-img")}</span><span><b>${esc(D.nome)}</b><small>${esc(txt)}</small></span>${e && !S.d7.espera ? `<strong>${e.n}<small>/7</small></strong>` : `<strong class="d7-go">${e ? "Ver" : "Começar"} ›</strong>`}</a>${e && !S.d7.espera && !e.fim ? btnOntem("d7") : ""}`;
  }
  function d7Contexto() {
    const e = d7Estado(), D = S.d7 ? d7Def(S.d7) : d7Proximo(), du = d7Dupla();
    if (!e) return `${D.nome} (${D.sub}): ainda não começou. Dá para sugerir quando a pessoa quiser algo curto e sem equipamento, sozinha ou em dupla com alguém da guilda.`;
    if (S.d7.espera) return `${D.nome}: esperando ${(pfDe(S.d7.dupla)?.nome || "a dupla").split(" ")[0]} aceitar o convite.`;
    if (e.fim) { const p = d7Proximo(), bl = p !== D ? d7Bloqueio(p.k) : ""; return `${D.nome}: concluído em ${ddmm(S.d7.fim)}, título ${D.titulo}.${p !== D && !d7Concluido(p.k) ? (bl ? ` O ${p.nome} ainda está travado: ${bl}` : ` O ${p.nome} (${p.sub}) já está liberado e ainda não começou.`) : ""}`; }
    return `${D.nome}: dia ${e.dia} de 7 (${e.fase.nome})${du ? `, em dupla com ${(pfDe(du.id)?.nome || "").split(" ")[0]} (${du.n}/7)` : ""}${e.hojeOk ? ", o de hoje já foi feito" : `; missões de hoje: ${e.fase.itens.map((x) => x[2]).join(", ")}`}.`;
  }
  // Chips de quem dá para chamar, separados por guilda quando a pessoa tem mais de um (cada um aparece uma vez)
  const d7Chips = (attr) => {
    const chip = (id) => `<button class="chip" ${attr}="${id}">${avatar(pfDe(id), 22)} ${d7Nome(id)}</button>`;
    const gs = G.grupos || [];
    if (gs.length < 2) return `<div class="chips">${d7Ids().map(chip).join("")}</div>`;
    const vistos = new Set();
    return gs.map((g) => { const ids = (G.todosMembros || []).filter((m) => m.grupo_id === g.id && m.usuario_id !== uid && !vistos.has(m.usuario_id)).map((m) => (vistos.add(m.usuario_id), m.usuario_id));
      return ids.length ? `<p class="d7-grupo">${esc(g.nome)}</p><div class="chips">${ids.map(chip).join("")}</div>` : ""; }).join("");
  };
  telas.recruta = () => {
    setToolbar(null);
    if (uid && (!G.grupos || Date.now() - G.carregadoEm > 30000)) carregarGrupos(true);
    d7SyncDupla();
    // Run concluída (inclusive só pela conclusão sincronizada, sem fim local) com próximo
    // liberado: a tela é a do próximo desafio, não a do concluído — igual ao card da home.
    const prox = d7Proximo(), novo = d7RunConcluida() && prox !== d7Def(S.d7) && !d7Concluido(prox.k);
    const D = novo || !S.d7 ? prox : d7Def(S.d7), e = novo ? null : d7Estado(), du = novo ? null : d7Dupla(), temGrupo = uid && d7Ids().length > 0, convites = d7Convites();
    const capa = `<div class="d7-capa"><img src="${D.capa || cartaClasse("recruta")}" alt=""><div><span class="qz-kicker">Missão especial</span><h1 class="fc-h1">${esc(D.nome)}</h1><p class="d7-sub">${esc(D.sub)}</p></div></div>`;
    const ativo = e && !S.d7.espera;
    const trilhaFases = `<ol class="d7-fases">${D.fases.map((f) => `<li class="${ativo && f.dias.includes(e.dia) && !e.fim ? "on" : ativo && (e.fim || f.dias[f.dias.length - 1] < e.dia || (f.dias.includes(e.dia) && e.hojeOk && e.dia === f.dias[f.dias.length - 1])) ? "ok" : ""}"><b>Dias ${f.dias[0]}–${f.dias[f.dias.length - 1]}</b><span>${f.chefe ? "⚔️ " : ""}${esc(f.nome)}</span><small>+${f.xp} XP/dia</small></li>`).join("")}</ol>`;
    const conviteHtml = cgRecebidos().map(cgRecebidoHtml).join("") + convites.map((id) => `<div class="d7-dupla d7-convite"><span class="qz-kicker">Convite para dupla</span>
      <div class="d7-cv-top">${avatar(pfDe(id), 44)}<p><b>${d7Nome(id)}</b> te chamou para o ${esc(d7DoConvite(id).nome)}. Vocês começam juntos hoje e quem completar os 7 dias primeiro vence.</p></div>
      ${d7Ocupado() || d7BloqueioConvite(id) ? `<p class="note small">${esc(d7Ocupado() ? "Termine o seu desafio atual para aceitar." : d7BloqueioConvite(id))}</p>` : `<div class="row2"><button class="btn btn-blue" data-d7-aceitar="${id}">Aceitar ⚔️</button><button class="btn btn-outline" data-d7-recusar="${id}">Agora não</button></div>`}</div>`).join("");
    const volta = `<header class="fc-head"><a href="#/home" class="qz-voltar">← voltar</a></header>`;
    const bloqueio = !e ? d7Bloqueio(D.k) : "";
    if (!e) return `<section class="screen quiz d7-tela">${volta}${capa}${conviteHtml}${trilhaFases}
      <p class="d7-txt">Uma missão por dia, sem equipamento. Fechou as missões do dia, o próximo abre amanhã. Nos dias 6 e 7 você enfrenta o <b>${esc(D.chefe.nome)}</b>. Completou os 7 dias: <b>+${D.bonus} XP</b> e o título <b>${esc(D.titulo)}</b>.</p>
      ${bloqueio ? `<p class="note">🔒 ${esc(bloqueio)}</p>` : `<button class="btn btn-blue fc-btn grande" data-d7-comecar="${D.k}">Começar sozinho 🎯</button>`}
      ${!bloqueio && temGrupo ? `<div class="d7-dupla"><span class="qz-kicker">Ou desafie alguém ${(G.grupos || []).length > 1 ? "dos suas guildas" : "da guilda"}</span><p class="note small">A pessoa recebe o convite no app (e no Telegram ou notificação, se tiver ligado). Vocês largam juntos no dia em que ela aceitar.</p>${d7Chips("data-d7-convidar")}</div>` : uid ? "" : `<p class="note small">Entre com uma conta e participe de uma guilda para desafiar um amigo.</p>`}</section>`;
    if (S.d7.espera) return `<section class="screen quiz d7-tela">${volta}${capa}${conviteHtml}${trilhaFases}
      <div class="d7-dupla d7-espera"><span class="qz-kicker">Convite enviado</span><div class="d7-cv-top">${avatar(pfDe(S.d7.dupla), 44)}<p>Esperando <b>${d7Nome(S.d7.dupla)}</b> aceitar. Vocês começam juntos no dia do aceite.</p></div>
        <button class="lnk-btn" data-d7-cancelar>Cancelar convite</button></div></section>`;
    const f = e.fase, reg = e.reg, hp = f.chefe ? (e.fim ? 0 : S.d7.dias[5]?.em ? 50 : 100) : null;
    // Câmera anti-roubo (MediaPipe, só dono por enquanto): rep só conta com amplitude
    // completa validada; ao bater a meta o item fecha sozinho (reg.cam guarda a prova).
    const camBtn = (k, meta) => S.dono && !travaItem(k) ? `<a href="pose-poc.html?boss=${D.k}&dia=${e.dia}&item=${k}&meta=${meta}" style="flex:none;padding:8px 10px;border-radius:10px;background:#2f6bff;color:#fff;font-weight:700;font-size:.82rem" title="Validar com a câmera: só conta rep com amplitude completa">📷 Validar</a>` : "";
    const travaItem = (k) => e.hojeOk || e.fim || (k === "max" ? reg.max > 0 : !!reg.ok?.[k]);
    const camSelo = (k, meta) => { const c = reg.cam?.[k]; if (!c) return "";
      return c.fechou ? `<br><small>📷 validado pela câmera${c.recusadas ? ` · ${c.recusadas} rep(s) roubada(s) recusada(s)` : ""}</small>`
        : `<br><small>📷 ${c.reps || 0}${meta ? `/${meta}` : ""} validado(s) — continua de onde parou</small>`; };
    const itens = f.itens.map(([k, ic, nome, num]) => { const ok = num ? reg.max > 0 : !!reg.ok?.[k], trava = e.hojeOk || e.fim;
      const meta = num ? 0 : (f.vol?.[k]?.reps || f.vol?.[k]?.s || 0);
      const cam = ["flex", "agach", "burpee", "prancha"].includes(k) || num ? camBtn(k, meta) : "";
      return num ? `<div class="d7-item${ok ? " on" : ""}"><span class="d7-ck">${ok ? "✓" : ic}</span><span class="d7-nm">${esc(nome)}${camSelo(k, meta)}</span>${trava ? `<b>${reg.max || 0}</b>` : `<input type="number" inputmode="numeric" min="1" max="300" class="d7-num" data-d7-max placeholder="reps" value="${reg.max || ""}"><button class="btn btn-outline d7-ok" data-d7-max-ok>OK</button>${cam}`}</div>`
        : `<div class="d7-item${ok ? " on" : ""}"><button data-d7-item="${k}" ${trava ? "disabled" : ""} style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left;color:inherit;font:inherit"><span class="d7-ck">${ok ? "✓" : ic}</span><span class="d7-nm">${esc(nome)}${camSelo(k, meta)}</span></button>${cam}</div>`; }).join("");
    // Voltou da câmera com todos os itens fechados: o dia fecha hoje (a câmera é de hoje,
    // sem perguntar hoje/ontem). Uma vez por abertura da tela.
    if (S.dono && !e.hojeOk && !e.fim && f.itens.every(([k, , , num]) => num ? reg.max > 0 : reg.ok?.[k]) && f.itens.some(([k]) => reg.cam?.[k]?.fechou))
      setTimeout(() => { const e2 = d7Estado(); if (e2 && !e2.hojeOk && !e2.fim && e2.dia === e.dia) d7FecharEm(hojeKey, e.dia); }, 350);
    const recMax = Math.max(0, ...S.d7.dias.map((x) => x?.max || 0)), feitoD = d7Concluido(D.k), seg = d7Seguinte(D.k);
    const segBl = seg ? d7Bloqueio(seg.k) : "";
    const proxBtn = e.fim && seg ? `<div class="d7-prox">${seg.chefe.img ? `<img src="${seg.chefe.img}" alt="">` : `<span class="d7-ic">${segBl ? "🔒" : seg.chefe.ic}</span>`}<div><span class="qz-kicker">${segBl ? "Próximo desafio" : "Próximo desafio desbloqueado"}</span><b>${esc(seg.nome)}</b><small>${segBl ? esc(segBl) : `${esc(seg.sub)} · +${seg.bonus} XP de bônus e o título ${esc(seg.titulo)}`}</small></div></div>
      ${segBl ? "" : `<button class="btn btn-blue fc-btn grande" data-d7-comecar="${seg.k}">Enfrentar o ${esc(seg.chefe.nome)} ⚔️</button>`}` : "";
    const duplaHtml = du ? `<div class="d7-dupla"><span class="qz-kicker">Sua dupla</span>
        <div class="d7-vs"><div><b>Você</b><span class="d7-bar"><i style="width:${Math.round((e.n / 7) * 100)}%"></i></span><small>${e.n}/7${e.hojeOk && !e.fim ? " · hoje ✓" : ""}</small></div>
          <a href="#/grupo/membro/${du.id}"><b>${d7Nome(du.id)}</b><span class="d7-bar"><i style="width:${Math.round((du.n / 7) * 100)}%"></i></span><small>${du.junto ? `${du.n}/7` : "atualiza quando abrir o app"}</small></a></div>
        ${du.venc ? `<p class="d7-venc">${du.venc === "eu" ? "🏆 Você completou primeiro!" : du.venc === "ela" ? `🏆 ${d7Nome(du.id)} completou primeiro` : "🤝 Empate: completaram no mesmo dia"}</p>` : `<p class="note small">Quem completar os 7 dias primeiro vence. Cada dia que um fecha, o outro recebe um aviso.</p>`}</div>`
      : temGrupo && !e.fim && e.n === 0 && !e.hojeOk ? `<div class="d7-dupla"><span class="qz-kicker">Chamar uma dupla</span><p class="note small">Ainda dá tempo: chame alguém e vocês largam juntos no dia do aceite.</p>${d7Chips("data-d7-convidar")}</div>` : "";
    return `<section class="screen quiz d7-tela">${volta}${capa}${conviteHtml}${temGrupo ? avisosCard() : ""}${trilhaFases}
      ${e.fim ? `<div class="d7-fim"><span>🎖️</span><b>${esc(D.titulo)}</b><small>7 dias concluídos em ${ddmm(S.d7.fim)}${feitoD && feitoD.ini !== S.d7.ini ? " · refeito sem XP" : ` · +${d7XpUm(D, S.d7, feitoD)} XP`}</small></div>`
        : `<div class="d7-dia"><div class="sec-head"><h2>Dia ${e.dia} · ${esc(f.nome)}</h2><span>+${f.xp} XP</span></div>
        ${f.chefe ? `<div class="d7-chefe"><span class="d7-ch-ic">${d7ChefeIc(D)}</span><div><b>${esc(D.chefe.nome)}</b><span class="ch-hp"><i style="width:${hp}%"></i></span><small>HP ${hp}% · cada dia de chefe tira metade${recMax ? ` · seu recorde: ${recMax} ${D.maxRot}` : ""}</small></div></div>` : ""}
        <div class="d7-itens">${itens}</div>
        ${e.hojeOk ? `<p class="d7-txt">Missão de hoje cumprida ✓ O dia ${e.dia + 1} abre amanhã.</p>` : `<p class="note small">Toque em cada missão quando terminar. Fechou todas, o dia conta.</p>${btnOntem("d7")}`}</div>`}
      ${duplaHtml}
      ${proxBtn}
      ${e.fim ? `<button class="btn ${proxBtn ? "btn-outline" : "btn-blue"} fc-btn" data-d7-novo>Fazer o ${esc(D.nome)} de novo${feitoD ? " (sem XP)" : ""}</button>` : ""}
    </section>`;
  };
  function d7Fechar() {
    const e = d7Estado(), d = S.d7, f = e.fase, reg = d.dias[e.dia - 1] || {};
    const pronto = f.itens.every(([k, , , num]) => (num ? reg.max > 0 : reg.ok?.[k]));
    if (!pronto || e.hojeOk || e.fim) return;
    perguntarQuandoTreino((k) => d7FecharEm(k, e.dia));
  }
  function d7FecharEm(k, dia) {
    const d = S.d7, reg = d.dias[dia - 1] || {};
    const ant = (d.dias || []).slice(0, dia - 1).map((x) => x?.em).filter(Boolean).sort().pop();
    if (k === ontemKey && ant && ant >= ontemKey) { toast(`O dia anterior já fechou ontem (${ddmm(ontemKey)}); este só pode ser de hoje.`); perguntarQuandoTreino((k2) => d7FecharEm(k2, dia)); return; }
    reg.em = k; if (k === ontemKey) reg.retro = true; else delete reg.retro;
    d.dias[dia - 1] = reg; evento("recruta_dia", { dia });
    if (dia === 1 && (!d.ini || k < d.ini)) d.ini = k;
    const D = d7Def(d), e = { dia };
    if (dia === 7) {
      d.fim = k;
      const f0 = d7Concluido(D.k), dias = d.dias.map((x) => (x ? { ...x } : {}));
      const novo = { k: D.k, ini: d.ini, fim: k, xp: d7XpUm(D, d, null), dias };
      if (!f0) { if (D.k === "recruta") S.d7Feito = novo; else S.d7FeitoK = { ...(S.d7FeitoK || {}), [D.k]: novo }; }
      else if (!f0.dias?.length && d.ini === f0.ini) f0.dias = dias;
    }
    save(); conferirXp(false, `${D.nome} · dia ${e.dia}`);
    hpRegistrarTreinos(); registrarMissoes();
    if (uid) { sincronizar(); if (typeof incSincronizar === "function" && IG.lista) incSincronizar(); }
    const du = d7Dupla();
    if (du) d7Avisar(du.id, e.dia === 7 ? (du.venc === "eu" ? "venceu" : "dia") : e.dia === 6 ? "reta" : "dia", e.dia);
    const seqD7 = () => { toast(k === ontemKey ? `Dia ${dia} lançado ontem (${ddmm(ontemKey)}) ✓ o próximo já abre hoje` : `Treino concluído! 🔥 ${sequencia()} ${sequencia() === 1 ? "dia" : "dias"} seguidos`); if (k === hojeKey) convidarPost(); };
    if (e.dia === 7) {
      autoPost(`d7fim:${d.ini}`, du?.venc === "eu" ? `🏆 Completei o ${D.nome} antes da minha dupla, ${(pfDe(du.id)?.nome || "").split(" ")[0]}! Agora sou ${D.titulo}.` : `🎖️ Completei o ${D.nome}: 7 dias sem academia! Agora sou ${D.titulo}.`);
      setTimeout(seqD7, 300);
      setTimeout(() => dlgGami(`<div class="gami-crest ch-crest">${D.chefe.img ? `<img src="${D.chefe.img}" alt="">` : "🎖️"}</div><p class="gami-k">${esc(D.chefe.nome)} derrotado</p><h2>${esc(D.titulo)}</h2><p class="note">Você completou os 7 dias do ${esc(D.nome)}.${du?.venc === "eu" ? ` E chegou antes de ${d7Nome(du.id)}! 🏆` : ""}</p>`), 1500);
    } else if (e.dia === 6) { setTimeout(() => toast(`${D.chefe.ic} ${D.chefe.nome} perdeu metade da vida! ${k === ontemKey ? "O golpe final já pode ser hoje." : "Amanhã é o golpe final."}`), 1600); setTimeout(seqD7, 1700); }
    else seqD7();
    render();
  }
  const d7Novo = (extra = {}) => ({ k: "recruta", ini: hojeKey, dias: [], dupla: null, fim: null, ...extra });
  document.addEventListener("click", (ev) => {
    const t = ev.target, b = (sel) => t.closest(sel);
    const nome = (id) => (pfDe(id)?.nome || "").split(" ")[0];
    const cm = b("[data-d7-comecar]");
    if (cm || b("[data-d7-novo]")) {
      const k = cm ? cm.dataset.d7Comecar : d7Def(S.d7).k;
      if (!D7[k]) return; const bl = d7Bloqueio(k); if (bl && cm) { toast(`🔒 ${bl}`); return; }
      S.d7 = d7Novo({ k }); save(); render(); scrollTo(0, 0); return; }
    const cv = b("[data-d7-convidar]");
    if (cv) { const id = cv.dataset.d7Convidar, D = S.d7 && !d7RunConcluida() ? d7Def(S.d7) : d7Proximo(); const bl = d7Bloqueio(D.k); if (bl) { toast(`🔒 ${bl}`); return; } S.d7 = d7Novo({ k: D.k, ini: null, dupla: id, espera: true, convidou: hojeKey }); save(); if (location.hash !== "#/recruta") location.hash = "#/recruta"; else render(); scrollTo(0, 0);
      d7Avisar(id, "convite"); autoPost(`d7conv:${hojeKey}:${id}`, `⚔️ Desafiei ${nome(id)} para o ${D.nome}: quem completar os 7 dias primeiro vence!`);
      toast(`Convite enviado para ${nome(id)}!`); return; }
    if (b("[data-d7-cancelar]") && S.d7?.espera) { S.d7 = null; save(); render(); return; }
    const ac = b("[data-d7-aceitar]");
    if (ac && !d7Ocupado()) { const id = ac.dataset.d7Aceitar, D = d7DoConvite(id);
      if (d7BloqueioConvite(id)) { toast(d7BloqueioConvite(id)); return; }
      S.d7 = d7Novo({ k: D.k, dupla: id }); save(); render(); scrollTo(0, 0);
      d7Avisar(id, "aceitou"); autoPost(`d7dupla:${hojeKey}:${id}`, `🤝 Aceitei o desafio de ${nome(id)}: ${D.nome} em dupla, começando hoje!`); toast("Dupla formada! Começa hoje."); return; }
    const rc = b("[data-d7-recusar]");
    if (rc) { const id = rc.dataset.d7Recusar; S.d7Recusa = { ...(S.d7Recusa || {}), [id]: d7Cfg(id).d7?.convidou || hojeKey }; save(); render(); d7Avisar(id, "recusou", 1, d7DoConvite(id).nome); return; }
    const it = b("[data-d7-item]");
    if (it && S.d7 && !S.d7.espera) { const e = d7Estado(); if (e.hojeOk || e.fim) return; const reg = S.d7.dias[e.dia - 1] || (S.d7.dias[e.dia - 1] = {}); reg.ok = { ...(reg.ok || {}), [it.dataset.d7Item]: !reg.ok?.[it.dataset.d7Item] }; save(); d7Fechar(); render(); return; }
    if (b("[data-d7-max-ok]") && S.d7 && !S.d7.espera) { const v = Math.round(Number($("[data-d7-max]")?.value) || 0); if (v < 1) return toast("Quantas flexões seguidas?");
      const e = d7Estado(); const reg = S.d7.dias[e.dia - 1] || (S.d7.dias[e.dia - 1] = {}); reg.max = Math.min(300, v); save(); d7Fechar(); render(); }
  });

  /* ==========================================================
     Desafio 3km (Zion e Kaya, mestres auxiliares): card para todos, independente
     do mestre principal/auxiliar escolhido. Intervalado progressivo em 4 semanas
     (3 sessões/semana) até correr 3 km contínuos no teste final. Ritmo pelo teste
     da conversa (esforço leve/moderado), sem pace obrigatório. Uma sessão por dia;
     XP uma vez (primeira conclusão arquivada em S.desafio3kmFeito) e carta final.
     ========================================================== */
  const D3KM = { nome: "Desafio 3km", sub: "Zion e Kaya · 4 semanas · até 3 km contínuos", carta: "assets/desafio-3km.svg", xpSessao: 30, bonus: 150, titulo: "Batedor dos 3 km",
    sessoes: [
      ["Primeiros trotes", "Aquecimento 5 min caminhando. 8× (1 min trote leve + 2 min caminhada). Volta à calma 5 min."],
      ["Trote maior", "Aquecimento 5 min. 6× (2 min trote leve + 2 min caminhada). Volta à calma 5 min."],
      ["Fechando a semana 1", "Aquecimento 5 min. 5× (3 min trote leve + 2 min caminhada). Volta à calma 5 min."],
      ["Blocos de 4", "Aquecimento 5 min. 4× (4 min trote + 2 min caminhada). Ritmo de conversa: dá para falar frases curtas."],
      ["Blocos de 6", "Aquecimento 5 min. 3× (6 min trote + 2 min caminhada). Volta à calma 5 min."],
      ["Quase contínuo", "Aquecimento 5 min. 8 min trote + 2 min caminhada + 8 min trote + 2 min caminhada + 4 min trote."],
      ["12 + 8", "Aquecimento 5 min. 12 min trote contínuo + 2 min caminhada + 8 min trote."],
      ["15 contínuos", "Aquecimento 5 min. 15 min de trote contínuo em ritmo confortável. Volta à calma 5 min."],
      ["2×10", "Aquecimento 5 min. 10 min trote + 2 min caminhada + 10 min trote."],
      ["20 contínuos", "Aquecimento 5 min. 20 min de trote contínuo. Se apertar, diminua o ritmo, não pare."],
      ["2 km contínuos", "Aquecimento 5 min. Corra 2 km contínuos em ritmo confortável e anote o tempo."],
      ["Teste final: 3 km", "Aquecimento 5 min. Corra 3 km contínuos, sem caminhar. Chegou: carta do Desafio 3km é sua. 🏁"],
    ] };
  const d3kmFeitas = (d = S.desafio3km) => Math.min(12, (d?.dias || []).filter((x) => d7DataOk(x)).length);
  const desafio3kmXp = () => { const f = S.desafio3kmFeito; if (f) return Math.min(12, f.dias?.length || 12) * D3KM.xpSessao + D3KM.bonus;
    const n = d3kmFeitas(); return n * D3KM.xpSessao + (n >= 12 ? D3KM.bonus : 0); };
  function desafio3kmHome() {
    const n = d3kmFeitas(), fim = n >= 12 || !!S.desafio3kmFeito;
    return `<a class="enx-link enx-fora" href="#/desafio-3km"><span>🏃</span><b>${esc(D3KM.nome)} · Zion e Kaya</b><small>${fim ? "Concluído 🏁 carta conquistada" : n ? `Sessão ${n + 1} de 12 · ${esc(D3KM.sessoes[n][0])}` : "Auxiliar para todos · do trote aos 3 km contínuos"}</small></a>`;
  }
  telas["desafio-3km"] = () => {
    setToolbar(null);
    const d = S.desafio3km, n = d3kmFeitas(), fim = n >= 12, hojeFez = d?.dias?.includes(hojeKey);
    const lista = D3KM.sessoes.map(([t, txt], i) => `<div class="d7-item${i < n ? " on" : ""}"><span class="d7-ck">${i < n ? "✓" : i + 1}</span><span class="d7-nm"><b>Semana ${Math.floor(i / 3) + 1} · ${esc(t)}</b><br><small>${esc(txt)}</small>${d?.dias?.[i] ? `<br><small>feita em ${ddmm(d.dias[i])}</small>` : ""}</span></div>`).join("");
    return `<section class="screen quiz d7-tela"><header class="fc-head"><a href="#/home" class="qz-voltar">← voltar</a></header>
      <div class="d7-capa"><img src="${D3KM.carta}" alt="Carta do Desafio 3km: Zion e Kaya triunfantes na linha de chegada"><div><span class="qz-kicker">Mestres auxiliares · para todos</span><h1 class="fc-h1">${esc(D3KM.nome)}</h1><p class="d7-sub">${esc(D3KM.sub)}</p></div></div>
      <p class="d7-txt">Do trote intervalado aos <b>3 km contínuos</b> em 4 semanas, 3 sessões por semana em dias alternados. Ritmo pelo <b>teste da conversa</b>: se não consegue falar, diminua. Uma sessão por dia, <b>+${D3KM.xpSessao} XP</b> cada; no teste final, <b>+${D3KM.bonus} XP</b>, o título <b>${esc(D3KM.titulo)}</b> e a carta acima. Dor aguda ou falta de ar fora do normal: pare e procure orientação.</p>
      ${fim ? `<div class="d7-fim"><span>🏁</span><b>${esc(D3KM.titulo)}</b><small>3 km contínuos concluídos${d?.fim ? ` em ${ddmm(d.fim)}` : ""} · carta conquistada</small></div>` : ""}
      <div class="d7-itens">${lista}</div>
      ${!d ? `<button class="btn btn-blue fc-btn grande" data-d3km-comecar>Começar o Desafio 3km 🏃</button>`
        : fim ? `<button class="btn btn-outline fc-btn" data-d3km-comecar>Fazer de novo (sem XP extra)</button>`
        : hojeFez ? `<p class="d7-txt">Sessão de hoje feita ✓ A próxima abre amanhã. Descanse as pernas.</p>`
        : btnOntem("d3km", `<button type="button" class="btn btn-blue" data-d3km-feita style="flex:1">Concluí a sessão ${n + 1} hoje ✓</button>`)}
    </section>`;
  };
  document.addEventListener("click", (ev) => {
    if (ev.target.closest("[data-d3km-comecar]")) { S.desafio3km = { ini: hojeKey, dias: [], fim: null }; save(); render(); scrollTo(0, 0); return; }
    if (!ev.target.closest("[data-d3km-feita]")) return;
    const d = S.desafio3km; if (!d || d.dias.includes(hojeKey) || d3kmFeitas() >= 12) return;
    d.dias.push(hojeKey);
    if (d.dias.length >= 12) { d.fim = hojeKey; if (!S.desafio3kmFeito) S.desafio3kmFeito = { ini: d.ini, fim: hojeKey, dias: [...d.dias] }; }
    save(); conferirXp(false, `${D3KM.nome} · sessão ${d.dias.length}`);
    if (uid) sincronizar();
    toast(d.fim ? "🏁 3 km contínuos! Carta do Desafio 3km conquistada." : `Sessão ${d.dias.length} de 12 feita. +${D3KM.xpSessao} XP 🏃`, 3500);
    render();
  });

  /* ==========================================================
     Estilo = como você treina ("Escudeiro · 🥷 Ninja"). Também diz qual chefe de modalidade aparece na home (quando LIGAS_CHEFES).
     Regra única: conta as sessões de todo o histórico por modalidade; entra toda modalidade com 2+ treinos e 25%+ do total.
     Também vira Ronin quem treina 3+ modalidades com 2+ treinos em cada (variedade), mesmo com uma delas dominando.
     Uma modalidade dá o estilo dela; duas ou mais, Ronin (Híbrido).
     ========================================================== */
  // Elenco oficial único (o mesmo do Instagram e da landing): um mestre por disciplina, para todo mundo.
  // O sexo informado no quiz NÃO define o mestre — ele continua coletado e usado para nivelar os treinos
  // (cargas, metas, referências) e para a arte do personagem (sexoArte), só desacoplado desta escolha.
  // Quem tinha o par antigo da disciplina migra sozinho: a disciplina/trilha não muda, só o mestre
  // (Tenzin→Mei, Yuna→Kenji, Tito/Lívia→Orion, Bjorn→Freya, Ayame→Takeshi, Zion ou Kaya→Zion e Kaya).
  const ESTILOS = {
    ninja: { nome: "Ninja", ic: "🥷", liga: "insanity", desc: "vive dos vídeos do Insanity", mestre: "Kenji", titulo: "Mestre", carta: "assets/kenji-carta.svg", lema: "Silêncio, velocidade e precisão em cada golpe." },
    monge: { nome: "Monge", ic: "🥋", liga: "calistenia", desc: "treina calistenia com o peso do corpo", mestre: "Mei", titulo: "Mestra", carta: "assets/mei-carta.svg", lema: "Calma, controle, cada repetição perfeita." },
    gladiador: { nome: "Gladiador", ic: "🛡️", liga: "hipertrofia", desc: "treina com carga na academia", mestre: "Orion", titulo: "Mestre", carta: "assets/orion-carta.svg", lema: "Arena, carga e glória." },
    batedor: { nome: "Batedores", ic: "🏹", liga: "corrida", desc: "corre", mestre: "Zion e Kaya", titulo: "Mestres", carta: "assets/zion-kaya-carta.svg", lema: "O Caminho da Águia, um quilômetro de cada vez." },
    berserker: { nome: "Berserker", ic: "🪓", liga: "cross", desc: "vive de WODs", mestre: "Freya", titulo: "Mestra", carta: "assets/freya-carta.svg", lema: "Fúria nórdica em cada WOD." },
    ronin: { nome: "Ronin", ic: "⚔️", liga: "hibrido", desc: "mistura duas ou mais modalidades", mestre: "Takeshi", titulo: "Mestre", carta: "assets/takeshi-carta.svg", lema: "Sem mestre, sem caminho único." },
  };
  const ESTILO_DA_LIGA = Object.fromEntries(Object.entries(ESTILOS).map(([k, e]) => [e.liga, k]));
  const TIPOS_TREINO = [["insanity", "Insanity", "#ff6b8b"], ["calistenia", "Calistenia", "#4fd2ff"], ["hipertrofia", "Academia", "#ffb45e"], ["corrida", "Corrida", "#4ee39b"], ["cross", "Cross", "#c78bff"], ["hibrido", "Esportes", "#ffd23f"]];
  const RONIN_VARIEDADE = 3;
  function estiloDe(rows) {
    const fe = feitas(rows), n = {}; // todo o histórico conta
    for (const r of fe) { const m = MOD_DE(r.programa); if (m) n[m] = (n[m] || 0) + 1; }
    const total = soma(Object.values(n)), pct = Object.fromEntries(TIPOS_TREINO.map(([k]) => [k, total ? Math.round(((n[k] || 0) / total) * 100) : 0]));
    if (!total) return { slug: null, liga: null, pct, treinos: 0 };
    // Ronin: duas modalidades com 25%+ cada OU variedade (3+ modalidades com 2+ treinos cada)
    const fortes = Object.entries(n).filter(([, v]) => v >= 2 && v / total >= 0.25), varias = Object.entries(n).filter(([, v]) => v >= 2), top = Object.entries(n).sort((x, y) => y[1] - x[1])[0][0];
    const porVariedade = fortes.length < 2 && varias.length >= RONIN_VARIEDADE, contam = porVariedade ? varias : fortes;
    const liga = fortes.length >= 2 || porVariedade ? "hibrido" : top, slug = ESTILO_DA_LIGA[liga];
    return { slug, ...ESTILOS[slug], pct, treinos: total, top, contam: contam.map(([k]) => k), porVariedade, varias: varias.map(([k]) => k) };
  }
  const estiloAtual = () => estiloDe(linhasLocais());
  // Barra empilhada com a divisão do treino e o que falta para mudar de estilo
  function estiloHtml() {
    const e = estiloAtual();
    const barra = `<span class="es-bar">${TIPOS_TREINO.map(([k, , cor]) => (e.pct[k] ? `<i style="width:${e.pct[k]}%;background:${cor}"></i>` : "")).join("")}</span>
      <span class="es-leg">${TIPOS_TREINO.filter(([k]) => e.pct[k]).map(([k, nome, cor]) => `<span><i style="background:${cor}"></i>${esc(nome)} ${e.pct[k]}%</span>`).join("")}</span>`;
    if (!e.slug) return `<div class="es-box"><div class="es-top"><span class="es-ic">❔</span><div><b>Estilo: a descobrir</b><small>Faça o primeiro treino e ele aparece, pelo que você realmente treina.</small></div></div></div>`;
    const nome = (k) => TIPOS_TREINO.find(([x]) => x === k)[1];
    const lista = (ks) => ks.map(nome).join(", ").replace(/, ([^,]*)$/, " e $1");
    const falta = RONIN_VARIEDADE - e.varias.length;
    const nota = e.slug === "ronin" ? (e.porVariedade ? `Você treina ${lista(e.contam)} (2 treinos ou mais em cada): você é híbrido.` : `${lista(e.contam)} passam de 25% do seu treino: você é híbrido.`)
      : `Você vira Ronin se outra modalidade chegar a 25% ou se treinar ${falta > 1 ? `mais ${falta} modalidades` : "mais 1 modalidade"} (2 treinos ou mais em cada).`;
    return `<div class="es-box"><div class="es-top"><span class="es-ic">${e.ic}</span><div><b>Estilo: ${esc(e.nome)}</b><small>Você ${esc(e.desc)}</small></div></div>${barra}<p class="es-nota">${nota}</p></div>`;
  }
  const estiloTxt = () => { const e = estiloAtual(); return e.slug ? `${e.ic} ${e.nome}` : ""; };

  /* ==========================================================
     Chefes (recordes viram monstros: a vida cai conforme o seu melhor se aproxima da meta) e Missões do dia.
     Os chefes são calculados do histórico (valem para recordes antigos). As missões do dia ficam registradas
     em S.missoes (data -> quantas cumpridas) assim que são cumpridas, para o XP não mudar depois.
     ========================================================== */
  const pesoCorpo = () => { const p = Number(String(S.perfil.peso || "").replace(",", ".")); return p > 0 ? p : 0; };
  // Volume do Desafio do Goblin → mesmos nomes que Sensei / RECORDES / Arena (não entra em xpLinha)
  const D7_REG_NOME = { flex: "flexões", agach: "agachamento livre", abd: "abdominal", prancha: "prancha", burpee: "burpee", max: "flexões" };
  const d7RegVol = (k, dia) => (k === "flex" ? { reps: dia <= 2 ? 20 : 36 } : k === "agach" ? { reps: dia <= 2 ? 30 : dia <= 5 ? 60 : 100 } : k === "abd" && dia >= 3 && dia <= 5 ? { reps: 30 } : k === "prancha" ? { s: dia <= 2 ? 30 : dia <= 5 ? 45 : 60 } : null);
  function d7RegistrosEx(d7) {
    if (!d7 || !Array.isArray(d7.dias)) return [];
    const D = d7Def(d7);
    const out = [];
    for (let i = 0; i < Math.min(7, d7.dias.length); i++) {
      const reg = d7.dias[i], em = reg?.em;
      if (!em || !d7DataOk(em)) continue;
      const dia = i + 1, fase = d7Fase(dia, D);
      if (!fase) continue;
      for (const [k, , , num] of fase.itens) {
        const feito = num ? reg.max > 0 : !!reg.ok?.[k];
        if (!feito) continue;
        const nome = num && D.maxNome ? D.maxNome : D7_REG_NOME[k];
        if (!nome) continue;
        if (num) out.push({ data: em, nome, reps: reg.max });
        else { const vol = fase.vol ? fase.vol[k] : d7RegVol(k, dia); if (vol) out.push({ data: em, nome, ...vol }); }
      }
    }
    return out;
  }
  function d7RegistrosTodos() {
    const seen = new Set(), out = [], add = (d7) => {
      for (const r of d7RegistrosEx(d7)) {
        const key = `${r.data}\0${r.nome}\0${r.reps || 0}\0${r.s || 0}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(r);
      }
    };
    for (const { run } of d7Runs()) add(run);
    return out;
  }
  // Todos os registros de exercício: { data, nome, reps, kg, s, km }
  function registrosEx() {
    const out = [];
    for (const [k, l] of Object.entries(S.logs)) for (const [id, s] of Object.entries(l.sets || {})) {
      const e = EXI[id]; if (!e || !s.length) continue;
      for (const v of s) out.push({ data: k, nome: e.nome, ...(e.un === "s" ? { s: v } : e.un === "reps" || !e.un ? { reps: v } : {}) });
    }
    for (const pk of IAK) for (const [k, l] of Object.entries(S[pk].logs)) for (const [id, s] of Object.entries(l.sets || {})) {
      const e = IA[pk].ci[id]; if (!e) continue;
      const un = e.med === "s" ? "s" : unDe(pk, e);
      for (const x of s || []) { if (!x) continue; out.push({ data: k, nome: e.nome, kg: x.kg || 0, ...(un === "s" ? { s: x.r || 0 } : un === "reps" ? { reps: x.r || 0 } : {}) }); }
    }
    for (const [k, l] of [...Object.entries(S.logs), ...IAK.flatMap((pk) => Object.entries(S[pk].logs))]) for (const x of l.extra || []) for (const v of x.sets || []) out.push({ data: k, nome: x.nome, kg: v.kg || 0, ...(v.tot ? { tot: 1 } : {}), ...(x.un === "s" ? { s: v.r || 0 } : { reps: v.r || 0 }) });
    for (const [k, l] of Object.entries(S.livres || {})) for (const t of l || []) for (const x of t.exs || []) for (const v of x.sets || []) out.push({ data: k, nome: x.nome, kg: v.kg || 0, ...(v.tot ? { tot: 1 } : {}), ...(x.un === "s" ? { s: v.r || 0 } : { reps: v.r || 0 }) });
    for (const pr of S.cf?.prs || []) out.push({ data: pr.k || hojeKey, nome: pr.mov || "", kg: pr.kg || 0, reps: pr.reps || 0 });
    for (const [k, l] of Object.entries(S.corrida?.logs || {})) for (const a of l.itens || []) if (ehCorrida(a.tipo) && a.km) out.push({ data: k, nome: "corrida", km: a.km });
    for (const [k, map] of Object.entries(S.sensei || {})) for (const [id, hit] of Object.entries(map || {})) {
      if (!hit) continue;
      const m = SENSEI_DE[id]; if (!m) continue;
      out.push({ data: k, nome: m.nome, ...(m.s ? { s: m.s } : { reps: m.reps }) });
    }
    out.push(...d7RegistrosTodos());
    return out;
  }
  // Recordes que antes eram chefes: hoje são insígnias das ligas (o XP de quem já bateu continua)
  const RECORDES = [
    { k: "goblin", nome: "Goblin das Flexões", ic: "👺", desc: "30 flexões numa série", re: /flex/, nao: /joelho|inclinad|negativ|isom|hold|pike|handstand|pseudo|parada|half/, met: "reps", meta: () => 30 },
    { k: "troll", nome: "Troll da Barra", ic: "🧌", desc: "12 barras fixas numa série", re: /barra (fixa|supinada|ombro)|^barra fixa|pull.?up|chin.?up/, nao: /australiana|negativ|isom|escapul|bicep|tricep|joelho|knee/, met: "reps", meta: () => 12 },
    { k: "gargula", nome: "Gárgula das Paralelas", ic: "🗿", desc: "20 dips numa série", re: /dips|paralela|mergulho/, met: "reps", meta: () => 20 },
    { k: "sentinela", nome: "Sentinela da Prancha", ic: "🛡️", desc: "2 minutos de prancha", re: /^prancha$/, met: "s", meta: () => 120 },
    { k: "lich", nome: "Lich da Pistol", ic: "💀", desc: "5 pistol squats sem apoio", re: /pistol/, nao: /apoio|suporte|assist/, met: "reps", meta: () => 5 },
    { k: "espectro", nome: "Espectro do Muscle-up", ic: "👻", desc: "1 muscle-up", re: /muscle.?up/, met: "reps", meta: () => 1 },
    { k: "golem", nome: "Golem do Supino", ic: "🪨", desc: "Supino com o seu peso", re: /supino reto com barra|bench press/, met: "kg", meta: () => pesoCorpo() || 75, corpo: 1 },
    { k: "hidra", nome: "Hidra do Agachamento", ic: "🐍", desc: "Agachamento com 1,5x o seu peso", re: /agachamento livre|back squat|front squat/, met: "kg", meta: () => Math.round((pesoCorpo() || 75) * 1.5), corpo: 1.5 },
    { k: "dragao", nome: "Dragão da Terra", ic: "🐉", desc: "Levantamento terra com 2x o seu peso", re: /levantamento terra|deadlift/, nao: /stiff|romeno|romanian/, met: "kg", meta: () => Math.round((pesoCorpo() || 75) * 2), corpo: 2 },
    { k: "lobo", nome: "Lobo da Estrada", ic: "🐺", desc: "Correr 5 km de uma vez", re: /^corrida$/, met: "km", meta: () => 5 },
    { k: "rei", nome: "Rei Demônio dos 10 km", ic: "👹", desc: "Correr 10 km de uma vez", re: /^corrida$/, met: "km", meta: () => 10 },
  ];
  const CHEFES = [
    // Chefe do Insanity: só aparece para quem faz o programa (trilha Insanos ou Híbridos, ou já tem registro nele)
    // Canguru: cada sessão do programa é um golpe; ele só cai no fim (formatura: 80% das sessões + a última). Max Out ou Fit Test melhor no fim = bônus
    { k: "shaunt-cc", nome: "Canguru · MAX:30", tag: "Chefe do Insanity", vis: () => VP.insanity && (["insanos", "hibrido"].includes(trilha()) || Object.keys(S.insanity?.logs || {}).length > 0), img: "assets/chefes/canguru-rosto.webp", banner: "assets/chefes/canguru.webp", prog: "insanity", met: "sess",
      desc: "Cada sessão do MAX:30 é um golpe; o golpe final é o Cardio Challenge do fim", meta: () => 1,
      calc: () => canguruCalc("insanity", () => { const h = maxOuts(linhasLocais()).filter((m) => m.v === "cardio-challenge").sort((a, b) => a.k.localeCompare(b.k));
        return h.length >= 2 && h[h.length - 1].s > h[0].s ? `Max Out do Cardio Challenge: ${mmss(h[0].s)} → ${mmss(h[h.length - 1].s)}` : null; }) },
    { k: "shaunt-ft", nome: "Canguru · Insanity", tag: "Chefe do Insanity", vis: () => VP.insanity60 && (["insanos", "hibrido"].includes(trilha()) || Object.keys(S.insanity60?.logs || {}).length > 0), img: "assets/chefes/canguru-rosto.webp", banner: "assets/chefes/canguru.webp", prog: "insanity60", met: "sess",
      desc: "Cada sessão do Insanity é um golpe; o golpe final é o último Fit Test", meta: () => 1,
      calc: () => canguruCalc("insanity60", () => { const ft = fitTests(linhasLocais()).filter((x) => x.p === "insanity60");
        return ft.length >= 2 && ft[ft.length - 1].total > ft[0].total ? `Fit Test: ${ft[0].total} → ${ft[ft.length - 1].total} repetições` : null; }) },
    // Sr. Q: chefe dos desafios da guilda. Cada desafio semanal cumprido é um golpe; cai com 8
    { k: "sr-q", nome: "Sr. Q", tag: "Chefe dos desafios da guilda", img: "assets/chefes/sr-q-rosto.webp", banner: "assets/chefes/sr-q.webp", met: "ins",
      desc: "Cumprir 8 desafios semanais da guilda", vis: () => !!(uid && G.grupos?.length),
      meta: () => 8, calc: () => { const ds = G.desafios || [];
        const meus = ds.filter((d) => (G.feitos || []).some((f) => f.desafio_id === d.id && f.usuario_id === uid)).map((d) => d.semana).sort();
        const n = new Set(meus).size; return { tem: n > 0, melhor: n, meta: 8, em: n >= 8 ? meus[meus.length - 1] : null }; } },
    // Chefes das ligas: caem quando todas as insígnias da liga são conquistadas (em qualquer faixa)
    ...LIGAS.map((L) => ({ k: L.chefe, nome: { loba: "A Loba", fera: "A Fera", pantera: "A Pantera", jacare: "O Jacaré", gorila: "O Gorila" }[L.chefe], tag: L.tag, liga: L.k,
      img: `assets/chefes/${L.banner}-rosto.webp`, banner: `assets/chefes/${L.banner}.webp`, met: "ins", desc: `Conquistar todas as insígnias da liga ${L.nome}`, vis: L.vis, meta: () => 1,
      calc: () => { const ins = L.ins(linhasLocais(), meuOpts()), f = ins.filter((x) => x.tier);
        return { tem: f.length > 0, melhor: f.length, meta: ins.length, em: f.length === ins.length ? (f.map((x) => x.em).filter(Boolean).sort().pop() || hojeKey) : null }; } })),
  ];
  // Vida do Canguru: proporcional às sessões feitas do calendário; fica em 1% até a formatura do programa
  function canguruCalc(p, bonusFn) {
    const g = progVideo(p), em = g.ok ? (Object.keys(S[p]?.logs || {}).filter((k) => insFeito(p, k)).sort().pop() || hojeKey) : null;
    const hp = g.total ? (g.ok ? 0 : Math.max(1, Math.round((1 - g.feitas / g.total) * 100))) : 100;
    return { tem: g.feitas > 0, melhor: g.feitas, meta: g.total || 1, em, hp, bonus: em ? bonusFn() : null };
  }
  function chefes() {
    if (CACHE_CHEFES) return CACHE_CHEFES;
    CACHE_CHEFES = CHEFES.filter((c) => !c.k.startsWith("shaunt") || (c.k === "shaunt-cc" ? VP.insanity : VP.insanity60)).map((c) => {
      const r = c.calc(), meta = r.meta ?? c.meta();
      return { ...c, metaV: meta, ...r, rel: !!c.vis(), hp: r.hp ?? (r.tem ? Math.max(0, Math.round((1 - Math.min(1, r.melhor / meta)) * 100)) : 100), derrotado: !!r.em };
    });
    return CACHE_CHEFES;
  }
  let CACHE_RECORDES = null;
  function recordes() { // os antigos chefes de recorde, calculados como antes (valem XP)
    if (CACHE_RECORDES && CACHE_RECORDES.v === CACHE_CHEFES) return CACHE_RECORDES.l;
    const regs = registrosEx().filter((r) => !r.tot).sort((a, b) => a.data.localeCompare(b.data));
    const l = RECORDES.map((c) => {
      const meta = c.meta(), mine = regs.filter((r) => c.re.test(norm(r.nome)) && !(c.nao && c.nao.test(norm(r.nome))) && (r[c.met] || 0) > 0);
      let melhor = 0, em = null;
      for (const r of mine) { const v = r[c.met]; if (v > melhor) melhor = v; if (!em && v >= meta) em = r.data; }
      return { ...c, metaV: meta, melhor, tem: mine.length > 0, derrotado: !!em, em };
    });
    CACHE_RECORDES = { v: chefes(), l };
    return l;
  }
  const marcaChefe = (c) => (c.met === "sess" ? `${c.melhor}/${c.metaV} sessões` : c.k === "sr-q" ? `${c.melhor}/${c.metaV} desafios` : c.met === "ins" ? `${c.melhor}/${c.metaV} insígnias` : c.met === "s" && c.k.startsWith("shaunt") ? `${mmss(c.melhor)} de ${mmss(c.metaV)}` : fmtMarca(c.met, c.melhor));
  const fmtMarca = (met, v) => (met === "ins" ? `${v} insígnias` : met === "pct" ? `${v > 0 ? "+" : ""}${v}%` : met === "kg" ? `${fmtKg(v)} kg` : met === "s" ? (v >= 60 ? `${Math.floor(v / 60)}:${pad(Math.round(v % 60))} min` : `${Math.round(v)} s`) : met === "km" ? `${String(Math.round(v * 10) / 10).replace(".", ",")} km` : `${v} ${v === 1 ? "rep" : "reps"}`);
  // Bônus de veterano: treinou antes de o app abrir para todos
  const veterano = () => feitas(linhasLocais()).some((r) => r.data < INICIO_ABERTO);
  const chefesXp = () => (chefes().filter((c) => c.derrotado).length + recordes().filter((c) => c.derrotado).length) * XP.chefe + chefes().filter((c) => c.bonus).length * XP.chefeBonus;
  function chefeCard(c) {
    const cls = c.derrotado ? "ch-ok" : c.tem ? "" : "ch-novo";
    return `<div class="ch-card ${cls}">
      <span class="ch-ic">${c.img ? `<img src="${c.img}" alt="">` : c.ic}</span>
      <div class="ch-txt"><div class="ch-l1"><b>${esc(c.nome)}</b>${c.derrotado ? `<span class="ch-tag">Derrotado · ${ddmm(c.em)}</span>` : ""}</div>
        <small>${c.tag ? `<span class="ch-liga">${esc(c.tag)}</span> · ` : ""}${esc(c.desc)}</small>
        <span class="ch-hp"><i style="width:${c.hp}%"></i></span>
        <div class="ch-l3"><span>HP ${c.hp}%</span><span>${c.tem ? `Seu marco: ${marcaChefe(c)}` : "Ainda sem registro"}</span></div></div></div>`;
  }
  telas.album = () => {
    setToolbar(null);
    albumAtualizar();
    const g = sexoArte(), eAt = estiloComNiveis();
    return `<section class="screen quiz alb-tela">
      <header class="fc-head"><a href="#/perfil" class="qz-voltar">← voltar</a></header>
      <p class="qz-kicker gold">Álbum de cartas</p>
      <h1 class="fc-h1">${albumQtd()} de ${albumTotal()} cartas</h1>
      <p class="alb-resumo">Cada classe que você alcança libera a carta do seu estilo. Treinou outra modalidade? Você muda de estilo e começa outra coleção.</p>
      <div class="seg arte-seg alb-genero"><button class="${g === "m" ? "on" : ""}" data-arte="m">♂ Masculino</button><button class="${g === "f" ? "on" : ""}" data-arte="f">♀ Feminino</button></div>
      ${ESTILOS_ORDEM.map((e) => { const E = ESTILOS[e];
        return `<div class="alb-sec${e === eAt ? " atual" : ""}"><div class="alb-h"><span>${E.ic} ${esc(E.nome)}</span><small>${albumQtdEstilo(e)}/${CLASSES.length}${e === eAt ? " · seu estilo" : ""}</small></div>
          <p class="alb-d">Quem ${esc(E.desc)}</p>
          <div class="alb-grade">${CLASSES.map(([slug, nome], ci) => albumTem(e, ci)
            ? `<button class="alb-it" data-carta="${e}|${ci}" aria-label="Abrir a carta ${esc(E.nome)} ${esc(nome)}"><img src="${mini(cartaDe(e, slug, g))}" alt="" loading="lazy"></button>`
            : `<div class="alb-it off" title="Chegue a ${esc(nome)} como ${esc(E.nome)}"><img src="${mini(cartaDe(e, slug, g))}" alt="" loading="lazy"><span class="carta-lock">🔒</span><small>${esc(nome)}</small></div>`).join("")}</div></div>`; }).join("")}
      <div class="alb-sec"><div class="alb-h"><span>⚔️ Chefes da jornada</span><small>${jornada().filter((b) => b.tier).length}/${JORNADA.length} derrotados</small></div>
        <p class="alb-d">Um chefe por faixa de níveis. Concluir as 3 etapas dá a carta Bronze; Prata, Ouro e Diamante holográfico pedem mais treinos.</p>
        <div class="alb-grade">${jornada().map((b) => `<button type="button" class="alb-it ar-alb" data-jr="${b.k}" aria-label="${esc(b.nome)}">${jCartaHtml(b)}</button>`).join("")}</div></div>
      ${cgAlbumHtml()}
      ${INC_ARTE.length ? `<div class="alb-sec"><div class="alb-h"><span>🛡️ Cartas de incursão</span><small>${INC_ARTE.filter((x) => incCartaTem(x.k)).length}/${INC_ARTE.length}</small></div>
        <p class="alb-d">Ajude a guilda ou o clã a derrubar o chefe de uma incursão e leve a carta dela.</p>
        <div class="alb-grade">${INC_ARTE.map((x) => incCartaTem(x.k)
          ? `<button type="button" class="alb-it" data-inc-carta="${x.k}" aria-label="Abrir a carta ${esc(x.nome)}"><img src="${incArte(x.k)}" alt="" loading="lazy"></button>`
          : `<div class="alb-it off" title="Ajude a derrubar o chefe da incursão ${esc(x.nome)}"><img src="${incArte(x.k)}" alt="" loading="lazy"><span class="carta-lock">🔒</span><small>${esc(x.nome)}</small></div>`).join("")}</div></div>` : ""}
    </section>`;
  };
  if (LIGAS_CHEFES) telas.chefes = () => {
    setToolbar(null);
    const cs = chefes(), mortos = cs.filter((c) => c.derrotado).length;
    const ordem = [...cs].sort((a, b) => (b.rel - a.rel) || (a.derrotado - b.derrotado) || (b.tem - a.tem) || (a.hp - b.hp));
    const destaque = ordem.find((c) => c.rel && !c.derrotado) || null;
    return `<section class="screen quiz ch-tela">
      <header class="fc-head"><a href="#/home" class="qz-voltar">← voltar</a></header>
      <p class="qz-kicker">Batalhas de chefe</p>
      <h1 class="fc-h1">Um chefe por liga</h1>
      <p class="ch-resumo"><b>${mortos}</b> de ${cs.length} derrotados · cada chefe vale <b>+${XP.chefe} XP</b></p>
      ${chefeBanner(destaque)}
      <div class="ch-lista">${ordem.filter((c) => c !== destaque).map(chefeCard).join("")}</div>
      <p class="ch-nota">Cada liga tem um chefe: ele perde vida a cada insígnia que você conquista e cai quando você tem todas, em qualquer faixa. As insígnias ficam no seu Perfil. O Canguru cai pelo Max Out no Cardio Challenge e pela melhora no Fit Test.</p>
    </section>`;
  };
  // Faixa grande do chefe do Insanity (tela de chefes e dias de Fit Test ou Cardio Challenge)
  function chefeBanner(c, hojeTxt = "") {
    if (!c) return "";
    return `<div class="ch-banner"><img src="${c.banner}" alt="">
      <div class="ch-bn-txt">${hojeTxt ? `<span class="ch-bn-k">${esc(hojeTxt)}</span>` : `<span class="ch-bn-k">${esc(c.tag || "Chefe")}</span>`}<b>${esc(c.nome)}</b><small>${esc(c.desc)}</small>
        <span class="ch-hp"><i style="width:${c.hp}%"></i></span><span class="ch-l3"><span>HP ${c.hp}%</span><span>${c.tem ? `Seu marco: ${marcaChefe(c)}` : "Primeiro combate"}</span></span></div></div>`;
  }
  function chefesNovos() {
    const mortos = chefes().filter((c) => c.derrotado).map((c) => c.k);
    if (!S.chefesVistos) { S.chefesVistos = mortos; save(); return; } // primeira vez: só registra, sem festa
    const novos = mortos.filter((k) => !S.chefesVistos.includes(k));
    if (!novos.length) return;
    S.chefesVistos = mortos; save();
    const c = chefes().find((x) => x.k === novos[0]);
    novos.forEach((k) => { const ch = chefes().find((x) => x.k === k); if (ch) autoPost(`chefe:${k}`, `⚔️ Derrotei o chefe ${ch.nome}: ${ch.desc}. Meu marco: ${marcaChefe(ch)}`); });
    dlgGami(`<div class="gami-crest ch-crest">${c.img ? `<img src="${c.img}" alt="">` : c.ic}</div><p class="gami-k">Chefe derrotado · +${XP.chefe} XP</p><h2>${esc(c.nome)}</h2>
      <p class="note">${esc(c.desc)}: o seu marco é <b>${marcaChefe(c)}</b>.${novos.length > 1 ? ` E mais ${novos.length - 1} chefe${novos.length > 2 ? "s" : ""} caiu junto!` : ""}</p>`);
  }

  /* ---------- Missões do dia ---------- */
  const minutosDia = (k) => soma(linhasLocais().filter((r) => r.data === k).map((r) => r.minutos || 0));
  const seriesDia = (k) => soma((S.livres?.[k] || []).flatMap((t) => (t.exs || []).map((x) => (x.sets || []).length))) + soma(Object.values(S.logs[k]?.sets || {}).map((s) => s.length)) + soma(IAK.map((pk) => soma(Object.values(S[pk].logs[k]?.sets || {}).map((s) => (s || []).filter(Boolean).length))));
  // Vídeos marcados no calendário de hoje (programa principal ou o de vídeo do híbrido); dia de descanso conta 1 (vale um avulso)
  const absDia = (k) => soma(VKEYS.map((p) => [...(S[p].logs[k]?.feitos || []), ...(S[p].logs[k]?.avulso || [])].filter((id) => INSV[id]?.tipo === "Abdômen").length));
  // Desafio da semana da guilda: pendente (ainda não cumprido) e cumprido naquele dia (para a missão não valer todo dia)
  const meuFeito = (d) => (G.feitos || []).find((f) => f.desafio_id === d.id && f.usuario_id === uid);
  function desafioPendente(k) { const d = uid && desafioDaSemana(); if (!d) return false; const f = meuFeito(d); return !f || (f.feito_em || "").slice(0, 10) === k || keyOf(new Date(f.feito_em)) === k; }
  function desafioCumpridoEm(k) { const d = uid && desafioDaSemana(), f = d && meuFeito(d); return f && f.feito_em && keyOf(new Date(f.feito_em)) === k ? 1 : 0; }
  // Dia de descanso no calendário do programa em vídeo principal
  function diaDescanso(k) { const p = principal(); if (!VP[p] || !S[p]?.inicio) return false; const n = diffDays(parseKey(S[p].inicio), parseKey(k)), t = n >= 0 ? insDia(p, Math.floor(n / 7), n % 7) : null; return !!t && !t.ids.length; }
  function videosHoje() {
    const p = VP[principal()] ? principal() : VP.insanity ? "insanity" : null;
    if (!p || !S[p]?.inicio) return 1;
    const n = diffDays(parseKey(S[p].inicio), hoje), t = n >= 0 ? insDia(p, Math.floor(n / 7), n % 7) : null;
    return Math.max(1, (t?.ids || []).length);
  }
  // O calendário do dia tem vídeo de abdômen (ex.: Ab Maximizer no MAX:30)? Aí o ABS vira missão própria, além do treino
  function absNoCalendario(k) {
    const p = VP[principal()] ? principal() : VP.insanity ? "insanity" : null;
    if (!p || !S[p]?.inicio) return false;
    const n = diffDays(parseKey(S[p].inicio), parseKey(k)), t = n >= 0 ? insDia(p, Math.floor(n / 7), n % 7) : null;
    return !!t && (t.ids || []).some((id) => INSV[id]?.tipo === "Abdômen");
  }
  const videosDia = (k) => soma(VKEYS.map((p) => (S[p].logs[k]?.feitos || []).length));
  const MISSOES = {
    treino: { ic: "⚔️", t: "Conclua um treino", v: (k) => (feito(k) || (S.extras?.[k] || []).length || (S.livres?.[k] || []).length || VKEYS.some((p) => (S[p].logs[k]?.feitos || []).some((id) => INSV[id]?.tipo !== "Abdômen")) ? 1 : 0), alvo: () => 1, fmt: (v, a) => `${v}/${a}` },
    minutos: { ic: "⏱️", t: "Treine 30 minutos", v: minutosDia, alvo: () => 30, fmt: (v, a) => `${Math.min(v, a)}/${a} min` },
    series: { ic: "🔁", t: "Registre 15 séries", v: seriesDia, alvo: () => 15, fmt: (v, a) => `${Math.min(v, a)}/${a}` },
    abs: { ic: "🔥", t: "Faça um vídeo de abdômen", v: absDia, alvo: () => 1, fmt: (v, a) => `${Math.min(v, a)}/${a}` },
    bench: { ic: "🏆", t: "Faça um benchmark (vale insígnia)", v: (k) => (S.cf?.logs[k]?.done && CF_BENCH.some((b) => cfNome(b.titulo) === cfNome(S.cf.logs[k].wod?.titulo)) ? 1 : 0), alvo: () => 1, fmt: (v, a) => `${v}/${a}` },
    desafio: { ic: "❓", t: "Cumpra o desafio da semana", v: desafioCumpridoEm, alvo: () => 1, fmt: (v, a) => `${v}/${a}` },
    agua: { ic: "💧", t: "Bata a meta de água", v: (k) => soma((S.agua?.[k] || []).map((x) => x.ml || 0)), alvo: () => nutriMetas().agua, fmt: (v, a) => `${fmtL(Math.min(v, a))} de ${fmtL(a)}` },
    corrida: { ic: "🏃", t: "Registre uma corrida ou caminhada", v: (k) => ((S.corrida?.logs[k]?.itens || []).length ? 1 : 0), alvo: () => 1, fmt: (v, a) => `${v}/${a}` },
  };
  function missoesDe(k) {
    const p = principal(), t = trilha(), pend = desafioPendente(k), descanso = diaDescanso(k);
    const pool = ["minutos", "agua"];
    if (p === "plano" || IA[p] || IA[forcaHibrido()] && t === "hibrido") pool.push("series");
    if ((VP[p] || ["hibrido", "insanos"].includes(t)) && Object.values(INSV).some((v) => v.tipo === "Abdômen")) pool.push("abs");
    if (p === "cf" || t === "cross") pool.push("bench");
    if (t === "corrida" || t === "hibrido" || Object.keys(S.corrida?.logs || {}).length) pool.push("corrida");
    let h = 0; for (const ch of k + (S.user?.id || "")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    // 1ª: treino (ou, no dia de descanso, a água); o desafio da semana pendente sempre entra; o resto sorteado do dia
    const lista = [descanso ? "agua" : "treino"];
    if (pend) lista.push("desafio");
    const resto = pool.filter((x) => !lista.includes(x) && !(descanso && ["minutos", "series"].includes(x)));
    while (lista.length < 3 && resto.length) lista.push(resto.splice((h >>>= 3) % resto.length, 1)[0]);
    // Dia com ABS no calendário: o treino de ABS entra como missão a mais (4 no total)
    if (!descanso && absNoCalendario(k)) {
      if (!lista.includes("abs")) lista.splice(1, 0, "abs");
      else if (resto.length) lista.push(resto.splice((h >>>= 3) % resto.length, 1)[0]);
    }
    return lista.filter(Boolean).map((id) => { const m = id === "abs" && absNoCalendario(k) ? { ...MISSOES.abs, t: "Faça o treino de ABS do dia" } : MISSOES[id], alvo = m.alvo(), v = m.v(k); return { id, ...m, alvoV: alvo, valor: v, ok: v >= alvo, pct: Math.min(100, Math.round((v / alvo) * 100)) }; });
  }
  // Guarda quantas missões foram cumpridas hoje (só aumenta) e o XP das que saíram da janela de 30 dias
  function registrarMissoes() {
    const ms = missoesDe(hojeKey), n = ms.filter((m) => m.ok).length;
    S.missoes = S.missoes || {}; S.missoesTot = S.missoesTot || {};
    if (ms.length > 3) S.missoesTot[hojeKey] = ms.length;
    if (n > (S.missoes[hojeKey] || 0)) { evento("missao", { n, de: ms.length }); S.missoes[hojeKey] = n; } else return false;
    const lim = keyOf(addDays(hoje, -30));
    for (const k of Object.keys(S.missoes)) if (k < lim) { S.missoesXpAnt = (S.missoesXpAnt || 0) + xpMissoesN(S.missoes[k], S.missoesTot?.[k]); delete S.missoes[k]; if (S.missoesTot) delete S.missoesTot[k]; }
    return true;
  }
  const xpMissoesN = (n, tot = 3) => n * XP.missao + (n >= (tot || 3) ? XP.missoesTodas : 0);
  const missoesXp = () => soma(Object.entries(S.missoes || {}).map(([k, n]) => xpMissoesN(n, S.missoesTot?.[k]))) + (S.missoesXpAnt || 0);
  /* Missões do Sensei: microdesafios do dia (cards na Energia do dia). 7/dia, 5–10 XP cada (~50 = 1 treino); incursão via registrosEx. */
  const SENSEI_DIA = 7;
  const SENSEI_CAT = [
    { id: "corda100", ic: "🪢", t: "Pular 100 cordas ao longo do dia", reps: 100, nome: "pular corda", xp: 10 },
    { id: "agacha25", ic: "🦵", t: "Fazer 25 agachamentos", reps: 25, nome: "agachamento livre", xp: 5 },
    { id: "flex30", ic: "🌅", t: "30 flexões antes do almoço", reps: 30, nome: "flexões", xp: 7 },
    { id: "flex100", ic: "💪", t: "100 flexões ao longo do dia", reps: 100, nome: "flexões", xp: 10 },
    { id: "burpee15", ic: "⚡", t: "15 burpees", reps: 15, nome: "burpee", xp: 8 },
    { id: "poli50", ic: "⭐", t: "50 polichinelos", reps: 50, nome: "polichinelo", xp: 5 },
    { id: "prancha2", ic: "🛡️", t: "2 min de prancha (pode em partes)", s: 120, reps: 0, nome: "prancha", xp: 8 },
    { id: "agacha50", ic: "🔻", t: "50 agachamentos no dia", reps: 50, nome: "agachamento livre", xp: 7 },
    { id: "flex20", ic: "☀️", t: "20 flexões de manhã", reps: 20, nome: "flexões", xp: 5 },
    { id: "abdominal20", ic: "🔥", t: "20 abdominais", reps: 20, nome: "abdominal", xp: 5 },
    { id: "flex40", ic: "🎯", t: "40 flexões espalhadas no dia", reps: 40, nome: "flexões", xp: 7 },
    { id: "agacha100", ic: "🏔️", t: "100 agachamentos no dia", reps: 100, nome: "agachamento livre", xp: 10 },
  ];
  const SENSEI_DE = Object.fromEntries(SENSEI_CAT.map((m) => [m.id, m]));
  const senseiAlvo = (m) => (m.s ? `${Math.floor(m.s / 60)} min` : String(m.reps));
  const senseiXpMissao = (m) => Math.max(XP.senseiMin, Math.min(XP.senseiMax, Number(m.xp) || XP.senseiMin));
  function senseiMissaoDe(k) {
    let h = 0; for (const ch of k + (S.user?.id || "local")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const pool = [...SENSEI_CAT], pick = [];
    while (pick.length < SENSEI_DIA && pool.length) pick.push(pool.splice((h >>>= 3) % pool.length, 1)[0]);
    const feito = S.sensei?.[k] || {};
    return pick.map((m) => ({ ...m, xp: senseiXpMissao(m), ok: !!feito[m.id], pct: feito[m.id] ? 100 : 0 }));
  }
  const senseiXpDia = (k) => senseiMissaoDe(k).filter((m) => m.ok).reduce((s, m) => s + m.xp, 0);
  const senseiXpMaxDia = (k) => senseiMissaoDe(k).reduce((s, m) => s + m.xp, 0);
  function senseiCardHtml(m, attrs = "") {
    return `<button type="button" class="ac-col ac-col-sensei ac-sensei-btn${m.ok ? " ok" : ""}" data-sensei="${m.id}" aria-pressed="${m.ok}"${attrs}>
        <span class="ac-sensei-check" aria-hidden="true"></span>
        <span class="ac-col-ic">${m.ok ? "✓" : m.ic}</span>
        <b>${esc(m.ok ? `+${m.xp} XP` : senseiAlvo(m))}</b>
        <small>${esc(m.t)}</small>
        ${m.ok ? "" : `<em class="ac-col-xp">+${m.xp}</em>`}
        <span class="ac-mini"><i style="width:${m.pct}%"></i></span>
      </button>`;
  }
  const senseiNlegado = (v) => { const n = Number(v) || 0; return n > 0 && n <= SENSEI_DIA && Number.isInteger(n) ? n * 7 : n; };
  function registrarSensei() {
    const total = senseiXpDia(hojeKey);
    S.senseiN = S.senseiN || {};
    const ant = senseiNlegado(S.senseiN[hojeKey]);
    if (total > ant) { S.senseiN[hojeKey] = total; return true; }
    return false;
  }
  const senseiXp = () => {
    let xp = S.senseiXpAnt || 0;
    const dias = new Set([...Object.keys(S.sensei || {}), ...Object.keys(S.senseiN || {})]);
    for (const k of dias) xp += (S.sensei?.[k] ? senseiXpDia(k) : 0) || senseiNlegado(S.senseiN?.[k]);
    return xp;
  };
  function renovaEm() { const m = Math.max(0, Math.round((addDays(hoje, 1) - Date.now()) / 60000)); return `${Math.floor(m / 60)}h${pad(m % 60)}`; }
  /* ---------- Pesagem da semana: peso e medidas, uma vez por semana (vale XP), com a evolução no Perfil ---------- */
  const CORPO_MED = [["cintura", "Cintura"], ["braco", "Braço"], ["peito", "Peito"], ["quadril", "Quadril"], ["coxa", "Coxa"]];
  const medidas = () => (S.medidas || []).slice().sort((a, b) => a.d.localeCompare(b.d));
  const ultMedida = () => medidas().slice(-1)[0] || null;
  const semanaKey = (k) => keyOf(mondayOf(parseKey(k)));
  const pesagemXp = () => new Set(medidas().map((m) => semanaKey(m.d))).size * XP.pesagem;
  const pesagemPendente = () => { const u = ultMedida(); return (!u || semanaKey(u.d) < semanaKey(hojeKey)) && S.pesagemPulada !== semanaKey(hojeKey); };
  const numBr = (v) => { const n = Number(String(v ?? "").replace(",", ".")); return n > 0 ? Math.round(n * 10) / 10 : null; };
  const fmt1 = (v) => String(v).replace(".", ",");
  function pesagemForm(compacto) {
    const u = ultMedida(), extras = CORPO_MED.filter(([k]) => u?.[k]);
    const campo = ([k, l]) => `<label>${l} (cm)<input name="${k}" inputmode="decimal" placeholder="${u?.[k] ? fmt1(u[k]) : "—"}"></label>`;
    return `<form class="pz-form" data-pesagem>
      <label class="pz-peso">Peso (kg)<input name="peso" inputmode="decimal" required placeholder="${u?.peso ? fmt1(u.peso) : S.perfil.peso || "ex.: 80,5"}"></label>
      <div class="pz-grid">${(compacto && extras.length ? extras : CORPO_MED.slice(0, 2)).map(campo).join("")}</div>
      <details class="pz-mais"><summary>Mais medidas (opcional)</summary><div class="pz-grid">${CORPO_MED.filter(([k]) => !(compacto && extras.length ? extras : CORPO_MED.slice(0, 2)).some(([x]) => x === k)).map(campo).join("")}</div></details>
      <p class="pz-dica">Meça sempre do mesmo jeito: de manhã, em jejum, antes de treinar. Fita métrica na altura do umbigo para a cintura.</p>
      <div class="pz-acoes"><button type="submit" class="btn btn-blue">Salvar · +${XP.pesagem} XP</button>${compacto ? `<button type="button" class="lnk-btn" data-pesagem-pular>Pular esta semana</button>` : ""}</div>
    </form>`;
  }
  function pesagemHome() {
    if (!pesagemPendente()) return "";
    const u = ultMedida();
    return `<div class="pz-card"><div class="pz-head"><span class="pz-ic">⚖️</span><div><b>Pesagem da semana</b><small>${u ? `Última: ${fmt1(u.peso)} kg em ${ddmm(u.d)}. Como está hoje?` : "Anote seu peso e medidas para ver a evolução semana a semana."}</small></div></div>${pesagemForm(true)}</div>`;
  }
  // Linha do peso (SVG) e a diferença de cada medida entre a primeira e a última pesagem
  function evolucaoCorpoHtml() {
    const ms = medidas();
    if (!ms.length) return `<div class="pz-card"><div class="pz-head"><span class="pz-ic">⚖️</span><div><b>Evolução do corpo</b><small>Registre peso e medidas uma vez por semana e acompanhe aqui.</small></div></div>${pesagemForm(false)}</div>`;
    const ps = ms.filter((m) => m.peso), a = ms[0], z = ms[ms.length - 1];
    const dif = (k) => { const pr = ms.find((m) => m[k]), ul = [...ms].reverse().find((m) => m[k]); return pr && ul && pr !== ul ? Math.round((ul[k] - pr[k]) * 10) / 10 : null; };
    // verde quando a mudança vai na direção do objetivo (cintura e quadril descendo; peso descendo, ou subindo para quem quer massa)
    const sinal = (v, un, k = "peso") => { if (v == null) return ""; const quer = k === "peso" ? (S.quiz?.objetivo === "massa" ? 1 : -1) : k === "cintura" || k === "quadril" ? -1 : 0; return `<em class="${v && quer ? (Math.sign(v) === quer ? "bom" : "ruim") : ""}">${v > 0 ? "+" : ""}${fmt1(v)} ${un}</em>`; };
    let svg = "";
    if (ps.length > 1) {
      const W = 300, H = 80, min = Math.min(...ps.map((m) => m.peso)) - 0.5, max = Math.max(...ps.map((m) => m.peso)) + 0.5;
      const pts = ps.map((m, i) => [Math.round((i / (ps.length - 1)) * (W - 12)) + 6, Math.round(H - 8 - ((m.peso - min) / (max - min)) * (H - 16))]);
      svg = `<svg class="pz-linha" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="Peso de ${fmt1(ps[0].peso)} a ${fmt1(ps[ps.length - 1].peso)} kg"><polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join("")}</svg>`;
    }
    const linhas = [["peso", "Peso", "kg"], ...CORPO_MED.map(([k, l]) => [k, l, "cm"])].filter(([k]) => ms.some((m) => m[k]));
    return `<div class="pz-card">
      <div class="pz-head"><span class="pz-ic">⚖️</span><div><b>Evolução do corpo</b><small>${ms.length} ${ms.length === 1 ? "pesagem" : "pesagens"} · desde ${ddmm(a.d)}</small></div></div>
      <div class="pz-resumo"><span><small>Peso atual</small><b>${z.peso ? fmt1(z.peso) + " kg" : "—"}</b></span><span><small>Desde o início</small><b>${sinal(dif("peso"), "kg") || "—"}</b></span></div>
      ${svg}
      ${linhas.length > 1 ? `<table class="pz-tab"><thead><tr><th></th><th>Início</th><th>Agora</th><th></th></tr></thead><tbody>${linhas.map(([k, l, un]) => { const pr = ms.find((m) => m[k]), ul = [...ms].reverse().find((m) => m[k]); return `<tr><th>${l}</th><td>${fmt1(pr[k])}</td><td>${fmt1(ul[k])}</td><td>${sinal(dif(k), un, k)}</td></tr>`; }).join("")}</tbody></table>` : ""}
      ${pesagemPendente() ? pesagemForm(true) : `<p class="pz-dica">Próxima pesagem na segunda-feira.</p>`}
    </div>`;
  }
  document.addEventListener("submit", (ev) => {
    const f = ev.target.closest("[data-pesagem]");
    if (!f) return;
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f)), peso = numBr(d.peso);
    if (!peso || peso < 25 || peso > 350) { toast("Confira o peso."); return; }
    const reg = { d: hojeKey, peso };
    for (const [k] of CORPO_MED) { const v = numBr(d[k]); if (v && v > 10 && v < 250) reg[k] = v; }
    const ant = ultMedida();
    S.medidas = [...(S.medidas || []).filter((m) => m.d !== hojeKey), reg].sort((a, b) => a.d.localeCompare(b.d)).slice(-104);
    S.perfil.peso = String(peso); save(); render();
    const dp = ant?.peso ? Math.round((peso - ant.peso) * 10) / 10 : null;
    toast(dp == null ? "Pesagem salva! ⚖️" : dp < 0 ? `${fmt1(-dp)} kg a menos desde ${ddmm(ant.d)}! 🔥` : dp > 0 ? `+${fmt1(dp)} kg desde ${ddmm(ant.d)}. Anotado ✍️` : "Mesmo peso da última vez. Anotado ✍️", 3500);
  });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-pesagem-pular]")) { S.pesagemPulada = semanaKey(hojeKey); save(); render(); } });
  document.addEventListener("click", (e) => {
    const tr = e.target.closest("a[data-ac-scroll]");
    if (tr) { const id = tr.dataset.acScroll; setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 120); }
    const b = e.target.closest("[data-sensei]");
    if (!b) return;
    const id = b.dataset.sensei, m = SENSEI_DE[id];
    if (!m) return;
    S.sensei = S.sensei || {};
    S.sensei[hojeKey] = S.sensei[hojeKey] || {};
    S.sensei[hojeKey][id] = !S.sensei[hojeKey][id];
    save();
    registrarSensei();
    conferirXp(false, S.sensei[hojeKey][id] ? `Missão do Sensei · ${m.t}` : "");
    render();
    if (uid) { sincronizar(); if (typeof incSincronizar === "function" && IG.lista) incSincronizar(); }
  });
  function missoesHome() {
    const ms = missoesDe(hojeKey), feitas = ms.filter((m) => m.ok).length, cs = chefes(), mortos = cs.filter((c) => c.derrotado).length;
    const prox = cs.filter((c) => c.tem && !c.derrotado).sort((a, b) => a.hp - b.hp)[0];
    return `<div class="ms-card">
      <div class="ms-head"><span class="ms-k">Missões do dia</span><span class="ms-t" data-renova>renovam em ${renovaEm()}</span></div>
      ${ms.map((m) => `<div class="ms-row${m.ok ? " ok" : ""}"><span class="ms-ic">${m.ok ? "✓" : m.ic}</span><div class="ms-txt"><b>${esc(m.t)}</b><span class="ms-bar"><i style="width:${m.pct}%"></i></span></div><span class="ms-v">${m.ok ? `+${XP.missao} XP` : esc(m.fmt(m.valor, m.alvoV))}</span></div>`).join("")}
      <p class="ms-bonus">${feitas >= ms.length ? `🏆 Todas cumpridas: +${XP.missoesTodas} XP de bônus!` : `Cumpra as ${ms.length} e ganhe <b>+${XP.missoesTodas} XP</b> de bônus (${feitas}/${ms.length})`}</p>
      ${LIGAS_CHEFES ? `<a class="ms-chefes" href="#/chefes"><span>⚔️ Chefes <b>${mortos}/${cs.length}</b></span><span>${prox ? `${prox.img ? `<img class="ms-ch-img" src="${prox.img}" alt="">` : prox.ic || ""} ${esc(prox.nome)} · HP ${prox.hp}%` : "Ver batalhas"} ›</span></a>` : ""}
    </div>`;
  }
  setInterval(() => {
    const t = renovaEm();
    document.querySelectorAll("[data-renova]").forEach((el) => { el.textContent = `renovam em ${t}`; });
  }, 30000);

  /* ==========================================================
     Quiz de entrada (uma pergunta por tela, XP por resposta) e Ficha de atleta.
     A ficha começa estimada pelas respostas e passa a usar os treinos reais dos últimos 28 dias:
     FOR (séries de força), AGI (core e treinos metabólicos: WODs e vídeos), RES (cardio), DIS (constância).
     As respostas também preenchem a entrevista do Coach (Hipertrofia, Calistenia 21 dias, Corrida).
     ========================================================== */
  const QZ_XP = 10; // 6 perguntas valem XP: a ficha inteira (60) fica abaixo do nível 2 (80), que vem do primeiro treino
  const QUIZ = [
    { k: "sexo", kicker: "Seu personagem", q: "Pra começar, você é:", sub: "Define a arte do seu personagem. Ele evolui de Recruta a Imortal conforme você treina.", semXp: true, grade: true, op: [["m", `<img src="assets/classes/avatar/recruta-m.webp" alt="">`, "Homem"], ["f", `<img src="assets/classes/avatar/recruta-f.webp" alt="">`, "Mulher"]] },
    { k: "objetivo", kicker: "Objetivo", q: "Qual é a sua quest principal?", op: [["massa", "💪", "Ganhar massa muscular"], ["gordura", "🔥", "Perder gordura"], ["forca", "🏋️", "Ganhar força"], ["saude", "❤️", "Condicionamento e saúde"], ["correr", "🏃", "Correr mais e melhor"], ["wod", "⏱️", "Melhorar no WOD"]] },
    { k: "flexoes", kicker: "Teste de fundamento · Empurrar", q: "Quantas flexões você faz seguidas?", sub: "Sem pressa e sem mentir pro Sensei: é isso que define seu degrau de Empurrar.", op: [["0", "🌱", "Ainda não faço", "Começo na flexão de joelhos ou inclinada"], ["5", "⚡", "1 a 9", "Degrau inicial da flexão"], ["15", "🔥", "10 a 24", "Flexão firme, rumo ao diamante"], ["25", "🦾", "25 ou mais", "Empurrar avançado"]] },
    { k: "barraTeste", kicker: "Teste de fundamento · Puxar", q: "E barra fixa, você faz?", sub: "Define seu degrau de Puxar. Não ter barra não impede nada: o treino se adapta ao seu campo.", op: [["sem", "🙌", "Não tenho barra / nunca tentei", "Puxar começa na remada"], ["0", "🌱", "Tenho, mas ainda não subo", "Negativas e australianas"], ["3", "⚡", "Faço 1 a 5", "Barra em construção"], ["8", "🦾", "Faço 6 ou mais", "Puxar avançado"]] },
    { k: "local", kicker: "Campo de treino", q: "Onde você vai treinar?", op: [["casa", "🏠", "Em casa, sem equipamento"], ["casa-equipamentos", "🧰", "Em casa, com equipamentos"], ["academia", "🏢", "Na academia"], ["box", "⏱️", "Num box de CrossFit"], ["rua", "🌳", "Ao ar livre, correndo"], ["praca", "🏞️", "Na praça, com equipamentos"]] },
    { k: "arsenal", kicker: "Seu arsenal", q: "Quais equipamentos você tem em casa?", sub: `Pode marcar mais de um. O Sensei monta os treinos só com o que você tem, e dá para mudar depois ${ENXUTO ? "em Herói, Meus equipamentos" : "no Salão do Herói, no Vilarejo"}.`, semXp: true, multi: true,
      op: (window.FITAI_INVENTARIO?.ITENS || []).filter((i) => i.eq && !i.semLoja).map((i) => [i.id, window.FITAI_INVENTARIO.icone(i.id, "qz-inv"), i.curto]) },
    { k: "rotina", kicker: "Sua rotina", q: "Quanto tempo por semana?", sub: "Escolha o ritmo que você sustenta. Constância vence intensidade.", op: [["2x30", "🌱", "2x por semana · 30 min", "Começo leve e constante"], ["3x30", "📅", "3x por semana · 30 min", "O clássico que funciona"], ["3x45", "🔥", "3x por semana · 45 min", "Mais volume, mesmo ritmo"], ["4x45", "⚡", "4x por semana · 45 min", "Evolução acelerada"], ["5x60", "🦾", "5x por semana · 1 hora", "Modo quest diária"]] },
    { k: "obst", kicker: "Seus inimigos", q: "O que mais atrapalha o seu treino?", sub: "Pode marcar mais de um.", multi: true, op: [["tempo", "⏳", "Falta de tempo"], ["ritmo", "📉", "Começo e paro"], ["saber", "🤔", "Não sei o que fazer"], ["chato", "😴", "Enjoo do treino"], ["dor", "🩹", "Dor ou lesão"], ["nada", "✅", "Nada, só quero evoluir"]] },
  ];
  const LOCAL_LEGADO = { barra: "Em casa, com barra fixa", halteres: "Em casa, com halteres" };
  const qzTxt = (k, v) => QUIZ.find((p) => p.k === k)?.op.find((o) => o[0] === v)?.[2] || (k === "local" ? LOCAL_LEGADO[v] : null) || v || "—";
  // Quiz antigo guardava o equipamento dentro do local. Ao refazer, vira o local novo
  // e o item já entra marcado no arsenal, sem apagar o que a pessoa já tinha salvo.
  const qzNormalizarLocal = (r) => {
    if (r.local === "barra" || r.local === "halteres") {
      const item = r.local;
      r.local = "casa-equipamentos";
      r.arsenal = [...new Set([...(Array.isArray(r.arsenal) ? r.arsenal.filter((x) => x !== "nada") : []), item])];
    }
    return r;
  };
  // Nível derivado do teste real (flexões + barra), compatível com S.nivel e com o Coach
  const nivelDoTeste = (r) => {
    if (r.nivel && r.flexoes === undefined) return r.nivel; // quiz antigo salvo
    const f = Number(r.flexoes || 0), b = r.barraTeste === "sem" ? 0 : Number(r.barraTeste || 0);
    return f >= 25 || b >= 6 ? "Avançado" : f >= 10 || b >= 1 ? "Intermediário" : "Iniciante";
  };
  const fundamentosTxt = (r) => r.flexoes === undefined ? "" :
    `Teste de fundamentos do quiz: flexões seguidas ${qzTxt("flexoes", r.flexoes)} (degrau de Empurrar), barra fixa ${qzTxt("barraTeste", r.barraTeste)} (degrau de Puxar); Agachar começa no agachamento livre e progride para afundo/búlgaro conforme o histórico. Monte os treinos nesses degraus.`;
  // Rotina fundida (dias x tempo) derivando os campos antigos que o Coach espera
  const rotinaDerivada = (r) => { const m = /^(\d)x(\d+)$/.exec(r.rotina || ""); if (m) { r.dias = m[1]; r.tempo = m[2]; } };
  // Hierarquia de mestres (2026-12-12): principais Mei/Takeshi/Orion; auxiliares
  // Zion e Kaya (corrida), Kenji (HIIT) e Freya (CrossFit/WOD). Auxiliar NÃO entra
  // no quiz (confunde): a sugestão aparece na home após o 1º treino concluído.
  // Desafio 7 dias é bônus independente de modalidade e os bosses seguem intactos.
  const MESTRES_PRINCIPAIS = ["calistenia", "hibrido", "academia"];
  const MESTRES_AUXILIARES = ["corrida", "insanos", "cross"];
  const auxiliarSugerido = (r) => r?.objetivo === "correr" ? "corrida"
    : ["gordura", "saude"].includes(r?.objetivo) ? "insanos"
    : r?.objetivo === "wod" ? "cross" : null;
  const auxiliarOk = (k) => MESTRES_AUXILIARES.includes(k) && !!TRILHAS[k];
  const nomeAuxiliar = (k) => ESTILOS[ESTILO_DA_TRILHA[k]]?.mestre || TRILHAS[k]?.nome || k;
  // Card da home: auxiliar ativo (com desligar) ou sugestão pós-1º treino.
  function auxiliarHome() {
    if (auxiliarOk(S.auxiliar)) {
      const k = S.auxiliar, T = TRILHAS[k];
      return `<div class="section"><div class="sec-head"><h2>${T.ic} Mestre auxiliar</h2></div>
        <p class="note"><b>${esc(nomeAuxiliar(k))}</b> · ${esc(T.nome)} — complemento de até 2 sessões curtas por semana, sem substituir seu mestre principal.</p>
        <div class="ac-acoes"><button type="button" class="btn btn-outline" data-auxiliar-off>Desligar auxiliar</button></div>
        <p class="note">Desligar não apaga XP nem progresso.</p></div>`;
    }
    const recusadoEm = typeof S.auxiliarRecusado === "string" ? S.auxiliarRecusado : null;
    if ((recusadoEm && diffDays(parseKey(recusadoEm), hoje) < 7) || treinosFeitos() < 1) return "";
    const sug = auxiliarSugerido(S.quiz);
    const opcoes = MESTRES_AUXILIARES.filter(auxiliarOk)
      .sort((a, b) => (b === sug) - (a === sug));
    if (!opcoes.length) return "";
    return `<div class="section"><div class="sec-head"><h2>⚔️ Quer um mestre auxiliar?</h2></div>
      <p class="note">Primeiro treino feito. O <b>mestre auxiliar</b> é um complemento: adiciona até 2 sessões curtas por semana sem substituir seu mestre principal.${sug ? ` Pelo seu objetivo, <b>${esc(nomeAuxiliar(sug))}</b> combina com você.` : ""} Dá para desligar quando quiser, sem perder XP.</p>
      <div class="ac-acoes">${opcoes.map((k) => `<button type="button" class="btn ${k === sug ? "btn-blue" : "btn-outline"}" data-auxiliar="${k}">${TRILHAS[k].ic} ${esc(nomeAuxiliar(k))}${k === sug ? " · recomendado" : ""}</button>`).join("")}
      <button type="button" class="btn btn-outline" data-auxiliar-off>Agora não</button></div></div>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-auxiliar],[data-auxiliar-off]"); if (!b) return;
    if (b.hasAttribute("data-auxiliar-off")) {
      const tinha = auxiliarOk(S.auxiliar);
      S.auxiliar = null; S.auxiliarRecusado = hojeKey; save(); render();
      toast(tinha ? "Auxiliar desligado. Seu XP e progresso ficam. 💪" : "Sem auxiliar por agora. Dá para ligar depois. 💪", 3500);
      return;
    }
    const k = b.dataset.auxiliar; if (!auxiliarOk(k)) return;
    S.auxiliar = k; S.auxiliarRecusado = false; save(); render();
    toast(`${nomeAuxiliar(k)} agora é seu mestre auxiliar. ⚔️`, 3500);
  });
  function trilhaSugerida(r) {
    if (r.local === "academia" || r.local === "halteres" || (r.local === "casa-equipamentos" && (r.arsenal || []).includes("halteres")) || r.objetivo === "massa") return "academia";
    if (r.local === "barra" || r.local === "praca" || r.objetivo === "forca") return "calistenia";
    return "hibrido";
  }
  // Local NÃO restringe trilha nem programa: quem treina na academia pode fazer o Treino do
  // Ronin (tem tudo lá), quem está em casa pode escolher qualquer mestre. O local só informa
  // o Coach e o arsenal.
  const MESTRE_TXT = { get insanos() { return temInsanity() ? "HIIT e cardio em vídeo" : "HIIT e cardio em casa"; }, calistenia: "Peso do corpo: força e habilidades", academia: "Hipertrofia na academia", corrida: "Corrida com fortalecimento", cross: "O WOD do seu box", hibrido: "Vídeos + força, do seu jeito" };
  function quizPassos(modo, r) {
    if (modo !== "onboarding") return QUIZ.filter((p) => p.k !== "arsenal" || r.local === "casa-equipamentos");
    // Entrada: nome e o básico → escolha do caminho (o mestre) → o resto, já do jeito do caminho escolhido
    const Q = (k) => QUIZ.find((p) => p.k === k), sug = trilhaSugerida(r);
    const ps = [{ k: "nome", kicker: "Seu nome de guerra", q: "Como você quer ser chamado?", sub: "É o nome que aparece no ranking e que o seu Sensei vai usar.", semXp: true, texto: true }, Q("sexo"),
      { k: "trilha", kicker: "Mestre principal", q: "Quem vai te treinar?", sub: "Seu mestre principal monta o treino da semana: Mei (calistenia), Takeshi (híbrido) ou Orion (academia). Dá para trocar depois, sem perder o XP.", semXp: true, mestres: true, sug,
        op: trilhasVisiveis().filter(([k]) => MESTRES_PRINCIPAIS.includes(k)).sort(([a], [b]) => (b === sug) - (a === sug)).map(([k, x]) => [k, x.ic, x.nome, x.desc, k === sug]) },
      Q("objetivo")];
    // Auxiliar fora do quiz: sugestão na home após o 1º treino (auxiliarHome).
    ps.push(Q("flexoes"), Q("barraTeste"));
    if (r.trilha) ps.push(Q("local")); // todas as opções, sempre: local não trava caminho nenhum
    if (r.trilha && r.local === "casa-equipamentos") ps.push(Q("arsenal")); // equipamentos só depois de escolher casa com equipamentos
    ps.push(Q("rotina"));
    if (!ENXUTO) ps.push(Q("obst")); // modo enxuto: uma pergunta a menos (os "inimigos" só enfeitavam a ficha)
    if (r.trilha === "hibrido" && IA.c21) ps.push({ k: "forca", kicker: "Dias de força", q: "Nos dias de força, você prefere…", semXp: true,
      op: [["hiper", "🏋️", "Academia"], ["c21", "🤸", "Calistenia"]] });
    if (r.trilha && TRILHAS[r.trilha] && etapaAtual(r.trilha).prog === "plano") ps.push({ k: "semana", kicker: "Caminho do Monge", q: "Em qual semana do programa você está?", semXp: true,
      op: PROGRAMA.map((s, i) => [String(i + 1), "📆", `Semana ${i + 1}`, s.nome]) });
    return ps;
  }
  const qzRespondida = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && v !== "");

  let QZ = null;
  function quizRender() {
    const box = $("#quiz"); if (!box || !QZ) return;
    const ps = quizPassos(QZ.modo, QZ.r), p = ps[QZ.i];
    if (p.k === "arsenal") QZ.r.arsenal = [...new Set((Array.isArray(QZ.r.arsenal) ? QZ.r.arsenal : []).filter((x) => x !== "nada"))];
    const sel = QZ.r[p.k];
    const xp = QUIZ.filter((x) => !x.semXp && qzRespondida(QZ.r[x.k])).length * QZ_XP;
    const on = (v) => (p.multi ? (sel || []).includes(v) : sel === v);
    box.innerHTML = `<div class="qz-top">
        <button type="button" class="qz-voltar" data-qz-voltar ${QZ.i === 0 && QZ.modo === "onboarding" ? "hidden" : ""}>← voltar</button>
        <div class="qz-bar" role="progressbar" aria-valuenow="${QZ.i}" aria-valuemax="${ps.length}"><i style="width:${Math.round((QZ.i / ps.length) * 100)}%"></i></div>
        <span class="qz-xp" id="qz-xp">⚡ <b>${xp}</b> XP</span>
      </div>
      <div class="qz-body">
        <p class="qz-kicker">${esc(p.kicker)}</p>
        <h1 class="qz-q">${esc(p.q)}</h1>
        <p class="qz-meta">Pergunta ${QZ.i + 1} de ${ps.length}${p.semXp ? "" : ` · vale <b>+${QZ_XP} XP</b>`}</p>
        ${p.sub ? `<p class="qz-sub">${esc(p.sub)}</p>` : ""}
        ${p.texto ? `<form class="qz-nome" data-qz-nome><input name="nome" maxlength="30" autocomplete="nickname" value="${esc(sel || S.apelido || S.user?.primeiro || "")}" placeholder="Seu nome ou apelido"><button type="button" class="btn btn-blue qz-ok">Continuar</button></form>`
        : p.mestres ? qzMestres(p, sel) : `<div class="qz-ops${p.grade ? " grade" : ""}">${p.op.map(([v, ic, t, sub, rec]) => `<button type="button" class="qz-op${on(v) ? " on" : ""}${rec ? " rec" : ""}" data-qz="${esc(v)}">
          <span class="qz-ic">${ic}</span><span class="qz-t"><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span>${rec ? `<span class="qz-rec">Recomendada</span>` : ""}</button>`).join("")}</div>`}
        ${p.multi ? `<button type="button" class="btn btn-blue qz-ok" data-qz-ok ${(sel || []).length ? "" : "disabled"}>Continuar</button>` : ""}
      </div>`;
    box.scrollTop = 0;
  }
  // "Escolha seu caminho": os 6 mestres oficiais, os mesmos para todo mundo (o sexo do quiz nivela o
  // treino, não escolhe o mestre). Zion e Kaya são uma carta duo só.
  function qzMestres(p, sel) {
    return `<div class="qz-mestres">${p.op.map(([k]) => { const e = ESTILO_DA_TRILHA[k], E = ESTILOS[e], T = TRILHAS[k];
        return `<button type="button" class="qz-mestre${sel === k ? " on" : ""}${k === p.sug ? " rec" : ""}" data-qz="${k}">
          ${k === p.sug ? `<span class="qz-rec">Recomendado</span>` : ""}<img src="${E.carta}" alt="Carta de ${esc(E.mestre)}" loading="lazy">
          <b>${E.ic} ${esc(E.mestre)}</b><span class="qz-m-est">${E.titulo} ${esc(E.nome)}</span><small>${T.ic} ${esc(T.nome)} · ${esc(MESTRE_TXT[k] || "")}</small></button>`; }).join("")}</div>`;
  }
  function startQuiz(modo) {
    const box = $("#quiz"); if (!box) return;
    evento("quiz_inicio", { modo });
    QZ = { modo, i: 0, r: modo === "onboarding" ? {} : qzNormalizarLocal(Object.fromEntries(QUIZ.map((p) => [p.k, S.quiz?.[p.k]]).filter(([, v]) => v !== undefined))), ocupado: false };
    quizRender();
    box.onsubmit = (e) => { if (e.target.closest("[data-qz-nome]")) { e.preventDefault(); box.querySelector("[data-qz-nome] .qz-ok")?.click(); } };
    box.onclick = (e) => {
      if (!QZ || QZ.ocupado) return;
      const ps = quizPassos(QZ.modo, QZ.r), p = ps[QZ.i];
      if (e.target.closest("[data-qz-voltar]")) {
        if (QZ.i > 0) { QZ.i--; quizRender(); } else location.hash = S.ficha ? "#/ficha" : "#/evolucao";
        return;
      }
      if (p.texto) {
        if (!e.target.closest("[data-qz-ok], .qz-ok")) return;
        e.preventDefault();
        const v = String(box.querySelector("[data-qz-nome] input")?.value || "").trim().replace(/\s+/g, " ").slice(0, 30);
        if (!v) { toast("Digite um nome ou apelido."); return; }
        QZ.r.nome = v; return quizAvancar(p);
      }
      if (e.target.closest("[data-qz-ok]")) return quizAvancar(p);
      const b = e.target.closest("[data-qz]"); if (!b) return;
      const v = b.dataset.qz;
      if (p.multi) {
        let a = [...(QZ.r[p.k] || [])];
        a = a.includes(v) ? a.filter((x) => x !== v) : v === "nada" ? ["nada"] : [...a.filter((x) => x !== "nada"), v];
        QZ.r[p.k] = a; quizRender(); return;
      }
      QZ.r[p.k] = v;
      box.querySelectorAll(".qz-op").forEach((x) => x.classList.toggle("on", x === b));
      quizAvancar(p, b);
    };
  }
  function quizAvancar(p, alvo) {
    const box = $("#quiz"), ganhou = !p.semXp && !QZ.contado?.[p.k];
    QZ.contado = { ...(QZ.contado || {}), [p.k]: true };
    if (ganhou) {
      const xp = $("#qz-xp"); if (xp) { xp.querySelector("b").textContent = QUIZ.filter((x) => !x.semXp && qzRespondida(QZ.r[x.k])).length * QZ_XP; xp.classList.remove("pop"); void xp.offsetWidth; xp.classList.add("pop"); }
      if (alvo) { const f = document.createElement("span"); f.className = "qz-float"; f.textContent = `+${QZ_XP} XP`; alvo.appendChild(f); }
    }
    QZ.ocupado = true;
    setTimeout(() => {
      QZ.ocupado = false;
      if (!$("#quiz")) return;
      QZ.i++;
      if (QZ.i >= quizPassos(QZ.modo, QZ.r).length) quizFim(); else quizRender();
    }, alvo ? 420 : 120);
    void box;
  }
  function quizFim() {
    const r = qzNormalizarLocal(QZ.r), modo = QZ.modo;
    evento("quiz_fim", { modo });
    if (r.local === "casa") r.arsenal = ["nada"];
    else if (r.local !== "casa-equipamentos" && r.arsenal === undefined && Array.isArray(S.quiz?.arsenal)) r.arsenal = [...S.quiz.arsenal]; // trocar de local não apaga arsenal salvo
    rotinaDerivada(r); r.nivel = nivelDoTeste(r);
    S.quiz = { ...Object.fromEntries(QUIZ.map((p) => [p.k, r[p.k]])), nivel: r.nivel, dias: r.dias, tempo: r.tempo, em: hojeKey };
    if (modo === "onboarding") {
      S.nivel = r.nivel; S.trilha = r.trilha; if (!auxiliarOk(S.auxiliar)) S.auxiliar = null; // auxiliar só depois, na home
      delete S.mestreG; // elenco unificado: o mestre vem da disciplina, não do sexo (que segue em S.quiz.sexo)
      if (r.nome) { S.apelido = r.nome; if (uid && sb) sb.from("perfis").update({ nome: r.nome }).eq("id", uid).then(({ error }) => { if (!error && S.user) { S.user.nome = r.nome; S.user.primeiro = r.nome.split(" ")[0]; save(); } }); }
      if (r.forca) S.forca = r.forca;
      const at = etapaAtual();
      escolherPrograma(at.prog);
      if (at.prog === "plano") S.inicio = keyOf(addDays(mondayOf(hoje), -((Number(r.semana) || 1) - 1) * 7));
    }
    if (["casa", "casa-equipamentos", "academia"].includes(r.local)) { // o arsenal do quiz entra no inventário (os itens de suporte ficam)
      const base = r.local === "academia" ? [...(Array.isArray(S.inventario) ? S.inventario.filter((id) => INV.ITENS.find((i) => i.id === id)?.eq) : []), "passe"] : (r.arsenal || []).filter((x) => x !== "nada");
      const suporte = Array.isArray(S.inventario) ? S.inventario.filter((id) => !INV.ITENS.find((i) => i.id === id)?.eq) : [];
      S.inventario = [...new Set([...base, ...suporte])];
    }
    preencherCoach(S.quiz);
    novaFicha();
    save();
    QZ = null;
    const box = $("#quiz");
    box.onclick = null;
    box.classList.add("fc-tela");
    box.innerHTML = fichaHtml(modo === "onboarding" ? "onboarding" : "nova");
    box.scrollTop = 0;
  }

  /* Respostas do quiz que valem para a entrevista do Coach: só as que batem com uma opção dele (as outras ele pergunta) */
  const qzObjetivo = (mapa) => (q) => mapa[q.objetivo] || (q.objetivo ? qzTxt("objetivo", q.objetivo) : undefined);
  const qzLocal = (mapa) => (q) => mapa[q.local] || (q.local ? qzTxt("local", q.local) : undefined);
  const QZ_COACH = {
    hiper: { sexo: (q) => ({ m: "Masculino", f: "Feminino" }[q.sexo]), objetivo: qzObjetivo({ massa: "Ganhar massa muscular", gordura: "Perder gordura", forca: "Ganhar força", saude: "Saúde e condicionamento" }),
      dias: (q) => q.dias, tempo: (q) => ({ 45: "45 min", 60: "1 hora" }[q.tempo]), local: qzLocal({ academia: "Academia completa", halteres: "Em casa com halteres", box: "Academia completa" }) },
    c21: { sexo: (q) => ({ m: "Masculino", f: "Feminino" }[q.sexo]), objetivo: qzObjetivo({ gordura: "Perder gordura", forca: "Ganhar força (primeira barra, mais flexões)", saude: "Condicionamento e saúde" }),
      nivel: (q) => IA.c21?.passos.find((p) => p.k === "nivel")?.op[{ Iniciante: 0, "Intermediário": 1, "Avançado": 2 }[q.nivel]],
      equipamento: (q) => { const a = Array.isArray(q.arsenal) ? q.arsenal : [];
        if (a.includes("barra") && a.some((x) => /paralel/.test(x))) return "Barra fixa e paralelas";
        if (a.includes("barra") || q.local === "barra" || q.local === "praca") return "Tenho barra fixa";
        return ({ academia: "Barra fixa e paralelas", box: "Barra fixa e paralelas" }[q.local]) || (q.local ? "Só peso do corpo" : undefined); },
      dias: (q) => (Number(q.dias) >= 3 ? q.dias : undefined),
      tempo: (q) => ({ 20: "20 min", 30: "30 min", 45: "45 min", 60: "45 min" }[q.tempo]) },
    glad: { sexo: (q) => ({ m: "Masculino", f: "Feminino" }[q.sexo]), objetivo: qzObjetivo({ massa: "Ganhar massa muscular", forca: "Ganhar força", gordura: "Definir (perder gordura sem perder músculo)" }),
      local: qzLocal({ academia: "Na academia", box: "Na academia", halteres: "Em casa", casa: "Em casa", barra: "Em casa", rua: "Em casa", praca: "Em casa" }),
      equipamento: (q) => { const a = Array.isArray(q.arsenal) ? q.arsenal : [];
        if (a.includes("halteres") && a.includes("barra")) return "Halteres e barra fixa";
        return ({ halteres: "Halteres", casa: "Só peso do corpo", barra: "Barra fixa", rua: "Só peso do corpo", praca: "Barra fixa" }[q.local]); },
      dias: (q) => (Number(q.dias) >= 3 ? q.dias : undefined), tempo: (q) => ({ 45: "45 min", 60: "1 hora" }[q.tempo]) },
    run: { sexo: (q) => ({ m: "Masculino", f: "Feminino" }[q.sexo]), objetivo: qzObjetivo({ gordura: "Perder gordura", forca: "Híbrido: correr e ganhar força" }),
      forca: qzLocal({ academia: "Academia", box: "Academia", halteres: "Em casa com halteres", casa: "Só peso do corpo", barra: "Barra fixa e peso do corpo", praca: "Barra fixa e peso do corpo" }),
      dias: (q) => (Number(q.dias) >= 3 ? q.dias : undefined), tempo: (q) => ({ 30: "30 min", 45: "45 min", 60: "1 hora" }[q.tempo]) },
  };
  function preencherCoach(q) {
    for (const [pk, m] of Object.entries(QZ_COACH)) {
      const St = S[pk]; if (!IA[pk] || !St || St.plano || (St.etapa || 0) > 0) continue;
      St.pre = {};
      for (const [k, f] of Object.entries(m)) { const v = f(q); if (v) { St.perfil[k] = String(v); St.pre[k] = true; } }
      const fund = fundamentosTxt(q); if (fund) { St.perfil.extra = fund; St.pre.extra = true; }
      if (ENXUTO) coachPadroes(pk, q);
    }
  }
  /* Modo enxuto: a entrevista do Sensei só pergunta o essencial. O que não muda a segurança do treino ganha um padrão
     (foco equilibrado, dias sem preferência, sem "mais alguma coisa") e o que a pessoa já informou não se repete.
     Dor e lesão continuam sempre perguntadas. Tudo dá para mudar com "Mudar a última resposta" ou refazendo o plano. */
  function coachPadroes(pk, q) {
    const St = S[pk], I = IA[pk], tem = (k) => I.passos.some((p) => p.k === k), nv = NIVEIS.findIndex(([v]) => v === q.nivel);
    const pad = { diasSemana: [], extra: "Não, pode montar!", foco: { hiper: "Equilibrado", glad: "Equilibrado", c21: "Corpo todo" }[pk] };
    if ((pk === "hiper" || pk === "glad") && nv > 0) pad.experiencia = ["", "De 6 meses a 2 anos", "Mais de 2 anos"][nv]; // iniciante: pergunta (nunca treinou ou já começou?)
    if (pk === "c21" && nv >= 0) pad.nivel = I.passos.find((p) => p.k === "nivel")?.op[nv];
    for (const k of ["idade", "peso", "altura"]) if (S.perfil?.[k]) pad[k] = String(S.perfil[k]);
    for (const [k, v] of Object.entries(pad)) {
      if (v === undefined || v === "" || !tem(k) || St.pre[k]) continue;
      St.perfil[k] = Array.isArray(v) ? v : String(v); St.pre[k] = true;
    }
  }
  const coachFaltam = (pk) => IA[pk].passos.filter((p) => !S[pk].pre?.[p.k] && (!p.se || p.se(S[pk].perfil) || !S[pk].perfil.local)).length;

  /* ---------- Ficha ---------- */
  const LETRAS = ["E", "D", "C", "B", "A", "S"], RANK_MIN = [0, 20, 35, 50, 65, 80];
  const rankDe = (m) => LETRAS[RANK_MIN.filter((x) => m >= x).length - 1];
  const ATRIB = [["for", "FOR", "Força: séries de empurrar, puxar e pernas"], ["agi", "AGI", "Agilidade: core, treinos metabólicos (WODs e vídeos) e um pouco do cardio"], ["res", "RES", "Resistência: corrida e cardio"], ["dis", "DIS", "Disciplina: treinos na meta da semana e sequência"]];
  const clampA = (v) => Math.max(5, Math.min(99, Math.round(v)));
  function fichaBase(q) {
    const b0 = { Iniciante: 18, "Intermediário": 34, "Avançado": 50 }[q.nivel] ?? 22;
    const x = { for: b0, agi: b0, res: b0, dis: b0 - 6 };
    if (q.objetivo === "massa" || q.objetivo === "forca") x.for += 6;
    if (q.objetivo === "gordura" || q.objetivo === "saude") { x.res += 4; x.agi += 3; }
    if (q.objetivo === "correr") x.res += 7;
    if (q.local === "box") x.agi += 6;
    if (q.local === "rua") x.res += 4;
    if (q.local === "academia") x.for += 4;
    if (q.local === "praca") { x.for += 2; x.agi += 2; }
    if ((q.obst || []).includes("ritmo")) x.dis -= 8;
    if (Number(q.dias) >= 5) x.dis += 4;
    return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, clampA(v)]));
  }
  function fichaReal() {
    const a = keyOf(addDays(hoje, -27)), r28 = linhasLocais().filter((r) => r.data >= a && r.data <= hojeKey), fe = feitas(r28);
    const dias = new Set(fe.map((r) => r.data)).size, v = volumePadroes(r28);
    const metcon = fe.filter((r) => r.programa === "cf" || VP[r.programa]).length;
    const nota = (x, alvo) => 100 * Math.sqrt(Math.min(1, x / alvo));
    return { dias, for: nota(v.empurrar + v.puxar + v.pernas, 360), agi: nota(v.core + metcon * 6 + v.cardio * 0.3, 150), res: nota(v.cardio, 150),
      dis: 85 * Math.min(1, dias / (metaSemana() * 4)) + Math.min(15, sequencia() * 2) };
  }
  function fichaAtual() {
    const base = S.ficha?.base || fichaBase(S.quiz || {}), real = fichaReal(), w = Math.min(1, real.dias / 8);
    const attrs = Object.fromEntries(ATRIB.map(([k]) => [k, clampA(base[k] * (1 - w) + real[k] * w)]));
    const media = Math.round(soma(Object.values(attrs)) / ATRIB.length);
    return { attrs, media, rank: rankDe(media), w, real };
  }
  function novaFicha() {
    S.ficha = { base: fichaBase(S.quiz), criada: S.ficha?.criada || hojeKey, metaIni: hojeKey }; // refazer o quiz não muda a data da primeira ficha (o XP dela)
    novaMeta();
  }
  function novaMeta() {
    const f = fichaAtual();
    Object.assign(S.ficha, { metaIni: hojeKey, rankIni: f.rank, ini: f.attrs, meta: LETRAS[Math.min(LETRAS.length - 1, LETRAS.indexOf(f.rank) + 1)] });
  }
  const OBST = {
    tempo: (q) => ["Falta de tempo", `Treinos de ${q.tempo === "60" ? "1 hora" : `${q.tempo || 30} min`}, ${q.dias || 3}x por semana. Num dia corrido, o Treino de emergência leva 15 min.`],
    ritmo: () => ["Começo e paro", "Sequência, meta da semana e XP mostram o seu ritmo. O Coach analisa o seu último treino sempre que você abre a conversa."],
    saber: () => ["Não sei o que fazer", "O treino do dia já vem pronto, com vídeo de execução e as séries para anotar."],
    chato: () => ["Enjoo do treino", "Desafios com os amigos, conquistas e uma classe nova a cada 5 níveis. Dá para trocar de trilha sem perder o XP."],
    dor: () => ["Dor ou lesão", "Conte ao Coach o que dói: ele adapta os exercícios. Se a dor for forte ou não passar, procure um profissional."],
  };
  function proximoPasso() {
    const k = principal(), x = progDe(k);
    if (k === "plano") { const n = semanaDe(hoje), t = treino(Math.max(0, n), hojeDia); return `Hoje é <b>${DIAS[hojeDia]} da Semana ${Math.max(0, n) + 1}</b>${t ? `: <b>${esc(t.titulo)}</b>` : ""}. Em cada exercício, anote as repetições de cada série.`; }
    if (k === "cf") return "No box, tire uma foto do quadro: eu leio o WOD e lanço o treino. Depois você anota o tempo ou as voltas.";
    if (IA[k]) { const m = coachFaltam(k); return `Agora o Coach monta o seu <b>${esc(x.nome)}</b>. ${m < IA[k].passos.length ? `Já usei as suas respostas: faltam só <b>${m} perguntas</b>.` : `São ${m} perguntas rápidas.`}`; }
    if (VP[k]) { const w = insSemanaDe(k, hoje); return w < 0 ? `A semana 1 do <b>${esc(x.nome)}</b> começa na segunda, ${ddmm(S[k].inicio)}. Até lá, dá para conhecer os vídeos.` : `Você está na <b>semana 1</b> do ${esc(x.nome)}. Abra o treino de hoje, toque em Assistir e marque cada vídeo como feito.`; }
    return "";
  }
  // Mestre que conduz a pessoa: o estilo dos treinos dela ou, antes do primeiro treino, o estilo da trilha escolhida
  /* ---------- Dojo: técnica dos movimentos, guiada pelo Sensei do seu estilo ---------- */
  const DOJO = window.FITAI_DOJO || { trilhas: [], grupos: {}, movimentos: [] };
  const DOJO_MOV = Object.fromEntries(DOJO.movimentos.map((m) => [m.id, m]));
  const DOJO_ABAS = { como: "Como fazer", sensei: "Missões do Sensei", treinos: "Treinos", caminho: "Mudar meu caminho", evolucao: "Minha evolução" };
  const DOJO_ABA_IC = { como: "📖", sensei: "🥋", treinos: "⚔️", caminho: "🛤️", evolucao: "📈" };
  const dojoAbas = new Set(Object.keys(DOJO_ABAS));
  let dojoFiltro = "meu";
  function senseiDe() {
    const e = ESTILO_DA_TRILHA[trilha()] || "ninja", E = ESTILOS[e], g = sexoArte();
    return { e, E, g, nome: E.mestre, carta: E.carta };
  }
  function dojoBanner() {
    const s = senseiDe();
    return `<div class="dj-banner">
      <picture>
        <source media="(min-width: 768px)" srcset="assets/dojo/hero-desktop.jpg">
        <img src="assets/dojo/hero-mobile.jpg" alt="">
      </picture>
      <div class="dj-banner-cap">
        <p class="qz-kicker">⛩️ Dojo · ${s.E.ic} ${esc(s.E.nome)}</p>
        <h1>Sensei ${esc(s.nome)}</h1>
        <p class="dj-banner-fala">“Domine o movimento. O resto vem no treino.”</p>
      </div>
    </div>`;
  }
  function dojoMenu(aba) {
    return `<nav class="dj-menu" aria-label="Áreas do dojo">${Object.entries(DOJO_ABAS).map(([k, nome]) => `<a class="dj-menu-btn${aba === k ? " on" : ""}" href="#/dojo/${k}"><span class="dj-menu-ic">${DOJO_ABA_IC[k]}</span><span class="dj-menu-txt">${esc(nome)}</span></a>`).join("")}</nav>`;
  }
  function dojoPainelComo() {
    const s = senseiDe(), T = DOJO.trilhas[0] || { nome: "Fundamentos", ic: "⛩️", desc: "" };
    const lista = DOJO.movimentos.filter((m) => dojoFiltro === "todos" || m.estilos.includes(s.e));
    const card = (m) => `<a class="dj-card" href="#/dojo/${m.id}">
        <span class="dj-thumb">${m.anim ? `<img src="assets/anim/${m.anim}.jpg" alt="" loading="lazy">` : `<span class="dj-sem">🪢</span>`}</span>
        <span class="dj-nome">${esc(m.nome)}</span><span class="dj-grupo">${esc(DOJO.grupos[m.grupo] || "")}</span></a>`;
    return `<div class="dj-panel">
      <div class="sec-head"><h2>${T.ic} ${esc(T.nome)}</h2><span>${lista.length} movimentos</span></div>
      <p class="note">${esc(T.desc)}</p>
      <div class="seg dj-filtro"><button type="button" class="${dojoFiltro === "meu" ? "on" : ""}" data-dj-filtro="meu">${s.E.ic} Base ${esc(s.E.nome)}</button><button type="button" class="${dojoFiltro === "todos" ? "on" : ""}" data-dj-filtro="todos">Todos os estilos</button></div>
      <div class="dj-grid">${lista.map(card).join("")}</div>
      <p class="note small">Toque num movimento para ver o passo a passo, erros comuns e falar com o Sensei.</p>
    </div>`;
  }
  function dojoPainelSensei() {
    const sn = senseiMissaoDe(hojeKey), ganho = senseiXpDia(hojeKey), max = senseiXpMaxDia(hojeKey);
    return `<div class="dj-panel dj-panel-sensei">
      <div class="sec-head"><h2>🥋 Missões do Sensei</h2><span>+${ganho}/${max} XP</span></div>
      <p class="note">Marque no card quando fizer. Cada missão vale 5–10 XP; juntas, chegam perto de um treino (50 XP) e contam na incursão ⚔️</p>
      <div class="ac-cols ac-cols-sensei ac-cols-scroll dj-sensei-cols" style="--n:${sn.length}">${sn.map((m) => senseiCardHtml(m)).join("")}</div>
      <a class="lnk-btn dj-lnk" href="#/home" data-ac-scroll="ac-energia">Ver na Energia do dia ›</a>
    </div>`;
  }
  function dojoPainelTreinos() {
    const pk = principal(), prog = progDe(pk), { w, d } = ativoHoje(), fe = feito(hojeKey);
    const a = (() => { try { return tgDia(hoje); } catch { return null; } })(), T = TRILHAS[trilha()];
    const planoHref = pk === "plano" ? "#/plano" : `#/${pk}`;
    const itens = [
      { href: fe ? "#/home" : linkBora(w, d), ic: "📅", t: fe ? "Treino de hoje · feito ✓" : (a?.titulo || "Treino de hoje"), s: fe ? "Hidrate e cuide da recuperação" : (a?.descanso ? "Descanso ativo" : "Abrir o dia no calendário") },
      { href: planoHref, ic: T.ic, t: prog?.nome || VP[pk]?.nome || NOME_PROG, s: "Plano e calendário do seu caminho" },
      ...(liberado("plano") ? [{ href: "#/treino/E/0", ic: "⚡", t: "Treino de emergência", s: "15 min · 100/100/100" }] : []),
      { href: "#/coach", ic: "✨", t: "Falar com o Sensei", s: "Dúvidas de execução ou montagem" },
    ];
    return `<div class="dj-panel"><div class="sec-head"><h2>⚔️ Treinos</h2><span>${esc(T.nome)}</span></div>
      <div class="dj-links">${itens.map((x) => `<a class="dj-link" href="${x.href}"><span class="dj-link-ic">${x.ic}</span><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em>›</em></a>`).join("")}</div></div>`;
  }
  function dojoPainelCaminho() {
    const at = etapaAtual(), T = TRILHAS[trilha()];
    return `<div class="dj-panel">
      <div class="sec-head"><h2>🛤️ Mudar meu caminho</h2><span>${T.ic} ${esc(T.nome)}</span></div>
      <p class="note">Troque de trilha quando quiser: o seu XP e as formaturas ficam. O Sensei acompanha o estilo novo.</p>
      ${trilhaHtml()}
      <p class="note small">Etapa atual: <b>${esc(at.nome)}</b> · ${at.i + 1} de ${at.n}</p>
      <a class="btn btn-outline dj-btn-full" href="#/vilarejo">Explorar o vilarejo</a>
    </div>`;
  }
  function dojoPainelEvolucao() {
    const n = meuNivel(), seq = sequencia();
    return `<div class="dj-panel">
      <div class="sec-head"><h2>📈 Minha evolução</h2><span>Nível ${n.nivel}</span></div>
      <div class="dj-evoresumo">
        <div class="dj-evostat"><b>${seq}</b><small>sequência ${seq === 1 ? "dia" : "dias"}</small></div>
        <div class="dj-evostat"><b>${n.xp}</b><small>XP total</small></div>
        <div class="dj-evostat"><b>${esc(n.classe)}</b><small>${n.pct}% p/ nível ${n.nivel + 1}</small></div>
      </div>
      ${fichaMini()}
      <a class="btn btn-blue dj-btn-full" href="#/evolucao">Abrir evolução completa</a>
      <a class="btn btn-outline dj-btn-full" href="#/ficha">Ficha de atleta</a>
    </div>`;
  }
  const dojoPainel = { como: dojoPainelComo, sensei: dojoPainelSensei, treinos: dojoPainelTreinos, caminho: dojoPainelCaminho, evolucao: dojoPainelEvolucao };
  function dojoHome(aba = "como") {
    const painel = dojoPainel[aba] || dojoPainelComo;
    return `<section class="screen has-toolbar dojo">
      ${dojoBanner()}
      ${dojoMenu(aba)}
      <div class="section dj-corpo">${painel()}</div>
      <p class="note small dj-rodape">Dicas do Dojo são apoio educativo — não substituem um profissional de educação física.</p>
    </section>`;
  }
  function dojoMovimento(m) {
    const s = senseiDe(), base = m.estilos.includes(s.e);
    return `<section class="screen has-toolbar dojo">
      <header class="header"><a class="dj-voltar" href="#/dojo">← Dojo</a></header>
      <div class="dj-mov">
        ${m.anim ? `<video class="dj-video" src="assets/anim/${m.anim}.mp4" poster="assets/anim/${m.anim}.jpg" autoplay loop muted playsinline></video>` : `<div class="dj-video dj-sem-video">🪢</div>`}
        <p class="qz-kicker">${esc(DOJO.grupos[m.grupo] || "")}${base ? ` · base do ${esc(s.E.nome)}` : ""}</p>
        <h1>${esc(m.nome)}</h1>
        <p class="note">${esc(m.musculos)}</p>
        <h2 class="dj-h">Como fazer</h2>
        <ol class="dj-passos">${m.passos.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        <h2 class="dj-h">Erros comuns</h2>
        <ul class="dj-erros">${m.erros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="dj-resp">💨 ${esc(m.respira)}</p>
        <div class="dj-nivel"><div><b>⬇️ Para facilitar</b><p>${esc(m.facil)}</p></div><div><b>⬆️ Para evoluir</b><p>${esc(m.dificil)}</p></div></div>
        <p class="dj-estilos">${m.estilos.map((k) => `<span>${ESTILOS[k].ic} ${esc(ESTILOS[k].nome)}</span>`).join("")}</p>
        <button type="button" class="btn btn-blue dj-perguntar" data-dj-perguntar="${m.id}"><img src="${s.carta}" alt="">Perguntar ao Sensei ${esc(s.nome)}</button>
        <p class="note small">Sentiu dor (não o cansaço normal do músculo)? Pare e procure um profissional.</p>
      </div>
    </section>`;
  }
  document.addEventListener("click", (e) => {
    const f = e.target.closest?.("[data-dj-filtro]");
    if (f) { dojoFiltro = f.dataset.djFiltro; render(); return; }
    const q = e.target.closest?.("[data-dj-perguntar]");
    if (q) { const m = DOJO_MOV[q.dataset.djPerguntar]; if (m) openChat(`Sensei, quero acertar a técnica do ${m.nome}. Olhando o meu nível e os meus treinos, qual o ponto que devo cuidar mais e por qual variação começo?`); }
  });
  function mestreHtml() {
    const { E, nome } = senseiDe(), T = TRILHAS[trilha()];
    return `<div class="fc-mestre">
      <p class="qz-kicker">${E.titulo === "Mestra" ? "Sua mestra" : E.titulo === "Mestres" ? "Seus mestres" : "Seu mestre"}</p>
      <img class="fc-mestre-carta" src="${E.carta}" alt="Carta de ${esc(nome)}, ${E.titulo.toLowerCase()} ${esc(E.nome)}">
      <p class="fc-mestre-txt"><b>${esc(nome)}</b>, ${E.titulo.toLowerCase()} ${E.ic} ${esc(E.nome)}, vai te conduzir na trilha <b>${T.ic} ${esc(T.nome)}</b>.</p>
      <p class="fc-mestre-lema">“${esc(E.lema)}”</p>
    </div>`;
  }
  /* Fim do quiz de entrada no modo enxuto: o mestre, o plano e um botão para o primeiro treino (a ficha de atributos fica no Herói) */
  function prontoHtml() {
    const q = S.quiz || {}, k = principal(), x = progDe(k), T = TRILHAS[trilha()];
    const botao = IA[k] && !S[k].plano ? "Montar meu plano com o Sensei" : k === "cf" ? "Ir para o CrossFit" : "Ver meu treino de hoje";
    return `<div class="fc-wrap enx-pronto">
        <p class="qz-kicker gold">Tudo pronto</p>
        <h1 class="fc-h1">${esc(primeiroNome())}, seu caminho está traçado</h1>
        <p class="fc-ganho">⚡ +${xpFicha()} XP para começar</p>
        ${mestreHtml()}
        <div class="fc-grid">
          <div><small>Trilha</small><strong>${T.ic} ${esc(T.nome)}</strong></div>
          <div><small>Programa</small><strong>${esc(x?.nome || "—")}</strong></div>
          <div><small>Frequência</small><strong>${q.dias ? `${q.dias}x por semana` : "—"}</strong></div>
          <div><small>Por treino</small><strong>${q.tempo ? (q.tempo === "60" ? "1 hora+" : `${q.tempo} min`) : "—"}</strong></div>
        </div>
        <p class="qz-kicker">Próximo passo</p><p class="fc-prox">${proximoPasso()}</p>
        <button type="button" class="btn btn-blue fc-btn grande" data-ficha-comecar>${botao}</button>
      </div>`;
  }
  function fichaHtml(modo) {
    if (modo === "onboarding" && ENXUTO) return prontoHtml();
    const q = S.quiz || {}, F = S.ficha, f = fichaAtual(), n = meuNivel(), nova = modo !== "pagina";
    const dias = Math.max(0, Math.min(30, diffDays(parseKey(F.metaIni), hoje))), fim = keyOf(addDays(parseKey(F.metaIni), 30));
    const iMeta = LETRAS.indexOf(F.meta), batida = LETRAS.indexOf(f.rank) >= iMeta, falta = Math.max(0, RANK_MIN[iMeta] - f.media);
    const obst = (q.obst || []).filter((o) => OBST[o]).map((o) => OBST[o](q));
    const bar = ([k, rot, tip]) => { const v = f.attrs[k], d = v - (F.ini?.[k] ?? v);
      return `<div class="fc-attr" title="${esc(tip)}"><b>${rot}</b><span class="fc-bar"><i style="width:${v}%"></i></span><strong>${v}</strong>${!nova && d ? `<em class="${d > 0 ? "up" : "dn"}">${d > 0 ? "+" : ""}${d}</em>` : "<em></em>"}</div>`; };
    const metaTxt = batida ? "Meta batida! 🎉" : dias >= 30 ? "Prazo da meta acabou" : `faltam ${falta} pts`;
    return `${modo === "pagina" ? `<header class="fc-head"><a href="#/evolucao" class="qz-voltar">← voltar</a></header>` : ""}
      <div class="fc-wrap">
        <p class="qz-kicker gold">${nova ? "[ Coach ] · análise concluída" : "Ficha de atleta"}</p>
        ${nova ? `<h1 class="fc-h1">${esc(primeiroNome())}, sua ficha de atleta está pronta</h1>` : ""}
        ${nova ? `<p class="fc-ganho">⚡ +${xpFicha()} XP pela ficha</p>` : ""}
        ${nova ? mestreHtml() : ""}
        <div class="fc-card">
          <div class="fc-top">
            <span class="fc-av metal-${n.metal}"><img src="${avatarClasse(n.slug)}" alt=""></span>
            <div class="fc-id"><strong>${esc(primeiroNome())}</strong><span class="fc-cl">${esc(n.classe)}${estiloAtual().slug ? ` · ${esc(estiloAtual().nome)}` : ""} · nível ${n.nivel}</span>
              <div class="fc-rank"><span>Rank<br>${nova ? "inicial" : "atual"}</span><b class="rk rk-${f.rank}">${f.rank}</b><span>→ meta até<br>${ddmm(fim)}</span><b class="rk rk-${F.meta}">${F.meta}</b></div></div>
          </div>
          ${ATRIB.map(bar).join("")}
          <div class="fc-attr meta"><b>META</b><span class="fc-bar"><i style="width:${Math.round((dias / 30) * 100)}%"></i></span><strong>${dias}/30d</strong><em></em></div>
          <p class="fc-nota">${batida && !nova ? "Meta batida! 🎉 " : !nova ? `${esc(metaTxt)} para o rank ${F.meta}. ` : ""}${f.real.dias ? `Calculada com ${f.real.dias} ${f.real.dias === 1 ? "treino" : "treinos"} dos últimos 28 dias${f.w < 1 ? " e as suas respostas" : ""}.` : "Estimada pelas suas respostas: a cada treino ela passa a usar os seus dados reais."}</p>
          ${!nova && (batida || dias >= 30) ? `<button type="button" class="btn btn-blue fc-btn" data-ficha-meta>Nova meta de 30 dias</button>` : ""}
        </div>
        ${estiloHtml()}
        <div class="fc-grid">
          <div><small>Trilha</small><strong>${TRILHAS[trilha()].ic} ${esc(TRILHAS[trilha()].nome)}</strong></div>
          <div><small>Programa</small><strong>${esc(progDe(principal())?.nome || "—")}</strong></div>
          <div><small>Frequência</small><strong>${q.dias ? `${q.dias}x por semana` : "—"}</strong></div>
          <div><small>Por treino</small><strong>${q.tempo ? (q.tempo === "60" ? "1 hora+" : `${q.tempo} min`) : "—"}</strong></div>
        </div>
        ${obst.length ? `<p class="qz-kicker">Seus inimigos, derrotados</p><div class="fc-obst">${obst.map(([t, s]) => `<div><span>✓</span><p><b>${esc(t)}:</b> ${esc(s)}</p></div>`).join("")}</div>` : ""}
        <details class="fc-leg"><summary>Como os atributos são calculados</summary><ul>${ATRIB.map(([, r, t]) => `<li><b>${r}</b> ${esc(t)}</li>`).join("")}<li>Rank pela média: ${LETRAS.map((x, i) => `${x} ${RANK_MIN[i]}+`).join(" · ")}</li></ul></details>
        ${modo === "onboarding" ? `<p class="qz-kicker">Próximo passo</p><p class="fc-prox">${proximoPasso()}</p><button type="button" class="btn btn-blue fc-btn grande" data-ficha-comecar>Começar 💪</button>`
          : modo === "nova" ? `<button type="button" class="btn btn-blue fc-btn grande" data-ficha-ok>Ver minha ficha</button>`
          : `<button type="button" class="fc-refazer" data-ficha-refazer>Refazer o quiz</button>`}
      </div>`;
  }
  /* ==========================================================
     Vilarejo (aba): o mapa com atalhos para os prédios. Salão do Herói = herói e Arsenal (inventário), Fortaleza = clãs, Mercado = itens com
     link de afiliado, Taverna = grupos, Arena = desafios, Dojo = técnica, Praça = álbum de cartas.
     O inventário (S.inventario) vai no config do perfil e o Sensei só usa exercícios que dá para fazer com ele.
     ========================================================== */
  /* ---------- Nexus Quest Pro: plano pago (sem cobrança ainda). O plano vem do Supabase (meu_plano);
     a tela mede o interesse ("Quero ser Pro") antes de existir preço. ---------- */
  const ehPro = () => S.plano === "pro" || donoAtivo();
  async function carregarPlano() {
    if (!sb || !uid) return;
    try {
      const { data, error } = await sb.rpc("meu_plano");
      if (error) return; // banco sem a função ainda: mantém como estava
      if (data?.plano) {
        const mudou = S.plano !== data.plano || S.acessoInsanity !== !!data.insanity;
        S.plano = data.plano; S.planoAte = data.ate || null; S.acessoInsanity = !!data.insanity; save();
        if (mudou) { if (!liberado(principal())) escolherPrograma(etapaAtual().prog); render(); }
      }
    } catch {}
  }
  const PRO_BENEF = [
    ["🥋", "Sensei sem limite", "Pergunte quanto quiser, todo dia. No grátis, as perguntas acabam no meio do dia."],
    ["📈", "Plano que evolui com você", "Toda semana o Sensei olha os seus treinos e ajusta séries, cargas e exercícios."],
    ["📸", "Prints e fotos sem limite", "Corrida pelo print do Strava ou do relógio, WOD pela foto do quadro e evolução por foto."],
    ["🏰", "Guildas ilimitadas", "Treine com a família, o trabalho e os amigos ao mesmo tempo. No grátis, são até 2 guildas."],
  ];
  const PRO_GRATIS = ["Treinos e plano inicial", "XP, níveis, classes e cartas", "Até 2 guildas, com ranking e desafios", "Sensei com limite diário"];
  function proCardHtml() {
    if (ehPro()) return `<a class="pro-card on" href="#/pro"><span class="pro-ic">⭐</span><span><b>Você é Nexus Quest Pro</b><small>${S.planoAte ? `Até ${ddmm(S.planoAte)}` : "Sensei sem limite"}</small></span></a>`;
    return `<a class="pro-card" href="#/pro"><span class="pro-ic">⭐</span><span><b>Nexus Quest Pro</b><small>Sensei sem limite e plano que se ajusta toda semana</small></span><em>Conhecer</em></a>`;
  }
  telas.pro = () => {
    setToolbar("perfil");
    if (uid && !S.proViu) { S.proViu = hojeKey; save(); evento("pro_tela"); }
    const pro = ehPro(), quer = !!S.proQuero;
    return `<section class="screen has-toolbar pro-tela">
      <header class="pro-topo"><a class="pro-voltar" href="#/perfil" aria-label="Voltar">‹</a>
        <p class="pro-k">Nexus Quest Pro</p>
        <h1>${pro ? "Você é Pro ⭐" : "Treine com o Sensei sem limite"}</h1>
        <p class="pro-sub">${pro ? (S.planoAte ? `Seu Pro vale até ${ddmm(S.planoAte)}.` : "Obrigado por apoiar o Nexus Quest.") : "O grátis continua completo para treinar. O Pro é para quem quer o Sensei acompanhando de perto."}</p>
      </header>
      <div class="pro-lista">${PRO_BENEF.map(([ic, t, d]) => `<div class="pro-item"><span>${ic}</span><p><b>${t}</b><small>${d}</small></p></div>`).join("")}</div>
      ${pro ? "" : `<div class="pro-gratis"><p class="pro-k2">Continua grátis</p><ul>${PRO_GRATIS.map((x) => `<li>✓ ${x}</li>`).join("")}</ul></div>
      <div class="pro-acao">
        <p class="pro-preco">Preço em breve</p>
        ${uid ? `<button type="button" class="btn btn-blue pro-btn${quer ? " feito" : ""}" data-pro-quero ${quer ? "disabled" : ""}>${quer ? "✓ Você está na lista" : "Quero ser Pro"}</button>
        <small>${quer ? "Você vai saber antes de todo mundo quando o Pro abrir." : "Sem cobrança agora: entre na lista e seja avisado quando abrir."}</small>`
        : `<button type="button" class="btn btn-blue pro-btn" id="ir-login">Entrar para entrar na lista</button>`}
      </div>`}
    </section>`;
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-pro-quero]") || S.proQuero) return;
    S.proQuero = hojeKey; save(); evento("pro_quero"); render();
    toast("Anotado! Você vai saber antes de todo mundo. ⭐", 3500);
  });

  const INV = window.FITAI_INVENTARIO || { ITENS: [], CATS: [], icone: () => "", liberados: () => 0 };
  const INV_DO_LOCAL = { barra: ["barra"], halteres: ["halteres"], academia: ["passe"], praca: ["barra", "paralelas"] };
  // Sem inventário salvo, parte do "onde você treina" do quiz (quem já usava o app não perde nada)
  const inventario = () => (Array.isArray(S.inventario) ? S.inventario : S.quiz?.local === "casa-equipamentos" ? (S.quiz.arsenal || []).filter((x) => x !== "nada") : INV_DO_LOCAL[S.quiz?.local] || []);
  const invTem = (id) => inventario().includes(id);
  function invTrocar(id) {
    const a = inventario().filter((x) => x !== id);
    S.inventario = invTem(id) ? a : [...a, id];
    save();
  }
  /* Chamada para o Mercado dentro dos treinos: aparece no exercício que usa um equipamento que a pessoa ainda não
     marcou no inventário. "Já tenho" marca no inventário; "Mercado" abre o Mercado no item. Com o Passe da Academia,
     não oferece o que a academia já tem. */
  const EQ_NOME = [[/kettlebell|\bkb\b|goblet squat/i, "kettlebell"], [/pular corda(?! imagin)|corda de pular|double.?under|single.?under|\bdus?\b|jump.?rope/i, "corda"], [/box.?jump|caixa|box.?step/i, "caixa"],
    [/wall.?ball|slam|medicine/i, "slamball"], [/argola|\brings?\b/i, "argolas"], [/mini.?band/i, "miniband"], [/roda abdominal|ab.?wheel|rollout/i, "roda"],
    [/colete|weighted vest/i, "colete"], [/halter|dumbbell/i, "halteres"],
    [/barra fixa|\bbarra-|core.?barra|na barra|chin.?up|pull.?up|australiana|toes.?to.?bar|chest.?to.?bar|muscle.?up|knees.?to.?elbow|pendurad|hanging|\bdrop-|remada-(aberta|fechada|uma-mao)/i, "barra"],
    [/paralela|mergulho|\bdips?\b|\bl-?sit/i, "paralelas"]];
  const NA_ACADEMIA = new Set(["barra", "paralelas", "halteres", "kettlebell", "banco", "caixa", "slamball", "argolas", "corda", "roda", "miniband", "elasticos"]);
  const origemEx = (pk, id) => pk === "hiper" ? "ac" : pk === "xt" ? "xt" : (window.FITAI_CORRIDA || []).some((e) => e.id === id) ? "run"
    : pk === "c21" || (window.FITAI_CAL21 || []).some((e) => e.id === id) ? "cal" : "ac";
  function equipDoEx(texto, origem, ex) {
    const ids = new Set();
    for (const [re, id] of EQ_NOME) if (re.test(texto)) ids.add(id); // o nome tem prioridade (wall ball → slam ball antes do halter)
    // Qualquer item da lista serve: se a pessoa já tem um, não oferece nada; senão, oferece o primeiro (halteres antes do kettlebell)
    const req = ex && origem ? INV.exige(ex, origem) || [] : [];
    if (req.length && !req.some((x) => invTem(x))) ids.add(req.find((x) => x !== "passe"));
    return [...ids];
  }
  function mercadoCta(ids, titulo = "Precisa de", max = 2) {
    const passe = invTem("passe");
    const its = ids.map((id) => INV.ITENS.find((i) => i.id === id)).filter((i) => i && i.link && !invTem(i.id) && !(passe && NA_ACADEMIA.has(i.id))).slice(0, max);
    if (!its.length) return "";
    return `<div class="eq-cta">${its.map((i) => `<div class="eq-item" data-eq-item="${i.id}">${i.img ? `<img src="${i.img}" alt="" loading="lazy">` : INV.icone(i.id, "eq-ic")}
      <span class="eq-txt"><small>${esc(titulo)}</small><b>${esc(i.curto)}</b></span>
      <button type="button" class="eq-tenho" data-eq-tenho="${i.id}">Já tenho</button><button type="button" class="eq-ver" data-eq-ver="${i.id}">Mercado ›</button></div>`).join("")}</div>`;
  }
  const VILA = [
    { id: "heroi", nome: "Salão do Herói", sub: "Seu herói e o arsenal", href: "#/arsenal", x: 7, y: 11, w: 47, h: 21 },
    { id: "clas", nome: "Fortaleza dos Clãs", sub: "Seu clã, ranking e chefe da semana", href: "#/cla", x: 57.5, y: 2.5, w: 40.5, h: 18 },
    { id: "dojo", nome: "Dojo", sub: "Técnica e execução", href: "#/dojo", x: 0, y: 31, w: 32, h: 17 },
    { id: "arena", nome: "Arena", sub: "Chefes e Desafio do Goblin", href: "#/arena", x: 58.5, y: 31, w: 41, h: 18 },
    { id: "praca", nome: "Praça", sub: "Álbum de cartas", href: "#/album", x: 33, y: 38, w: 33, h: 25 },
    { id: "mercado", nome: "Mercado", sub: "Equipamentos", href: "#/mercado", x: 0, y: 57, w: 37, h: 24 },
    { id: "taverna", nome: "Taverna", sub: "Guildas e ranking", href: "#/grupo", x: 60.5, y: 58.5, w: 39.5, h: 23 },
  ];
  telas.vilarejo = () => {
    setToolbar("vilarejo");
    return `<section class="screen has-toolbar vila">
      <header class="vl-top"><h1>Vilarejo</h1><p>Toque num prédio para entrar</p></header>
      <div class="vl-mapa"><img src="assets/vilarejo.webp" alt="Vilarejo com Salão do Herói, Fortaleza dos Clãs, Dojo, Arena, Praça, Mercado e Taverna">
        ${VILA.map((p) => `<a class="vl-hot" href="${p.href}" aria-label="${esc(p.nome)}: ${esc(p.sub)}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"><i></i></a>`).join("")}</div>
      <nav class="vl-lista" aria-label="Prédios do vilarejo">${VILA.map((p) => `<a href="${p.href}"><b>${esc(p.nome)}</b><span>${esc(p.sub)}</span></a>`).join("")}</nav>
    </section>`;
  };
  const vlTopo = (titulo, sub) => `<header class="vl-top com-voltar"><a class="vl-voltar" href="#/vilarejo" aria-label="Voltar ao vilarejo">‹</a><div><h1>${esc(titulo)}</h1><p>${esc(sub)}</p></div></header>`;
  // Quantos exercícios do catálogo cada item (ou o arsenal todo) libera
  const invLiberados = (ids) => {
    const lib = new Set(), tot = new Set();
    for (const o of ["ac", "cal", "run", "xt"]) for (const e of { ac: window.FITAI_ACADEMIA, cal: window.FITAI_CAL21, run: window.FITAI_CORRIDA, xt: window.FITAI_XTREME }[o] || []) {
      const r = INV.exige(e, o); if (!r) continue; tot.add(e.id); if (r.some((x) => ids.includes(x))) lib.add(e.id);
    }
    return { lib: lib.size, tot: tot.size };
  };
  /* Loja/Inventário no formato de jogo: categorias na lateral, grade de itens, painel do item escolhido e o herói com balão */
  let ivCat = "armas", ivSel = "", mercCat = "armas", mkSel = "";
  const MERC_FALA = { armas: "Armas novas, novos exercícios! Escolha bem.", armaduras: "Roupa boa não muda o treino, mas muda o ânimo.", pocoes: "Poções só com a bênção de um nutricionista!", artefatos: "Relógios que medem cada passo da jornada." };
  const lojaCats = (cat, attr) => `<nav class="lj-cats" aria-label="Categorias">${INV.CATS.map((c) => `<button type="button" class="lj-cat rp-rebites" ${attr}="${c.id}" aria-pressed="${c.id === cat}">${c.img ? `<img class="lj-cat-ic" src="${c.img}" alt="">` : INV.icone(c.ic, "lj-cat-ic", true)}<span>${esc(c.nome)}</span><em class="lj-cat-n">${INV.ITENS.filter((i) => i.cat === c.id).length}</em></button>`).join("")}</nav>`;
  const lojaFala = (fala, cls = "") => `<p class="lj-fala rp-rebites${cls}">${esc(fala)}</p>`;
  /* Vitrine do Mercado e do Inventário (padrão "Loja" da landing Vulto, ProfitizeBuild, no visual RPG):
     filtros numa faixa entre dois fios com a contagem em sobrescrito, grade de cards do mesmo tamanho com o número
     no canto, nome que quebra em vez de cortar e legenda em duas linhas; no mouse, uma faixa sobe de dentro da foto
     com as ações. Tocar no card abre a ficha do item no pedestal (gaveta de baixo), sem recarregar a tela. */
  const vtCat = (modo) => (modo === "mk" ? mercCat : ivCat);
  const vtLista = (modo) => (vtCat(modo) === "tudo" ? INV.ITENS : INV.ITENS.filter((i) => i.cat === vtCat(modo)));
  const catNome = (id) => INV.CATS.find((c) => c.id === id)?.nome || "";
  function vtCard(i, idx, modo) {
    const tem = invTem(i.id), n = i.eq ? INV.liberados(i.id) : 0;
    const dir = tem ? `<span class="vt-ok">✓ Tenho</span>` : n ? `<span class="vt-xp">+${n} exerc.</span>` : "";
    const mono = modo === "iv" ? (tem ? "Equipado" : "Falta") : tem ? "No inventário" : i.semLoja ? "Marque no inventário" : i.link ? "Ver oferta ›" : "Em breve";
    const faixa = modo === "mk"
      ? (tem ? `<span class="vt-fx-txt">✓ Já está no seu inventário</span>` : `${i.link ? `<button type="button" data-mc-oferta="${i.id}">Ver oferta</button>` : ""}<button type="button" data-vt-tenho="${i.id}">Já tenho</button>`)
      : `<button type="button" data-vt-tenho="${i.id}">${tem ? "Tirar do inventário" : "Tenho este item"}</button>`;
    return `<article class="vt-card${tem ? " tem" : " falta"}" data-vt-card="${i.id}" style="--i:${idx % 12}">
      <div class="vt-foto"><button type="button" class="vt-abrir" data-vt-abrir="${i.id}" data-vt-modo="${modo}" aria-label="${esc(i.nome)}">${INV.icone(i.id)}</button>
        <span class="vt-num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>${tem ? `<span class="vt-selo" aria-hidden="true">✓</span>` : ""}
        <div class="vt-faixa">${faixa}</div></div>
      <div class="vt-leg"><b>${esc(i.nome)}</b>${dir}</div>
      <div class="vt-leg2"><span>${esc(catNome(i.cat))}</span><span class="vt-mono">${mono}</span></div>
    </article>`;
  }
  function lojaVitrine(modo) {
    const cat = vtCat(modo), lista = vtLista(modo);
    const filtros = [["tudo", "Tudo", INV.ITENS.length], ...INV.CATS.map((c) => [c.id, c.nome, INV.ITENS.filter((i) => i.cat === c.id).length])];
    const tens = INV.ITENS.filter((i) => invTem(i.id)).length;
    return `<div class="vt">
      <div class="vt-filtros"><div class="vt-rolo" role="group" aria-label="Categorias">${filtros.map(([id, nome, q]) => `<button type="button" data-vt-cat="${id}" data-vt-modo="${modo}" aria-pressed="${id === cat}">${esc(nome)}<sup>${q}</sup></button>`).join("")}</div>
        <span class="vt-total">${modo === "mk" ? `${lista.length} itens` : `Você tem ${tens} de ${INV.ITENS.length}`}</span></div>
      <div class="vt-grade vt-${modo}">${lista.map((i, k) => vtCard(i, k, modo)).join("")}</div>
      <div class="vt-fecho"><p class="vt-frase">${modo === "mk" ? "Cada arma nova,<br><em>um treino novo</em><br>com o Sensei." : "Marque o que você tem.<br><em>O Sensei monta</em><br>com o seu arsenal."}</p>
        <dl class="vt-cond">${(modo === "mk"
          ? [["Links", "Mercado Livre, de afiliado"], ["Preço", "O mesmo para você"], ["Sensei", "Usa o que você marcar"], ["Suplementos", "Só com nutricionista"]]
          : [["Equipamentos", "Mudam o treino"], ["Suporte", "Roupa, água e poções"], ["Mudou algo?", "Vale no próximo plano"], ["Faltou um?", "Ache no Mercado"]])
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
    </div>`;
  }
  // Ficha do item: gaveta presa ao pé da tela, montada sem recarregar (a rolagem da grade fica onde estava)
  function vtFicha(id, modo) {
    const i = INV.ITENS.find((x) => x.id === id); if (!i) return;
    const tem = invTem(i.id), n = i.eq ? INV.liberados(i.id) : 0;
    let g = document.getElementById("vt-gaveta");
    if (!g) { g = document.createElement("div"); g.id = "vt-gaveta"; g.className = "vt-gaveta"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); document.querySelector(".device")?.appendChild(g) || document.body.appendChild(g); }
    g.dataset.item = id; g.dataset.modo = modo;
    g.innerHTML = `<div class="vt-veu" data-vt-fechar></div><div class="vt-painel rp-rebites" aria-labelledby="vt-g-t">
      <button type="button" class="vt-x" data-vt-fechar aria-label="Fechar">×</button>
      <div class="lj-det-img"><span class="lj-foco" aria-hidden="true"></span><span class="lj-moldura">${INV.icone(i.id)}</span><span class="lj-pedestal" aria-hidden="true"></span></div>
      <p class="vt-g-cat">${esc(catNome(i.cat))}${i.eq ? " · muda o treino" : ""}</p>
      <h2 id="vt-g-t">${esc(i.nome)}</h2><p class="vt-g-txt">${esc(i.txt)}</p>${n ? `<span class="lj-lib">⚡ +${n} exercícios com o Sensei</span>` : ""}
      <div class="vt-g-acoes">${!tem && i.link ? `<button type="button" class="lj-btn" data-mc-oferta="${i.id}">Ver oferta<small>link de afiliado · Mercado Livre</small></button>` : ""}
        <button type="button" class="lj-btn ${tem ? "sec" : i.link ? "breve" : ""}" data-vt-tenho="${i.id}">${tem ? "✓ No inventário<small>tocar para tirar</small>" : "Já tenho este item"}</button></div></div>`;
    requestAnimationFrame(() => g.classList.add("on"));
    g.querySelector(".vt-x")?.focus({ preventScroll: true });
  }
  function vtFechar() { const g = document.getElementById("vt-gaveta"); if (g) { g.classList.remove("on"); setTimeout(() => { if (!g.classList.contains("on")) g.remove(); }, 260); } }
  window.addEventListener("hashchange", () => document.getElementById("vt-gaveta")?.remove());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") vtFechar(); });
  document.addEventListener("click", (e) => {
    if (e.target.closest?.("[data-vt-fechar]")) { vtFechar(); return; }
    const ab = e.target.closest?.("[data-vt-abrir]");
    if (ab) { vtFicha(ab.dataset.vtAbrir, ab.dataset.vtModo); return; }
    const fc = e.target.closest?.("[data-vt-cat]");
    if (fc) {
      const sc = document.querySelector("#app .screen"), y = sc?.scrollTop || 0;
      if (fc.dataset.vtModo === "mk") mercCat = fc.dataset.vtCat; else ivCat = fc.dataset.vtCat;
      render();
      const s2 = document.querySelector("#app .screen"); if (s2) s2.scrollTop = y;
      return;
    }
    const tn = e.target.closest?.("[data-vt-tenho]");
    if (tn) {
      const it = INV.ITENS.find((x) => x.id === tn.dataset.vtTenho); if (!it) return;
      const tinha = invTem(it.id); invTrocar(it.id);
      toast(tinha ? `${it.curto} saiu do inventário.` : it.eq ? `${it.curto} no inventário! O Sensei vai usar nos próximos treinos.` : `${it.curto} no inventário!`);
      const modo = location.hash.startsWith("#/mercado") ? "mk" : "iv";
      const card = document.querySelector(`[data-vt-card="${it.id}"]`);
      if (card) { const idx = vtLista(modo).findIndex((x) => x.id === it.id); card.outerHTML = vtCard(it, idx, modo); }
      const tot = document.querySelector(".vt-total"); if (tot && modo === "iv") tot.textContent = `Você tem ${INV.ITENS.filter((i) => invTem(i.id)).length} de ${INV.ITENS.length}`;
      const g = document.getElementById("vt-gaveta"); if (g?.classList.contains("on")) vtFicha(it.id, g.dataset.modo);
      if (modo === "iv") { const { lib, tot: t } = invLiberados(inventario()); const b = document.querySelector(".iv-bar.poder i"), st = document.querySelector(".iv-bar.poder + strong"); if (b) b.style.width = `${t ? Math.round((lib / t) * 100) : 0}%`; if (st) st.textContent = `${lib}/${t}`; }
    }
  });
  telas.arsenal = () => {
    setToolbar("vilarejo");
    const n = meuNivel(), { lib, tot } = invLiberados(inventario()), pct = tot ? Math.round((lib / tot) * 100) : 0;
    return `<section class="screen has-toolbar vila lj">
      <header class="lj-cena iv-cena"><img class="lj-cena-bg" src="${A("banner-home-cena.jpg")}" alt="">
        <a class="lj-voltar rp-rebites" href="#/vilarejo" aria-label="Voltar ao vilarejo">‹</a>
        <h1 class="lj-titulo rp-rebites">Inventário</h1>
        <a class="iv-ficha" href="#/perfil"><img class="iv-carta" src="${cartaClasse(n.slug)}" alt="">
          <span><b>${esc(primeiroNome())}</b><small>Nível ${n.nivel} · ${esc(n.classe)}</small>
          <span class="iv-medidor"><em>XP</em><span class="iv-bar xp"><i style="width:${n.pct}%"></i></span></span>
          <span class="iv-medidor"><em>Poder</em><span class="iv-bar poder"><i style="width:${pct}%"></i></span><strong>${lib}/${tot}</strong></span></span></a>
      </header>
      ${lojaVitrine("iv")}
      ${lojaFala(`Poder do arsenal: ${lib} de ${tot} exercícios com equipamento liberados.`)}
      <a class="lj-placa" href="#/mercado">🛒 <b>Ir ao Mercado</b> ›</a>
    </section>`;
  };
  telas.mercado = () => {
    setToolbar("vilarejo");
    return `<section class="screen has-toolbar vila lj">
      <header class="lj-cena"><img class="lj-cena-bg" src="assets/mercado-cena.webp" alt="O mercador na barraca">
        <a class="lj-voltar rp-rebites" href="#/vilarejo" aria-label="Voltar ao vilarejo">‹</a>
        <h1 class="lj-titulo rp-rebites">Mercado</h1>
        ${lojaFala(MERC_FALA[mercCat] || "Arsenal completo na barraca. Escolha bem, aventureiro.", " na-cena")}</header>
      ${lojaVitrine("mk")}
      <p class="mk-nota">Links de afiliado: o Nexus Quest ganha uma comissão e o preço para você não muda. Suplemento só com orientação de um nutricionista.</p>
    </section>`;
  };
  // Na mesma tela, cada equipamento aparece só no primeiro exercício que o usa (sem repetir a chamada em todo card)
  function eqUmPorItem() {
    const vistos = new Set();
    document.querySelectorAll("#app [data-eq-item]").forEach((el) => {
      if (!vistos.has(el.dataset.eqItem)) { vistos.add(el.dataset.eqItem); return; }
      const box = el.parentElement; el.remove(); if (box && !box.children.length) box.remove();
    });
  }
  document.addEventListener("click", (e) => {
    const eqv = e.target.closest?.("[data-eq-ver]");
    if (eqv) {
      const it = INV.ITENS.find((x) => x.id === eqv.dataset.eqVer); if (!it) return;
      mercCat = it.cat; evento("mercado_treino", { item: it.id }); location.hash = "#/mercado"; setTimeout(() => vtFicha(it.id, "mk"), 350); return;
    }
    const eqt = e.target.closest?.("[data-eq-tenho]");
    if (eqt) {
      const it = INV.ITENS.find((x) => x.id === eqt.dataset.eqTenho); if (!it) return;
      if (!invTem(it.id)) invTrocar(it.id);
      document.querySelectorAll(`[data-eq-item="${it.id}"]`).forEach((el) => { const box = el.parentElement; el.remove(); if (box && !box.children.length) box.remove(); });
      toast(it.eq ? `${it.curto} no arsenal! O Sensei vai usar nos próximos treinos.` : `${it.curto} no arsenal!`);
      return;
    }
    const s = e.target.closest?.("[data-inv]");
    if (s) {
      const it = INV.ITENS.find((x) => x.id === s.dataset.inv); if (!it) return;
      const tinha = invTem(it.id); invTrocar(it.id); render();
      toast(tinha ? `${it.curto} saiu do arsenal.` : it.eq ? `${it.curto} no arsenal! O Sensei vai usar nos próximos treinos.` : `${it.curto} no arsenal!`);
      return;
    }
    const c = e.target.closest?.("[data-mc-cat]");
    if (c) { mercCat = c.dataset.mcCat; mkSel = ""; render(); return; }
    const ic = e.target.closest?.("[data-iv-cat]");
    if (ic) { ivCat = ic.dataset.ivCat; ivSel = ""; render(); return; }
    const is = e.target.closest?.("[data-iv-sel]");
    if (is) { ivSel = is.dataset.ivSel; render(); return; }
    const ms = e.target.closest?.("[data-mk-sel]");
    if (ms) { mkSel = ms.dataset.mkSel; render(); return; }
    const o = e.target.closest?.("[data-mc-oferta]");
    if (o) {
      const it = INV.ITENS.find((x) => x.id === o.dataset.mcOferta);
      evento("mercado", { item: it?.id || "", link: !!it?.link });
      if (it?.link) window.open(it.link, "_blank", "noopener");
      else toast("Oferta chegando em breve no Mercado.");
    }
  });

  /* ==========================================================
     Chefes de recorde (legado): saíram da tela, a Arena agora mostra a Jornada dos chefes. A lista continua aqui porque
     as incursões usam esses chefes (meta e carta) e o XP que cada um já tinha ganho com eles segue valendo (arenaXp).
     Cartas em assets/chefes/cartas.
     ========================================================== */
  const AR_NIVEIS = [["bronze", "Bronze", "🥉"], ["prata", "Prata", "🥈"], ["ouro", "Ouro", "🥇"], ["diamante", "Diamante", "💎"]];
  const AR_XP = [15, 40, 80, 160]; // XP acumulado em cada nível (quem já tinha derrubado o antigo chefe de recorde não ganha de novo)
  const arRe = (re, nao) => (r) => re.test(norm(r.nome)) && !(nao && nao.test(norm(r.nome)));
  const ARENA = [
    { k: "goblin", nome: "Goblin das Flexões", g: "forca", met: "reps", n: [15, 20, 30, 40], d: "flexões numa série", old: "goblin", auto: arRe(/flex/, /joelho|inclinad|negativ|isom|hold|pike|handstand|pseudo|parada|half/) },
    { k: "kobold", nome: "Kobold do Burpee", g: "forca", met: "reps", n: [10, 15, 20, 30], d: "burpees sem parar", auto: arRe(/burpee/) },
    { k: "ogro", nome: "Ogro do Kettlebell", g: "forca", met: "reps", n: [25, 50, 75, 100], d: "swings seguidos", req: ["kettlebell", "passe"], auto: arRe(/swing/) },
    { k: "minotauro", nome: "Minotauro do Agachamento", g: "forca", met: "reps", n: [30, 50, 75, 100], d: "agachamentos livres seguidos", auto: (r) => !r.kg && arRe(/agachamento|squat/, /bulgaro|goblet|pistol|sumo|front|hack|smith|salto|jump|barra|cossaco/)(r) },
    { k: "sentinela", nome: "Sentinela da Prancha", g: "forca", met: "s", n: [60, 120, 180, 300], d: "de prancha", old: "sentinela", auto: arRe(/^prancha$/) },
    { k: "troll", nome: "Troll da Barra", g: "cali", met: "reps", n: [5, 8, 12, 15], d: "barras numa série", req: ["barra", "passe"], old: "troll", auto: arRe(/barra (fixa|supinada|ombro)|^barra fixa|pull.?up|chin.?up/, /australiana|negativ|isom|escapul|bicep|tricep|joelho|knee/) },
    { k: "gargula", nome: "Gárgula das Paralelas", g: "cali", met: "reps", n: [10, 15, 20, 30], d: "dips numa série", req: ["paralelas", "passe"], old: "gargula", auto: arRe(/dips|paralela|mergulho/) },
    { k: "lich", nome: "Lich da Pistol", g: "cali", met: "reps", n: [1, 3, 5, 10], d: "pistol squat(s) sem apoio, cada perna", old: "lich", auto: arRe(/pistol/, /apoio|suporte|assist/) },
    { k: "kappa", nome: "Kappa do L-sit", g: "cali", met: "s", n: [10, 20, 30, 45], d: "de L-sit", auto: arRe(/l.?sit/) },
    { k: "tengu", nome: "Tengu da Parada", g: "cali", met: "s", n: [15, 30, 60, 90], d: "de parada de mão na parede", auto: arRe(/parada de mao|handstand/, /flex|push|hspu/) },
    { k: "golem", nome: "Golem do Supino", g: "gladiador", met: "kg", n: [0.75, 1, 1.25, 1.5], d: "o seu peso no supino", req: ["passe"], old: "golem", auto: arRe(/supino reto com barra|bench press/) },
    { k: "hidra", nome: "Hidra do Agachamento", g: "gladiador", met: "kg", n: [1, 1.25, 1.5, 2], d: "o seu peso no agachamento", req: ["passe"], old: "hidra", auto: arRe(/agachamento livre|back squat|front squat/) },
    { k: "dragao", nome: "Dragão da Terra", g: "gladiador", met: "kg", n: [1.25, 1.5, 2, 2.5], d: "o seu peso no levantamento terra", req: ["passe"], old: "dragao", auto: arRe(/levantamento terra|deadlift/, /stiff|romeno|romanian/) },
    { k: "espectro", nome: "Espectro do Muscle-up", g: "monge", met: "reps", n: [1, 3, 5, 10], d: "muscle-ups numa série", req: ["barra", "passe"], old: "espectro", auto: arRe(/muscle.?up/) },
    { k: "serpente", nome: "Mestre Serpente", g: "monge", met: "nivel", n: ["tuck", "tuck avançado", "uma perna", "completo"], d: "10 s de front lever", req: ["barra", "passe"] },
    { k: "oni", nome: "Oni da Bandeira", g: "monge", met: "s", n: [2, 5, 10, 15], d: "de human flag", auto: arRe(/bandeira|human flag/) },
    { k: "shinobi", nome: "Sombra Shinobi", g: "ninja", met: "reps", n: [50, 100, 150, 200], d: "polichinelos sem parar", auto: arRe(/polichinelo|jumping jack/) },
    { k: "kitsune", nome: "Raposa Kitsune", g: "ninja", met: "reps", n: [30, 40, 50, 60], d: "mountain climbers em 30 s" },
    { k: "yokai", nome: "Yokai do Tuck Jump", g: "ninja", met: "reps", n: [10, 20, 30, 40], d: "tuck jumps seguidos", auto: arRe(/tuck jump|salto grupado/) },
    { k: "troll-gelo", nome: "Troll do Gelo", g: "berserker", met: "km", n: [2, 5, 10, 21], d: "de remo de uma vez", req: ["passe"] },
    { k: "jotun", nome: "Jotun da Corda", g: "berserker", met: "reps", n: [10, 30, 50, 100], d: "double unders seguidos", req: ["corda"], auto: arRe(/double.?under|\bdu\b/) },
    { k: "valquiria", nome: "Valquíria do Wall Ball", g: "berserker", met: "reps", n: [30, 50, 75, 100], d: "wall balls sem largar", auto: arRe(/wall.?ball/) },
    { k: "lobo", nome: "Lobo da Estrada", g: "batedor", met: "km", n: [3, 5, 8, 10], d: "de corrida de uma vez", old: "lobo", corrida: "km" },
    { k: "centauro", nome: "Centauro do Pace", g: "batedor", met: "pace", n: [35, 30, 27, 24], d: "nos 5 km (abaixo de)", corrida: "pace" },
    { k: "rei-demonio", nome: "Rei Demônio", g: "batedor", met: "km", n: [12, 15, 21, 42], d: "no longão de uma vez", old: "rei", corrida: "km" },
    { k: "automato", nome: "Autômato da Ergométrica", g: "batedor", met: "min", n: [20, 30, 45, 60], d: "de bike sem parar", corrida: "bikeMin" },
    { k: "cavaleiro-sem-cabeca", nome: "Cavaleiro Sem Cabeça", g: "batedor", met: "km", n: [10, 20, 40, 80], d: "de pedal de uma vez", corrida: "bikeKm" },
    { k: "samurai", nome: "Samurai Fantasma", g: "ronin", met: "nivel", n: ["1 km + 20 + 20", "1 km + 30 + 30", "2 km + 50 + 50", "3 km + 75 + 75"], d: "corrida + flexões + agachamentos, sem parar" },
  ];
  const AR = Object.fromEntries(ARENA.map((c) => [c.k, c]));
  const arCarta = (k, g = false) => `assets/chefes/cartas/chefe-${k}${g ? "-g" : ""}.webp`;
  const arMenorMelhor = (c) => c.met === "pace";
  // Meta de cada nível em número (o kg depende do peso do corpo; o "nivel" é o índice)
  const arMeta = (c, i) => (c.met === "kg" ? Math.round((pesoCorpo() || 75) * c.n[i]) : c.met === "nivel" ? i + 1 : c.n[i]);
  function arAuto(c) { // melhor marca vinda dos treinos registrados
    if (c.corrida) {
      const it = Object.values(S.corrida?.logs || {}).flatMap((l) => l.itens || []);
      if (c.corrida === "km") return Math.max(0, ...it.filter((a) => ehCorrida(a.tipo)).map((a) => a.km || 0));
      if (c.corrida === "pace") { const t = it.filter((a) => (a.tipo === "corrida" || a.tipo === "esteira") && a.km >= 5 && a.tempo).map((a) => (a.tempo / 60) * (5 / a.km)); return t.length ? Math.min(...t) : 0; }
      if (c.corrida === "bikeKm") return Math.max(0, ...it.filter((a) => a.tipo === "bike").map((a) => a.km || 0));
      if (c.corrida === "bikeMin") return Math.max(0, ...it.filter((a) => a.tipo === "bike").map((a) => (a.tempo || 0) / 60));
    }
    if (!c.auto) return 0;
    const campo = c.met === "s" ? "s" : c.met === "kg" ? "kg" : "reps";
    return Math.max(0, ...registrosEx().filter((r) => !r.tot && c.auto(r) && (r[campo] || 0) > 0).map((r) => r[campo]));
  }
  function arena() {
    if (CACHE_ARENA && CACHE_ARENA.v === S) return CACHE_ARENA.l;
    const old = Object.fromEntries(recordes().map((r) => [r.k, r.derrotado]));
    const l = ARENA.map((c) => {
      const man = (S.arena?.[c.k] || []).map((x) => x.v), auto = arAuto(c), todos = [auto, ...man].filter((v) => v > 0);
      const melhor = !todos.length ? 0 : arMenorMelhor(c) ? Math.min(...todos) : Math.max(...todos);
      let nivel = 0; if (melhor) for (let i = 0; i < 4; i++) if (arMenorMelhor(c) ? melhor <= arMeta(c, i) : melhor >= arMeta(c, i)) nivel = i + 1;
      const prox = nivel < 4 ? arMeta(c, nivel) : null;
      const pct = nivel >= 4 ? 100 : !melhor ? 0 : arMenorMelhor(c) ? Math.max(0, Math.min(99, Math.round((prox / melhor) * 100))) : Math.min(99, Math.round((melhor / prox) * 100));
      const xp = nivel ? Math.max(0, AR_XP[nivel - 1] - (c.old && old[c.old] ? XP.chefe : 0)) : 0;
      return { ...c, melhor, nivel, pct, xp };
    });
    CACHE_ARENA = { v: S, l };
    return l;
  }
  const arenaXp = () => (S.arenaXpCong ??= soma(arena().map((c) => c.xp)));
  /* ==========================================================
     Jornada dos chefes: um chefe por faixa de nível, vencido em 3 etapas (nível, Desafio do Goblin, treinos e o
     requisito da classe). Concluir as 3 dá a carta Bronze; Prata, Ouro e Diamante multiplicam os treinos (b.x),
     calibrado para o Diamante caber na faixa de quem treina com as missões do dia (~220 XP por treino).
     Toda classe tem as mesmas metas: o Batedor conta corridas, e os dias dos desafios de 7 dias contam para todas.
     O nível nunca trava: chefe de faixa já passada sem carta fica "pendente" embaixo do atual.
     Contagens = histórico inteiro. Carta ganha fica em S.jornada[k] = { tier, em } (nunca cai) e o XP sai só dali,
     porque o nível entra nos requisitos (calcular o XP pela avaliação criaria um ciclo).
     ========================================================== */
  const J_XP = (t) => (t ? XP.chefe + (t - 1) * 50 : 0);
  const JORNADA = [
    { k: "goblin-taverna", nome: "Goblin da Taverna", faixa: [1, 5], x: [1, 1.2, 1.4, 1.6], etapas: [
      [{ t: "nivel", v: 2 }, { t: "d7Inicio", k: "recruta" }, { t: "treinos", v: 1 }],
      [{ t: "semana", v: 3 }, { t: "nivel", v: 4 }, { t: "classe", v: 3 }],
      [{ t: "nivel", v: 5 }, { t: "treinos", v: 3 }, { t: "classe", v: 5 }, { t: "d7Feito", k: "recruta" }],
    ] },
    { k: "kobold", nome: "Kobold", faixa: [6, 10], x: [1, 1.3, 1.6, 2], etapas: [
      [{ t: "nivel", v: 6 }, { t: "treinos", v: 6 }, { t: "semana", v: 3, vezes: 2 }, { t: "d7Inicio", k: "kobold" }],
      [{ t: "nivel", v: 8 }, { t: "classe", v: 7 }],
      [{ t: "nivel", v: 10 }, { t: "treinos", v: 10 }, { t: "classe", v: 10 }, { t: "semana", v: 3, vezes: 3 }, { t: "d7Feito", k: "kobold" }],
    ] },
    { k: "troll-ponte", nome: "Troll da Ponte", faixa: [11, 15], x: [1, 1.25, 1.5, 1.8], etapas: [
      [{ t: "nivel", v: 11 }, { t: "treinos", v: 15 }, { t: "semana", v: 3, vezes: 3 }, { t: "d7Inicio", k: "troll" }],
      [{ t: "nivel", v: 13 }, { t: "classe", v: 20 }],
      [{ t: "nivel", v: 15 }, { t: "treinos", v: 25 }, { t: "classe", v: 25 }, { t: "semana", v: 4, vezes: 4 }, { t: "d7Feito", k: "troll" }],
    ] },
  ];
  // A carta do Troll é a arte enviada pelo Eduardo (SVG com WebP embutido, já na PR do desafio); os demais são .webp
  const jCarta = (k, mini = false) => k === "troll-ponte" ? "assets/chefes/jornada/troll-ponte.svg" : `assets/chefes/jornada/${mini ? "mini/" : ""}${k}.webp`;
  function jContagens() {
    const rows = feitas(linhasLocais()), e = estiloAtual().slug || ESTILO_DA_TRILHA[trilha()] || "ronin", liga = ESTILOS[e]?.liga;
    const sem = {};
    rows.forEach((r) => { const s = keyOf(mondayOf(parseKey(r.data))); sem[s] = (sem[s] || 0) + 1; });
    return {
      nivel: nivelDe(xpSemJornada() + jornadaXpSalvo(), nivelPiso(xpSemJornada())).nivel, treinos: rows.length, estilo: e,
      // Treinos da classe: os da modalidade da liga, mais os dias dos desafios de 7 dias (valem igual para todas as classes)
      classe: e === "ronin" ? rows.length : rows.filter((r) => r.programa === "recruta" || MOD_DE(r.programa) === liga).length,
      semanas: Object.values(sem),
      d7i: Object.fromEntries(Object.keys(D7).map((k) => [k, !!((S.d7 && !S.d7.espera && d7Def(S.d7).k === k) || d7Concluido(k))])),
      d7f: Object.fromEntries(Object.keys(D7).map((k) => [k, !!d7Concluido(k)])),
    };
  }
  function jReq(q, c, x = 1) {
    const m = (v) => Math.ceil(v * x - 1e-9);
    if (q.t === "nivel") return { tem: c.nivel, meta: q.v, txt: `Chegar ao nível ${q.v}`, nivel: true };
    if (q.t === "d7Inicio") { const D = D7[q.k] || D7.recruta; return { tem: +c.d7i[D.k], meta: 1, txt: `Iniciar o ${D.nome}` }; }
    if (q.t === "d7Feito") { const D = D7[q.k] || D7.recruta; return { tem: +c.d7f[D.k], meta: 1, txt: `Derrotar o ${D.chefe.nome} no dia 7 do ${D.nome}` }; }
    if (q.t === "treinos") { const v = m(q.v); return { tem: c.treinos, meta: v, txt: v === 1 ? "Registrar o primeiro treino" : `Ter ${v} treinos registrados` }; }
    if (q.t === "semana") { const vz = q.vezes || 1; return { tem: c.semanas.filter((n) => n >= q.v).length, meta: vz, txt: vz > 1 ? `${q.v} treinos numa semana, em ${vz} semanas` : `Registrar ${q.v} treinos numa mesma semana` }; }
    if (q.t === "classe") {
      const v = m(q.v), E = ESTILOS[c.estilo];
      const qual = c.estilo === "ronin" ? "de qualquer modalidade" : c.estilo === "berserker" ? "WODs" : c.estilo === "batedor" ? "corridas" : c.estilo === "gladiador" ? "de academia" : `de ${TIPOS_TREINO.find(([k]) => k === E.liga)?.[1] || E.nome}`;
      return { tem: c.classe, meta: v, txt: `${E.ic} ${c.estilo === "berserker" || c.estilo === "batedor" ? `Fazer ${v} ${qual}` : `Fazer ${v} treinos ${qual}`}` };
    }
    return { tem: 0, meta: 1, txt: "" };
  }
  const jDef = (k) => JORNADA.find((x) => x.k === k);
  const jEtapas = (b, c, x) => jDef(b.k).etapas.map((reqs) => { const l = reqs.map((q) => { const r = jReq(q, c, x); return { ...r, ok: r.tem >= r.meta }; }); return { reqs: l, ok: l.every((r) => r.ok) }; });
  function jornada() {
    if (CACHE_JORNADA && CACHE_JORNADA.v === S) return CACHE_JORNADA.l;
    const c = jContagens();
    const l = JORNADA.map((b) => {
      let t = 0; while (t < 4 && jEtapas(b, c, b.x[t]).every((e) => e.ok)) t++;
      // Carta salva não vale sem as etapas base: sem concluir o desafio de 7 dias do chefe
      // (requisito da etapa final), o boss NÃO está derrotado, mesmo com tier gravado/sincronizado.
      const tier = t >= 1 ? Math.max(t, S.jornada?.[b.k]?.tier || 0) : 0;
      const etapas = jEtapas(b, c, b.x[Math.min(3, tier)]), nOk = etapas.filter((e) => e.ok).length;
      const etapa = tier >= 4 ? 0 : Math.max(0, etapas.findIndex((e) => !e.ok));
      const estado = c.nivel < b.faixa[0] ? "bloqueado" : c.nivel > b.faixa[1] ? (tier ? "vencido" : "pendente") : "atual";
      return { ...b, tier, t, etapas, feitas: nOk, etapa, hp: tier >= 4 ? 0 : Math.round(100 * (1 - nOk / etapas.length)), estado };
    });
    CACHE_JORNADA = { v: S, l };
    return l;
  }
  const J_D7 = { "goblin-taverna": "recruta", kobold: "kobold", "troll-ponte": "troll" };
  const jornadaXpSalvo = () => soma(JORNADA.map((b) => J_XP(d7Concluido(J_D7[b.k]) ? (S.jornada?.[b.k]?.tier || 0) : 0)));
  // XP da jornada pelo tier CALCULADO das etapas, nao so o salvo neste aparelho: a carta Diamante
  // do Goblin vale 250 XP e, se so o PC tinha o tier gravado, o celular mostrava 250 a menos.
  const jornadaXp = () => soma(jornada().map((b) => J_XP(d7Concluido(J_D7[b.k]) ? Math.max(b.tier || 0, b.t || 0) : 0)));
  // Grava as cartas conquistadas (só sobe). Devolve os chefes que ganharam carta nova.
  function jSalvar() {
    const novos = jornada().filter((b) => b.t > (S.jornada?.[b.k]?.tier || 0));
    if (novos.length) { S.jornada = { ...(S.jornada || {}), ...Object.fromEntries(novos.map((b) => [b.k, { tier: b.t, em: hojeKey }])) }; CACHE_JORNADA = null; }
    return novos;
  }
  // Chefe em destaque: o da faixa do nível (ou o último já vencido); os pendentes ficam empilhados abaixo
  const jAtual = (l = jornada()) => l.find((b) => b.estado === "atual") || [...l].reverse().find((b) => b.estado !== "bloqueado") || l[0];
  const jTierNome = (t) => (t ? AR_NIVEIS[t - 1] : null);
  function jCartaHtml(b, grande = false) {
    if (b.tier >= 4 && grande) return holoCard({ img: jCarta(b.k), tex: jCarta(b.k), back: `<div class="ar-verso"><b>${esc(b.nome)}</b><span>💎 Diamante</span><small>Níveis ${b.faixa[0]} a ${b.faixa[1]}</small></div>`, label: `carta ${b.nome}` }).replace('class="htc"', 'class="htc" data-htc-force="1"');
    return `<div class="ar-carta t${b.tier}"><img src="${jCarta(b.k, !grande)}" alt="Carta ${esc(b.nome)}" loading="lazy">${b.tier ? "" : `<span class="ar-q">?</span>`}</div>`;
  }
  const jReqHtml = (r) => `<li class="${r.ok ? "ok" : ""}"><span>${r.ok ? "✓" : "○"}</span><b>${esc(r.txt)}</b>${!r.nivel && r.meta > 1 ? `<em>${Math.min(r.tem, r.meta)}/${r.meta}</em>` : ""}</li>`;
  function jDestaque(b) {
    const T = jTierNome(b.tier), prox = b.tier < 4 ? AR_NIVEIS[b.tier] : null, e = b.etapas[b.etapa];
    return `<button type="button" class="jr-boss t${b.tier}" data-jr="${b.k}">
      <span class="jr-carta">${jCartaHtml(b)}</span>
      <span class="jr-info"><small>Níveis ${b.faixa[0]} a ${b.faixa[1]}${T ? ` · ${T[2]} ${T[1]}` : ""}</small><b>${esc(b.nome)}</b>
        <span class="ar-hp"><i style="width:${b.hp}%"></i></span>
        <span class="ar-pe"><em>HP ${b.hp}%</em><em>${b.tier >= 4 ? "💎 Derrotado no Diamante" : `${b.tier ? `Rumo ao ${prox[1]}` : `Etapa ${b.etapa + 1} de ${b.etapas.length}`}`}</em></span>
        ${e ? `<ul class="jr-reqs">${e.reqs.map(jReqHtml).join("")}</ul>` : ""}</span></button>`;
  }
  function jLinha(b) {
    const T = jTierNome(b.tier);
    return `<button type="button" class="ar-row t${b.tier} jr-${b.estado}" data-jr="${b.k}">
      <span class="ar-ret"><img src="${jCarta(b.k, true)}" alt="" loading="lazy"></span>
      <span class="ar-info"><b>${esc(b.nome)}</b>
        <small>${b.estado === "bloqueado" ? `🔒 A partir do nível ${b.faixa[0]}` : b.estado === "pendente" ? `⏳ Pendente · etapa ${b.etapa + 1} de ${b.etapas.length}` : T ? `${T[2]} ${T[1]}` : ""}</small>
        ${b.estado === "bloqueado" ? "" : `<span class="ar-hp"><i style="width:${b.hp}%"></i></span>`}</span>
      ${T ? `<span class="ar-selo n${b.tier}" title="${T[1]}">${T[2]}</span>` : ""}</button>`;
  }
  function jSecao() {
    const l = jornada(), at = jAtual(l), pend = l.filter((b) => b.estado === "pendente" && b !== at), resto = l.filter((b) => b !== at && !pend.includes(b));
    return `<h2 class="inc-h ar-h2">👹 Jornada dos chefes</h2>
      <div class="ar-res"><b>${l.filter((b) => b.tier).length}/${l.length}</b><span>chefes vencidos · cada um domina uma faixa de níveis. Seu nível nunca trava, mas a carta só vem com todas as etapas</span></div>
      <div class="jr-pilha">${jDestaque(at)}${pend.length ? `<div class="jr-pend"><p>Ainda falta vencer</p>${pend.map(jLinha).join("")}</div>` : ""}</div>
      ${resto.length ? `<div class="ar-lista">${resto.map(jLinha).join("")}</div>` : ""}`;
  }
  function abrirJornada(k) {
    const b = jornada().find((x) => x.k === k); if (!b) return;
    const c = jContagens(), T = jTierNome(b.tier);
    const etapas = jEtapas(b, c, 1);
    const qs = jDef(b.k).etapas.flat(), maior = (t) => qs.filter((q) => q.t === t).sort((x, y) => y.v - x.v)[0];
    const tiers = AR_NIVEIS.map(([, nome, ic], i) => {
      const reqs = i ? ["treinos", "classe"].map(maior).filter(Boolean).map((q) => jReq(q, c, b.x[i]).txt) : ["Concluir as 3 etapas"];
      return `<li class="${i < b.tier ? "ok" : ""}"><span>${ic}</span><b>${nome}</b><small>${esc(reqs.join(" · "))}</small>${i < b.tier ? "<em>✓</em>" : ""}</li>`;
    }).join("");
    dlgGami(`<div class="ar-dlg">${jCartaHtml(b, true)}
      <p class="gami-k">${T ? `${T[2]} ${T[1]}` : b.estado === "bloqueado" ? `🔒 A partir do nível ${b.faixa[0]}` : "Ainda não derrotado"}</p><h2>${esc(b.nome)}</h2>
      <p class="note small">Chefe dos níveis ${b.faixa[0]} a ${b.faixa[1]}${b.estado === "pendente" ? " · você já passou da faixa, mas a carta ainda está esperando" : ""}</p>
      ${etapas.map((e, i) => `<div class="jr-etapa${e.ok ? " ok" : ""}"><p>Etapa ${i + 1}${e.ok ? " ✓" : ""}</p><ul class="jr-reqs">${e.reqs.map(jReqHtml).join("")}</ul></div>`).join("")}
      <p class="gami-k jr-tiers-h">Cartas</p><ol class="ar-niveis">${tiers}</ol>
      <p class="note small">Contam todos os treinos que você já registrou. Os dias dos desafios de 7 dias valem como treino da classe para todas as classes.</p>`, "Fechar");
    if (b.tier >= 4) setTimeout(htcInit, 50);
  }
  // Ao abrir a Arena: grava cartas novas e avisa uma vez (carta nova ou etapa concluída)
  function jAvisos() {
    const novos = jSalvar();
    if (novos.length) save();
    const l = jornada(), visto = S.jornadaVisto || {};
    const carta = l.find((b) => b.tier > (visto[b.k]?.tier || 0)), etapa = l.find((b) => !b.tier && b.feitas > (visto[b.k]?.feitas || 0));
    if (!carta && !etapa) return;
    S.jornadaVisto = Object.fromEntries(l.map((b) => [b.k, { tier: b.tier, feitas: b.feitas }]));
    save();
    const b = carta || etapa, T = jTierNome(b.tier), ganho = J_XP(b.tier) - J_XP(visto[b.k]?.tier || 0);
    setTimeout(() => dlgGami(`<div class="ar-dlg">${jCartaHtml(b, true)}
      <p class="gami-k">${carta ? `${T[2]} Chefe derrotado no ${T[1]}!` : `⚔️ Etapa ${b.feitas} de ${b.etapas.length} concluída`}</p><h2>${esc(b.nome)}</h2>
      <p class="note">${carta ? (b.tier < 4 ? `Carta <b>${T[1]}</b> no álbum (+${ganho} XP). O próximo nível da carta pede mais treinos.` : "Carta <b>holográfica</b> desbloqueada!") : `O ${esc(b.nome)} perdeu vida. Continue para a próxima etapa.`}</p>
      ${carta ? `<a class="gami-tag" href="#/album" data-gami-ok>🃏 Ver no álbum ›</a>` : ""}`, "Bora!"), 400);
    if (carta && b.tier >= 4) setTimeout(htcInit, 500);
  }
  document.addEventListener("click", (e) => { const j = e.target.closest?.("[data-jr]"); if (j) { e.preventDefault(); abrirJornada(j.dataset.jr); } });
  // Cards expansíveis da Home (modo enxuto): o chefe atual e, logo abaixo, cada chefe pendente, com o rosto à direita
  const enxBossAbertos = new Set();
  function enxBossCard(b) {
    const T = jTierNome(b.tier), e = b.etapas[b.etapa], pend = b.estado === "pendente";
    const status = b.tier >= 4 ? "💎 Derrotado no Diamante" : T ? `${T[2]} ${T[1]} · rumo ao ${AR_NIVEIS[b.tier][1]}` : `Etapa ${b.etapa + 1} de ${b.etapas.length}`;
    return `<details class="enx-boss t${b.tier}${pend ? " pend" : ""}"${enxBossAbertos.has(b.k) ? " open" : ""} data-enx-boss="${b.k}">
      <summary>
        <div class="enx-boss-txt"><p class="enx-k">${pend ? "⏳ Chefe pendente" : "Chefe"} · níveis ${b.faixa[0]} a ${b.faixa[1]}</p><b>${esc(b.nome)}</b>
          <span class="enx-boss-hp"><i style="width:${b.hp}%"></i></span><small>HP ${b.hp}% · ${status}</small></div>
        <span class="enx-boss-img"><img src="${jCarta(b.k)}" alt="" loading="lazy"></span>
      </summary>
      ${pend ? `<p class="enx-boss-nota">Você já passou desta faixa, mas a carta só vem quando completar as etapas.</p>` : ""}
      ${e ? `<div class="enx-ms">${e.reqs.map((r) => `<div class="enx-m${r.ok ? " ok" : ""}"><span class="enx-m-ic">${r.ok ? "✓" : "○"}</span><p>${esc(r.txt)}${!r.nivel && r.meta > 1 ? `<small>${Math.min(r.tem, r.meta)} de ${r.meta}</small>` : ""}</p></div>`).join("")}</div>` : ""}
      <button type="button" class="enx-boss-ver" data-jr="${b.k}">Ver etapas e cartas ›</button>
    </details>`;
  }
  function enxBossHtml() {
    setTimeout(jAvisos, 0);
    const l = jornada(), b = jAtual(l);
    const prox = l[l.indexOf(b) + 1];
    // Chefe atual derrotado e o próximo ainda travado por nível: mostra o próximo meio oculto (silhueta),
    // para o usuário saber que existe um próximo chefe e em que nível ele libera (ex.: Kobold -> Troll no 11).
    const proxHtml = prox && prox.estado === "bloqueado" && b.tier >= 1 ? `<div class="enx-boss prox" aria-label="Próximo chefe bloqueado até o nível ${prox.faixa[0]}">
      <summary style="display:flex;justify-content:space-between;align-items:center;gap:12px;list-style:none">
        <div class="enx-boss-txt"><p class="enx-k">Próximo chefe · níveis ${prox.faixa[0]} a ${prox.faixa[1]}</p><b>${esc(prox.nome)}</b>
          <small>🔒 Libera no nível ${prox.faixa[0]} — você está no nível ${meuNivel().nivel}</small></div>
        <span class="enx-boss-img"><img src="${jCarta(prox.k)}" alt="" loading="lazy" style="filter:brightness(.12) saturate(0);opacity:.6"></span>
      </summary>
    </div>` : "";
    return [b, ...l.filter((x) => x.estado === "pendente" && x !== b)].map(enxBossCard).join("") + proxHtml;
  }
  document.addEventListener("toggle", (e) => { const d = e.target; if (d.matches?.("[data-enx-boss]")) { if (d.open) enxBossAbertos.add(d.dataset.enxBoss); else enxBossAbertos.delete(d.dataset.enxBoss); } }, true);
  /* ==========================================================
     Incursões: um chefe da Arena enfrentado em guilda (aberta: quem quiser da guilda contribui) ou em dupla, por 3 a 7 dias.
     A vida do chefe é a meta coletiva: aberta = meta por pessoa × metade da guilda (mínimo 2); dupla = meta × 2.
     O que cada um soma vem dos treinos registrados no período (auto) e do que lançar à mão (manual, com limite por lançamento).
     XP: chefe derrotado = 100 para quem contribuiu e +50 para o top 1; não derrotado = 25 para quem contribuiu.
     Tabelas: incursoes e incursao_golpes (migração 20261127_incursoes).
     ========================================================== */
  const INC = [
    { k: "goblin", nome: "Invasão dos Goblins", meta: 60, un: "flexões", dias: 3, modo: "grupo", f: "goblin" },
    { k: "lobo", nome: "Encontro da Matilha", meta: 8, un: "km", dias: 5, modo: "grupo", f: "km", arte: true },
    { k: "kobold", nome: "Ninho do Kobold", meta: 40, un: "burpees", dias: 3, modo: "dupla", f: "kobold", arte: true },
    { k: "minotauro", nome: "Labirinto do Minotauro", meta: 150, un: "agachamentos", dias: 5, modo: "grupo", f: "minotauro" },
    { k: "sentinela", nome: "Vigília da Sentinela", meta: 5, un: "min de prancha", dias: 3, modo: "dupla", f: "prancha", arte: true },
    { k: "troll", nome: "Ponte do Troll", meta: 25, un: "barras", dias: 5, modo: "grupo", f: "troll", req: ["barra", "passe"], arte: true },
    { k: "gargula", nome: "Telhado das Gárgulas", meta: 50, un: "dips", dias: 5, modo: "dupla", f: "gargula", arte: true },
    { k: "shinobi", nome: "Noite dos Shinobi", meta: 200, un: "polichinelos", dias: 3, modo: "grupo", f: "shinobi", arte: true },
    { k: "ogro", nome: "Forja do Ogro", meta: 100, un: "swings", dias: 5, modo: "dupla", f: "ogro", req: ["kettlebell", "passe"] },
    { k: "valquiria", nome: "Salão das Valquírias", meta: 75, un: "wall balls", dias: 5, modo: "grupo", f: "valquiria", arte: true },
    { k: "cavaleiro-sem-cabeca", nome: "Estrada do Cavaleiro Sem Cabeça", meta: 30, un: "km de bike", dias: 7, modo: "grupo", f: "bikeKm" },
    { k: "automato", nome: "Fornalha do Autômato", meta: 60, un: "min de ergométrica", dias: 5, modo: "dupla", f: "bikeMin" },
    { k: "rei-demonio", nome: "Marcha do Rei Demônio", meta: 15, un: "km", dias: 7, modo: "grupo", f: "km", dificil: true },
    { k: "samurai", nome: "Guerra do Samurai", meta: 3, un: "treinos", dias: 5, modo: "grupo", f: "treinos" },
  ];
  const INC_CLA = [
    { k: "cla-insanity", img: "shinobi", nome: "Sombra dos Shinobi", meta: 90, un: "min de Insanity", dias: 7, modo: "cla", f: "min:insanity" },
    { k: "cla-calistenia", img: "troll", nome: "Troll da Montanha", meta: 90, un: "min de calistenia", dias: 7, modo: "cla", f: "min:calistenia" },
    { k: "cla-hipertrofia", img: "ogro", nome: "Ogro de Ferro", meta: 90, un: "min de academia", dias: 7, modo: "cla", f: "min:hipertrofia" },
    { k: "cla-corrida", img: "lobo", nome: "Alfa da Matilha", meta: 10, un: "km", dias: 7, modo: "cla", f: "km" },
    { k: "cla-cross", img: "valquiria", nome: "Valquíria Furiosa", meta: 90, un: "min de cross", dias: 7, modo: "cla", f: "min:cross" },
  ];
  const INC_DE = Object.fromEntries([...INC, ...INC_CLA].map((x) => [x.k, x]));
  // Chave da arte em assets/incursoes (incursão da guilda com arte, ou img da incursão de clã)
  const incArteKey = (k) => { const x = INC_DE[k]; if (!x) return null; if (x.arte) return k; const img = x.img; return img && INC_DE[img]?.arte ? img : null; };
  const incImg = (i) => incArte(i.chefe) || arCarta(INC_DE[i.chefe]?.img || i.chefe); // a carta da incursão, quando existe; senão a carta do chefe
  const incEscolhaImg = (c) => incArte(c.k) || arCarta(c.img || c.k);
  /* Cartas de incursão: arte bônus (assets/incursoes/<k>.webp) para quem causou dano numa incursão em que o chefe caiu.
     S.incCartas = { <arteKey>: data em que ganhou } (sincroniza em perfis.config.incCartas). */
  const INC_ARTE = INC.filter((x) => x.arte);
  /* ---------- Cartas de guilda: missões e eventos exclusivos de uma guilda ----------
     Entrar na guilda não dá a carta: a pessoa precisa cumprir a missão (depois de entrar) ou competir no evento (no dia).
     S.cartasGuilda = { k: data em que ganhou } (sincroniza em perfis.config.cartasGuilda); S.cgEntrou = { k: data em que entrou };
     S.cgVou = { k: data } (confirmou que vai ao evento; a lista de quem vai sai dos posts da guilda com treino.evento = k).
     holo: a carta abre com o foil holográfico (Holo Trading Card), e a textura escurecida fica em <img>-g.webp. */
  const AGUIA = "1f077fdc-9f72-4c43-9181-5a9523fd5bfc";
  const CARTAS_GUILDA = [
    { k: "troia", nome: "Troia Up Race", guilda: "Equipe Águia", grupo: AGUIA, ic: "🏛️", holo: true,
      img: "assets/guildas/troia-up-race.webp", tex: "assets/guildas/troia-up-race-g.webp", mini: "assets/guildas/mini/troia-up-race.webp",
      evento: { data: "2027-01-24", ate: "2027-01-31", sub: "Sorocaba 2027", desc: "Corrida de obstáculos" },
      missao: "Compita na Troia Up Race em 24/01 e registre a sua prova",
      vale: (a) => a.data === "2027-01-24" && (a.tipo === "obstaculos" || a.prova),
      post: "🏛️ Competi na Troia Up Race com a Equipe Águia e ganhei a carta holográfica!" },
    { k: "aguia", nome: "O Caminho da Águia", guilda: "Equipe Águia", grupo: AGUIA, ic: "🦅", lema: "Ninguém fica para trás",
      img: "assets/guildas/caminho-da-aguia.webp", mini: "assets/guildas/mini/caminho-da-aguia.webp",
      coletiva: { regra: "metade", nivel: 10, km5: true, rot: "correram 5 km e estão no nível 10" },
      missao: "Pelo menos metade dos membros ativos precisa correr 5 km e chegar ao nível 10" },
    { k: "assa-abloy", nome: "Together We Are", guilda: "Assa Abloy", grupoNome: "Assa Abloy", ic: "🔐", holo: true, lema: "Together we are",
      img: "assets/guildas/assa-abloy-together.jpg", tex: "assets/guildas/assa-abloy-together-g.webp", mini: "assets/guildas/mini/assa-abloy-together.jpg",
      coletiva: { regra: "maioria", nivel: 10, rot: "estão no nível 10" },
      missao: "Mais da metade dos membros ativos precisa chegar ao nível 10" },
  ];
  /* Cartas coletivas: a guilda inteira ganha quando os membros ativos (treino registrado nos últimos 30 dias) batem a meta.
     A guilda precisa de pelo menos 20 ativos; "metade" = pelo menos metade dos ativos, "maioria" = mais da metade. */
  const CG_MIN_ATIVOS = 20, CG_ATIVO_DIAS = 30;
  const cgPrecisa = (x, ativos) => (x.coletiva.regra === "maioria" ? Math.floor(ativos / 2) + 1 : Math.ceil(ativos / 2));
  const CG_COL = {};
  const cgFez5 = () => Object.values(S.corrida?.logs || {}).some((l) => (l.itens || []).some((a) => ehCorrida(a.tipo) && (a.prova || Number(a.km) >= 5)));
  // Supabase devolve no máximo 1000 linhas por consulta: pagina até acabar
  async function cgTodas(q) {
    const out = [];
    for (let i = 0; i < 20; i++) {
      const { data, error } = await q().range(i * 1000, i * 1000 + 999);
      if (error) throw error;
      out.push(...(data || []));
      if (!data || data.length < 1000) break;
    }
    return out;
  }
  async function cgColetiva(x, gid) {
    const c = CG_COL[x.k];
    if (c?.carregando || (c?.r && Date.now() - c.em < 300000)) return c?.r || null;
    CG_COL[x.k] = { ...(c || {}), carregando: true };
    try {
      const ids = (await cgTodas(() => sb.from("membros").select("usuario_id").eq("grupo_id", gid))).map((m) => m.usuario_id);
      const desde = keyOf(addDays(hoje, -CG_ATIVO_DIAS));
      const [tr, pf, co] = ids.length ? await Promise.all([
        cgTodas(() => sb.from("treinos").select("usuario_id").in("usuario_id", ids).gte("data", desde)),
        cgTodas(() => sb.from("perfis").select("id, config").in("id", ids)),
        x.coletiva.km5 ? cgTodas(() => sb.from("treinos").select("usuario_id, detalhes").in("usuario_id", ids).eq("programa", "corrida")) : [],
      ]) : [[], [], []];
      const ativos = new Set(tr.map((t) => t.usuario_id)), nivel = {}, fez5 = new Set();
      pf.forEach((p) => { nivel[p.id] = Number(p.config?.nivel_xp) || 1; });
      co.forEach((t) => { if ((t.detalhes?.itens || []).some((a) => ehCorrida(a.tipo) && (a.prova || Number(a.km) >= 5))) fez5.add(t.usuario_id); });
      // Eu: o que está no aparelho vale mesmo antes de sincronizar
      if (ids.includes(uid)) {
        nivel[uid] = Math.max(nivel[uid] || 1, meuNivel().nivel);
        if (feitas(linhasLocais()).some((r) => r.data >= desde)) ativos.add(uid);
        if (cgFez5()) fez5.add(uid);
      }
      const cumpriu = (id) => (nivel[id] || 1) >= x.coletiva.nivel && (!x.coletiva.km5 || fez5.has(id));
      const nA = ativos.size, ok = [...ativos].filter(cumpriu).length, precisa = cgPrecisa(x, nA);
      const r = { membros: ids.length, ativos: nA, ok, precisa, batida: nA >= CG_MIN_ATIVOS && ok >= precisa };
      CG_COL[x.k] = { em: Date.now(), r };
      return r;
    } catch (e) { console.error("carta coletiva", e); CG_COL[x.k] = { em: Date.now(), r: c?.r || null }; return c?.r || null; }
  }
  const cgColTxt = (x, r) => !r ? "Calculando o progresso da guilda…"
    : `👥 Ativos nos últimos ${CG_ATIVO_DIAS} dias: ${r.ativos}${r.ativos < CG_MIN_ATIVOS ? ` de ${CG_MIN_ATIVOS} no mínimo` : ""} · 🎯 ${Math.min(r.ok, r.precisa)} de ${r.precisa} ${x.coletiva.rot}`;
  const cgNomeGuilda = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  const cgGrupoOk = (x, g) => (x.grupo && g.id === x.grupo) || (x.grupoNome && (cgNomeGuilda(g.nome) === cgNomeGuilda(x.grupoNome) || cgNomeGuilda(g.nome).includes("assa abloy") && cgNomeGuilda(x.grupoNome).includes("assa abloy")));
  const cgMembro = (x) => (G.grupos || []).some((g) => cgGrupoOk(x, g));
  const cgTem = (x) => !!S.cartasGuilda?.[x.k];
  const cgFase = (x) => (!x.evento ? "missao" : hojeKey < x.evento.data ? "antes" : hojeKey <= x.evento.ate ? "aberto" : "fim");
  const cgFaltam = (x) => diffDays(hoje, parseKey(x.evento.data));
  const cgDiaTxt = (k) => `${["dom", "seg", "ter", "qua", "qui", "sex", "sáb"][parseKey(k).getDay()]}, ${ddmm(k)}`;
  // A corrida que cumpre: missão = depois de entrar; evento = no dia do evento
  function cgCorridaQueVale(x) {
    const desde = x.evento ? x.evento.data : S.cgEntrou?.[x.k]; if (!desde) return null;
    return Object.entries(S.corrida.logs || {}).filter(([d]) => d >= desde && d <= hojeKey).sort(([a], [b]) => (a < b ? -1 : 1))
      .flatMap(([d, l]) => (l.itens || []).map((a) => ({ ...a, data: d }))).find((a) => ehCorrida(a.tipo) && x.vale(a)) || null;
  }
  const cgKm = (c) => (c.km ? ` de ${String(c.km).replace(".", ",")} km` : "");
  const cgCartaGrande = (x, on = true) => x.holo && on
    ? holoCard({ img: x.img, tex: x.tex, back: `<div class="ar-verso"><b>${esc(x.nome)}</b><span>💎 Holográfica</span><small>${esc(x.guilda)}${S.cartasGuilda?.[x.k] ? ` · ${ddmm(S.cartasGuilda[x.k])}` : ""}</small></div>`, label: `carta ${x.nome}` }).replace('class="htc"', 'class="htc cg-htc" data-htc-force="1"')
    : `<div class="gami-carta alb-grande cg-carta${on ? "" : " cg-off"}"><img src="${x.img}" alt="Carta ${esc(x.nome)}"></div>`;
  let cgChecando = false;
  async function cgChecar() {
    if (!uid || !sb || cgChecando || !G.grupos) return;
    const pend = CARTAS_GUILDA.filter((x) => cgMembro(x) && !cgTem(x) && cgFase(x) !== "antes" && cgFase(x) !== "fim"); if (!pend.length) return;
    // Outro modal aberto (nível, classe, outra carta): espera ele fechar para a carta não atropelar
    const dlg = document.getElementById("gami-dlg");
    if (dlg?.open) { if (!dlg.dataset.cgEspera) { dlg.dataset.cgEspera = "1"; dlg.addEventListener("close", () => { delete dlg.dataset.cgEspera; setTimeout(cgChecar, 500); }, { once: true }); } return; }
    cgChecando = true;
    try {
      for (const x of pend) {
        const gid = (G.grupos || []).find((g) => cgGrupoOk(x, g))?.id;
        if (x.coletiva) {
          if (!gid) continue;
          const r = await cgColetiva(x, gid);
          if (!r?.batida) continue;
          S.cartasGuilda = { ...(S.cartasGuilda || {}), [x.k]: hojeKey }; save();
          dlgGami(`${cgCartaGrande(x)}<p class="gami-k">Carta ${x.holo ? "holográfica " : ""}coletiva da ${esc(x.guilda)}</p><h2>${esc(x.nome)}</h2>
            <p class="note">A guilda bateu a meta: <b>${r.ok} de ${r.ativos}</b> membros ativos ${esc(x.coletiva.rot)}. Todo mundo da ${esc(x.guilda)} ganha esta carta. ${esc(x.lema)}!${x.holo ? " Incline ou arraste para ver o brilho." : ""}</p>`, `${x.ic} ${x.lema}`);
          render(); break;
        }
        if (!x.evento && !S.cgEntrou?.[x.k]) {
          if (!gid) continue;
          const { data } = await sb.from("membros").select("entrou_em").eq("grupo_id", gid).eq("usuario_id", uid).maybeSingle();
          if (!data?.entrou_em) continue;
          S.cgEntrou = { ...(S.cgEntrou || {}), [x.k]: keyOf(new Date(data.entrou_em)) }; save();
        }
        const c = cgCorridaQueVale(x); if (!c) continue;
        S.cartasGuilda = { ...(S.cartasGuilda || {}), [x.k]: c.data }; save();
        if (S.autoPost !== false && gid) sb.from("posts").insert({ grupo_id: gid, usuario_id: uid, texto: `${x.post} (${c.prova || x.evento ? "prova" : "corrida"}${cgKm(c)})`, foto: null, treino: { auto: true } }).then(() => {}, () => {});
        dlgGami(`${cgCartaGrande(x)}<p class="gami-k">Carta ${x.holo ? "holográfica " : ""}exclusiva da ${esc(x.guilda)}</p><h2>${esc(x.nome)}</h2>
          <p class="note">${x.evento ? `Você competiu na ${esc(x.nome)} em ${ddmm(c.data)}` : `Missão cumprida com a sua ${c.prova ? "prova" : "corrida"}${cgKm(c)} em ${ddmm(c.data)}`}. A carta foi para o seu álbum.${x.holo ? " Incline ou arraste para ver o brilho." : ""}</p>`, x.ic === "🦅" ? "Voar alto 🦅" : `${x.ic} Carta conquistada`);
        render(); break;
      }
    } catch (e) { console.error("cartas de guilda", e); }
    cgChecando = false;
  }
  function cgAbrirCarta(k) {
    const x = CARTAS_GUILDA.find((c) => c.k === k); if (!x) return;
    const tem = cgTem(x);
    dlgGami(`${cgCartaGrande(x, tem)}<p class="gami-k">Carta ${x.holo ? "holográfica " : ""}exclusiva da ${esc(x.guilda)}</p><h2>${esc(x.nome)}</h2>
      <p class="note">${tem ? `Conquistada em ${ddmm(S.cartasGuilda[x.k])}.` : x.coletiva ? `Missão coletiva: ${esc(x.missao)}, com pelo menos ${CG_MIN_ATIVOS} membros ativos (treino registrado nos últimos ${CG_ATIVO_DIAS} dias). Quando a meta for batida, todo mundo da ${esc(x.guilda)} ganha a carta. ${esc(cgColTxt(x, CG_COL[x.k]?.r))}` : x.evento ? `${esc(x.evento.desc)} em ${cgDiaTxt(x.evento.data)}, ${esc(x.evento.sub.replace(/ \d{4}$/, ""))}. Quem competir e registrar a prova leva a carta.` : `Missão: ${esc(x.missao)}. Vale a partir do dia em que você entrou na guilda.`}</p>`, "Fechar");
  }
  // Quem confirmou presença no evento (posts da guilda marcados com o evento)
  const CG_VAO = {};
  function cgCarregarVao(x) {
    const c = CG_VAO[x.k]; if (!sb || (c && Date.now() - c.em < 60000)) return;
    CG_VAO[x.k] = { em: Date.now(), ids: c?.ids || null };
    sb.from("posts").select("usuario_id").eq("grupo_id", x.grupo).eq("treino->>evento", x.k).limit(200).then(({ data, error }) => {
      if (error) return; CG_VAO[x.k].ids = [...new Set((data || []).map((p) => p.usuario_id))];
      if (location.hash.startsWith("#/grupo")) render();
    });
  }
  async function cgVou(k) {
    const x = CARTAS_GUILDA.find((c) => c.k === k); if (!x || !uid || !sb || S.cgVou?.[k]) return;
    S.cgVou = { ...(S.cgVou || {}), [k]: hojeKey }; save();
    CG_VAO[k] = { em: Date.now(), ids: [...new Set([...(CG_VAO[k]?.ids || []), uid])] }; render();
    const { error } = await sb.from("posts").insert({ grupo_id: x.grupo, usuario_id: uid, texto: `${x.ic} Vou competir na ${x.nome} (${x.evento.sub}) em ${ddmm(x.evento.data)}! Quem mais vai?`, foto: null, treino: { auto: true, evento: k } });
    toast(error ? "Não consegui avisar a guilda agora. Tente de novo." : "Presença confirmada! A guilda foi avisada no mural.");
    if (error) { delete S.cgVou[k]; save(); CG_VAO[k].em = 0; render(); }
  }
  function cgEventoHtml(x) {
    const f = cgFase(x), tem = cgTem(x); if (f === "fim" && !tem) return "";
    cgCarregarVao(x);
    const ids = CG_VAO[x.k]?.ids || [], eu = !!S.cgVou?.[x.k] || ids.includes(uid), n = cgFaltam(x);
    const nomes = ids.map((id) => (id === uid ? "Você" : String(G.perfis[id]?.nome || "").trim().split(/\s+/)[0])).filter(Boolean);
    const quando = f === "antes" ? (n === 1 ? "amanhã" : `faltam ${n} dias`) : f === "aberto" && hojeKey === x.evento.data ? "é hoje!" : f === "aberto" ? `registre até ${ddmm(x.evento.ate)}` : "encerrado";
    return `<div class="ac-card cg-missao cg-evento${tem ? " feita" : ""}">
      <button type="button" class="cg-poster cg-holo" data-cg-carta="${x.k}" aria-label="Ver a carta ${esc(x.nome)}"><img src="${x.mini}" alt="">${tem ? "" : `<span class="carta-lock">🔒</span>`}</button>
      <div><p class="ac-k dourado">📅 Próximo evento · ${cgDiaTxt(x.evento.data)} · ${quando}</p><b>${esc(x.nome)} · ${esc(x.evento.sub)}</b>
        <small>${tem ? `✓ Você competiu. A carta holográfica está no seu álbum.` : `${esc(x.evento.desc)}. Quem competir leva a carta holográfica exclusiva da ${esc(x.guilda)}.`}</small>
        ${nomes.length ? `<small class="cg-vao">👥 ${nomes.length === 1 ? "Vai" : "Vão"}: ${esc(nomes.slice(0, 6).join(", "))}${nomes.length > 6 ? ` e mais ${nomes.length - 6}` : ""}</small>` : ""}
        ${tem ? "" : f === "antes" ? (eu ? `<span class="cg-ok">✓ Você confirmou presença</span>` : `<button type="button" class="btn btn-blue cg-btn" data-cg-vou="${x.k}">🏛️ Vou competir</button>`)
          : `<button type="button" class="btn btn-blue cg-btn" data-cg-prova="${x.k}">🏅 Registrar minha prova</button>`}</div>
    </div>`;
  }
  function cgMissaoCard(x, g) {
    const tem = cgTem(x), holoCls = x.holo ? " cg-holo" : "";
    if (x.coletiva && !tem && g && !CG_COL[x.k]?.r) cgColetiva(x, g.id).then((r) => { if (r && location.hash.startsWith("#/grupo")) render(); });
    const r = CG_COL[x.k]?.r, nv = meuNivel().nivel;
    return `<div class="ac-card cg-missao${tem ? " feita" : ""}">
      <button type="button" class="cg-poster${holoCls}" data-cg-carta="${x.k}" aria-label="Ver a carta ${esc(x.nome)}"><img src="${x.mini}" alt="">${tem ? "" : `<span class="carta-lock">🔒</span>`}</button>
      <div><p class="ac-k dourado">${x.ic} Missão ${x.coletiva ? "coletiva" : "exclusiva"} da guilda${x.holo ? " · holográfica" : ""}</p><b>${esc(x.nome)}</b>
        <small>${tem ? `✓ Cumprida em ${ddmm(S.cartasGuilda[x.k])}. A carta está no seu álbum.` : x.coletiva ? `${esc(x.lema)}: ${esc(x.missao)}, com pelo menos ${CG_MIN_ATIVOS} ativos. Batida a meta, a guilda inteira ganha a carta.` : `${esc(x.missao)} e ganhe esta carta. Só quem é da ${esc(x.guilda)} pode conquistar.`}</small>
        ${tem || !x.coletiva ? "" : `<small class="cg-vao">${esc(cgColTxt(x, r))}</small><small class="cg-vao">Você: nível <b>${nv}</b>/${x.coletiva.nivel}${x.coletiva.km5 ? ` · 5 km ${cgFez5() ? "✓" : "pendente"}` : ""}</small>`}
        ${tem || (x.coletiva && !x.coletiva.km5) ? "" : `<button type="button" class="btn btn-blue cg-btn" data-cg-registrar>🏃 Registrar corrida ou prova</button>`}</div>
    </div>`;
  }
  // Cards na Taverna, só na guilda dona da carta: eventos primeiro, depois as missões
  const cgMissaoHtml = (g) => (g ? CARTAS_GUILDA.filter((c) => cgGrupoOk(c, g)).map((x) => (x.evento ? cgEventoHtml(x) : cgMissaoCard(x, g))).join("") : "");
  // Álbum: aparece para quem tem a carta ou é da guilda
  function cgAlbumHtml() {
    const vis = CARTAS_GUILDA.filter((x) => cgTem(x) || cgMembro(x)); if (!vis.length) return "";
    return `<div class="alb-sec"><div class="alb-h"><span>🏰 Cartas de guilda</span><small>${vis.filter(cgTem).length}/${vis.length}</small></div>
      <p class="alb-d">Cartas exclusivas de uma guilda: só quem é dela pode conquistar, cumprindo a missão ou competindo no evento.</p>
      <div class="alb-grade">${vis.map((x) => cgTem(x)
        ? `<button type="button" class="alb-it${x.holo ? " cg-holo" : ""}" data-cg-carta="${x.k}" aria-label="Abrir a carta ${esc(x.nome)}"><img src="${x.mini}" alt="" loading="lazy"></button>`
        : `<button type="button" class="alb-it off" data-cg-carta="${x.k}" aria-label="Ver como ganhar a carta ${esc(x.nome)}"><img src="${x.mini}" alt="" loading="lazy"><span class="carta-lock">🔒</span><small>${esc(x.nome)}</small></button>`).join("")}</div></div>`;
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest?.("[data-cg-carta]"); if (c) { e.preventDefault(); cgAbrirCarta(c.dataset.cgCarta); return; }
    if (e.target.closest?.("[data-cg-registrar]")) { ativConfirmar({ tipo: "corrida" }); return; }
    const v = e.target.closest?.("[data-cg-vou]"); if (v) { cgVou(v.dataset.cgVou); return; }
    const p = e.target.closest?.("[data-cg-prova]"); if (p) { const x = CARTAS_GUILDA.find((y) => y.k === p.dataset.cgProva); if (x) ativConfirmar({ tipo: "obstaculos", data: x.evento.data, prova: true, titulo: x.nome }); return; }
    const s = e.target.closest?.("[data-cg-sel]"); if (s && G.grupos?.some((g) => g.id === s.dataset.cgSel) && G.sel !== s.dataset.cgSel) { G.sel = s.dataset.cgSel; G.carregadoEm = 0; }
  });
  const incArte = (k) => { const ak = incArteKey(k); return ak ? `assets/incursoes/${ak}.webp` : null; };
  const incCartaChave = (k) => incArteKey(k) || (S.incCartas?.[k] ? k : null);
  const incCartaTem = (k) => { const ak = incArteKey(k); return !!(ak && S.incCartas?.[ak]) || !!S.incCartas?.[k]; };
  const incCartaHtml = (k) => { const ak = incArteKey(k) || k; return `<div class="gami-carta alb-grande inc-carta"><img src="${incArte(k)}" alt="Carta da incursão ${esc(INC_DE[ak]?.nome || "")}"></div>`; };
  function incAbrirCarta(k) {
    const ak = incArteKey(k) || k, x = INC_DE[ak] || INC_DE[k]; if (!x || !incArte(k)) return;
    const deCla = INC_CLA.some((c) => c.k === k || c.img === ak);
    const data = S.incCartas?.[ak] || S.incCartas?.[k];
    const onde = deCla && !INC_DE[k]?.arte ? "com o clã" : deCla ? "numa incursão com a guilda ou o clã" : "com a guilda";
    dlgGami(`${incCartaHtml(k)}<p class="gami-k">Carta de incursão</p><h2>${esc(x.nome)}</h2><p class="note">Conquistada ao derrubar o chefe ${onde}${data ? ` em ${ddmm(data)}` : ""}.</p>`, "Fechar");
  }
  const incHp = (x, membros) => Math.round(x.meta * (x.modo === "dupla" ? 2 : Math.max(2, Math.ceil(membros / 2))));
  const incFmt = (x, v) => `${String(Math.round(v * 10) / 10).replace(".", ",")} ${x.un}`;
  // Quanto eu somei no período, pelos treinos registrados
  function incAuto(x, ini, fim) {
    const dentro = (k) => k >= ini && k <= fim;
    const ativ = Object.entries(S.corrida?.logs || {}).filter(([k]) => dentro(k)).flatMap(([, l]) => l.itens || []);
    if (x.f === "km") return soma(ativ.filter((a) => ehCorrida(a.tipo)).map((a) => a.km || 0));
    if (x.f === "bikeKm") return soma(ativ.filter((a) => a.tipo === "bike").map((a) => a.km || 0));
    if (x.f === "bikeMin") return soma(ativ.filter((a) => a.tipo === "bike").map((a) => (a.tempo || 0) / 60));
    if (x.f.startsWith("min:")) { const liga = x.f.slice(4); return soma(feitas(linhasLocais()).filter((r) => dentro(r.data) && MOD_DE(r.programa) === liga).map((r) => Number(r.minutos) || 0)); }
    const regs = registrosEx().filter((r) => dentro(r.data));
    if (x.f === "treinos") return new Set([...regs.map((r) => r.data), ...Object.keys(S.corrida?.logs || {}).filter(dentro)]).size;
    if (x.f === "prancha") return soma(regs.filter(AR.sentinela.auto).map((r) => r.s || 0)) / 60;
    const c = AR[x.f]; if (!c?.auto) return 0;
    return soma(regs.filter((r) => c.auto(r)).map((r) => r.reps || 0));
  }
  const IG = { lista: null, golpes: [], carregadoEm: 0 };
  async function incCarregar(forcar = false) {
    if (!uid || !sb || IG.carregando) return;
    if (!forcar && IG.lista && Date.now() - IG.carregadoEm < 45000) return;
    IG.carregando = true;
    try {
      const { data, error } = await sb.from("incursoes").select("id, grupo_id, cla, chefe, modo, dupla, hp, inicio, fim, criado_por, criado_em").gte("fim", keyOf(addDays(hoje, -21))).order("inicio", { ascending: false });
      if (error) throw error;
      IG.lista = (data || []).filter((i) => INC_DE[i.chefe]);
      const ids = IG.lista.map((i) => i.id);
      IG.golpes = ids.length ? (await sb.from("incursao_golpes").select("incursao_id, usuario_id, auto, manual").in("incursao_id", ids)).data || [] : [];
      IG.carregadoEm = Date.now();
      await incSincronizar();
    } catch (e) { console.error("incursoes", e); if (!IG.lista) IG.lista = []; IG.carregadoEm = Date.now(); }
    IG.carregando = false;
    if (/^#\/(arena|home|grupo)/.test(location.hash)) render();
  }
  const incPosso = (i) => i.modo === "grupo" || (i.modo === "cla" && i.cla === CL.meu) || i.criado_por === uid || i.dupla === uid;
  const incAtiva = (i) => hojeKey >= i.inicio && hojeKey <= i.fim;
  // Manda o meu "auto" das incursões abertas em que eu já entrei (ou que são da minha dupla)
  async function incSincronizar() {
    for (const i of (IG.lista || []).filter((i) => incPosso(i) && hojeKey <= keyOf(addDays(parseKey(i.fim), 1)))) {
      const meu = IG.golpes.find((g) => g.incursao_id === i.id && g.usuario_id === uid);
      if (!meu && i.modo === "grupo") continue; // na aberta, entra quem quiser (botão "Entrar")
      const auto = Math.round(incAuto(INC_DE[i.chefe], i.inicio, i.fim) * 10) / 10;
      if (meu && Number(meu.auto) === auto) continue;
      if (!meu && !auto) continue; // no chefe do clã entra quem já somou algo
      const { error } = await sb.from("incursao_golpes").upsert({ incursao_id: i.id, usuario_id: uid, auto, manual: meu?.manual || 0, atualizado_em: new Date().toISOString() });
      if (!error) { if (meu) meu.auto = auto; else IG.golpes.push({ incursao_id: i.id, usuario_id: uid, auto, manual: 0 }); }
    }
  }
  function incEstado(i) {
    const x = INC_DE[i.chefe], gs = IG.golpes.filter((g) => g.incursao_id === i.id).map((g) => ({ ...g, tot: Number(g.auto) + Number(g.manual) })).sort((a, b) => b.tot - a.tot);
    const dano = soma(gs.map((g) => g.tot)), caiu = dano >= i.hp, acabou = hojeKey > i.fim;
    return { x, gs, dano, caiu, acabou, hpPct: Math.max(0, Math.round((1 - Math.min(1, dano / i.hp)) * 100)), meu: gs.find((g) => g.usuario_id === uid), diasRest: Math.max(0, Math.round((parseKey(i.fim) - parseKey(hojeKey)) / 864e5) + 1) };
  }
  // XP das incursões (guardado em S.incXp para não sumir quando a incursão sai da lista)
  function incXpAtualizar() {
    let mud = false, nova = null;
    for (const i of IG.lista || []) {
      const e = incEstado(i); if (!e.meu || e.meu.tot <= 0 || (!e.caiu && !e.acabou)) continue;
      const xp = e.caiu ? 100 + (e.gs[0]?.usuario_id === uid ? 50 : 0) : 25;
      if ((S.incXp?.[i.id] || 0) !== xp) { S.incXp = { ...(S.incXp || {}), [i.id]: xp }; mud = true; }
      const ck = incArteKey(i.chefe);
      if (e.caiu && ck && !incCartaTem(ck)) { S.incCartas = { ...(S.incCartas || {}), [ck]: i.fim < hojeKey ? i.fim : hojeKey }; mud = true; nova = ck; }
    }
    if (mud) save();
    if (nova && !document.getElementById("gami-dlg")?.open) dlgGami(`${incCartaHtml(nova)}<p class="gami-k">🃏 Nova carta de incursão!</p><h2>${esc(INC_DE[nova].nome)}</h2><p class="note">Você ajudou a derrubar o chefe e ganhou esta carta. Ela fica no seu álbum.</p>`, "Bora!");
  }
  const incXp = () => soma(Object.values(S.incXp || {}));
  function incCard(i) {
    const e = incEstado(i), x = e.x, g = i.cla ? { nome: CLAS[i.cla]?.nome || "Clã" } : (G.grupos || []).find((gg) => gg.id === i.grupo_id);
    const nome = (id) => id === uid ? "Você" : esc((pfDe(id)?.nome || "Alguém").split(" ")[0]);
    const status = e.caiu ? "⚔️ Chefe derrotado!" : e.acabou ? "O chefe escapou" : e.diasRest === 1 ? "Último dia" : `${e.diasRest} dias restantes`;
    const posso = incPosso(i) && incAtiva(i) && !e.caiu;
    return `<article class="inc-card${e.caiu ? " caiu" : ""}${e.acabou && !e.caiu ? " fugiu" : ""}">
      <div class="inc-banner"><img src="${incImg(i)}" alt="" loading="lazy"><span class="inc-modo">${i.modo === "dupla" ? "👥 Dupla" : i.modo === "cla" ? `${CLAS[i.cla]?.ic || "🏯"} Clã inteiro` : "🛡️ Guilda aberta"}</span>${x.dificil ? `<span class="inc-dif">Difícil</span>` : ""}</div>
      <div class="inc-corpo">
        <p class="inc-k">${esc(g?.nome || "Guilda")} · ${status}</p>
        <h3>${esc(x.nome)}</h3>
        <div class="inc-hp"><i style="width:${e.hpPct}%"></i><span>HP ${e.hpPct}% · ${incFmt(x, Math.min(e.dano, i.hp))} de ${incFmt(x, i.hp)}</span></div>
        <ol class="inc-rank">${e.gs.filter((gg) => gg.tot > 0).slice(0, 5).map((gg, n) => `<li><b>${n === 0 ? "👑" : n + 1}</b><span>${nome(gg.usuario_id)}</span><em>${incFmt(x, gg.tot)}</em></li>`).join("") || `<li class="vazio">Ninguém atacou ainda.</li>`}</ol>
        ${i.modo === "dupla" ? `<p class="inc-sub">${nome(i.criado_por)} + ${nome(i.dupla)}</p>` : ""}
        ${posso ? `<div class="inc-acoes">${!e.meu && i.modo === "grupo" ? `<button type="button" class="btn btn-blue" data-inc-entrar="${i.id}">Entrar na incursão</button>` : `<button type="button" class="btn btn-blue" data-inc-golpe="${i.id}">Lançar golpe</button>`}</div>` : ""}
        ${incAtiva(i) && !e.caiu ? (incPrepArquivo(i.chefe), `<button type="button" class="lnk-btn inc-compart" data-inc-compart="${i.id}">📲 Compartilhar incursão</button>`) : ""}
        ${e.meu && (e.caiu || e.acabou) ? `<p class="inc-sub">Você ganhou <b>+${S.incXp?.[i.id] || 0} XP</b>${e.caiu && incCartaTem(i.chefe) ? ` e a <button type="button" class="lnk-btn" data-inc-carta="${incCartaChave(i.chefe) || i.chefe}">🃏 carta da incursão</button>` : ""}</p>` : ""}
      </div></article>`;
  }
  // A carta da incursão como arquivo JPEG para compartilhar (null quando não há arte ou o navegador não converte)
  async function incArquivoCarta(k) {
    const src = incArte(k); if (!src) return null;
    try {
      const bmp = await createImageBitmap(await (await fetch(src)).blob());
      const c = document.createElement("canvas"); c.width = bmp.width; c.height = bmp.height;
      c.getContext("2d").drawImage(bmp, 0, 0);
      const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.88));
      return blob ? new File([blob], `nexus-quest-incursao-${k}.jpg`, { type: "image/jpeg" }) : null;
    } catch { return null; }
  }
  const INC_ARQ = {};
  function incPrepArquivo(k) { const ak = incArteKey(k) || k; if (ak in INC_ARQ || !incArte(k) || !matchMedia("(pointer: coarse)").matches) return; INC_ARQ[ak] = null; incArquivoCarta(k).then((f) => { INC_ARQ[ak] = f; }); }
  function incCompartilhar(id) {
    const i = (IG.lista || []).find((x) => x.id === id); if (!i) return;
    const e = incEstado(i), x = e.x, g = i.cla ? null : (G.grupos || []).find((gg) => gg.id === i.grupo_id);
    const link = i.cla ? `${location.origin}/#/cla` : `${location.origin}/#/grupo/missoes/${i.grupo_id}`;
    const falta = Math.max(0, i.hp - e.dano);
    const txt = `👹 ${x.nome} invadiu ${i.cla ? `o ${CLAS[i.cla]?.nome || "clã"}` : `a guilda${g ? ` "${g.nome}"` : ""}`}! Faltam ${incFmt(x, falta)} para derrubar o chefe e ${e.diasRest === 1 ? "hoje é o último dia" : `restam ${e.diasRest} dias`}. ${i.modo === "dupla" ? "Bora fechar essa dupla" : "Entra e ataca comigo"} no Nexus Quest ⚔️ ${link}${g ? `\nAinda não está na guilda? Código ${g.codigo}` : ""}`;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      // Com arte: manda a carta junto (em JPEG, que o WhatsApp aceita sempre); sem suporte a arquivo, só o texto
      const f = INC_ARQ[incArteKey(i.chefe) || i.chefe]; // preparado quando o card apareceu: o Safari só abre o compartilhar logo depois do toque
      navigator.share(f && navigator.canShare?.({ files: [f] }) ? { title: x.nome, text: txt, files: [f] } : { title: x.nome, text: txt }).catch(() => {});
    } else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Incursão copiada. Cole no WhatsApp. 📲"), () => prompt("Copie a mensagem:", txt));
    else prompt("Copie a mensagem:", txt);
  }
  document.addEventListener("click", (ev) => { const b = ev.target.closest("[data-inc-compart]"); if (b) incCompartilhar(b.dataset.incCompart); });
  // Início: incursões abertas das minhas guildas, logo abaixo do desafio da semana
  function incHome() {
    if (!uid || (!G.grupos?.length && !CL.meu)) return "";
    incCarregar();
    const ativas = (IG.lista || []).filter((i) => incAtiva(i) && ((i.cla && i.cla === CL.meu) || ((G.grupos || []).some((g) => g.id === i.grupo_id) && (i.modo === "grupo" || i.criado_por === uid || i.dupla === uid))));
    if (!ativas.length) return `<p class="ac-inc-vazio">Nenhuma incursão aberta. <a href="#/grupo/missoes">Lançar incursão contra um chefe ›</a></p>`;
    return `<div class="inc-home">${ativas.map((i) => { const e = incEstado(i), g = i.cla ? { nome: CLAS[i.cla]?.nome } : G.grupos.find((gg) => gg.id === i.grupo_id);
      return `<a class="inc-hm${e.caiu ? " caiu" : ""}${i.cla ? " cla" : ""}" href="${i.cla ? "#/cla" : `#/grupo/missoes/${i.grupo_id}`}"><img src="${incImg(i)}" alt="" loading="lazy">
        <span class="inc-hm-t"><small>👹 Incursão · ${esc(g?.nome || "Guilda")} · ${e.caiu ? "derrotado!" : e.diasRest === 1 ? "último dia" : `${e.diasRest} dias`}</small><b>${esc(e.x.nome)}</b>
          <span class="inc-hp"><i style="width:${e.hpPct}%"></i><span>HP ${e.hpPct}%</span></span>
          <small>${e.meu ? `Você somou ${incFmt(e.x, e.meu.tot)}` : i.modo === "cla" ? "Seus treinos da semana viram golpes" : i.modo === "grupo" ? "Você ainda não entrou" : `Dupla com ${esc((pfDe(i.criado_por === uid ? i.dupla : i.criado_por)?.nome || "alguém").split(" ")[0])}`}</small></span>
        <em>${e.caiu ? "🏆" : e.meu ? "Atacar ›" : "Entrar ›"}</em></a>`; }).join("")}</div>`;
  }
  function incSecao(gid) {
    if (!uid) return `<div class="inc-sec"><h2 class="inc-h">⚔️ Incursões</h2><p class="inc-vazio">Entre com uma conta e participe de uma guilda para enfrentar chefes junto com os amigos.</p></div>`;
    incCarregar(); incXpAtualizar();
    const lista = (IG.lista || []).filter((i) => !gid || i.grupo_id === gid);
    const ativas = lista.filter((i) => !(hojeKey > i.fim)), antigas = lista.filter((i) => hojeKey > i.fim).slice(0, 3);
    return `<div class="inc-sec"><div class="inc-topo"><h2 class="inc-h">⚔️ Incursões</h2>${G.grupos?.length ? `<button type="button" class="btn btn-outline inc-nova" data-inc-nova>+ Lançar</button>` : ""}</div>
      <p class="inc-d">Um chefe, toda a guilda atacando. A vida dele cai com o que cada um soma nos treinos.</p>
      ${!IG.lista ? `<p class="inc-vazio">Carregando…</p>` : ativas.length ? ativas.map(incCard).join("") : `<p class="inc-vazio">${G.grupos?.length ? "Nenhuma incursão aberta. Lance uma e chame a guilda!" : "Entre numa guilda na Taverna para lançar incursões."}</p>`}
      ${antigas.length ? `<details class="inc-antigas"><summary>Incursões anteriores</summary>${antigas.map(incCard).join("")}</details>` : ""}</div>`;
  }
  // Lançar: escolher a guilda, o chefe e (na dupla) a parceria
  function incNova(gsel, ksel) {
    const grupos = G.grupos || []; if (!grupos.length) return;
    const gid = gsel || G.sel || grupos[0].id, x = INC_DE[ksel];
    const membros = (G.todosMembros || []).filter((m) => m.grupo_id === gid).map((m) => m.usuario_id);
    const nMem = Math.max(membros.length, gid === G.sel ? (G.membros || []).length : 0, 2);
    // Uma incursão aberta de guilda por vez em cada guilda; dupla: uma por pessoa em cada guilda
    const ocupado = x && (IG.lista || []).some((i) => i.grupo_id === gid && !(hojeKey > i.fim) && i.modo === x.modo && (x.modo === "grupo" || i.criado_por === uid || i.dupla === uid));
    dlgGami(`<div class="inc-lanc"><p class="gami-k">Nova incursão</p><h2>${x ? esc(x.nome) : "Escolha o chefe"}</h2>
      ${grupos.length > 1 ? `<div class="seg inc-gs">${grupos.map((g) => `<button type="button" class="${g.id === gid ? "on" : ""}" data-inc-g="${g.id}|${ksel || ""}">${esc(g.nome)}</button>`).join("")}</div>` : ""}
      ${!x
        ? `<div class="inc-esc">${INC.map((c) => `<button type="button" class="inc-op" data-inc-esc="${gid}|${c.k}"><img src="${incEscolhaImg(c)}" alt=""><span><b>${esc(c.nome)}</b><small>${c.meta} ${esc(c.un)} por pessoa · ${c.dias} dias · ${c.modo === "dupla" ? "dupla" : "guilda aberta"}${c.dificil ? " · difícil" : ""}</small></span></button>`).join("")}</div>`
        : `<div class="ar-carta t0 inc-prev" style="filter:none"><img src="${incEscolhaImg(x)}" alt="" style="filter:none;opacity:1"></div>
          ${ocupado ? `<p class="note">${x.modo === "dupla" ? "Você já está numa incursão em dupla nessa guilda. Termine ela primeiro." : "Essa guilda já tem uma incursão aberta. Termine ela primeiro."}</p>` : `<p class="note">${x.modo === "dupla" ? `Você e mais uma pessoa somam <b>${incFmt(x, incHp(x, 2))}</b> em ${x.dias} dias.` : `Quem quiser da guilda entra. Juntos, somem <b>${incFmt(x, incHp(x, nMem))}</b> em ${x.dias} dias.`} Começa hoje.</p>
          ${x.modo === "dupla" ? `<div class="inc-dupla">${membros.filter((id) => id !== uid).map((id) => `<button type="button" class="btn btn-outline" data-inc-criar="${gid}|${x.k}|${id}">${esc((pfDe(id)?.nome || "Alguém").split(" ")[0])}</button>`).join("") || `<p class="note">Ninguém mais na guilda ainda.</p>`}</div>`
            : `<button type="button" class="btn btn-blue" data-inc-criar="${gid}|${x.k}|">Lançar ${esc(x.nome)}</button>`}`}
          <button type="button" class="btn btn-outline" data-inc-g="${gid}|">← outros chefes</button>`}
    </div>`, "Fechar");
  }
  async function incCriar(gid, k, dupla) {
    const x = INC_DE[k]; if (!x || !uid) return;
    const membros = (G.todosMembros || []).filter((m) => m.grupo_id === gid).length || (G.membros || []).length || 2;
    const { error } = await sb.from("incursoes").insert({ grupo_id: gid, chefe: k, modo: x.modo, dupla: dupla || null, hp: incHp(x, membros), inicio: hojeKey, fim: keyOf(addDays(hoje, x.dias - 1)) });
    document.getElementById("gami-dlg")?.close();
    if (error) { toast("Não consegui lançar a incursão. Tente de novo."); return; }
    toast(`${x.nome} lançada! Chame a guilda. ⚔️`, 3500);
    await incCarregar(true);
    const nova = (IG.lista || []).find((i) => i.grupo_id === gid && i.chefe === k && i.criado_por === uid);
    if (nova) await incEntrar(nova.id, true);
  }
  async function incEntrar(id, quieto) {
    const i = (IG.lista || []).find((ii) => ii.id === id); if (!i) return;
    const auto = Math.round(incAuto(INC_DE[i.chefe], i.inicio, i.fim) * 10) / 10;
    const { error } = await sb.from("incursao_golpes").upsert({ incursao_id: id, usuario_id: uid, auto, manual: 0, atualizado_em: new Date().toISOString() });
    if (error) { toast("Não consegui entrar agora."); return; }
    if (!quieto) toast(auto > 0 ? `Você entrou e já causou ${incFmt(INC_DE[i.chefe], auto)} de dano!` : "Você entrou! Seus treinos agora atacam o chefe.", 3500);
    await incCarregar(true);
  }
  function incGolpe(id) {
    const i = (IG.lista || []).find((ii) => ii.id === id); if (!i) return; const x = INC_DE[i.chefe];
    dlgGami(`<div class="inc-lanc"><img class="inc-mini" src="${incImg(i)}" alt=""><p class="gami-k">Lançar golpe</p><h2>${esc(x.nome)}</h2>
      <p class="note">O que você registra nos treinos já conta sozinho. Use aqui para o que fez fora do app (até ${incFmt(x, x.meta)} por vez).</p>
      <form class="ar-reg" data-inc-form="${id}"><label class="field"><span class="field-lbl">Quanto você fez (${esc(x.un)})</span><input name="v" inputmode="decimal" autocomplete="off"></label><button class="btn btn-blue" type="submit">Atacar ⚔️</button></form></div>`, "Fechar");
  }
  async function incManual(id, v) {
    const i = (IG.lista || []).find((ii) => ii.id === id), x = i && INC_DE[i.chefe];
    const erro = (m) => { const f = document.querySelector("#gami-dlg .ar-reg"); if (!f) return toast(m); let p = f.querySelector(".ar-erro"); if (!p) { p = document.createElement("p"); p.className = "ar-erro"; f.appendChild(p); } p.textContent = m; };
    if (!x || !(v > 0)) return erro("Digite um número válido.");
    if (v > x.meta) return erro(`No máximo ${incFmt(x, x.meta)} por golpe. Lance em partes.`);
    const meu = IG.golpes.find((g) => g.incursao_id === id && g.usuario_id === uid);
    const manual = Math.round((Number(meu?.manual || 0) + v) * 10) / 10;
    if (manual > x.meta * 3) return erro("Você já lançou muito à mão nesta incursão. O resto conta pelos treinos registrados.");
    const { error } = await sb.from("incursao_golpes").upsert({ incursao_id: id, usuario_id: uid, auto: Number(meu?.auto || 0), manual, atualizado_em: new Date().toISOString() });
    if (error) return erro("Não consegui lançar agora.");
    document.getElementById("gami-dlg")?.close();
    await incCarregar(true);
    const e = incEstado(i);
    if (e.caiu) { incXpAtualizar(); const venceu = i.cla ? "O clã venceu a incursão" : "A guilda venceu a incursão"; dlgGami(`<div class="ar-dlg">${incArte(i.chefe) ? incCartaHtml(i.chefe) : `<div class="ar-carta t3"><img src="${incImg(i)}" alt=""></div>`}<p class="gami-k">⚔️ Chefe derrotado!</p><h2>${esc(x.nome)}</h2><p class="note">${venceu}. Cada um que atacou ganha <b>+100 XP</b>${e.gs[0]?.usuario_id === uid ? " e você, que mais causou dano, leva <b>+50</b>" : ""}${incArte(i.chefe) ? " e a <b>carta da incursão</b> para o álbum" : ""}.</p></div>`, "Bora!"); }
    else toast(`Golpe de ${incFmt(x, v)}! HP do chefe: ${e.hpPct}%.`, 3000);
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest?.("[data-inc-nova]"); if (t) { incNova(); return; }
    const ca = e.target.closest?.("[data-inc-carta]"); if (ca) { incAbrirCarta(ca.dataset.incCarta); return; }
    const g = e.target.closest?.("[data-inc-g]"); if (g) { const [gid, k] = g.dataset.incG.split("|"); incNova(gid, k || undefined); return; }
    const es = e.target.closest?.("[data-inc-esc]"); if (es) { const [gid, k] = es.dataset.incEsc.split("|"); incNova(gid, k); return; }
    const cr = e.target.closest?.("[data-inc-criar]"); if (cr) { const [gid, k, d] = cr.dataset.incCriar.split("|"); cr.disabled = true; incCriar(gid, k, d); return; }
    const en = e.target.closest?.("[data-inc-entrar]"); if (en) { en.disabled = true; incEntrar(en.dataset.incEntrar); return; }
    const go = e.target.closest?.("[data-inc-golpe]"); if (go) { incGolpe(go.dataset.incGolpe); return; }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest?.("[data-inc-form]"); if (!f) return;
    e.preventDefault(); incManual(f.dataset.incForm, Number(String(f.v.value).replace(",", ".")));
  });

  telas.arena = () => {
    setToolbar("vilarejo");
    return `<section class="screen has-toolbar vila ar">
      <header class="ar-topo"><a class="vl-voltar" href="#/vilarejo" aria-label="Voltar ao vilarejo">‹</a>
        <div><h1>Arena</h1><p>Cada faixa de níveis tem o seu chefe</p></div></header>
      ${jSecao()}
      <a class="ar-recruta" href="#/recruta"><span>🎯</span><div><b>${esc((S.d7 && !S.d7.fim ? d7Def(S.d7) : d7Proximo()).nome)}</b><small>Dungeon de 7 dias · sozinho ou em dupla</small></div><span>›</span></a>
      ${incSecao()}
    </section>${(jAvisos(), "")}`;
  };

  telas.ficha = (p1) => {
    setToolbar(null);
    if (!S.ficha || p1 === "quiz") return `<section class="screen quiz" id="quiz"></section>`;
    return `<section class="screen quiz fc-tela" id="ficha">${fichaHtml("pagina")}</section>`;
  };
  /* ==========================================================
     Carta holográfica (Holo Trading Card do ProfitizeBuild, adaptado para JS puro): frente em WebGL2 com o foil que
     muda com a inclinação, verso em HTML. Toque vira a carta. A imagem da frente vai escurecida (curva 1,6, arquivo -g)
     porque o shader clareia no fim. Fora da tela ou fora do DOM, para de desenhar.
     ========================================================== */
  const HTC_FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2 uRes; uniform vec3 uView; uniform float uTime; uniform float uFoil; uniform float uPattern; uniform float uHasBg;
uniform sampler2D tBg;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 spectrum(float phase) { return 0.66 + 0.25 * cos(6.28318 * (phase + vec3(0.0, 0.33, 0.67))); }
float grating(vec2 uv) { vec2 p = (uv - vec2(0.5, 0.46)) * vec2(uRes.x / uRes.y, 1.0); return atan(p.y, p.x) * 3.0 + length(p) * 6.0; }
vec3 film(vec2 uv) { float phase = uv.x * 0.85 + uv.y * 0.55 + uView.x * 1.5 - uView.y * 0.9 + grating(uv) * uPattern; return spectrum(phase); }
float sweep(vec2 uv) { return pow(0.5 + 0.5 * sin((uv.x * 0.72 + uv.y * 0.45 + uView.x * 1.2 + uView.y * 0.6) * 6.283), 10.0); }
void main() {
  vec2 uv = vec2(gl_FragCoord.x / uRes.x, 1.0 - gl_FragCoord.y / uRes.y);
  vec3 col = uHasBg > 0.5 ? texture(tBg, clamp(uv, 0.0, 1.0)).rgb : vec3(0.03, 0.03, 0.06);
  vec3 foil = film(uv);
  float amount = uFoil;
  float luminance = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float band = sweep(uv);
  col *= 1.0 - amount * 0.21 * (1.0 - foil) * (0.2 + band * 0.8);
  col += foil * amount * band * (0.065 + 0.11 * (1.0 - luminance));
  float edge = 1.0 - smoothstep(0.015, 0.06, min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y)));
  col = mix(col, foil * 0.75 + 0.21, edge * amount * 0.3);
  vec2 cell = floor(uv * vec2(480.0, 720.0));
  float flake = step(0.994, hash(cell)) * pow(0.5 + 0.5 * sin(hash(cell + 8.0) * 30.0 + uView.x * 20.0 + uTime * 0.6), 10.0);
  col += foil * flake * amount * 0.13;
  fragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 1.6)), 1.0);
}`;
  const HTC_VERT = `#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0; gl_Position = vec4(p, 0.0, 1.0); }`;
  const htcView = (ax, ay) => { const rx = (ax * Math.PI) / 180, ry = (ay * Math.PI) / 180, x = Math.sin(ry) * Math.cos(rx), y = -Math.sin(rx), z = Math.cos(ry) * Math.cos(rx), l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
  // HTML da carta: img (a arte normal, usada se não houver WebGL2), tex (a mesma arte escurecida para o shader), ratio (largura/altura)
  function holoCard({ img, tex, ratio = 2 / 3, back, label = "carta" }) {
    return `<div class="htc" data-htc="${esc(tex)}" data-htc-img="${esc(img)}"><div class="htc__card" role="button" tabindex="0" aria-pressed="false" aria-label="Virar a ${esc(label)}" style="aspect-ratio:${ratio}">
      <div class="htc__face htc__front"><canvas class="htc__canvas" aria-hidden="true"></canvas></div>
      <div class="htc__face htc__back">${back}</div></div></div>`;
  }
  // O foil holográfico (WebGL) fica para as cartas raras (data-htc-force: Diamante da Arena, cartas de evento).
  // As outras cartas mantêm o movimento do card: inclinação pelo dedo ou mouse e o balanço sozinho quando parada.
  const HOLO_ATIVO = false;
  const htcMov = (reduced) => { let ax = 0, ay = 0; const t0 = performance.now();
    return (tgt) => { const now = (performance.now() - t0) / 1000;
      const dx = !reduced && !tgt.active ? Math.sin(now * 0.41) * 14 * 0.34 : 0, dy = !reduced && !tgt.active ? Math.cos(now * 0.27) * 14 * 0.46 : 0;
      const k = reduced ? 1 : 0.12; ax += ((tgt.active ? tgt.ax : 0) + dx - ax) * k; ay += ((tgt.active ? tgt.ay : 0) + dy - ay) * k; return [ax, ay, now]; }; };
  const htcAlvo = (el, e, m = 14) => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / Math.max(r.width, 1), y = (e.clientY - r.top) / Math.max(r.height, 1);
    return { ax: Math.max(-m, Math.min(m, (0.5 - y) * 2 * m)), ay: Math.max(-m, Math.min(m, (x - 0.5) * 2 * m)), active: true }; };
  // Cartas soltas (modais de classe, álbum, incursão, guilda): o mesmo movimento, com um brilho que acompanha a inclinação
  function tiltCartas(root = document) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.querySelectorAll(".gami-carta:not([data-tilt])").forEach((c) => {
      const img = c.querySelector("img"); if (!img) return;
      c.dataset.tilt = "1"; const mov = htcMov(reduced); let tgt = { active: false };
      c.addEventListener("pointermove", (e) => (tgt = htcAlvo(c, e)));
      ["pointerleave", "pointercancel"].forEach((ev) => c.addEventListener(ev, () => (tgt = { active: false })));
      const f = () => { if (!c.isConnected || c.closest("dialog")?.open === false) { delete c.dataset.tilt; return; }
        const [ax, ay] = mov(tgt); c.style.setProperty("--rx", `${ax.toFixed(2)}deg`); c.style.setProperty("--ry", `${ay.toFixed(2)}deg`);
        c.style.setProperty("--gx", `${(50 + ay * 3).toFixed(1)}%`); c.style.setProperty("--gy", `${(50 - ax * 3).toFixed(1)}%`);
        if (!reduced) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }
  function htcInit() {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".htc[data-htc]:not([data-htc-on])").forEach((root) => {
      root.dataset.htcOn = "1";
      const card = root.querySelector(".htc__card"), canvas = root.querySelector("canvas");
      let flipped = false, ax = 0, ay = 0, tgt = { ax: 0, ay: 0, active: false };
      const virar = () => { flipped = !flipped; card.setAttribute("aria-pressed", flipped); if (!gl) aplicar(); };
      card.addEventListener("click", (e) => { if (!e.target.closest("a")) virar(); });
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); virar(); } });
      const mover = (e) => { const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / Math.max(r.width, 1), y = (e.clientY - r.top) / Math.max(r.height, 1), m = 14;
        tgt = { ax: Math.max(-m, Math.min(m, (0.5 - y) * 2 * m)), ay: Math.max(-m, Math.min(m, (x - 0.5) * 2 * m)), active: true }; };
      card.addEventListener("pointermove", mover);
      ["pointerleave", "pointercancel"].forEach((ev) => card.addEventListener(ev, () => (tgt = { ax: 0, ay: 0, active: false })));
      const aplicar = () => { card.style.transform = `rotateX(${ax.toFixed(1)}deg) rotateY(${(ay + (flipped ? 180 : 0)).toFixed(1)}deg)`; };
      const gl = HOLO_ATIVO || root.dataset.htcForce ? canvas.getContext("webgl2", { alpha: false, antialias: false }) : null;
      if (!gl) { canvas.replaceWith(Object.assign(new Image(), { src: root.dataset.htcImg, className: "htc__canvas", alt: "" }));
        const mov = htcMov(reduced), so = () => { if (!root.isConnected) return; [ax, ay] = mov(tgt); aplicar(); if (!reduced) requestAnimationFrame(so); };
        requestAnimationFrame(so); return; }
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
      const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, HTC_VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, HTC_FRAG)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.replaceWith(Object.assign(new Image(), { src: root.dataset.htcImg, className: "htc__canvas", alt: "" })); return; }
      const vao = gl.createVertexArray(), u = {}; ["uRes", "uView", "uTime", "uFoil", "uPattern", "uHasBg", "tBg"].forEach((k) => (u[k] = gl.getUniformLocation(prog, k)));
      const texo = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texo);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((p) => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      let hasBg = 0; const im = new Image(); im.decoding = "async";
      im.onload = () => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texo); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); hasBg = 1; };
      im.src = root.dataset.htc;
      const t0 = performance.now(); let visivel = true;
      new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) requestAnimationFrame(frame); }, { rootMargin: "200px" }).observe(canvas);
      function frame() {
        if (!root.isConnected) { gl.getExtension("WEBGL_lose_context")?.loseContext(); return; }
        if (!visivel) return;
        const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
        if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        const now = (performance.now() - t0) / 1000;
        const dx = !reduced && !tgt.active ? Math.sin(now * 0.41) * 14 * 0.34 : 0, dy = !reduced && !tgt.active ? Math.cos(now * 0.27) * 14 * 0.46 : 0;
        const k = reduced ? 1 : 0.12; ax += ((tgt.active ? tgt.ax : 0) + dx - ax) * k; ay += ((tgt.active ? tgt.ay : 0) + dy - ay) * k;
        const v = htcView(ax, ay);
        gl.useProgram(prog); gl.bindVertexArray(vao);
        gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform3f(u.uView, v[0], v[1], v[2]); gl.uniform1f(u.uTime, reduced ? 0 : now);
        gl.uniform1f(u.uFoil, 1); gl.uniform1f(u.uPattern, 0.22); gl.uniform1f(u.uHasBg, hasBg); gl.uniform1i(u.tBg, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        aplicar();
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }
  // Ficha no topo do Perfil: carta holográfica do estilo (ou da classe, até o estilo aparecer); o verso tem rank, meta e atributos
  // Personagens animados (loop parado, gerados da própria carta com tools/animar-sprite.py): estilo-sexo-classe
  // Sem animação (a carta corta ou o recorte erra; precisam de arte em fundo liso): batedor-f-campeao, berserker-f-mestre-de-armas, berserker-m-tita, gladiador-f-guerreiro, gladiador-m-cavaleiro
  const SPRITES = new Set([
    "ninja-f-campeao", "ninja-f-cavaleiro", "ninja-f-escudeiro", "ninja-f-guerreiro", "ninja-f-imortal", "ninja-f-lenda", "ninja-f-mestre-de-armas", "ninja-f-paladino", "ninja-f-recruta", "ninja-f-tita", "ninja-m-campeao", "ninja-m-cavaleiro", "ninja-m-escudeiro", "ninja-m-guerreiro", "ninja-m-imortal", "ninja-m-lenda", "ninja-m-mestre-de-armas", "ninja-m-paladino", "ninja-m-recruta", "ninja-m-tita",
    "monge-f-campeao", "monge-f-escudeiro", "monge-f-cavaleiro", "monge-f-guerreiro", "monge-f-imortal", "monge-f-lenda", "monge-f-mestre-de-armas", "monge-f-paladino", "monge-f-recruta", "monge-f-tita", "monge-m-campeao", "monge-m-escudeiro", "monge-m-cavaleiro", "monge-m-guerreiro", "monge-m-imortal", "monge-m-lenda", "monge-m-mestre-de-armas", "monge-m-paladino", "monge-m-recruta", "monge-m-tita",
    "gladiador-f-campeao", "gladiador-f-cavaleiro", "gladiador-f-escudeiro", "gladiador-f-imortal", "gladiador-f-lenda", "gladiador-f-mestre-de-armas", "gladiador-f-paladino", "gladiador-f-recruta", "gladiador-f-tita", "gladiador-m-campeao", "gladiador-m-escudeiro", "gladiador-m-guerreiro", "gladiador-m-imortal", "gladiador-m-lenda", "gladiador-m-mestre-de-armas", "gladiador-m-paladino", "gladiador-m-recruta", "gladiador-m-tita",
    "batedor-f-cavaleiro", "batedor-f-escudeiro", "batedor-f-guerreiro", "batedor-f-imortal", "batedor-f-lenda", "batedor-f-mestre-de-armas", "batedor-f-paladino", "batedor-f-recruta", "batedor-f-tita", "batedor-m-campeao", "batedor-m-cavaleiro", "batedor-m-escudeiro", "batedor-m-guerreiro", "batedor-m-imortal", "batedor-m-lenda", "batedor-m-mestre-de-armas", "batedor-m-paladino", "batedor-m-recruta", "batedor-m-tita",
    "berserker-f-campeao", "berserker-f-cavaleiro", "berserker-f-escudeiro", "berserker-f-guerreiro", "berserker-f-imortal", "berserker-f-lenda", "berserker-f-paladino", "berserker-f-recruta", "berserker-f-tita", "berserker-m-campeao", "berserker-m-cavaleiro", "berserker-m-escudeiro", "berserker-m-guerreiro", "berserker-m-imortal", "berserker-m-lenda", "berserker-m-mestre-de-armas", "berserker-m-paladino", "berserker-m-recruta",
    "ronin-f-campeao", "ronin-f-cavaleiro", "ronin-f-escudeiro", "ronin-f-guerreiro", "ronin-f-imortal", "ronin-f-lenda", "ronin-f-mestre-de-armas", "ronin-f-paladino", "ronin-f-recruta", "ronin-f-tita", "ronin-m-campeao", "ronin-m-cavaleiro", "ronin-m-escudeiro", "ronin-m-guerreiro", "ronin-m-imortal", "ronin-m-lenda", "ronin-m-mestre-de-armas", "ronin-m-paladino", "ronin-m-recruta", "ronin-m-tita",
  ]);
  const spriteDe = (e, g, slug) => (e && SPRITES.has(`${e}-${g}-${slug}`) ? `assets/estilos/sprites/${e}-${g}-${slug}.webp?v=2` : null);
  // Personagem animado da pessoa (banner do topo da home); o Perfil mostra a carta
  const meuSprite = () => { try { return spriteDe(estiloComNiveis(), sexoArte(), meuNivel().slug); } catch { return null; } };
  const linkBora = (w, d) => (principal() === "plano" ? `#/treino/${w}/${d}` : principal() === "cf" ? "#/cf" : IA[principal()] ? iaLinkHoje(principal()) : linkHojeVideo(principal()));
  // Topo da home com personagem animado: cenário sem personagem e o sprite grande à direita, cortado pela borda de baixo
  /* ---------- Home "acampamento": quem você é, como está o dia, o próximo passo e o progresso ---------- */
  const saudacao = () => { const h = new Date().getHours(); return h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"; };
  const feitosSemana = () => [...Array(7)].map((_, i) => keyOf(addDays(mondayOf(hoje), i))).filter((k) => k <= hojeKey && feito(k)).length;
  /* ---------- Home do modo enxuto: responde "o que preciso fazer hoje?" ----------
     Herói e nível numa faixa, a missão principal com um botão só, o progresso da semana e as missões recolhidas. */
  let enxMsAberto = false;
  document.addEventListener("toggle", (e) => { if (e.target.classList?.contains("enx-missoes")) enxMsAberto = e.target.open; }, true);
  function coachAvisoHome() { return (window.fitaiCoachAvisos?.html?.() || "") + coachPlanoHome(); }

  let enxCalMes = null, enxCalDia = null;
  // Quando foi o treino? Ao marcar feito (plano, Coach, desafio de 7 dias) e no treino
  // livre, a pessoa escolhe hoje ou ontem — retroativo de no máximo 1 dia, com as séries
  // anotadas entrando na data escolhida. Substitui o registro retroativo vazio do
  // calendário (até 7 dias, só a conclusão, sem séries): quem fez ontem e não lançou
  // lança hoje e vale como ontem, sem inventar série nenhuma.
  const ontemKey = keyOf(addDays(hoje, -1));
  // Par hoje/ontem lado a lado em todo card/tela de treino: hoje no padrão do app,
  // ontem em vermelho para ninguém apertar errado. Fica FORA do link do card (botão
  // dentro de <a> não clica direito no celular). Sem hojeHtml explícito, o botão de
  // hoje repete a ação do card logo acima (link, botão ou print) — ver data-fazer-hoje.
  const btnOntem = (alvo, hojeHtml = "") => `<div class="btn-par-hoje-ontem" style="display:flex;gap:8px;margin-top:8px">${hojeHtml || `<button type="button" class="btn btn-outline" data-fazer-hoje style="flex:1">Fazer hoje</button>`}<button type="button" class="btn btn-ontem" data-lancar-ontem="${esc(alvo)}" style="flex:1;background:#b91c1c;border:1px solid #ef4444;color:#fff">Lançar treino de ontem</button></div>`;
  let quandoTreinoCb = null;
  function perguntarQuandoTreino(cb) {
    quandoTreinoCb = cb;
    dlgGami(`<p class="gami-k">Quando foi o treino?</p><h2>Hoje ou ontem?</h2>
      <p class="note">As séries anotadas entram na data escolhida. Retroativo: no máximo ontem (${ddmm(ontemKey)}).</p>
      <div class="row2"><button type="button" class="btn btn-blue" data-quando-treino="${hojeKey}">Hoje · ${ddmm(hojeKey)}</button><button type="button" class="btn" data-quando-treino="${ontemKey}" style="background:#b91c1c;border:1px solid #ef4444;color:#fff">Ontem · ${ddmm(ontemKey)}</button></div>`, "Cancelar");
  }
  // Move o log de hoje (séries, extras, duração) para ontem, mesclando com o que já
  // houver lá (séries mais ricas por exercício, sem duplicar). Hoje fica uma lápide
  // vazia (movidoPara): a linha de hoje sobe vazia e nenhum aparelho ressuscita as
  // séries em hoje duplicando XP. Retorna false se ontem já tinha esse treino feito.
  function moverLogParaOntem(logs) {
    const l = logs[hojeKey];
    if (!l) return false;
    const ex = logs[ontemKey];
    if (ex?.done && ex.w === l.w && ex.d === l.d && (ex.pronto || "") === (l.pronto || "")) return false;
    const sets = { ...(ex?.sets || {}) };
    for (const [id, v] of Object.entries(l.sets || {})) if (Array.isArray(v) && v.length >= (sets[id] || []).length) sets[id] = v;
    const extra = [...(ex?.extra || [])];
    for (const x of l.extra || []) if (!extra.some((y) => JSON.stringify(y) === JSON.stringify(x))) extra.push(x);
    const temSeries = Object.values(sets).some((v) => Array.isArray(v) && v.length) || extra.length > 0;
    logs[ontemKey] = { ...ex, ...l, sets, dur: Math.max(Number(ex?.dur) || 0, Number(l.dur) || 0), done: true, ...(extra.length ? { extra } : {}), ...(temSeries ? {} : { retro: true }) };
    if (temSeries) delete logs[ontemKey].retro;
    delete logs[ontemKey].movidoPara;
    logs[hojeKey] = { w: l.w, d: l.d, ...(l.pronto ? { pronto: l.pronto } : {}), sets: {}, dur: 0, done: false, movidoPara: ontemKey };
    return true;
  }
  // Fluxo do botão "Lançar treino de ontem": modal com as séries daquele treino,
  // gravando direto no log de ontem (máx. 1 dia retroativo). Reabrir edita o que
  // já foi lançado ontem, sem duplicar XP (o XP é derivado do log do dia).
  const ontemParseSeries = (txt, ia) => String(txt || "").split(/[,;]/).map((x) => x.trim()).filter(Boolean).map((x) => {
    if (ia) { const m = x.match(/^(?:(\d+(?:[.,]\d+)?)\s*(?:kg)?\s*[x×]\s*)?(\d+)$/i); if (!m) return null;
      const r = Number(m[2]), kg = m[1] ? Number(m[1].replace(",", ".")) : 0;
      return r > 0 && r < 1000 && kg >= 0 && kg <= 999 ? { ...(kg ? { kg: Math.round(kg * 10) / 10 } : {}), r } : null; }
    const n = Number(x); return Number.isInteger(n) && n > 0 && n < 1000 ? n : null;
  }).filter((x) => x !== null);
  function ontemModal(titulo, corpo, alvo) {
    dlgGami(`<form data-ontem-form="${esc(alvo)}">
      <p class="gami-k">Lançar treino de ontem · ${ddmm(ontemKey)}</p><h2>${esc(titulo)}</h2>
      ${corpo}
      <button type="submit" class="btn btn-blue" style="width:100%;margin-top:12px">Salvar em ontem (${ddmm(ontemKey)})</button>
    </form>`, "Cancelar");
  }
  const ontemCampo = (i, nome, alvoTxt, valor, dica) => `<label style="display:block;margin-top:10px"><b>${esc(nome)}</b> <small>${esc(alvoTxt)}</small>
    <input name="ex_${i}" value="${esc(valor)}" placeholder="${esc(dica)}" inputmode="text" autocomplete="off" style="width:100%"></label>`;
  function abrirLancarOntem(alvo) {
    const [tipo, a, b, c] = String(alvo).split(":");
    if (tipo === "livre") return livreAbrirChat(ontemKey);
    if (tipo === "extra") return extraAbrir("", "", ontemKey);
    if (tipo === "corrida") return ativConfirmar({ tipo: "corrida", data: ontemKey });
    if (tipo === "cf") { location.hash = `#/cf/${ontemKey}`; return; }
    if (tipo === "principal") {
      const pk = principal();
      if (pk === "cf") return abrirLancarOntem("cf");
      if (pk === "plano") { const { w, d } = ativoHoje(); return abrirLancarOntem(`plano:${w}:${d}`); }
      if (IA[pk]) { const h = iaHoje(pk); if (!h) return toast("Hoje é descanso no seu programa. Abra o card do treino que fez ontem e lance por ele.");
        return abrirLancarOntem(h.pronto ? `pronto:${h.pronto}` : `ia:${pk}:${h.d}:${h.w}`); }
      if (VP[pk]) { const h = insHoje(pk); if (!h) return toast("Abra o card do treino que fez ontem e lance por ele.");
        return abrirLancarOntem(`ins:${pk}:${h.w}:${h.d}`); }
      return toast("Abra o card do treino que fez ontem e lance por ele.");
    }
    if (tipo === "plano") {
      const w = a === "E" ? "E" : Number(a), d = Number(b), t = treino(w, d);
      if (!t?.ex?.length) return toast("Esse treino não tem exercícios cadastrados.");
      const l = S.logs[ontemKey];
      const nota = l?.done ? `<p class="note">Ontem já tem treino lançado${l.w === w && l.d === d ? " (este mesmo)" : ""}: salvar atualiza as séries, sem duplicar.</p>` : "";
      return ontemModal(t.titulo, `${nota}<p class="note small">Séries de cada exercício, separadas por vírgula. Ex.: 12, 10, 8. Sem séries, entra só a conclusão.</p>
        ${t.ex.map((e, i) => ontemCampo(i, e.nome, `meta ${e.meta}${e.un === "reps" ? " reps" : e.un}`, (l?.sets?.[e.id] || []).join(", "), "12, 10, 8")).join("")}`, alvo);
    }
    if (tipo === "ia" || tipo === "pronto") {
      const pk = tipo === "pronto" ? "hiper" : a;
      const t = tipo === "pronto" ? circuitoParaSessao(circuitoDe(a)) : iaSessao(pk, Number(b), Number(c));
      if (!t?.exercicios?.length) return toast("Esse treino não tem exercícios cadastrados.");
      const l = S[pk]?.logs[ontemKey];
      const nota = l?.done ? `<p class="note">Ontem já tem treino lançado neste programa: salvar atualiza as séries, sem duplicar.</p>` : "";
      return ontemModal(t.titulo, `${nota}<p class="note small">Séries separadas por vírgula. Com carga: 40x10, 40x9 (kg x reps; decimal com ponto: 42.5x9). Sem carga: 12, 10, 8.</p>
        ${t.exercicios.map((e, i) => ontemCampo(i, exDe(pk, e.id)?.nome || e.id, `${e.series} séries · ${e.reps}`,
          (l?.sets?.[e.id] || []).map((x) => (x.kg ? `${fmtKg(x.kg)}x${x.r}` : x.r)).join(", "), "40x10, 40x9")).join("")}`, alvo);
    }
    if (tipo === "ins") {
      const p = a, w = Number(b), d = Number(c), t = insDia(p, w, d);
      if (!t?.ids?.length) return toast("Esse dia é descanso, sem vídeo para lançar.");
      const l = S[p].logs[ontemKey], ids = [...t.ids, ...t.ids.map((id) => insAlt(p, w, id)).filter(Boolean)];
      return ontemModal(t.titulo, `<p class="note small">Marque os vídeos que fez ontem (${ddmm(ontemKey)}).</p>
        ${ids.map((id, i) => `<label style="display:block;margin-top:10px"><input type="checkbox" name="vid_${i}" value="${esc(id)}"${(l?.feitos || []).includes(id) ? " checked" : ""}> ${esc(INSV[id]?.nome || id)}</label>`).join("")}`, alvo);
    }
    if (tipo === "d7") {
      const e = d7Estado();
      if (!e || S.d7?.espera || e.fim) return toast("Comece o desafio primeiro; depois lance o dia de ontem por aqui.");
      if (e.hojeOk) return toast(`O dia ${e.dia} já foi lançado hoje; o próximo abre amanhã.`);
      const ant = (S.d7.dias || []).slice(0, e.dia - 1).map((x) => x?.em).filter(Boolean).sort().pop();
      if (ant && ant >= ontemKey) return toast(`O dia anterior já fechou ontem (${ddmm(ontemKey)}); este só pode ser de hoje.`);
      const reg = S.d7.dias[e.dia - 1] || {};
      return ontemModal(`${d7Def(S.d7).nome} · dia ${e.dia}`, `<p class="note small">Marque as missões que fez ontem (${ddmm(ontemKey)}). Fechando todas, o dia entra ontem e o próximo já abre hoje.</p>
        ${e.fase.itens.map(([k, ic, nome, num], i) => num
          ? `<label style="display:block;margin-top:10px"><b>${esc(nome)}</b><input name="max" type="number" inputmode="numeric" min="1" max="300" value="${reg.max || ""}" placeholder="reps" style="width:100%"></label>`
          : `<label style="display:block;margin-top:10px"><input type="checkbox" name="item_${i}" value="${esc(k)}"${reg.ok?.[k] ? " checked" : ""}> ${ic} ${esc(nome)}</label>`).join("")}`, alvo);
    }
    if (tipo === "d3km") {
      const d = S.desafio3km, n = d3kmFeitas();
      if (n >= 12 || S.desafio3kmFeito) return toast("Desafio 3km já concluído 🏁");
      if (d?.dias?.includes(ontemKey)) return toast(`A sessão de ontem (${ddmm(ontemKey)}) já está lançada; não dupliquei.`);
      return ontemModal(`${D3KM.nome} · sessão ${n + 1} de 12`, `<p class="note">${esc(D3KM.sessoes[n][0])} — ${esc(D3KM.sessoes[n][1])}</p>
        <p class="note small">Salvar lança esta sessão ontem (${ddmm(ontemKey)}), +${D3KM.xpSessao} XP.</p>`, alvo);
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lancar-ontem]");
    if (b) { e.preventDefault(); abrirLancarOntem(b.dataset.lancarOntem); return; }
    const h = e.target.closest("[data-fazer-hoje]");
    if (h) {
      e.preventDefault();
      const prev = h.closest(".btn-par-hoje-ontem")?.previousElementSibling;
      const ir = (el) => { const href = el?.getAttribute?.("href"); if (href) { location.hash = href; return true; } if (el) { el.click(); return true; } return false; };
      if (prev?.matches("a[href],button.emerg,label.ativ-home")) { if (ir(prev)) return; }
      const dentro = prev?.matches(".wcard") ? prev.querySelector("#iniciar") : null;
      if (dentro && ir(dentro)) return;
      const alvo = document.querySelector("#trocar,[data-ia-hoje],[data-hiper-pronto-hoje],[data-d3km-feita]");
      if (alvo) { alvo.click(); return; }
      (document.querySelector(".ex-list,.d7-itens,#concluir,#iniciar") || prev)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-ontem-form]"); if (!f) return;
    e.preventDefault();
    const alvo = f.dataset.ontemForm, [tipo, a, b, c] = alvo.split(":");
    const fechar = (msg, det) => { save(); conferirXp(false, det); document.getElementById("gami-dlg")?.close(); render(); toast(msg, 3500); };
    if (tipo === "plano") {
      const w = a === "E" ? "E" : Number(a), d = Number(b), t = treino(w, d), ex = S.logs[ontemKey] || {};
      const sets = { ...(ex.sets || {}) };
      t.ex.forEach((x, i) => { const v = ontemParseSeries(f.elements[`ex_${i}`]?.value, false); if (v.length) sets[x.id] = v; else delete sets[x.id]; });
      const tem = Object.values(sets).some((v) => v.length) || ex.extra?.length;
      S.logs[ontemKey] = { ...ex, w, d, sets, dur: ex.dur || 0, done: true, ...(tem ? {} : { retro: true }) };
      if (tem) delete S.logs[ontemKey].retro;
      delete S.logs[ontemKey].movidoPara;
      return fechar(`Treino lançado ontem (${ddmm(ontemKey)}) ✓ séries na data certa`, `${NOME_PROG} · ontem`);
    }
    if (tipo === "ia" || tipo === "pronto") {
      const pk = tipo === "pronto" ? "hiper" : a;
      const t = tipo === "pronto" ? circuitoParaSessao(circuitoDe(a)) : iaSessao(pk, Number(b), Number(c));
      const ex = S[pk].logs[ontemKey] || {}, sets = { ...(ex.sets || {}) };
      t.exercicios.forEach((x, i) => { const v = ontemParseSeries(f.elements[`ex_${i}`]?.value, true); if (v.length) sets[x.id] = v; else delete sets[x.id]; });
      const tem = Object.values(sets).some((v) => v.length) || ex.extra?.length;
      S[pk].logs[ontemKey] = { ...ex, d: tipo === "pronto" ? (hojeDia + 6) % 7 : Number(b), w: tipo === "pronto" ? Math.max(0, iaSemana(pk)) : Number(c),
        ...(tipo === "pronto" ? { pronto: a } : {}), sets, done: true, ...(tem ? {} : { retro: true }) };
      if (tipo !== "pronto") delete S[pk].logs[ontemKey].pronto;
      if (tem) delete S[pk].logs[ontemKey].retro;
      delete S[pk].logs[ontemKey].movidoPara;
      return fechar(`Treino lançado ontem (${ddmm(ontemKey)}) ✓ séries na data certa`, `${IA[pk].nome} · ontem`);
    }
    if (tipo === "ins") {
      const p = a, w = Number(b), d = Number(c);
      const feitos = [...f.querySelectorAll("input[type=checkbox]:checked")].map((x) => x.value);
      if (!feitos.length) return toast("Marque pelo menos um vídeo feito ontem.");
      const ex = S[p].logs[ontemKey] || {};
      S[p].logs[ontemKey] = { ...ex, w, d, feitos, max: ex.max || {} };
      return fechar(`Treino lançado ontem (${ddmm(ontemKey)}) ✓`, `${VP[p].nome} · ontem`);
    }
    if (tipo === "d7") {
      const e = d7Estado(); if (!e) return;
      const reg = { ...(S.d7.dias[e.dia - 1] || {}), ok: { ...(S.d7.dias[e.dia - 1]?.ok || {}) } };
      e.fase.itens.forEach(([k, , , num], i) => { if (num) reg.max = Math.max(0, Number(f.elements.max?.value) || 0);
        else if (f.elements[`item_${i}`]?.checked) reg.ok[k] = true; else delete reg.ok[k]; });
      const pronto = e.fase.itens.every(([k, , , num]) => (num ? reg.max > 0 : reg.ok[k]));
      if (!pronto) return toast("Marque todas as missões do dia para lançar ontem.");
      S.d7.dias[e.dia - 1] = reg;
      document.getElementById("gami-dlg")?.close();
      return d7FecharEm(ontemKey, e.dia);
    }
    if (tipo === "d3km") {
      if (!S.desafio3km) S.desafio3km = { ini: ontemKey, dias: [], fim: null };
      const d = S.desafio3km;
      if (d.dias.includes(ontemKey)) return toast(`A sessão de ontem (${ddmm(ontemKey)}) já está lançada; não dupliquei.`);
      d.dias = [...d.dias, ontemKey].sort();
      if (d.dias.length >= 12) { d.fim = ontemKey; if (!S.desafio3kmFeito) S.desafio3kmFeito = { ini: d.ini, fim: ontemKey, dias: [...d.dias] }; }
      return fechar(d.fim ? "🏁 3 km contínuos! Carta do Desafio 3km conquistada." : `Sessão lançada ontem (${ddmm(ontemKey)}) ✓ +${D3KM.xpSessao} XP`, `${D3KM.nome} · ontem`);
    }
  });
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-quando-treino]");
    if (q) { const cb = quandoTreinoCb; quandoTreinoCb = null; document.getElementById("gami-dlg")?.close(); if (cb) cb(q.dataset.quandoTreino); return; }
    const nav = e.target.closest("[data-cal-mes]"), dia = e.target.closest("[data-cal-dia]");
    if (nav) { const base = enxCalMes || new Date(hoje.getFullYear(), hoje.getMonth(), 1); enxCalMes = new Date(base.getFullYear(), base.getMonth() + Number(nav.dataset.calMes), 1); render(); }
    else if (dia) { enxCalDia = dia.dataset.calDia; render(); }
  });
  function enxCalendario(seq) {
    const ref = enxCalMes || new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    const ano = ref.getFullYear(), mes = ref.getMonth(), primeiro = new Date(ano, mes, 1), ultimo = new Date(ano, mes + 1, 0);
    const rows = linhasLocais().filter((r) => r.concluido);
    const porDia = {};
    for (const r of rows) (porDia[r.data] = porDia[r.data] || []).push(r);
    const treinosMes = Object.keys(porDia).filter((k) => k.startsWith(`${ano}-${String(mes + 1).padStart(2, "0")}`)).length;
    const sel = enxCalDia && enxCalDia.startsWith(`${ano}-${String(mes + 1).padStart(2, "0")}`) ? enxCalDia : (mes === hoje.getMonth() && ano === hoje.getFullYear() ? hojeKey : null);
    const vazios = (primeiro.getDay() + 6) % 7;
    const celulas = [...Array(vazios).fill("<span></span>"), ...[...Array(ultimo.getDate())].map((_, i) => {
      const k = keyOf(new Date(ano, mes, i + 1)), ok = !!porDia[k] || feito(k);
      return `<button type="button" data-cal-dia="${k}" class="enx-cal-dia${ok ? " feito" : ""}${k === hojeKey ? " hoje" : ""}${k === sel ? " sel" : ""}${k > hojeKey ? " futuro" : ""}" aria-label="${i + 1}${ok ? ", treino feito" : ""}">${i + 1}${ok ? "<i>✓</i>" : ""}</button>`;
    })].join("");
    const det = sel ? (porDia[sel] || []) : [];
    const detHtml = sel ? (det.length ? det.map((r) => `<b>${esc(r.titulo)}</b><small>${r.minutos ? fmtMin(r.minutos) + " · " : ""}concluído ✓</small>`).join("")
      : feito(sel) ? `<b>Treino concluído ✓</b><small>${ddmm(sel)}</small>` : `<b>${sel === hojeKey ? "Hoje ainda sem treino" : "Sem treino nesse dia"}</b><small>${ddmm(sel)}</small>${sel === ontemKey ? "<small>Fez ontem e não lançou? Toque em “Lançar treino de ontem” no card do treino.</small>" : ""}`) : `<b>Toque num dia</b><small>para ver o treino</small>`;
    const nomeMes = ref.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    return `<div class="enx-cal">
      <div class="enx-cal-top"><button type="button" data-cal-mes="-1" aria-label="Mês anterior">‹</button>
        <div><p class="enx-k">🗓️ Calendário de treinos</p><b>${esc(nomeMes)}</b><small>${treinosMes} ${treinosMes === 1 ? "dia treinado" : "dias treinados"} · 🔥 ${seq} de sequência</small></div>
        <button type="button" data-cal-mes="1" aria-label="Próximo mês" ${ano === hoje.getFullYear() && mes >= hoje.getMonth() ? "disabled" : ""}>›</button></div>
      <div class="enx-cal-sem">${["S", "T", "Q", "Q", "S", "S", "D"].map((d) => `<span>${d}</span>`).join("")}</div>
      <div class="enx-cal-grade">${celulas}</div>
      <div class="enx-cal-det">${detHtml}</div>
    </div>`;
  }
  function homeEnxuta() {
    const { w, d } = ativoHoje(), n = meuNivel(), sp = meuSprite(), seq = sequencia(), meta = metaSemana(), fs = Math.min(feitosSemana(), meta);
    const a = (() => { try { return tgDia(hoje); } catch { return null; } })(), pk = principal(), feitoHoje = feito(hojeKey), pend = desafioPendente(hojeKey);
    const ult = ultimoTreino(), parado = ult && diffDays(parseKey(ult), hoje) > 7 && !parcial(hojeKey);
    const temProx = n.ci < CLASSES.length - 1, prox = CLASSES[Math.min(CLASSES.length - 1, n.ci + 1)][1], nvProx = (n.ci + 1) * 5 + 1;
    let titulo, sub, href, botao, iniciar = false;
    if (feitoHoje) { titulo = "Treino de hoje concluído ✓"; sub = pend ? "Falta o desafio da semana da guilda." : "Hidrate, alongue e volte amanhã."; href = pend ? "#/grupo/missoes" : `#/${pk}`; botao = pend ? "Ver desafio" : "Ver plano"; }
    else if (a?.descanso) { titulo = "Dia de descanso"; sub = "Recuperar também é treino. O descanso não zera a sequência."; href = `#/${pk}`; botao = "Ver plano"; }
    else {
      const qt = a?.itens?.length || 0;
      titulo = a?.titulo || "Treino de hoje";
      sub = [a?.prog, qt ? (VP[pk] ? `${qt} ${qt === 1 ? "vídeo" : "vídeos"}` : `${qt} ${qt === 1 ? "exercício" : "exercícios"}`) : ""].filter(Boolean).join(" · ") || "O treino do seu caminho";
      href = linkBora(w, d); botao = "Iniciar treino"; iniciar = true;
    }
    const ms = missoesDe(hojeKey), okM = ms.filter((m) => m.ok).length;
    // Card do desafio de 7 dias logo após o auxiliar (antes do chefe/3km): no fim da
    // home ele sumia abaixo do card do chefe expandido. Cobre ativo, espera de dupla,
    // convite recebido e próximo desbloqueado (ex.: Kobold após concluir o Goblin).
    const d7Prox = d7Proximo(), d7Cv = d7Convites()[0], cgCv = cgRecebidos()[0];
    const d7Card = d7Cv ? `<a class="enx-link enx-fora" href="#/recruta"><span>⚔️</span><b>${d7Nome(d7Cv)} te chamou</b><small>${esc(d7DoConvite(d7Cv).nome)} em dupla · toque para responder</small></a>`
      : cgCv ? `<a class="enx-link enx-fora" href="#/recruta"><span>⚔️</span><b>${d7Nome(cgCv.de)} te desafiou</b><small>${esc(D7[cgCv.k].nome)} · toque para responder</small></a>`
      : S.d7?.espera ? `<a class="enx-link enx-fora" href="#/recruta"><span>⏳</span><b>${esc(d7Def(S.d7).nome)}</b><small>Esperando ${d7Nome(S.d7.dupla)} aceitar o convite</small></a>`
      : S.d7 && !d7RunConcluida() ? `<a class="enx-link enx-fora" href="#/recruta"><span>${d7ChefeIc(d7Def(S.d7), "d7-fase-img")}</span><b>${esc(d7Def(S.d7).nome)}</b><small>Dia ${Math.min(7, d7Feitos(S.d7) + 1)} de 7</small></a>`
      : !d7Concluido(d7Prox.k) ? `<a class="enx-link enx-fora" href="#/recruta"><span>${d7Bloqueio(d7Prox.k) ? "🔒" : d7ChefeIc(d7Prox, "d7-fase-img")}</span><b>${esc(d7Prox.nome)}</b><small>${d7Bloqueio(d7Prox.k) ? esc(d7Bloqueio(d7Prox.k)) : d7Prox.k === "recruta" ? "Primeira semana? 7 dias para pegar o ritmo" : `Desbloqueado · ${esc(d7Prox.sub)}`}</small></a>` : "";
    // Celular: uma coluna (banner + cartão). Tablet: a mesma coluna, centralizada. Computador: herói e missão à esquerda,
    // progresso, missões e atalhos à direita (enxuto.css). Os dois cartões se juntam no celular e parecem um só.
    return `<section class="screen has-toolbar acamp enx-home">${coachAvisoHome()}<div class="enx-grid"><div class="enx-a">
      ${enxCalendario(seq)}
      <div class="enx-card">
        <div class="enx-oi"><h1>Olá, ${esc(primeiroNome())}!</h1><span class="enx-seq${seq ? "" : " zero"}">🔥 ${seq} ${seq === 1 ? "dia" : "dias"} de sequência</span></div>
        <a class="enx-nivel" href="#/perfil" aria-label="Ver meu herói">
          <div class="enx-lv-box"><b class="enx-lv">LV ${n.nivel}</b><small>${esc(n.classe)} · ${n.xp.toLocaleString("pt-BR")} / ${n.fim.toLocaleString("pt-BR")} XP</small></div>
          <div class="enx-lv-barra"><span><i style="width:${n.pct}%"></i></span><small>${temProx ? `Próxima classe: ${esc(prox)} no nível ${nvProx}` : "Classe máxima"}</small></div>
        </a>
        <hr>
        <p class="enx-k">Sua missão de hoje</p>
        <h2 class="enx-titulo">${esc(titulo)}</h2>
        <p class="enx-sub">${esc(sub)}</p>
        <a class="enx-iniciar${iniciar ? "" : " sec"}" href="${href}">${iniciar ? "⚔️ " : ""}${botao}</a>
        ${btnOntem("principal")}
        ${!feitoHoje && w !== "E" && liberado("plano") ? `<a class="enx-mini" href="#/treino/E/0">Sem tempo? Treino de emergência de 15 min ›</a>` : ""}
      </div></div>
      <div class="enx-b"><div class="enx-card enx-card-b">
        <hr class="enx-junta">
        <div class="enx-row"><b>Progresso semanal</b><span>${fs} de ${meta} treinos</span></div>
        <div class="enx-semana" style="--n:${meta}">${[...Array(meta)].map((_, i) => `<i class="${i < fs ? "on" : ""}"></i>`).join("")}</div>
        <details class="enx-missoes"${enxMsAberto || matchMedia("(min-width: 1024px)").matches ? " open" : ""}>
          <summary><b>Missões</b><span>${okM} de ${ms.length} concluídas</span></summary>
          <div class="enx-ms">${ms.map((m) => `<div class="enx-m${m.ok ? " ok" : ""}"><span class="enx-m-ic">${m.ok ? "✓" : m.ic}</span><p>${esc(m.t)}<small>${esc(m.ok ? `+${XP.missao} XP` : m.fmt(m.valor, m.alvoV))}</small></p></div>`).join("")}</div>
          <p class="enx-bonus">${okM >= ms.length ? `Todas cumpridas: +${XP.missoesTodas} XP de bônus` : `Cumpra todas e ganhe +${XP.missoesTodas} XP de bônus`}</p>
          <div class="enx-agua"><span>💧 ${fmtL(aguaHoje())} de ${fmtL(nutriMetas().agua)}</span><button type="button" class="btn btn-outline" data-agua="200">+200 ml</button><button type="button" class="btn btn-blue" data-agua="300">+300 ml</button></div>
          ${pesagemPendente() ? `<div class="enx-pesagem"><b>Pesagem da semana · +${XP.pesagem} XP</b>${pesagemForm(true)}</div>` : ""}
        </details>
      </div>
      ${ativHome()}
      ${auxiliarHome()}
      ${d7Card}${d7Card ? btnOntem("d7") : ""}
      ${desafio3kmHome()}${btnOntem("d3km")}
      ${enxBossHtml()}
      ${parado ? `<p class="note retomada enx-nota"><b>Voltou? 💪</b> Faça o treino de hoje dentro da sua capacidade atual e recupere o ritmo nos próximos dias.</p>` : ""}
    </div></div></section>`;
  }
  function acampTopo() {
    const n = meuNivel(), sp = meuSprite(), seq = sequencia(), meta = metaSemana(), fs = feitosSemana();
    return `<div class="ac-topo">
      <div class="ac-bg"><img src="${A("banner-home-cena.jpg")}" alt=""></div>
      <div class="ac-chips"><span class="ac-chip fogo">🔥 ${seq} ${seq === 1 ? "dia" : "dias"}</span><span class="ac-chip">🎯 ${fs}/${meta} na semana</span><a class="ac-chip ac-cfg" href="#/perfil" aria-label="Perfil">⚙️</a></div>
      <div class="ac-hero">
        <div class="ac-id">
          <p class="ac-oi">${saudacao()},</p><h1>${esc(primeiroNome())}</h1>
          <p class="ac-nv-k">Nível</p><p class="ac-nv">${n.nivel}</p>
          <p class="ac-classe">${esc(n.classe)}</p>
          ${hudBarras(n)}
          <p class="ac-xp-k">${n.xp.toLocaleString("pt-BR")} / ${n.fim.toLocaleString("pt-BR")} XP para o nível ${n.nivel + 1}</p>
        </div>
        <div class="ac-sprite">${sp ? `<img src="${sp}" alt="${esc(n.classe)} animado">` : `<img class="ac-av" src="${avatarClasse(n.slug)}" alt="">`}</div>
        <nav class="ac-lado" aria-label="Atalhos">
          <a href="#/ficha"><span>📜</span>Ficha</a><a href="#/album"><span>🃏</span>Álbum</a><a href="#/arsenal"><span>🎒</span>Inventário</a>
        </nav>
      </div>
    </div>`;
  }
  function acampEnergia() {
    const ms = missoesDe(hojeKey), sn = senseiMissaoDe(hojeKey), todos = [...ms, ...sn];
    const okM = ms.filter((m) => m.ok).length, okS = sn.filter((m) => m.ok).length;
    const xpS = senseiXpDia(hojeKey), xpSMax = senseiXpMaxDia(hojeKey);
    const pct = Math.round(soma(todos.map((m) => Math.min(100, m.pct || 0))) / Math.max(1, todos.length));
    const nivel = pct >= 100 ? ["COMPLETA", "alta"] : pct >= 50 ? ["MÉDIA", "media"] : ["BAIXA", "baixa"];
    const falta = ms.find((m) => !m.ok);
    const R = 30, C = 2 * Math.PI * R;
    const legPront = () => {
      if (okM >= ms.length && okS >= sn.length) return `Tudo fechado hoje · +${XP.missoesTodas} XP bônus e +${xpS} XP Sensei ⚔️`;
      if (okM >= ms.length) return `Missão do Sensei: ${okS}/${sn.length} · +${xpS} de ${xpSMax} XP (≈ um treino)`;
      if (!falta && okS < sn.length) return `Sensei: ${okS}/${sn.length} micro missões · toque nos cards 🥋`;
      return `${esc(falta?.t || "")} · Sensei ${okS}/${sn.length} · feche as ${ms.length} missões e +${XP.missoesTodas} XP`;
    };
    return `<div class="ac-card ac-energia" id="ac-energia">
      <p class="ac-k">⚡ Energia do dia <span data-renova>renovam em ${renovaEm()}</span></p>
      <div class="ac-cols ac-cols-macros" style="--n:${ms.length}">${ms.map((m) => `<div class="ac-col${m.ok ? " ok" : ""}"><span class="ac-col-ic">${m.ok ? "✓" : m.ic}</span><b>${esc(m.ok ? `+${XP.missao} XP` : m.fmt(m.valor, m.alvoV))}</b><small>${esc(m.t)}</small><span class="ac-mini"><i style="width:${Math.min(100, m.pct || 0)}%"></i></span></div>`).join("")}</div>
      <p class="ac-subk">🥋 Missão do Sensei <span>+${xpS}/${xpSMax} XP hoje · conta na incursão</span></p>
      <div class="ac-cols ac-cols-sensei ac-cols-scroll" style="--n:${sn.length}">${sn.map((m) => senseiCardHtml(m, ` title="${esc(m.t)}"`)).join("")}</div>
      <div class="ac-pront">
        <span class="ac-pront-ic">🛡️</span>
        <div><b>Prontidão: <em class="${nivel[1]}">${nivel[0]}</em></b><small>${legPront()}</small></div>
        <svg class="ac-anel ${nivel[1]}" viewBox="0 0 72 72" aria-label="${pct}%"><circle cx="36" cy="36" r="${R}" class="fundo"/><circle cx="36" cy="36" r="${R}" class="valor" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pct / 100)}"/><text x="36" y="41">${pct}%</text></svg>
      </div>
    </div>`;
  }
  function acampProximo(w, d) {
    const s = senseiDe(), a = (() => { try { return tgDia(hoje); } catch { return null; } })(), pk = principal();
    const xpT = pk === "cf" ? XP.cf : VP[pk] ? XP.video : XP.sessao;
    let titulo, txt, href, botao;
    if (feito(hojeKey)) { titulo = "Treino de hoje concluído ✓"; txt = desafioPendente(hojeKey) ? "Agora o desafio da semana da guilda." : "Hidrate, alongue e volte amanhã."; href = desafioPendente(hojeKey) ? "#/grupo/missoes" : "#/dojo"; botao = desafioPendente(hojeKey) ? "Desafio" : "Dojo"; }
    else if (a?.descanso) { titulo = "Dia de descanso"; txt = "Recuperar também é treino. Beba água e solte o corpo."; href = "#/dojo"; botao = "Dojo"; }
    else { titulo = a?.titulo || "Treino de hoje"; txt = `${a?.prog ? `${esc(a.prog)} · ` : ""}${a?.itens?.length ? (VP[pk] ? `${a.itens.length} ${a.itens.length === 1 ? "vídeo" : "vídeos"}` : `${a.itens.length} ${a.itens.length === 1 ? "exercício" : "exercícios"}`) : "o treino do seu caminho"}`; href = linkBora(w, d); botao = "Bora!"; }
    return `<a class="ac-card ac-prox" href="${href}"${botao === "Bora!" ? " data-stamina" : ""}>
      <img class="ac-prox-carta" src="${s.carta}" alt="">
      <div><p class="ac-k dourado">Próximo passo</p><b>${esc(titulo)}</b><small>${txt}</small>${!feito(hojeKey) && !a?.descanso ? `<span class="ac-ganho">⚡ +${xpT} XP · +${XP.missao} da missão</span>` : ""}</div>
      <span class="btn btn-blue ac-prox-btn">${botao}</span>
    </a>${btnOntem("principal")}`;
  }
  function acampTrilhas() {
    const out = [], pk = principal();
    // Programa: semana atual de quantas
    let sem = null, tot = null, nome = progDe(pk)?.nome || VP[pk]?.nome || IA[pk]?.nome || NOME_PROG;
    if (VP[pk]) { sem = insSemanaDe(pk, hoje); tot = VP[pk].semanas.length; }
    else if (IA[pk] && S[pk].plano) { sem = iaSemana(pk); tot = IA[pk].semanas || null; }
    else if (pk === "plano") { sem = semanaDe(hoje); tot = PROGRAMA.length; }
    if (sem != null && sem >= 0 && tot) out.push({ ic: TRILHAS[trilha()].ic, t: nome, sub: `Semana ${Math.min(sem + 1, tot)} de ${tot}`, pct: Math.round(((Math.min(sem, tot - 1) + feitosSemana() / Math.max(1, metaSemana())) / tot) * 100), fim: "🎓", href: `#/${pk === "plano" ? "plano" : pk}` });
    // Desafio do Goblin
    if (S.d7 && !S.d7.espera && !d7RunConcluida()) out.push({ ic: "🎯", t: d7Def(S.d7).nome, sub: `Dia ${Math.min(7, d7Feitos(S.d7) + 1)} de 7`, pct: Math.round((d7Feitos(S.d7) / 7) * 100), fim: "🎖️", href: "#/recruta" });
    else if (!S.d7?.espera && !d7Concluido(d7Proximo().k)) { const bl = d7Bloqueio(d7Proximo().k); out.push({ ic: bl ? "🔒" : d7Proximo().k === "recruta" ? "🎯" : "⚔️", t: d7Proximo().nome, sub: bl || `${d7Proximo().sub} · sozinho ou em dupla`, pct: 0, fim: "🎖️", href: "#/recruta", cta: bl ? "Ver" : "Começar" }); }
    // Missão do Sensei (micro missões do dia — mesma faixa das trilhas)
    (() => {
      const sn = senseiMissaoDe(hojeKey), ok = sn.filter((m) => m.ok).length, ganho = senseiXpDia(hojeKey), max = senseiXpMaxDia(hojeKey);
      out.push({ ic: "🥋", t: "Missão do Sensei", sub: ok >= sn.length ? `Hoje completo · +${ganho} XP` : `${ok} de ${sn.length} · +${ganho} de ${max} XP`, pct: max ? Math.round((ganho / max) * 100) : 0, fim: "⚔️", href: "#/home", scroll: "ac-energia" });
    })();
    // Meta de 30 dias da ficha
    if (S.ficha) { const f = fichaAtual(), iM = LETRAS.indexOf(S.ficha.meta), alvo = RANK_MIN[iM] || 1;
      out.push({ ic: "📜", t: `Rank ${f.rank} → ${S.ficha.meta}`, sub: LETRAS.indexOf(f.rank) >= iM ? "Meta batida! 🎉" : `Faltam ${Math.max(0, alvo - f.media)} pontos de atributo`, pct: Math.min(100, Math.round((f.media / alvo) * 100)), fim: S.ficha.meta, href: "#/ficha" }); }
    if (!out.length) return "";
    return `<div class="section ac-trilhas"><p class="ac-k">Trilhas de progresso</p>
      ${out.map((x) => `<a class="ac-trilha" href="${x.href}"${x.scroll ? ` data-ac-scroll="${x.scroll}"` : ""}><span class="ac-tr-ic">${x.ic}</span><span class="ac-tr-txt"><b>${esc(x.t)}</b><small>${esc(x.sub)}</small>
        <span class="ac-tr-linha"><i style="width:${x.pct}%"></i><em style="left:${x.pct}%"></em></span></span>${x.cta ? `<strong class="ac-tr-cta">${x.cta} ›</strong>` : `<span class="ac-tr-fim">${esc(x.fim)}</span>`}</a>`).join("")}
    </div>`;
  }
  function topoSprite(sub, w, d) {
    const sp = meuSprite(), n = meuNivel();
    return `<div class="banner com-sprite" style="--grad: linear-gradient(242.47deg, rgba(0,0,0,0) 34.46%, #000 100%)">
          <div class="banner-bg"><img class="home-img" src="${A("banner-home-cena.jpg")}" alt=""><img class="home-sprite" src="${sp}" alt="${esc(n.classe)} animado"></div>
          <span class="logo-txt">Nexus Quest</span>
          <div class="banner-row">
            <div class="hello"><h1>Olá, ${esc(primeiroNome())}</h1><p>${sub}</p></div>
            <a class="btn btn-blue" href="${linkBora(w, d)}">Bora!</a>
          </div>
        </div>`;
  }
  function fichaPerfil() {
    if (!S.ficha) return `<a class="pf-ficha vazia" href="#/ficha"><span class="rk rk-q">?</span><span><strong>Monte a sua ficha de herói</strong><small>${QUIZ.length} perguntas rápidas · +${XP.ficha} XP · rank, atributos e meta de 30 dias</small></span><b class="pf-ir">›</b></a>`;
    const f = fichaAtual(), n = meuNivel(), F = S.ficha, e = estiloAtual(), g = sexoArte();
    const comArte = !!e.slug;
    const niveis = !!estiloComNiveis(); // com carta por classe, a ficha mostra a carta da classe atual dentro do estilo
    const arte = comArte && !niveis ? `assets/estilos/${e.slug}-${g}` : cartaClasse(n.slug, g).replace(/\.webp$/, "");
    const barra = TIPOS_TREINO.map(([k, , cor]) => (e.pct[k] ? `<i style="width:${e.pct[k]}%;background:${cor}"></i>` : "")).join("");
    const back = `<div class="pf-verso">
        <span class="pf-k">Ficha de herói</span>
        <strong class="pf-nome">${esc(e.slug ? e.nome : n.classe)}</strong>
        <small class="pf-sub">${esc(n.classe)} · Nível ${n.nivel}</small>
        <div class="pf-rank"><b class="rk rk-${f.rank}">${f.rank}</b><small>meta <b class="rk-${F.meta}">${F.meta}</b></small></div>
        ${ATRIB.map(([k, r]) => `<div class="pf-attr"><b>${r}</b><span class="fc-bar"><i style="width:${f.attrs[k]}%"></i></span><strong>${f.attrs[k]}</strong></div>`).join("")}
        ${barra ? `<span class="es-bar pf-es">${barra}</span><span class="es-leg">${TIPOS_TREINO.filter(([k]) => e.pct[k]).map(([k, nome, cor]) => `<span><i style="background:${cor}"></i>${esc(nome)} ${e.pct[k]}%</span>`).join("")}</span><small class="pf-es-leg">${e.slug ? esc(e.desc) : "Estilo aparece no primeiro treino"}</small>` : ""}
        <a class="pf-ver" href="#/ficha">Ver ficha completa ›</a></div>`;
    return `<div class="pf-carta">${holoCard({ img: `${arte}.webp`, tex: `${arte}-g.webp`, ratio: comArte || niveis ? 2 / 3 : 3 / 5, back, label: "ficha" })}<small class="pf-dica">Toque na carta para virar</small></div>`;
  }
  function fichaMini() {
    if (!S.ficha) return `<a class="evo-card fc-mini" href="#/ficha"><span class="rk rk-q">?</span><span><strong>Monte a sua ficha de atleta</strong><span class="t">${QUIZ.length} perguntas rápidas, +${XP.ficha} XP: rank, atributos e uma meta de 30 dias.</span></span></a>`;
    const f = fichaAtual();
    return `<a class="evo-card fc-mini" href="#/ficha"><span class="rk rk-${f.rank}">${f.rank}</span><span><strong>Ficha de atleta · meta ${S.ficha.meta}</strong><span class="t">${ATRIB.map(([k, r]) => `${r} ${f.attrs[k]}`).join(" · ")}</span></span></a>`;
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-ficha-comecar]")) {
      S.onboarded = true; save(); location.hash = principal() === "plano" ? "#/home" : `#/${principal()}`;
      if (IA[principal()] && !S[principal()].plano) setTimeout(() => iaIniciarChat(principal()), 500);
    } else if (e.target.closest("[data-ficha-ok]")) { if (location.hash === "#/ficha") render(); else location.hash = "#/ficha"; }
    else if (e.target.closest("[data-ficha-refazer]")) location.hash = "#/ficha/quiz";
    else if (e.target.closest("[data-ficha-meta]")) { novaMeta(); save(); render(); }
    else if (e.target.closest("[data-arte]")) { S.arte = e.target.closest("[data-arte]").dataset.arte; save(); render(); }
  });


  /* ==========================================================
     Clãs: juntam gente do mesmo esporte vinda de guildas diferentes (um clã por pessoa, troca a cada 30 dias).
     Quem divide clã vê o perfil completo, tem ranking semanal, mural próprio e um chefe por semana que o clã inteiro ataca.
     Tabelas: cla_membros, posts.cla, incursoes.cla (migração 20261127_clas).
     ========================================================== */
  const CLAS = {
    calistenia: { nome: "Clã Monge", esporte: "Calistenia", estilo: "monge", ic: "🥋", chefe: "cla-calistenia" },
    corrida: { nome: "Clã Batedor", esporte: "Corrida", estilo: "batedor", ic: "🏹", chefe: "cla-corrida" },
    hipertrofia: { nome: "Clã Gladiador", esporte: "Academia", estilo: "gladiador", ic: "🛡️", chefe: "cla-hipertrofia" },
    insanity: { nome: "Clã Ninja", esporte: "Insanity", estilo: "ninja", ic: "🥷", chefe: "cla-insanity" },
    cross: { nome: "Clã Berserker", esporte: "Cross", estilo: "berserker", ic: "🪓", chefe: "cla-cross" },
  };
  const CLA_NIVEL = 5; // clã libera no nível 5, para não confundir quem está começando
  const claLiberado = () => { try { return !!CL.meu || meuNivel().nivel >= CLA_NIVEL; } catch { return false; } };
  const CL = { meu: null, desde: null, membros: [], perfis: {}, linhas: [], agua: [], posts: [], reacoes: [], contagem: {}, carregadoEm: 0, carregando: false, erro: false };
  // Sugestão: a modalidade que a pessoa mais treina
  function claSugerido() { const e = estiloAtual(); if (e.liga && CLAS[e.liga]) return e.liga; if (e.top && CLAS[e.top]) return e.top; const t = trilha(); return CLAS[t] ? t : t === "academia" ? "hipertrofia" : "calistenia"; }
  async function carregarCla(forcar = false) {
    if (!uid || !sb || CL.carregando) return;
    if (!forcar && CL.carregadoEm && Date.now() - CL.carregadoEm < 60000) return;
    CL.carregando = true;
    try {
      const ms = await sb.from("cla_membros").select("usuario_id, cla, desde");
      if (ms.error) throw ms.error;
      const eu = (ms.data || []).find((m) => m.usuario_id === uid);
      CL.meu = eu?.cla || null; CL.desde = eu?.desde || null;
      const ct = await sb.rpc("cla_contagem"); CL.contagem = Object.fromEntries((ct.data || []).map((x) => [x.cla, Number(x.n)]));
      if (CL.meu) {
        CL.membros = (ms.data || []).filter((m) => m.cla === CL.meu).map((m) => m.usuario_id);
        const outros = CL.membros.filter((id) => id !== uid), seg = keyOf(mondayOf(hoje));
        const [pf, tr, ag, ps] = await Promise.all([
          sb.from("perfis").select("id, nome, foto_url, config").in("id", CL.membros),
          outros.length ? sb.from("treinos").select("usuario_id, data, programa, titulo, concluido, minutos, detalhes, atualizado_em").in("usuario_id", outros).gte("data", keyOf(addDays(hoje, -120))) : { data: [] },
          outros.length ? sb.from("agua").select("usuario_id, data, ml, meta, atualizado_em").in("usuario_id", outros).gte("data", seg) : { data: [] },
          sb.from("posts").select("id, usuario_id, texto, treino, criado_em").eq("cla", CL.meu).order("criado_em", { ascending: false }).limit(30),
        ]);
        CL.perfis = Object.fromEntries((pf.data || []).map((p) => [p.id, p])); CL.linhas = tr.data || []; CL.agua = ag.data || []; CL.posts = ps.data || [];
        const ids = CL.posts.map((p) => p.id);
        CL.reacoes = ids.length ? (await sb.from("post_reacoes").select("post_id, usuario_id, emoji").in("post_id", ids)).data || [] : [];
        await claChefeGarantir();
      } else { CL.membros = []; CL.perfis = {}; CL.linhas = []; CL.agua = []; CL.posts = []; }
      CL.erro = false;
    } catch (e) { console.error("cla", e); CL.erro = true; }
    CL.carregadoEm = Date.now(); CL.carregando = false;
    if (/^#\/(cla|home)/.test(location.hash)) render();
  }
  // O chefe da semana do clã: quem abrir primeiro na semana cria (um por clã por semana, o banco garante)
  async function claChefeGarantir() {
    await incCarregar(true);
    const seg = keyOf(mondayOf(hoje));
    if ((IG.lista || []).some((i) => i.cla === CL.meu && i.inicio === seg)) return;
    const x = INC_DE[CLAS[CL.meu].chefe];
    const { error } = await sb.from("incursoes").insert({ cla: CL.meu, grupo_id: null, chefe: x.k, modo: "cla", dupla: null, hp: x.meta * Math.max(3, CL.membros.length), inicio: seg, fim: keyOf(addDays(parseKey(seg), 6)), criado_por: uid });
    if (error && error.code !== "23505") console.error("chefe do clã", error);
    await incCarregar(true);
  }
  async function claEntrar(k) {
    if (!CLAS[k]) return;
    const novo = !CL.meu;
    const { error } = novo ? await sb.from("cla_membros").insert({ usuario_id: uid, cla: k }) : await sb.from("cla_membros").update({ cla: k }).eq("usuario_id", uid);
    if (error) { toast(/30 dias/.test(error.message) ? "Você só pode trocar de clã 30 dias depois de entrar." : "Não consegui entrar no clã agora."); return; }
    toast(`${CLAS[k].ic} Bem-vindo ao ${CLAS[k].nome}!`); CL.escolhendo = false; CL.carregadoEm = 0; IG.carregadoEm = 0; carregarCla(true);
  }
  const claTrocaEm = () => (CL.desde ? Math.max(0, 30 - Math.floor((Date.now() - new Date(CL.desde)) / 864e5)) : 0);
  function claEscolha() {
    const sug = claSugerido(), ordem = [sug, ...Object.keys(CLAS).filter((k) => k !== sug)], g = sexoArte();
    return `<section class="screen has-toolbar acamp cla-pg">
      <div class="cla-esc-topo"><a class="ac-chip" href="#/grupo">‹ Taverna</a><p class="ac-oi">Clãs</p><h1>${CL.meu ? "Trocar de clã" : "Escolha o seu clã"}</h1>
        <p>O clã junta quem treina o mesmo esporte, de todas as guildas. Ranking da semana, mural e um chefe por semana que o clã inteiro ataca. Você fica em um clã e pode trocar a cada 30 dias.</p></div>
      <div class="cla-lista">${ordem.map((k) => { const c = CLAS[k], E = ESTILOS[c.estilo], n = CL.contagem[k] || 0;
        return `<button type="button" class="cla-op${k === sug ? " sug" : ""}${k === CL.meu ? " atual" : ""}" data-cla-entrar="${k}" ${k === CL.meu ? "disabled" : ""}>
          <img src="assets/estilos/${c.estilo}-${g}.webp" alt="" loading="lazy">
          <span><small>${k === CL.meu ? "Seu clã" : k === sug ? "Sugerido para você" : esc(c.esporte)}</small><b>${c.ic} ${esc(c.nome)}</b><em>${esc(c.esporte)} · ${n} ${n === 1 ? "membro" : "membros"}</em><i>${esc(E?.lema || "")}</i></span></button>`; }).join("")}</div>
      ${CL.meu ? `<button class="btn btn-outline cla-voltar" data-cla-cancelar>Ficar no ${esc(CLAS[CL.meu].nome)}</button>` : ""}
    </section>`;
  }
  function claPostHtml(p) {
    const rs = CL.reacoes.filter((r) => r.post_id === p.id), pf = CL.perfis[p.usuario_id];
    return `<article class="post"><header class="post-head">${avatar(pf, 36)}<div><strong>${esc(pf?.nome || "Atleta")}</strong><small>${quando(p.criado_em)}</small></div>
      ${p.usuario_id === uid ? `<button class="lnk-btn post-del" data-cla-apagar="${p.id}">Apagar</button>` : ""}</header>
      ${p.treino?.titulo ? `<p class="post-treino">✅ ${esc(p.treino.titulo)}${p.treino.minutos ? ` · ${fmtMin(p.treino.minutos)}` : ""}</p>` : ""}
      <p class="post-txt">${esc(p.texto || "")}</p>
      <div class="post-reacoes">${REACOES.map((e) => { const n = rs.filter((r) => r.emoji === e).length, eu = rs.some((r) => r.emoji === e && r.usuario_id === uid);
        return `<button class="reacao${eu ? " on" : ""}" data-cla-reagir="${e}" data-post-id="${p.id}" aria-pressed="${eu}">${e}${n ? ` <b>${n}</b>` : ""}</button>`; }).join("")}</div></article>`;
  }
  function telaCla(p1, p2) {
    setToolbar("cla");
    if (!uid) return `<section class="screen has-toolbar acamp cla-pg"><div class="cla-esc-topo"><h1>Clãs</h1><p>Entre com uma conta para fazer parte de um clã.</p><button class="btn btn-blue" id="ir-login">Entrar ou criar conta</button></div></section>`;
    if (!G.grupos) carregarGrupos();
    carregarCla();
    if (!CL.carregadoEm) return `<section class="screen has-toolbar acamp cla-pg"><p class="note" style="padding:24px">Carregando o clã…</p></section>`;
    if (p1 === "membro" && p2) return telaMembro(p2, true);
    if (!CL.meu && !claLiberado()) { const n = meuNivel();
      return `<section class="screen has-toolbar acamp cla-pg"><div class="cla-esc-topo"><a class="ac-chip" href="#/grupo">‹ Taverna</a><p class="ac-oi">Clãs</p><h1>🔒 Libera no nível ${CLA_NIVEL}</h1>
        <p>O clã junta quem treina o mesmo esporte, de todas as guildas: ranking da semana, mural e um chefe por semana que o clã inteiro ataca.</p>
        <p>Você está no <b>nível ${n.nivel}</b>. Continue treinando: no nível ${CLA_NIVEL} você escolhe o seu clã.</p>
        <span class="ac-bar cla-lock-bar"><i style="width:${Math.min(100, Math.round(((n.nivel - 1 + n.pct / 100) / (CLA_NIVEL - 1)) * 100))}%"></i></span></div></section>`; }
    if (!CL.meu || CL.escolhendo) return claEscolha();
    const c = CLAS[CL.meu], E = ESTILOS[c.estilo], g = sexoArte(), seg = keyOf(mondayOf(hoje));
    const chefe = (IG.lista || []).find((i) => i.cla === CL.meu && i.inicio === seg);
    const rk = CL.membros.map((m) => ({ m, xp: xpSemanaDe(m) })).sort((a, b) => b.xp - a.xp);
    const fim = addDays(mondayOf(hoje), 6), faltam = diffDays(hoje, fim), troca = claTrocaEm();
    return `<section class="screen has-toolbar acamp cla-pg">
      <div class="ac-topo cla-topo">
        <div class="ac-bg"><img src="assets/estilos/${c.estilo}-${g}.webp" alt=""></div>
        <div class="ac-chips"><a class="ac-chip" href="#/grupo">‹ Taverna</a><span class="ac-chip">${CL.membros.length} ${CL.membros.length === 1 ? "membro" : "membros"}</span></div>
        <div class="cla-hero"><p class="ac-oi">Clã · ${esc(c.esporte)}</p><h1>${c.ic} ${esc(c.nome)}</h1>
          <p class="cla-lema">${esc(E?.lema || "")}</p>
          ${avatarGroup(CL.membros, { max: 7, size: 34, overlap: 10, label: `Membros do ${c.nome}`, estatico: true })}</div>
      </div>
      <div class="cla-sec"><p class="ac-k">👹 Chefe do clã <span>${faltam ? `${faltam + 1} dias` : "último dia"}</span></p>
        ${chefe ? incCard(chefe) : `<p class="note small">O chefe da semana aparece em instantes…</p>`}
        <p class="cla-d">Todo treino de ${esc(c.esporte.toLowerCase())} da semana vira golpe, sem precisar lançar. Derrotado: +100 XP para quem atacou e +50 para quem mais bateu.</p></div>
      <div class="ac-card cla-rank"><p class="ac-k">⚡ Ranking da semana <span>zera ${faltam ? `em ${faltam} ${faltam === 1 ? "dia" : "dias"}` : "amanhã"}</span></p>
        <ol class="tp-rank">${rk.map((x, i) => { const pf = CL.perfis[x.m] || (x.m === uid ? { nome: nomeCompleto(), foto_url: S.user?.foto } : null);
          return `<li class="${x.m === uid ? "eu" : ""}"><a href="#/cla/membro/${x.m}"><span class="tp-pos">${i + 1}º</span>${avatar(pf, 32)}<span class="tp-nome"><b>${esc((pf?.nome || "Atleta").split(" ")[0])}${x.m === uid ? " (você)" : ""}</b><small>${esc(claGuildaDe(x.m))}</small></span><strong>${x.xp}<small> XP</small></strong></a></li>`; }).join("")}</ol></div>
      <div class="ac-card cla-mural"><p class="ac-k">📣 Mural do clã <button class="lnk-btn" data-cla-atualizar>Atualizar</button></p>
        <form class="cla-post" data-cla-post autocomplete="off"><textarea name="t" maxlength="500" rows="2" placeholder="Fala com o clã: dica, marca nova, convite pro treino…"></textarea><button type="submit" class="btn btn-blue">Postar</button></form>
        ${CL.posts.length ? CL.posts.map(claPostHtml).join("") : `<p class="note small">Ninguém postou ainda no clã.</p>`}</div>
      <div class="cla-pe">${troca ? `<small>Troca de clã liberada em ${troca} ${troca === 1 ? "dia" : "dias"}</small>` : `<button class="lnk-btn" data-cla-trocar>Trocar de clã</button>`}</div>
    </section>`;
  }
  // Mostra de qual guilda a pessoa é, quando divide guilda comigo
  const claGuildaDe = (id) => (id === uid ? "você" : (G.membros || []).includes(id) ? `da guilda ${grupoSel()?.nome || ""}` : "outra guilda");
  telas.cla = (p1, p2) => telaCla(p1, p2);
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-cla-entrar],[data-cla-trocar],[data-cla-cancelar],[data-cla-atualizar],[data-cla-reagir],[data-cla-apagar]");
    if (!t) return;
    if (t.dataset.claEntrar) { const k = t.dataset.claEntrar; if (CL.meu && !confirm(`Trocar para o ${CLAS[k].nome}? Você só poderá trocar de novo em 30 dias.`)) return; claEntrar(k); }
    else if (t.hasAttribute("data-cla-trocar")) { CL.escolhendo = true; render(); }
    else if (t.hasAttribute("data-cla-cancelar")) { CL.escolhendo = false; render(); }
    else if (t.hasAttribute("data-cla-atualizar")) { carregarCla(true); toast("Atualizando…"); }
    else if (t.dataset.claReagir) {
      const pid = t.dataset.postId, emoji = t.dataset.claReagir, ja = CL.reacoes.find((r) => r.post_id === pid && r.usuario_id === uid && r.emoji === emoji);
      if (ja) { CL.reacoes = CL.reacoes.filter((r) => r !== ja); render(); await sb.from("post_reacoes").delete().eq("post_id", pid).eq("usuario_id", uid).eq("emoji", emoji); }
      else { CL.reacoes.push({ post_id: pid, usuario_id: uid, emoji }); render(); await sb.from("post_reacoes").insert({ post_id: pid, usuario_id: uid, emoji }); }
    } else if (t.dataset.claApagar) { if (!confirm("Apagar este post do clã?")) return; await sb.from("posts").delete().eq("id", t.dataset.claApagar); CL.posts = CL.posts.filter((p) => p.id !== t.dataset.claApagar); render(); }
  });
  document.addEventListener("submit", async (e) => {
    const f = e.target.closest("[data-cla-post]"); if (!f) return;
    e.preventDefault();
    const texto = String(f.elements.t.value || "").trim().slice(0, 500); if (!texto) { toast("Escreva algo para o clã."); return; }
    const b = f.querySelector("button"); b.disabled = true;
    const { error } = await sb.from("posts").insert({ cla: CL.meu, grupo_id: null, usuario_id: uid, texto, foto: null, treino: null });
    if (error) { console.error("post clã", error); toast("Não consegui postar agora."); b.disabled = false; return; }
    toast("Postado no clã! 📣"); carregarCla(true);
  });

  try { livresReler(); } catch (e) { console.error("livres", e); }
  if (S.logado && !S.user) aplicarTrava(); // visitante: só o MAX:30 (e a Fera de apoio)
  conferirXp(true);
  render();
  carregarVideos();
  vtTick(); // cronômetro de vídeo que ficou rodando antes de recarregar a página
})();

// POC MediaPipe Pose — só para a conta do dono (Eduardo). Tudo roda no aparelho:
// nenhum frame é gravado nem enviado. A câmera só liga após o clique em "Ligar câmera"
// e somente se o estado local do app marcar esta conta como dona (S.dono), fora do
// modo visitante. A visão "como usuário comum" não bloqueia: é simulação de UI, não segurança.
const MP_VER = "0.10.14";
const MP_ESM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}/+esm`;
const MP_WASM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MP_VER}/wasm`;
const MP_MODEL =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

// Índices dos 33 landmarks do MediaPipe Pose.
export const LM = {
  ombroE: 11, ombroD: 12, cotoveloE: 13, cotoveloD: 14, pulsoE: 15, pulsoD: 16,
  quadrilE: 23, quadrilD: 24, joelhoE: 25, joelhoD: 26, tornozeloE: 27, tornozeloD: 28,
};
const CONEXOES = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [27, 29], [29, 31], [27, 31],
  [24, 26], [26, 28], [28, 30], [30, 32], [28, 32],
  [15, 17], [15, 19], [15, 21], [16, 18], [16, 20], [16, 22],
  [0, 2], [2, 7], [0, 5], [5, 8], [9, 10],
];

// Ângulo (graus) no vértice b do triângulo a-b-c. null se ponto inválido.
export function angulo(a, b, c) {
  if (!a || !b || !c) return null;
  const v1 = { x: a.x - b.x, y: a.y - b.y };
  const v2 = { x: c.x - b.x, y: c.y - b.y };
  const n1 = Math.hypot(v1.x, v1.y), n2 = Math.hypot(v2.x, v2.y);
  if (!n1 || !n2) return null;
  const cos = Math.min(1, Math.max(-1, (v1.x * v2.x + v1.y * v2.y) / (n1 * n2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

const visivel = (p) => p && (p.visibility === undefined || p.visibility > 0.5);
// Média do ângulo dos dois lados, usando só lados com os 3 pontos visíveis.
function anguloMedio(lm, [a1, b1, c1], [a2, b2, c2]) {
  const vals = [];
  for (const [a, b, c] of [[a1, b1, c1], [a2, b2, c2]]) {
    if (visivel(lm[a]) && visivel(lm[b]) && visivel(lm[c])) {
      const v = angulo(lm[a], lm[b], lm[c]);
      if (v !== null) vals.push(v);
    }
  }
  return vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : null;
}

export const EXERCICIOS = {
  agachamento: {
    nome: "Agachamento",
    dica: "Celular de lado ou 3/4, corpo inteiro no quadro. Desça até a coxa ficar perto da paralela e suba estendendo tudo.",
    baixo: 105, // joelho abaixo disso = fundo do agachamento
    alto: 155, // joelho acima disso = em pé, fecha a repetição
    angulo: (lm) => anguloMedio(lm, [LM.quadrilE, LM.joelhoE, LM.tornozeloE], [LM.quadrilD, LM.joelhoD, LM.tornozeloD]),
    rotuloAngulo: "joelho",
  },
  flexao: {
    nome: "Flexão",
    dica: "Celular de lado, corpo inteiro no quadro, apoiado baixo. Desça até o cotovelo fechar bem e suba estendendo o braço.",
    baixo: 100, // cotovelo abaixo disso = fundo da flexão
    alto: 150, // cotovelo acima disso = braço estendido, fecha a repetição
    angulo: (lm) => anguloMedio(lm, [LM.ombroE, LM.cotoveloE, LM.pulsoE], [LM.ombroD, LM.cotoveloD, LM.pulsoD]),
    rotuloAngulo: "cotovelo",
    // Alerta extra: linha ombro-quadril-tornozelo quebrada = quadril caindo/subindo.
    alerta: (lm) => {
      const linha = anguloMedio(lm, [LM.ombroE, LM.quadrilE, LM.tornozeloE], [LM.ombroD, LM.quadrilD, LM.tornozeloD]);
      return linha !== null && linha < 150 ? "Quadril fora da linha — aperta o abdômen e o glúteo." : "";
    },
  },
  burpee: {
    nome: "Burpee",
    dica: "Celular de lado, corpo inteiro no quadro. Desce até a posição de prancha e volta em pé estendendo tudo (salto conta). Agachar sem descer não conta.",
    rotuloAngulo: "quadril",
  },
  prancha: {
    nome: "Prancha",
    dica: "Celular de lado, corpo inteiro no quadro. O tempo só anda com o corpo em linha reta: quadril nem caindo, nem empinado.",
    rotuloAngulo: "linha do corpo",
  },
};

// Contador com histerese: só conta ao voltar ao topo depois de ter descido até o
// fundo (amplitude completa = anti-roubo), com suavização (EMA) e intervalo mínimo
// entre repetições. Desceu sem chegar no fundo e voltou = rep recusada (contada à parte).
export function criarContador(ex) {
  let reps = 0, recusadas = 0, fase = "topo", suave = null, ultimaRep = -Infinity, desceu = false;
  return {
    get reps() { return reps; },
    get recusadas() { return recusadas; },
    get fase() { return fase; },
    get anguloSuave() { return suave; },
    ultimoEvento: null, // "rep" | "recusada" | null (neste frame)
    zerar() { reps = 0; recusadas = 0; fase = "topo"; suave = null; ultimaRep = -Infinity; desceu = false; this.ultimoEvento = null; },
    definir(n, rec = 0) { reps = Math.max(0, Math.round(n) || 0); recusadas = Math.max(0, Math.round(rec) || 0); },
    // Retorna true quando uma repetição VALIDADA fecha neste frame.
    atualizar(anguloBruto, agora = Date.now()) {
      this.ultimoEvento = null;
      if (anguloBruto === null || anguloBruto === undefined || Number.isNaN(anguloBruto)) return false;
      suave = suave === null ? anguloBruto : suave * 0.35 + anguloBruto * 0.65;
      if (fase === "topo") {
        if (suave <= ex.baixo) { fase = "fundo"; desceu = false; return false; }
        if (suave <= ex.alto - 20) desceu = true; // tentou, mas ainda não é fundo
        else if (desceu && suave >= ex.alto) { desceu = false; recusadas += 1; this.ultimoEvento = "recusada"; }
        return false;
      }
      if (fase === "fundo" && suave >= ex.alto) {
        fase = "topo";
        if (agora - ultimaRep < 600) return false; // tremida/ruído, não é rep nova
        ultimaRep = agora;
        reps += 1;
        this.ultimoEvento = "rep";
        return true;
      }
      return false;
    },
  };
}

// Altura do quadril em relação ao tornozelo (0..1 da imagem): em pé ~0.4+, prancha ~0.15.
function alturaQuadril(lm) {
  const q = [lm[LM.quadrilE], lm[LM.quadrilD]].filter(visivel);
  const t = [lm[LM.tornozeloE], lm[LM.tornozeloD]].filter(visivel);
  if (!q.length || !t.length) return null;
  const my = (a) => a.reduce((s2, p2) => s2 + p2.y, 0) / a.length;
  return my(t) - my(q);
}
const linhaCorpo = (lm) => anguloMedio(lm, [LM.ombroE, LM.quadrilE, LM.tornozeloE], [LM.ombroD, LM.quadrilD, LM.tornozeloD]);

// Burpee validado: em pé -> desce até posição de prancha (quadril baixo) -> volta
// em pé estendido (salto/altura). Agachar sem descer o quadril = recusada.
export function criarContadorBurpee() {
  let reps = 0, recusadas = 0, fase = "pe", ultimaRep = -Infinity, tentou = false;
  return {
    get reps() { return reps; },
    get recusadas() { return recusadas; },
    get fase() { return fase === "baixo" ? "fundo" : "topo"; },
    ultimoEvento: null,
    zerar() { reps = 0; recusadas = 0; fase = "pe"; ultimaRep = -Infinity; tentou = false; this.ultimoEvento = null; },
    definir(n, rec = 0) { reps = Math.max(0, Math.round(n) || 0); recusadas = Math.max(0, Math.round(rec) || 0); },
    atualizar(lm, agora = Date.now()) {
      this.ultimoEvento = null;
      const alt = lm ? alturaQuadril(lm) : null;
      if (alt === null) return false;
      if (fase === "pe") {
        if (alt <= 0.20) { fase = "baixo"; tentou = false; return false; }
        if (alt <= 0.30) tentou = true;
        else if (tentou && alt >= 0.36) { tentou = false; recusadas += 1; this.ultimoEvento = "recusada"; }
        return false;
      }
      if (alt >= 0.36) {
        fase = "pe";
        if (agora - ultimaRep < 900) return false;
        ultimaRep = agora;
        reps += 1;
        this.ultimoEvento = "rep";
        return true;
      }
      return false;
    },
  };
}

// Prancha: o timer só anda com o corpo em linha (ombro-quadril-tornozelo >= 155°)
// e quadril na altura de prancha. Saiu da posição, pausa (não zera) e o Coach avisa.
export function criarTimerPrancha() {
  let segundos = 0, ultimo = null, valido = false;
  return {
    get segundos() { return segundos; },
    get reps() { return Math.floor(segundos); },
    get valido() { return valido; },
    get fase() { return valido ? "fundo" : "topo"; },
    recusadas: 0,
    ultimoEvento: null,
    zerar() { segundos = 0; ultimo = null; valido = false; },
    definir(n) { segundos = Math.max(0, Number(n) || 0); },
    atualizar(lm, agora = Date.now()) {
      this.ultimoEvento = null;
      const alt = lm ? alturaQuadril(lm) : null;
      const linha = lm ? linhaCorpo(lm) : null;
      // Ombro acima do quadril separa prancha de deitado no chão (câmera nivelada:
      // quadril fica quase na altura do tornozelo, por isso o piso de alt é baixo).
      const ombros = lm ? [lm[LM.ombroE], lm[LM.ombroD]].filter(visivel) : [];
      const quadris = lm ? [lm[LM.quadrilE], lm[LM.quadrilD]].filter(visivel) : [];
      const ombroAcima = ombros.length && quadris.length
        ? (quadris.reduce((s2, p2) => s2 + p2.y, 0) / quadris.length) - (ombros.reduce((s2, p2) => s2 + p2.y, 0) / ombros.length) >= 0.015
        : false;
      valido = alt !== null && linha !== null && linha >= 155 && alt >= -0.02 && alt <= 0.30 && ombroAcima;
      if (valido && ultimo !== null) {
        const dt = Math.min(0.25, Math.max(0, (agora - ultimo) / 1000));
        const antes = Math.floor(segundos);
        segundos += dt;
        if (Math.floor(segundos) > antes) { this.ultimoEvento = "rep"; ultimo = agora; return true; }
      }
      ultimo = agora;
      return false;
    },
  };
}

// Modo boss: parâmetros vindos do card do desafio (item + meta do dia).
// item: flex|agach|burpee|prancha|max. meta 0 = máximo aberto (dias de chefe).
export function lerBoss(search) {
  const q = new URLSearchParams(search || "");
  const item = q.get("item");
  if (!["flex", "agach", "burpee", "prancha", "max"].includes(item)) return null;
  const dia = Math.min(7, Math.max(1, Math.round(Number(q.get("dia")) || 1)));
  const meta = Math.min(300, Math.max(0, Math.round(Number(q.get("meta")) || 0)));
  const boss = ["recruta", "kobold", "troll"].includes(q.get("boss")) ? q.get("boss") : null;
  if (!boss) return null;
  return { boss, dia, item, meta };
}
const EX_DO_ITEM = { flex: "flexao", agach: "agachamento", burpee: "burpee", prancha: "prancha" };

// Grava o progresso validado no estado do app (mesma chave). Só fecha o item se o
// desafio/dia batem com a run atual e os dias anteriores estão fechados — parâmetro
// adulterado na URL não fecha missão de outro dia/desafio.
export function gravarBoss(storage, boss, reps, recusadas, fechou) {
  try {
    if (storage.getItem("fitai-modo-visitante") === "1") return false;
    const S = JSON.parse(storage.getItem("fitai-state-v1") || "null");
    if (!S?.logado || !S.dono || !S.d7 || S.d7.espera || S.d7.fim) return false;
    if ((S.d7.k || "recruta") !== boss.boss) return false;
    const dias = Array.isArray(S.d7.dias) ? S.d7.dias : (S.d7.dias = []);
    const fechados = dias.filter((x) => x?.em).length;
    if (fechados !== boss.dia - 1 || dias[boss.dia - 1]?.em) return false;
    const reg = dias[boss.dia - 1] || (dias[boss.dia - 1] = {});
    reg.cam = { ...(reg.cam || {}), [boss.item]: { reps, recusadas, fechou: !!fechou, em: new Date().toISOString(), fonte: "mediapipe" } };
    if (fechou) {
      if (boss.item === "max") reg.max = Math.max(reg.max || 0, reps);
      else { reg.ok = { ...(reg.ok || {}), [boss.item]: true }; }
    }
    storage.setItem("fitai-state-v1", JSON.stringify(S));
    return true;
  } catch { return false; }
}
export function lerProgressoBoss(storage, boss) {
  try {
    const S = JSON.parse(storage.getItem("fitai-state-v1") || "null");
    const c = S?.d7?.dias?.[boss.dia - 1]?.cam?.[boss.item];
    return c ? { reps: Number(c.reps) || 0, recusadas: Number(c.recusadas) || 0, fechou: !!c.fechou } : null;
  } catch { return null; }
}

// Gate do dono: S.dono logado (a visão "como usuário comum" não bloqueia o teste),
// lido do estado local da conta — o modo visitante usa outra chave e não passa.
export function ehDono(storage) {
  try {
    if (storage.getItem("fitai-modo-visitante") === "1") return false;
    const S = JSON.parse(storage.getItem("fitai-state-v1") || "null");
    return !!(S && S.logado && S.dono);
  } catch { return false; }
}

/* ---------------- UI (só no navegador) ---------------- */
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const video = $("cam"), canvas = $("esqueleto"), ctx = canvas.getContext("2d");
  const status = $("status"), repsEl = $("reps"), angEl = $("angulo"), faseEl = $("fase");
  const alertaEl = $("alerta"), dicaEl = $("dica");
  let landmarker = null, stream = null, raf = 0, ultimoTs = -1, facing = "user";
  const boss = lerBoss(location.search);
  const NOMES_BOSS = { recruta: "Desafio do Goblin", kobold: "Desafio do Kobold", troll: "Desafio do Troll da Ponte" };
  const NOMES_ITEM = { flex: "Flexões", agach: "Agachamentos", burpee: "Burpees", prancha: "Prancha", max: "Máximo seguidas" };
  let exAtual = boss ? (boss.item === "max" ? (boss.boss === "recruta" ? "flexao" : "burpee") : EX_DO_ITEM[boss.item]) : "agachamento";
  const novoContador = (ex) => ex === "burpee" ? criarContadorBurpee() : ex === "prancha" ? criarTimerPrancha() : criarContador(EXERCICIOS[ex]);
  let contador = novoContador(exAtual);
  let fechouBoss = false, vozLigada = !!boss, ultimoAvisoRecusada = 0, ultimoSave = 0;
  const coachEl = $("coach"), metaEl = $("meta"), barraEl = $("barra-meta"), recusadasEl = $("recusadas");

  const dono = ehDono(localStorage);
  if (!dono) {
    $("bloqueado").hidden = false;
    $("poc").hidden = true;
  } else {
    $("poc").hidden = false;
    dicaEl.textContent = EXERCICIOS[exAtual].dica;
    if (boss) {
      document.querySelector(".seg").hidden = true;
      $("titulo").textContent = `⚔️ ${NOMES_BOSS[boss.boss]} · dia ${boss.dia}`;
      const unidade = boss.item === "prancha" ? "s" : "reps";
      $("subtitulo").textContent = boss.meta
        ? `${NOMES_ITEM[boss.item]}: meta de ${boss.meta} ${unidade} validadas pela câmera. Rep sem amplitude completa não conta — sem roubar do chefe.`
        : `${NOMES_ITEM[boss.item]}: quantas conseguir seguidas, validadas pela câmera. Encerra quando travar.`;
      const prog = lerProgressoBoss(localStorage, boss);
      if (prog?.reps) { contador.definir(prog.reps, prog.recusadas); fechouBoss = prog.fechou; }
      if (boss.item === "max") $("encerrar-max").hidden = false;
      coach(fechouBoss ? "Essa missão já foi validada. Volta pro desafio e fecha o dia. ⚔️"
        : contador.reps ? `Continuando de onde parou: ${contador.reps} validada(s). Bora fechar.`
        : "Liga a câmera, entra no quadro inteiro e começa. Eu conto só rep limpa.", false);
    }
    document.querySelectorAll("[data-ex]").forEach((b) => b.classList.toggle("on", b.dataset.ex === exAtual));
  }

  // Coach reagindo à contagem: texto sempre, voz nos marcos (se ligada), vibração por rep.
  function coach(txt, falar = true) {
    if (coachEl) coachEl.textContent = `🎙️ Coach: ${txt}`;
    if (falar && vozLigada && "speechSynthesis" in window) {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt.replace(/[⚔️🔥🎙️]/g, ""));
        u.lang = "pt-BR"; u.rate = 1.05;
        speechSynthesis.speak(u);
      } catch {}
    }
  }
  function coachRep() {
    const n = contador.reps, meta = boss?.meta || 0;
    if (!boss) { if (n % 5 === 0) coach(`${n} reps limpas. Mantém a amplitude.`); return; }
    if (meta && n >= meta) return; // fechamento fala por si
    if (meta && meta - n <= 5) coach(`${meta - n} pra fechar. Não rouba agora!`);
    else if (meta && [0.25, 0.5, 0.75].some((f) => n === Math.ceil(meta * f))) coach(`${n} de ${meta}. ${n >= meta / 2 ? "Passou da metade, o chefe sentiu." : "Ritmo bom, mantém."}`);
    else if (!meta && n % 5 === 0) coach(`${n} seguidas validadas. Continua até travar.`);
    else if (n % 10 === 0) coach(`${n} validadas. Sem aliviar.`);
  }
  function salvarBoss(fechou) {
    if (!boss || !dono) return false;
    return gravarBoss(localStorage, boss, contador.reps, contador.recusadas || 0, fechou);
  }
  function fecharBoss() {
    if (fechouBoss) return;
    fechouBoss = true;
    const ok = salvarBoss(true);
    parar();
    coach(ok ? `Meta batida: ${contador.reps} validadas${contador.recusadas ? `, ${contador.recusadas} roubada(s) recusada(s)` : ""}. Missão registrada — volta pro desafio. ⚔️`
             : "Meta batida na câmera, mas não consegui registrar no desafio (dia/desafio não batem). Confere no app.", true);
    if (navigator.vibrate) navigator.vibrate([120, 60, 200]);
    $("voltar-desafio").hidden = false;
  }

  function mostrar() {
    repsEl.textContent = String(contador.reps);
    faseEl.textContent = exAtual === "prancha" ? (contador.valido ? "valendo ⏱️" : "fora da posição — pausado")
      : contador.fase === "fundo" ? "fundo — sobe!" : "topo";
    const a = contador.anguloSuave;
    angEl.textContent = a === null || a === undefined ? "—" : `${Math.round(a)}° (${EXERCICIOS[exAtual].rotuloAngulo})`;
    if (recusadasEl) recusadasEl.textContent = contador.recusadas ? `${contador.recusadas} recusada(s) — amplitude incompleta não conta` : "";
    if (boss && metaEl) {
      metaEl.textContent = boss.meta ? `${contador.reps} / ${boss.meta}${boss.item === "prancha" ? "s" : ""}` : `${contador.reps} seguidas`;
      if (barraEl) barraEl.style.width = boss.meta ? `${Math.min(100, (contador.reps / boss.meta) * 100)}%` : "0%";
    }
  }

  async function criarLandmarker() {
    const { FilesetResolver, PoseLandmarker } = await import(MP_ESM);
    const vision = await FilesetResolver.forVisionTasks(MP_WASM);
    const opts = (delegate) => ({
      baseOptions: { modelAssetPath: MP_MODEL, delegate },
      runningMode: "VIDEO",
      numPoses: 1,
      minPoseDetectionConfidence: 0.5,
      minPosePresenceConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });
    try { return await PoseLandmarker.createFromOptions(vision, opts("GPU")); }
    catch { return PoseLandmarker.createFromOptions(vision, opts("CPU")); }
  }

  function desenhar(lm) {
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!lm) return;
    ctx.lineWidth = Math.max(2, canvas.width / 240);
    ctx.strokeStyle = "#ffd76a"; ctx.fillStyle = "#4da3ff";
    for (const [a, b] of CONEXOES) {
      if (!lm[a] || !lm[b]) continue;
      ctx.beginPath();
      ctx.moveTo(lm[a].x * canvas.width, lm[a].y * canvas.height);
      ctx.lineTo(lm[b].x * canvas.width, lm[b].y * canvas.height);
      ctx.stroke();
    }
    for (const p of lm) {
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, Math.max(2.5, canvas.width / 200), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!stream) return;
    raf = requestAnimationFrame(loop);
    if (!landmarker || video.readyState < 2 || video.currentTime === ultimoTs) return;
    ultimoTs = video.currentTime;
    let resultado;
    try { resultado = landmarker.detectForVideo(video, performance.now()); }
    catch (e) { status.textContent = `Erro na detecção: ${e.message || e}`; parar(); return; }
    const lm = resultado?.landmarks?.[0] || null;
    desenhar(lm);
    const ex = EXERCICIOS[exAtual];
    if (!lm) {
      status.textContent = "Não estou te vendo — entra no quadro, corpo inteiro.";
      alertaEl.textContent = "";
      return;
    }
    status.textContent = "Te vendo. Bora.";
    const fechou = exAtual === "burpee" || exAtual === "prancha" ? contador.atualizar(lm) : contador.atualizar(ex.angulo(lm));
    if (contador.ultimoEvento === "recusada" && Date.now() - ultimoAvisoRecusada > 4000) {
      ultimoAvisoRecusada = Date.now();
      coach(exAtual === "burpee" ? "Essa não contou: desce até a prancha antes de subir." : "Essa não contou: desce até o fundo, amplitude completa.");
      if (navigator.vibrate) navigator.vibrate([40, 40, 40]);
    }
    if (fechou) {
      if (navigator.vibrate) navigator.vibrate(60);
      coachRep();
      if (boss && boss.meta && contador.reps >= boss.meta) { mostrar(); fecharBoss(); return; }
      if (boss && Date.now() - ultimoSave > 2000) { ultimoSave = Date.now(); salvarBoss(false); }
    }
    alertaEl.textContent = ex.alerta ? ex.alerta(lm) : (exAtual === "prancha" && !contador.valido ? "Fora da linha — o tempo pausou. Corpo reto pra valer." : "");
    mostrar();
  }

  async function ligar() {
    if (!dono || stream) return;
    $("ligar").disabled = true;
    try {
      if (!landmarker) {
        status.textContent = "Baixando o modelo MediaPipe (uma vez, fica em cache)…";
        landmarker = await criarLandmarker();
      }
      status.textContent = "Pedindo a câmera…";
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      video.srcObject = stream;
      await video.play();
      document.body.classList.toggle("espelho", facing === "user");
      $("ligar").hidden = true; $("parar").hidden = false; $("trocar-cam").hidden = false;
      status.textContent = "Câmera ligada. Entra no quadro.";
      ultimoTs = -1;
      loop();
    } catch (e) {
      stream = null;
      $("ligar").disabled = false;
      status.textContent = e?.name === "NotAllowedError"
        ? "Câmera negada. Libera a permissão no navegador e tenta de novo."
        : `Não ligou: ${e?.message || e}`;
    }
  }

  function parar() {
    if (boss && dono && !fechouBoss && contador.reps > 0) salvarBoss(false);
    cancelAnimationFrame(raf);
    stream?.getTracks().forEach((t) => t.stop());
    stream = null; video.srcObject = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    $("ligar").hidden = false; $("ligar").disabled = false;
    $("parar").hidden = true; $("trocar-cam").hidden = true;
    status.textContent = "Câmera desligada. Nada foi gravado nem enviado.";
  }

  $("ligar").addEventListener("click", ligar);
  $("parar").addEventListener("click", parar);
  $("trocar-cam").addEventListener("click", async () => {
    facing = facing === "user" ? "environment" : "user";
    parar(); await ligar();
  });
  $("zerar").addEventListener("click", () => { if (boss && fechouBoss) return; contador.zerar(); if (boss) salvarBoss(false); mostrar(); });
  $("voz")?.addEventListener("click", () => { vozLigada = !vozLigada; $("voz").textContent = vozLigada ? "🔊 Voz do Coach: ligada" : "🔇 Voz do Coach: desligada"; if (!vozLigada && "speechSynthesis" in window) speechSynthesis.cancel(); });
  $("encerrar-max")?.addEventListener("click", () => { if (contador.reps >= 1) fecharBoss(); else coach("Nenhuma rep validada ainda. Faz pelo menos uma limpa.", false); });
  document.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    exAtual = b.dataset.ex;
    contador = novoContador(exAtual);
    document.querySelectorAll("[data-ex]").forEach((x) => x.classList.toggle("on", x === b));
    dicaEl.textContent = EXERCICIOS[exAtual].dica;
    alertaEl.textContent = "";
    mostrar();
  }));
  window.addEventListener("pagehide", parar);
  mostrar();
}

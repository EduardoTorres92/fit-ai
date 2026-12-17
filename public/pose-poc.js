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
};

// Contador com histerese: só conta ao voltar ao topo depois de ter descido,
// com suavização (EMA) e intervalo mínimo entre repetições.
export function criarContador(ex) {
  let reps = 0, fase = "topo", suave = null, ultimaRep = -Infinity;
  return {
    get reps() { return reps; },
    get fase() { return fase; },
    get anguloSuave() { return suave; },
    zerar() { reps = 0; fase = "topo"; suave = null; ultimaRep = -Infinity; },
    // Retorna true quando uma repetição fecha neste frame.
    atualizar(anguloBruto, agora = Date.now()) {
      if (anguloBruto === null || anguloBruto === undefined || Number.isNaN(anguloBruto)) return false;
      suave = suave === null ? anguloBruto : suave * 0.35 + anguloBruto * 0.65;
      if (fase === "topo" && suave <= ex.baixo) { fase = "fundo"; return false; }
      if (fase === "fundo" && suave >= ex.alto) {
        fase = "topo";
        if (agora - ultimaRep < 600) return false; // tremida/ruído, não é rep nova
        ultimaRep = agora;
        reps += 1;
        return true;
      }
      return false;
    },
  };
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
  let exAtual = "agachamento";
  let contador = criarContador(EXERCICIOS[exAtual]);

  const dono = ehDono(localStorage);
  if (!dono) {
    $("bloqueado").hidden = false;
    $("poc").hidden = true;
  } else {
    $("poc").hidden = false;
    dicaEl.textContent = EXERCICIOS[exAtual].dica;
  }

  function mostrar() {
    repsEl.textContent = String(contador.reps);
    faseEl.textContent = contador.fase === "fundo" ? "fundo — sobe!" : "topo";
    const a = contador.anguloSuave;
    angEl.textContent = a === null ? "—" : `${Math.round(a)}° (${EXERCICIOS[exAtual].rotuloAngulo})`;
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
    const fechou = contador.atualizar(ex.angulo(lm));
    if (fechou && navigator.vibrate) navigator.vibrate(60);
    alertaEl.textContent = ex.alerta ? ex.alerta(lm) : "";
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
  $("zerar").addEventListener("click", () => { contador.zerar(); mostrar(); });
  document.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    exAtual = b.dataset.ex;
    contador = criarContador(EXERCICIOS[exAtual]);
    document.querySelectorAll("[data-ex]").forEach((x) => x.classList.toggle("on", x === b));
    dicaEl.textContent = EXERCICIOS[exAtual].dica;
    alertaEl.textContent = "";
    mostrar();
  }));
  window.addEventListener("pagehide", parar);
  mostrar();
}

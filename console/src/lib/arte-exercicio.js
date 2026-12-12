import { getSession, getUser, fetchPapeis } from "../auth.js";

async function authHdr(json = false) {
  const s = await getSession();
  if (!s?.access_token) throw new Error("Faça login de novo.");
  return {
    authorization: `Bearer ${s.access_token}`,
    ...(json ? { "content-type": "application/json" } : {}),
  };
}

function carregarXtreme() {
  if (globalThis.FITAI_XTREME?.length) return Promise.resolve(globalThis.FITAI_XTREME);
  return new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = "/xtreme.js";
    s.async = true;
    s.onload = () => ok(globalThis.FITAI_XTREME || []);
    s.onerror = () => no(new Error("Não achei o catálogo xTreme (xtreme.js)."));
    document.head.appendChild(s);
  });
}

const BASE_STORAGE = "https://thckpqzvvjujuseqeusz.supabase.co/storage/v1/object/public/mestre-artes";
const idsStorage = new Set();

/** Lista exercícios + manifests (repo + Supabase Storage via /api/v1/mestre-arte, união). */
export async function fetchArtesMestre() {
  const [cat, manifest, remoto] = await Promise.all([
    carregarXtreme(),
    fetch("/assets/mestre/manifest.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { ids: [] }))
      .catch(() => ({ ids: [] })),
    fetch("/api/v1/mestre-arte", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { ids: [] }))
      .catch(() => ({ ids: [] })),
  ]);
  idsStorage.clear();
  (remoto.ids || []).forEach((id) => idsStorage.add(id));
  const ids = new Set([...(manifest.ids || []), ...idsStorage]);
  const artes = {};
  for (const e of cat) artes[e.id] = ids.has(e.id);
  return {
    exercicios: cat.map((e) => ({ id: e.id, nome: e.nome, grupo: e.grupo, equip: e.equip })),
    manifest: [...ids].sort(),
    artes,
  };
}

export async function enviarArteMestre(id, quadro1, quadro2) {
  const user = await getUser();
  if (!user?.id) throw new Error("Faça login de novo no console.");
  const papeis = await fetchPapeis(user.id);
  if (!papeis.includes("admin")) throw new Error("Só administradores podem salvar artes.");
  const r = await fetch("/api/v1/mestre-arte", {
    method: "POST",
    headers: await authHdr(true),
    body: JSON.stringify({ id, quadro1, quadro2 }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (d.erro === "sem_permissao") throw new Error("Só administradores podem salvar artes.");
    if (d.erro === "sem_login" || r.status === 401) throw new Error("Sessão expirada — saia e entre de novo no console.");
    if (d.erro === "rede") throw new Error("Servidor sem acesso ao Supabase. Coloque seu e-mail em ALLOWED_EMAIL no .env ou ajuste certificados do Node.");
    throw new Error(d.erro === "imagem_invalida" ? "Imagem inválida ou grande demais." : "Falha ao salvar.");
  }
  (d.manifest || []).forEach((x) => idsStorage.add(x));
  idsStorage.add(id);
  return d;
}

function loadImg(file) {
  return new Promise((ok, no) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); ok(img); };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error("Não consegui abrir a imagem.")); };
    img.src = url;
  });
}

function canvasToWebpB64(canvas, q = 0.82) {
  return new Promise((ok, no) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return no(new Error("WebP não suportado neste navegador."));
        const rd = new FileReader();
        rd.onload = () => ok(String(rd.result).split(",")[1]);
        rd.onerror = () => no(new Error("Erro ao ler a imagem."));
        rd.readAsDataURL(blob);
      },
      "image/webp",
      q,
    );
  });
}

function drawQuadro(img, sy, sh) {
  const sw = img.width;
  const cw = 480;
  const ch = Math.round((sh / sw) * cw);
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, sy, sw, sh, 0, 0, cw, ch);
  return canvas;
}

/** Um arquivo vertical (2 painéis) ou dois arquivos (início e fim). */
export async function prepararQuadros({ duplo, inicio, fim }) {
  if (duplo) {
    const img = await loadImg(duplo);
    const metade = Math.floor(img.height / 2);
    const q1 = await canvasToWebpB64(drawQuadro(img, 0, metade));
    const q2 = await canvasToWebpB64(drawQuadro(img, metade, img.height - metade));
    return { quadro1: q1, quadro2: q2 };
  }
  if (!inicio || !fim) throw new Error("Envie os dois quadros ou uma imagem com início e fim.");
  const [i1, i2] = await Promise.all([loadImg(inicio), loadImg(fim)]);
  const q1 = await canvasToWebpB64(drawQuadro(i1, 0, i1.height));
  const q2 = await canvasToWebpB64(drawQuadro(i2, 0, i2.height));
  return { quadro1: q1, quadro2: q2 };
}

export function urlQuadro(id, n, bust = Date.now()) {
  return idsStorage.has(id)
    ? `${BASE_STORAGE}/${id}-${n}.webp?t=${bust}`
    : `/assets/mestre/${id}-${n}.webp?t=${bust}`;
}
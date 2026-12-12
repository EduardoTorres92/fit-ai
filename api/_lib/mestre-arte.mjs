// Artes do Treino do Mestre Ronin na Vercel (api/v1/mestre-arte) — persistência no Supabase Storage.
//
// Por que existe: o POST antigo (/api/mestre-arte) é reescrito para a Hostinger e grava em
// public/assets/mestre/ no disco de lá; app e console na Vercel leem o manifest estático do
// repositório, então arte nova nunca aparecia (contador preso em 12). Aqui a gravação vai para
// o bucket público `mestre-artes` do Supabase Storage e app/console mesclam esse manifest com
// o estático local (as 12 artes do repo continuam valendo sem migração).
//
// Escrita autenticada de duas formas, ambas fail-closed e SEM atalho por header/Host
// (removido na PR #60, não reintroduzir):
//   (a) X-Api-Key == NEXUS_PROGRESS_API_KEY (mesma chave de serviço do progresso; exige as
//       três envs na Vercel: NEXUS_PROGRESS_API_KEY, NEXUS_PROGRESS_USER_ID,
//       SUPABASE_SERVICE_ROLE_KEY) — caminho do agente (Muse/Takeshi) incluir artes aprovadas;
//   (b) Bearer JWT Supabase verificado em /auth/v1/user + papel admin (app_papeis) ou e-mail
//       em ALLOWED_EMAIL/FITAI_CONSOLE_ADMINS — caminho do console.
// Leitura (GET) é pública: só lista ids do manifest do bucket.
import { createHash, timingSafeEqual } from "node:crypto";

const SB_URL = process.env.SUPABASE_URL || "https://thckpqzvvjujuseqeusz.supabase.co";
// Chave publicável (pública, o app usa no navegador); env tem prioridade.
const SB_PUB = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_t8SLyWZNLgSHj_4B158EyA_tpHm_DmV";
export const BUCKET = "mestre-artes";
export const URL_PUBLICA = `${SB_URL}/storage/v1/object/public/${BUCKET}`;

const ID_OK = /^xt-[a-z0-9-]+$/;
const MAX_B64 = 900_000;
// Catálogo de ids de public/xtreme.js (103 exercícios), embutido porque a função Vercel não
// importa o arquivo do app de forma confiável. Se o catálogo ganhar exercício novo, some aqui.
const CATALOGO = new Set([
  "xt-100-em-passada",
  "xt-123-joelho",
  "xt-abs-borboleta",
  "xt-abs-crunch",
  "xt-abs-curto",
  "xt-abs-giro-russo",
  "xt-abs-halteres",
  "xt-abs-obliquos",
  "xt-abs-pe-barra",
  "xt-abs-power",
  "xt-abs-rema-rema",
  "xt-abs-soco-alternado",
  "xt-abs-tapa-pe",
  "xt-agachamento",
  "xt-agachamento-baixo-halter",
  "xt-agachamento-halteres",
  "xt-agachamento-pressao-ombro",
  "xt-agachamento-salto",
  "xt-agachamento-salto-adutor",
  "xt-agachamento-salto-peso",
  "xt-agachamento-sumo-halteres",
  "xt-andar-parede-bananeira",
  "xt-apoio-bananeira",
  "xt-apoio-caixa",
  "xt-apoio-curto",
  "xt-apoio-declinado",
  "xt-apoio-diamante",
  "xt-apoio-halteres",
  "xt-apoio-mao-invertida",
  "xt-apoio-plyo",
  "xt-apoio-quadril-alto",
  "xt-apoio-regular",
  "xt-apoio-superman",
  "xt-apoio-triceps",
  "xt-bananeira",
  "xt-barra",
  "xt-barra-estatica-l",
  "xt-barra-isometrica",
  "xt-barra-pulo",
  "xt-barra-supinada-fechada",
  "xt-biceps-abre-fecha",
  "xt-biceps-isometrico",
  "xt-biceps-martelo-passada",
  "xt-biceps-passada",
  "xt-biceps-xtreme",
  "xt-burpee",
  "xt-chute-dentro-prancha",
  "xt-corrida-lugar",
  "xt-corrida-passada-halteres",
  "xt-corrida-prancha",
  "xt-crucifixo-prancha-invertida",
  "xt-discuss",
  "xt-elevacao-quadril",
  "xt-flexao-plantar",
  "xt-flexao-plantar-halteres",
  "xt-flexao-plantar-uma-perna",
  "xt-frontal-ombro-sentado",
  "xt-joelho-alto",
  "xt-joelho-cotovelo-prancha",
  "xt-joelho-fora-prancha",
  "xt-lateral-ombro-uma-perna",
  "xt-levantamento-turco",
  "xt-paralela-estatica",
  "xt-passada-capoeira-halteres",
  "xt-passada-giro-tronco",
  "xt-passada-halteres",
  "xt-passada-joelho-alto",
  "xt-passada-plyo",
  "xt-passada-plyo-banco",
  "xt-polichinelo",
  "xt-polichinelo-elevacao",
  "xt-prancha-abre-fecha",
  "xt-prancha-crunch",
  "xt-prancha-estatica",
  "xt-prancha-goofy",
  "xt-prancha-lateral",
  "xt-prancha-muay-thai",
  "xt-pull-over",
  "xt-pull-over-barra",
  "xt-remada-alta-lateral",
  "xt-remada-halteres",
  "xt-remada-passada-plyo",
  "xt-remada-prancha",
  "xt-salto-caixa",
  "xt-salto-horizontal",
  "xt-salto-ponta-pes",
  "xt-salto-power",
  "xt-salto-um-pe",
  "xt-snatch",
  "xt-stiff",
  "xt-sumo-remada-alta",
  "xt-supino-halteres",
  "xt-supino-prancha-invertida",
  "xt-swing-halteres",
  "xt-tapa-pe-prancha",
  "xt-tapa-peito-horizontal",
  "xt-triceps-barra",
  "xt-triceps-cadeira",
  "xt-triceps-caixa-perna-estendida",
  "xt-triceps-coice",
  "xt-triceps-paralela",
  "xt-triceps-testa",
  "xt-voador-invertido-passada",
]);

export const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

const igualSeguro = (a, b) => timingSafeEqual(
  createHash("sha256").update(String(a)).digest(),
  createHash("sha256").update(String(b)).digest(),
);
const normEmail = (e) => String(e || "").trim().toLowerCase();

// Retorna { via: "servico" | "admin" } ou { erro, status }. Nunca concede por header customizado.
export async function autenticarEscrita(req) {
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const chaveApi = (req.headers.get("x-api-key") || "").trim();
  if (chaveApi) {
    const chaveServico = process.env.NEXUS_PROGRESS_API_KEY || "";
    const uidServico = process.env.NEXUS_PROGRESS_USER_ID || "";
    if (!chaveServico || !uidServico || !serviceRole) return { erro: "sem_login", status: 401 };
    if (!igualSeguro(chaveApi, chaveServico)) return { erro: "sem_login", status: 401 };
    return { via: "servico" };
  }
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token || !serviceRole) return { erro: "sem_login", status: 401 };
  let u = null;
  try {
    const r = await fetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_PUB, authorization: `Bearer ${token}` } });
    if (r.ok) u = await r.json().catch(() => null);
  } catch { /* rede fora = não autenticado */ }
  if (!u?.id || !u?.email || !(u.email_confirmed_at || u.confirmed_at)) return { erro: "sem_login", status: 401 };
  const permitidos = [process.env.ALLOWED_EMAIL || "", ...(process.env.FITAI_CONSOLE_ADMINS || "").split(/[,;]/)]
    .map(normEmail).filter(Boolean);
  if (permitidos.includes(normEmail(u.email))) return { via: "admin" };
  try {
    const r = await fetch(
      `${SB_URL}/rest/v1/app_papeis?usuario_id=eq.${encodeURIComponent(u.id)}&papel=eq.admin&select=papel`,
      { headers: { apikey: serviceRole, authorization: `Bearer ${serviceRole}`, accept: "application/json" } },
    );
    const rows = r.ok ? await r.json().catch(() => []) : [];
    if (Array.isArray(rows) && rows.length) return { via: "admin" };
  } catch { /* sem confirmação de papel = sem permissão */ }
  return { erro: "sem_permissao", status: 403 };
}

// Manifest público do bucket. Bucket/manifest ainda não existem = lista vazia (app usa o local).
export async function lerManifestStorage() {
  try {
    const r = await fetch(`${URL_PUBLICA}/manifest.json`, { cache: "no-store" });
    if (!r.ok) return { ids: [], atualizado: null };
    const m = await r.json().catch(() => null);
    const ids = Array.isArray(m?.ids) ? m.ids.filter((id) => ID_OK.test(id)) : [];
    return { ids: [...new Set(ids)].sort(), atualizado: m?.atualizado || null };
  } catch {
    return { ids: [], atualizado: null };
  }
}

function decodificar(b64) {
  const s = String(b64 || "").replace(/^data:image\/\w+;base64,/, "").trim();
  if (!s || s.length > MAX_B64) return null;
  try {
    const buf = Buffer.from(s, "base64");
    if (buf.length < 200 || buf.length > 600_000) return null;
    // Assinatura WebP: "RIFF"...."WEBP" — não grava outro formato com nome .webp.
    if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") return null;
    return buf;
  } catch {
    return null;
  }
}

async function storageFetch(caminho, opts = {}) {
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return fetch(`${SB_URL}/storage/v1/${caminho}`, {
    ...opts,
    headers: { apikey: serviceRole, authorization: `Bearer ${serviceRole}`, ...(opts.headers || {}) },
  });
}

async function garantirBucket() {
  const r = await storageFetch("bucket", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
  });
  if (r.ok || r.status === 409) return; // 409 = já existe
  const txt = await r.text().catch(() => "");
  if (/already exists|duplicate/i.test(txt)) return;
  throw new Error(`storage bucket ${r.status}`);
}

async function subir(nome, buf, tipo) {
  const r = await storageFetch(`object/${BUCKET}/${nome}`, {
    method: "POST",
    headers: { "content-type": tipo, "x-upsert": "true", "cache-control": "public, max-age=604800" },
    body: buf,
  });
  if (!r.ok) throw new Error(`storage upload ${nome} ${r.status}`);
}

// Valida e grava os dois quadros + manifest mesclado. Retorna { status, body } pronto p/ json().
export async function gravarArte(corpo) {
  const id = String(corpo?.id || "").trim();
  if (!ID_OK.test(id) || !CATALOGO.has(id)) return { status: 400, body: { erro: "id_invalido" } };
  const q1 = decodificar(corpo?.quadro1);
  const q2 = decodificar(corpo?.quadro2);
  if (!q1 || !q2) return { status: 400, body: { erro: "imagem_invalida" } };
  await garantirBucket();
  await subir(`${id}-1.webp`, q1, "image/webp");
  await subir(`${id}-2.webp`, q2, "image/webp");
  const atual = await lerManifestStorage();
  const manifest = {
    ids: [...new Set([...atual.ids, id])].sort(),
    atualizado: new Date().toISOString().slice(0, 10),
  };
  await subir("manifest.json", Buffer.from(JSON.stringify(manifest, null, 2) + "\n", "utf8"), "application/json");
  return { status: 200, body: { ok: true, id, manifest: manifest.ids, base: URL_PUBLICA } };
}

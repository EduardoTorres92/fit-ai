// Artes pixel do Treino do Mestre Ronin: listar e gravar quadros em public/assets/mestre/.
// GET  — admin: catálogo xtreme + quais ids têm -1/-2.webp
// POST — admin: { id, quadro1, quadro2 } base64 webp (sem prefixo data:)
import { writeFile, readFile, rename, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { usuarioDoToken } from "../lib/dono.mjs";
import { ehConsoleAdmin } from "../lib/console-admin.mjs";
import "../../public/xtreme.js";

const PUBLIC = fileURLToPath(new URL("../../public/", import.meta.url));
const MESTRE = join(PUBLIC, "assets", "mestre");
const MANIFEST = join(MESTRE, "manifest.json");
const ID_OK = /^xt-[a-z0-9-]+$/;
const MAX_B64 = 900_000;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

function hostLocal(req) {
  const h = req.headers.get("host") || "";
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(h);
}

/** Dev local: o console já provou admin no Supabase (browser); o Node pode não alcançar o mesmo TLS. */
function confiarHeaderConsole(req, u) {
  if (process.env.FITAI_TRUST_CONSOLE_HEADER === "0") return false;
  if (!hostLocal(req) || !u?.email) return false;
  if (req.headers.get("x-fitai-console-admin") !== "1") return false;
  return true;
}

async function autenticar(req) {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return { erro: "sem_login" };
  const u = await usuarioDoToken(token).catch(() => null);
  let ok = false;
  try {
    ok = await ehConsoleAdmin(token, u || {});
  } catch {
    return { erro: "rede" };
  }
  if (!ok && confiarHeaderConsole(req, u)) ok = true;
  if (ok) return { user: u || { email: "", id: null } };
  if (!u?.email) return { erro: "sem_login" };
  return { erro: "sem_permissao" };
}

const cat = globalThis.FITAI_XTREME || [];
const idsCat = new Set(cat.map((e) => e.id));

async function lerManifest() {
  try {
    return JSON.parse(await readFile(MANIFEST, "utf8"));
  } catch {
    return { ids: [], atualizado: null };
  }
}

async function gravarManifest(ids) {
  await mkdir(MESTRE, { recursive: true });
  const body = { ids: [...new Set(ids.filter((id) => idsCat.has(id)))].sort(), atualizado: new Date().toISOString().slice(0, 10) };
  const tmp = `${MANIFEST}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(body, null, 2) + "\n", "utf8");
  await rename(tmp, MANIFEST);
  return body;
}

async function temArte(id) {
  try {
    await stat(join(MESTRE, `${id}-1.webp`));
    await stat(join(MESTRE, `${id}-2.webp`));
    return true;
  } catch {
    return false;
  }
}

function decodificar(b64) {
  const s = String(b64 || "").replace(/^data:image\/\w+;base64,/, "").trim();
  if (!s || s.length > MAX_B64) return null;
  try {
    const buf = Buffer.from(s, "base64");
    if (buf.length < 200 || buf.length > 600_000) return null;
    return buf;
  } catch {
    return null;
  }
}

export default async (req) => {
  try {
    return await tratar(req);
  } catch (e) {
    console.error("mestre-arte:", e?.message || e);
    return json(500, { erro: "interno" });
  }
};

async function tratar(req) {
  const auth = await autenticar(req);
  if (auth.erro) return json(auth.erro === "sem_login" ? 401 : 403, { erro: auth.erro });

  if (req.method === "GET") {
    const manifest = await lerManifest();
    const ids = manifest.ids || [];
    const artes = {};
    for (const e of cat) {
      const ok = await temArte(e.id);
      artes[e.id] = ok || ids.includes(e.id);
    }
    return json(200, {
      exercicios: cat.map((e) => ({ id: e.id, nome: e.nome, grupo: e.grupo, equip: e.equip })),
      manifest: ids,
      artes,
    });
  }

  if (req.method === "POST") {
    let b;
    try {
      b = await req.json();
    } catch {
      return json(400, { erro: "json" });
    }
    const id = String(b.id || "").trim();
    if (!ID_OK.test(id) || !idsCat.has(id)) return json(400, { erro: "id_invalido" });
    const q1 = decodificar(b.quadro1);
    const q2 = decodificar(b.quadro2);
    if (!q1 || !q2) return json(400, { erro: "imagem_invalida" });
    await mkdir(MESTRE, { recursive: true });
    await writeFile(join(MESTRE, `${id}-1.webp`), q1);
    await writeFile(join(MESTRE, `${id}-2.webp`), q2);
    const manifest = await lerManifest();
    const ids = [...new Set([...(manifest.ids || []), id])];
    const gravado = await gravarManifest(ids);
    return json(200, { ok: true, id, manifest: gravado.ids });
  }

  return json(405, { erro: "metodo" });
}

export const config = { path: "/api/mestre-arte" };
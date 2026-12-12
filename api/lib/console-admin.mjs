// Admin do console: mesmo critério das RPC admin_console_* (privado.eh_admin no Supabase).
import { ehEmailDono, normEmail } from "./sessao.mjs";
import { usuarioDoToken } from "./dono.mjs";
import { sbFetch } from "./sb-fetch.mjs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const SB_URL = process.env.SUPABASE_URL || "https://thckpqzvvjujuseqeusz.supabase.co";
const SB_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_t8SLyWZNLgSHj_4B158EyA_tpHm_DmV";

const hdr = (token, json = false) => ({
  apikey: SB_KEY,
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
  ...(json ? { "Content-Type": "application/json" } : {}),
});

async function fetchSb(url, opts) {
  try {
    return await sbFetch(url, opts);
  } catch {
    return null;
  }
}

let cacheAdminsArq = null;
async function emailsAdminsArquivo() {
  if (cacheAdminsArq) return cacheAdminsArq;
  const base = process.env.DADOS_DIR || join(process.cwd(), "data");
  const arq = join(base, "console-admins.txt");
  try {
    const t = await readFile(arq, "utf8");
    cacheAdminsArq = t.split(/\r?\n/).map((s) => normEmail(s)).filter(Boolean);
  } catch {
    cacheAdminsArq = [];
  }
  return cacheAdminsArq;
}

/** Dono (ALLOWED_EMAIL) ou papel admin — como Visão geral / Usuários no console. */
export async function ehConsoleAdmin(token, _ignorado = {}) {
  // Identidade só de token verificado (Supabase ou sessão própria assinada).
  // Claims de JWT sem assinatura nunca concedem admin; parâmetros do chamador são ignorados.
  const u = token ? await usuarioDoToken(token).catch(() => null) : null;
  const em = u?.email || null;
  const uid = u?.id || null;
  if (ehEmailDono(em)) return true;
  const extras = (process.env.FITAI_CONSOLE_ADMINS || "")
    .split(/[,;]/)
    .map((s) => normEmail(s))
    .filter(Boolean);
  if (em && extras.includes(normEmail(em))) return true;
  const arq = await emailsAdminsArquivo();
  if (em && arq.includes(normEmail(em))) return true;
  if (!token) return false;

  for (const rpc of ["admin_console_metricas", "admin_console_painel"]) {
    const probe = await fetchSb(`${SB_URL}/rest/v1/rpc/${rpc}`, {
      method: "POST",
      headers: hdr(token, true),
      body: "{}",
    });
    if (probe?.ok) return true;
  }

  if (!uid) return false;
  const r = await fetchSb(
    `${SB_URL}/rest/v1/app_papeis?usuario_id=eq.${encodeURIComponent(uid)}&papel=eq.admin&select=papel`,
    { headers: hdr(token) },
  );
  if (!r?.ok) return false;
  const rows = await r.json().catch(() => []);
  return Array.isArray(rows) && rows.length > 0;
}
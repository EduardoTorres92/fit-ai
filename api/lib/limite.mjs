// Limite diário de chamadas à IA (Coach e Hipertrofia), contado por pessoa (conta ou IP) e no total do app.
// Os contadores não são atômicos; numa corrida de requisições pode passar 1 ou 2 do limite, o que é aceitável aqui.
import { getStore } from "./blobs.mjs";
import { createHash } from "node:crypto";
import { rpc as adminRpc } from "./admin.mjs";

export const LIMITE_VISITANTE_DIA = Number(process.env.LIMITE_VISITANTE_DIA) || 10;
export const LIMITE_MEMBRO_DIA = Number(process.env.LIMITE_MEMBRO_DIA) || 30;
// Planos: Grátis e Pro (assinaturas no Supabase). Enquanto LIMITE_GRATIS_DIA não for definido no servidor,
// o Grátis fica com o mesmo limite de antes (beta com tudo liberado). Para ligar o limite: LIMITE_GRATIS_DIA=8, por exemplo.
export const LIMITE_GRATIS_DIA = Number(process.env.LIMITE_GRATIS_DIA) || LIMITE_MEMBRO_DIA;
export const LIMITE_PRO_DIA = Number(process.env.LIMITE_PRO_DIA) || Math.max(LIMITE_MEMBRO_DIA, LIMITE_GRATIS_DIA);
const LIMITE_GERAL_DIA = Number(process.env.LIMITE_GERAL_DIA) || 300;
const hojeBR = () => new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);

// Conta uma chamada de "quem". Devolve false se a pessoa ou o app já passaram do limite de hoje.
export async function cabeNoLimite(quem, limite = LIMITE_VISITANTE_DIA, peso = 1) {
  const loja = getStore({ name: "coach-limites", consistency: "strong" });
  const dia = hojeBR();
  const id = createHash("sha256").update(`${dia}|${quem}|fitai`).digest("hex").slice(0, 24); // IP/e-mail não são guardados
  const [geral, dele] = await Promise.all([loja.get(`geral/${dia}`, { type: "json" }), loja.get(`v/${dia}/${id}`, { type: "json" })]);
  if ((geral?.n || 0) >= LIMITE_GERAL_DIA || (dele?.n || 0) + peso > limite) return false;
  await Promise.all([loja.setJSON(`geral/${dia}`, { n: (geral?.n || 0) + peso }), loja.setJSON(`v/${dia}/${id}`, { n: (dele?.n || 0) + peso })]);
  return true;
}

// Teto global de IA vale para todos, inclusive o dono (sem limite pessoal, mas contando
// no total do app): fecha o custo ilimitado sem mudar a experiência do dono no uso normal.
export const cabeNoLimiteGeral = (peso = 1) => cabeNoLimite("dono", Infinity, peso);

// Plano da conta: com o token da pessoa (app) ou pelo e-mail (bot do Telegram). Guarda 5 minutos.
// Fail-closed: erro, token inválido ou banco fora ⇒ "gratis" (Pro só com confirmação do banco).
const SB_URL = process.env.SUPABASE_URL || "https://thckpqzvvjujuseqeusz.supabase.co";
const SB_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_t8SLyWZNLgSHj_4B158EyA_tpHm_DmV";
const cachePlano = new Map();
export async function planoDaConta({ token, email } = {}) {
  const chave = String(email || token || "").toLowerCase();
  const c = cachePlano.get(chave);
  if (c && c.ate > Date.now()) return c.plano;
  let plano = "gratis";
  let confirmado = false;
  try {
    if (token && token.split(".").length === 3) {
      const r = await fetch(`${SB_URL}/rest/v1/rpc/meu_plano`, { method: "POST", headers: { apikey: SB_KEY, authorization: `Bearer ${token}`, "content-type": "application/json" }, body: "{}" });
      if (r.ok) { plano = (await r.json())?.plano === "pro" ? "pro" : "gratis"; confirmado = true; }
    } else if (email) {
      plano = (await adminRpc("admin_plano_email", { p_email: email })) === "pro" ? "pro" : "gratis";
      confirmado = true;
    }
  } catch (e) { console.error("plano indisponível", e?.message); }
  // Só guarda em cache o que o banco confirmou; falha transitória não vira plano por 5 min.
  if (confirmado) cachePlano.set(chave, { plano, ate: Date.now() + 5 * 60 * 1000 });
  return plano;
}
export const limiteMembro = async (opts) => ((await planoDaConta(opts)) === "pro" ? LIMITE_PRO_DIA : LIMITE_GRATIS_DIA);

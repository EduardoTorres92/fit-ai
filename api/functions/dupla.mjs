// /api/dupla — avisos do desafio de 7 dias: dupla (convite, aceite, dia fechado, reta final, vitória)
// e desafiar a guilda (desafio, desafio_aceitou, desafio_recusou — convidar uma ou mais pessoas para o
// desafio que está disponível para cada uma).
// POST { para, tipo, n?, desafio?, k? } com o token de login. Só avisa quem divide grupo com quem manda (o próprio Supabase
// confere: o perfil da outra pessoa só aparece para quem está no mesmo grupo). Os textos são fixos, montados aqui.
// No tipo "desafio" o servidor confere, pelo config sincronizado de quem recebe, se o desafio k é mesmo
// o disponível para ela (pré-requisito, nível, não estar em outro) e se já não há convite ativo meu para
// ela — cliente adulterado não desafia quem não pode nem repete spam.
// Vai pelo Telegram (se a pessoa conectou) e por notificação push (aparelhos com avisos ligados).
// Sem push/Telegram, o convite continua visível no app (card na home, badge na Guilda e pop-up ao abrir).
import { usuarioDoToken } from "../lib/dono.mjs";
import { cabeNoLimite } from "../lib/limite.mjs";
import * as tg from "../lib/telegram.mjs";
import { avisarUid } from "../lib/agua.mjs";
import { desafioD7, desafioDisponivel, conviteAtivo } from "../lib/desafio-guilda.mjs";

const SB_URL = process.env.SUPABASE_URL || "https://thckpqzvvjujuseqeusz.supabase.co";
const SB_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_t8SLyWZNLgSHj_4B158EyA_tpHm_DmV";
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Só nomes conhecidos entram no texto (o resto cai no primeiro desafio)
const DESAFIOS = ["Desafio do Goblin", "Desafio do Kobold", "Desafio do Troll da Ponte"];
const TEXTOS = {
  convite: (q, n, d) => ["⚔️ Desafio em dupla", `${q} te chamou para o ${d}: 7 dias sem academia. Quem completar primeiro vence!`],
  aceitou: (q, n, d) => ["🤝 Dupla formada", `${q} aceitou! O ${d} de vocês começa hoje.`],
  recusou: (q, n, d) => ["Convite recusado", `${q} não vai fazer o ${d} agora. Dá para chamar outra pessoa.`],
  dia: (q, n, d) => ["🎯 Sua dupla avançou", `${q} fechou o dia ${n} de 7 do ${d}. Bora fechar o seu?`],
  reta: (q, n, d) => ["🔥 Reta final", `${q} está a um dia de completar o ${d}!`],
  venceu: (q, n, d) => ["🏆 Desafio concluído", `${q} completou os 7 dias do ${d} primeiro!`],
  desafio: (q, n, d) => ["⚔️ Você foi desafiado", `${q} te desafiou para o ${d}: 7 dias sem academia. Aceita? Toque para responder.`],
  desafio_aceitou: (q, n, d) => ["⚔️ Desafio aceito", `${q} aceitou o ${d} e começa hoje!`],
  desafio_recusou: (q, n, d) => ["Desafio recusado", `${q} não vai fazer o ${d} agora.`],
};

async function rest(caminho, token) {
  const r = await fetch(`${SB_URL}/rest/v1/${caminho}`, { headers: { apikey: SB_KEY, authorization: `Bearer ${token}` } });
  return r.ok ? r.json() : [];
}

export default async (req) => {
  if (req.method !== "POST") return json(405, { erro: "metodo" });
  try {
    const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const eu = await usuarioDoToken(token).catch(() => null);
    if (!eu?.id) return json(401, { erro: "login" });
    const c = await req.json().catch(() => ({}));
    const para = String(c.para || ""), tipo = String(c.tipo || ""), n = Math.min(7, Math.max(1, Math.round(Number(c.n) || 1)));
    if (!UUID.test(para) || para === eu.id || !TEXTOS[tipo]) return json(400, { erro: "pedido" });
    const [outro] = await rest(`perfis?select=id,config&id=eq.${para}`, token); // RLS: só aparece se dividimos grupo
    if (!outro) return json(403, { erro: "grupo" });
    const [meu] = await rest(`perfis?select=nome,config&id=eq.${eu.id}`, token);
    let desafio = DESAFIOS.includes(c.desafio) ? c.desafio : DESAFIOS[0];
    if (tipo === "desafio") {
      // Desafiar a guilda: o desafio tem que ser o disponível para quem recebe,
      // conferido aqui pelo config dela — não pelo que o cliente afirmou.
      const pedido = desafioD7(String(c.k || ""));
      if (!pedido) return json(400, { erro: "desafio" });
      const disp = desafioDisponivel(outro.config || {});
      if (disp.k !== pedido.k) return json(409, { erro: "indisponivel", disponivel: disp.k, motivo: disp.motivo || null });
      const hoje = new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10);
      if (conviteAtivo(meu?.config?.cgEnviados, outro.config?.cgResp, eu.id, para, hoje))
        return json(409, { erro: "duplicado" }); // já tem convite meu aguardando resposta dela
      desafio = pedido.nome;
    }
    if (!(await cabeNoLimite(`dupla:${eu.id}`, 20).catch(() => false))) return json(429, { erro: "limite" });
    const nome = String(meu?.nome || "Seu amigo").split(" ")[0].slice(0, 40);
    const [titulo, corpo] = TEXTOS[tipo](nome, n, desafio);
    const [porTg, porPush] = await Promise.all([tg.avisarUid(para, `${titulo}\n${corpo}`, "#/recruta").catch(() => false), avisarUid(para, titulo, corpo, "#/recruta").catch(() => 0)]);
    return json(200, { ok: true, telegram: !!porTg, push: porPush });
  } catch (e) {
    console.error("dupla erro", e?.message);
    return json(500, { erro: "interno" });
  }
};

export const config = { path: "/api/dupla" };

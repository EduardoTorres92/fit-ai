// GET /api/v1/me/workouts?de=AAAA-MM-DD&ate=AAAA-MM-DD&limite=20 — histórico do dono do token.
// Sem de/ate: últimos 7 dias. limite padrão 20, máximo 50. Mais recente primeiro.
// Auth: token Supabase verificado OU chave de serviço só-leitura (Bearer/X-Api-Key), fail-closed.
import { json, autenticarProgresso, dentroDoLimite, lerTabela, hojeSP, somaDias, dataValida } from "../lib/progresso-dados.mjs";

export default async (req) => {
  if (req.method !== "GET") return json(405, { erro: "metodo" });
  const usuario = await autenticarProgresso(req);
  if (!usuario) return json(401, { erro: "login" });
  if (!dentroDoLimite(usuario.id)) return json(429, { erro: "limite" });

  const q = new URL(req.url).searchParams;
  const hoje = hojeSP();
  const de = q.get("de") || somaDias(hoje, -6);
  const ate = q.get("ate") || hoje;
  const limiteBruto = q.get("limite");
  const limite = limiteBruto == null ? 20 : Number(limiteBruto);
  if (!dataValida(de) || !dataValida(ate) || de > ate || !Number.isInteger(limite) || limite < 1 || limite > 50) {
    return json(400, { erro: "parametros" });
  }

  try {
    const uid = encodeURIComponent(usuario.id);
    const linhas = await lerTabela(usuario.token,
      `treinos?select=data,programa,titulo,concluido,minutos&usuario_id=eq.${uid}` +
      `&data=gte.${de}&data=lte.${ate}&order=data.desc,programa.asc&limit=${limite}`, usuario.apikey);
    return json(200, {
      treinos: linhas.map((r) => ({
        id: `${r.data}:${r.programa}`,
        data: r.data,
        tipo: r.programa || null,
        titulo: typeof r.titulo === "string" ? r.titulo.slice(0, 120) : null,
        concluido: !!r.concluido,
        duracao_min: Number.isFinite(Number(r.minutos)) && r.minutos != null ? Number(r.minutos) : null,
        // XP por treino não é gravado (é derivado do histórico no app): null em vez de conta parcial.
        xp_ganho: null,
      })),
    });
  } catch (e) {
    console.error("treinos", e?.message);
    return json(500, { erro: "interno" });
  }
};

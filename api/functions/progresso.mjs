// GET /api/v1/me/progress — progresso do dono do token/chave (somente leitura).
// Auth: token Supabase verificado OU chave de serviço só-leitura (Bearer/X-Api-Key), fail-closed.
// Fonte: perfis.config + treinos + hiper (RLS com token; chave de serviço filtra pelo user id configurado).
import { json, autenticarProgresso, dentroDoLimite, lerTabela, hojeSP, montarProgresso } from "../lib/progresso-dados.mjs";

export default async (req) => {
  if (req.method !== "GET") return json(405, { erro: "metodo" });
  const usuario = await autenticarProgresso(req);
  if (!usuario) return json(401, { erro: "login" });
  if (!dentroDoLimite(usuario.id)) return json(429, { erro: "limite" });
  try {
    const uid = encodeURIComponent(usuario.id);
    const [perfis, treinos, planos] = await Promise.all([
      lerTabela(usuario.token, `perfis?select=config&id=eq.${uid}`, usuario.apikey),
      lerTabela(usuario.token, `treinos?select=data,programa,titulo,concluido,minutos&usuario_id=eq.${uid}&order=data.desc&limit=2000`, usuario.apikey),
      lerTabela(usuario.token, `hiper?select=programa,dados&usuario_id=eq.${uid}`, usuario.apikey),
    ]);
    return json(200, montarProgresso({
      uid: usuario.id,
      config: perfis[0]?.config || null,
      treinos,
      planos,
      hoje: hojeSP(),
    }));
  } catch (e) {
    console.error("progresso", e?.message);
    return json(500, { erro: "interno" });
  }
};

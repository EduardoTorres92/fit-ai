// GET /api/v1/me/progress — funcao serverless Vercel, somente leitura.
// Auth: chave de servico (X-Api-Key ou Bearer, variaveis na Vercel) ou token Supabase verificado.
// Handler no formato da Vercel para api/ sem framework: default export com fetch.
import { json, autenticar, dentroDoLimite, lerTabela, hojeSP, montarProgresso } from "../../_lib/progresso.mjs";
export default {
  async fetch(req) {
    if (req.method !== "GET") return json(405, { erro: "metodo" });
    const usuario = await autenticar(req);
    if (!usuario) return json(401, { erro: "login" });
    if (!dentroDoLimite(usuario.id)) return json(429, { erro: "limite" });
    try {
      const uid = encodeURIComponent(usuario.id);
      const hoje = hojeSP();
      const [perfis, treinos, planos, treinosHoje] = await Promise.all([
        lerTabela(usuario.token, `perfis?select=config&id=eq.${uid}`, usuario.apikey),
        lerTabela(usuario.token, `treinos?select=data,programa,titulo,concluido,minutos&usuario_id=eq.${uid}&order=data.desc&limit=2000`, usuario.apikey),
        lerTabela(usuario.token, `hiper?select=programa,dados&usuario_id=eq.${uid}`, usuario.apikey),
        // Só as linhas de hoje com detalhes, para contar as séries (series_hoje) sem baixar o histórico inteiro.
        lerTabela(usuario.token, `treinos?select=programa,detalhes&usuario_id=eq.${uid}&data=eq.${hoje}`, usuario.apikey),
      ]);
      return json(200, montarProgresso({ uid: usuario.id, config: perfis[0]?.config || null, treinos, planos, hoje, treinosHoje }));
    } catch (e) {
      console.error("progresso", e?.message);
      return json(500, { erro: "interno" });
    }
  },
};

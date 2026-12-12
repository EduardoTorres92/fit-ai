// GET/POST /api/v1/mestre-arte — artes do Treino do Mestre Ronin (função Vercel).
// GET público: manifest do bucket Supabase Storage `mestre-artes` (app/console mesclam com o
// manifest estático do repo). POST: chave de serviço (agente) ou admin do console; ver
// api/_lib/mestre-arte.mjs. Substitui o salvamento antigo na Hostinger, que a Vercel não lia.
import { json, autenticarEscrita, lerManifestStorage, gravarArte, URL_PUBLICA } from "../_lib/mestre-arte.mjs";

export default {
  async fetch(req) {
    if (req.method === "GET") {
      const m = await lerManifestStorage();
      return json(200, { ids: m.ids, atualizado: m.atualizado, base: URL_PUBLICA });
    }
    if (req.method !== "POST") return json(405, { erro: "metodo" });
    const auth = await autenticarEscrita(req);
    if (auth.erro) return json(auth.status, { erro: auth.erro });
    let corpo;
    try {
      corpo = await req.json();
    } catch {
      return json(400, { erro: "json" });
    }
    try {
      const r = await gravarArte(corpo);
      return json(r.status, r.body);
    } catch (e) {
      console.error("mestre-arte v1:", e?.message || e);
      return json(502, { erro: "storage" });
    }
  },
};

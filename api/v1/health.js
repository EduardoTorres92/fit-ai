// GET /api/v1/health — funcao serverless Vercel (independente da Hostinger). Sem autenticacao.
// Formato de handler da Vercel para arquivos em api/ sem framework: default export com fetch
// (https://vercel.com/docs/functions/runtimes/node-js). Export nomeado GET e do Next App Router
// e nao cria funcao aqui — era a causa do 404 em producao.
import { json } from "../_lib/progresso.mjs";
export default {
  async fetch(req) {
    if (req.method !== "GET") return json(405, { erro: "metodo" });
    return json(200, { ok: true, versao: "v1", servico: "fit-ai-progress", onde: "vercel" });
  },
};

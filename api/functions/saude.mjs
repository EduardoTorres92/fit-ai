// GET /api/v1/health — saúde da API de progresso. Sem autenticação, sem dado de ninguém.
import { json } from "../lib/progresso-dados.mjs";

export default async (req) => {
  if (req.method !== "GET") return json(405, { erro: "metodo" });
  return json(200, { ok: true, versao: "v1", servico: "fit-ai-progress" });
};

// GET /api/v1/health — funcao serverless Vercel (independente da Hostinger). Sem autenticacao.
import { json } from "../_lib/progresso.mjs";
export async function GET() {
  return json(200, { ok: true, versao: "v1", servico: "fit-ai-progress", onde: "vercel" });
}

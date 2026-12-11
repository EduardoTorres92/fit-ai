// Monta a pasta que a Vercel publica: o app (public/) na raiz e console/coach nas suas rotas.
// A API continua no servidor atual (ver rewrites no vercel.json): contas, limites do Coach,
// push e Telegram guardam dados em arquivo e têm agendador, que não rodam em serverless.
import { cp, rm } from "node:fs/promises";

await rm("dist-vercel", { recursive: true, force: true });
await cp("public", "dist-vercel", { recursive: true });
await cp("console/dist", "dist-vercel/console", { recursive: true });
await cp("coach/dist", "dist-vercel/coach", { recursive: true });
console.log("dist-vercel pronto");

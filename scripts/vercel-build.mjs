// Monta a pasta que a Vercel publica: o app (public/) na raiz e console/coach nas suas rotas.
// A API continua no servidor atual (ver rewrites no vercel.json): contas, limites do Coach,
// push e Telegram guardam dados em arquivo e têm agendador, que não rodam em serverless.
import { cp, readFile, rm, writeFile } from "node:fs/promises";

await rm("dist-vercel", { recursive: true, force: true });
await cp("public", "dist-vercel", { recursive: true });
await cp("console/dist", "dist-vercel/console", { recursive: true });
await cp("coach/dist", "dist-vercel/coach", { recursive: true });
// OG de compartilhamento: o conector do GitHub só sobe UTF-8, então a imagem
// exata fica em base64 no repo e o build gera o JPG servido em /assets.
const ogB64 = await readFile("public/assets/og-mestres-v2.jpg.b64", "utf8");
await writeFile("dist-vercel/assets/og-mestres-v2.jpg", Buffer.from(ogB64.replace(/\s/g, ""), "base64"));
console.log("dist-vercel pronto");

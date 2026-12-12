// Servidor Node.js do FIT.AI (ex.: Hostinger).
// - Entrega os arquivos da pasta public/.
// - /api/auth, /api/coach, /api/videos, /api/hiper, /api/agua (lembrete de água por push) e /api/wod (CrossFit: foto do quadro), /api/evolucao (evolução por foto), /api/telegram (bot do Telegram), /api/conta (excluir conta), /api/desafio (desafio do grupo a partir de um reel), /api/corrida (corrida pelo print): handlers em api/functions, montados aqui.
// - Contas, segredo de sessão e limites do Coach ficam em arquivos (ver api/lib/blobs.mjs).
// Variáveis: ANTHROPIC_API_KEY (obrigatória para o Coach), ALLOWED_EMAIL, FITAI_INSANITY_VIDEOS, FITAI_VIDEOS_INSANITY, LIMITE_VISITANTE_DIA,
// LIMITE_GERAL_DIA, DADOS_DIR, PORT, TELEGRAM_TOKEN (opcional: o dono também pode colar no app), FITAI_URL. Iniciar: npm start.
import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

process.env.FITAI_ARMAZENAMENTO = "arquivo";
const { default: auth } = await import("./api/functions/auth.mjs");
const { default: coach } = await import("./api/functions/coach.mjs");
const { default: videos } = await import("./api/functions/videos.mjs");
const { default: hiper } = await import("./api/functions/hiper.mjs");
const { default: agua } = await import("./api/functions/agua.mjs");
const { default: wod } = await import("./api/functions/wod.mjs");
const { default: evolucao } = await import("./api/functions/evolucao.mjs");
const { default: telegram } = await import("./api/functions/telegram.mjs");
const { default: desafio } = await import("./api/functions/desafio.mjs");
const { default: corrida } = await import("./api/functions/corrida.mjs");
const { default: dupla } = await import("./api/functions/dupla.mjs");
const { default: conta } = await import("./api/functions/conta.mjs");
const { default: mestreArte } = await import("./api/functions/mestre-arte.mjs");
const { default: progresso } = await import("./api/functions/progresso.mjs");
const { default: treinos } = await import("./api/functions/treinos.mjs");
const { default: saude } = await import("./api/functions/saude.mjs");
const { iniciarTelegram } = await import("./api/lib/telegram.mjs");
const { iniciarAgendador } = await import("./api/lib/agua.mjs");

const RAIZ = fileURLToPath(new URL("./public/", import.meta.url));
const CONSOLE_RAIZ = fileURLToPath(new URL("./console/dist/", import.meta.url));
const COACH_RAIZ = fileURLToPath(new URL("./coach/dist/", import.meta.url));
const CONSOLE_PREFIX = "/console";
const COACH_PREFIX = "/coach";
const PORTA = Number(process.env.PORT) || 3000;
const ROTAS = { "/api/auth": auth, "/api/coach": coach, "/api/videos": videos, "/api/hiper": hiper, "/api/agua": agua, "/api/wod": wod, "/api/evolucao": evolucao, "/api/telegram": telegram, "/api/desafio": desafio, "/api/corrida": corrida, "/api/dupla": dupla, "/api/conta": conta, "/api/mestre-arte": mestreArte, "/api/v1/me/progress": progresso, "/api/v1/me/workouts": treinos, "/api/v1/health": saude };
const MAX_CORPO = 1600 * 1024; // o Coach manda programa + contexto; a foto do WOD vai em base64 (até ~1,4 MB)

const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".webmanifest": "application/manifest+json", ".woff": "font/woff", ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8", ".mp4": "video/mp4",
};
const SEGURANCA = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" };

// IP do visitante (atrás do proxy da hospedagem vem no X-Forwarded-For)
const ipDe = (req) => String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "sem-ip";

async function lerCorpo(req) {
  const partes = [];
  let total = 0;
  for await (const p of req) {
    total += p.length;
    if (total > MAX_CORPO) throw Object.assign(new Error("grande"), { status: 413 });
    partes.push(p);
  }
  return Buffer.concat(partes);
}

// Chama um handler de API (Request -> Response) e devolve a resposta pelo Node.
async function chamaFuncao(funcao, req, res) {
  const corpo = req.method === "GET" || req.method === "HEAD" ? undefined : await lerCorpo(req);
  const pedido = new Request(new URL(req.url, `http://${req.headers.host || "localhost"}`), {
    method: req.method,
    headers: Object.entries(req.headers).flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : [[k, v]])),
    body: corpo,
  });
  const resposta = await funcao(pedido, { ip: ipDe(req) });
  res.writeHead(resposta.status, { ...SEGURANCA, ...Object.fromEntries(resposta.headers) });
  if (resposta.body) Readable.fromWeb(resposta.body).pipe(res);
  else res.end();
}

function raizSegura(raiz, rel) {
  const alvo = normalize(join(raiz, rel));
  if (!alvo.startsWith(raiz.endsWith(sep) ? raiz : raiz + sep)) return null;
  return alvo;
}

async function arquivoEm(raiz, caminho, spa = false) {
  let rel = decodeURIComponent(caminho);
  if (rel.endsWith("/")) rel += "index.html";
  const alvo = raizSegura(raiz, rel);
  if (!alvo) return null;
  for (const tentativa of [alvo, `${alvo}.html`, join(alvo, "index.html")]) {
    const info = await stat(tentativa).catch(() => null);
    if (info?.isFile()) return { caminho: tentativa, info };
  }
  if (spa) {
    const idx = raizSegura(raiz, "index.html");
    if (idx) {
      const info = await stat(idx).catch(() => null);
      if (info?.isFile()) return { caminho: idx, info, spaFallback: true };
    }
  }
  return null;
}

async function arquivo(caminho) {
  return arquivoEm(RAIZ, caminho, false);
}

// A CDN da Hostinger guarda .js e .css mesmo com no-cache e ignora "?v=". Por isso cada deploy ganha um caminho
// novo: o HTML aponta para /v-<versão>/app.js e o servidor tira o prefixo. HTML nunca fica guardado.
const VERSAO = Date.now().toString(36);
const VERSIONADO = /^(.*?)\/v-[a-z0-9]+(\/.*)$/;
const versionar = (html) => html.replace(/(<(?:script|link)\b[^>]*?\s(?:src|href)=")(?!https?:|\/\/|data:|#)([^"]+\.(?:js|css))"/g, `$1v-${VERSAO}/$2"`);

// Domínio antigo -> novo: quem tem o link antigo cai no site novo (Vercel), mantendo caminho e query.
// 302 (temporário) enquanto a migração é validada: 301 fica guardado no navegador e é difícil de reverter.
// Não redireciona: /api/* (backend continua aqui; a Vercel reescreve /api para cá), /.well-known/*
// (verificações futuras), /sw.js (service worker do PWA antigo precisa atualizar nesta origem),
// métodos que não são GET/HEAD e qualquer Host diferente do domínio antigo (localhost/dev, sem loop).
const DOMINIO_ANTIGO = "fitai.eduardotorres-dev.com.br";
const DOMINIO_NOVO = "https://nexus-quest-omega.vercel.app";
const SEM_REDIRECT = [/^\/api(\/|$)/, /^\/.well-known(\/|$)/, /^\/sw\.js$/];
function redirecionarDominioAntigo(req, res, url) {
  if (req.method !== "GET" && req.method !== "HEAD") return false;
  const host = String(req.headers.host || "").split(":")[0].toLowerCase();
  if (host !== DOMINIO_ANTIGO) return false;
  if (SEM_REDIRECT.some((r) => r.test(url.pathname))) return false;
  res.writeHead(302, { ...SEGURANCA, location: DOMINIO_NOVO + url.pathname + url.search, "cache-control": "no-store" });
  res.end();
  return true;
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (redirecionarDominioAntigo(req, res, url)) return;
    const funcao = ROTAS[url.pathname];
    if (funcao) { await chamaFuncao(funcao, req, res); return; }
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, SEGURANCA).end(); return; }
    const servirSpa = async (raiz, prefix) => {
      if (url.pathname !== prefix && !url.pathname.startsWith(`${prefix}/`)) return false;
      const sub = url.pathname.slice(prefix.length) || "/";
      const achadoSpa = await arquivoEm(raiz, sub, true);
      if (!achadoSpa) return false;
      const tam = achadoSpa.info.size;
      const cab = {
        ...SEGURANCA,
        "content-type": TIPOS[extname(achadoSpa.caminho).toLowerCase()] || "application/octet-stream",
        "content-length": tam,
        "cache-control": achadoSpa.spaFallback || extname(achadoSpa.caminho).toLowerCase() === ".html"
          ? "no-store"
          : "public, max-age=31536000, immutable",
      };
      if (extname(achadoSpa.caminho).toLowerCase() === ".html") {
        const corpo = await readFile(achadoSpa.caminho, "utf8");
        res.writeHead(200, { ...cab, "content-length": Buffer.byteLength(corpo) });
        res.end(req.method === "HEAD" ? undefined : corpo);
        return true;
      }
      res.writeHead(200, cab);
      if (req.method === "HEAD") { res.end(); return true; }
      createReadStream(achadoSpa.caminho).pipe(res);
      return true;
    };
    if (await servirSpa(CONSOLE_RAIZ, CONSOLE_PREFIX)) return;
    if (await servirSpa(COACH_RAIZ, COACH_PREFIX)) return;
    const vers = VERSIONADO.exec(url.pathname);
    const achado = await arquivo(vers ? vers[1] + vers[2] : url.pathname);
    if (!achado) { res.writeHead(404, { ...SEGURANCA, "content-type": "text/plain; charset=utf-8" }).end("Página não encontrada."); return; }
    const tam = achado.info.size, cab = {
      ...SEGURANCA,
      "content-type": TIPOS[extname(achado.caminho).toLowerCase()] || "application/octet-stream",
      "accept-ranges": "bytes",
      "cache-control": vers ? "public, max-age=31536000, immutable" : url.pathname.startsWith("/assets/") ? "public, max-age=604800" : "no-store",
    };
    if (extname(achado.caminho).toLowerCase() === ".html") { // HTML com os .js e .css desta versão
      const corpo = Buffer.from(versionar(await readFile(achado.caminho, "utf8")));
      res.writeHead(200, { ...cab, "content-length": corpo.length });
      res.end(req.method === "HEAD" ? undefined : corpo);
      return;
    }
    // Pedaços do arquivo (Range): o Safari do iPhone só toca vídeo se o servidor responder 206
    const faixa = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (faixa && (faixa[1] || faixa[2])) {
      let ini = faixa[1] ? Number(faixa[1]) : tam - Number(faixa[2]), fim = faixa[1] && faixa[2] ? Number(faixa[2]) : tam - 1;
      ini = Math.max(0, ini); fim = Math.min(fim, tam - 1);
      if (ini > fim || ini >= tam) { res.writeHead(416, { ...SEGURANCA, "content-range": `bytes */${tam}` }).end(); return; }
      res.writeHead(206, { ...cab, "content-range": `bytes ${ini}-${fim}/${tam}`, "content-length": fim - ini + 1 });
      if (req.method === "HEAD") { res.end(); return; }
      createReadStream(achado.caminho, { start: ini, end: fim }).pipe(res);
      return;
    }
    res.writeHead(200, { ...cab, "content-length": tam });
    if (req.method === "HEAD") { res.end(); return; }
    createReadStream(achado.caminho).pipe(res);
  } catch (e) {
    if (e.status !== 413) console.error(e);
    if (!res.headersSent) res.writeHead(e.status || 500, SEGURANCA);
    res.end();
  }
}).listen(PORTA, () => console.log(`FIT.AI no ar na porta ${PORTA}`));
iniciarTelegram(); // bot do Telegram: webhook + treino do dia e lembrete da noite
iniciarAgendador(); // lembrete de água: confere a cada minuto quem precisa receber a notificação

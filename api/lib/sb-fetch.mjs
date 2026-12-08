// Fetch ao Supabase; com FITAI_INSECURE_TLS=1 ignora cadeia inválida (antivírus no Windows).
let sbFetchImpl = fetch;

async function init() {
  if (process.env.FITAI_INSECURE_TLS !== "1") return;
  try {
    const { fetch: undiciFetch, Agent } = await import("node:undici");
    const agent = new Agent({ connect: { rejectUnauthorized: false } });
    sbFetchImpl = (url, opts = {}) => undiciFetch(url, { ...opts, dispatcher: agent });
  } catch {
    // Sem node:undici — continua com fetch normal (use FITAI_CONSOLE_ADMINS ou header local).
  }
}

const pronto = init();

export async function sbFetch(url, opts = {}) {
  await pronto;
  return sbFetchImpl(url, opts);
}
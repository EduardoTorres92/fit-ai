// Lê e-mail e id do JWT do Supabase (sem validar assinatura). Usado só como fallback se auth/v1/user falhar (ex.: TLS no Node).
export function claimsDoJwt(token) {
  const raw = String(token || "").trim();
  const p = raw.split(".")[1];
  if (!p) return null;
  try {
    const pad = p.length % 4 ? "=".repeat(4 - (p.length % 4)) : "";
    const json = JSON.parse(Buffer.from(p.replace(/-/g, "+").replace(/_/g, "/") + pad, "base64").toString("utf8"));
    if (json.exp && Number(json.exp) * 1000 < Date.now() - 30_000) return null;
    const email = String(json.email || "").trim().toLowerCase();
    const id = json.sub || null;
    if (!email && !id) return null;
    return { email: email || null, id };
  } catch {
    return null;
  }
}
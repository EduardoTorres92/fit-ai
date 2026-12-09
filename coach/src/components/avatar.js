import { esc } from "../lib/esc.js";

export function nomeDaConta(user) {
  const m = user?.user_metadata || {};
  return m.nome || m.full_name || m.name || user?.email?.split("@")[0] || "Coach";
}

function fotoDaConta(user) {
  const m = user?.user_metadata || {};
  const id = (user?.identities || []).find((i) => i.identity_data?.avatar_url || i.identity_data?.picture)?.identity_data;
  return m.avatar_url || m.picture || id?.avatar_url || id?.picture || "";
}

function iniciais(nome) {
  const p = String(nome).trim().split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] || "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase() || "C";
}

/** Foto da conta logada (Google etc.); sem foto, ou se a imagem falhar, mostra as iniciais. */
export function avatarDaConta(user, classe) {
  const nome = nomeDaConta(user);
  const foto = fotoDaConta(user);
  const ini = `<span class="cfx-av-ini">${esc(iniciais(nome))}</span>`;
  const img = foto
    ? `<img src="${esc(foto)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`
    : "";
  return `<span class="cfx-av ${classe}" aria-hidden="true">${ini}${img}</span>`;
}

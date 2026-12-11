const ICON = (d) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const ADMIN_OPS = [
  { hash: "#/admin", label: "Visão geral", icon: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3", match: (r) => r === "#/admin" },
  { hash: "#/admin/usuarios", label: "Usuários", icon: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8" },
  { hash: "#/admin/grupos", label: "Grupos", icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" },
  {
    hash: "#/admin/artes",
    label: "Artes Ronin",
    icon: "M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z",
    match: (r) => r === "#/admin/artes",
  },
];

function linkAtivo(it, rota) {
  if (it.match) return it.match(rota);
  return rota === it.hash;
}

function navHtml(itens, rota) {
  return itens
    .map(
      (it) =>
        `<a class="csb-link${linkAtivo(it, rota) ? " on" : ""}" href="${it.hash}">${ICON(it.icon)}<span>${it.label}</span></a>`,
    )
    .join("");
}

export function renderSidebar({ user, rota }) {
  const nome = user?.user_metadata?.nome || user?.email?.split("@")[0] || "Admin";
  return `<aside class="csb" aria-label="Menu do console">
    <div class="csb-brand">
      <img src="/assets/logo-nexus-quest.svg" width="36" height="36" alt="">
      <div><strong>Nexus Quest</strong><small>Console · Admin</small></div>
    </div>
    <nav class="csb-nav">${navHtml(ADMIN_OPS, rota)}</nav>
    <div class="csb-foot">
      <p class="csb-user">${nome}</p>
      <a class="csb-link" href="/app" style="margin-bottom:8px">App Nexus Quest</a>
      <button type="button" class="csb-sair" id="btn-sair">Sair</button>
    </div>
  </aside>`;
}
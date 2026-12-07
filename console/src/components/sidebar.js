const ICON = (d) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const ITEMS = {
  admin: [
    { hash: "#/admin", label: "Visão geral", icon: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3" },
    { hash: "#/admin/coaches", label: "Coaches", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M9 7a4 4 0 1 0 0 8" },
    { hash: "#/admin/usuarios", label: "Usuários", icon: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8" },
    { hash: "#/admin/grupos", label: "Grupos", icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" },
  ],
  coach: [
    { hash: "#/coach", label: "Workspace", icon: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
    { hash: "#/coach/alunos", label: "Alunos", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8" },
  ],
};

export function renderSidebar({ modo, user, rota }) {
  const nav = (modo === "admin" ? ITEMS.admin : ITEMS.coach)
    .map(
      (it) => `<a class="csb-link${rota === it.hash ? " on" : ""}" href="${it.hash}">${ICON(it.icon)}<span>${it.label}</span></a>`,
    )
    .join("");
  const nome = user?.user_metadata?.nome || user?.email?.split("@")[0] || "Conta";
  return `<aside class="csb" aria-label="Menu do console">
    <div class="csb-brand">
      <img src="/assets/icone-64.png" width="36" height="36" alt="">
      <div><strong>FIT.AI</strong><small>Console · ${modo === "admin" ? "Admin" : "Coach"}</small></div>
    </div>
    <nav class="csb-nav">${nav}</nav>
    <div class="csb-foot">
      <p class="csb-user">${nome}</p>
      <button type="button" class="csb-sair" id="btn-sair">Sair</button>
    </div>
  </aside>`;
}


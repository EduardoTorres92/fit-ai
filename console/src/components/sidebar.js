const ICON = (d) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const ADMIN_OPS = [
  { hash: "#/admin", label: "Visão geral", icon: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3" },
  { hash: "#/admin/usuarios", label: "Usuários", icon: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8" },
  { hash: "#/admin/grupos", label: "Grupos", icon: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M9 11h.01M15 11h.01" },
  {
    hash: "#/admin/artes",
    label: "Artes Ronin",
    icon: "M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z",
    match: (r) => r === "#/admin/artes",
  },
];

const COACH = [
  { hash: "#/coach", label: "Dashboard", icon: "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3", match: (r) => r === "#/coach" },
  {
    hash: "#/coach/alunos",
    label: "Alunos",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8",
    match: (r) => r === "#/coach/alunos" || r.startsWith("#/coach/aluno/"),
  },
  { hash: "#/coach/alertas", label: "Alertas", icon: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01", match: (r) => r.startsWith("#/coach/alertas") },
  { hash: "#/coach/desafios", label: "Desafios", icon: "M8 21h8M12 17v4M7 4h10l1 7H6zM12 7V4", match: (r) => r.startsWith("#/coach/desafios") },
  { hash: "#/coach/videos", label: "Vídeos", icon: "M15 10l4.553-2.276A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.894L15 14M5 18h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z", match: (r) => r.startsWith("#/coach/videos") },
  { hash: "#/coach/cla", label: "Clã", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", match: (r) => r === "#/coach/cla" },
];

function linkAtivo(it, rota) {
  if (it.match) return it.match(rota);
  return rota === it.hash;
}

function navHtml(itens, rota) {
  return itens
    .map((it) => {
      if (it.sep) return `<p class="csb-sep">${it.sep}</p>`;
      return `<a class="csb-link${linkAtivo(it, rota) ? " on" : ""}" href="${it.hash}">${ICON(it.icon)}<span>${it.label}</span></a>`;
    })
    .join("");
}

export function renderSidebar({ modo, user, rota }) {
  const nav =
    modo === "admin"
      ? navHtml([...ADMIN_OPS, { sep: "Área coach (demo)" }, ...COACH], rota)
      : navHtml(COACH, rota);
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

export function isCoachRota(r) {
  return r === "#/coach" || r.startsWith("#/coach/");
}
import { esc } from "../lib/esc.js";
import { avatarDaConta, nomeDaConta } from "./avatar.js";

const F = "/assets/coach/";

const NAV = [
  { hash: "#/coach", label: "Coach Dashboard", icon: "home", match: (r) => r === "#/coach" },
  { hash: "#/coach/alunos", label: "Meus Alunos", icon: "users", match: (r) => r === "#/coach/alunos" || r.startsWith("#/coach/aluno/") },
  { hash: "#/coach/planos", label: "Planos de Treino", icon: "cal", match: (r) => r.startsWith("#/coach/planos") },
  { hash: "#/coach/desafios", label: "Desafios da Equipe", icon: "shield", match: (r) => r.startsWith("#/coach/desafios") },
  { hash: "#/coach/ranking", label: "Ranking", icon: "trophy", match: (r) => r === "#/coach/ranking" },
  { hash: "#/coach/analytics", label: "Analytics", icon: "bars", match: (r) => r === "#/coach/analytics" },
  { hash: "#/coach/videos", label: "Conteúdo", icon: "video", match: (r) => r.startsWith("#/coach/videos") || r === "#/coach/conteudo" },
  { hash: "#/coach/config", label: "Configurações", icon: "settings", match: (r) => r === "#/coach/config" },
];

export function renderSidebar({ user, rota, equipe }) {
  const nav = NAV.map(
    (it) => `<a class="cfx-nav-i${it.match(rota) ? " on" : ""}" href="${it.hash}">
      <img src="${F}${it.icon}.svg" width="28" height="28" alt=""><span>${it.label}</span>
    </a>`,
  ).join("");
  const nome = nomeDaConta(user);
  return `<aside class="cfx-side" aria-label="Menu do coach">
    <a class="cfx-logo" href="#/coach" aria-label="Nexus Quest" style="display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit"><img src="/assets/logo-nexus-quest.svg" width="44" height="44" alt=""><strong>Nexus Quest</strong></a>
    <nav class="cfx-nav">${nav}</nav>
    <a class="cfx-pro" href="#/coach/config"><img src="${F}crown.svg" width="26" height="26" alt=""><span>Modo Pro</span></a>
    <div class="cfx-perfil">
      ${avatarDaConta(user, "cfx-perfil-av")}
      <div class="cfx-perfil-txt">
        <strong>${esc(nome)}</strong>
        <small>${equipe ? `Coach · ${esc(equipe)}` : "Coach"}</small>
        <span class="cfx-online">● Online</span>
      </div>
      <button type="button" class="cfx-sair" id="btn-sair" title="Sair">Sair</button>
    </div>
  </aside>`;
}
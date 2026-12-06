import { sb } from "../auth.js";

/* Usuários: quem treina, quando apareceu por último e o acesso de cada um (Pro e grupo fechado do Insanity).
   Sem cobrança ainda: o Pro é liberado à mão aqui. */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const data = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }) : "—");
let lista = [];
let filtro = "";

export async function renderUsuarios() {
  try {
    const { data: d, error } = await sb.rpc("admin_console_usuarios");
    if (error) throw error;
    lista = d || [];
  } catch (e) {
    return `<div class="page"><header class="page-head"><h1>Usuários</h1></header>
      <div class="placeholder-card"><strong>Não consegui carregar os usuários.</strong><p>Confira se a migration <code>20261206_planos.sql</code> foi aplicada. (${esc(e?.message || e)})</p></div></div>`;
  }
  return `<div class="page">
    <header class="page-head"><h1>Usuários</h1><p>${lista.length} contas · ${lista.filter((u) => u.plano === "pro").length} Pro · ${lista.filter((u) => u.insanity).length} no grupo do Insanity · ${lista.filter((u) => u.quer_pro).length} na lista do Pro</p></header>
    <input class="us-busca" type="search" placeholder="Buscar por nome ou e-mail" value="${esc(filtro)}" data-us-busca>
    <div class="us-lista" id="us-lista">${linhas()}</div>
  </div>`;
}

function linhas() {
  const f = filtro.toLowerCase();
  const vis = lista.filter((u) => !f || `${u.nome || ""} ${u.email || ""}`.toLowerCase().includes(f));
  if (!vis.length) return `<p class="painel-sub">Ninguém encontrado.</p>`;
  return vis.map((u) => `<div class="us-linha" data-us="${esc(u.id)}">
      <div class="us-id"><b>${esc(u.nome || "Sem nome")}</b><small>${esc(u.email || "")}</small>
        <span class="us-meta">${u.treinos} ${u.treinos === 1 ? "treino" : "treinos"} · visto ${data(u.ultimo)} · desde ${data(u.criado)}${u.quer_pro ? ' · <em class="us-quer">quer o Pro</em>' : ""}</span></div>
      <div class="us-acoes">
        <button type="button" class="us-tg${u.plano === "pro" ? " on" : ""}" data-us-pro="${u.plano === "pro" ? "gratis" : "pro"}">${u.plano === "pro" ? "⭐ Pro" : "Grátis"}</button>
        <button type="button" class="us-tg${u.insanity ? " on" : ""}" data-us-ins="${u.insanity ? "0" : "1"}">${u.insanity ? "🔥 Insanity" : "Sem Insanity"}</button>
      </div>
    </div>`).join("");
}

export function afterUsuariosPaint() {
  const caixa = document.getElementById("us-lista");
  if (!caixa) return;
  document.querySelector("[data-us-busca]")?.addEventListener("input", (e) => { filtro = e.target.value; caixa.innerHTML = linhas(); });
  caixa.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-us-pro], [data-us-ins]");
    if (!b) return;
    const id = b.closest("[data-us]").dataset.us, u = lista.find((x) => x.id === id);
    b.disabled = true;
    try {
      if (b.dataset.usPro) {
        const { error } = await sb.rpc("admin_definir_plano", { p_usuario: id, p_plano: b.dataset.usPro });
        if (error) throw error;
        u.plano = b.dataset.usPro;
      } else {
        const acesso = b.dataset.usIns === "1";
        const { error } = await sb.rpc("admin_definir_insanity", { p_usuario: id, p_acesso: acesso });
        if (error) throw error;
        u.insanity = acesso;
      }
      caixa.innerHTML = linhas();
    } catch (err) {
      b.disabled = false;
      alert(`Não consegui salvar: ${err?.message || err}`);
    }
  });
}

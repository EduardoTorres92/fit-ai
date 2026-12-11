import { sb } from "../auth.js";

/* Grupos (guildas): criar, renomear, mudar a meta, adicionar e remover membros, trocar o dono e excluir.
   Limite por plano: Grátis até 2 grupos por pessoa, Pro ilimitado (gatilho membros_limite no banco).
   Pelo console o admin pode passar do limite, e a tela avisa quando isso acontece. */

const LIMITE_GRATIS = 2;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const data = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }) : "—");
const ERROS = {
  email_nao_encontrado: "Não achei ninguém com esse e-mail no Nexus Quest. A pessoa precisa ter uma conta.",
  remover_dono: "Essa pessoa é a dona do grupo. Passe o grupo para outro membro antes de removê-la.",
  nao_e_membro: "Só um membro do grupo pode virar dono.",
  nome_vazio: "Dê um nome ao grupo.",
  forbidden: "Sem permissão.",
};
const msgErro = (e) => { const m = String(e?.message || e || ""); return Object.entries(ERROS).find(([k]) => m.includes(k))?.[1] || m || "Algo deu errado."; };

let grupos = [];
let aberto = null;
let filtro = "";

async function carregar() {
  const { data: d, error } = await sb.rpc("admin_console_grupos");
  if (error) throw error;
  grupos = d || [];
}

export async function renderGrupos() {
  try { await carregar(); } catch (e) {
    return `<div class="page"><header class="page-head"><h1>Grupos</h1></header>
      <div class="placeholder-card"><strong>Não consegui carregar os grupos.</strong><p>Confira se a migration <code>20261207_grupos_console.sql</code> foi aplicada. (${esc(e?.message || e)})</p></div></div>`;
  }
  const pessoas = new Set(grupos.flatMap((g) => g.membros.map((m) => m.id))).size;
  return `<div class="page">
    <header class="page-head"><h1>Grupos</h1><p>${grupos.length} grupos · ${pessoas} pessoas · no plano Grátis, cada pessoa pode estar em até ${LIMITE_GRATIS} grupos; no Pro, ilimitado.</p></header>
    <form class="gr-novo" id="gr-novo">
      <input name="nome" placeholder="Nome do novo grupo" maxlength="60" required>
      <input name="meta" type="number" min="1" max="500" value="12" title="Meta de treinos por semana" aria-label="Meta semanal">
      <input name="dono" type="email" placeholder="E-mail do dono (vazio = você)">
      <button class="gr-btn primario">Criar grupo</button>
    </form>
    <input class="us-busca" type="search" placeholder="Buscar grupo, membro ou e-mail" value="${esc(filtro)}" data-gr-busca>
    <div class="gr-lista" id="gr-lista">${lista()}</div>
  </div>`;
}

function lista() {
  const f = filtro.toLowerCase();
  const vis = grupos.filter((g) => !f || `${g.nome} ${g.codigo} ${g.membros.map((m) => `${m.nome || ""} ${m.email || ""}`).join(" ")}`.toLowerCase().includes(f));
  if (!vis.length) return `<p class="painel-sub">Nenhum grupo encontrado.</p>`;
  return vis.map(cartao).join("");
}

function cartao(g) {
  const dono = g.membros.find((m) => m.id === g.dono), on = aberto === g.id;
  return `<section class="gr-card${on ? " on" : ""}" data-gr="${esc(g.id)}">
    <button type="button" class="gr-topo" data-gr-abrir>
      <div><b>${esc(g.nome)}</b><small>código ${esc(g.codigo)} · meta ${g.meta}/semana · desde ${data(g.criado)}</small></div>
      <span class="gr-num">${g.membros.length} ${g.membros.length === 1 ? "membro" : "membros"}</span>
      <span class="gr-dono">👑 ${esc(dono?.nome || dono?.email || "sem dono")}</span>
    </button>
    ${on ? `<div class="gr-corpo">
      <form class="gr-form" data-gr-editar>
        <label>Nome<input name="nome" value="${esc(g.nome)}" maxlength="60" required></label>
        <label>Meta por semana<input name="meta" type="number" min="1" max="500" value="${g.meta}"></label>
        <button class="gr-btn">Salvar</button>
      </form>
      <div class="gr-membros">${g.membros.map((m) => membro(g, m)).join("")}</div>
      <form class="gr-form" data-gr-add>
        <label class="gr-cresce">Adicionar pelo e-mail<input name="email" type="email" placeholder="pessoa@email.com" required></label>
        <button class="gr-btn primario">Adicionar</button>
      </form>
      <div class="gr-perigo"><button type="button" class="gr-btn perigo" data-gr-excluir>Excluir grupo</button><small>Apaga também o mural, os desafios e as incursões do grupo.</small></div>
    </div>` : ""}
  </section>`;
}

function membro(g, m) {
  const eDono = m.id === g.dono, passou = m.plano !== "pro" && m.grupos > LIMITE_GRATIS;
  return `<div class="gr-m" data-m="${esc(m.id)}">
    <div class="gr-m-id"><b>${esc(m.nome || "Sem nome")}${eDono ? " 👑" : ""}</b><small>${esc(m.email || "")}</small>
      <span class="us-meta">${m.plano === "pro" ? "⭐ Pro" : "Grátis"} · em ${m.grupos} ${m.grupos === 1 ? "grupo" : "grupos"}${passou ? ' · <em class="gr-alerta">acima do limite do Grátis</em>' : ""} · entrou ${data(m.entrou)}</span></div>
    ${eDono ? `<span class="gr-tag">Dono</span>` : `<div class="gr-m-acoes"><button type="button" class="gr-btn" data-gr-dono>Tornar dono</button><button type="button" class="gr-btn perigo" data-gr-remover>Remover</button></div>`}
  </div>`;
}

async function acao(fn, okMsg) {
  try {
    const { error } = await fn();
    if (error) throw error;
    await carregar();
    document.getElementById("gr-lista").innerHTML = lista();
    if (okMsg) aviso(okMsg);
  } catch (e) { alert(msgErro(e)); }
}
function aviso(t) {
  const d = document.createElement("div"); d.className = "gr-aviso"; d.textContent = t; document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

export function afterGruposPaint() {
  const caixa = document.getElementById("gr-lista");
  if (!caixa) return;
  document.querySelector("[data-gr-busca]")?.addEventListener("input", (e) => { filtro = e.target.value; caixa.innerHTML = lista(); });
  document.getElementById("gr-novo")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), nome = String(f.get("nome") || "").trim();
    const btn = e.target.querySelector("button"); btn.disabled = true;
    try {
      const { data: id, error } = await sb.rpc("admin_grupo_criar", { p_nome: nome, p_meta: Number(f.get("meta")) || 12, p_dono_email: String(f.get("dono") || "").trim() || null });
      if (error) throw error;
      aberto = id; e.target.reset(); await carregar(); caixa.innerHTML = lista(); aviso(`Grupo "${nome}" criado.`);
    } catch (err) { alert(msgErro(err)); }
    btn.disabled = false;
  });
  caixa.addEventListener("click", async (e) => {
    const card = e.target.closest("[data-gr]"); if (!card) return;
    const g = grupos.find((x) => x.id === card.dataset.gr);
    if (e.target.closest("[data-gr-abrir]")) { aberto = aberto === g.id ? null : g.id; caixa.innerHTML = lista(); return; }
    const m = e.target.closest("[data-m]")?.dataset.m, pessoa = g.membros.find((x) => x.id === m);
    const nome = pessoa?.nome || pessoa?.email || "essa pessoa";
    if (e.target.closest("[data-gr-dono]") && confirm(`Passar o grupo "${g.nome}" para ${nome}?`)) return acao(() => sb.rpc("admin_grupo_dono", { p_grupo: g.id, p_usuario: m }), "Dono trocado.");
    if (e.target.closest("[data-gr-remover]") && confirm(`Remover ${nome} do grupo "${g.nome}"?`)) return acao(() => sb.rpc("admin_grupo_remover", { p_grupo: g.id, p_usuario: m }), "Membro removido.");
    if (e.target.closest("[data-gr-excluir]") && prompt(`Para excluir "${g.nome}" e tudo dele, digite o código ${g.codigo}:`)?.trim().toUpperCase() === g.codigo) {
      aberto = null; return acao(() => sb.rpc("admin_grupo_excluir", { p_grupo: g.id }), "Grupo excluído.");
    }
  });
  caixa.addEventListener("submit", async (e) => {
    e.preventDefault();
    const g = grupos.find((x) => x.id === e.target.closest("[data-gr]").dataset.gr), f = new FormData(e.target);
    if (e.target.hasAttribute("data-gr-editar")) return acao(() => sb.rpc("admin_grupo_editar", { p_grupo: g.id, p_nome: String(f.get("nome") || ""), p_meta: Number(f.get("meta")) || g.meta }), "Grupo salvo.");
    if (e.target.hasAttribute("data-gr-add")) {
      const email = String(f.get("email") || "").trim();
      return acao(() => sb.rpc("admin_grupo_add", { p_grupo: g.id, p_email: email }), `${email} adicionado.`);
    }
  });
}

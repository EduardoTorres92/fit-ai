import { alertasAtencao, carregarEquipe, equipeEmCache } from "../data/coach-dados.js";
import { esc } from "../lib/esc.js";
import { avatarAluno, badgeAlerta, semEquipe, ALERTA_TIPOS } from "../lib/coach-ui.js";

let filtroTipo = "todos";

function linhas(eq) {
  const l = alertasAtencao(eq).filter((a) => filtroTipo === "todos" || a.tipo === filtroTipo);
  if (!l.length) return `<p class="ch-vazio">Nenhum alerta${filtroTipo === "todos" ? "" : " deste tipo"} agora.</p>`;
  return l.map((a) => `<div class="ch-alerta-linha">
        ${avatarAluno(a.aluno)}
        <div class="ch-alerta-corpo">
          <b>${esc(a.aluno.nome)}</b>
          <p>${esc(a.msg)}</p>
          ${badgeAlerta(a.tipo)}
        </div>
        <a class="gr-btn" href="#/coach/aluno/${esc(a.aluno.id)}">Abrir ficha</a>
      </div>`).join("");
}

function chips(eq) {
  const n = (k) => alertasAtencao(eq).filter((a) => k === "todos" || a.tipo === k).length;
  return [["todos", "Todos"], ...Object.entries(ALERTA_TIPOS).map(([k, v]) => [k, v.rotulo])]
    .map(([k, rot]) => `<button type="button" class="ch-chip${filtroTipo === k ? " on" : ""}" data-ch-tipo="${esc(k)}">${esc(rot)} · ${n(k)}</button>`)
    .join("");
}

export async function renderCoachAlertas() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  return `<div class="page">
    <header class="page-head"><h1>Alertas</h1><p>Calculados a partir dos treinos que a equipe ${esc(eq.grupo.nome)} registrou.</p></header>
    <div class="ch-chips">${chips(eq)}</div>
    <div class="ch-lista-alertas" id="ch-lista-alertas">${linhas(eq)}</div>
  </div>`;
}

export function afterCoachAlertasPaint() {
  document.getElementById("ch-lista-alertas")?.closest(".page")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ch-tipo]"), eq = equipeEmCache();
    if (!btn || !eq) return;
    filtroTipo = btn.dataset.chTipo;
    document.querySelectorAll(".ch-chip").forEach((c) => c.classList.toggle("on", c.dataset.chTipo === filtroTipo));
    document.getElementById("ch-lista-alertas").innerHTML = linhas(eq);
  });
}

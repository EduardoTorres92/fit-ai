import { getAlunos, getAlertas } from "../data/mock-coach.js";
import { esc } from "../lib/esc.js";
import { avatarInicial, badgeAlerta, bannerDemo, ALERTA_TIPOS } from "../lib/coach-ui.js";

let filtroTipo = "todos";

function linhas() {
  return getAlertas()
    .filter((a) => filtroTipo === "todos" || a.tipo === filtroTipo)
    .map((a) => {
      const al = getAlunos().find((x) => x.id === a.alunoId);
      return `<div class="ch-alerta-linha">
        ${avatarInicial(al?.nome, al?.cor)}
        <div class="ch-alerta-corpo">
          <b>${esc(al?.nome || a.alunoId)}</b>
          <p>${esc(a.msg)}</p>
          ${badgeAlerta(a.tipo)}
        </div>
        <a class="gr-btn" href="#/coach/aluno/${esc(a.alunoId)}">Abrir ficha</a>
      </div>`;
    })
    .join("");
}

function chips() {
  const tipos = [["todos", "Todos"], ...Object.entries(ALERTA_TIPOS).map(([k, v]) => [k, v.rotulo])];
  return tipos
    .map(
      ([k, rot]) =>
        `<button type="button" class="ch-chip${filtroTipo === k ? " on" : ""}" data-ch-tipo="${esc(k)}">${esc(rot)}</button>`,
    )
    .join("");
}

export function renderCoachAlertas() {
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>Alertas</h1><p>Fila de atenção do coach — dados simulados.</p></header>
    <div class="ch-chips">${chips()}</div>
    <div class="ch-lista-alertas" id="ch-lista-alertas">${linhas()}</div>
  </div>`;
}

export function afterCoachAlertasPaint() {
  document.getElementById("ch-lista-alertas")?.closest(".page")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ch-tipo]");
    if (!btn) return;
    filtroTipo = btn.dataset.chTipo;
    document.querySelectorAll(".ch-chip").forEach((c) => c.classList.toggle("on", c.dataset.chTipo === filtroTipo));
    const box = document.getElementById("ch-lista-alertas");
    if (box) box.innerHTML = linhas();
  });
}
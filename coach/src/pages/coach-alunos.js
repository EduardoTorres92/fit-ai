import { getAlunos, alertasDoAluno } from "../data/mock-coach.js";
import { esc, dataLonga } from "../lib/esc.js";
import { avatarInicial, badgeAlerta, bannerDemo } from "../lib/coach-ui.js";

let filtro = "";

function pctMeta(a) {
  return Math.min(100, Math.round((a.treinos7d / a.metaSemanal) * 100));
}

function linhas() {
  const f = filtro.toLowerCase();
  return getAlunos()
    .filter((a) => !f || `${a.nome} ${a.email}`.toLowerCase().includes(f))
    .map((a) => {
      const als = alertasDoAluno(a.id).filter((x) => x.tipo !== "novo_pr");
      const badges = als.slice(0, 2).map((x) => badgeAlerta(x.tipo)).join("");
      return `<a class="ch-aluno-row" href="#/coach/aluno/${esc(a.id)}">
        ${avatarInicial(a.nome, a.cor)}
        <span class="ch-aluno-info">
          <b>${esc(a.nome)}</b>
          <small>${esc(a.plano === "pro" ? "⭐ Pro" : "Grátis")} · último treino ${dataLonga(a.ultimoTreino)} · 🔥 ${a.sequencia} dias</small>
        </span>
        <span class="ch-aluno-meta">
          <span class="ch-pct">${pctMeta(a)}%</span>
          <small>meta semanal</small>
        </span>
        <span class="ch-aluno-badges">${badges}</span>
      </a>`;
    })
    .join("");
}

export function renderCoachAlunos() {
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>Alunos</h1><p>${getAlunos().length} atletas no seu clã (demo).</p></header>
    <input class="us-busca" type="search" placeholder="Buscar por nome ou e-mail" value="${esc(filtro)}" data-ch-busca>
    <div class="ch-lista-alunos">${linhas()}</div>
  </div>`;
}

export function afterCoachAlunosPaint() {
  document.querySelector("[data-ch-busca]")?.addEventListener("input", (e) => {
    filtro = e.target.value;
    const box = document.querySelector(".ch-lista-alunos");
    if (box) box.innerHTML = linhas();
  });
}
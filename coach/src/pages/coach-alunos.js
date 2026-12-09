import { carregarEquipe, equipeEmCache } from "../data/coach-dados.js";
import { esc, dataLonga } from "../lib/esc.js";
import { avatarAluno, badgeAlerta, semEquipe } from "../lib/coach-ui.js";

let filtro = "";

const pctMeta = (a) => Math.min(100, Math.round((a.treinos7d / a.metaSemanal) * 100));

function linhas(eq) {
  const f = filtro.toLowerCase();
  const l = eq.alunos.filter((a) => !f || a.nome.toLowerCase().includes(f));
  if (!l.length) return `<p class="ch-vazio">${f ? "Ninguém com esse nome na equipe." : "A equipe ainda não tem outros membros."}</p>`;
  return l.map((a) => {
    const badges = a.alertas.filter((x) => x.severidade !== "info").slice(0, 2).map((x) => badgeAlerta(x.tipo)).join("");
    return `<a class="ch-aluno-row" href="#/coach/aluno/${esc(a.id)}">
        ${avatarAluno(a)}
        <span class="ch-aluno-info">
          <b>${esc(a.nome)}</b>
          <small>Nível ${a.nivel} · ${a.xp.toLocaleString("pt-BR")} XP · último treino ${a.ultimoTreino ? dataLonga(a.ultimoTreino) : "—"}${a.sequencia ? ` · 🔥 ${a.sequencia} ${a.sequencia === 1 ? "dia" : "dias"}` : ""}</small>
        </span>
        <span class="ch-aluno-meta">
          <span class="ch-pct">${a.treinos7d}/${a.metaSemanal}</span>
          <small>meta semanal · ${pctMeta(a)}%</small>
        </span>
        <span class="ch-aluno-badges">${badges}</span>
      </a>`;
  }).join("");
}

export async function renderCoachAlunos() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const ativos = eq.alunos.filter((a) => a.ativo).length;
  return `<div class="page">
    <header class="page-head"><h1>Alunos</h1><p>${eq.alunos.length} atletas na equipe ${esc(eq.grupo.nome)} · ${ativos} treinaram nos últimos 30 dias.</p></header>
    <input class="us-busca" type="search" placeholder="Buscar por nome" value="${esc(filtro)}" data-ch-busca>
    <div class="ch-lista-alunos">${linhas(eq)}</div>
  </div>`;
}

export function afterCoachAlunosPaint() {
  document.querySelector("[data-ch-busca]")?.addEventListener("input", (e) => {
    filtro = e.target.value;
    const box = document.querySelector(".ch-lista-alunos"), eq = equipeEmCache();
    if (box && eq) box.innerHTML = linhas(eq);
  });
}

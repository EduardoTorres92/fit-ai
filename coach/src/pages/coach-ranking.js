import { carregarEquipe } from "../data/coach-dados.js";
import { esc } from "../lib/esc.js";
import { avatarAluno, semEquipe } from "../lib/coach-ui.js";

export async function renderCoachRanking() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const l = [...eq.alunos].sort((a, b) => b.xp - a.xp || b.treinos30d - a.treinos30d);
  const linhas = l.map((a, i) => `<a class="ch-aluno-row" href="#/coach/aluno/${esc(a.id)}">
      <span class="ch-pct">${i + 1}º</span>
      ${avatarAluno(a)}
      <span class="ch-aluno-info"><b>${esc(a.nome)}</b><small>Nível ${a.nivel} · ${a.treinos30d} treinos em 30 dias</small></span>
      <span class="ch-aluno-meta"><span class="ch-pct">${a.xp.toLocaleString("pt-BR")}</span><small>XP</small></span>
    </a>`).join("") || `<p class="ch-vazio">A equipe ainda não tem outros membros.</p>`;
  return `<div class="page">
    <header class="page-head"><h1>Ranking</h1><p>XP total de cada atleta da equipe ${esc(eq.grupo.nome)}.</p></header>
    <div class="ch-lista-alunos">${linhas}</div>
  </div>`;
}

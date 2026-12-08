import { getAluno, alertasDoAluno } from "../data/mock-coach.js";
import { esc, dataLonga } from "../lib/esc.js";
import { avatarInicial, badgeAlerta, bannerDemo, toast } from "../lib/coach-ui.js";

export function renderCoachAlunoFicha(id) {
  const a = getAluno(id);
  if (!a) {
    return `<div class="page"><header class="page-head"><h1>Aluno</h1></header>
      <div class="placeholder-card"><strong>Não encontrei este aluno.</strong><p><a href="#/coach/alunos">Voltar à lista</a></p></div></div>`;
  }
  const als = alertasDoAluno(a.id);
  const treinos = a.treinosRecentes
    .map(
      (t) =>
        `<li><span>${dataLonga(t.dia)}</span><b>${esc(t.titulo)}</b><small>${esc(t.prog)} · ${t.min} min</small></li>`,
    )
    .join("");
  const prs = a.prs
    .map((p) => `<li>${p.novo ? "🏅 " : ""}<b>${esc(p.mov)}</b> — ${esc(p.val)}</li>`)
    .join("") || "<li class='ch-vazio'>Nenhum RP registrado.</li>";
  const alertasHtml = als.map((al) => `<li>${badgeAlerta(al.tipo)} <span>${esc(al.msg)}</span></li>`).join("") || "<li class='ch-vazio'>Sem alertas.</li>";

  return `<div class="page ch-ficha">
    ${bannerDemo()}
    <p class="ch-voltar"><a href="#/coach/alunos">‹ Alunos</a></p>
    <header class="page-head ch-ficha-head">
      ${avatarInicial(a.nome, a.cor, 56)}
      <div>
        <h1>${esc(a.nome)}</h1>
        <p>${esc(a.email)} · ${esc(a.plano === "pro" ? "⭐ Pro" : "Grátis")} · sequência ${a.sequencia} dias · ${a.treinos7d}/${a.metaSemanal} treinos esta semana</p>
      </div>
    </header>
    <div class="ch-acoes-rapidas">
      <a class="gr-btn primario" href="#/coach/videos?aluno=${esc(a.id)}">Enviar vídeo</a>
      <a class="gr-btn" href="#/coach/desafios?aluno=${esc(a.id)}">Criar desafio</a>
      <button type="button" class="gr-btn" data-ch-revisao>Revisar planejamento</button>
    </div>
    <div class="ch-ficha-grid">
      <section class="painel-sec">
        <h2>Treinos recentes</h2>
        <ol class="ch-timeline">${treinos}</ol>
      </section>
      <section class="painel-sec">
        <h2>Metas e recordes</h2>
        <p class="painel-sub">Meta semanal: <b>${a.metaSemanal}</b> treinos · Últimos 30 dias: <b>${a.treinos30d}</b></p>
        <ul class="ch-prs">${prs}</ul>
      </section>
      <section class="painel-sec">
        <h2>Alertas</h2>
        <ul class="ch-alertas-lista">${alertasHtml}</ul>
      </section>
      <section class="painel-sec">
        <h2>Notas do coach</h2>
        <form id="ch-nota-form">
          <textarea name="nota" rows="4" class="ch-textarea" placeholder="Anotações privadas…">${esc(a.notaCoach)}</textarea>
          <button type="submit" class="gr-btn primario">Salvar nota</button>
        </form>
      </section>
    </div>
  </div>`;
}

export function afterCoachAlunoFichaPaint() {
  document.querySelector("[data-ch-revisao]")?.addEventListener("click", () => toast("Marcado para revisão (demo)"));
  document.getElementById("ch-nota-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    toast("Nota salva na demonstração");
  });
}
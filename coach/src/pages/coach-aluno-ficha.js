import { alunoDe, carregarEquipe, notaDe, progNome, salvarNota } from "../data/coach-dados.js";
import { esc, dataLonga } from "../lib/esc.js";
import { avatarAluno, badgeAlerta, semEquipe, toast } from "../lib/coach-ui.js";
import { resumoPlanoAluno } from "./coach-planos.js";

let alunoAberto = null;

export async function renderCoachAlunoFicha(id) {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const a = alunoDe(eq, id);
  alunoAberto = a?.id || null;
  if (!a) {
    return `<div class="page"><header class="page-head"><h1>Aluno</h1></header>
      <div class="placeholder-card"><strong>Não encontrei este atleta na equipe.</strong><p><a href="#/coach/alunos">Voltar à lista</a></p></div></div>`;
  }
  const treinos = a.treinos.slice(0, 8)
    .map((t) => `<li><span>${dataLonga(t.data)}</span><b>${esc(t.titulo || progNome(t.programa))}</b><small>${[t.titulo ? progNome(t.programa) : "", t.minutos ? `${t.minutos} min` : ""].filter(Boolean).map(esc).join(" · ")}</small></li>`)
    .join("") || "<li class='ch-vazio'>Nenhum treino registrado nos últimos 90 dias.</li>";
  const semanas = a.serieSemanas.map((n, i) => `<li title="${i === 7 ? "Esta semana" : `${7 - i} semana(s) atrás`}"><i style="height:${Math.min(100, (n / Math.max(a.metaSemanal, 1)) * 100)}%"></i><small>${n}</small></li>`).join("");
  const alertasHtml = a.alertas.map((al) => `<li>${badgeAlerta(al.tipo)} <span>${esc(al.msg)}</span></li>`).join("") || "<li class='ch-vazio'>Sem alertas.</li>";

  return `<div class="page ch-ficha">
    <p class="ch-voltar"><a href="#/coach/alunos">‹ Alunos</a></p>
    <header class="page-head ch-ficha-head">
      ${avatarAluno(a, 56)}
      <div>
        <h1>${esc(a.nome)}</h1>
        <p>Nível ${a.nivel} · ${a.xp.toLocaleString("pt-BR")} XP · sequência ${a.sequencia} ${a.sequencia === 1 ? "dia" : "dias"} · ${a.treinos7d}/${a.metaSemanal} treinos esta semana${a.entrou ? ` · na equipe desde ${dataLonga(a.entrou)}` : ""}</p>
      </div>
    </header>
    <div class="ch-acoes-rapidas">
      <a class="gr-btn primario" href="#/coach/planos/${encodeURIComponent(a.id)}">Plano de treino</a>
      <a class="gr-btn" href="#/coach/videos">Enviar vídeo à equipe</a>
      <a class="gr-btn" href="#/coach/desafios">Criar desafio da semana</a>
    </div>
    <div class="ch-ficha-grid">
      <section class="painel-sec">
        <h2>Treinos recentes</h2>
        <ol class="ch-timeline">${treinos}</ol>
      </section>
      <section class="painel-sec">
        <h2>Plano de treino</h2>
        ${await resumoPlanoAluno(a.id)}
      </section>
      <section class="painel-sec">
        <h2>Frequência</h2>
        <p class="painel-sub">Meta semanal: <b>${a.metaSemanal}</b> treinos · Últimos 30 dias: <b>${a.treinos30d}</b></p>
        <ol class="ch-semanas" aria-label="Treinos por semana nas últimas 8 semanas">${semanas}</ol>
      </section>
      <section class="painel-sec">
        <h2>Alertas</h2>
        <ul class="ch-alertas-lista">${alertasHtml}</ul>
      </section>
      <section class="painel-sec">
        <h2>Notas do coach</h2>
        <form id="ch-nota-form">
          <textarea name="nota" rows="4" class="ch-textarea" maxlength="2000" placeholder="Anotações privadas…">${esc(notaDe(a.id))}</textarea>
          <p class="painel-sub">Só você vê. Ficam salvas neste navegador.</p>
          <button type="submit" class="gr-btn primario">Salvar nota</button>
        </form>
      </section>
    </div>
  </div>`;
}

export function afterCoachAlunoFichaPaint() {
  document.getElementById("ch-nota-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!alunoAberto) return;
    salvarNota(alunoAberto, String(new FormData(e.target).get("nota") || "").trim());
    toast("Nota salva");
  });
}

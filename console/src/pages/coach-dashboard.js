import { fetchWorkspace } from "../auth.js";
import { metricCard, wireMetricCards } from "../components/metric-card.js";
import {
  alertasAtencao,
  desafioClaAtivo,
  frequenciaCla7d,
  getAluno,
  getCla,
  kpisDashboard,
} from "../data/mock-coach.js";
import { esc } from "../lib/esc.js";
import { badgeAlerta, bannerDemo, avatarInicial } from "../lib/coach-ui.js";

export async function renderCoachDashboard(uid) {
  const ws = await fetchWorkspace(uid);
  const cla = getCla();
  const k = kpisDashboard();
  const cards = [
    metricCard("ch-ativos", {
      titulo: "Alunos ativos",
      total: k.ativos,
      totalRot: `de ${k.total} no clã`,
      pts: k.serieAtivos,
      compRot: "últimas 8 semanas",
      rodape: "treinaram nesta semana",
    }),
    metricCard("ch-meta", {
      titulo: "Meta semanal",
      total: `${k.metaOk}`,
      totalRot: "atingiram a meta",
      pts: k.serieMeta,
      fmt: (v) => `${v}%`,
      compRot: "adesão",
      rodape: "percentual do clã",
    }),
    metricCard("ch-treinos", {
      titulo: "Treinos no clã",
      total: k.treinosSemana,
      totalRot: "esta semana",
      pts: k.serieTreinos,
      compRot: "volume agregado",
      rodape: "soma dos alunos",
    }),
  ];
  const atencao = alertasAtencao().slice(0, 5);
  const freq = frequenciaCla7d();
  const maxF = Math.max(...freq.map((x) => x.n), 1);
  const des = desafioClaAtivo();
  const linhasAt = atencao
    .map((a) => {
      const al = getAluno(a.alunoId);
      return `<a class="ch-linha-link" href="#/coach/aluno/${esc(a.alunoId)}">
        ${avatarInicial(al?.nome, al?.cor)}
        <span class="ch-linha-corpo"><b>${esc(al?.nome || a.alunoId)}</b><small>${esc(a.msg)}</small></span>
        ${badgeAlerta(a.tipo)}
      </a>`;
    })
    .join("");
  const barrasFixed = freq
    .map(
      (f) =>
        `<div class="ch-barra-wrap"><span>${esc(f.dia)}</span><div class="ch-barra"><i style="width:${Math.round((f.n / maxF) * 100)}%"></i></div><b>${f.n}</b></div>`,
    )
    .join("");

  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>${esc(ws?.nome || cla.nome)}</h1>
      <p>Dashboard do coach · <code>${esc(ws?.slug || "demo")}</code> · ${k.alertas} alertas abertos</p></header>
    <div class="mc-grid">${cards.join("")}</div>
    <div class="ch-duas-col">
      <section class="painel-sec">
        <h2>Precisam de atenção</h2>
        <p class="painel-sub">Prioridade para abandono, queda de frequência e planejamento.</p>
        <div class="ch-lista">${linhasAt || "<p class='painel-sub'>Ninguém na fila.</p>"}</div>
        <p class="ch-mais"><a href="#/coach/alertas">Ver todos os alertas →</a></p>
      </section>
      <section class="painel-sec">
        <h2>Frequência do clã (7 dias)</h2>
        <p class="painel-sub">Treinos registrados por dia da semana (simulado).</p>
        <div class="ch-freq">${barrasFixed}</div>
      </section>
    </div>
    ${
      des
        ? `<section class="painel-sec">
      <h2>Desafio ativo do clã</h2>
      <p class="painel-sub">${esc(des.titulo)} · ${esc(des.metrica)} · até ${esc(des.prazo)}</p>
      <div class="ch-progresso"><span style="width:${des.progresso}%"></span></div>
      <p class="painel-sub"><b>${des.progresso}%</b> do objetivo coletivo · <a href="#/coach/desafios">Gerenciar desafios</a></p>
    </section>`
        : ""
    }
  </div>`;
}

export function afterCoachDashboardPaint() {
  wireMetricCards();
}
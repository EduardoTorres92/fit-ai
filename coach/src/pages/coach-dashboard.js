import { renderHomeChart } from "../components/home-chart.js";
import { carregarEquipe, cartaTogether, desafioDaSemana, equipeEmCache, feitosDe, kpisDashboard, MIN_ATIVOS, serieEquipe } from "../data/coach-dados.js";
import { esc } from "../lib/esc.js";
import { semEquipe } from "../lib/coach-ui.js";

const F = "/assets/coach/";
const num = (n) => Number(n || 0).toLocaleString("pt-BR");
const deltaHtml = (d, un = "%") => (d == null ? "" : `<span class="cfx-kpi-delta${d < 0 ? " neg" : ""}">${d < 0 ? "↓" : "↑"} ${d > 0 ? "+" : ""}${d}${un}</span>`);

function kpi({ tom, icone, titulo, valor, delta, un, sombra, nota }) {
  return `<article class="cfx-kpi cfx-kpi--${tom}">
    <span class="cfx-kpi-emb"><img src="${F}${icone}.svg" width="34" height="34" alt=""></span>
    <p class="cfx-kpi-tit">${titulo}</p>
    <div class="cfx-kpi-val">
      ${sombra ? `<span class="cfx-kpi-sombra">${esc(sombra)}</span>` : ""}
      <b>${esc(valor)}</b>
      ${deltaHtml(delta, un)}${nota ? `<span class="cfx-kpi-delta cfx-kpi-nota">${esc(nota)}</span>` : ""}
    </div>
  </article>`;
}

function desafio({ tom, icone, titulo, texto, pct, rotulo, href }) {
  return `<a class="cfx-des cfx-des--${tom}" href="${href}">
    <span class="cfx-des-emb"><img src="${F}${icone}.svg" width="60" height="60" alt=""></span>
    <div class="cfx-des-corpo">
      <strong>${esc(titulo)}</strong>
      <p>${texto}</p>
      <div class="cfx-des-prog"><span class="cfx-des-trilha"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></span><b>${esc(rotulo)}</b></div>
    </div>
  </a>`;
}

const primeiroNome = (user) => String(user?.user_metadata?.full_name || user?.user_metadata?.name || user?.user_metadata?.nome || "Coach").trim().split(/\s+/)[0];

export async function renderCoachDashboard(user) {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const k = kpisDashboard(eq), ds = desafioDaSemana(eq), tw = cartaTogether(eq);
  const feitos = ds ? feitosDe(eq, ds) : 0;

  const kpis = [
    kpi({ tom: "roxo", icone: "trophy-kpi", titulo: "Total de XP dos<br>alunos", valor: num(k.xpTotal) }),
    kpi({ tom: "verde", icone: "bars-kpi", titulo: "Treinos nos<br>últimos 30 dias", valor: num(k.treinos30), delta: k.deltaTreinos, sombra: String(k.treinos30) }),
    kpi({ tom: "laranja", icone: "fire", titulo: "Engajamento<br>semanal", valor: `${k.engajamento}%`, delta: k.deltaEng, un: " pts" }),
    kpi({ tom: "azul", icone: "star", titulo: "Na meta<br>da semana", valor: `${k.metaOk}/${k.total}` }),
  ].join("");

  const twTexto = tw.ativos < MIN_ATIVOS
    ? `${tw.ativos} de ${MIN_ATIVOS} ativos no mínimo<br>${tw.ok} no nível 10`
    : `Mais da metade dos ${tw.ativos} ativos<br>no nível 10 · ${tw.ok} já estão`;

  return `<div class="cfx-home" id="coach-home">
    <div class="cfx-linha cfx-linha--topo">
      <article class="cfx-hero">
        <span class="cfx-hero-coach" aria-hidden="true"><img src="/assets/estilos/sprites/ronin-m-mestre-de-armas.webp?v=2" alt=""></span>
        <span class="cfx-hero-cena cfx-sprite" aria-hidden="true"></span>
        <div class="cfx-hero-txt">
          <h1>Bem-vindo de volta, ${esc(primeiroNome(user))}!</h1>
          <p>Coach da equipe ${esc(eq.grupo.nome)}: acompanhe<br>a evolução dos ${k.total} atletas.</p>
        </div>
      </article>
      <a class="cfx-ativos" href="#/coach/alunos">
        <span class="cfx-ativos-silh cfx-sprite" aria-hidden="true"></span>
        <p class="cfx-ativos-tit">Seus alunos ativos</p>
        <div class="cfx-ativos-num"><b>${k.ativos}</b><img src="${F}users-kpi.svg" width="32" height="32" alt=""></div>
        <span class="cfx-ativos-delta">de ${k.total} · treinaram em 30 dias</span>
      </a>
    </div>

    <div class="cfx-kpis">${kpis}</div>

    <div class="cfx-linha cfx-linha--base">
      ${renderHomeChart(serieEquipe(eq, "7d"), "7d")}
      <article class="cfx-card cfx-desafios">
        <header class="cfx-desafios-head">
          <h2>Desafios em andamento</h2>
          <a href="#/coach/desafios">Ver todos <img src="${F}arrow.svg" width="14" height="14" alt=""></a>
        </header>
        ${ds
          ? desafio({ tom: "roxo", icone: "shield-des", titulo: ds.titulo, texto: `Desafio da semana<br>${feitos} de ${k.total} atletas cumpriram`, pct: k.total ? (feitos / k.total) * 100 : 0, rotulo: `${feitos} / ${k.total}`, href: "#/coach/desafios" })
          : desafio({ tom: "roxo", icone: "shield-des", titulo: "Desafio da semana", texto: "Nenhum desafio lançado<br>nesta semana · toque para criar", pct: 0, rotulo: "—", href: "#/coach/desafios" })}
        ${desafio({ tom: "verde", icone: "users-des", titulo: tw.batida ? "Together We Are ✓" : "Together We Are", texto: twTexto, pct: tw.batida ? 100 : (Math.min(tw.ok, tw.precisa) / tw.precisa) * 100, rotulo: `${Math.min(tw.ok, tw.precisa)} / ${tw.precisa}`, href: "#/coach/alunos" })}
      </article>
    </div>
  </div>`;
}

export function afterCoachDashboardPaint() {
  const root = document.getElementById("coach-home");
  if (!root) return;
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-chart-period]"), eq = equipeEmCache();
    if (!btn || !eq) return;
    document.getElementById("cfx-chart").outerHTML = renderHomeChart(serieEquipe(eq, btn.dataset.chartPeriod), btn.dataset.chartPeriod);
  });
}

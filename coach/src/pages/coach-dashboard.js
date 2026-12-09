import { fetchWorkspace } from "../auth.js";
import { renderHomeChart } from "../components/home-chart.js";
import { desafioClaAtivo, evolucaoCla7d, kpisDashboard } from "../data/mock-coach.js";
import { esc } from "../lib/esc.js";

const F = "/assets/coach/";

function kpi({ tom, icone, titulo, valor, delta, sombra }) {
  return `<article class="cfx-kpi cfx-kpi--${tom}">
    <span class="cfx-kpi-emb"><img src="${F}${icone}.svg" width="34" height="34" alt=""></span>
    <p class="cfx-kpi-tit">${titulo}</p>
    <div class="cfx-kpi-val">
      ${sombra ? `<span class="cfx-kpi-sombra">${esc(sombra)}</span>` : ""}
      <b>${esc(valor)}</b>
      <span class="cfx-kpi-delta">↑ +${esc(delta)}%</span>
    </div>
  </article>`;
}

function desafio({ tom, icone, titulo, texto, pct, rotulo, href }) {
  return `<a class="cfx-des cfx-des--${tom}" href="${href}">
    <span class="cfx-des-emb"><img src="${F}${icone}.svg" width="60" height="60" alt=""></span>
    <div class="cfx-des-corpo">
      <strong>${esc(titulo)}</strong>
      <p>${texto}</p>
      <div class="cfx-des-prog"><span class="cfx-des-trilha"><i style="width:${pct}%"></i></span><b>${esc(rotulo)}</b></div>
    </div>
  </a>`;
}

export async function renderCoachDashboard(uid) {
  await fetchWorkspace(uid).catch(() => null);
  const k = kpisDashboard();
  const cla = desafioClaAtivo();
  const pctCla = cla?.progresso ?? 62;

  const kpis = [
    kpi({ tom: "roxo", icone: "trophy-kpi", titulo: "Total de XP dos<br>alunos", valor: k.xpTotal.toLocaleString("pt-BR"), delta: k.deltaXp }),
    kpi({ tom: "verde", icone: "bars-kpi", titulo: "Treinos<br>realizados", valor: String(k.treinosTotal), delta: k.deltaTreinos, sombra: String(k.treinosTotal) }),
    kpi({ tom: "laranja", icone: "fire", titulo: "Engajamento<br>semanal", valor: `${k.engajamento}%`, delta: k.deltaEng, sombra: "80%" }),
    kpi({ tom: "azul", icone: "star", titulo: "Recordes<br>batidos", valor: String(k.recordes), delta: k.deltaRec }),
  ].join("");

  return `<div class="cfx-home" id="coach-home">
    <div class="cfx-linha cfx-linha--topo">
      <article class="cfx-hero">
        <span class="cfx-hero-coach" aria-hidden="true"><img src="/assets/estilos/sprites/ronin-m-mestre-de-armas.webp?v=2" alt=""></span>
        <span class="cfx-hero-cena cfx-sprite" aria-hidden="true"></span>
        <div class="cfx-hero-txt">
          <h1>Bem-vindo de volta, Coach!</h1>
          <p>Acompanhe a evolução dos seus atletas e<br>mantenha o time sempre em movimento.</p>
        </div>
      </article>
      <a class="cfx-ativos" href="#/coach/alunos">
        <span class="cfx-ativos-silh cfx-sprite" aria-hidden="true"></span>
        <p class="cfx-ativos-tit">Seus alunos ativos</p>
        <div class="cfx-ativos-num"><b>${k.ativos}</b><img src="${F}users-kpi.svg" width="32" height="32" alt=""></div>
        <span class="cfx-ativos-delta">↑ +${k.deltaAtivos}%</span>
      </a>
    </div>

    <div class="cfx-kpis">${kpis}</div>

    <div class="cfx-linha cfx-linha--base">
      ${renderHomeChart(evolucaoCla7d())}
      <article class="cfx-card cfx-desafios">
        <header class="cfx-desafios-head">
          <h2>Desafios em andamento</h2>
          <a href="#/coach/desafios">Ver todos <img src="${F}arrow.svg" width="14" height="14" alt=""></a>
        </header>
        ${desafio({ tom: "roxo", icone: "shield-des", titulo: "Desafio da Semana", texto: "Complete 5 treinos com<br>+80% de performance", pct: 60, rotulo: "3 / 5", href: "#/coach/desafios" })}
        ${desafio({ tom: "verde", icone: "users-des", titulo: "Desafio do Clã", texto: "100.000 XP em grupo", pct: pctCla, rotulo: `${pctCla}%`, href: "#/coach/desafios" })}
      </article>
    </div>
  </div>`;
}

export function afterCoachDashboardPaint() {
  const root = document.getElementById("coach-home");
  if (!root) return;
  root.querySelectorAll("[data-chart-period]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-chart-period]").forEach((b) => b.classList.toggle("on", b === btn));
    });
  });
}
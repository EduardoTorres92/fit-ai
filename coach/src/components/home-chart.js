import { esc } from "../lib/esc.js";

const W = 548;
const H = 180;

// Teto da escala: o maior valor arredondado para cima num múltiplo de 3 (as 3 faixas da grade)
const teto = (v) => Math.max(3, Math.ceil(v / 3) * 3);
const PERIODOS = [["7d", "últimos 7 dias"], ["30d", "últimos 30 dias"], ["90d", "últimas 13 semanas"]];

/** Evolução da equipe: a primeira série vira área, as demais linhas; escala a partir dos dados. */
export function renderHomeChart(series, periodo = "7d") {
  const base = series[0], n = base.pts.length;
  const MAX = teto(Math.max(...series.flatMap((s) => s.pts.map((p) => p.v))));
  const x = (i) => 4 + (i * (W - 8)) / Math.max(1, n - 1);
  const y = (v) => H - (v / MAX) * H;
  const linha = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join("");
  const area = `${linha(base.pts)}L${x(n - 1).toFixed(1)} ${H}L${x(0).toFixed(1)} ${H}Z`;
  const pontos = (s) => (n > 14 ? "" : s.pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="5" fill="${s.cor}"/>`).join(""));
  const grade = [0, 1, 2, 3].map((k) => `<line x1="0" x2="${W}" y1="${(k * H) / 3}" y2="${(k * H) / 3}" class="cfx-grid"/>`).join("")
    + (n > 14 ? "" : base.pts.map((_, i) => `<line x1="${x(i).toFixed(1)}" x2="${x(i).toFixed(1)}" y1="0" y2="${H}" class="cfx-grid cfx-grid--v"/>`).join(""));

  const iD = base.pts.reduce((m, p, i) => (p.v > base.pts[m].v ? i : m), n - 1);
  const pico = base.pts[iD];
  const passo = n > 14 ? Math.ceil(n / 7) : 1;
  const rotulos = base.pts.map((p, i) => `<span>${i % passo === (n - 1) % passo ? esc(p.rot) : ""}</span>`).join("");
  const desc = PERIODOS.find(([k]) => k === periodo)?.[1] || "";

  return `<article class="cfx-card cfx-chart" id="cfx-chart">
    <header class="cfx-chart-head">
      <h2>Evolução da equipe</h2>
      <div class="cfx-periodo" role="group" aria-label="Período">
        ${PERIODOS.map(([k]) => `<button type="button"${k === periodo ? ' class="on"' : ""} data-chart-period="${k}">${k}</button>`).join("")}
      </div>
    </header>
    <div class="cfx-leg">${series.map((s) => `<span><i style="background:${s.cor}"></i>${esc(s.nome)}</span>`).join("")}</div>
    <div class="cfx-plot-wrap">
      <div class="cfx-eixo-y">${[MAX, (MAX * 2) / 3, MAX / 3, 0].map((v) => `<span>${Math.round(v)}</span>`).join("")}</div>
      <div class="cfx-plot">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evolução da equipe, ${esc(desc)}">
          <defs><linearGradient id="cfx-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#397bdd" stop-opacity=".35"/><stop offset="1" stop-color="#397bdd" stop-opacity=".02"/></linearGradient></defs>
          ${grade}
          <path d="${area}" fill="url(#cfx-area)"/>
          ${series.map((s, i) => `<path d="${linha(s.pts)}" fill="none" stroke="${s.cor}" stroke-width="${i ? 2.6 : 3.2}" vector-effect="non-scaling-stroke"/>`).join("")}
          ${series.map(pontos).join("")}
        </svg>
        ${pico.v ? `<span class="cfx-tip" style="left:${(x(iD) / W) * 100}%;top:${(y(pico.v) / H) * 100}%">${esc(pico.rot)} · ${pico.v} ${pico.v === 1 ? "treino" : "treinos"}</span>` : ""}
      </div>
      <div class="cfx-eixo-x">${rotulos}</div>
    </div>
  </article>`;
}

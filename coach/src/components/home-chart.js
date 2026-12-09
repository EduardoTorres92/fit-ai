import { esc } from "../lib/esc.js";

const W = 548;
const H = 180;
const MAX = 75;

/** Evolução Geral do Clã: área + linhas na escala 0–75k, como no frame do Figma. */
export function renderHomeChart(series, destaque = "Sáb") {
  const n = series[0].pts.length;
  const x = (i) => 4 + (i * (W - 8)) / (n - 1);
  const y = (v) => H - (v / MAX) * H;
  const linha = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.v).toFixed(1)}`).join("");

  const [xp, treinos, eng] = series;
  const area = `${linha(xp.pts)}L${x(n - 1).toFixed(1)} ${H}L${x(0).toFixed(1)} ${H}Z`;
  const pontos = (s, cor) => s.pts.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="5" fill="${cor}"/>`).join("");
  const grade = [0, 1, 2, 3].map((k) => `<line x1="0" x2="${W}" y1="${(k * H) / 3}" y2="${(k * H) / 3}" class="cfx-grid"/>`).join("")
    + xp.pts.map((_, i) => `<line x1="${x(i).toFixed(1)}" x2="${x(i).toFixed(1)}" y1="0" y2="${H}" class="cfx-grid cfx-grid--v"/>`).join("");

  const iD = Math.max(0, xp.pts.findIndex((p) => p.dia === destaque));
  const tipX = (x(iD) / W) * 100;
  const tipY = (y(xp.pts[iD].v) / H) * 100;
  const valorTip = `${xp.pts[iD].v.toFixed(1).replace(".", ",")}k XP`;

  return `<article class="cfx-card cfx-chart">
    <header class="cfx-chart-head">
      <h2>Evolução Geral do Clã</h2>
      <div class="cfx-periodo" role="group" aria-label="Período">
        <button type="button" class="on" data-chart-period="7d">7d</button>
        <button type="button" data-chart-period="30d">30d</button>
        <button type="button" data-chart-period="90d">90d</button>
      </div>
    </header>
    <div class="cfx-leg">
      <span><i style="background:#62aaff"></i>XP</span>
      <span><i style="background:#c287fc"></i>Treinos</span>
      <span><i style="background:#ffd36f"></i>Engajamento</span>
    </div>
    <div class="cfx-plot-wrap">
      <div class="cfx-eixo-y"><span>75k</span><span>50k</span><span>25k</span><span>0</span></div>
      <div class="cfx-plot">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Evolução geral do clã nos últimos 7 dias">
          <defs><linearGradient id="cfx-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#397bdd" stop-opacity=".35"/><stop offset="1" stop-color="#397bdd" stop-opacity=".02"/></linearGradient></defs>
          ${grade}
          <path d="${area}" fill="url(#cfx-area)"/>
          <path d="${linha(treinos.pts)}" fill="none" stroke="#c287fc" stroke-opacity=".72" stroke-width="2.4" vector-effect="non-scaling-stroke"/>
          <path d="${linha(xp.pts)}" fill="none" stroke="#62aaff" stroke-width="3.2" vector-effect="non-scaling-stroke"/>
          <path d="${linha(eng.pts)}" fill="none" stroke="#ffd36f" stroke-width="3" vector-effect="non-scaling-stroke"/>
          ${pontos(xp, "#62aaff")}${pontos(eng, "#ffd36f")}
        </svg>
        <span class="cfx-tip" style="left:${tipX}%;top:${tipY}%">${esc(destaque)} · ${esc(valorTip)}</span>
      </div>
      <div class="cfx-eixo-x">${xp.pts.map((p) => `<span>${esc(p.dia)}</span>`).join("")}</div>
    </div>
  </article>`;
}
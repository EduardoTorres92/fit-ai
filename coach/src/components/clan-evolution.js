import { esc } from "../lib/esc.js";

/** Painel de evolução do clã — várias séries, estilo dashboard escuro (Profitize bento). */
export function clanEvolutionPanel(series) {
  const W = 520;
  const H = 200;
  const pad = { l: 8, r: 8, t: 12, b: 28 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;
  const all = series.flatMap((s) => s.pts.map((p) => p.v));
  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const d0 = lo - (hi - lo || 1) * 0.1;
  const d1 = hi + (hi - lo || 1) * 0.08;
  const y = (v) => pad.t + ((d1 - v) / (d1 - d0 || 1)) * innerH;
  const n = series[0]?.pts.length || 0;
  const x = (i) => pad.l + (n > 1 ? (i * innerW) / (n - 1) : innerW / 2);

  const paths = series
    .map((s) => {
      const pts = s.pts.map((p, i) => ({ x: x(i), y: y(p.v) }));
      let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) d += `L${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`;
      return `<path d="${d}" fill="none" stroke="${s.cor}" stroke-width="2.2" stroke-linecap="round"/>`;
    })
    .join("");
  const leg = series
    .map((s) => `<span class="cch-leg-i"><i style="background:${s.cor}"></i>${esc(s.nome)}</span>`)
    .join("");
  const labels = series[0]?.pts.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${H - 6}" class="cch-axis">${esc(p.dia)}</text>`).join("") || "";

  return `<article class="cch-tile cch-tile--chart">
    <header class="cch-tile-head"><h2>Evolução geral do clã</h2><p>XP, treinos e engajamento — últimos 7 dias</p></header>
    <div class="cch-leg">${leg}</div>
    <svg class="cch-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de evolução do clã">${paths}${labels}</svg>
  </article>`;
}
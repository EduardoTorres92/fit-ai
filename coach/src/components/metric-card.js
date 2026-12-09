/** Progress Metric Card — ProfitizeBuild, portado para JS puro (ver public/app.js). */
import { esc } from "../lib/esc.js";

const MC = { per: {}, vista: {} };
const EVO_COR = {
  up: ["#a3e635", "#84cc16"],
  down: ["#c084fc", "#a855f7"],
  flat: ["#94a3b8", "#64748b"],
  gold: ["#facc15", "#eab308"],
  cyan: ["#22d3ee", "#06b6d4"],
};

function curvaMonotone(pts) {
  const n = pts.length;
  const r = (v) => Math.round(v * 100) / 100;
  if (!n) return "";
  if (n < 3) return pts.map((p, i) => `${i ? "L" : "M"}${r(p.x)},${r(p.y)}`).join("");
  const sg = (v) => (v < 0 ? -1 : 1);
  const t = new Array(n);
  for (let i = 1; i < n - 1; i++) {
    const h0 = pts[i].x - pts[i - 1].x;
    const h1 = pts[i + 1].x - pts[i].x;
    const s0 = (pts[i].y - pts[i - 1].y) / (h0 || 1e-9);
    const s1 = (pts[i + 1].y - pts[i].y) / (h1 || 1e-9);
    const p = (s0 * h1 + s1 * h0) / (h0 + h1);
    t[i] = (sg(s0) + sg(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
  }
  const fim = (a, b, tt) => {
    const hx = b.x - a.x;
    return hx ? ((3 * (b.y - a.y)) / hx - tt) / 2 : tt;
  };
  t[0] = fim(pts[0], pts[1], t[1]);
  t[n - 1] = fim(pts[n - 2], pts[n - 1], t[n - 2]);
  let d = `M${r(pts[0].x)},${r(pts[0].y)}`;
  for (let i = 0; i < n - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const dx = (b.x - a.x) / 3;
    d += `C${r(a.x + dx)},${r(a.y + dx * t[i])},${r(b.x - dx)},${r(b.y - dx * t[i + 1])},${r(b.x)},${r(b.y)}`;
  }
  return d;
}

const evoNum = (v) => (Math.round(v * 10) / 10).toLocaleString("pt-BR");

export function metricCard(id, o) {
  const per = o.per || [["8 sem.", 0]];
  const pi = Math.min(MC.per[id] ?? o.perPadrao ?? per.length - 1, per.length - 1);
  const n = per[pi][1];
  const pts = n ? o.pts.slice(-n) : o.pts;
  const vista = MC.vista[id] || o.vista || "curva";
  const fmt = o.fmt || evoNum;
  const paleta = o.paleta || "up";
  const head = `<div class="mc-head"><div class="mc-head-a"><h3>${esc(o.titulo)}</h3>
        <div class="mc-toggle" role="group" aria-label="Tipo de gráfico">${[
          ["curva", "M3 3v16a2 2 0 0 0 2 2h16M19 9l-5 5-4-4-3 3"],
          ["barras", "M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3"],
        ]
          .map(
            ([v, d]) =>
              `<button type="button" data-mc-vista="${id}|${v}" aria-pressed="${vista === v}" aria-label="${v === "curva" ? "Curva" : "Barras"}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${d}"/></svg></button>`,
          )
          .join("")}</div></div>
      ${per.length > 1 ? `<div class="mc-per" role="group" aria-label="Período">${per.map(([l], i) => `<button type="button" data-mc-per="${id}|${i}" aria-pressed="${i === pi}">${esc(l)}</button>`).join("")}</div>` : ""}</div>`;
  if (pts.length < 2 || !pts.some((p) => p.v)) {
    return `<article class="mc pmc-dark" data-mc="${id}">${head}<div class="mc-vazio"><strong>Ainda sem dados</strong><span>${esc(o.vazio || "O gráfico aparece quando houver histórico.")}</span></div></article>`;
  }
  const vals = pts.map((p) => p.v);
  const last = vals[vals.length - 1];
  const prev = vals[vals.length - 2];
  const first = vals[0];
  const net = o.menorMelhor ? first - last : last - first;
  const pct = first ? (net / first) * 100 : last ? 100 : 0;
  const tend = Math.abs(pct) < 0.5 ? "flat" : net > 0 ? "up" : "down";
  const [cor, corTxt] = EVO_COR[o.forcarTend || tend] || EVO_COR[paleta] || EVO_COR[tend];
  const tot =
    o.total === "ultimo"
      ? last
      : o.total === "soma"
        ? vals.reduce((a, b) => a + b, 0)
        : o.total === "melhor"
          ? o.menorMelhor
            ? Math.min(...vals.filter(Boolean))
            : Math.max(...vals)
          : o.totalOverride ?? last;
  const W = 240;
  const H = 150;
  const topo = 46;
  const hi = Math.max(...vals);
  const lo = Math.min(...vals);
  const [d0, d1] =
    vista === "barras" ? [0, hi + (hi || 1) * 0.08] : [lo - (hi - lo || hi || 1) * 0.14, hi + (hi - lo || hi || 1) * 0.06];
  const y = (v) => topo + ((d1 - v) / (d1 - d0 || 1)) * (H - topo);
  const band = W / pts.length;
  const xs =
    vista === "barras"
      ? pts.map((_, i) => (i + 0.5) * band)
      : pts.map((_, i) => (pts.length > 1 ? 6 + (i * (W - 14)) / (pts.length - 1) : W / 2));
  const ys = vals.map(y);
  let grafico;
  if (vista === "barras") {
    const bw = Math.min(26, band * 0.62);
    grafico = pts
      .map((p, i) => {
        const top = ys[i];
        const h = Math.max(p.v ? 3 : 1.5, H - top);
        const rr = Math.min(6, bw / 2, h);
        const x = xs[i] - bw / 2;
        const yy = H - h;
        return `<path class="mc-bar${i === pts.length - 1 ? " on" : ""}" d="M${x},${yy + rr}A${rr},${rr},0,0,1,${x + rr},${yy}L${x + bw - rr},${yy}A${rr},${rr},0,0,1,${x + bw},${yy + rr}L${x + bw},${H}L${x},${H}Z" fill="url(#mcb-${id})"/>`;
      })
      .join("");
  } else {
    const linha = curvaMonotone(xs.map((x, i) => ({ x, y: ys[i] })));
    grafico = `<path d="${linha}L${W},${H}L0,${H}Z" fill="url(#mcg-${id})" class="mc-area"/><path d="${linha}" pathLength="1" class="mc-linha" fill="none" stroke="${cor}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`;
  }
  const dados = {
    x: xs.map((x) => +((x / W) * 100).toFixed(2)),
    y: ys.map((v) => +((v / H) * 100).toFixed(2)),
    v: vals.map((v) => `${fmt(v)}${o.un ? ` ${o.un}` : ""}`),
    d: pts.map((p) => p.data),
  };
  const pctTxt = `${Math.abs(pct).toFixed(1).replace(".", ",")}%`;
  const seta =
    tend === "flat" ? "M5 12h14M12 5l7 7-7 7" : tend === "down" ? "M12 5v14M19 12l-7 7-7-7" : "M5 12l7-7 7 7M12 19V5";
  const iUlt = pts.length - 1;
  const passo = last - prev;
  const soma = (a) => a.reduce((s, x) => s + x, 0);
  return `<article class="mc pmc-dark" data-mc="${id}" style="--mc:${cor};--mc-t:${corTxt}">
    <div class="mc-area-graf">
      <div class="mc-brilho"></div><div class="mc-pontos"></div>
      <svg class="mc-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" data-mc-dados='${esc(JSON.stringify(dados))}' role="img" aria-label="${esc(o.titulo)}">
        <defs><linearGradient id="mcg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cor}" stop-opacity=".35"/><stop offset="60%" stop-color="${cor}" stop-opacity=".08"/><stop offset="100%" stop-color="${cor}" stop-opacity="0"/></linearGradient>
        <linearGradient id="mcb-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cor}" stop-opacity=".9"/><stop offset="100%" stop-color="${cor}" stop-opacity=".35"/></linearGradient></defs>
        ${grafico}
      </svg>
      <span class="mc-ponto${vista === "barras" ? " barra" : ""}" style="left:${dados.x[iUlt]}%;top:${vista === "barras" ? 100 : dados.y[iUlt]}%"></span>
      <div class="mc-tip" style="left:${dados.x[iUlt]}%;top:${Math.max(38, Math.min(70, dados.y[iUlt]))}%"><b>${esc(dados.v[iUlt])}</b><small>${esc(dados.d[iUlt])}</small></div>
    </div>
    ${head}
    <div class="mc-total">${esc(o.fmtTotal ? o.fmtTotal(tot) : fmt(tot))}<small>${esc(o.totalRot || "")}</small></div>
    <div class="mc-trend"><span class="mc-pct"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="${seta}"/></svg>${pctTxt}</span><small>${esc(o.compRot || "no período")}</small></div>
    <div class="mc-foot"><span><b style="color:var(--mc-t)">${passo >= 0 ? "+" : "−"}${esc(fmt(Math.abs(passo)))}</b> ${esc(o.rodape || "hoje")}</span>
      <span class="mc-stats"><b>${esc(fmt(Math.max(...vals)))}</b> máx · <b>${esc(fmt(Math.min(...vals)))}</b> mín · <b>${esc(fmt(Math.round(soma(vals) / vals.length)))}</b> média</span></div>
  </article>`;
}

function marcar(svg, i) {
  const c = svg.closest(".mc");
  if (!c) return;
  const d = JSON.parse(svg.dataset.mcDados);
  const n = d.x.length;
  i = Math.max(0, Math.min(n - 1, i ?? n - 1));
  const p = c.querySelector(".mc-ponto");
  const t = c.querySelector(".mc-tip");
  if (!p || !t) return;
  p.style.left = t.style.left = `${d.x[i]}%`;
  if (!p.classList.contains("barra")) p.style.top = `${d.y[i]}%`;
  t.style.top = `${Math.max(38, Math.min(70, d.y[i]))}%`;
  t.classList.toggle("dir", d.x[i] < 45);
  t.innerHTML = `<b>${d.v[i]}</b><small>${d.d[i]}</small>`;
  c.querySelectorAll(".mc-bar").forEach((b, j) => b.classList.toggle("on", j === i));
}

let delegacao = false;

export function wireMetricCards(root = document, onRebuild) {
  root.querySelectorAll(".mc-svg").forEach((svg) => marcar(svg));
  if (!delegacao) {
    delegacao = true;
    document.addEventListener("pointermove", (e) => {
      const wrap = e.target.closest?.(".mc-area-graf");
      const svg = wrap?.querySelector(".mc-svg");
      if (!svg) return;
      const r = svg.getBoundingClientRect();
      const d = JSON.parse(svg.dataset.mcDados);
      const f = ((e.clientX - r.left) / r.width) * 100;
      let best = 0;
      d.x.forEach((x, j) => {
        if (Math.abs(x - f) < Math.abs(d.x[best] - f)) best = j;
      });
      marcar(svg, best);
    });
    document.addEventListener("pointerout", (e) => {
      const a = e.target.closest?.(".mc-area-graf");
      if (a && !a.contains(e.relatedTarget)) marcar(a.querySelector(".mc-svg"));
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest?.("[data-mc-vista],[data-mc-per]");
      if (!b) return;
      if (b.dataset.mcVista) {
        const [id, v] = b.dataset.mcVista.split("|");
        MC.vista[id] = v;
      } else if (b.dataset.mcPer) {
        const [id, i] = b.dataset.mcPer.split("|");
        MC.per[id] = Number(i);
      }
      onRebuild?.();
    });
  }
}
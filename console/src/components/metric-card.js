/** Progress Metric Card — porte simplificado do metricCard em public/app.js */
const EVO_COR = {
  up: ["#10b981", "#059669"],
  down: ["#ef4444", "#dc2626"],
  flat: ["#64748b", "#475569"],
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

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function metricCard(id, o) {
  const pts = o.pts || [];
  const fmt = o.fmt || ((v) => Math.round(v).toLocaleString("pt-BR"));
  const head = `<div class="mc-head"><div class="mc-head-a"><h3>${esc(o.titulo)}</h3></div></div>`;
  if (pts.length < 2 || !pts.some((p) => p.v)) {
    return `<article class="mc" data-mc="${id}">${head}<div class="mc-vazio"><strong>${esc(o.vazioTitulo || "Sem série ainda")}</strong><span>${esc(o.vazio || "Os dados aparecem quando houver histórico.")}</span></div></article>`;
  }
  const vals = pts.map((p) => p.v);
  const last = vals[vals.length - 1];
  const prev = vals[vals.length - 2];
  const first = vals[0];
  const net = last - first;
  const pct = first ? (net / first) * 100 : last ? 100 : 0;
  const tend = Math.abs(pct) < 0.5 ? "flat" : net > 0 ? "up" : "down";
  const [cor, corTxt] = EVO_COR[tend];
  const W = 240;
  const H = 150;
  const topo = 46;
  const hi = Math.max(...vals);
  const lo = Math.min(...vals);
  const d0 = lo - (hi - lo || hi || 1) * 0.14;
  const d1 = hi + (hi - lo || hi || 1) * 0.06;
  const y = (v) => topo + ((d1 - v) / (d1 - d0 || 1)) * (H - topo);
  const xs = pts.map((_, i) => (pts.length > 1 ? 6 + (i * (W - 14)) / (pts.length - 1) : W / 2));
  const ys = vals.map(y);
  const linha = curvaMonotone(xs.map((x, i) => ({ x, y: ys[i] })));
  const grafico = `<path d="${linha}L${W},${H}L0,${H}Z" fill="url(#mcg-${id})" class="mc-area"/><path d="${linha}" pathLength="1" class="mc-linha" fill="none" stroke="${cor}" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`;
  const dados = {
    x: xs.map((x) => +((x / W) * 100).toFixed(2)),
    y: ys.map((v) => +((v / H) * 100).toFixed(2)),
    v: vals.map((v) => fmt(v)),
    d: pts.map((p) => p.data),
  };
  const pctTxt = `${Math.abs(pct).toFixed(1).replace(".", ",")}%`;
  const seta = tend === "flat" ? "M5 12h14M12 5l7 7-7 7" : tend === "down" ? "M12 5v14M19 12l-7 7-7-7" : "M5 12l7-7 7 7M12 19V5";
  const iUlt = pts.length - 1;
  const passo = last - prev;
  return `<article class="mc" data-mc="${id}" style="--mc:${cor};--mc-t:${corTxt}">
    <div class="mc-area-graf">
      <div class="mc-brilho"></div><div class="mc-pontos"></div>
      <svg class="mc-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" data-mc-dados='${esc(JSON.stringify(dados))}' role="img" aria-label="${esc(o.titulo)}">
        <defs><linearGradient id="mcg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cor}" stop-opacity=".3"/><stop offset="60%" stop-color="${cor}" stop-opacity=".07"/><stop offset="100%" stop-color="${cor}" stop-opacity="0"/></linearGradient></defs>
        ${grafico}
      </svg>
      <span class="mc-ponto" style="left:${dados.x[iUlt]}%;top:${dados.y[iUlt]}%"></span>
      <div class="mc-tip" style="left:${dados.x[iUlt]}%;top:${Math.max(38, Math.min(70, dados.y[iUlt]))}%"><b>${esc(dados.v[iUlt])}</b><small>${esc(dados.d[iUlt])}</small></div>
    </div>
    ${head}
    <div class="mc-total">${esc(fmt(o.total ?? last))}<small>${esc(o.totalRot || "")}</small></div>
    <div class="mc-trend"><span class="mc-pct"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="${seta}"/></svg>${pctTxt}</span><small>${esc(o.compRot || "no período")}</small></div>
    <div class="mc-foot"><span><b style="color:var(--mc-t)">${passo >= 0 ? "+" : "−"}${esc(fmt(Math.abs(passo)))}</b> ${esc(o.rodape || "no último ponto")}</span></div>
  </article>`;
}

export function wireMetricCards(root = document) {
  root.querySelectorAll(".mc-svg").forEach((svg) => {
    const dados = JSON.parse(svg.dataset.mcDados);
    const marcar = (i) => {
      const c = svg.closest(".mc");
      const p = c.querySelector(".mc-ponto");
      const t = c.querySelector(".mc-tip");
      const n = dados.x.length;
      i = Math.max(0, Math.min(n - 1, i ?? n - 1));
      p.style.left = t.style.left = `${dados.x[i]}%`;
      p.style.top = `${dados.y[i]}%`;
      t.style.top = `${Math.max(38, Math.min(70, dados.y[i]))}%`;
      t.innerHTML = `<b>${dados.v[i]}</b><small>${dados.d[i]}</small>`;
    };
    marcar(dados.x.length - 1);
    svg.closest(".mc-area-graf")?.addEventListener("pointermove", (e) => {
      const r = svg.getBoundingClientRect();
      const f = ((e.clientX - r.left) / r.width) * 100;
      let best = 0;
      dados.x.forEach((x, j) => {
        if (Math.abs(x - f) < Math.abs(dados.x[best] - f)) best = j;
      });
      marcar(best);
    });
  });
}
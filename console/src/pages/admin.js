import { sb } from "../auth.js";
import { metricCard, wireMetricCards } from "../components/metric-card.js";

function semanasPlaceholder(base, n = 8) {
  const hoje = new Date();
  const pts = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(hoje);
    d.setDate(d.getDate() - i * 7);
    const rot = d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
    const v = Math.round(base * (0.7 + Math.random() * 0.5) + i * (base * 0.02));
    pts.push({ v, data: rot });
  }
  pts[pts.length - 1].v = base;
  return pts;
}

export async function renderAdminHome() {
  let m = { cadastros: 0, cadastros_30d: 0, ativados: 0, segundo_treino: 0, coach_pendentes: 0 };
  try {
    const { data, error } = await sb.rpc("admin_console_metricas");
    if (!error && data) m = { ...m, ...data };
  } catch {
    /* migration ainda não aplicada */
  }
  const cards = [
    metricCard("cad", {
      titulo: "Cadastros",
      total: m.cadastros,
      totalRot: "contas",
      pts: semanasPlaceholder(m.cadastros_30d || m.cadastros || 10),
      compRot: "últimas semanas",
      rodape: "última semana",
    }),
    metricCard("ativ", {
      titulo: "Ativados",
      total: m.ativados,
      totalRot: "com 1º treino",
      pts: semanasPlaceholder(m.ativados || 5),
      compRot: "tendência",
    }),
    metricCard("coach", {
      titulo: "Solicitações coach",
      total: m.coach_pendentes,
      totalRot: "pendentes",
      pts: semanasPlaceholder(m.coach_pendentes || 0),
      vazio: "Nenhuma solicitação pendente.",
      vazioTitulo: m.coach_pendentes ? undefined : "Fila vazia",
    }),
  ];
  return `<div class="page">
    <header class="page-head"><h1>Visão geral</h1><p>Métricas de produto (resumo M0).</p></header>
    <div class="mc-grid">${cards.join("")}</div>
  </div>`;
}

export function renderAdminPlaceholder(titulo) {
  return `<div class="page"><header class="page-head"><h1>${titulo}</h1><p>Em breve no M1.</p></header></div>`;
}

export function afterAdminPaint() {
  wireMetricCards();
}
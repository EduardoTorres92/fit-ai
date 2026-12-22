import { sb } from "../auth.js";
import { metricCard, wireMetricCards } from "../components/metric-card.js";

/* Visão geral do admin com dados reais (RPC admin_console_painel): séries semanais, funil de ativação,
   retenção e uso dos últimos 7 dias. Antes as linhas eram sorteadas; agora vêm do banco. */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "—");
const rotSemana = (ini) => new Date(`${ini}T12:00:00`).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

export async function carregarPainel() {
  const { data, error } = await sb.rpc("admin_console_painel");
  if (error) throw error;
  return data;
}

export function painelHtml(p) {
  // Começa na primeira semana com movimento (as semanas zeradas de antes do lançamento distorcem a tendência)
  const todas = p.semanas || [], i0 = todas.findIndex((s) => s.cadastros || s.ativos || s.treinos);
  const S = i0 > 0 ? todas.slice(Math.min(i0, todas.length - 2)) : todas;
  const desde = S.length ? `desde ${rotSemana(S[0].ini)}` : "em 8 semanas";
  const serie = (k) => S.map((s) => ({ v: s[k] || 0, data: `semana de ${rotSemana(s.ini)}` }));
  const atual = (k) => (S.length ? S[S.length - 1][k] || 0 : 0);
  const F = p.funil || {}, R = p.retencao || {}, U = p.uso_7d || {};
  const cards = [
    metricCard("ativos", { titulo: "Pessoas ativas", total: atual("ativos"), totalRot: "nesta semana", pts: serie("ativos"), compRot: desde, rodape: "contra a semana passada" }),
    metricCard("treinos", { titulo: "Treinos", total: atual("treinos"), totalRot: "nesta semana", pts: serie("treinos"), compRot: desde, rodape: "contra a semana passada" }),
    metricCard("cad", { titulo: "Cadastros", total: atual("cadastros"), totalRot: "nesta semana", pts: serie("cadastros"), compRot: desde, rodape: "contra a semana passada" }),
  ];
  const etapas = [
    ["Cadastros", F.cadastros],
    ["Terminaram o quiz", F.quiz_fim],
    ["Fizeram o 1º treino", F.treino_1],
    ["1º treino em até 1 dia", F.treino_1_d1],
    ["Fizeram 3 treinos ou mais", F.treinos_3],
  ];
  const topo = Math.max(1, F.cadastros || 0);
  const funil = etapas.map(([rot, n]) => `<div class="fn-linha"><span class="fn-rot">${esc(rot)}</span>
      <span class="fn-barra"><i style="width:${Math.round(((n || 0) / topo) * 100)}%"></i></span>
      <b>${n ?? 0}</b><small>${pct(n || 0, F.cadastros || 0)}</small></div>`).join("");
  const kpi = (rot, v, sub) => `<div class="kp"><small>${esc(rot)}</small><b>${esc(v)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</div>`;
  return `
    <div class="mc-grid">${cards.join("")}</div>
    <section class="painel-sec">
      <h2>Funil de ativação</h2>
      <p class="painel-sub">Desde o início. O quiz só é registrado a partir de 26/11/2026, por isso pode aparecer menor que o 1º treino.</p>
      <div class="fn">${funil}</div>
    </section>
    <section class="painel-sec">
      <h2>Últimos 7 dias</h2>
      <div class="kp-grid">
        ${kpi("Abriram o app", U.abriram ?? 0)}
        ${kpi("Treinaram", U.treinaram ?? 0)}
        ${kpi("Usaram o Sensei", U.coach_pessoas ?? 0)}
        ${kpi("Fizeram missões", U.missoes_pessoas ?? 0)}
        ${kpi("Voltaram após 7 dias", pct(R.ret_d7 || 0, R.base_d7 || 0), `${R.ret_d7 ?? 0} de ${R.base_d7 ?? 0} com conta há 7+ dias`)}
        ${kpi("Solicitações de coach", p.coach_pendentes ?? 0, "pendentes")}
      </div>
    </section>
    ${p.pro ? `<section class="painel-sec">
      <h2>Nexus Quest Pro</h2>
      <p class="painel-sub">Ainda sem cobrança: mede o interesse. O Pro é liberado à mão em Usuários.</p>
      <div class="kp-grid">
        ${kpi("Viram a tela do Pro", p.pro.viram ?? 0)}
        ${kpi("Entraram na lista", p.pro.querem ?? 0, pct(p.pro.querem || 0, p.pro.viram || 0) + " de quem viu")}
        ${kpi("Bateram o limite", p.pro.limite_7d ?? 0, "nos últimos 7 dias")}
        ${kpi("Pro ativos", p.pro.assinantes ?? 0)}
      </div>
    </section>` : ""}`;
}

const ROT_CENSO = { objetivo: "Objetivo", local: "Local de treino", rotina: "Rotina declarada", sexo: "Sexo", trilha: "Mestre principal", nivel: "Nível do teste" };
const VAL_CENSO = { massa: "Ganhar massa", gordura: "Perder gordura", forca: "Ganhar força", saude: "Condicionamento e saúde", correr: "Correr", wod: "Melhorar no WOD",
  casa: "Casa sem equipamento", "casa-equipamentos": "Casa com equipamentos", academia: "Academia", box: "Box", rua: "Ar livre", praca: "Praça",
  m: "Homem", f: "Mulher", calistenia: "Mei · Calistenia", hibrido: "Takeshi · Híbrido", academia2: "Orion", insanos: "Kenji · HIIT", corrida: "Zion e Kaya", cross: "Freya · CrossFit",
  ombro: "Ombro", "cotovelo-punho": "Cotovelo/punho", lombar: "Lombar/costas", "quadril-joelho": "Quadril/joelho", "tornozelo-pe": "Tornozelo/pé", outra: "Outra" };
export function censoHtml(c) {
  if (!c) return "";
  const dist = Object.entries(c.distribuicoes || {}).map(([campo, itens]) => `
      <div class="kp"><small>${esc(ROT_CENSO[campo] || campo)}</small>${(itens || []).map((i) => `<span>${esc(VAL_CENSO[i.valor] || i.valor)}: <b>${i.n}</b></span>`).join("")}</div>`).join("");
  const med = c.medias || {}, saude = c.saude || {};
  const media = (rot, v, n, un) => v == null ? "" : `<div class="kp"><small>${rot}</small><b>${String(v).replace(".", ",")} ${un}</b><span>média de ${n} pessoas</span></div>`;
  return `<section class="painel-sec">
      <h2>Censo de usuários</h2>
      <p class="painel-sub">Agregado e anonimizado (LGPD): grupos com menos de 5 pessoas não aparecem, médias só com 5+ respostas e nenhum dado individual é listado. Total: <b>${c.total_usuarios ?? 0}</b> usuários, <b>${c.com_quiz ?? 0}</b> com quiz.</p>
      <div class="kp-grid">${dist}
        ${media("Idade média", med.idade, med.idade_n, "anos")}
        ${media("Peso médio", med.peso, med.peso_n, "kg")}
        ${media("Altura média", med.altura, med.altura_n, "cm")}
        ${saude.relataram_dor == null ? "" : `<div class="kp"><small>Relataram dor/lesão no quiz</small><b>${saude.relataram_dor}</b>${(saude.regioes || []).map((i) => `<span>${esc(VAL_CENSO[i.valor] || i.valor)}: <b>${i.n}</b></span>`).join("")}</div>`}
      </div>
    </section>`;
}

export async function renderAdminHome() {
  let corpo, dados, censo = null;
  try {
    dados = await carregarPainel();
    const { data } = await sb.rpc("admin_console_censo");
    censo = data || null; // migration ainda não aplicada: painel segue sem o censo
  } catch (e) {
    corpo = `<div class="placeholder-card"><strong>Não consegui carregar as métricas.</strong><p>Confira se a migration <code>20261206_painel_metricas.sql</code> foi aplicada no Supabase. (${esc(e?.message || e)})</p></div>`;
  }
  if (dados) corpo = painelHtml(dados) + censoHtml(censo);
  return `<div class="page">
    <header class="page-head"><h1>Visão geral</h1><p>Dados reais do app: semanas de segunda a domingo, horário de Brasília.</p></header>
    ${corpo}
  </div>`;
}

export function renderAdminPlaceholder(titulo) {
  return `<div class="page"><header class="page-head"><h1>${titulo}</h1><p>Em breve no M1.</p></header></div>`;
}

export function afterAdminPaint() {
  wireMetricCards();
}

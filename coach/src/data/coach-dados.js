/* Dados reais da área do coach: a equipe é a guilda Assa Abloy (grupos/membros/perfis/treinos/desafios no Supabase).
   O coach é quem está logado e fica fora da lista de alunos; as contas coletivas (carta Together We Are) incluem todo mundo. */
import { sb, getUser } from "../auth.js";

export const EQUIPE_NOME = "Assa Abloy";
export const MIN_ATIVOS = 20;
export const ATIVO_DIAS = 30;
export const MEDIDAS = { feito: "Só cumprir", reps: "Repetições (mais é melhor)", tempo: "Tempo para completar (menor é melhor)", duracao: "Tempo aguentando (mais é melhor)" };

const pad = (n) => String(n).padStart(2, "0");
export const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const hojeKey = () => keyOf(new Date());
export const addDias = (k, n) => { const d = new Date(`${k}T12:00:00`); d.setDate(d.getDate() + n); return keyOf(d); };
export const segundaDe = (k) => { const d = new Date(`${k}T12:00:00`); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return keyOf(d); };
const diasEntre = (a, b) => Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 864e5);

const CORES = ["#2b54ff", "#7c3aed", "#059669", "#dc2626", "#d97706", "#0891b2", "#be185d", "#4f46e5", "#65a30d", "#0f766e"];
const corDe = (id) => CORES[[...String(id)].reduce((s, c) => s + c.charCodeAt(0), 0) % CORES.length];

const PROG = { coach: "Plano do coach", corrida: "Corrida", recruta: "Desafio de 7 dias", cf: "CrossFit", hiper: "Academia", calistenia: "Calistenia", c21: "Calistenia", xt: "Insanity", run: "Corrida" };
export const progNome = (p) => PROG[p] || (/^livre-/.test(p) ? `Livre · ${p.slice(6)}` : /^extra-/.test(p) ? "Treino extra" : p || "Treino");

// Supabase devolve no máximo 1000 linhas por consulta: pagina até acabar
async function todas(q) {
  const out = [];
  for (let i = 0; i < 20; i++) {
    const { data, error } = await q().range(i * 1000, i * 1000 + 999);
    if (error) throw error;
    out.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return out;
}

const ehAssa = (g) => String(g?.nome || "").toLowerCase().replace(/\s+/g, " ").includes("assa abloy");

function montarAluno(p, rows, membro, metaGrupo, hoje) {
  const feitos = rows.filter((r) => r.concluido !== false).sort((a, b) => (a.data < b.data ? 1 : -1));
  const dias = new Set(feitos.map((r) => r.data));
  const seg = segundaDe(hoje), cfg = p?.config || {};
  const naSemana = (ini) => feitos.filter((r) => r.data >= ini && r.data <= addDias(ini, 6)).length;
  let sequencia = 0;
  for (let k = dias.has(hoje) ? hoje : addDias(hoje, -1); dias.has(k); k = addDias(k, -1)) sequencia++;
  const meta = Math.max(1, Number(cfg.meta) || Number(metaGrupo) || 3);
  const semanas = Array.from({ length: 8 }, (_, i) => naSemana(addDias(seg, -7 * (7 - i))));
  const ultimo = feitos[0]?.data || null;
  const a = {
    id: p?.id || membro.usuario_id,
    nome: String(p?.nome || "Atleta").trim() || "Atleta",
    foto: p?.foto_url || null,
    cor: corDe(p?.id || membro.usuario_id),
    entrou: membro.entrou_em ? keyOf(new Date(membro.entrou_em)) : null,
    nivel: Number(cfg.nivel_xp) || 1,
    xp: Math.round(Number(cfg.xp) || 0),
    metaSemanal: meta,
    treinos: feitos,
    ultimoTreino: ultimo,
    treinos7d: naSemana(seg),
    treinos30d: feitos.filter((r) => r.data > addDias(hoje, -30)).length,
    ativo: !!ultimo && ultimo > addDias(hoje, -ATIVO_DIAS),
    sequencia,
    serieSemanas: semanas,
  };
  a.alertas = alertasDe(a, hoje);
  return a;
}

// Alertas a partir dos treinos registrados (semanas completas = as anteriores à atual)
function alertasDe(a, hoje) {
  const out = [], s = a.serieSemanas, ant = s[6], sem = (n) => (n === 1 ? "1 treino" : `${n} treinos`);
  const parado = a.ultimoTreino ? diasEntre(a.ultimoTreino, hoje) : null;
  if (parado == null) out.push({ tipo: "sem_treino_7d", severidade: "alta", msg: "Ainda não registrou nenhum treino nos últimos 90 dias." });
  else if (parado >= 7) out.push({ tipo: "sem_treino_7d", severidade: "alta", msg: `Nenhum treino registrado nos últimos ${parado} dias.` });
  const antes = (s[2] + s[3] + s[4]) / 3, agora = (s[5] + s[6]) / 2;
  if (antes >= 2 && agora <= antes / 2) out.push({ tipo: "queda_frequencia", severidade: "media", msg: `Caiu de ${antes.toFixed(1).replace(".", ",")} para ${agora.toFixed(1).replace(".", ",")} treinos por semana.` });
  if (parado != null && parado < 7 && ant < a.metaSemanal) out.push({ tipo: "meta_nao_atingida", severidade: "baixa", msg: `Semana passada: ${sem(ant)} de ${a.metaSemanal} na meta.` });
  if (a.treinos7d >= a.metaSemanal) out.push({ tipo: "meta_batida", severidade: "info", msg: `Já bateu a meta desta semana: ${sem(a.treinos7d)} de ${a.metaSemanal}.` });
  return out;
}

let cache = null, carregando = null;
export function equipeEmCache() { return cache; }

export async function carregarEquipe(forcar = false) {
  if (!forcar && cache && Date.now() - cache.em < 60000) return cache;
  if (carregando) return carregando;
  carregando = (async () => {
    const uid = (await getUser())?.id, hoje = hojeKey();
    const { data: gs, error } = await sb.from("grupos").select("id, nome, codigo, meta_semanal, dono, criado_em").order("criado_em");
    if (error) throw error;
    const grupo = (gs || []).find(ehAssa) || null;
    if (!grupo) return (cache = { em: Date.now(), uid, grupo: null, membros: [], alunos: [], desafios: [], feitos: [] });
    const ms = await todas(() => sb.from("membros").select("usuario_id, entrou_em").eq("grupo_id", grupo.id));
    const ids = ms.map((m) => m.usuario_id);
    const desde = addDias(hoje, -91);
    const [pf, tr, ds] = await Promise.all([
      ids.length ? todas(() => sb.from("perfis").select("id, nome, foto_url, config").in("id", ids)) : [],
      ids.length ? todas(() => sb.from("treinos").select("usuario_id, data, programa, titulo, minutos, concluido").in("usuario_id", ids).gte("data", desde)) : [],
      sb.from("desafios").select("id, semana, titulo, descricao, medida, prazo, criado_por, criado_em").eq("grupo_id", grupo.id).gte("semana", addDias(segundaDe(hoje), -7 * 11)).order("semana", { ascending: false }).then(({ data, error: e }) => { if (e) throw e; return data || []; }),
    ]);
    const dids = ds.map((d) => d.id);
    const fs = dids.length ? await todas(() => sb.from("desafio_feitos").select("desafio_id, usuario_id, feito_em").in("desafio_id", dids)) : [];
    const porId = Object.fromEntries(pf.map((p) => [p.id, p])), rowsDe = {};
    tr.forEach((r) => (rowsDe[r.usuario_id] ||= []).push(r));
    const membros = ms.map((m) => montarAluno(porId[m.usuario_id], rowsDe[m.usuario_id] || [], m, grupo.meta_semanal, hoje));
    const alunos = membros.filter((a) => a.id !== uid).sort((a, b) => b.xp - a.xp);
    return (cache = { em: Date.now(), uid, grupo, membros, alunos, desafios: ds, feitos: fs });
  })().finally(() => { carregando = null; });
  return carregando;
}

export const alunoDe = (eq, id) => eq?.alunos.find((a) => a.id === id) || null;

export function alertasAtencao(eq) {
  const prio = { alta: 0, media: 1, baixa: 2, info: 3 };
  return eq.alunos.flatMap((a) => a.alertas.map((al) => ({ ...al, aluno: a })))
    .sort((x, y) => (prio[x.severidade] ?? 9) - (prio[y.severidade] ?? 9));
}

// Percentual de variação; null quando não há base para comparar
const delta = (agora, antes) => (antes > 0 ? Math.round(((agora - antes) / antes) * 100) : null);

export function kpisDashboard(eq) {
  const hoje = hojeKey(), al = eq.alunos, n = al.length;
  const entre = (a, ini, fim) => a.treinos.filter((r) => r.data > ini && r.data <= fim).length;
  const t30 = al.reduce((s, a) => s + entre(a, addDias(hoje, -30), hoje), 0), t30a = al.reduce((s, a) => s + entre(a, addDias(hoje, -60), addDias(hoje, -30)), 0);
  const eng = (ini, fim) => (n ? Math.round((al.filter((a) => entre(a, ini, fim) > 0).length / n) * 100) : 0);
  const e7 = eng(addDias(hoje, -7), hoje), e7a = eng(addDias(hoje, -14), addDias(hoje, -7));
  return {
    total: n,
    ativos: al.filter((a) => a.ativo).length,
    xpTotal: al.reduce((s, a) => s + a.xp, 0),
    treinos30: t30, deltaTreinos: delta(t30, t30a),
    engajamento: e7, deltaEng: e7a > 0 ? e7 - e7a : null,
    metaOk: al.filter((a) => a.treinos7d >= a.metaSemanal).length,
  };
}

// Séries do gráfico: treinos registrados e atletas que treinaram, por dia (7d e 30d) ou por semana (90d)
export function serieEquipe(eq, periodo = "7d") {
  const hoje = hojeKey(), rows = eq.alunos.flatMap((a) => a.treinos.map((r) => ({ ...r, uid: a.id })));
  const SEM = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const baldes = periodo === "90d"
    ? Array.from({ length: 13 }, (_, i) => { const ini = addDias(segundaDe(hoje), -7 * (12 - i)); return { ini, fim: addDias(ini, 6), rot: `${ini.slice(8)}/${ini.slice(5, 7)}` }; })
    : Array.from({ length: periodo === "30d" ? 30 : 7 }, (_, i) => { const k = addDias(hoje, -((periodo === "30d" ? 30 : 7) - 1 - i)); return { ini: k, fim: k, rot: periodo === "30d" ? `${k.slice(8)}/${k.slice(5, 7)}` : SEM[new Date(`${k}T12:00:00`).getDay()] }; });
  const pts = baldes.map((b) => { const r = rows.filter((x) => x.data >= b.ini && x.data <= b.fim); return { rot: b.rot, treinos: r.length, atletas: new Set(r.map((x) => x.uid)).size }; });
  return [
    { nome: "Treinos", cor: "#62aaff", area: true, pts: pts.map((p) => ({ rot: p.rot, v: p.treinos })) },
    { nome: "Atletas que treinaram", cor: "#ffd36f", pts: pts.map((p) => ({ rot: p.rot, v: p.atletas })) },
  ];
}

// Carta coletiva Together We Are: mais da metade dos ativos no nível 10, com pelo menos 20 ativos (coach incluído)
export function cartaTogether(eq) {
  const ativos = eq.membros.filter((a) => a.ativo), ok = ativos.filter((a) => a.nivel >= 10).length;
  const precisa = Math.max(Math.floor(ativos.length / 2) + 1, Math.floor(MIN_ATIVOS / 2) + 1);
  return { ativos: ativos.length, ok, precisa, batida: ativos.length >= MIN_ATIVOS && ok >= Math.floor(ativos.length / 2) + 1 };
}

export const desafioDaSemana = (eq) => eq.desafios.find((d) => d.semana === segundaDe(hojeKey())) || null;
export const feitosDe = (eq, d) => eq.feitos.filter((f) => f.desafio_id === d.id && eq.alunos.some((a) => a.id === f.usuario_id)).length;

export async function criarDesafio(eq, { titulo, descricao, medida, prazo }) {
  const semana = segundaDe(hojeKey());
  const { error } = await sb.from("desafios").insert({ grupo_id: eq.grupo.id, semana, titulo, descricao, link: null, medida: MEDIDAS[medida] ? medida : "feito", prazo, criado_por: eq.uid });
  if (error) throw error;
  await carregarEquipe(true);
}

export async function atualizarMeta(eq, n) {
  const { error } = await sb.from("grupos").update({ meta_semanal: n }).eq("id", eq.grupo.id);
  if (error) throw error;
  await carregarEquipe(true);
}

// Vídeos do coach: viram posts no mural da equipe (o app mostra o botão para assistir)
export async function postarVideo(eq, { titulo, url }) {
  const { error } = await sb.from("posts").insert({ grupo_id: eq.grupo.id, usuario_id: eq.uid, texto: `🎬 ${titulo}`, foto: null, treino: { coach: "video", url } });
  if (error) throw error;
}

export async function videosPostados(eq) {
  const { data, error } = await sb.from("posts").select("id, texto, treino, criado_em").eq("grupo_id", eq.grupo.id).eq("usuario_id", eq.uid).eq("treino->>coach", "video").order("criado_em", { ascending: false }).limit(30);
  if (error) throw error;
  return data || [];
}

/* Planos de treino (tabela planos_coach): o coach monta o plano semanal de cada aluno e o app mostra como
   o programa "Plano do coach". dados = { nome, divisao, resumo, progressao, dias: [{ dia, titulo, foco, exercicios: [{ id, series, reps, carga?, descanso, obs? }] }] } */
export const DIAS_SEMANA = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

// Catálogo do app (academia.js e calistenia21.js, servidos na raiz do site): carrega uma vez como script
let catalogo = null;
const script = (src) => new Promise((ok, erro) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => erro(new Error(`catálogo ${src}`)); document.head.appendChild(s); });
export function carregarCatalogo() {
  return (catalogo ||= (async () => {
    if (!window.FITAI_ACADEMIA) await script("/academia.js");
    if (!window.FITAI_CAL21) await script("/calistenia21.js");
    const cal = (window.FITAI_CAL21 || []).map((e) => ({ ...e, cat: "cal" })), ids = new Set(cal.map((e) => e.id));
    const lista = [...(window.FITAI_ACADEMIA || []).filter((e) => !ids.has(e.id)).map((e) => ({ ...e, cat: "ac" })), ...cal];
    return { lista, porId: Object.fromEntries(lista.map((e) => [e.id, e])) };
  })().catch((e) => { catalogo = null; throw e; }));
}
export const temPeso = (e) => ["barra", "halter", "maquina", "polia"].includes(e?.equip) && e?.cat !== "cal";

export async function planosDaEquipe(eq) {
  const { data, error } = await sb.from("planos_coach").select("id, coach_id, aluno_id, nome, dados, ativo, criado_em, atualizado_em").eq("grupo_id", eq.grupo.id).eq("ativo", true);
  if (error) throw error;
  return Object.fromEntries((data || []).map((p) => [p.aluno_id, p]));
}

export async function planoDe(alunoId) {
  const { data, error } = await sb.from("planos_coach").select("id, coach_id, aluno_id, nome, dados, ativo, criado_em, atualizado_em").eq("aluno_id", alunoId).eq("ativo", true).maybeSingle();
  if (error) throw error;
  return data;
}

const limparPlano = (p) => ({
  nome: String(p.nome || "Plano do coach").trim().slice(0, 60) || "Plano do coach",
  divisao: String(p.divisao || "").slice(0, 30), resumo: String(p.resumo || "").slice(0, 400), progressao: String(p.progressao || "").slice(0, 300),
  dias: (p.dias || []).filter((d) => d.exercicios?.length).sort((a, b) => a.dia - b.dia).map((d) => ({
    dia: d.dia, titulo: String(d.titulo || `Treino de ${DIAS_SEMANA[d.dia]}`).slice(0, 60), foco: String(d.foco || "").slice(0, 20),
    exercicios: d.exercicios.slice(0, 12).map((e) => ({
      id: e.id, series: Math.min(10, Math.max(1, Math.round(Number(e.series) || 3))), reps: String(e.reps || "10").slice(0, 20),
      descanso: Math.min(600, Math.max(0, Math.round(Number(e.descanso) || 0))),
      ...(Number(e.carga) > 0 ? { carga: Math.min(500, Math.round(Number(e.carga) * 2) / 2) } : {}),
      ...(String(e.obs || "").trim() ? { obs: String(e.obs).trim().slice(0, 160) } : {}),
    })),
  })),
});

// Edita o plano ativo do mesmo coach; senão arquiva o ativo (de quem for) e cria um novo
export async function salvarPlano(eq, alunoId, plano, atual) {
  const dados = limparPlano(plano);
  if (!dados.dias.length) throw new Error("vazio");
  if (atual?.id && atual.coach_id === eq.uid) {
    const { error } = await sb.from("planos_coach").update({ nome: dados.nome, dados }).eq("id", atual.id);
    if (error) throw error;
    return;
  }
  if (atual?.id) { const { error } = await sb.rpc("coach_arquivar_plano", { p_aluno: alunoId, p_grupo: eq.grupo.id }); if (error) throw error; }
  const { error } = await sb.from("planos_coach").insert({ coach_id: eq.uid, aluno_id: alunoId, grupo_id: eq.grupo.id, nome: dados.nome, dados });
  if (error) throw error;
}

export async function arquivarPlano(eq, alunoId) {
  const { error } = await sb.rpc("coach_arquivar_plano", { p_aluno: alunoId, p_grupo: eq.grupo.id });
  if (error) throw error;
}

// Última série registrada de cada exercício (carga e repetições), de qualquer programa com registro por série
export async function ultimasCargas(alunoId) {
  const { data, error } = await sb.from("treinos").select("data, programa, detalhes").eq("usuario_id", alunoId).not("detalhes", "is", null).order("data", { ascending: false }).limit(60);
  if (error) throw error;
  const out = {};
  for (const t of data || []) for (const [id, sets] of Object.entries(t.detalhes?.sets || {})) {
    if (out[id] || !Array.isArray(sets)) continue;
    const ok = sets.filter((s) => s && (Number(s.kg) > 0 || Number(s.r) > 0));
    if (!ok.length) continue;
    const kg = Math.max(0, ...ok.map((s) => Number(s.kg) || 0));
    out[id] = { data: t.data, kg, reps: ok.map((s) => Number(s.r) || 0).join("/"), series: ok.length };
  }
  return out;
}

// Rascunho pela IA (/api/hiper, programa coach); conta no limite diário do coach
export async function gerarPlanoIA(perfil) {
  const token = (await sb.auth.getSession()).data.session?.access_token;
  const r = await fetch("/api/hiper", { method: "POST", headers: { "content-type": "application/json", ...(token ? { authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ programa: "coach", acao: "plano", perfil }) });
  const j = await r.json().catch(() => ({ erro: "ia" }));
  if (j.erro || !j.plano) throw new Error(j.erro || "ia");
  return j;
}

// Notas privadas do coach sobre cada atleta (ficam neste navegador)
const NOTAS = "fitai-coach-notas-v1";
const lerNotas = () => { try { return JSON.parse(localStorage.getItem(NOTAS) || "{}") || {}; } catch { return {}; } };
export const notaDe = (id) => lerNotas()[id] || "";
export function salvarNota(id, texto) {
  const n = lerNotas(); if (texto) n[id] = texto; else delete n[id];
  try { localStorage.setItem(NOTAS, JSON.stringify(n)); } catch {}
}

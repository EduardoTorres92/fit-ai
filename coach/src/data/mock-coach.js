/* Dados simulados da área coach — substituível por RPC no futuro */

const HOJE = "2026-12-08";
const diasAtras = (n) => {
  const d = new Date(`${HOJE}T12:00:00`);
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

const SERIE_8 = [3, 4, 3, 5, 4, 3, 4, 5];

const ALUNOS_BASE = [
  {
    id: "ana",
    nome: "Ana Costa",
    email: "ana@exemplo.com",
    plano: "pro",
    cor: "#2b54ff",
    metaSemanal: 4,
    sequencia: 12,
    ultimoTreino: diasAtras(1),
    treinos7d: 3,
    treinos30d: 11,
    serieSemanas: [4, 4, 3, 4, 4, 3, 4, 4],
    notaCoach: "Foco em amplitude no agachamento.",
    prs: [{ mov: "Agachamento", val: "80 kg × 6" }, { mov: "Corrida 5 km", val: "28:40" }],
    treinosRecentes: [
      { dia: diasAtras(1), prog: "Hipertrofia", titulo: "Lower A", min: 52 },
      { dia: diasAtras(3), prog: "Hipertrofia", titulo: "Upper B", min: 48 },
      { dia: diasAtras(5), prog: "Corrida", titulo: "Rodagem leve", min: 35 },
    ],
  },
  {
    id: "bruno",
    nome: "Bruno Silva",
    email: "bruno@exemplo.com",
    plano: "gratis",
    cor: "#7c3aed",
    metaSemanal: 3,
    sequencia: 0,
    ultimoTreino: diasAtras(9),
    treinos7d: 0,
    treinos30d: 2,
    serieSemanas: [2, 1, 0, 1, 0, 0, 0, 1],
    notaCoach: "",
    prs: [{ mov: "Supino", val: "60 kg × 8" }],
    treinosRecentes: [{ dia: diasAtras(9), prog: "Hipertrofia", titulo: "Push", min: 40 }],
  },
  {
    id: "carla",
    nome: "Carla Mendes",
    email: "carla@exemplo.com",
    plano: "pro",
    cor: "#059669",
    metaSemanal: 4,
    sequencia: 5,
    ultimoTreino: diasAtras(2),
    treinos7d: 2,
    treinos30d: 9,
    serieSemanas: [3, 4, 3, 2, 3, 3, 2, 3],
    notaCoach: "Volume ok; cuidado com joelho no salto.",
    prs: [{ mov: "Barra fixa", val: "8 reps" }],
    treinosRecentes: [
      { dia: diasAtras(2), prog: "Calistenia", titulo: "Circuito 12", min: 44 },
      { dia: diasAtras(4), prog: "Calistenia", titulo: "Circuito 11", min: 42 },
    ],
  },
  {
    id: "diego",
    nome: "Diego Rocha",
    email: "diego@exemplo.com",
    plano: "gratis",
    cor: "#dc2626",
    metaSemanal: 3,
    sequencia: 8,
    ultimoTreino: diasAtras(1),
    treinos7d: 4,
    treinos30d: 14,
    serieSemanas: [3, 3, 4, 4, 4, 3, 4, 4],
    notaCoach: "Subir carga no terra com técnica estável.",
    prs: [
      { mov: "Levantamento terra", val: "140 kg × 3", novo: true },
      { mov: "WOD Fran", val: "4:12 RX" },
    ],
    treinosRecentes: [
      { dia: diasAtras(1), prog: "CrossFit", titulo: "WOD — For Time", min: 18 },
      { dia: diasAtras(2), prog: "Hipertrofia", titulo: "Posterior", min: 55 },
    ],
  },
  {
    id: "elisa",
    nome: "Elisa Ferreira",
    email: "elisa@exemplo.com",
    plano: "pro",
    cor: "#d97706",
    metaSemanal: 4,
    sequencia: 3,
    ultimoTreino: diasAtras(3),
    treinos7d: 2,
    treinos30d: 7,
    serieSemanas: [4, 4, 4, 3, 2, 2, 2, 2],
    notaCoach: "Planejamento em revisão — reduzir 1 dia até recuperar sono.",
    prs: [],
    treinosRecentes: [{ dia: diasAtras(3), prog: "Corrida", titulo: "Intervalados", min: 38 }],
  },
  {
    id: "felipe",
    nome: "Felipe Nunes",
    email: "felipe@exemplo.com",
    plano: "gratis",
    cor: "#0891b2",
    metaSemanal: 3,
    sequencia: 6,
    ultimoTreino: diasAtras(4),
    treinos7d: 1,
    treinos30d: 6,
    serieSemanas: [3, 3, 2, 2, 1, 1, 1, 1],
    notaCoach: "",
    prs: [{ mov: "Flexão", val: "30 reps" }],
    treinosRecentes: [{ dia: diasAtras(4), prog: "Mestre Ronin", titulo: "Ficha 4", min: 32 }],
  },
  {
    id: "gabi",
    nome: "Gabriela Lima",
    email: "gabi@exemplo.com",
    plano: "pro",
    cor: "#be185d",
    metaSemanal: 5,
    sequencia: 21,
    ultimoTreino: diasAtras(0),
    treinos7d: 5,
    treinos30d: 18,
    serieSemanas: [5, 5, 4, 5, 5, 4, 5, 5],
    notaCoach: "Atleta referência do clã.",
    prs: [{ mov: "Agachamento", val: "95 kg × 5", novo: true }],
    treinosRecentes: [
      { dia: diasAtras(0), prog: "Hipertrofia", titulo: "Leg day", min: 58 },
      { dia: diasAtras(1), prog: "Hipertrofia", titulo: "Pull", min: 50 },
    ],
  },
  {
    id: "henrique",
    nome: "Henrique Alves",
    email: "henrique@exemplo.com",
    plano: "gratis",
    cor: "#4f46e5",
    metaSemanal: 3,
    sequencia: 2,
    ultimoTreino: diasAtras(5),
    treinos7d: 2,
    treinos30d: 8,
    serieSemanas: [3, 3, 3, 3, 3, 3, 2, 2],
    notaCoach: "Mesmas cargas há 4 semanas — variar estímulo.",
    prs: [{ mov: "Desenvolvimento", val: "40 kg × 10" }],
    treinosRecentes: [{ dia: diasAtras(5), prog: "Hipertrofia", titulo: "Ombro", min: 45 }],
  },
  {
    id: "iris",
    nome: "Íris Duarte",
    email: "iris@exemplo.com",
    plano: "pro",
    cor: "#65a30d",
    metaSemanal: 4,
    sequencia: 9,
    ultimoTreino: diasAtras(2),
    treinos7d: 3,
    treinos30d: 12,
    serieSemanas: [4, 3, 4, 4, 3, 4, 3, 4],
    notaCoach: "",
    prs: [{ mov: "5 km", val: "24:55", novo: true }],
    treinosRecentes: [
      { dia: diasAtras(2), prog: "Corrida", titulo: "Tempo run", min: 42 },
      { dia: diasAtras(4), prog: "Híbrido", titulo: "Força + trote", min: 50 },
    ],
  },
  {
    id: "joao",
    nome: "João Pedro",
    email: "joao@exemplo.com",
    plano: "gratis",
    cor: "#0f766e",
    metaSemanal: 3,
    sequencia: 4,
    ultimoTreino: diasAtras(6),
    treinos7d: 1,
    treinos30d: 5,
    serieSemanas: [2, 2, 2, 1, 1, 1, 1, 1],
    notaCoach: "Iniciante — reforçar consistência antes de volume.",
    prs: [],
    treinosRecentes: [{ dia: diasAtras(6), prog: "Calistenia", titulo: "Base", min: 28 }],
  },
];

const ALERTAS_BASE = [
  { id: "al-1", alunoId: "bruno", tipo: "sem_treino_7d", severidade: "alta", msg: "Nenhum treino registrado nos últimos 9 dias." },
  { id: "al-2", alunoId: "felipe", tipo: "queda_frequencia", severidade: "media", msg: "Caiu de 3 para 1 treino/semana nas últimas 4 semanas." },
  { id: "al-3", alunoId: "elisa", tipo: "meta_nao_atingida", severidade: "media", msg: "2 de 4 treinos na meta desta semana." },
  { id: "al-4", alunoId: "henrique", tipo: "estagnacao", severidade: "baixa", msg: "Mesmas cargas no desenvolvimento há 4 semanas." },
  { id: "al-5", alunoId: "diego", tipo: "novo_pr", severidade: "info", msg: "Novo PR no levantamento terra: 140 kg × 3." },
  { id: "al-6", alunoId: "gabi", tipo: "novo_pr", severidade: "info", msg: "Novo PR no agachamento: 95 kg × 5." },
  { id: "al-7", alunoId: "iris", tipo: "novo_pr", severidade: "info", msg: "RP nos 5 km: 24:55." },
  { id: "al-8", alunoId: "elisa", tipo: "revisao_planejamento", severidade: "media", msg: "Sono irregular — planejamento marcado para revisão." },
  { id: "al-9", alunoId: "joao", tipo: "meta_nao_atingida", severidade: "baixa", msg: "1 de 3 treinos na meta desta semana." },
  { id: "al-10", alunoId: "carla", tipo: "queda_frequencia", severidade: "baixa", msg: "Leve queda vs. semanas anteriores (média 2,5)." },
];

const CLA_KEY = "fitai-coach-cla-demo-v1";

const CLA_DEFAULT = {
  nome: "Clã Caminho da Águia",
  lema: "Constância vence intensidade",
  metaSemanalCla: 40,
  cor: "#2b54ff",
  emblema: "/assets/guildas/caminho-da-aguia.webp",
};

const DESAFIOS_BASE = [
  {
    id: "ds-1",
    titulo: "Dezembro consistente",
    escopo: "cla",
    metrica: "40 treinos no clã até domingo",
    prazo: diasAtras(-5),
    status: "ativo",
    progresso: 62,
  },
  {
    id: "ds-2",
    titulo: "Duelo de barras",
    escopo: "dupla",
    alunos: ["carla", "diego"],
    metrica: "50 barras fixas acumuladas",
    prazo: diasAtras(-3),
    status: "ativo",
    progresso: 38,
  },
  {
    id: "ds-3",
    titulo: "Volume de agachamento",
    escopo: "individual",
    alunos: ["ana"],
    metrica: "12 toneladas em 2 semanas",
    prazo: diasAtras(7),
    status: "concluido",
    progresso: 100,
  },
];

const VIDEOS_BASE = [
  { id: "vd-1", titulo: "Agachamento — profundidade e joelho", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", destino: "cla", ts: Date.now() - 86400000 * 2 },
  { id: "vd-2", titulo: "Mobilidade de tornozelo", url: "", destino: "ana", ts: Date.now() - 86400000 * 5 },
];

let desafiosExtra = [];
let videosExtra = [];

export function getAlunos() {
  return ALUNOS_BASE;
}

export function getAluno(id) {
  return ALUNOS_BASE.find((a) => a.id === id) || null;
}

export function getAlertas() {
  return ALERTAS_BASE;
}

export function alertasDoAluno(id) {
  return ALERTAS_BASE.filter((a) => a.alunoId === id);
}

export function alertasAtencao() {
  const prio = { alta: 0, media: 1, baixa: 2, info: 3 };
  return [...ALERTAS_BASE]
    .filter((a) => a.tipo !== "novo_pr")
    .sort((x, y) => (prio[x.severidade] ?? 9) - (prio[y.severidade] ?? 9));
}

export function getCla() {
  try {
    const s = JSON.parse(localStorage.getItem(CLA_KEY) || "null");
    if (s && typeof s === "object") return { ...CLA_DEFAULT, ...s };
  } catch {}
  return { ...CLA_DEFAULT };
}

export function saveCla(patch) {
  const next = { ...getCla(), ...patch };
  try {
    localStorage.setItem(CLA_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function getDesafios() {
  return [...DESAFIOS_BASE, ...desafiosExtra];
}

export function addDesafio(d) {
  const item = { id: `ds-${Date.now()}`, status: "ativo", progresso: 0, ...d };
  desafiosExtra = [item, ...desafiosExtra];
  return item;
}

export function getVideos() {
  return [...VIDEOS_BASE, ...videosExtra].sort((a, b) => b.ts - a.ts);
}

export function addVideo(v) {
  const item = { id: `vd-${Date.now()}`, ts: Date.now(), ...v };
  videosExtra = [item, ...videosExtra];
  return item;
}

export function frequenciaCla7d() {
  return [
    { dia: "Seg", n: 6 },
    { dia: "Ter", n: 8 },
    { dia: "Qua", n: 5 },
    { dia: "Qui", n: 9 },
    { dia: "Sex", n: 7 },
    { dia: "Sáb", n: 11 },
    { dia: "Dom", n: 4 },
  ];
}

/** Valores em milhares, na escala 0–75k do gráfico da home. */
export function evolucaoCla7d() {
  const dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const serie = (vs) => vs.map((v, i) => ({ dia: dias[i], v }));
  return [
    { nome: "XP", pts: serie([26.7, 42.3, 54.2, 54.8, 62.5, 68.2, 62.5]) },
    { nome: "Treinos", pts: serie([22.5, 35.6, 45, 47.3, 51.7, 51.5, 52.5]) },
    { nome: "Engajamento", pts: serie([15.8, 28.3, 37.5, 39, 44.2, 45.7, 48.3]) },
  ];
}

export function kpisDashboard() {
  const alunos = getAlunos();
  const ativos = alunos.filter((a) => a.treinos7d > 0).length;
  const metaOk = alunos.filter((a) => a.treinos7d >= a.metaSemanal).length;
  const treinosSemana = alunos.reduce((s, a) => s + a.treinos7d, 0);
  const alertas = alertasAtencao().length;
  const xpTotal = alunos.length * 1850 + 3420;
  return {
    ativos,
    total: alunos.length,
    metaOk,
    treinosSemana,
    alertas,
    xpTotal,
    treinosTotal: 842,
    engajamento: 87,
    recordes: 37,
    deltaAtivos: 12,
    deltaXp: 18,
    deltaTreinos: 14,
    deltaEng: 6,
    deltaRec: 22,
    serieAtivos: SERIE_8.map((v, i) => ({ v: v + i, data: `S${i + 1}` })),
    serieTreinos: [28, 31, 29, 34, 32, 30, 35, treinosSemana].map((v, i) => ({ v, data: `S${i + 1}` })),
    serieMeta: [55, 58, 60, 62, 59, 61, 63, Math.round((metaOk / alunos.length) * 100) || 0].map((v, i) => ({
      v,
      data: `S${i + 1}`,
    })),
  };
}

export function desafioClaAtivo() {
  return getDesafios().find((d) => d.escopo === "cla" && d.status === "ativo") || null;
}
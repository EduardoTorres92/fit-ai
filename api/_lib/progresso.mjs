// API de progresso v1 (somente leitura) — base compartilhada das funcoes Vercel em api/v1/ (independente da Hostinger).
// Desenho: API-FITAI-Muse.md. Lê da mesma fonte que o app sincroniza no Supabase:
//   perfis.config  -> xp, nivel_xp, classe, estilo, meta, d7 (o app grava meuNivel() a cada sync)
//   treinos        -> uma linha por data/programa (concluido, minutos, titulo, detalhes)
//   hiper          -> plano do Coach por programa (dados.plano.dias, dia 0 = segunda)
// Todas as leituras vão com o token da própria pessoa, então o RLS garante que ninguém lê o progresso de outro.
//
// SEGURANÇA: autenticação fail-closed. O token só vale se o Supabase confirmar em /auth/v1/user
// (resposta OK + e-mail confirmado). NUNCA usa claims de JWT não verificadas — o fallback conhecido
// de api/lib/dono.mjs não é reutilizado aqui de propósito.
import { createHash, timingSafeEqual } from "node:crypto";
const sbFetch = (url, opts) => fetch(url, opts);

// URL e chave publicável do Supabase (são públicas: o app usa as mesmas no navegador)
const SB_URL = process.env.SUPABASE_URL || "https://thckpqzvvjujuseqeusz.supabase.co";
const SB_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || ""; // opcional: so para auth por token Supabase

export const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});

// Token verificado no Supabase ou null. Sem fallback: rede fora, token forjado/expirado ou
// e-mail não confirmado = não autenticado.
export async function usuarioVerificado(req, tokenForcado) {
  const token = tokenForcado || (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!SB_KEY) return null;
  if (!token) return null;
  try {
    const r = await sbFetch(`${SB_URL}/auth/v1/user`, { headers: { apikey: SB_KEY, authorization: `Bearer ${token}` } });
    if (!r.ok) return null;
    const u = await r.json();
    if (!u?.id || !u?.email || !(u.email_confirmed_at || u.confirmed_at)) return null;
    return { id: u.id, email: String(u.email).toLowerCase(), token, apikey: SB_KEY };
  } catch {
    return null;
  }
}


// ---------- Chave de servico (somente leitura, so nestas rotas v1) ----------
// Variaveis NA VERCEL: NEXUS_PROGRESS_API_KEY + NEXUS_PROGRESS_USER_ID + SUPABASE_SERVICE_ROLE_KEY.
// Sem as tres, a chave nao funciona (fail-closed). O user_id vem SO da variavel, nunca do cliente;
// as leituras com service_role filtram explicitamente por esse id nos handlers.
const igualSeguro = (a, b) => {
  const ha = createHash("sha256").update(String(a)).digest();
  const hb = createHash("sha256").update(String(b)).digest();
  return timingSafeEqual(ha, hb);
};
export async function autenticar(req) {
  const chaveApi = (req.headers.get("x-api-key") || "").trim();
  const bearer = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  const chaveServico = process.env.NEXUS_PROGRESS_API_KEY || "";
  const uidServico = process.env.NEXUS_PROGRESS_USER_ID || "";
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const apresentada = chaveApi || bearer;
  if (chaveServico && apresentada && igualSeguro(apresentada, chaveServico)) {
    if (!uidServico || !serviceRole) return null; // fail-closed: config incompleta
    return { id: uidServico, token: serviceRole, apikey: serviceRole, via: "servico" };
  }
  if (chaveApi) return null; // X-Api-Key errada nao cai para outro metodo
  if (bearer) return usuarioVerificado(req, bearer);
  return null;
}

// Teto simples por usuário (memória do processo): 60 consultas/minuto.
const janela = new Map();
export function dentroDoLimite(uid) {
  const agora = Date.now();
  const lista = (janela.get(uid) || []).filter((t) => agora - t < 60_000);
  if (lista.length >= 60) { janela.set(uid, lista); return false; }
  lista.push(agora);
  janela.set(uid, lista);
  return true;
}

// Leitura PostgREST com o token da pessoa (RLS). Erro de rede/banco vira exceção -> 500 { erro: "interno" }.
export async function lerTabela(token, caminho, apikey = SB_KEY) {
  const r = await sbFetch(`${SB_URL}/rest/v1/${caminho}`, {
    headers: { apikey, authorization: `Bearer ${token}`, accept: "application/json" },
  });
  if (!r.ok) throw new Error(`supabase ${r.status}`);
  const dados = await r.json();
  return Array.isArray(dados) ? dados : [];
}

// ---------- Datas em America/Sao_Paulo (sem depender do fuso do servidor) ----------
const fmtDia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" });
export const hojeSP = () => fmtDia.format(new Date()); // AAAA-MM-DD
export const parseDia = (k) => { const [a, m, d] = k.split("-").map(Number); return new Date(Date.UTC(a, m - 1, d)); };
export const chaveDia = (d) => d.toISOString().slice(0, 10);
export const somaDias = (k, n) => { const d = parseDia(k); d.setUTCDate(d.getUTCDate() + n); return chaveDia(d); };
// Segunda-feira da semana de k (segunda a domingo, como no app)
export const segundaDe = (k) => { const d = parseDia(k); const dow = (d.getUTCDay() + 6) % 7; return somaDias(k, -dow); };
export const diaDaSemanaSeg0 = (k) => (parseDia(k).getUTCDay() + 6) % 7; // 0 = segunda
export const DATA_OK = /^\d{4}-\d{2}-\d{2}$/;
export const dataValida = (k) => DATA_OK.test(k || "") && chaveDia(parseDia(k)) === k;

// ---------- Regras do app (public/app.js), replicadas só onde a fonte sincronizada não traz o valor ----------
export const NIVEL_MAX = 50;
// XP total para chegar ao nível n (mesma curva de xpPara no app)
export const xpPara = (n) => (n <= 1 ? 0 : 40 * n * (n - 1) + 220);
export const CLASSES = {
  recruta: "Recruta", escudeiro: "Escudeiro", guerreiro: "Guerreiro", cavaleiro: "Cavaleiro",
  paladino: "Paladino", campeao: "Campeão", "mestre-de-armas": "Mestre de Armas",
  tita: "Titã", lenda: "Lenda", imortal: "Imortal",
};
// config.estilo (slug) -> nome do caminho/mestre como o desenho pede ("Monge", "Ronin"…)
export const ESTILOS = {
  ninja: "Ninja", monge: "Monge", gladiador: "Gladiador",
  batedor: "Batedor", berserker: "Berserker", ronin: "Ronin",
};
export const DESAFIOS = {
  recruta: { nome: "Desafio do Goblin", fases: [[1, 2, "Taverna"], [3, 5, "Dungeon"], [6, 7, "Arena"]] },
  kobold: { nome: "Desafio do Kobold", fases: [[1, 2, "Mina"], [3, 5, "Túneis"], [6, 7, "Covil"]] },
  troll: { nome: "Desafio do Troll da Ponte", fases: [[1, 2, "Margem"], [3, 5, "Travessia"], [6, 7, "Ponte"]] },
};

// Sequência atual com a folga do app (seqFolga): 1 dia sem treino por semana (seg-dom) é descanso
// e não quebra; o segundo zera. Hoje sem treino ainda não quebra.
export function sequenciaAtual(datasFeitas, hoje) {
  const dias = new Set(datasFeitas.filter((k) => dataValida(k) && k <= hoje));
  if (!dias.size) return 0;
  const primeira = [...dias].sort()[0];
  let run = 0, folga = 0, semanaFolga = "";
  for (let k = primeira; k < hoje; k = somaDias(k, 1)) {
    const sem = segundaDe(k);
    if (dias.has(k)) { run += 1; folga = 0; }
    else if (run && !folga && semanaFolga !== sem) { folga = 1; semanaFolga = sem; }
    else { run = 0; folga = 0; }
  }
  const atual = run + (dias.has(hoje) ? 1 : 0);
  return run || dias.has(hoje) ? atual : 0;
}

const num = (v) => (Number.isFinite(Number(v)) && v != null && v !== "" ? Number(v) : null);

// Séries registradas hoje, mesma conta da missão "Registre 15 séries" no app (seriesDia em
// public/app.js), a partir das linhas sincronizadas de hoje em treinos.detalhes:
//   calistenia e programas do Coach -> detalhes.sets { exercicio: [serie, ...] }
//   treino livre (programa livre-*)  -> detalhes.itens[].exs[].sets
// Como no app: calistenia conta o tamanho do array; Coach conta só séries preenchidas.
export const META_SERIES_HOJE = 15;
export function seriesHoje(linhasHoje) {
  let total = 0;
  for (const r of linhasHoje || []) {
    const d = r?.detalhes && typeof r.detalhes === "object" ? r.detalhes : {};
    if (d.sets && typeof d.sets === "object") {
      for (const s of Object.values(d.sets)) {
        if (Array.isArray(s)) total += r.programa === "calistenia" ? s.length : s.filter(Boolean).length;
      }
    }
    if (Array.isArray(d.itens)) {
      for (const t of d.itens) for (const x of t?.exs || []) if (Array.isArray(x?.sets)) total += x.sets.length;
    }
  }
  return total;
}

// Monta o progresso a partir das linhas já lidas. Campo sem fonte confiável = null (nunca inventado):
// xp_ganho por treino/semana não é gravado em lugar nenhum (o XP é derivado do histórico no app),
// então vai null em vez de uma conta parcial que não fecharia com o xp_total.
export function montarProgresso({ uid, config, treinos, planos, hoje, treinosHoje }) {
  const cfg = config && typeof config === "object" ? config : {};
  const nivel = num(cfg.nivel_xp);
  const xpTotal = num(cfg.xp);
  const feitas = treinos.filter((r) => r.concluido && dataValida(r.data));
  const datasFeitas = [...new Set(feitas.map((r) => r.data))];

  const iniSemana = segundaDe(hoje);
  const fimSemana = somaDias(iniSemana, 6);
  const meta = Math.min(7, Math.max(2, Math.round(num(cfg.meta) || 5)));

  const ultimo = [...feitas].sort((a, b) => b.data.localeCompare(a.data))[0] || null;

  // Treino de hoje: plano do Coach sincronizado (hiper.dados.plano.dias, dia 0 = segunda).
  // Com plano e sem sessão hoje = descanso. Sem plano sincronizado não dá para saber: descanso null.
  const dow = diaDaSemanaSeg0(hoje);
  let treinoHoje = { data: hoje, tipo: null, mestre: ESTILOS[cfg.estilo] || null, titulo: null, exercicios: [], duracao_min_estimada: null, descanso: null, feito: datasFeitas.includes(hoje) };
  const comPlano = (planos || []).filter((p) => Array.isArray(p?.dados?.plano?.dias) && p.dados.plano.dias.length);
  if (comPlano.length) {
    const sessao = comPlano
      .map((p) => ({ programa: p.programa, dia: p.dados.plano.dias.find((d) => d && d.dia === dow) }))
      .find((x) => x.dia);
    if (sessao) {
      treinoHoje = {
        ...treinoHoje,
        tipo: sessao.programa || null,
        titulo: typeof sessao.dia.titulo === "string" ? sessao.dia.titulo.slice(0, 120) : null,
        exercicios: (Array.isArray(sessao.dia.exercicios) ? sessao.dia.exercicios : [])
          .map((e) => (typeof e?.id === "string" ? e.id : null)).filter(Boolean).slice(0, 30),
        descanso: false,
      };
    } else {
      treinoHoje = { ...treinoHoje, descanso: true };
    }
  }

  // Desafio de 7 dias (config.d7): ativo enquanto não tem fim; dia atual = fechados + 1 (ou o de hoje).
  const d7 = cfg.d7 && typeof cfg.d7 === "object" ? cfg.d7 : null;
  const def = DESAFIOS[d7?.k] || DESAFIOS.recruta;
  const diasConfig = d7 && Array.isArray(d7.dias) ? d7.dias.filter((x) => dataValida(x?.em)).length : 0;
  // Os dias fechados tambem viram linhas em treinos (detalhes.d7, k, dia). Se o config.d7
  // perdeu os dias (run reiniciada em outro aparelho sobrescreveu), o contador nao pode voltar
  // ao dia 1: deriva das linhas do mesmo desafio, em sequencia a partir do dia 1.
  const linhasD7 = (treinos || []).filter((r) => r.concluido && dataValida(r.data) && r.detalhes?.d7 && (r.detalhes.k || "recruta") === (d7?.k || "recruta") && (!d7?.ini || !r.detalhes.ini || r.detalhes.ini === d7.ini || r.data >= d7.ini));
  const diasLinhas = new Set(linhasD7.map((r) => Number(r.detalhes.dia)).filter((n) => n >= 1 && n <= 7));
  let diasSequencia = 0;
  while (diasLinhas.has(diasSequencia + 1)) diasSequencia++;
  const diasFechados = Math.max(diasConfig, diasSequencia);
  const ativo = !!d7 && !d7.fim && !d7.espera;
  const hojeFechado = (!!d7 && Array.isArray(d7.dias) && d7.dias.some((x) => x?.em === hoje)) || linhasD7.some((r) => r.data === hoje);
  const diaAtual = ativo ? Math.min(7, hojeFechado ? diasFechados : diasFechados + 1) : null;
  const desafio = {
    ativo,
    nome: d7 ? def.nome : null,
    dia_atual: diaAtual,
    dias_totais: 7,
    fase: diaAtual ? (def.fases.find(([a, b]) => diaAtual >= a && diaAtual <= b)?.[2] || null) : null,
  };

  return {
    usuario: {
      id: uid,
      nivel,
      xp_total: xpTotal,
      xp_para_proximo_nivel: nivel != null && xpTotal != null
        ? (nivel >= NIVEL_MAX ? 0 : Math.max(0, xpPara(nivel + 1) - xpTotal))
        : null,
      mestre: ESTILOS[cfg.estilo] || null,
      estilo: typeof cfg.estilo === "string" ? cfg.estilo : null,
      classe: CLASSES[cfg.classe] || null,
      sequencia_dias: sequenciaAtual(datasFeitas, hoje),
    },
    semana: {
      inicio: iniSemana,
      fim: fimSemana,
      treinos_feitos: datasFeitas.filter((k) => k >= iniSemana && k <= fimSemana).length,
      meta_treinos: meta,
      xp_ganho: null,
    },
    ultimo_treino: ultimo ? {
      data: ultimo.data,
      tipo: ultimo.programa || null,
      titulo: typeof ultimo.titulo === "string" ? ultimo.titulo.slice(0, 120) : null,
      duracao_min: num(ultimo.minutos),
      xp_ganho: null,
    } : null,
    treino_de_hoje: treinoHoje,
    series_hoje: seriesHoje(treinosHoje ?? treinos.filter((r) => r.data === hoje)),
    meta_series_hoje: META_SERIES_HOJE,
    desafio,
    desafio_do_recruta: desafio, // nome do desenho original; mesmo objeto
    atualizado_em: new Date().toISOString(),
  };
}

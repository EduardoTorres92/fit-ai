import "./styles/coach.css";
import "./styles/coach-figma.css";
import {
  getUser,
  signInPassword,
  signUp,
  signInGoogle,
  signOut,
  fetchPapeis,
  fetchCoachSolicitacao,
  solicitarCoach,
  onAuthChange,
} from "./auth.js";
import { renderSidebar } from "./components/sidebar.js";
import { avatarDaConta, nomeDaConta } from "./components/avatar.js";
import { renderSignIn, renderCoachRequest, renderPending } from "./pages/sign-in.js";
import { renderCoachDashboard, afterCoachDashboardPaint } from "./pages/coach-dashboard.js";
import { renderCoachAlunos, afterCoachAlunosPaint } from "./pages/coach-alunos.js";
import { renderCoachAlunoFicha, afterCoachAlunoFichaPaint } from "./pages/coach-aluno-ficha.js";
import { renderCoachAlertas, afterCoachAlertasPaint } from "./pages/coach-alertas.js";
import { renderCoachDesafios, afterCoachDesafiosPaint } from "./pages/coach-desafios.js";
import { renderCoachVideos, afterCoachVideosPaint } from "./pages/coach-videos.js";
import { renderCoachCla, afterCoachClaPaint } from "./pages/coach-cla.js";
import { renderCoachStub, afterCoachStubPaint } from "./pages/coach-stub.js";
import { renderCoachRanking } from "./pages/coach-ranking.js";
import { renderCoachPlanos, afterCoachPlanosPaint } from "./pages/coach-planos.js";
import { carregarEquipe } from "./data/coach-dados.js";

const app = document.getElementById("app");
let signModo = "entrar";
let signErro = "";
let coachErro = "";

function rota() {
  const h = location.hash || "#/coach";
  return h.split("?")[0];
}

function coachAlunoId(r) {
  const m = r.match(/^#\/coach\/aluno\/([^/]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

function escMsg(err) {
  const m = String(err?.message || err || "");
  if (m.includes("Invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("forbidden") || err?.code === "42501") return "Sem permissão.";
  if (m.includes("duplicate") || err?.code === "23505") return "Já existe uma solicitação pendente.";
  if (/provider|google|oauth/i.test(m)) return m;
  return m || "Algo deu errado. Tente de novo.";
}

async function resolveModo(user) {
  const papeis = await fetchPapeis(user.id);
  const isCoach = papeis.includes("coach");
  const isAdmin = papeis.includes("admin");
  if (isCoach || isAdmin) return { shell: "coach", papeis };
  const sol = await fetchCoachSolicitacao(user.id);
  if (sol?.status === "pending") return { shell: "pending", papeis, sol };
  if (sol?.status === "rejeitado") return { shell: "coach-request", papeis, sol };
  return { shell: "coach-request", papeis, sol };
}

async function renderMain(user, r) {
  const id = coachAlunoId(r);
  if (id) return renderCoachAlunoFicha(id);
  if (r === "#/coach/alunos") return renderCoachAlunos();
  if (r === "#/coach/alertas") return renderCoachAlertas();
  if (r.startsWith("#/coach/desafios")) return renderCoachDesafios();
  if (r.startsWith("#/coach/videos") || r === "#/coach/conteudo") return renderCoachVideos();
  if (r === "#/coach/cla") return renderCoachCla();
  if (r === "#/coach/planos" || r.startsWith("#/coach/planos/")) return renderCoachPlanos(r);
  if (r === "#/coach/ranking") return renderCoachRanking();
  if (r === "#/coach/analytics") return renderCoachStub("Analytics", "Performance, modalidades e evolução da equipe.");
  if (r === "#/coach/config") return renderCoachStub("Configurações", "Workspace, notificações e integrações.");
  return renderCoachDashboard(user);
}

function afterMain(r) {
  const id = coachAlunoId(r);
  if (id) afterCoachAlunoFichaPaint();
  else if (r === "#/coach/alunos") afterCoachAlunosPaint();
  else if (r === "#/coach/alertas") afterCoachAlertasPaint();
  else if (r.startsWith("#/coach/desafios")) afterCoachDesafiosPaint();
  else if (r.startsWith("#/coach/videos")) afterCoachVideosPaint();
  else if (r === "#/coach/cla") afterCoachClaPaint();
  else if (r === "#/coach/planos" || r.startsWith("#/coach/planos/")) afterCoachPlanosPaint();
  else if (["#/coach/analytics", "#/coach/config"].includes(r)) afterCoachStubPaint();
  else if (r === "#/coach/ranking") return;
  else afterCoachDashboardPaint();
}

function topbar(user, r) {
  const titulos = {
    "#/coach": "Coach Dashboard",
    "#/coach/alunos": "Meus alunos",
    "#/coach/planos": "Planos de treino",
    "#/coach/ranking": "Ranking",
    "#/coach/analytics": "Analytics",
    "#/coach/config": "Configurações",
    "#/coach/cla": "Equipe",
    "#/coach/alertas": "Alertas",
  };
  const base = Object.entries(titulos).find(([k]) => r === k || r.startsWith(k + "/"))?.[1] || "Coach";
  const nome = nomeDaConta(user);
  const F = "/assets/coach/";
  return `<header class="cfx-top">
    <label class="cfx-busca" aria-label="${base}: buscar">
      <img src="${F}search.svg" width="26" height="26" alt="">
      <input type="search" placeholder="Buscar alunos, desafios ou métricas...">
    </label>
    <button type="button" class="cfx-sino" aria-label="Notificações"><img src="${F}bell.svg" width="30" height="30" alt=""></button>
    <button type="button" class="cfx-conta" aria-label="Conta de ${nome}">
      ${avatarDaConta(user, "cfx-conta-av")}
      <img src="${F}down.svg" width="20" height="20" alt="">
    </button>
  </header>`;
}

async function paint() {
  const user = await getUser();
  if (!user) {
    app.className = "auth-only";
    app.innerHTML = renderSignIn({ modo: signModo, erro: signErro });
    return;
  }
  const ctx = await resolveModo(user);
  if (ctx.shell === "pending") {
    app.className = "auth-only";
    app.innerHTML = renderPending();
    return;
  }
  if (ctx.shell === "coach-request") {
    app.className = "auth-only";
    app.innerHTML = renderCoachRequest({ erro: coachErro });
    return;
  }
  const r = rota();
  if (r === "#/" || r === "#/") location.replace("#/coach");
  const main = await renderMain(user, r);
  const equipe = (await carregarEquipe().catch(() => null))?.grupo?.nome || "";
  app.className = "coach-shell cfx";
  app.style.setProperty("--cfx-sprite", 'url("/assets/coach/sprite.png")');
  app.innerHTML = `${renderSidebar({ user, rota: r, equipe })}<div class="cfx-main">${topbar(user, r)}<main class="main cfx-page">${main}</main></div>`;
  afterMain(r);
}

app.addEventListener("click", async (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.id === "btn-google") {
    e.preventDefault();
    signErro = "";
    t.disabled = true;
    const { error } = await signInGoogle();
    if (error) {
      signErro = escMsg(error);
      t.disabled = false;
      agendarPaint();
    }
  }
  if (t.id === "btn-sair") {
    await signOut();
    location.hash = "#/coach";
    agendarPaint();
  }
  if (t.dataset.modo) {
    signModo = t.dataset.modo;
    signErro = "";
    agendarPaint();
  }
});

app.addEventListener("submit", async (e) => {
  if (e.target.id === "form-sign") {
    e.preventDefault();
    const fd = new FormData(e.target);
    signErro = "";
    if (signModo === "cadastro") {
      const nome = fd.get("nome");
      if (!String(nome || "").trim()) {
        signErro = "Digite seu nome.";
        agendarPaint();
        return;
      }
      const { data, error } = await signUp(fd.get("email"), fd.get("senha"), nome);
      if (error) signErro = escMsg(error);
      else if (!data.session) {
        signModo = "entrar";
        signErro = "Conta criada! Confirme pelo link no e-mail.";
      }
    } else {
      const { error } = await signInPassword(fd.get("email"), fd.get("senha"));
      if (error) signErro = escMsg(error);
    }
    agendarPaint();
  }
  if (e.target.id === "form-coach-req") {
    e.preventDefault();
    coachErro = "";
    try {
      await solicitarCoach(String(new FormData(e.target).get("nome") || ""));
      location.hash = "#/coach";
      agendarPaint();
    } catch (err) {
      coachErro = escMsg(err);
      agendarPaint();
    }
  }
});

let pintando = null;
let denovo = false;
function agendarPaint() {
  if (pintando) {
    denovo = true;
    return;
  }
  pintando = paint()
    .catch((err) => {
      console.error(err);
      app.className = "auth-only";
      app.innerHTML = `<div class="placeholder-card"><strong>Não consegui abrir a área do coach.</strong><p>${escMsg(err).replace(/</g, "&lt;")}</p><button type="button" id="btn-sair">Sair</button></div>`;
    })
    .finally(() => {
      pintando = null;
      if (denovo) {
        denovo = false;
        agendarPaint();
      }
    });
}
window.addEventListener("hashchange", agendarPaint);
onAuthChange(() => setTimeout(agendarPaint, 0));
agendarPaint();
import "./styles/console.css";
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
import { renderSidebar, isCoachRota } from "./components/sidebar.js";
import { renderSignIn, renderCoachRequest, renderPending } from "./pages/sign-in.js";
import { renderAdminHome, afterAdminPaint } from "./pages/admin.js";
import { renderCoachDashboard, afterCoachDashboardPaint } from "./pages/coach-dashboard.js";
import { renderCoachAlunos, afterCoachAlunosPaint } from "./pages/coach-alunos.js";
import { renderCoachAlunoFicha, afterCoachAlunoFichaPaint } from "./pages/coach-aluno-ficha.js";
import { renderCoachAlertas, afterCoachAlertasPaint } from "./pages/coach-alertas.js";
import { renderCoachDesafios, afterCoachDesafiosPaint } from "./pages/coach-desafios.js";
import { renderCoachVideos, afterCoachVideosPaint } from "./pages/coach-videos.js";
import { renderCoachCla, afterCoachClaPaint } from "./pages/coach-cla.js";
import { renderUsuarios, afterUsuariosPaint } from "./pages/usuarios.js";
import { renderGrupos, afterGruposPaint } from "./pages/grupos.js";
import { renderAdminArtes, afterAdminArtesPaint } from "./pages/admin-artes.js";

const app = document.getElementById("app");
let signModo = "entrar";
let signErro = "";
let coachErro = "";

function rota() {
  const h = location.hash || "#/";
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
  const isAdmin = papeis.includes("admin");
  const isCoach = papeis.includes("coach");
  if (isAdmin) return { shell: "admin", papeis };
  if (isCoach) return { shell: "coach", papeis };
  const sol = await fetchCoachSolicitacao(user.id);
  if (sol?.status === "pending") return { shell: "pending", papeis, sol };
  if (sol?.status === "rejeitado") return { shell: "coach-request", papeis, sol };
  return { shell: "coach-request", papeis, sol };
}

async function renderCoachRota(user, r) {
  const id = coachAlunoId(r);
  if (id) return renderCoachAlunoFicha(id);
  if (r === "#/coach/alunos") return renderCoachAlunos();
  if (r === "#/coach/alertas") return renderCoachAlertas();
  if (r.startsWith("#/coach/desafios")) return renderCoachDesafios();
  if (r.startsWith("#/coach/videos")) return renderCoachVideos();
  if (r === "#/coach/cla") return renderCoachCla();
  return renderCoachDashboard(user.id);
}

function afterCoachRota(r) {
  const id = coachAlunoId(r);
  if (id) afterCoachAlunoFichaPaint();
  else if (r === "#/coach/alunos") afterCoachAlunosPaint();
  else if (r === "#/coach/alertas") afterCoachAlertasPaint();
  else if (r.startsWith("#/coach/desafios")) afterCoachDesafiosPaint();
  else if (r.startsWith("#/coach/videos")) afterCoachVideosPaint();
  else if (r === "#/coach/cla") afterCoachClaPaint();
  else afterCoachDashboardPaint();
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
  const modo = ctx.shell;
  let r = rota();
  if (modo === "admin" && r === "#/admin/coaches") {
    location.replace("#/coach");
    return;
  }
  let main = "";
  if (modo === "admin" && isCoachRota(r)) main = await renderCoachRota(user, r);
  else if (modo === "admin") {
    if (r === "#/admin/usuarios") main = await renderUsuarios();
    else if (r === "#/admin/grupos") main = await renderGrupos();
    else if (r === "#/admin/artes") main = await renderAdminArtes();
    else main = await renderAdminHome();
  } else {
    main = await renderCoachRota(user, r);
  }
  app.className = "shell";
  app.innerHTML = `${renderSidebar({ modo, user, rota: r })}<main class="main">${main}</main>`;
  if (modo === "admin" && r === "#/admin/usuarios") afterUsuariosPaint();
  else if (modo === "admin" && r === "#/admin/grupos") afterGruposPaint();
  else if (modo === "admin" && r === "#/admin/artes") afterAdminArtesPaint();
  else if (modo === "admin" && isCoachRota(r)) afterCoachRota(r);
  else if (modo === "admin") afterAdminPaint();
  else if (modo === "coach") afterCoachRota(r);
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
    location.hash = "#/";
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
    const email = fd.get("email");
    const senha = fd.get("senha");
    signErro = "";
    if (signModo === "cadastro") {
      const nome = fd.get("nome");
      if (!String(nome || "").trim()) {
        signErro = "Digite seu nome.";
        agendarPaint();
        return;
      }
      const { data, error } = await signUp(email, senha, nome);
      if (error) signErro = escMsg(error);
      else if (!data.session) {
        signModo = "entrar";
        signErro = "Conta criada! Confirme pelo link no e-mail.";
      }
    } else {
      const { error } = await signInPassword(email, senha);
      if (error) signErro = escMsg(error);
    }
    agendarPaint();
  }
  if (e.target.id === "form-coach-req") {
    e.preventDefault();
    coachErro = "";
    const nome = new FormData(e.target).get("nome");
    try {
      await solicitarCoach(String(nome || ""));
      location.hash = "#/";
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
      app.innerHTML = `<div class="placeholder-card"><strong>Não consegui abrir o console.</strong><p>${escMsg(err).replace(/</g, "&lt;")}</p><button type="button" id="btn-sair">Sair e entrar de novo</button></div>`;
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
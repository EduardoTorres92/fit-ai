import "./styles/console.css";
import {
  getUser,
  signInPassword,
  signUp,
  signInGoogle,
  signOut,
  fetchPapeis,
  onAuthChange,
} from "./auth.js";
import { renderSidebar } from "./components/sidebar.js";
import { renderSignIn } from "./pages/sign-in.js";
import { renderAdminHome, afterAdminPaint } from "./pages/admin.js";
import { renderUsuarios, afterUsuariosPaint } from "./pages/usuarios.js";
import { renderGrupos, afterGruposPaint } from "./pages/grupos.js";
import { renderAdminArtes, afterAdminArtesPaint } from "./pages/admin-artes.js";

const app = document.getElementById("app");
let signModo = "entrar";
let signErro = "";

function rota() {
  const h = location.hash || "#/admin";
  return h.split("?")[0];
}

function escMsg(err) {
  const m = String(err?.message || err || "");
  if (m.includes("Invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("forbidden") || err?.code === "42501") return "Sem permissão.";
  if (/provider|google|oauth/i.test(m)) return m;
  return m || "Algo deu errado. Tente de novo.";
}

function renderAcessoNegado(papeis) {
  const coach = papeis?.includes("coach");
  return `<div class="sign-wrap sign-wrap--narrow"><section class="sign-panel sign-panel--wait">
    <span class="wait-ico">🛡️</span>
    <h1>Console administrativo</h1>
    <p class="sign-sub">Só administradores entram aqui. ${coach ? "Você é coach — use a área do coach." : "Se você é coach, acesse a área dedicada."}</p>
    <p><a class="btn btn-primary" href="/coach/">Abrir Nexus Quest Coach</a></p>
    <p><a class="btn btn-ghost" href="/app">Ir para o app</a></p>
    <button type="button" class="btn btn-ghost" id="btn-sair">Sair</button>
  </section></div>`;
}

async function paint() {
  const user = await getUser();
  if (!user) {
    app.className = "auth-only";
    app.innerHTML = renderSignIn({ modo: signModo, erro: signErro });
    return;
  }
  const papeis = await fetchPapeis(user.id);
  if (!papeis.includes("admin")) {
    app.className = "auth-only";
    app.innerHTML = renderAcessoNegado(papeis);
    return;
  }
  let r = rota();
  if (r === "#/" || r === "#/") location.replace("#/admin");
  let main = "";
  if (r === "#/admin/usuarios") main = await renderUsuarios();
  else if (r === "#/admin/grupos") main = await renderGrupos();
  else if (r === "#/admin/artes") main = await renderAdminArtes();
  else main = await renderAdminHome();
  app.className = "shell";
  app.innerHTML = `${renderSidebar({ user, rota: r })}<main class="main">${main}</main>`;
  if (r === "#/admin/usuarios") afterUsuariosPaint();
  else if (r === "#/admin/grupos") afterGruposPaint();
  else if (r === "#/admin/artes") afterAdminArtesPaint();
  else afterAdminPaint();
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
    location.hash = "#/admin";
    agendarPaint();
  }
  if (t.dataset.modo) {
    signModo = t.dataset.modo;
    signErro = "";
    agendarPaint();
  }
});

app.addEventListener("submit", async (e) => {
  if (e.target.id !== "form-sign") return;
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
      app.innerHTML = `<div class="placeholder-card"><strong>Não consegui abrir o console.</strong><p>${escMsg(err).replace(/</g, "&lt;")}</p><button type="button" id="btn-sair">Sair</button></div>`;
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
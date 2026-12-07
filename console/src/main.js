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
import { renderSidebar } from "./components/sidebar.js";
import { renderSignIn, renderCoachRequest, renderPending } from "./pages/sign-in.js";
import { renderAdminHome, renderAdminPlaceholder, afterAdminPaint } from "./pages/admin.js";
import { renderCoachHome } from "./pages/coach.js";
import { renderUsuarios, afterUsuariosPaint } from "./pages/usuarios.js";
import { renderGrupos, afterGruposPaint } from "./pages/grupos.js";

const app = document.getElementById("app");
let signModo = "entrar";
let signErro = "";
let coachErro = "";

function rota() {
  const h = location.hash || "#/";
  return h.split("?")[0];
}

function escMsg(err) {
  const m = String(err?.message || err || "");
  if (m.includes("Invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("forbidden") || err?.code === "42501") return "Sem permissão.";
  if (m.includes("duplicate") || err?.code === "23505") return "Já existe uma solicitação pendente.";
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
  const r = rota();
  let main = "";
  if (modo === "admin") {
    if (r === "#/admin/usuarios") main = await renderUsuarios();
    else if (r === "#/admin/grupos") main = await renderGrupos();
    else if (r === "#/admin/coaches") main = renderAdminPlaceholder("Coaches");
    else main = await renderAdminHome();
  } else {
    if (r.startsWith("#/coach")) main = await renderCoachHome(user.id);
    else main = await renderCoachHome(user.id);
  }
  app.className = "shell";
  app.innerHTML = `${renderSidebar({ modo, user, rota: r })}<main class="main">${main}</main>`;
  if (modo === "admin" && r === "#/admin/usuarios") afterUsuariosPaint();
  else if (modo === "admin" && r === "#/admin/grupos") afterGruposPaint();
  else if (modo === "admin" && !r.includes("coaches")) afterAdminPaint();
}

app.addEventListener("click", async (e) => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.id === "btn-google") {
    const { error } = await signInGoogle();
    if (error) signErro = escMsg(error);
    agendarPaint();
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

/* Uma pintura por vez e nunca dentro do onAuthStateChange: chamar o Supabase lá dentro trava o cliente
   (a tela ficava em branco para quem já entrava logado). Se algo falhar, mostra o erro em vez da tela vazia. */
let pintando = null;
let denovo = false;
function agendarPaint() {
  if (pintando) { denovo = true; return; }
  pintando = paint()
    .catch((err) => {
      console.error(err);
      app.className = "auth-only";
      app.innerHTML = `<div class="placeholder-card"><strong>Não consegui abrir o console.</strong><p>${escMsg(err).replace(/</g, "&lt;")}</p><button type="button" id="btn-sair">Sair e entrar de novo</button></div>`;
    })
    .finally(() => {
      pintando = null;
      if (denovo) { denovo = false; agendarPaint(); }
    });
}
window.addEventListener("hashchange", agendarPaint);
onAuthChange(() => setTimeout(agendarPaint, 0));
agendarPaint();
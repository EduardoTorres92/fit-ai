import { addDesafio, getAlunos, getDesafios } from "../data/mock-coach.js";
import { pushAviso } from "../lib/coach-demo-bridge.js";
import { esc, dataLonga } from "../lib/esc.js";
import { bannerDemo, toast } from "../lib/coach-ui.js";

function parseRotaQuery() {
  const q = (location.hash.split("?")[1] || "").split("&");
  const out = {};
  q.forEach((p) => {
    const [k, v] = p.split("=");
    if (k) out[k] = decodeURIComponent(v || "");
  });
  return out;
}

function optsAlunos(sel = []) {
  return getAlunos()
    .map((a) => `<option value="${esc(a.id)}"${sel.includes(a.id) ? " selected" : ""}>${esc(a.nome)}</option>`)
    .join("");
}

function lista() {
  return getDesafios()
    .map((d) => {
      const escopo =
        d.escopo === "cla"
          ? "Clã inteiro"
          : d.escopo === "dupla"
            ? `Dupla: ${(d.alunos || []).map((id) => getAlunos().find((a) => a.id === id)?.nome || id).join(" · ")}`
            : `Individual: ${getAlunos().find((a) => a.id === d.alunos?.[0])?.nome || "—"}`;
      return `<article class="ch-des-card">
        <header><b>${esc(d.titulo)}</b><span class="ch-tag ${d.status}">${esc(d.status)}</span></header>
        <p>${esc(d.metrica)}</p>
        <small>${esc(escopo)} · prazo ${dataLonga(d.prazo)} · ${d.progresso ?? 0}%</small>
      </article>`;
    })
    .join("");
}

export function renderCoachDesafios() {
  const q = parseRotaQuery();
  const alunoPre = q.aluno || "";
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>Desafios</h1><p>Individuais, em dupla ou para todo o clã.</p></header>
    <section class="painel-sec">
      <h2>Criar desafio</h2>
      <form class="ch-form" id="ch-form-desafio">
        <label class="fld">Título<input name="titulo" required maxlength="80" placeholder="Ex.: Semana do core"></label>
        <label class="fld">Descrição / métrica<textarea name="metrica" class="ch-textarea" rows="2" required placeholder="Ex.: 200 abdominais acumulados"></textarea></label>
        <fieldset class="ch-fieldset">
          <legend>Escopo</legend>
          <label><input type="radio" name="escopo" value="individual" checked> Individual</label>
          <label><input type="radio" name="escopo" value="dupla"> Dupla</label>
          <label><input type="radio" name="escopo" value="cla"> Clã inteiro</label>
        </fieldset>
        <div class="ch-escopo campos" id="ch-des-ind">
          <label class="fld">Aluno<select name="aluno1">${optsAlunos(alunoPre ? [alunoPre] : [])}</select></label>
        </div>
        <div class="ch-escopo campos" id="ch-des-dupla" hidden>
          <label class="fld">Atleta 1<select name="dupla1">${optsAlunos()}</select></label>
          <label class="fld">Atleta 2<select name="dupla2">${optsAlunos()}</select></label>
        </div>
        <p class="ch-escopo painel-sub" id="ch-des-cla" hidden>Todos os membros do clã verão o desafio no app (banner demo).</p>
        <label class="fld">Prazo<input name="prazo" type="date" value="2026-12-15"></label>
        <button type="submit" class="gr-btn primario">Publicar desafio</button>
      </form>
    </section>
    <section class="painel-sec">
      <h2>Desafios</h2>
      <div class="ch-des-lista" id="ch-des-lista">${lista()}</div>
    </section>
  </div>`;
}

function syncEscopo(form) {
  const escopo = form.querySelector('input[name="escopo"]:checked')?.value || "individual";
  document.getElementById("ch-des-ind").hidden = escopo !== "individual";
  document.getElementById("ch-des-dupla").hidden = escopo !== "dupla";
  document.getElementById("ch-des-cla").hidden = escopo !== "cla";
}

export function afterCoachDesafiosPaint() {
  const form = document.getElementById("ch-form-desafio");
  if (!form) return;
  form.addEventListener("change", (e) => {
    if (e.target.name === "escopo") syncEscopo(form);
  });
  syncEscopo(form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const escopo = fd.get("escopo");
    const titulo = String(fd.get("titulo") || "").trim();
    const metrica = String(fd.get("metrica") || "").trim();
    const prazo = String(fd.get("prazo") || "");
    let alunos = [];
    if (escopo === "individual") alunos = [String(fd.get("aluno1"))];
    if (escopo === "dupla") alunos = [String(fd.get("dupla1")), String(fd.get("dupla2"))];
    addDesafio({ titulo, metrica, escopo, alunos, prazo, status: "ativo", progresso: 5 });
    pushAviso({ tipo: "desafio", titulo: `Novo desafio: ${titulo}`, texto: metrica });
    document.getElementById("ch-des-lista").innerHTML = lista();
    toast("Desafio publicado (demo) — aviso no app aluno");
    form.reset();
    syncEscopo(form);
  });
}
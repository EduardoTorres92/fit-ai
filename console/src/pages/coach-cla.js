import { getCla, saveCla } from "../data/mock-coach.js";
import { esc } from "../lib/esc.js";
import { bannerDemo, toast } from "../lib/coach-ui.js";

export function renderCoachCla() {
  const c = getCla();
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>Personalização do clã</h1><p>Nome, lema, meta coletiva e identidade visual.</p></header>
    <div class="ch-cla-grid">
      <form class="painel-sec ch-form" id="ch-form-cla">
        <h2>Aparência</h2>
        <label class="fld">Nome do clã<input name="nome" value="${esc(c.nome)}" maxlength="60" required></label>
        <label class="fld">Lema<input name="lema" value="${esc(c.lema)}" maxlength="120"></label>
        <label class="fld">Meta semanal do clã (treinos)<input name="metaSemanalCla" type="number" min="1" max="500" value="${c.metaSemanalCla}"></label>
        <label class="fld">Cor primária<input name="cor" type="color" value="${esc(c.cor)}"></label>
        <button type="submit" class="gr-btn primario">Salvar</button>
      </form>
      <div class="painel-sec ch-cla-preview" style="--cla-cor:${esc(c.cor)}">
        <img src="${esc(c.emblema)}" alt="" width="80" height="80" class="ch-cla-emblema">
        <h2 id="ch-prev-nome">${esc(c.nome)}</h2>
        <p id="ch-prev-lema">${esc(c.lema)}</p>
        <p class="painel-sub">Meta do clã: <b id="ch-prev-meta">${c.metaSemanalCla}</b> treinos/semana</p>
      </div>
    </div>
  </div>`;
}

export function afterCoachClaPaint() {
  const form = document.getElementById("ch-form-cla");
  if (!form) return;
  const live = () => {
    const fd = new FormData(form);
    document.getElementById("ch-prev-nome").textContent = String(fd.get("nome") || "");
    document.getElementById("ch-prev-lema").textContent = String(fd.get("lema") || "");
    document.getElementById("ch-prev-meta").textContent = String(fd.get("metaSemanalCla") || "");
    document.querySelector(".ch-cla-preview").style.setProperty("--cla-cor", String(fd.get("cor") || "#2b54ff"));
  };
  form.addEventListener("input", live);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    saveCla({
      nome: String(fd.get("nome") || ""),
      lema: String(fd.get("lema") || ""),
      metaSemanalCla: Number(fd.get("metaSemanalCla")) || 40,
      cor: String(fd.get("cor") || "#2b54ff"),
    });
    toast("Clã salvo (demo)");
    live();
  });
}
import { esc } from "../lib/esc.js";
import { toast } from "../lib/coach-ui.js";
import { fetchArtesMestre, enviarArteMestre, prepararQuadros, urlQuadro } from "../lib/arte-exercicio.js";

let cache = null;
let selId = "";
let filtro = "";
let modo = "duplo";

function listaFiltrada() {
  if (!cache) return [];
  const f = filtro.toLowerCase();
  return cache.exercicios.filter((e) => !f || e.nome.toLowerCase().includes(f) || e.id.includes(f));
}

function htmlGrid() {
  const lista = listaFiltrada();
  if (!lista.length) return `<p class="painel-sub">Nenhum exercício encontrado.</p>`;
  return lista
    .map(
      (e) => `<button type="button" class="ch-arte-card${selId === e.id ? " on" : ""}${cache.artes[e.id] ? " tem" : ""}" data-arte-id="${esc(e.id)}">
      <span class="ch-arte-badge">${cache.artes[e.id] ? "Com arte" : "Sem arte"}</span>
      <strong>${esc(e.nome)}</strong>
      <small>${esc(e.id)} · ${esc(e.grupo)}</small>
      ${cache.artes[e.id] ? `<div class="ch-arte-prev"><img src="${urlQuadro(e.id, 1)}" alt="" loading="lazy" width="80" height="80"><img src="${urlQuadro(e.id, 2)}" alt="" loading="lazy" width="80" height="80"></div>` : ""}
    </button>`,
    )
    .join("");
}

function htmlStats() {
  const lista = listaFiltrada();
  const com = lista.filter((e) => cache.artes[e.id]).length;
  return `<span>${com} com arte nesta lista</span><span>${cache.exercicios.length} no catálogo Ronin</span>`;
}

export async function renderAdminArtes() {
  try {
    cache = await fetchArtesMestre();
  } catch (e) {
    return `<div class="page">
      <header class="page-head"><h1>Artes dos exercícios</h1></header>
      <div class="placeholder-card"><strong>Não consegui carregar.</strong><p>${esc(e.message)}</p></div></div>`;
  }
  const showForm = !!selId && cache.exercicios.some((e) => e.id === selId);
  const ex = showForm ? cache.exercicios.find((e) => e.id === selId) : null;
  return `<div class="page ch-artes">
    <header class="page-head">
      <h1>Artes dos exercícios</h1>
      <p>Treino do Mestre Ronin — substitua a animação 3D do card por <strong>dois quadros</strong> (início e fim).</p>
    </header>
    <section class="ch-artes-panel">
      <div class="ch-artes-stats" id="arte-stats">${htmlStats()}</div>
      <label class="ch-field ch-artes-busca">Buscar
        <input type="search" id="arte-filtro" placeholder="Nome ou id (ex.: xt-barra)" value="${esc(filtro)}" autocomplete="off">
      </label>
      <div class="ch-artes-grid" id="arte-grid" role="list">${htmlGrid()}</div>
    </section>
    <section class="ch-artes-panel" id="arte-form"${showForm ? "" : " hidden"}>
      <h2 class="ch-artes-h2">Enviar arte</h2>
      <p class="painel-sub" id="arte-form-nome">${ex ? `${esc(ex.nome)} (${esc(ex.id)})` : ""}</p>
      <div class="ch-seg" role="tablist">
        <button type="button" class="${modo === "duplo" ? "on" : ""}" data-arte-modo="duplo">Uma imagem (2 painéis)</button>
        <button type="button" class="${modo === "par" ? "on" : ""}" data-arte-modo="par">Dois arquivos separados</button>
      </div>
      <div class="ch-arte-upload" id="arte-cam-duplo"${modo === "par" ? " hidden" : ""}>
        <label class="ch-field">Arquivo vertical (início em cima, fim embaixo)
          <input type="file" id="arte-file-duplo" accept="image/jpeg,image/png,image/webp">
        </label>
      </div>
      <div class="ch-arte-upload" id="arte-cam-par"${modo === "duplo" ? " hidden" : ""}>
        <label class="ch-field">Quadro 1 · início<input type="file" id="arte-file-1" accept="image/jpeg,image/png,image/webp"></label>
        <label class="ch-field">Quadro 2 · fim<input type="file" id="arte-file-2" accept="image/jpeg,image/png,image/webp"></label>
      </div>
      <div class="ch-arte-preview" id="arte-preview" hidden></div>
      <p class="gr-erro" id="arte-erro" hidden></p>
      <button type="button" class="ch-artes-salvar" id="arte-salvar" disabled>Salvar no app</button>
    </section>
  </div>`;
}

function el(id) {
  return document.getElementById(id);
}

function limpaInputs() {
  const duplo = el("arte-file-duplo");
  const f1 = el("arte-file-1");
  const f2 = el("arte-file-2");
  if (duplo) duplo.value = "";
  if (f1) f1.value = "";
  if (f2) f2.value = "";
  const prev = el("arte-preview");
  if (prev) {
    prev.hidden = true;
    prev.innerHTML = "";
  }
  const err = el("arte-erro");
  if (err) err.hidden = true;
  const btn = el("arte-salvar");
  if (btn) btn.disabled = true;
}

function atualizaPreview() {
  const prev = el("arte-preview");
  const err = el("arte-erro");
  const btn = el("arte-salvar");
  if (!prev || !selId || !btn) return;
  err.hidden = true;
  prev.hidden = true;
  prev.innerHTML = "";
  const duplo = el("arte-file-duplo")?.files?.[0];
  const f1 = el("arte-file-1")?.files?.[0];
  const f2 = el("arte-file-2")?.files?.[0];
  const pronto = modo === "duplo" ? !!duplo : !!(f1 && f2);
  btn.disabled = !pronto;
  if (!pronto) return;
  prepararQuadros(modo === "duplo" ? { duplo } : { inicio: f1, fim: f2 })
    .then(({ quadro1, quadro2 }) => {
      prev.hidden = false;
      prev.innerHTML = `<figure><img src="data:image/webp;base64,${quadro1}" alt="Início"><figcaption>1 · Início</figcaption></figure>
        <figure><img src="data:image/webp;base64,${quadro2}" alt="Fim"><figcaption>2 · Fim</figcaption></figure>`;
    })
    .catch((e) => {
      err.textContent = e.message;
      err.hidden = false;
      btn.disabled = true;
    });
}

function selecionarExercicio(id) {
  selId = id;
  const form = el("arte-form");
  const ex = cache?.exercicios.find((e) => e.id === id);
  if (form) form.hidden = false;
  const nome = el("arte-form-nome");
  if (nome) nome.textContent = ex ? `${ex.nome} (${ex.id})` : id;
  limpaInputs();
  document.querySelectorAll(".ch-arte-card").forEach((c) => c.classList.toggle("on", c.dataset.arteId === selId));
  form?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

async function repintarMain() {
  const main = document.querySelector(".main");
  if (!main) return;
  const id = selId;
  main.innerHTML = await renderAdminArtes();
  selId = id;
  afterAdminArtesPaint();
  if (id) selecionarExercicio(id);
}

export function afterAdminArtesPaint() {
  el("arte-filtro")?.addEventListener("input", (e) => {
    filtro = e.target.value.trim().toLowerCase();
    const grid = el("arte-grid");
    const stats = el("arte-stats");
    if (grid) grid.innerHTML = htmlGrid();
    if (stats) stats.innerHTML = htmlStats();
    grid?.querySelectorAll("[data-arte-id]").forEach((b) => {
      b.addEventListener("click", () => selecionarExercicio(b.dataset.arteId));
    });
  });

  document.querySelectorAll("[data-arte-id]").forEach((b) => {
    b.addEventListener("click", () => selecionarExercicio(b.dataset.arteId));
  });

  document.querySelectorAll("[data-arte-modo]").forEach((b) => {
    b.addEventListener("click", () => {
      modo = b.dataset.arteModo;
      document.querySelectorAll("[data-arte-modo]").forEach((x) => x.classList.toggle("on", x === b));
      el("arte-cam-duplo").hidden = modo !== "duplo";
      el("arte-cam-par").hidden = modo !== "par";
      limpaInputs();
    });
  });

  ["arte-file-duplo", "arte-file-1", "arte-file-2"].forEach((id) => el(id)?.addEventListener("change", atualizaPreview));

  el("arte-salvar")?.addEventListener("click", async () => {
    const btn = el("arte-salvar");
    const err = el("arte-erro");
    btn.disabled = true;
    const rotulo = btn.textContent;
    btn.textContent = "Salvando…";
    err.hidden = true;
    try {
      const duplo = el("arte-file-duplo")?.files?.[0];
      const f1 = el("arte-file-1")?.files?.[0];
      const f2 = el("arte-file-2")?.files?.[0];
      const { quadro1, quadro2 } = await prepararQuadros(modo === "duplo" ? { duplo } : { inicio: f1, fim: f2 });
      await enviarArteMestre(selId, quadro1, quadro2);
      toast("Arte salva! O card no app do aluno já usa os novos quadros.");
      await repintarMain();
    } catch (e) {
      err.textContent = e.message;
      err.hidden = false;
      btn.textContent = rotulo;
      btn.disabled = false;
    }
  });
}
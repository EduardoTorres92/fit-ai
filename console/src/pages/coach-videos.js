import { addVideo, getAlunos, getVideos } from "../data/mock-coach.js";
import { pushAviso } from "../lib/coach-demo-bridge.js";
import { esc } from "../lib/esc.js";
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

function destinoRotulo(v) {
  if (v.destino === "cla") return "Clã inteiro";
  const al = getAlunos().find((a) => a.id === v.destino);
  return al ? al.nome : String(v.destino || "—");
}

function historico() {
  return getVideos()
    .map(
      (v) => `<li><b>${esc(v.titulo)}</b><small>${esc(destinoRotulo(v))} · ${new Date(v.ts).toLocaleDateString("pt-BR")}</small></li>`,
    )
    .join("");
}

export function renderCoachVideos() {
  const q = parseRotaQuery();
  const alunoPre = q.aluno || "";
  const opts = `<option value="cla">Clã inteiro</option>${getAlunos()
    .map((a) => `<option value="${esc(a.id)}"${a.id === alunoPre ? " selected" : ""}>${esc(a.nome)}</option>`)
    .join("")}`;
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>Vídeos</h1><p>Envie correções e referências de execução.</p></header>
    <section class="painel-sec">
      <h2>Enviar vídeo</h2>
      <form class="ch-form" id="ch-form-video">
        <label class="fld">Título<input name="titulo" required maxlength="100" placeholder="Ex.: Agachamento — joelho"></label>
        <label class="fld">URL (YouTube ou link)<input name="url" type="url" placeholder="https://…"></label>
        <p class="painel-sub">Deixe vazio para usar o vídeo de exemplo da demo.</p>
        <label class="fld">Destino<select name="destino">${opts}</select></label>
        <button type="submit" class="gr-btn primario">Enviar</button>
      </form>
    </section>
    <section class="painel-sec">
      <h2>Histórico</h2>
      <ul class="ch-hist" id="ch-hist-video">${historico()}</ul>
    </section>
  </div>`;
}

export function afterCoachVideosPaint() {
  document.getElementById("ch-form-video")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const titulo = String(fd.get("titulo") || "").trim();
    const url = String(fd.get("url") || "").trim();
    const destino = String(fd.get("destino") || "cla");
    addVideo({ titulo, url, destino });
    pushAviso({ tipo: "video", titulo: `Vídeo do coach: ${titulo}`, texto: "Abra o app para ver a mensagem na home." });
    document.getElementById("ch-hist-video").innerHTML = historico();
    toast("Vídeo enviado (demo) — aviso na home do aluno");
    e.target.reset();
  });
}
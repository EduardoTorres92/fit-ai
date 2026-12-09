import { carregarEquipe, equipeEmCache, postarVideo, videosPostados } from "../data/coach-dados.js";
import { esc } from "../lib/esc.js";
import { semEquipe, toast } from "../lib/coach-ui.js";

const historico = (vs) => vs.length
  ? vs.map((v) => `<li><b>${esc(String(v.texto || "").replace(/^🎬\s*/, ""))}</b><small>${new Date(v.criado_em).toLocaleDateString("pt-BR")} · <a href="${esc(v.treino?.url || "#")}" target="_blank" rel="noopener noreferrer">abrir vídeo</a></small></li>`).join("")
  : `<li class="ch-vazio">Nenhum vídeo enviado ainda.</li>`;

export async function renderCoachVideos() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const vs = await videosPostados(eq).catch(() => []);
  return `<div class="page">
    <header class="page-head"><h1>Vídeos</h1><p>Correções e referências de execução para a equipe ${esc(eq.grupo.nome)}.</p></header>
    <section class="painel-sec">
      <h2>Enviar vídeo</h2>
      <form class="ch-form" id="ch-form-video">
        <label class="fld">Título<input name="titulo" required maxlength="100" placeholder="Ex.: Agachamento — joelho"></label>
        <label class="fld">Link do vídeo (YouTube, Drive…)<input name="url" type="url" required pattern="https://.*" placeholder="https://…"></label>
        <p class="painel-sub">O vídeo vai para o mural da guilda ${esc(eq.grupo.nome)}, com o botão para assistir.</p>
        <button type="submit" class="gr-btn primario">Enviar à equipe</button>
      </form>
    </section>
    <section class="painel-sec">
      <h2>Enviados</h2>
      <ul class="ch-hist" id="ch-hist-video">${historico(vs)}</ul>
    </section>
  </div>`;
}

export function afterCoachVideosPaint() {
  document.getElementById("ch-form-video")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const eq = equipeEmCache(), fd = new FormData(e.target), btn = e.target.querySelector("button[type=submit]");
    const titulo = String(fd.get("titulo") || "").trim().slice(0, 100), url = String(fd.get("url") || "").trim();
    if (!eq || !titulo || !/^https:\/\//i.test(url)) { toast("Use um link que comece com https://"); return; }
    btn.disabled = true;
    try {
      await postarVideo(eq, { titulo, url });
      document.getElementById("ch-hist-video").innerHTML = historico(await videosPostados(eq).catch(() => []));
      toast("Vídeo enviado ao mural da equipe");
      e.target.reset();
    } catch {
      toast("Não consegui enviar agora.");
    }
    btn.disabled = false;
  });
}

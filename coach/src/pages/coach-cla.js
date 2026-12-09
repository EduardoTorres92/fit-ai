import { atualizarMeta, carregarEquipe, cartaTogether, equipeEmCache, MIN_ATIVOS } from "../data/coach-dados.js";
import { esc } from "../lib/esc.js";
import { semEquipe, toast } from "../lib/coach-ui.js";

export async function renderCoachCla() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const g = eq.grupo, dono = g.dono === eq.uid, tw = cartaTogether(eq);
  return `<div class="page">
    <header class="page-head"><h1>Equipe</h1><p>Dados da guilda ${esc(g.nome)} no app.</p></header>
    <div class="ch-cla-grid">
      <form class="painel-sec ch-form" id="ch-form-cla">
        <h2>Meta coletiva</h2>
        <label class="fld">Meta semanal da guilda (treinos)<input name="meta" type="number" min="1" max="500" value="${Number(g.meta_semanal) || 1}" ${dono ? "" : "disabled"}></label>
        ${dono ? `<button type="submit" class="gr-btn primario">Salvar</button>` : `<p class="painel-sub">Só quem criou a guilda pode mudar a meta.</p>`}
        <p class="painel-sub">Código de convite: <b>${esc(g.codigo || "—")}</b> · ${eq.membros.length} membros</p>
      </form>
      <div class="painel-sec ch-cla-preview">
        <img src="/assets/guildas/mini/assa-abloy-together.jpg" alt="" width="80" height="80" class="ch-cla-emblema">
        <h2>${esc(g.nome)}</h2>
        <p>Together we are</p>
        <p class="painel-sub">Carta coletiva: mais da metade dos ativos no nível 10, com pelo menos ${MIN_ATIVOS} ativos.<br>Hoje: <b>${tw.ativos}</b> ativos · <b>${tw.ok}</b> no nível 10${tw.batida ? " · meta batida ✓" : ""}</p>
      </div>
    </div>
  </div>`;
}

export function afterCoachClaPaint() {
  document.getElementById("ch-form-cla")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const eq = equipeEmCache(), n = parseInt(new FormData(e.target).get("meta"), 10);
    if (!eq || !(n > 0 && n <= 500)) return;
    try { await atualizarMeta(eq, n); toast("Meta salva"); } catch { toast("Não consegui salvar a meta."); }
  });
}

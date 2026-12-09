import { esc } from "../lib/esc.js";
import { bannerDemo } from "../lib/coach-ui.js";

export function renderCoachStub(titulo, descricao) {
  return `<div class="page">
    ${bannerDemo()}
    <header class="page-head"><h1>${esc(titulo)}</h1><p>${esc(descricao)}</p></header>
    <div class="placeholder-card"><strong>Em construção</strong><p>Esta tela faz parte da nova área do coach. O layout completo está no arquivo Figma de referência.</p></div>
  </div>`;
}

export function afterCoachStubPaint() {}
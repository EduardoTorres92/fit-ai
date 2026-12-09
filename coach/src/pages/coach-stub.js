import { esc } from "../lib/esc.js";

export function renderCoachStub(titulo, descricao) {
  return `<div class="page">
    <header class="page-head"><h1>${esc(titulo)}</h1><p>${esc(descricao)}</p></header>
    <div class="placeholder-card"><strong>Em construção</strong><p>Esta tela ainda não tem dados para mostrar.</p></div>
  </div>`;
}

export function afterCoachStubPaint() {}

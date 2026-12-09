import { esc } from "./esc.js";
import { EQUIPE_NOME } from "../data/coach-dados.js";

export const ALERTA_TIPOS = {
  sem_treino_7d: { rotulo: "Sem treinar há 7+ dias", cor: "crit" },
  queda_frequencia: { rotulo: "Queda na frequência", cor: "warn" },
  meta_nao_atingida: { rotulo: "Meta não atingida", cor: "warn" },
  meta_batida: { rotulo: "Meta da semana batida", cor: "ok" },
};

export function badgeAlerta(tipo) {
  const t = ALERTA_TIPOS[tipo] || { rotulo: tipo, cor: "muted" };
  return `<span class="ch-badge ch-alerta-${t.cor}">${esc(t.rotulo)}</span>`;
}

export function avatarInicial(nome, cor = "#2b54ff", px = 40) {
  const letra = (String(nome || "?")[0] || "?").toUpperCase();
  return `<span class="ch-av" style="--av:${esc(cor)};width:${px}px;height:${px}px;font-size:${Math.round(px * 0.4)}px">${esc(letra)}</span>`;
}

// Foto da conta do atleta (Google ou enviada no app); sem foto, a inicial
export function avatarAluno(a, px = 40) {
  if (a?.foto && /^https:\/\//i.test(a.foto)) return `<img class="ch-av ch-av-foto" src="${esc(a.foto)}" alt="" width="${px}" height="${px}" style="width:${px}px;height:${px}px" referrerpolicy="no-referrer" loading="lazy">`;
  return avatarInicial(a?.nome, a?.cor, px);
}

export function semEquipe() {
  return `<div class="page"><div class="placeholder-card"><strong>Você ainda não está na guilda ${esc(EQUIPE_NOME)}.</strong>
    <p>A área do coach acompanha os membros da guilda ${esc(EQUIPE_NOME)}. Entre nela pelo app (Guilda → código de convite) e volte aqui.</p></div></div>`;
}

let toastEl = null;
let toastTm = null;

export function toast(msg, root = document) {
  toastEl?.remove();
  toastEl = document.createElement("p");
  toastEl.className = "gr-aviso";
  toastEl.textContent = msg;
  (root.body || document.body).appendChild(toastEl);
  clearTimeout(toastTm);
  toastTm = setTimeout(() => {
    toastEl?.remove();
    toastEl = null;
  }, 2800);
}

import { esc } from "./esc.js";

export const ALERTA_TIPOS = {
  sem_treino_7d: { rotulo: "Sem treinar há 7+ dias", cor: "crit" },
  queda_frequencia: { rotulo: "Queda na frequência", cor: "warn" },
  meta_nao_atingida: { rotulo: "Meta não atingida", cor: "warn" },
  estagnacao: { rotulo: "Evolução estagnada", cor: "muted" },
  novo_pr: { rotulo: "Novo recorde pessoal", cor: "ok" },
  revisao_planejamento: { rotulo: "Revisar planejamento", cor: "info" },
};

export function bannerDemo() {
  return `<p class="ch-demo" role="status">Modo apresentação — dados simulados</p>`;
}

export function badgeAlerta(tipo) {
  const t = ALERTA_TIPOS[tipo] || { rotulo: tipo, cor: "muted" };
  return `<span class="ch-badge ch-alerta-${t.cor}">${esc(t.rotulo)}</span>`;
}

export function avatarInicial(nome, cor = "#2b54ff", px = 40) {
  const letra = (String(nome || "?")[0] || "?").toUpperCase();
  return `<span class="ch-av" style="--av:${esc(cor)};width:${px}px;height:${px}px;font-size:${Math.round(px * 0.4)}px">${esc(letra)}</span>`;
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
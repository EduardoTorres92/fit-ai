import { addDias, carregarEquipe, criarDesafio, desafioDaSemana, equipeEmCache, feitosDe, hojeKey, MEDIDAS, segundaDe } from "../data/coach-dados.js";
import { esc, dataLonga } from "../lib/esc.js";
import { semEquipe, toast } from "../lib/coach-ui.js";

function lista(eq) {
  if (!eq.desafios.length) return `<p class="ch-vazio">Nenhum desafio nas últimas 12 semanas.</p>`;
  const hoje = hojeKey(), n = eq.alunos.length;
  return eq.desafios.map((d) => {
    const ativo = (d.prazo || addDias(d.semana, 6)) >= hoje, f = feitosDe(eq, d);
    return `<article class="ch-des-card">
        <header><b>${esc(d.titulo)}</b><span class="ch-tag ${ativo ? "ativo" : "concluido"}">${ativo ? "ativo" : "encerrado"}</span></header>
        ${d.descricao ? `<p>${esc(d.descricao)}</p>` : ""}
        <small>Semana de ${dataLonga(d.semana)} · prazo ${dataLonga(d.prazo || addDias(d.semana, 6))} · ${esc(MEDIDAS[d.medida] || "Só cumprir")} · ${f} de ${n} atletas cumpriram</small>
      </article>`;
  }).join("");
}

export async function renderCoachDesafios() {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const hoje = hojeKey(), dom = addDias(segundaDe(hoje), 6), ja = desafioDaSemana(eq);
  const form = ja
    ? `<p class="painel-sub">A equipe já tem o desafio desta semana: <b>${esc(ja.titulo)}</b>. O próximo pode ser lançado a partir de ${dataLonga(addDias(segundaDe(hoje), 7))}.</p>`
    : `<form class="ch-form" id="ch-form-desafio">
        <label class="fld">Título<input name="titulo" required maxlength="80" placeholder="Ex.: Semana do core"></label>
        <label class="fld">Descrição<textarea name="descricao" class="ch-textarea" rows="2" maxlength="500" placeholder="Ex.: 200 abdominais acumulados na semana"></textarea></label>
        <label class="fld">Como medir<select name="medida">${Object.entries(MEDIDAS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label>
        <label class="fld">Prazo<input name="prazo" type="date" min="${hoje}" max="${dom}" value="${dom}"></label>
        <p class="painel-sub">Aparece para todos os atletas da guilda ${esc(eq.grupo.nome)} no app, na aba da guilda.</p>
        <button type="submit" class="gr-btn primario">Lançar desafio da semana</button>
      </form>`;
  return `<div class="page">
    <header class="page-head"><h1>Desafios</h1><p>Um desafio por semana para a equipe ${esc(eq.grupo.nome)}.</p></header>
    <section class="painel-sec">
      <h2>Desafio desta semana</h2>
      ${form}
    </section>
    <section class="painel-sec">
      <h2>Desafios da equipe</h2>
      <div class="ch-des-lista" id="ch-des-lista">${lista(eq)}</div>
    </section>
  </div>`;
}

export function afterCoachDesafiosPaint() {
  const form = document.getElementById("ch-form-desafio");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const eq = equipeEmCache(), fd = new FormData(form), btn = form.querySelector("button[type=submit]");
    const titulo = String(fd.get("titulo") || "").trim().slice(0, 80);
    if (!eq || !titulo) return;
    btn.disabled = true;
    try {
      await criarDesafio(eq, { titulo, descricao: String(fd.get("descricao") || "").trim().slice(0, 500), medida: String(fd.get("medida")), prazo: String(fd.get("prazo") || "") || null });
      toast("Desafio lançado para a equipe");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    } catch (err) {
      btn.disabled = false;
      toast(/duplicate|unique/i.test(err?.message || "") ? "A equipe já tem o desafio desta semana." : "Não consegui lançar o desafio agora.");
    }
  });
}

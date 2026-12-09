import { alunoDe, arquivarPlano, carregarCatalogo, carregarEquipe, DIAS_SEMANA, equipeEmCache, gerarPlanoIA, planoDe, planosDaEquipe, salvarPlano, temPeso, ultimasCargas } from "../data/coach-dados.js";
import { esc, dataLonga } from "../lib/esc.js";
import { avatarAluno, semEquipe, toast } from "../lib/coach-ui.js";

const CURTO = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const CATS = { ac: "Academia", cal: "Calistenia" };
const EQUIP = { barra: "barra", halter: "halter", maquina: "máquina", polia: "polia", corpo: "peso do corpo", cardio: "cardio", paralela: "paralelas" };
const equipDe = (e) => (e.cat === "cal" && e.equip === "barra" ? "barra fixa" : EQUIP[e.equip] || e.equip || "");
const diaData = (iso) => (iso ? dataLonga(String(iso).slice(0, 10)) : "—");

/* Editor: o rascunho fica aqui até "Enviar ao aluno"; os campos atualizam o rascunho sem redesenhar a tela */
let ed = null;

const novoDia = (dia) => ({ dia, titulo: `Treino de ${DIAS_SEMANA[dia]}`, foco: "", exercicios: [] });
const diaDe = (dia) => ed.plano.dias.find((d) => d.dia === dia) || null;

function exPadrao(e) {
  const tempo = e.med === "s" || /prancha|isometr/i.test(e.id);
  if (e.grupo === "Cardio" && e.cat === "ac") return { id: e.id, series: 1, reps: "20 min", descanso: 0 };
  return { id: e.id, series: 3, reps: tempo ? "30 s" : e.cat === "cal" ? "12" : "10-12", descanso: e.cat === "cal" ? 45 : 90 };
}

/* ---------- Lista ---------- */
async function renderLista(eq) {
  const planos = await planosDaEquipe(eq).catch(() => ({}));
  const comPlano = eq.alunos.filter((a) => planos[a.id]).length;
  const linhas = eq.alunos.map((a) => {
    const p = planos[a.id], nd = p?.dados?.dias?.length || 0;
    return `<a class="ch-aluno-row" href="#/coach/planos/${encodeURIComponent(a.id)}">
      ${avatarAluno(a, 40)}
      <span class="ch-aluno-info"><b>${esc(a.nome)}</b><small>${p ? `${esc(p.nome)} · ${nd} ${nd === 1 ? "treino" : "treinos"} por semana · atualizado em ${diaData(p.atualizado_em)}${p.coach_id !== eq.uid ? " · enviado por outro coach" : ""}` : "Sem plano do coach"}</small></span>
      <span class="ch-aluno-meta"><span class="ch-tag ${p ? "ativo" : "concluido"}">${p ? "com plano" : "sem plano"}</span></span>
      <span class="gr-btn">${p ? "Editar plano" : "Criar plano"}</span>
    </a>`;
  }).join("") || `<p class="ch-vazio">Ainda não há atletas na equipe.</p>`;
  return `<div class="page">
    <header class="page-head"><h1>Planos de treino</h1><p>${comPlano} de ${eq.alunos.length} atletas com plano do coach. O plano aparece no app do aluno como o programa "Plano do coach".</p></header>
    <input class="us-busca" type="search" id="ch-pl-busca" placeholder="Buscar atleta">
    <div class="ch-lista-alunos" id="ch-pl-lista">${linhas}</div>
  </div>`;
}

/* ---------- Editor ---------- */
function cabecalho() {
  const a = ed.aluno, at = ed.atual;
  const status = at ? `Plano ativo desde ${diaData(at.criado_em)} · atualizado em ${diaData(at.atualizado_em)}${at.coach_id !== ed.uid ? " · enviado por outro coach (salvar cria um novo plano seu)" : ""}` : "Este atleta ainda não tem plano do coach.";
  return `<p class="ch-voltar"><a href="#/coach/planos">‹ Planos de treino</a></p>
    <header class="page-head ch-ficha-head">${avatarAluno(a, 56)}<div><h1>${esc(a.nome)}</h1><p>${esc(status)}</p></div></header>`;
}

const SEL = (nome, rot, ops) => `<label class="fld">${rot}<select name="${nome}">${ops.map((o) => `<option>${esc(o)}</option>`).join("")}</select></label>`;
function formIA() {
  if (!ed.iaAberta) return "";
  const dias = new Set(ed.plano.dias.map((d) => d.dia));
  return `<form class="ch-pl-ia" id="ch-pl-ia">
    <p class="painel-sub">A IA monta um rascunho com exercícios do catálogo; você revisa e ajusta antes de enviar. Conta no seu limite diário de perguntas ao Coach.</p>
    <div class="ch-pl-ia-grid">
      ${SEL("objetivo", "Objetivo", ["Ganhar massa muscular", "Perder gordura", "Definir", "Ganhar força", "Resistência e condicionamento", "Saúde"])}
      ${SEL("experiencia", "Experiência", ["Iniciante", "Menos de 6 meses", "De 6 meses a 2 anos", "Mais de 2 anos"])}
      ${SEL("local", "Onde treina", ["Academia completa", "Academia simples", "Em casa com halteres", "Barra fixa e peso do corpo", "Só peso do corpo"])}
      ${SEL("tempo", "Tempo por treino", ["30 min", "45 min", "1 hora", "1h30"])}
      ${SEL("sexo", "Sexo", ["Prefiro não dizer", "Masculino", "Feminino"])}
      <label class="fld">Idade<input name="idade" type="number" min="14" max="99" placeholder="opcional"></label>
      <label class="fld">Peso (kg)<input name="peso" type="number" min="30" max="300" placeholder="opcional"></label>
    </div>
    <fieldset class="ch-pl-dias-ia"><legend>Dias de treino</legend>${CURTO.map((c, i) => `<label><input type="checkbox" name="dias" value="${i}" ${dias.has(i) || (!dias.size && [0, 2, 4].includes(i)) ? "checked" : ""}> ${c}</label>`).join("")}</fieldset>
    <label class="fld">Limitações, dores ou pedidos<textarea name="limitacoes" class="ch-textarea" rows="2" maxlength="400" placeholder="Ex.: dor no ombro direito; quer foco em pernas"></textarea></label>
    <div class="ch-pl-acoes"><button type="submit" class="gr-btn primario" ${ed.gerando ? "disabled" : ""}>${ed.gerando ? "A IA está montando o plano… (até 1 min)" : "Gerar rascunho"}</button>
      <button type="button" class="gr-btn" data-pl="ia-fechar">Cancelar</button></div>
    ${ed.plano.dias.some((d) => d.exercicios.length) ? `<p class="painel-sub">Gerar substitui os exercícios que estão no editor.</p>` : ""}
  </form>`;
}

function linhaEx(x, i, n) {
  const e = ed.cat.porId[x.id];
  if (!e) return "";
  const u = ed.cargas[x.id];
  const ultimo = u ? `Último registro (${dataLonga(u.data)}): ${u.series} ${u.series === 1 ? "série" : "séries"}${u.kg ? ` · ${String(u.kg).replace(".", ",")} kg` : ""} · ${u.reps} reps` : "Sem registro deste exercício ainda";
  return `<li class="ch-pl-ex">
    <div class="ch-pl-ex-top">
      <span class="ch-pl-ord">${i + 1}</span>
      <div class="ch-pl-ex-nome"><b>${esc(e.nome)}</b><small>${esc(e.grupo)} · ${esc(equipDe(e))} · ${CATS[e.cat]}</small><small class="ch-pl-ult">${esc(ultimo)}</small></div>
      <div class="ch-pl-ex-bts">
        <button type="button" class="gr-btn" data-pl="subir" data-i="${i}" ${i === 0 ? "disabled" : ""} aria-label="Subir">↑</button>
        <button type="button" class="gr-btn" data-pl="descer" data-i="${i}" ${i === n - 1 ? "disabled" : ""} aria-label="Descer">↓</button>
        <button type="button" class="gr-btn perigo" data-pl="remover" data-i="${i}" aria-label="Remover">✕</button>
      </div>
    </div>
    <div class="ch-pl-campos">
      <label class="fld">Séries<input type="number" min="1" max="10" data-f="series" data-i="${i}" value="${x.series}"></label>
      <label class="fld">Repetições<input maxlength="20" data-f="reps" data-i="${i}" value="${esc(x.reps)}" placeholder="10-12, máx, 30 s"></label>
      ${temPeso(e) ? `<label class="fld">Carga (kg)<input type="number" min="0" max="500" step="0.5" data-f="carga" data-i="${i}" value="${x.carga ?? ""}" placeholder="${u?.kg ? String(u.kg) : "—"}"></label>` : ""}
      <label class="fld">Descanso (s)<input type="number" min="0" max="600" step="5" data-f="descanso" data-i="${i}" value="${x.descanso}"></label>
      <label class="fld ch-pl-obs">Execução / observação<input maxlength="160" data-f="obs" data-i="${i}" value="${esc(x.obs || "")}" placeholder="${esc(String(e.exec || "").slice(0, 70))}…"></label>
    </div>
  </li>`;
}

function busca() {
  const d = diaDe(ed.dia), ja = new Set((d?.exercicios || []).map((x) => x.id));
  const q = ed.q.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const res = ed.cat.lista.filter((e) => (!ed.fCat || e.cat === ed.fCat) && (!ed.fGrupo || e.grupo === ed.fGrupo) && (!q || norm(`${e.nome} ${e.musculos} ${e.grupo}`).includes(q)));
  const grupos = [...new Set(ed.cat.lista.filter((e) => !ed.fCat || e.cat === ed.fCat).map((e) => e.grupo))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const itens = res.slice(0, 40).map((e) => `<li><div><b>${esc(e.nome)}</b><small>${esc(e.grupo)} · ${esc(equipDe(e))} · ${CATS[e.cat]}</small></div>
      <button type="button" class="gr-btn ${ja.has(e.id) ? "" : "primario"}" data-pl="add" data-id="${esc(e.id)}" ${ja.has(e.id) ? "disabled" : ""}>${ja.has(e.id) ? "No treino" : "+ Adicionar"}</button></li>`).join("");
  return `<div class="ch-pl-busca">
    <h3>Adicionar exercício</h3>
    <div class="ch-pl-filtros">
      <input class="us-busca" type="search" id="ch-pl-q" placeholder="Buscar por nome ou músculo" value="${esc(ed.q)}">
      <select id="ch-pl-fcat"><option value="">Academia e Calistenia</option>${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${ed.fCat === k ? "selected" : ""}>${v}</option>`).join("")}</select>
      <select id="ch-pl-fgrupo"><option value="">Todos os grupos</option>${grupos.map((g) => `<option ${ed.fGrupo === g ? "selected" : ""}>${esc(g)}</option>`).join("")}</select>
    </div>
    <ul class="ch-pl-res">${itens || `<li class="ch-vazio">Nenhum exercício com esse filtro.</li>`}</ul>
    ${res.length > 40 ? `<p class="painel-sub">Mostrando 40 de ${res.length}. Refine a busca.</p>` : ""}
  </div>`;
}

function editorDia() {
  const d = diaDe(ed.dia);
  if (!d) return `<div class="ch-pl-descanso"><p><b>${DIAS_SEMANA[ed.dia]}</b> é dia de descanso.</p><button type="button" class="gr-btn primario" data-pl="dia-add">Transformar em dia de treino</button></div>`;
  const n = d.exercicios.length;
  return `<div class="ch-pl-dia-cab">
      <label class="fld">Título do treino<input maxlength="60" data-d="titulo" value="${esc(d.titulo)}"></label>
      <label class="fld">Foco<input maxlength="20" data-d="foco" value="${esc(d.foco)}" placeholder="Ex.: Peito"></label>
      <button type="button" class="gr-btn perigo" data-pl="dia-remover">Virar descanso</button>
    </div>
    <ol class="ch-pl-exs">${d.exercicios.map((x, i) => linhaEx(x, i, n)).join("") || `<li class="ch-vazio">Nenhum exercício ainda. Use a busca abaixo.</li>`}</ol>
    ${busca()}`;
}

function editorHtml() {
  const P = ed.plano;
  const abas = CURTO.map((c, i) => { const d = diaDe(i); return `<button type="button" class="ch-chip ${i === ed.dia ? "on" : ""} ${d ? "treino" : ""}" data-pl="dia" data-dia="${i}">${c}${d ? ` · ${d.exercicios.length}` : ""}</button>`; }).join("");
  const nTreinos = P.dias.filter((d) => d.exercicios.length).length;
  return `${cabecalho()}
    <section class="painel-sec">
      <h2>Plano</h2>
      <div class="ch-pl-meta">
        <label class="fld">Nome do plano<input maxlength="60" id="ch-pl-nome" value="${esc(P.nome)}" placeholder="Ex.: Hipertrofia ABC"></label>
        <label class="fld">Divisão<input maxlength="30" id="ch-pl-divisao" value="${esc(P.divisao || "")}" placeholder="Ex.: ABC, Full body"></label>
      </div>
      <label class="fld">Orientação geral para o aluno<textarea id="ch-pl-resumo" class="ch-textarea" rows="2" maxlength="400" placeholder="Ex.: foco em técnica nas 2 primeiras semanas">${esc(P.resumo || "")}</textarea></label>
      <div class="ch-pl-acoes"><button type="button" class="gr-btn" data-pl="ia-abrir" ${ed.iaAberta ? "disabled" : ""}>✨ Gerar com a IA</button></div>
      ${formIA()}
      ${ed.iaMsg ? `<div class="ch-pl-iamsg"><b>Rascunho da IA</b><p>${esc(ed.iaMsg)}</p></div>` : ""}
    </section>
    <section class="painel-sec">
      <h2>Semana</h2>
      <p class="painel-sub">${nTreinos} ${nTreinos === 1 ? "dia de treino" : "dias de treino"}. Escolha o dia para montar ou ajustar.</p>
      <div class="ch-chips ch-pl-abas">${abas}</div>
      <div id="ch-pl-dia">${editorDia()}</div>
    </section>
    <div class="ch-pl-rodape">
      <button type="button" class="gr-btn primario" data-pl="enviar" ${ed.salvando ? "disabled" : ""}>${ed.salvando ? "Enviando…" : ed.atual && ed.atual.coach_id === ed.uid ? "Salvar e enviar ao aluno" : "Enviar ao aluno"}</button>
      ${ed.atual ? `<button type="button" class="gr-btn perigo" data-pl="arquivar">Encerrar plano</button>` : ""}
      <span class="painel-sub">${ed.sujo ? "Alterações ainda não enviadas." : ed.atual ? "O aluno já está com esta versão." : ""}</span>
    </div>`;
}

async function abrirEditor(eq, id) {
  const a = alunoDe(eq, id);
  if (!a) return `<div class="page"><header class="page-head"><h1>Plano de treino</h1></header><div class="placeholder-card"><strong>Não encontrei este atleta na equipe.</strong><p><a href="#/coach/planos">Voltar</a></p></div></div>`;
  if (!ed || ed.aluno.id !== id) {
    const [cat, atual, cargas] = await Promise.all([carregarCatalogo(), planoDe(id), ultimasCargas(id).catch(() => ({}))]);
    const plano = atual?.dados ? structuredClone(atual.dados) : { nome: "Plano do coach", divisao: "", resumo: "", progressao: "", dias: [] };
    plano.dias = (plano.dias || []).map((d) => ({ ...novoDia(d.dia), ...d, exercicios: (d.exercicios || []).filter((x) => cat.porId[x.id]) }));
    ed = { aluno: a, uid: eq.uid, cat, atual, cargas, plano, dia: plano.dias[0]?.dia ?? 0, q: "", fCat: "", fGrupo: "", iaAberta: !plano.dias.length, iaMsg: "", gerando: false, salvando: false, sujo: false };
  }
  return `<div class="page ch-pl" id="ch-pl">${editorHtml()}</div>`;
}

export async function renderCoachPlanos(r) {
  const eq = await carregarEquipe();
  if (!eq.grupo) return semEquipe();
  const m = r.match(/^#\/coach\/planos\/([^/?]+)/);
  if (m) return abrirEditor(eq, decodeURIComponent(m[1]));
  ed = null;
  return renderLista(eq);
}

/* ---------- Eventos ---------- */
const pintar = () => { const el = document.getElementById("ch-pl"); if (el) el.innerHTML = editorHtml(); };
const pintarDia = () => { const el = document.getElementById("ch-pl-dia"); if (el) el.innerHTML = editorDia(); };
const pintarBusca = () => {
  const el = document.querySelector("#ch-pl-dia .ch-pl-busca");
  if (!el) return;
  const foco = document.activeElement?.id, pos = document.activeElement?.selectionStart;
  el.outerHTML = busca();
  if (foco === "ch-pl-q") { const q = document.getElementById("ch-pl-q"); q.focus(); q.setSelectionRange(pos, pos); }
};
const sujar = () => { ed.sujo = true; const s = document.querySelector(".ch-pl-rodape .painel-sub"); if (s) s.textContent = "Alterações ainda não enviadas."; };

function aoClicar(ev) {
  const b = ev.target.closest("[data-pl]");
  if (!b || !ed) return;
  const acao = b.dataset.pl, d = diaDe(ed.dia), i = Number(b.dataset.i);
  if (acao === "dia") { ed.dia = Number(b.dataset.dia); pintar(); return; }
  if (acao === "dia-add") { ed.plano.dias.push(novoDia(ed.dia)); ed.plano.dias.sort((x, y) => x.dia - y.dia); sujar(); pintar(); return; }
  if (acao === "dia-remover") {
    if (d?.exercicios.length && !confirm(`Tirar os ${d.exercicios.length} exercícios de ${DIAS_SEMANA[ed.dia]} e deixar como descanso?`)) return;
    ed.plano.dias = ed.plano.dias.filter((x) => x.dia !== ed.dia); sujar(); pintar(); return;
  }
  if (acao === "add" && d) { const e = ed.cat.porId[b.dataset.id]; if (e) { d.exercicios.push(exPadrao(e)); if (!d.foco) d.foco = e.grupo; sujar(); pintar(); } return; }
  if (acao === "remover" && d) { d.exercicios.splice(i, 1); sujar(); pintar(); return; }
  if ((acao === "subir" || acao === "descer") && d) {
    const j = acao === "subir" ? i - 1 : i + 1;
    if (j < 0 || j >= d.exercicios.length) return;
    [d.exercicios[i], d.exercicios[j]] = [d.exercicios[j], d.exercicios[i]]; sujar(); pintarDia(); return;
  }
  if (acao === "ia-abrir") { ed.iaAberta = true; pintar(); return; }
  if (acao === "ia-fechar") { ed.iaAberta = false; pintar(); return; }
  if (acao === "enviar") return enviar();
  if (acao === "arquivar") return encerrar();
}

function aoDigitar(ev) {
  const t = ev.target;
  if (!ed) return;
  if (t.id === "ch-pl-q") { ed.q = t.value; pintarBusca(); return; }
  if (t.id === "ch-pl-nome") { ed.plano.nome = t.value; sujar(); return; }
  if (t.id === "ch-pl-divisao") { ed.plano.divisao = t.value; sujar(); return; }
  if (t.id === "ch-pl-resumo") { ed.plano.resumo = t.value; sujar(); return; }
  const d = diaDe(ed.dia);
  if (!d) return;
  if (t.dataset.d) { d[t.dataset.d] = t.value; sujar(); return; }
  const x = d.exercicios[Number(t.dataset.i)], f = t.dataset.f;
  if (!x || !f) return;
  if (f === "carga") { if (t.value === "") delete x.carga; else x.carga = Number(t.value); }
  else if (f === "obs") { if (t.value.trim()) x.obs = t.value; else delete x.obs; }
  else x[f] = f === "reps" ? t.value : Number(t.value);
  sujar();
}

function aoMudar(ev) {
  if (!ed) return;
  if (ev.target.id === "ch-pl-fcat") { ed.fCat = ev.target.value; ed.fGrupo = ""; pintarDia(); }
  if (ev.target.id === "ch-pl-fgrupo") { ed.fGrupo = ev.target.value; pintarBusca(); }
}

async function gerar(form) {
  const fd = new FormData(form), dias = fd.getAll("dias").map(Number).sort();
  if (!dias.length) { toast("Marque pelo menos um dia de treino."); return; }
  const perfil = {
    objetivo: fd.get("objetivo"), experiencia: fd.get("experiencia"), local: fd.get("local"), tempo: fd.get("tempo"),
    dias: String(dias.length), diasSemana: dias, sexo: fd.get("sexo"),
    ...(fd.get("idade") ? { idade: String(fd.get("idade")) } : {}), ...(fd.get("peso") ? { peso: String(fd.get("peso")) } : {}),
    limitacoes: String(fd.get("limitacoes") || "").trim() || "Nenhuma",
  };
  ed.gerando = true; pintar();
  try {
    const { plano, mensagem } = await gerarPlanoIA(perfil);
    ed.plano = { ...ed.plano, nome: plano.nome || ed.plano.nome, divisao: plano.divisao || "", resumo: plano.resumo || "", progressao: plano.progressao || "",
      dias: plano.dias.map((d) => ({ ...novoDia(d.dia), titulo: d.titulo, foco: d.foco, exercicios: d.exercicios.filter((x) => ed.cat.porId[x.id]) })) };
    ed.iaMsg = mensagem || ""; ed.iaAberta = false; ed.dia = ed.plano.dias[0]?.dia ?? 0; sujar();
    toast("Rascunho pronto. Revise e envie ao aluno.");
  } catch (e) {
    toast(e.message === "limite" ? "Você atingiu o limite diário de perguntas ao Coach." : e.message === "ocupado" ? "A IA está ocupada. Tente de novo em instantes." : "Não consegui gerar o plano agora.");
  } finally { ed.gerando = false; pintar(); }
}

async function enviar() {
  const eq = equipeEmCache();
  if (!eq || !ed) return;
  const vazios = ed.plano.dias.filter((d) => !d.exercicios.length);
  if (!ed.plano.dias.length || vazios.length === ed.plano.dias.length) { toast("Adicione exercícios em pelo menos um dia."); return; }
  if (vazios.length && !confirm(`${vazios.map((d) => DIAS_SEMANA[d.dia]).join(", ")} ${vazios.length === 1 ? "está" : "estão"} sem exercícios e ${vazios.length === 1 ? "vai virar" : "vão virar"} descanso. Enviar assim?`)) return;
  ed.salvando = true; pintar();
  try {
    await salvarPlano(eq, ed.aluno.id, ed.plano, ed.atual);
    ed.atual = await planoDe(ed.aluno.id);
    ed.plano.dias = ed.plano.dias.filter((d) => d.exercicios.length);
    ed.sujo = false;
    toast(`Plano enviado para ${ed.aluno.nome}`);
  } catch (e) {
    toast(/forbidden|42501|permission|row-level/i.test(e?.message || "") ? "Sem permissão para enviar planos a este atleta." : "Não consegui enviar o plano agora.");
  } finally { ed.salvando = false; pintar(); }
}

async function encerrar() {
  const eq = equipeEmCache();
  if (!eq || !ed?.atual || !confirm(`Encerrar o plano de ${ed.aluno.nome}? Ele some do app do aluno (os treinos registrados continuam).`)) return;
  try {
    await arquivarPlano(eq, ed.aluno.id);
    ed.atual = null; ed.sujo = true;
    toast("Plano encerrado");
    pintar();
  } catch { toast("Não consegui encerrar o plano agora."); }
}

export function afterCoachPlanosPaint() {
  const raiz = document.querySelector(".cfx-page");
  const busca = document.getElementById("ch-pl-busca");
  busca?.addEventListener("input", () => {
    const q = busca.value.trim().toLowerCase();
    document.querySelectorAll("#ch-pl-lista .ch-aluno-row").forEach((el) => { el.hidden = !!q && !el.textContent.toLowerCase().includes(q); });
  });
  if (!document.getElementById("ch-pl") || !raiz) return;
  raiz.addEventListener("click", aoClicar);
  raiz.addEventListener("input", aoDigitar);
  raiz.addEventListener("change", aoMudar);
  raiz.addEventListener("submit", (ev) => { if (ev.target.id === "ch-pl-ia") { ev.preventDefault(); gerar(ev.target); } });
}

// Para a ficha do aluno: resumo do plano ativo
export async function resumoPlanoAluno(id) {
  const p = await planoDe(id).catch(() => null);
  if (!p) return `<p class="painel-sub">Sem plano do coach.</p><a class="gr-btn primario" href="#/coach/planos/${encodeURIComponent(id)}">Criar plano</a>`;
  const dias = (p.dados?.dias || []).map((d) => `<li><span>${DIAS_SEMANA[d.dia]}</span><b>${esc(d.titulo)}</b><small>${d.exercicios.length} exercícios${d.foco ? ` · ${esc(d.foco)}` : ""}</small></li>`).join("");
  return `<p class="painel-sub"><b>${esc(p.nome)}</b> · atualizado em ${diaData(p.atualizado_em)}</p><ol class="ch-timeline">${dias}</ol>
    <a class="gr-btn primario" href="#/coach/planos/${encodeURIComponent(id)}">Editar plano</a>`;
}

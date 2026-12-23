import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
// nucleo-puro.js é script clássico (UMD): no Node, avalia com um `module` próprio.
const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const { metasDoMes, progressoMeta } = modulo.exports;
// Objetos vindos do vm têm outro protótipo: compara pela forma JSON.
const forma = (v) => JSON.parse(JSON.stringify(v));

// Histórico sintético dos 3 meses anteriores a anoMes (do mais velho ao mais
// recente): cada mês com N dias de treino e métricas por dia.
function deslocar(anoMes, n) {
  const total = Number(anoMes.slice(0, 4)) * 12 + (Number(anoMes.slice(5, 7)) - 1) + n;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, "0")}`;
}
function hist(anoMes, meses) {
  const out = [];
  meses.forEach((m, i) => {
    const am = deslocar(anoMes, i - 3);
    for (let d = 1; d <= Math.min(28, m.dias || 0); d++) {
      out.push({
        data: `${am}-${String(d).padStart(2, "0")}`,
        sessoes: m.sessoesDia || 1,
        minutos: m.minutosDia || 0,
        series: m.seriesDia || 0,
        seriesCarga: m.cargaDia || 0,
        kmCorrida: m.kmDia || 0,
      });
    }
  });
  return out;
}
const tres = (m) => [m, m, m];
// Acha a meta de um tipo em algum mês de 2027 (a rotação muda a composição;
// o histórico relativo é o mesmo, então o alvo encontrado é comparável).
function metaDoTipo(tipo, meses, perfil) {
  for (let mes = 1; mes <= 12; mes++) {
    const anoMes = `2027-${String(mes).padStart(2, "0")}`;
    const r = metasDoMes(hist(anoMes, meses), perfil, anoMes);
    const meta = r.metas.find((m) => m.k === tipo);
    if (meta) return { meta, r, anoMes };
  }
  return null;
}
const FORCA_ACADEMIA = { objetivo: "forca", local: "academia", trilha: "academia", dias: 4, tempo: 45 };
const SAUDE_CASA = { objetivo: "saude", local: "casa", trilha: "calistenia", dias: 3, tempo: 30 };

test("determinismo: mesma entrada, mesmas metas; mês corrente não move a meta", () => {
  const meses = tres({ dias: 12, minutosDia: 45, seriesDia: 10, cargaDia: 6 });
  const h = hist("2027-01", meses);
  const a = metasDoMes(h, FORCA_ACADEMIA, "2027-01");
  assert.deepEqual(forma(metasDoMes(h, FORCA_ACADEMIA, "2027-01")), forma(a));
  assert.equal(a.metas.length, 3);
  // Treinar no mês da meta não muda o dimensionamento (só o progresso).
  const comMesCorrente = h.concat(hist("2027-04", tres({ dias: 20, minutosDia: 90, seriesDia: 20 })).filter((e) => e.data.startsWith("2027-01")));
  assert.deepEqual(forma(metasDoMes(comMesCorrente, FORCA_ACADEMIA, "2027-01").metas), forma(a.metas));
  // A rotação muda a composição ao longo do ano, sem aleatoriedade.
  const composicoes = new Set();
  for (let mes = 1; mes <= 12; mes++) {
    const anoMes = `2027-${String(mes).padStart(2, "0")}`;
    composicoes.add(metasDoMes(hist(anoMes, meses), FORCA_ACADEMIA, anoMes).metas.map((m) => m.k).join("+"));
  }
  assert.ok(composicoes.size > 1, "a composição deveria rodar entre meses");
});

test("dimensionamento pelo histórico: média recente × fator modesto", () => {
  // 12 dias/mês × 10 séries = 120 séries/mês → alvo 132 (×1,10).
  const series = metaDoTipo("series", tres({ dias: 12, minutosDia: 45, seriesDia: 10, cargaDia: 6 }), FORCA_ACADEMIA);
  assert.equal(series.meta.base, 120);
  assert.equal(series.meta.alvo, 132);
  // 12 dias de treino/mês → constância 13 dias (esticar um pouco, não parede).
  const constancia = metaDoTipo("constancia", tres({ dias: 12, minutosDia: 45 }), SAUDE_CASA);
  assert.equal(constancia.meta.alvo, 13);
  // Quem treina mais recebe meta maior; quem treina menos, meta menor.
  const leve = metaDoTipo("constancia", tres({ dias: 8, minutosDia: 30 }), SAUDE_CASA).meta.alvo;
  const pesado = metaDoTipo("constancia", tres({ dias: 16, minutosDia: 60 }), SAUDE_CASA).meta.alvo;
  assert.ok(leve < pesado, `${leve} deveria ser menor que ${pesado}`);
});

test("teto fazível e piso de entrada", () => {
  const enorme = tres({ dias: 28, minutosDia: 100, seriesDia: 30, cargaDia: 20 });
  assert.equal(metaDoTipo("constancia", enorme, SAUDE_CASA).meta.alvo, 22);
  assert.equal(metaDoTipo("minutos", enorme, SAUDE_CASA).meta.alvo, 1500);
  assert.equal(metaDoTipo("series", enorme, FORCA_ACADEMIA).meta.alvo, 400);
  // Histórico fraco mas existente (2 dias/mês): piso, não meta impossível.
  const fraco = metaDoTipo("constancia", tres({ dias: 2, minutosDia: 20 }), SAUDE_CASA);
  assert.equal(fraco.r.entrada, false);
  assert.equal(fraco.meta.alvo, 6);
});

test("sem histórico suficiente: metas de entrada pela rotina declarada", () => {
  const r = metasDoMes([], { ...SAUDE_CASA, dias: 3, tempo: 30 }, "2027-01");
  assert.equal(r.entrada, true);
  assert.equal(r.metas.length, 3);
  const constancia = r.metas.find((m) => m.k === "constancia");
  assert.equal(constancia.alvo, 9); // 3x/semana × 3 semanas (folga no começo)
  assert.match(constancia.descricao, /Começo leve/);
  // Pouquíssimo histórico (2 dias na janela) também é começo, sem fingir ritmo.
  const quase = metasDoMes(hist("2027-01", [{ dias: 0 }, { dias: 0 }, { dias: 2, minutosDia: 30 }]), SAUDE_CASA, "2027-01");
  assert.equal(quase.entrada, true);
});

test("mês fraco anterior reduz a meta seguinte, sem punição", () => {
  const firme = tres({ dias: 16, minutosDia: 60 });
  const comMesFraco = [{ dias: 16, minutosDia: 60 }, { dias: 16, minutosDia: 60 }, { dias: 4, minutosDia: 60 }];
  const alvoFirme = metaDoTipo("minutos", firme, SAUDE_CASA).meta.alvo;
  const alvoRetomada = metaDoTipo("minutos", comMesFraco, SAUDE_CASA).meta.alvo;
  assert.ok(alvoRetomada < alvoFirme, `retomada ${alvoRetomada} deveria ser menor que ${alvoFirme}`);
  // Retomada: no máximo um passo acima do mês fraco (240 min → 300).
  assert.equal(alvoRetomada, 300);
});

test("perfil filtra o tipo: corrida e carga só para quem combina", () => {
  const semKm = tres({ dias: 12, minutosDia: 45, seriesDia: 10 });
  // Casa sem equipamento + objetivo força: nada de corrida nem carga.
  for (let mes = 1; mes <= 12; mes++) {
    const anoMes = `2027-${String(mes).padStart(2, "0")}`;
    const tipos = metasDoMes(hist(anoMes, semKm), { objetivo: "forca", local: "casa", trilha: "calistenia" }, anoMes).metas.map((m) => m.k);
    assert.ok(!tipos.includes("corrida") && !tipos.includes("carga"), `${anoMes}: ${tipos}`);
  }
  // Academia libera séries com carga.
  assert.ok(metaDoTipo("carga", tres({ dias: 12, minutosDia: 45, seriesDia: 10, cargaDia: 6 }), FORCA_ACADEMIA));
  // Casa com equipamentos também.
  assert.ok(metaDoTipo("carga", tres({ dias: 12, minutosDia: 45, seriesDia: 10, cargaDia: 6 }),
    { objetivo: "massa", local: "casa-equipamentos", trilha: "hibrido" }));
  // Objetivo correr: corrida é a âncora, presente todo mês.
  for (let mes = 1; mes <= 12; mes++) {
    const anoMes = `2027-${String(mes).padStart(2, "0")}`;
    const r = metasDoMes(hist(anoMes, tres({ dias: 12, minutosDia: 40, kmDia: 5 })),
      { objetivo: "correr", local: "rua", trilha: "corrida" }, anoMes);
    assert.equal(r.metas[0].k, "corrida");
    assert.equal(r.metas[0].alvo, 66); // 60 km/mês × 1,10
  }
  // Quem já corre (km no histórico) pode receber meta de corrida mesmo sem
  // o objetivo declarado; quem não corre, não.
  assert.ok(metaDoTipo("corrida", tres({ dias: 12, minutosDia: 40, kmDia: 3 }), SAUDE_CASA));
  assert.equal(metaDoTipo("corrida", semKm, SAUDE_CASA), null);
});

test("iniciante no Desafio 21 dias não recebe metas (marcador de foco)", () => {
  const r = metasDoMes(hist("2027-01", tres({ dias: 12, minutosDia: 45 })),
    { ...SAUDE_CASA, iniciante21: true }, "2027-01");
  assert.equal(r.iniciante, true);
  assert.equal(r.foco, "desafio-21-dias");
  assert.deepEqual(forma(r.metas), []);
  // A integração usa a trava existente do Caminho do Monge, sem regra nova,
  // e o card entra nas duas homes (enxuta e clássica).
  assert.match(app, /iniciante21: trilha\(\) === "calistenia" && travado\("plano"\)/);
  assert.ok((app.match(/desafioMensalHome\(\)/g) || []).length >= 3);
});

test("progresso derivado dos logs do mês", () => {
  const meta = { k: "constancia", anoMes: "2027-01", alvo: 10 };
  const logs = [
    { data: "2026-12-31", sessoes: 1, minutos: 60 }, // mês anterior: fora
    { data: "2027-01-02", sessoes: 1, minutos: 45 },
    { data: "2027-01-02", sessoes: 1, minutos: 20 }, // mesmo dia: 1 dia, 2 sessões
    { data: "2027-01-05", sessoes: 1, minutos: 45 },
    { data: "2027-01-09", sessoes: 1, minutos: 45 },
    { data: "2027-01-12", sessoes: 1, minutos: 45 },
    { data: "2027-02-01", sessoes: 1, minutos: 45 }, // mês seguinte: fora
  ];
  assert.deepEqual(forma(progressoMeta(meta, logs)), { atual: 4, alvo: 10, pct: 40, completa: false, faltam: 6 });
  assert.equal(progressoMeta({ k: "sessoes", anoMes: "2027-01", alvo: 5 }, logs).atual, 5);
  assert.equal(progressoMeta({ k: "minutos", anoMes: "2027-01", alvo: 200 }, logs).completa, true);
  const km = progressoMeta({ k: "corrida", anoMes: "2027-01", alvo: 20 },
    [{ data: "2027-01-03", sessoes: 1, kmCorrida: 5.5 }, { data: "2027-01-10", sessoes: 1, kmCorrida: 7 }]);
  assert.deepEqual(forma(km), { atual: 12.5, alvo: 20, pct: 63, completa: false, faltam: 7.5 });
});

test("linguagem sem vergonha em metas, descrições e card", () => {
  const proibidos = /falh|fracass|atrasad|ficou para trás|vergonha|preguiç|desist|perdeu|culpa|decepç|obrigatóri/i;
  const textos = [];
  const perfis = [FORCA_ACADEMIA, SAUDE_CASA, { objetivo: "correr", local: "rua", trilha: "corrida" }, {}];
  for (const perfil of perfis) {
    for (let mes = 1; mes <= 12; mes++) {
      const anoMes = `2027-${String(mes).padStart(2, "0")}`;
      for (const h of [hist(anoMes, tres({ dias: 12, minutosDia: 45, seriesDia: 10, cargaDia: 6, kmDia: 4 })), []]) {
        const r = metasDoMes(h, perfil, anoMes);
        textos.push(r.tituloMes || "", ...r.metas.flatMap((m) => [m.titulo, m.descricao, m.unidade]));
      }
    }
  }
  const card = app.slice(app.indexOf("function desafioMensalHome"), app.indexOf('document.addEventListener("click"', app.indexOf("function desafioMensalHome")));
  textos.push(card);
  for (const t of textos) assert.ok(!proibidos.test(t), `termo de vergonha em: ${t.slice(0, 120)}`);
});

test("anoMes inválido não inventa metas", () => {
  assert.deepEqual(forma(metasDoMes([], SAUDE_CASA, "janeiro").metas), []);
  assert.deepEqual(forma(metasDoMes([], SAUDE_CASA, "2027-13").metas), []);
});

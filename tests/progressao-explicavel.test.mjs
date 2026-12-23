// Progressão explicável (Item 4): a próxima meta sai do histórico real, com
// o porquê — rep perdida nunca sobe, sucesso sobe degrau pequeno, stall de 3
// sessões vira deload sem vergonha e sem histórico é calibração.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// nucleo-puro.js é script clássico (UMD): no Node, avalia com um `module` próprio.
const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const { explicarProgressao } = modulo.exports;
// Objetos vindos do vm têm outro protótipo: compara pela forma JSON.
const forma = (v) => JSON.parse(JSON.stringify(v));

const sessao = (data, sets) => ({ data, sets });
const comKg = (kg, reps) => reps.map((r) => ({ kg, r }));
const ORION = { series: 3, reps: "8-12", incrementoKg: 2.5 };
const RONIN = { series: 4, reps: "10-15" };

test("rep perdida não sobe carga nem reps (Orion)", () => {
  const r = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", comKg(40, [12, 11, 9]))],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(r.acao, "manter");
  assert.deepEqual(forma(r.proximaMeta), { series: 3, reps: 12, cargaKg: 40 });
  assert.match(r.porque, /12, 11, 9 reps a 40 kg/);
  assert.match(r.porque, /mantém a 40 kg/);
});

test("série faltando e carga abaixo da prescrita também não sobem", () => {
  const faltou = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", comKg(40, [12, 12]))],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(faltou.acao, "manter");
  assert.equal(faltou.proximaMeta.cargaKg, 40);
  assert.match(faltou.porque, /2 de 3 séries/);

  const abaixo = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", comKg(40, [12, 12, 12]))],
    prescricaoAtual: { ...ORION, cargaKg: 45 }, tipo: "carga",
  });
  assert.equal(abaixo.acao, "manter");
  assert.equal(abaixo.proximaMeta.cargaKg, 40); // nunca acima do que já fez
  assert.match(abaixo.porque, /abaixo dos 45 kg prescritos/);
});

test("bateu tudo com folga sobe degrau pequeno dizendo por quê (Orion)", () => {
  const r = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", comKg(40, [12, 12, 12]))],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(r.acao, "subir");
  assert.deepEqual(forma(r.proximaMeta), { series: 3, reps: 8, cargaKg: 42.5 }); // volta à base da faixa
  assert.match(r.porque, /fechou 3 séries de 12 reps a 40 kg/);
  assert.match(r.porque, /42,5 kg/);
});

test("arredondamento de carga respeita o incremento real do equipamento", () => {
  const sobe = (kg, incrementoKg) => explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", comKg(kg, [12, 12, 12]))],
    prescricaoAtual: { series: 3, reps: "8-12", incrementoKg }, tipo: "carga",
  }).proximaMeta.cargaKg;
  assert.equal(sobe(100, 2.5), 105);   // +5% em degraus de 2,5
  assert.equal(sobe(60, 2), 62);       // halter: incremento de 2 kg
  assert.equal(sobe(20, 2.5), 22.5);   // menor degrau possível do equipamento
  assert.equal(sobe(41, 2.5), 42.5);   // pousa num múltiplo real, sem passar de ~5%
  // Carga baixa sobe o menor degrau do equipamento (acima de 5% é o mínimo
  // físico); daí para cima o degrau fica dentro de 2,5–5%.
  for (const kg of [50, 80, 120]) {
    const nova = sobe(kg, 2.5);
    assert.ok(nova > kg && nova <= kg * 1.05 + 0.001, `${kg} -> ${nova} fora de 2,5–5%`);
    assert.equal((nova / 2.5) % 1, 0);
  }
});

test("calistenia (Ronin): sucesso sobe +1 rep, rep perdida mantém", () => {
  const subiu = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", [15, 15, 15, 15])],
    prescricaoAtual: RONIN, tipo: "reps",
  });
  assert.equal(subiu.acao, "subir");
  assert.deepEqual(forma(subiu.proximaMeta), { series: 4, reps: 16, cargaKg: null });
  assert.match(subiu.porque, /fechou 4 séries de 15 reps/);

  const manteve = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", [15, 14, 12, 10])],
    prescricaoAtual: RONIN, tipo: "calistenia",
  });
  assert.equal(manteve.acao, "manter");
  assert.equal(manteve.proximaMeta.reps, 15);
  assert.match(manteve.porque, /15, 14, 12, 10 reps/);
});

test("stall em 3 sessões comparáveis sugere deload ~10% sem vergonha", () => {
  const r = explicarProgressao({
    historicoExercicio: [
      sessao("2026-12-06", comKg(40, [10, 9, 8])),
      sessao("2026-12-13", comKg(40, [10, 9, 8])),
      sessao("2026-12-20", comKg(40, [10, 8, 8])),
    ],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(r.acao, "deload");
  assert.deepEqual(forma(r.proximaMeta), { series: 3, reps: 8, cargaKg: 35 }); // 36 -> múltiplo de 2,5 abaixo
  assert.match(r.porque, /últimas 3 sessões a 40 kg/);
  assert.match(r.porque, /1 semana leve de deload/);
  assert.doesNotMatch(r.porque, /vergonha|fracasso|pregui|falhou/i);

  const ronin = explicarProgressao({
    historicoExercicio: [
      sessao("2026-12-06", [12, 11, 10, 9]),
      sessao("2026-12-13", [12, 11, 10, 9]),
      sessao("2026-12-20", [12, 10, 10, 9]),
    ],
    prescricaoAtual: RONIN, tipo: "reps",
  });
  assert.equal(ronin.acao, "deload");
  assert.equal(ronin.proximaMeta.reps, 13); // ~10% abaixo do topo de 15
});

test("sem progresso mas com avanço recente não é stall; sucesso recente sobe", () => {
  const avancando = explicarProgressao({
    historicoExercicio: [
      sessao("2026-12-06", comKg(40, [9, 8, 8])),
      sessao("2026-12-13", comKg(40, [10, 9, 8])),
      sessao("2026-12-20", comKg(40, [11, 10, 9])),
    ],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(avancando.acao, "manter"); // progredindo: repete e busca o topo

  const cargaNova = explicarProgressao({
    historicoExercicio: [
      sessao("2026-12-06", comKg(37.5, [10, 9, 8])),
      sessao("2026-12-13", comKg(37.5, [10, 9, 8])),
      sessao("2026-12-20", comKg(40, [10, 9, 8])),
    ],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(cargaNova.acao, "manter"); // carga mudou: sessões não comparáveis
});

test("sem histórico mantém a prescrição e explica que é calibração", () => {
  const r = explicarProgressao({ historicoExercicio: [], prescricaoAtual: ORION, tipo: "carga" });
  assert.equal(r.acao, "manter");
  assert.deepEqual(forma(r.proximaMeta), { series: 3, reps: 8, cargaKg: null }); // carga não inventada
  assert.match(r.porque, /calibração/);
  assert.match(r.porque, /sem número inventado/);

  const prescrita = explicarProgressao({
    historicoExercicio: null, prescricaoAtual: { ...ORION, cargaKg: 30 }, tipo: "academia",
  });
  assert.equal(prescrita.proximaMeta.cargaKg, 30);
  assert.match(prescrita.porque, /3 × 8–12 reps a 30 kg/);
});

test("tempo sobe +5s ao fechar o topo e mantém quando perde", () => {
  const prescricao = { series: 3, reps: "45-60s" };
  const subiu = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", [60, 60, 60])], prescricaoAtual: prescricao, tipo: "tempo",
  });
  assert.equal(subiu.acao, "subir");
  assert.equal(subiu.proximaMeta.reps, 65);
  const manteve = explicarProgressao({
    historicoExercicio: [sessao("2026-12-20", [60, 50, 40])], prescricaoAtual: prescricao, tipo: "tempo",
  });
  assert.equal(manteve.acao, "manter");
  assert.equal(manteve.proximaMeta.reps, 60);
});

test("histórico fora de ordem e aquecimento leve não enganam a meta", () => {
  const r = explicarProgressao({
    historicoExercicio: [
      sessao("2026-12-20", [{ kg: 20, r: 12 }, ...comKg(40, [12, 12, 12])]),
      sessao("2026-12-13", comKg(37.5, [12, 12, 12])),
    ],
    prescricaoAtual: ORION, tipo: "carga",
  });
  assert.equal(r.acao, "subir");
  assert.equal(r.proximaMeta.cargaKg, 42.5);
});

test("integração: ficha mostra o porquê e o Coach recebe a mesma explicação", () => {
  const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
  assert.match(app, /window\.NQ_NUCLEO\?\.explicarProgressao/);
  assert.match(app, /Por que essa meta: \$\{esc\(meta\.porque\)\}/);
  // iaContextoTexto (que alimenta contextoTexto do Coach) inclui as progressões
  assert.match(app, /Progressões explicáveis \(mesma explicação da ficha/);
  assert.match(app, /iaProgressoesTexto\(pk\)/);
});

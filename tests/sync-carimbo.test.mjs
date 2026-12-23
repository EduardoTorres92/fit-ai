import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
// nucleo-puro.js é script clássico (UMD): no Node, avalia com um `module` próprio.
const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const { carimbarCampos, mesclarPorCarimbo, escritaVelha } = modulo.exports;
// Objetos vindos do vm têm outro protótipo: compara pela forma JSON.
const forma = (v) => JSON.parse(JSON.stringify(v));

const T1 = "2026-12-23T10:00:00.000Z";
const T2 = "2026-12-23T11:00:00.000Z";
const T3 = "2026-12-23T12:00:00.000Z";

test("carimbarCampos carimba só o que mudou, com rev = base + 1", () => {
  const meta = carimbarCampos(
    { principal: "plano", nivel: "iniciante", arte: "a" },
    { principal: "hiper", nivel: "iniciante", arte: "a", _sync: { rev: 9 } },
    T2, 4);
  assert.deepEqual(forma(meta), { principal: { em: T2, rev: 5 } });
  // objeto aninhado igual com chaves em outra ordem não é mudança
  assert.deepEqual(forma(carimbarCampos({ d7: { k: "kobold", dias: [1] } }, { d7: { dias: [1], k: "kobold" } }, T2, 4)), {});
  // campo que sumiu vira lápide
  assert.deepEqual(forma(carimbarCampos({ arte: "a" }, {}, T2, 4)), { arte: { em: T2, rev: 5, apagado: true } });
});

test("campo novo vence e campo velho não sobrescreve", () => {
  const local = { principal: "hiper" };
  const remoto = { principal: "plano" };
  const novo = mesclarPorCarimbo(local, remoto,
    { rev: 2, campos: { principal: { em: T2, rev: 2 } } },
    { rev: 1, campos: { principal: { em: T1, rev: 1 } } });
  assert.equal(novo.dados.principal, "hiper");
  assert.deepEqual(forma(novo.meta.campos.principal), { em: T2, rev: 2 });
  assert.equal(novo.meta.rev, 2);

  const velho = mesclarPorCarimbo(local, remoto,
    { rev: 1, campos: { principal: { em: T1, rev: 1 } } },
    { rev: 2, campos: { principal: { em: T2, rev: 2 } } });
  assert.equal(velho.dados.principal, "plano");
  assert.deepEqual(forma(velho.meta.campos.principal), { em: T2, rev: 2 });
});

test("empate de instante resolve pela maior revisão", () => {
  const r = mesclarPorCarimbo({ nivel: "avancado" }, { nivel: "iniciante" },
    { rev: 7, campos: { nivel: { em: T2, rev: 7 } } },
    { rev: 3, campos: { nivel: { em: T2, rev: 3 } } });
  assert.equal(r.dados.nivel, "avancado");
  const invertido = mesclarPorCarimbo({ nivel: "avancado" }, { nivel: "iniciante" },
    { rev: 3, campos: { nivel: { em: T2, rev: 3 } } },
    { rev: 7, campos: { nivel: { em: T2, rev: 7 } } });
  assert.equal(invertido.dados.nivel, "iniciante");
});

test("lápide não ressuscita com escrita velha, mas escrita mais nova recria", () => {
  const lapide = { rev: 5, campos: { arte: { em: T3, rev: 5, apagado: true } } };
  const velha = mesclarPorCarimbo({}, { arte: "antiga" }, lapide,
    { rev: 2, campos: { arte: { em: T1, rev: 2 } } });
  assert.equal("arte" in velha.dados, false);
  assert.deepEqual(forma(velha.meta.campos.arte), { em: T3, rev: 5, apagado: true });

  // aparelho desatualizado ainda tem o campo, sem carimbo: continua deletado
  const semCarimbo = mesclarPorCarimbo({ arte: "antiga" }, {}, null, lapide);
  assert.equal("arte" in semCarimbo.dados, false);

  // recriar depois da deleção, com carimbo mais novo, vale
  const recriada = mesclarPorCarimbo({ arte: "nova" }, {}, 
    { rev: 6, campos: { arte: { em: "2026-12-23T13:00:00.000Z", rev: 6 } } }, lapide);
  assert.equal(recriada.dados.arte, "nova");
});

test("dado antigo sem metadados: carimbo zero, nada some", () => {
  // servidor antigo sem _sync x aparelho novo com carimbo: carimbo vence o campo
  // disputado e o campo que só existe no servidor antigo é preservado
  const r = mesclarPorCarimbo({ principal: "hiper", nivel: "avancado" },
    { principal: "plano", campoAntigo: 42 },
    { rev: 1, campos: { principal: { em: T1, rev: 1 } } }, null);
  assert.equal(r.dados.principal, "hiper");
  assert.equal(r.dados.nivel, "avancado");
  assert.equal(r.dados.campoAntigo, 42);

  // os dois lados sem metadados: campos distintos dos dois sobrevivem
  const ambos = mesclarPorCarimbo({ a: 1 }, { b: 2 }, null, undefined);
  assert.deepEqual(forma(ambos.dados), { a: 1, b: 2 });
  assert.equal(ambos.meta.rev, 0);
});

test("escritaVelha detecta campo enviado anterior ao do servidor", () => {
  const servidor = { rev: 5, campos: { principal: { em: T3, rev: 5 }, nivel: { em: T1, rev: 2 } } };
  assert.equal(escritaVelha({ rev: 3, campos: { principal: { em: T2, rev: 3 } } }, servidor), true);
  // mesmo instante, revisão menor: velha; revisão maior: não
  assert.equal(escritaVelha({ campos: { principal: { em: T3, rev: 4 } } }, servidor), true);
  assert.equal(escritaVelha({ campos: { principal: { em: T3, rev: 6 } } }, servidor), false);
  // campo que o servidor não tem não torna a escrita velha
  assert.equal(escritaVelha({ campos: { arte: { em: T1, rev: 1 } } }, servidor), false);
  // lápide velha contra valor novo no servidor também é escrita velha
  assert.equal(escritaVelha({ campos: { principal: { em: T2, rev: 3, apagado: true } } }, servidor), true);
  // sem metadados dos dois lados: nada a recusar
  assert.equal(escritaVelha(null, null), false);
});

test("PC x celular: campos distintos dos dois aparelhos sobrevivem à mescla", () => {
  // PC mudou o principal às 11h; celular mudou o nível às 10h e o d7 às 12h.
  // O documento do servidor é o do celular; o PC sobe depois, sem apagar nada.
  const pc = { principal: "hiper", nivel: "iniciante", d7: { k: "goblin", dias: [] } };
  const celular = { principal: "plano", nivel: "intermediario", d7: { k: "kobold", dias: [{ em: "2026-12-23" }] } };
  const metaPc = { rev: 4, campos: { principal: { em: T2, rev: 4 }, nivel: { em: T1, rev: 2 }, d7: { em: T1, rev: 2 } } };
  const metaCelular = { rev: 6, campos: { principal: { em: T1, rev: 2 }, nivel: { em: T2, rev: 4 }, d7: { em: T3, rev: 6 } } };
  const r = mesclarPorCarimbo(pc, celular, metaPc, metaCelular);
  assert.equal(r.dados.principal, "hiper"); // escrita mais nova do PC
  assert.equal(r.dados.nivel, "intermediario"); // escrita mais nova do celular
  assert.deepEqual(forma(r.dados.d7), celular.d7); // idem
  assert.equal(r.meta.rev, 6);
  // convergência: mesclar no sentido inverso dá o mesmo documento
  const inverso = mesclarPorCarimbo(celular, pc, metaCelular, metaPc);
  assert.deepEqual(forma(inverso.dados), forma(r.dados));
});

test("integração: _sync viaja no config e no privado, com retry e domínio por cima", () => {
  assert.match(app, /async function subirComCarimbo/);
  assert.match(app, /for \(let tentativa = 0; tentativa <= 2; tentativa\+\+\)/);
  assert.match(app, /escritaVelha\?\.\(documento\._sync, metaSyncDe\(conferencia\.obj\)\)/);
  assert.match(app, /revAgora !== revServidor \|\| velha/);
  assert.match(app, /chave: `\$\{uid\}\|cfg`, dadosLocais: cfg/);
  assert.match(app, /chave: `\$\{uid\}\|priv`, dadosLocais: priv/);
  assert.match(app, /_sync: \{ rev: Math\.max\(mesclado\.meta\.rev, revServidor\) \+ 1, campos: mesclado\.meta\.campos \}/);
  // regras de domínio continuam por cima da mescla genérica
  assert.match(app, /if \(servidor\.d7\) dados\.d7 = mesclarD7\(dados\.d7, servidor\.d7\)/);
  assert.match(app, /if \(servidor\.consentimentos\) mesclarConsentimentos\(servidor\.consentimentos, servidor\.consentimentosHistorico\)/);
  // saúde fora do config da guilda; quizSaude só no privado
  assert.match(app, /delete dados\.consentimentos; delete dados\.consentimentosHistorico; delete dados\.quizSaude;/);
  assert.match(app, /quizSaude: S\.quiz \? \{ obst: S\.quiz\.obst \|\| null, dorOnde: S\.quiz\.dorOnde \|\| null \} : null/);
  // _sync do privado não vaza para o config mesclado na leitura
  assert.match(app, /filter\(\(\[k, v\]\) => v && k !== "_sync"\)/);
  // base do carimbo local é o documento deste aparelho, não o mesclado que subiu
  assert.match(app, /enviados\[chave \+ "\|local"\]/);
  assert.match(app, /enviados\[chave \+ "\|meta"\]/);
});

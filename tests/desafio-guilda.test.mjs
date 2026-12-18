// Testes da regra "desafio disponível para cada pessoa da guilda".
// Rodar: node --test tests/desafio-guilda.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { desafioDisponivel, conviteAtivo, conviteExpirado, estadoConvite } from "../api/lib/desafio-guilda.mjs";

test("iniciante sem nada: Goblin disponível", () => {
  assert.deepEqual(desafioDisponivel({}), { k: "recruta", nome: "Desafio do Goblin" });
  assert.equal(desafioDisponivel(null).k, "recruta");
});

test("concluiu o Goblin: Kobold disponível", () => {
  assert.equal(desafioDisponivel({ d7Feito: { fim: "2026-12-01" } }).k, "kobold");
});

test("concluiu Goblin e Kobold: Troll só com nível 11+", () => {
  const base = { d7Feito: { fim: "2026-11-01" }, d7FeitoK: { kobold: { fim: "2026-12-01" } } };
  const travado = desafioDisponivel({ ...base, nivel_xp: 10 });
  assert.equal(travado.k, null);
  assert.match(travado.motivo, /nível 11/);
  assert.equal(desafioDisponivel({ ...base, nivel_xp: 11 }).k, "troll");
});

test("concluiu todos: nada disponível", () => {
  const c = { d7Feito: {}, d7FeitoK: { kobold: {}, troll: {} }, nivel_xp: 20 };
  assert.equal(desafioDisponivel(c).k, null);
});

test("já está num desafio: ocupado, não desafia de novo", () => {
  const c = { d7: { k: "kobold", ini: "2026-12-16", dias: [{ em: "2026-12-16" }] }, d7Feito: {} };
  const r = desafioDisponivel(c);
  assert.equal(r.k, null);
  assert.match(r.motivo, /Kobold/);
});

test("esperando dupla aceitar: ocupado", () => {
  assert.equal(desafioDisponivel({ d7: { k: "recruta", espera: true, dupla: "x" } }).k, null);
});

test("run de 7 dias sem fim gravado não trava o próximo", () => {
  const dias = Array.from({ length: 7 }, (_, i) => ({ em: `2026-12-0${i + 1}` }));
  assert.equal(desafioDisponivel({ d7: { k: "recruta", ini: "2026-12-01", dias }, d7Feito: {} }).k, "kobold");
});

test("expiração: vale até em+7, expira no dia seguinte", () => {
  assert.equal(conviteExpirado("2026-12-18", "2026-12-25"), false);
  assert.equal(conviteExpirado("2026-12-18", "2026-12-26"), true);
  assert.equal(conviteExpirado("lixo", "2026-12-18"), true);
});

test("duplicado ativo: pendente sem resposta bloqueia, respondido/expirado libera", () => {
  const enviados = [{ para: "ana", k: "recruta", em: "2026-12-18" }];
  assert.equal(conviteAtivo(enviados, {}, "eu", "ana", "2026-12-19"), true);
  assert.equal(conviteAtivo(enviados, { "eu:2026-12-18": { r: "recusado" } }, "eu", "ana", "2026-12-19"), false);
  assert.equal(conviteAtivo(enviados, {}, "eu", "ana", "2026-12-26"), false);
  assert.equal(conviteAtivo(enviados, {}, "eu", "bia", "2026-12-19"), false);
});

test("estados do convite enviado", () => {
  const cv = { para: "ana", k: "recruta", em: "2026-12-18" };
  assert.equal(estadoConvite(cv, "eu", {}, "2026-12-19"), "aguardando");
  assert.equal(estadoConvite(cv, "eu", {}, "2026-12-26"), "expirado");
  assert.equal(estadoConvite(cv, "eu", { cgResp: { "eu:2026-12-18": { r: "aceito" } } }, "2026-12-19"), "aceito");
  assert.equal(estadoConvite(cv, "eu", { cgResp: { "eu:2026-12-18": { r: "recusado" } } }, "2026-12-19"), "recusado");
  // começou o desafio depois do convite, mesmo sem responder pelo botão
  assert.equal(estadoConvite(cv, "eu", { d7: { k: "recruta", ini: "2026-12-19", dias: [] } }, "2026-12-20"), "aceito");
  assert.equal(estadoConvite(cv, "eu", { d7: { k: "recruta", ini: "2026-12-19", fim: "2026-12-25", dias: [] } }, "2026-12-26"), "concluido");
  // run antiga (antes do convite) não conta como aceite
  assert.equal(estadoConvite(cv, "eu", { d7: { k: "recruta", ini: "2026-12-10", dias: [] } }, "2026-12-19"), "aguardando");
});

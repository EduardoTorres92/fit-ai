import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { montarProgresso } from "../api/_lib/progresso.mjs";
const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");

const linha = (data, dia) => ({ data, programa: "recruta", titulo: `Desafio do Kobold dia ${dia}`, concluido: true, minutos: 18, detalhes: { d7: true, k: "kobold", dia, ini: "2026-12-15", ok: {} } });
const base = { uid: "u", planos: [], hoje: "2026-12-22" };

test("Kobold: config sem dias nao volta ao dia 1 (dias 15/17/18 feitos = dia 4, Tuneis)", () => {
  const p = montarProgresso({ ...base, config: { d7: { k: "kobold", ini: "2026-12-15", dias: [] } }, treinos: [linha("2026-12-15", 1), linha("2026-12-17", 2), linha("2026-12-18", 3)] });
  assert.equal(p.desafio.dia_atual, 4);
  assert.equal(p.desafio.fase, "Túneis");
});

test("config com dias continua valendo e nao duplica com as linhas", () => {
  const p = montarProgresso({ ...base, config: { d7: { k: "kobold", ini: "2026-12-15", dias: [{ em: "2026-12-15" }, { em: "2026-12-17" }, { em: "2026-12-18" }] } }, treinos: [linha("2026-12-15", 1), linha("2026-12-17", 2), linha("2026-12-18", 3)] });
  assert.equal(p.desafio.dia_atual, 4);
});

test("buraco na sequencia nao inventa dia", () => {
  const p = montarProgresso({ ...base, config: { d7: { k: "kobold", ini: "2026-12-15", dias: [] } }, treinos: [linha("2026-12-15", 1), linha("2026-12-18", 3)] });
  assert.equal(p.desafio.dia_atual, 2);
  assert.equal(p.desafio.fase, "Mina");
});

test("app reconstroi S.d7.dias das linhas da conta e merge nao apaga run com dias", () => {
  assert.match(app, /reconstroi S\.d7\.dias/);
  assert.match(app, /r\.detalhes\?\.d7 && \(r\.detalhes\.k \|\| "recruta"\) === kAtual/);
  assert.match(app, /if \(!d7Conta\(nova\) && d7Conta\(velha\) && !velha\.fim\) return velha;/);
});

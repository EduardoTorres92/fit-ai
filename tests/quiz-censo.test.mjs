import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
const sql = readFileSync(new URL("../supabase/migrations/20261222_censo_demografico.sql", import.meta.url), "utf8");
const admin = readFileSync(new URL("../console/src/pages/admin.js", import.meta.url), "utf8");

test("mestre é escolhido depois de local e objetivo", () => {
  const passos = app.slice(app.indexOf("function quizPassos"), app.indexOf("const qzRespondida"));
  assert.ok(passos.indexOf('Q("local")') < passos.indexOf('k: "trilha"'));
  assert.ok(passos.indexOf('Q("objetivo")') < passos.indexOf('k: "trilha"'));
});
test("rotina declarada vira meta e prefill aceita 2 dias / 30 min", () => {
  assert.match(app, /const declarada = Math\.min\(6, Math\.max\(2, Number\(S\.quiz\?\.dias\)/);
  assert.doesNotMatch(app, /Number\(q\.dias\) >= 3/);
  assert.match(app, /30: "30 min", 45: "45 min", 60: "1 hora"/);
});
test("dor/lesão tem consequência e sai do config público", () => {
  assert.match(app, /ps\.push\(Q\("flexoes"\), Q\("barraTeste"\), Q\("rotina"\), Q\("obst"\)\)/);
  assert.match(app, /St\.perfil\.limitacoes = lim/);
  assert.match(app, /adaptacaoLesao: limitacaoQuiz\(S\.quiz\)/);
  assert.match(app, /\(\{ obst, dorOnde, \.\.\.resto \}\) => resto/);
  assert.match(app, /quizSaude: S\.quiz/);
});
test("censo suprime células pequenas e exige admin", () => {
  assert.match(sql, /privado\.eh_admin\(\)/);
  assert.match(sql, /where n >= 5/);
  assert.match(sql, /having count\(\*\) >= 5/);
  assert.doesNotMatch(sql, /perfis\.nome|p\.nome|email/);
  assert.match(admin, /admin_console_censo/);
});

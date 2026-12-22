import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
const sql = readFileSync(new URL("../supabase/migrations/20261222_censo_demografico.sql", import.meta.url), "utf8");
const sql2 = readFileSync(new URL("../supabase/migrations/20261222_censo_consentimento.sql", import.meta.url), "utf8");

test("textos aprovados e versões registradas", () => {
  assert.match(app, /Suas limitações, só para adaptar seu treino/);
  assert.match(app, /Entendi e autorizo o uso das minhas limitações só para adaptar meu treino\./);
  assert.match(app, /Ajudar a melhorar o Nexus Quest \(opcional\)/);
  assert.match(app, /Autorizo o uso anonimizado para estatísticas\. \(opcional\)/);
  assert.match(app, /saude: "saude-2026-12-22-v1", estatisticas: "estatisticas-2026-12-22-v1"/);
  assert.match(app, /em: new Date\(\)\.toISOString\(\)/);
});

test("checkbox desmarcado por padrão, recusa não bloqueia e apaga a dor do quiz", () => {
  assert.match(app, /type="checkbox" id="qz-consent" \$\{sel === true \? "checked" : ""\}/);
  assert.match(app, /if \(!consentAceito\("saude"\)\) \{ r\.obst = \(r\.obst \|\| \[\]\)\.filter\(\(o\) => o !== "dor"\); r\.dorOnde = \[\]; \}/);
  // saúde só aparece para quem marcou dor; estatísticas só para quem não decidiu
  assert.match(app, /p\.k === "obst" && \(r\.obst \|\| \[\]\)\.includes\("dor"\) && !consentAceito\("saude"\)/);
  assert.match(app, /if \(!consentDecidido\("estatisticas"\)\) out\.push\(passoConsentEstatisticas\)/);
});

test("adaptação e Coach só usam limitação com consentimento de saúde", () => {
  assert.match(app, /const limitacaoQuiz = \(q\) => consentAceito\("saude"\) &&/);
  assert.match(app, /\.\.\.\(consentAceito\("saude"\) \? \{\} : \{ limitacoes: "Nenhuma" \}\)/);
  assert.match(app, /p\.k !== "limitacoes" \|\| consentAceito\("saude"\)/);
  // entrevista pede consentimento antes de coletar e respeita recusa anterior
  assert.match(app, /p\.k === "limitacoes" && !consentAceito\("saude"\)/);
  assert.match(app, /registrarConsentimento\("saude", false, "entrevista"\)/);
});

test("registro privado, fora do config da guilda, mescla pelo mais recente", () => {
  assert.match(app, /consentimentos: S\.consentimentos \|\| null/);
  assert.doesNotMatch(app, /quiz: S\.quiz \? \(\(\{ obst, dorOnde, \.\.\.resto \}\) => resto\)\(S\.quiz\) : null, consentimentos/);
  assert.match(app, /String\(r\.em\) > String\(l\.em \|\| ""\)/);
  assert.match(app, /privSrv\?\.consentimentos\) mesclarConsentimentos/);
});

test("revogação e apagar limitações nas configurações", () => {
  assert.match(app, /Privacidade e consentimentos/);
  assert.match(app, /data-consent-revogar/);
  assert.match(app, /data-consent-apagar-limitacoes/);
  assert.match(app, /if \(k === "saude" && rev\) apagarLimitacoes\(\)/);
  assert.match(app, /S\.quiz\.dorOnde = \[\]/);
});

test("usuário antigo sem consentimento: não usa, não apaga, pede decisão", () => {
  assert.match(app, /temLimitacaoSemConsentimento/);
  assert.match(app, /Até você decidir, o Coach não usa essa informação/);
});

test("censo só inclui quem autorizou estatísticas; dor exige saúde também", () => {
  for (const s of [sql, sql2]) {
    assert.match(s, /consentimentos' -> 'estatisticas' ->> 'aceito' = 'true'/);
    assert.match(s, /where saude_ok and saude -> 'obst'/);
    assert.match(s, /where n >= 5/);
    assert.match(s, /privado\.eh_admin\(\)/);
  }
});

test("quizPassos define Q e sug (regressão da PR #110)", () => {
  assert.match(app, /const Q = \(k\) => QUIZ\.find/);
  assert.match(app, /const sug = trilhaSugerida\(r\);/);
});

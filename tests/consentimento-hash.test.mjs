import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../public/app.html", import.meta.url), "utf8");
// nucleo-puro.js é script clássico (UMD): no Node, avalia com um `module` próprio.
const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const nucleo = modulo.exports;

test("sha256Hex bate com vetores conhecidos (inclusive UTF-8)", () => {
  assert.equal(nucleo.sha256Hex("abc"), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.equal(nucleo.sha256Hex(""), "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  assert.match(nucleo.sha256Hex("limitações 🩹"), /^[0-9a-f]{64}$/);
  assert.notEqual(nucleo.sha256Hex("limitações"), nucleo.sha256Hex("limitacoes"));
});

test("texto canônico é estável e muda com versão, idioma e corpo", () => {
  const base = { versao: "coach-ia-2026-12-23-v1", idioma: "pt-BR", titulo: "T", corpo: ["a", "b"], caixa: "C" };
  const t1 = nucleo.textoCanonicoConsentimento(base);
  assert.equal(t1, nucleo.textoCanonicoConsentimento({ ...base }));
  assert.equal(nucleo.sha256Hex(t1), nucleo.sha256Hex(nucleo.textoCanonicoConsentimento(base)));
  assert.notEqual(t1, nucleo.textoCanonicoConsentimento({ ...base, versao: "coach-ia-2026-12-23-v2" }));
  assert.notEqual(t1, nucleo.textoCanonicoConsentimento({ ...base, idioma: "en-US" }));
  assert.notEqual(t1, nucleo.textoCanonicoConsentimento({ ...base, corpo: ["a", "mudou"] }));
  assert.match(t1, /versao: coach-ia-2026-12-23-v1/);
  assert.match(t1, /idioma: pt-BR/);
});

test("nucleo-puro carrega no app.html antes do app.js", () => {
  assert.ok(html.indexOf('src="nucleo-puro.js"') > -1);
  assert.ok(html.indexOf('src="nucleo-puro.js"') < html.indexOf('src="app.js"'));
});

test("registro guarda hash, idioma e escopo; antigo sem hash continua válido", () => {
  assert.match(app, /const idioma = idiomaConsentimento\(\)/);
  assert.match(app, /navigator\.language/);
  assert.match(app, /"pt-BR"/);
  assert.match(app, /window\.NQ_NUCLEO\.sha256Hex\(window\.NQ_NUCLEO\.textoCanonicoConsentimento\(\{ versao: CONSENT_VERSAO\[k\], idioma, titulo: T\.titulo, corpo: T\.corpo, caixa: T\.caixa \}\)\)/);
  assert.match(app, /origem: origem \|\| "app", idioma, escopo: CONSENT_ESCOPO\[k\], hash \}/);
  // consentAceito não exige hash: decisão antiga não é invalidada
  assert.match(app, /const consentAceito = \(k\) => \{ const c = consentDe\(k\); return !!c && c\.aceito === true && c\.versao === CONSENT_VERSAO\[k\]; \};/);
  // mescla entre aparelhos preserva os campos novos
  assert.match(app, /typeof r\.idioma === "string"/);
  assert.match(app, /typeof r\.escopo === "string"/);
  assert.match(app, /typeof r\.hash === "string"/);
});

test("consentimento coachIa nomeia a Anthropic (Claude), desmarcado e revogável", () => {
  assert.match(app, /coachIa: "coach-ia-2026-12-23-v1"/);
  assert.match(app, /coachIa: "enviar-limitacoes-ao-coach-anthropic-claude"/);
  assert.match(app, /Enviar suas limitações ao Coach de IA \(Anthropic Claude\)/);
  assert.match(app, /inteligência artificial da Anthropic \(Claude\)/);
  assert.match(app, /Autorizo enviar minhas limitações\/dor ao Coach de IA da Anthropic \(Claude\) só para adaptar meu treino\./);
  assert.match(app, /Recusar não bloqueia o app/);
  assert.match(app, /\$\{bloco\("coachIa"\)\}/);
  // revogar coachIa não apaga limitações (só revogar saúde apaga)
  assert.match(app, /if \(k === "saude" && rev\) apagarLimitacoes\(\)/);
  assert.doesNotMatch(app, /k === "coachIa" && rev\) apagarLimitacoes/);
});

test("gate do provedor: limitação só vai ao Coach com saúde + coachIa", () => {
  assert.match(app, /const podeEnviarSaudeAoCoach = \(\) => consentAceito\("saude"\) && consentAceito\("coachIa"\);/);
  assert.match(app, /const limitacaoQuiz = \(q\) => consentAceito\("saude"\) && consentAceito\("coachIa"\) &&/);
  assert.match(app, /\.\.\.\(consentAceito\("coachIa"\) \? \{\} : \{ limitacoes: "Nenhuma" \}\)/);
  assert.match(app, /o !== "dor" \|\| podeEnviarSaudeAoCoach\(\)/);
  assert.match(app, /p\.k !== "limitacoes" \|\| consentAceito\("saude"\) && consentAceito\("coachIa"\)/);
});

test("decisão oferecida no quiz, na entrevista e no aviso da home", () => {
  assert.match(app, /const passoConsentCoachIa = \{ k: "consentCoachIa"/);
  assert.match(app, /if \(!consentDecidido\("coachIa"\)\) out\.push\(passoConsentCoachIa\)/);
  assert.match(app, /if \(typeof r\.consentCoachIa === "boolean"\) registrarConsentimento\("coachIa", r\.consentCoachIa, "quiz"\)/);
  assert.match(app, /p\.k === "limitacoes" && consentAceito\("saude"\) && !consentDecidido\("coachIa"\)/);
  assert.match(app, /registrarConsentimento\("coachIa", true, "entrevista"\)/);
  assert.match(app, /registrarConsentimento\("coachIa", false, "entrevista"\)/);
  assert.match(app, /consentAceito\("saude"\) && !consentDecidido\("coachIa"\) && temLimitacaoRelatada\(\)/);
});

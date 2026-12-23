// Exportar meus dados + apagar conta (Item 5): exportação sem segredos,
// CSV com escape correto, confirmação forte e RPC que só apaga auth.uid().
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const { montarExportacao, treinosParaCsv, confirmacaoApagarOk } = modulo.exports;
const forma = (v) => JSON.parse(JSON.stringify(v));
const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
const sql = readFileSync(new URL("../supabase/migrations/20261223_apagar_conta.sql", import.meta.url), "utf8");

const ESTADO = {
  user: { id: "uid-1", nome: "Du", email: "du@exemplo.com" },
  contaId: "uid-1", logado: true,
  sessao: { access_token: "SEGREDO1", refresh_token: "SEGREDO2" },
  pushUid: "uid-1", convite: "CODIGO-GUILDA",
  aguaLembrete: { on: true, push: { endpoint: "https://push.exemplo/SEGREDO3", keys: { p256dh: "SEGREDO4", auth: "SEGREDO5" } } },
  perfil: { peso: "85", altura: "175", idade: "30" },
  medidas: [{ d: "2026-12-20", peso: 85 }],
  quiz: { objetivo: "forca", obst: ["dor"], dorOnde: ["joelho"] },
  consentimentos: { saude: { versao: "saude-2026-12-22-v1", aceito: true, em: "2026-12-22T10:00:00.000Z", hash: "abc" } },
  consentimentosHistorico: [{ consentimento: "saude", aceito: true, em: "2026-12-22T10:00:00.000Z" }],
  logs: { "2026-12-20": { w: 0, d: 0, done: true, sets: { flexao: [{ r: 10 }] } } },
  hiper: { logs: { "2026-12-21": { done: true, sets: { supino: [{ kg: 40, r: 12 }] } } }, senhaCoach: "SEGREDO6" },
  servidor: { perfilPrivado: [{ dados: { perfil: { peso: "85" }, _sync: { perfil: 123 } } }] },
};

test("exportação JSON: metadados, dados da pessoa e nenhum segredo", () => {
  const exp = forma(montarExportacao(ESTADO, "2026-12-23T21:00:00.000Z"));
  assert.equal(exp.versaoFormato, 1);
  assert.equal(exp.geradoEm, "2026-12-23T21:00:00.000Z");
  assert.equal(exp.metadados.geradoEm, exp.geradoEm);
  assert.equal(exp.metadados.versaoFormato, 1);
  assert.equal(exp.dados.user.nome, "Du");
  assert.equal(exp.dados.perfil.peso, "85");
  assert.deepEqual(exp.dados.medidas, [{ d: "2026-12-20", peso: 85 }]);
  assert.deepEqual(exp.dados.quiz.dorOnde, ["joelho"]); // saúde é da pessoa: vai na exportação dela
  assert.equal(exp.dados.consentimentos.saude.aceito, true);
  assert.equal(exp.dados.consentimentosHistorico.length, 1);
  assert.ok(exp.dados.logs["2026-12-20"]);
  assert.ok(exp.dados.hiper.logs["2026-12-21"]);
  const texto = JSON.stringify(exp);
  for (const segredo of ["SEGREDO1", "SEGREDO2", "SEGREDO3", "SEGREDO4", "SEGREDO5", "SEGREDO6", "CODIGO-GUILDA"])
    assert.ok(!texto.includes(segredo), `vazou ${segredo}`);
  for (const chave of ["sessao", "access_token", "refresh_token", "endpoint", "p256dh", "_sync", "pushUid"])
    assert.ok(!texto.includes(`"${chave}"`), `vazou chave ${chave}`);
  // estado original intacto (cópia, não mutação)
  assert.equal(ESTADO.sessao.access_token, "SEGREDO1");
});

test("exportação de estado vazio não quebra e traz os campos esperados", () => {
  const exp = forma(montarExportacao(null, "2026-12-23T21:00:00.000Z"));
  assert.deepEqual(exp.dados.consentimentos, {});
  assert.deepEqual(exp.dados.consentimentosHistorico, []);
  assert.equal(exp.dados.quiz, null);
  assert.deepEqual(exp.dados.logs, {});
});

test("CSV de treinos: cabeçalho, resumo de séries/reps/carga e escape", () => {
  const csv = treinosParaCsv([
    { data: "2026-12-21", programa: "hiper", titulo: 'Supino, "pesado"\ne reto', concluido: true, minutos: 55,
      detalhes: { sets: { supino: [{ kg: 40, r: 12 }, { kg: 42.5, r: 10 }], rosca: [{ kg: 14, r: 12 }] } } },
    { data: "2026-12-20", treino: "Corrida; leve", programa: "corrida", series: 1, reps: "", carga: "", minutos: 30, concluido: false },
    null, "lixo",
  ]);
  const linhas = csv.split("\n");
  assert.equal(linhas[0], "data,treino,programa,series,reps,carga_kg,minutos,concluido");
  assert.equal(linhas[1], '2026-12-20,"Corrida; leve",corrida,1,,,30,nao'); // ordenado por data, ; escapado
  assert.ok(csv.includes('2026-12-21,"Supino, ""pesado""\ne reto",hiper,3,34,42.5,55,sim'));
  assert.ok(csv.endsWith("\n"));
  assert.equal(treinosParaCsv([]), "data,treino,programa,series,reps,carga_kg,minutos,concluido\n");
  assert.equal(treinosParaCsv(null), "data,treino,programa,series,reps,carga_kg,minutos,concluido\n");
});

test("confirmação forte: só APAGAR (ou EXCLUIR, palavra antiga) libera", () => {
  assert.equal(confirmacaoApagarOk("APAGAR"), true);
  assert.equal(confirmacaoApagarOk(" apagar "), true);
  assert.equal(confirmacaoApagarOk("EXCLUIR"), true);
  for (const nao of ["", "apaga", "APAGAR!", "sim", "Du", null, undefined, 123])
    assert.equal(confirmacaoApagarOk(nao), false, JSON.stringify(nao));
});

test("UI: botões em Privacidade e consentimentos e diálogo exige APAGAR", () => {
  assert.match(app, /data-exportar-dados-json>Exportar meus dados \(JSON\)</);
  assert.match(app, /data-exportar-treinos-csv>Exportar treinos \(CSV\)</);
  assert.match(app, /data-apagar-conta>Apagar minha conta</);
  assert.match(app, /Para confirmar, digite APAGAR/);
  assert.match(app, /confirmacaoApagarOk\(e\.target\.value\)/);
  assert.match(app, /montarExportacao\(\{ \.\.\.S, servidor \}/);
  assert.match(app, /treinosParaCsv\(linhasLocais\(\)\)/);
  // fluxo reaproveitado/completado, sem duplicar: RPC nova com fallback na antiga
  assert.match(app, /"apagar_minha_conta", "excluir_minha_conta"/);
  assert.match(app, /Exclusão incompleta/); // mensagem honesta do que ficou
});

test("SQL: RPC sem parâmetro, security definer, só auth.uid()", () => {
  assert.match(sql, /create or replace function public\.apagar_minha_conta\(\) returns jsonb/);
  assert.match(sql, /security definer/);
  assert.match(sql, /v_uid uuid := auth\.uid\(\)/);
  assert.match(sql, /if v_uid is null then/);
  assert.match(sql, /delete from public\.perfis where id = v_uid/);
  assert.match(sql, /delete from auth\.users where id = v_uid/);
  assert.match(sql, /revoke all on function public\.apagar_minha_conta\(\) from public, anon/);
  assert.match(sql, /grant execute on function public\.apagar_minha_conta\(\) to authenticated/);
  // nenhum delete/update sem filtro pelo uid (direto ou via format com $1 = v_uid)
  for (const stmt of sql.split(";").filter((x) => /(delete from|update) public\./.test(x)))
    assert.match(stmt, /v_uid/, stmt.slice(0, 120));
  assert.match(sql, /execute format\('delete from public\.%I where %I = \$1', v_tabela, v_coluna\) using v_uid/);
  for (const tabela of ["perfil_privado", "treinos", "hiper", "membros", "posts"])
    assert.ok(sql.includes(`'${tabela}'`), tabela);
});

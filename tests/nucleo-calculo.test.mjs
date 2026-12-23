// Núcleo de cálculo (Item 6): testes ao lado das funções puras de XP/nível,
// meta da semana e recomendação do quiz. Caracterização do comportamento que
// já vivia no app.js — as regras foram extraídas fiéis para nucleo-puro.js e
// o app passou a chamar as mesmas funções (sem cópia divergente).
// Consentimento e sync merge já têm cobertura própria (consentimento-hash,
// consentimentos, sync-carimbo); aqui só o cálculo que faltava.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// nucleo-puro.js é script clássico (UMD): no Node, avalia com um `module` próprio.
const modulo = { exports: {} };
vm.runInNewContext(readFileSync(new URL("../public/nucleo-puro.js", import.meta.url), "utf8"), { module: modulo });
const N = modulo.exports;
const app = readFileSync(new URL("../public/app.js", import.meta.url), "utf8");
// Objetos vindos do vm têm outro protótipo: compara pela forma JSON.
const forma = (v) => JSON.parse(JSON.stringify(v));

/* ---------------- XP acumulado e fronteiras de nível ---------------- */

test("XP acumulado por nível: curva atual (nível 2 = 300, depois intervalos crescentes)", () => {
  assert.equal(N.NIVEL_MAX, 50);
  assert.equal(N.xpParaNivel(1), 0);
  assert.equal(N.xpParaNivel(0), 0);
  assert.equal(N.xpParaNivel(2), 300); // ficha (60) + uns 3 dias com missões
  assert.equal(N.xpParaNivel(3), 460);
  assert.equal(N.xpParaNivel(6), 1420);
  assert.equal(N.xpParaNivel(11), 4620);
  assert.equal(N.xpParaNivel(50), 98220);
  // Monotônica e cada intervalo (do 2 em diante) cresce 80 XP sobre o anterior.
  for (let n = 2; n < 50; n++) {
    assert.ok(N.xpParaNivel(n + 1) > N.xpParaNivel(n), `nível ${n}`);
    assert.equal(N.xpParaNivel(n + 1) - N.xpParaNivel(n), 80 * n, `intervalo ${n}->${n + 1}`);
  }
  // Curva antiga (só piso de quem já tinha nível): sem os +220.
  assert.equal(N.xpParaNivelAntigo(2), 80);
  assert.equal(N.xpParaNivelAntigo(11), 4400);
});

test("fronteira de nível: 1 XP antes fica, no limiar sobe", () => {
  assert.equal(N.nivelDeXp(0).nivel, 1);
  assert.equal(N.nivelDeXp(299).nivel, 1);
  assert.equal(N.nivelDeXp(300).nivel, 2);
  assert.equal(N.nivelDeXp(459).nivel, 2);
  assert.equal(N.nivelDeXp(460).nivel, 3);
  for (const n of [5, 6, 10, 11, 25, 26, 45, 46, 50]) {
    assert.equal(N.nivelDeXp(N.xpParaNivel(n)).nivel, n, `limiar do ${n}`);
    assert.equal(N.nivelDeXp(N.xpParaNivel(n) - 1).nivel, n - 1, `1 XP antes do ${n}`);
  }
  // Teto: XP além do nível 50 não passa de 50, barra cheia.
  const teto = N.nivelDeXp(999999);
  assert.equal(teto.nivel, 50);
  assert.equal(teto.ini, teto.fim);
  assert.equal(teto.pct, 100);
});

test("classes Recruta..Imortal: uma a cada 5 níveis, rank dentro da classe", () => {
  const esperado = ["Recruta", "Escudeiro", "Guerreiro", "Cavaleiro", "Paladino",
    "Campeão", "Mestre de Armas", "Titã", "Lenda", "Imortal"];
  assert.deepEqual(forma(N.CLASSES_NIVEL.map((c) => c[1])), esperado);
  esperado.forEach((nome, ci) => {
    const primeiro = ci * 5 + 1, ultimo = ci * 5 + 5;
    assert.equal(N.nivelDeXp(N.xpParaNivel(primeiro)).classe, nome, `nível ${primeiro}`);
    assert.equal(N.nivelDeXp(N.xpParaNivel(ultimo)).classe, nome, `nível ${ultimo}`);
    assert.equal(N.nivelDeXp(N.xpParaNivel(primeiro)).rank, 1);
    assert.equal(N.nivelDeXp(N.xpParaNivel(ultimo)).rank, 5);
    assert.equal(N.nivelDeXp(N.xpParaNivel(primeiro)).ci, ci);
  });
  assert.equal(N.nivelDeXp(0).slug, "recruta");
  assert.equal(N.nivelDeXp(0).metal, "bronze");
  assert.equal(N.nivelDeXp(N.xpParaNivel(46)).slug, "imortal");
  assert.equal(N.nivelDeXp(N.xpParaNivel(46)).metal, "diamante");
});

test("pct dentro do nível e piso que nunca cai", () => {
  assert.equal(N.nivelDeXp(0).pct, 0);
  assert.equal(N.nivelDeXp(150).pct, 50); // meio do caminho 0 -> 300
  assert.equal(N.nivelDeXp(300).pct, 0); // acabou de subir: barra zera
  assert.equal(N.nivelDeXp(380).pct, 50); // 300 -> 460, meio em 380
  // Piso (curva antiga/conta): nível mantido mesmo com XP abaixo do limiar.
  const comPiso = N.nivelDeXp(0, 10);
  assert.equal(comPiso.nivel, 10);
  assert.equal(comPiso.classe, "Escudeiro");
  assert.equal(comPiso.pct, 0); // abaixo do ini do nível: barra no zero, sem negativo
  assert.equal(N.nivelDeXp(0, 99).nivel, 50); // piso limitado ao teto
  assert.equal(N.nivelDeXp(0, 0).nivel, 1); // piso inválido vira 1
  assert.equal(N.nivelDeXp(0, "abc").nivel, 1);
  assert.equal(N.nivelDeXp(N.xpParaNivel(7), 3).nivel, 7); // XP manda quando passa do piso
});

/* ---------------- Meta da semana ---------------- */

test("meta da semana: rotina declarada vira meta, piso 2 e teto 6", () => {
  for (const trilha of ["academia", "calistenia", "cross", "corrida", "hibrido", "insanos"]) {
    assert.equal(N.metaSemanaDe(trilha, 2, {}), 2, `${trilha} 2 dias`);
    assert.equal(N.metaSemanaDe(trilha, 7, {}), 6, `${trilha} 7 dias -> teto 6`);
    assert.equal(N.metaSemanaDe(trilha, 1, {}), 2, `${trilha} 1 dia -> piso 2`);
    assert.equal(N.metaSemanaDe(trilha, "4", {}), 4, `${trilha} dias como texto do quiz`);
  }
});

test("meta da semana sem quiz: padrão atual é o piso 2 em qualquer trilha", () => {
  // Caracterização fiel: sem dias declarados, a declarada cai no piso 2 e os
  // padrões por trilha (4/5/3/4/5/6) nunca aparecem. Registrado, não "corrigido".
  for (const trilha of ["academia", "calistenia", "cross", "corrida", "hibrido", "insanos", undefined]) {
    assert.equal(N.metaSemanaDe(trilha, undefined, {}), 2, String(trilha));
    assert.equal(N.metaSemanaDe(trilha, 0, {}), 2, String(trilha));
    assert.equal(N.metaSemanaDe(trilha, null, null), 2, String(trilha));
  }
});

test("meta da semana: plano do Coach montado manda mais que o quiz", () => {
  // Academia: glad tem prioridade sobre hiper; ambos vencem a declarada.
  assert.equal(N.metaSemanaDe("academia", 2, { glad: "5 dias", hiper: "3" }), 5);
  assert.equal(N.metaSemanaDe("academia", 2, { hiper: "3 dias" }), 3);
  assert.equal(N.metaSemanaDe("academia", 6, { glad: "4" }), 4); // plano menor também manda
  // Calistenia: plano da Mei (c21) manda; corrida: plano run manda.
  assert.equal(N.metaSemanaDe("calistenia", 5, { c21: "3" }), 3);
  assert.equal(N.metaSemanaDe("corrida", 2, { run: "4 dias" }), 4);
  // Plano de outra trilha não vaza; cross/híbrido/insanos não têm plano que mande.
  assert.equal(N.metaSemanaDe("calistenia", 5, { glad: "2", run: "2" }), 5);
  assert.equal(N.metaSemanaDe("cross", 4, { glad: "2", c21: "2", run: "2" }), 4);
  assert.equal(N.metaSemanaDe("hibrido", 3, { hiper: "6" }), 3);
  // Plano sem dígito salvo não manda: volta para a declarada.
  assert.equal(N.metaSemanaDe("academia", 4, { glad: "", hiper: "sem dias" }), 4);
});

test("diasDoPerfil lê o primeiro dígito do texto salvo no plano", () => {
  assert.equal(N.diasDoPerfil("5 dias"), 5);
  assert.equal(N.diasDoPerfil(4), 4);
  assert.equal(N.diasDoPerfil(""), 0);
  assert.equal(N.diasDoPerfil(undefined), 0);
  assert.equal(N.diasDoPerfil("sem número"), 0);
  // Caracterização: é um dígito só ("10" lê 1) — planos reais guardam 2..6.
  assert.equal(N.diasDoPerfil("10"), 1);
});

/* ---------------- Quiz: recomendação de mestre ---------------- */

test("trilhaSugerida por local + objetivo (mestre principal)", () => {
  // Orion (academia): local academia/halteres, casa com halteres, ou objetivo massa.
  assert.equal(N.trilhaSugeridaDe({ local: "academia", objetivo: "saude" }), "academia");
  assert.equal(N.trilhaSugeridaDe({ local: "halteres", objetivo: "saude" }), "academia");
  assert.equal(N.trilhaSugeridaDe({ local: "casa-equipamentos", arsenal: ["halteres", "barra"], objetivo: "saude" }), "academia");
  assert.equal(N.trilhaSugeridaDe({ local: "casa", objetivo: "massa" }), "academia");
  // Precedência atual: massa vence até local de calistenia.
  assert.equal(N.trilhaSugeridaDe({ local: "praca", objetivo: "massa" }), "academia");
  // Mei (calistenia): barra/praça ou objetivo força.
  assert.equal(N.trilhaSugeridaDe({ local: "barra", objetivo: "saude" }), "calistenia");
  assert.equal(N.trilhaSugeridaDe({ local: "praca", objetivo: "gordura" }), "calistenia");
  assert.equal(N.trilhaSugeridaDe({ local: "casa", objetivo: "forca" }), "calistenia");
  assert.equal(N.trilhaSugeridaDe({ local: "casa-equipamentos", arsenal: ["barra"], objetivo: "forca" }), "calistenia");
  // Takeshi (híbrido): o resto — casa sem equipamento, box, rua, sem respostas.
  assert.equal(N.trilhaSugeridaDe({ local: "casa", objetivo: "saude" }), "hibrido");
  assert.equal(N.trilhaSugeridaDe({ local: "box", objetivo: "wod" }), "hibrido");
  assert.equal(N.trilhaSugeridaDe({ local: "rua", objetivo: "correr" }), "hibrido");
  assert.equal(N.trilhaSugeridaDe({ local: "casa-equipamentos", arsenal: ["kettlebell"], objetivo: "gordura" }), "hibrido");
  assert.equal(N.trilhaSugeridaDe({}), "hibrido");
  assert.equal(N.trilhaSugeridaDe(), "hibrido");
});

test("sexo nunca define mestre: mesma recomendação para m/f/sem resposta", () => {
  const casos = [
    { local: "academia", objetivo: "massa" }, { local: "praca", objetivo: "forca" },
    { local: "casa", objetivo: "correr" }, { local: "box", objetivo: "wod" },
    { local: "casa-equipamentos", arsenal: ["halteres"], objetivo: "gordura" }, {},
  ];
  for (const r of casos) {
    const base = N.trilhaSugeridaDe(r);
    assert.equal(N.trilhaSugeridaDe({ ...r, sexo: "m" }), base, JSON.stringify(r));
    assert.equal(N.trilhaSugeridaDe({ ...r, sexo: "f" }), base, JSON.stringify(r));
    assert.equal(N.auxiliarSugeridoDe({ ...r, sexo: "m" }), N.auxiliarSugeridoDe({ ...r, sexo: "f" }));
  }
});

test("auxiliar sugerido pelo objetivo (Zion e Kaya / Kenji / Freya)", () => {
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "correr" }), "corrida");
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "gordura" }), "insanos");
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "saude" }), "insanos");
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "wod" }), "cross");
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "massa" }), null);
  assert.equal(N.auxiliarSugeridoDe({ objetivo: "forca" }), null);
  assert.equal(N.auxiliarSugeridoDe({}), null);
  assert.equal(N.auxiliarSugeridoDe(null), null);
});

test("nível do teste de fundamentos e rotina derivada do quiz", () => {
  assert.equal(N.nivelDoTesteDe({ flexoes: "0", barraTeste: "sem" }), "Iniciante");
  assert.equal(N.nivelDoTesteDe({ flexoes: "5", barraTeste: "0" }), "Iniciante");
  assert.equal(N.nivelDoTesteDe({ flexoes: "15", barraTeste: "sem" }), "Intermediário");
  assert.equal(N.nivelDoTesteDe({ flexoes: "0", barraTeste: "3" }), "Intermediário");
  assert.equal(N.nivelDoTesteDe({ flexoes: "25", barraTeste: "sem" }), "Avançado");
  assert.equal(N.nivelDoTesteDe({ flexoes: "0", barraTeste: "8" }), "Avançado");
  assert.equal(N.nivelDoTesteDe({ nivel: "Intermediário" }), "Intermediário"); // quiz antigo salvo
  assert.deepEqual(forma(N.rotinaDerivadaDe("2x30")), { dias: "2", tempo: "30" });
  assert.deepEqual(forma(N.rotinaDerivadaDe("5x60")), { dias: "5", tempo: "60" });
  assert.equal(N.rotinaDerivadaDe(""), null);
  assert.equal(N.rotinaDerivadaDe(undefined), null);
});

/* ---------------- Trava do iniciante (Caminho do Monge) ---------------- */

test("iniciante trava no Desafio 21 dias da Mei até concluir", () => {
  const iniciante = { donoAtivo: false, temC21: true, formouC21: false, temLogs: false };
  assert.equal(N.mongeLiberadoDe(iniciante), false); // travado: só os 21 dias
  assert.equal(N.mongeLiberadoDe({ ...iniciante, formouC21: true }), true); // concluiu a Mei
  assert.equal(N.mongeLiberadoDe({ ...iniciante, temLogs: true }), true); // já treinava antes da trava
  assert.equal(N.mongeLiberadoDe({ ...iniciante, donoAtivo: true }), true); // dono
  assert.equal(N.mongeLiberadoDe({ ...iniciante, temC21: false }), true); // fallback sem catálogo da Mei
});

/* ---------------- Integração: app usa as puras, sem regra duplicada ---------------- */

test("app.js chama o núcleo puro e não redefine as regras de cálculo", () => {
  assert.match(app, /const NUC = window\.NQ_NUCLEO;/);
  for (const uso of ["NUC.CLASSES_NIVEL", "NUC.NIVEL_MAX", "NUC.xpParaNivel", "NUC.nivelDeXp",
    "NUC.metaSemanaDe(", "NUC.trilhaSugeridaDe", "NUC.auxiliarSugeridoDe",
    "NUC.nivelDoTesteDe", "NUC.rotinaDerivadaDe", "NUC.mongeLiberadoDe("]) {
    assert.ok(app.includes(uso), `app.js usa ${uso}`);
  }
  // As fórmulas antigas saíram do app: fonte única é nucleo-puro.js.
  assert.doesNotMatch(app, /40 \* n \* \(n - 1\)/);
  assert.doesNotMatch(app, /Math\.min\(6, Math\.max\(2, Number\(S\.quiz/);
  assert.doesNotMatch(app, /function trilhaSugerida\(r\) \{/);
  assert.doesNotMatch(app, /\["recruta", "Recruta", "bronze"\]/);
});

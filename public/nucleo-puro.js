/* Nexus Quest — núcleo puro (sem DOM, sem rede): funções síncronas e testáveis
   compartilhadas entre o navegador (window.NQ_NUCLEO) e os testes em Node
   (module.exports). Implementação própria, escrita para este projeto. */
(function (global) {
  "use strict";

  // Constantes do SHA-256 (FIPS 180-4): partes fracionárias das raízes cúbicas
  // dos 64 primeiros primos (K) e das raízes quadradas dos 8 primeiros (H inicial).
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function utf8Bytes(texto) {
    var bytes = [], s = String(texto == null ? "" : texto);
    for (var i = 0; i < s.length; i++) {
      var c = s.codePointAt(i);
      if (c > 0xffff) i++; // par substituto consumido
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c < 0x10000) bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      else bytes.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return bytes;
  }

  var rotr = function (x, n) { return (x >>> n) | (x << (32 - n)); };

  // SHA-256 síncrono do texto (UTF-8), em hexadecimal minúsculo (64 caracteres).
  function sha256Hex(texto) {
    var bytes = utf8Bytes(texto), bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    // Comprimento original em bits, 64 bits big-endian (textos do app cabem folgados).
    var hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255,
      (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var w = new Array(64);
    for (var bloco = 0; bloco < bytes.length; bloco += 64) {
      var t;
      for (t = 0; t < 16; t++) {
        var j = bloco + t * 4;
        w[t] = (bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3];
      }
      for (t = 16; t < 64; t++) {
        var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      var a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (hh + S1 + ch + K[t] + w[t]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;
        hh = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    return h.map(function (x) { return (x >>> 0).toString(16).padStart(8, "0"); }).join("");
  }

  // Forma canônica do texto de consentimento exibido à pessoa: mesmos campos,
  // mesma ordem e mesmos separadores sempre — é sobre ela que o hash é calculado,
  // para provar depois exatamente qual texto (versão + idioma) foi decidido.
  // Aceita um objeto {versao, idioma, titulo, corpo, caixa} ou os campos soltos.
  function textoCanonicoConsentimento(versao, idioma, titulo, corpo, caixa) {
    var o = versao && typeof versao === "object"
      ? versao
      : { versao: versao, idioma: idioma, titulo: titulo, corpo: corpo, caixa: caixa };
    var corpoTxt = Array.isArray(o.corpo) ? o.corpo.join("\n\n") : String(o.corpo || "");
    return [
      "versao: " + String(o.versao || ""),
      "idioma: " + String(o.idioma || "pt-BR"),
      "titulo: " + String(o.titulo || ""),
      "corpo:\n" + corpoTxt,
      "caixa: " + String(o.caixa || "")
    ].join("\n");
  }

  /* ---------- Sync com carimbo por campo ----------
     Metadados de sincronização que viajam dentro dos JSON já existentes
     (perfis.config._sync / perfil_privado.dados._sync), sem schema novo:
       _sync = { rev: <revisão do documento>, campos: { <campo>: { em, rev, apagado? } } }
     "em" é o instante ISO da última escrita daquele campo neste aparelho e "rev"
     a revisão do documento em que ela entrou. Campo apagado vira lápide
     (apagado:true) para uma escrita velha de outro aparelho não ressuscitá-lo.
     Dado antigo sem _sync é tratado como carimbo zero (em "", rev 0): qualquer
     carimbo real vence, e campo presente sem carimbo não é apagado por ausência
     do outro lado. Funções puras: não mutam as entradas. */

  function ehObjeto(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

  // Forma canônica de um valor JSON (chaves ordenadas) para comparar igualdade
  // sem depender da ordem em que as chaves foram gravadas.
  function canonico(v) {
    if (Array.isArray(v)) return "[" + v.map(canonico).join(",") + "]";
    if (ehObjeto(v)) return "{" + Object.keys(v).sort().map(function (k) {
      return JSON.stringify(k) + ":" + canonico(v[k]);
    }).join(",") + "}";
    var s = JSON.stringify(v === undefined ? null : v);
    return s === undefined ? "null" : s;
  }

  // Normaliza metadados vindos de qualquer formato aceito: envelope
  // { rev, campos }, mapa raso { campo: { em, rev } } ou nada (dado antigo).
  function normalizarMeta(meta) {
    var campos = {}, rev = 0;
    if (ehObjeto(meta)) {
      var fonte = ehObjeto(meta.campos) ? meta.campos : meta;
      if (typeof meta.rev === "number" && isFinite(meta.rev)) rev = Math.max(0, Math.floor(meta.rev));
      Object.keys(fonte).forEach(function (campo) {
        if (campo === "_sync" || campo === "rev" || campo === "campos") return;
        var c = fonte[campo];
        if (!ehObjeto(c)) return;
        var r = typeof c.rev === "number" && isFinite(c.rev) ? Math.max(0, Math.floor(c.rev)) : 0;
        campos[campo] = { em: typeof c.em === "string" ? c.em : "", rev: r };
        if (c.apagado) campos[campo].apagado = true;
        if (r > rev && !ehObjeto(meta.campos)) rev = r;
      });
    }
    return { rev: rev, campos: campos };
  }

  var CARIMBO_ZERO = { em: "", rev: 0 };
  function carimboDe(metaNorm, campo) { return metaNorm.campos[campo] || CARIMBO_ZERO; }

  // Compara dois carimbos: vence o "em" mais novo; empate de instante, maior rev.
  function compararCarimbos(a, b) {
    if (a.em !== b.em) return a.em > b.em ? 1 : -1;
    if (a.rev !== b.rev) return a.rev > b.rev ? 1 : -1;
    return 0;
  }

  // Carimba só os campos que mudaram entre o objeto anterior e o novo.
  // Campo que existia e sumiu vira lápide (apagado:true). "_sync" nunca é
  // carimbado (é o próprio metadado). Retorna o mapa raso { campo: { em, rev } }.
  function carimbarCampos(objAnterior, objNovo, agoraIso, revisaoBase) {
    var antes = ehObjeto(objAnterior) ? objAnterior : {};
    var novo = ehObjeto(objNovo) ? objNovo : {};
    var em = typeof agoraIso === "string" && agoraIso ? agoraIso : new Date().toISOString();
    var rev = (typeof revisaoBase === "number" && isFinite(revisaoBase) ? Math.max(0, Math.floor(revisaoBase)) : 0) + 1;
    var out = {};
    var chaves = {};
    Object.keys(antes).forEach(function (k) { chaves[k] = true; });
    Object.keys(novo).forEach(function (k) { chaves[k] = true; });
    Object.keys(chaves).forEach(function (campo) {
      if (campo === "_sync") return;
      var tinha = Object.prototype.hasOwnProperty.call(antes, campo);
      var tem = Object.prototype.hasOwnProperty.call(novo, campo);
      if (tem && (!tinha || canonico(antes[campo]) !== canonico(novo[campo])))
        out[campo] = { em: em, rev: rev };
      else if (tinha && !tem)
        out[campo] = { em: em, rev: rev, apagado: true };
    });
    return out;
  }

  // Mescla dois documentos campo a campo pelo carimbo: vence o mais novo,
  // empate de instante resolve pela maior rev e, persistindo o empate, pela
  // lápide e depois pelo maior valor canônico (determinístico dos dois lados,
  // para os aparelhos convergirem). Campo presente de um lado só é preservado,
  // salvo lápide mais nova do outro lado. Retorna { dados, meta } com os
  // carimbos vencedores e rev = maior rev dos dois lados (quem sobe incrementa).
  function mesclarPorCarimbo(local, remoto, metaLocal, metaRemoto) {
    var loc = ehObjeto(local) ? local : {};
    var rem = ehObjeto(remoto) ? remoto : {};
    var mLoc = normalizarMeta(metaLocal), mRem = normalizarMeta(metaRemoto);
    var dados = {}, campos = {};
    var chaves = {};
    [loc, rem, mLoc.campos, mRem.campos].forEach(function (o) {
      Object.keys(o).forEach(function (k) { if (k !== "_sync") chaves[k] = true; });
    });
    Object.keys(chaves).forEach(function (campo) {
      var temLoc = Object.prototype.hasOwnProperty.call(loc, campo);
      var temRem = Object.prototype.hasOwnProperty.call(rem, campo);
      var cLoc = carimboDe(mLoc, campo), cRem = carimboDe(mRem, campo);
      var cmp = compararCarimbos(cLoc, cRem);
      var vencedor; // "local" | "remoto"
      if (cmp > 0) vencedor = "local";
      else if (cmp < 0) vencedor = "remoto";
      else if (!!cLoc.apagado !== !!cRem.apagado) vencedor = cLoc.apagado ? "local" : "remoto";
      else if (temLoc && !temRem) vencedor = "local";
      else if (temRem && !temLoc) vencedor = "remoto";
      else if (temLoc && temRem) vencedor = canonico(loc[campo]) >= canonico(rem[campo]) ? "local" : "remoto";
      else vencedor = "local"; // só lápides dos dois lados
      var carimbo = vencedor === "local" ? cLoc : cRem;
      var tem = vencedor === "local" ? temLoc : temRem;
      if (carimbo.apagado || !tem) {
        // Lápide vencedora (ou campo ausente dos dois): campo fica fora e a
        // lápide continua viajando para escrita velha não ressuscitar.
        if (cLoc.apagado || cRem.apagado || carimbo.em || carimbo.rev)
          campos[campo] = { em: carimbo.em, rev: carimbo.rev, apagado: true };
        return;
      }
      dados[campo] = vencedor === "local" ? loc[campo] : rem[campo];
      if (carimbo.em || carimbo.rev) campos[campo] = { em: carimbo.em, rev: carimbo.rev };
    });
    return { dados: dados, meta: { rev: Math.max(mLoc.rev, mRem.rev), campos: campos } };
  }

  // A escrita que se quer subir está velha em relação ao servidor? Verdadeiro
  // se algum campo enviado (inclusive lápide) tem carimbo anterior ao que o
  // servidor já tem para o mesmo campo — nesse caso recusa-se a subida cega e
  // pede-se mescla + nova tentativa, em vez de sobrescrever o outro aparelho.
  function escritaVelha(metaEnviada, metaServidor) {
    var env = normalizarMeta(metaEnviada), srv = normalizarMeta(metaServidor);
    return Object.keys(env.campos).some(function (campo) {
      var cSrv = srv.campos[campo];
      return !!cSrv && compararCarimbos(env.campos[campo], cSrv) < 0;
    });
  }

  /* ---------- Desafio mensal adaptativo (sem vergonha) ----------
     Três metas por mês, dimensionadas pelo ritmo recente da própria pessoa
     (os ~3 meses anteriores ao mês da meta; o mês corrente nunca entra no
     dimensionamento, então a meta não se move enquanto a pessoa treina).
     Alvo = média mensal ponderada (mês recente pesa mais) × fator modesto
     (1,00–1,10), com piso de entrada fazível e teto fazível: esticar um
     pouco, não parede. Mês anterior fraco puxa a média para baixo e ainda
     limita a retomada — a meta seguinte encolhe, sem punição. Sem histórico
     suficiente, metas de entrada pela rotina declarada, em linguagem de
     começo. Rotação determinística por mês (sem aleatoriedade): a meta mais
     ligada ao objetivo fica como âncora e as outras duas rodam pelo mês.
     Só entram tipos que combinam com o perfil: corrida para quem corre ou
     tem objetivo de correr; séries com carga só para academia ou casa com
     equipamento. Quem está no Desafio 21 dias da Mei (perfil.iniciante21,
     calculado no app pela trava existente do Caminho do Monge) não recebe
     metas: retorna o marcador de foco nos 21 dias.
     Entradas normalizadas por dia: { data: "AAAA-MM-DD", sessoes, minutos,
     series, seriesCarga, kmCorrida } — o app agrega os logs existentes
     nesse formato; aqui nada é inventado nem persistido. Sem XP novo: o
     desafio é progresso derivado dos logs + título do mês. */

  var META_TIPOS = {
    constancia: { titulo: "Dias de treino", unidade: "dias", icone: "📅", piso: 6, teto: 22, passo: 1 },
    sessoes: { titulo: "Treinos no mês", unidade: "treinos", icone: "⚔️", piso: 6, teto: 26, passo: 1 },
    minutos: { titulo: "Minutos de treino", unidade: "min", icone: "⏱️", piso: 180, teto: 1500, passo: 10 },
    series: { titulo: "Séries registradas", unidade: "séries", icone: "💪", piso: 40, teto: 400, passo: 2 },
    carga: { titulo: "Séries com carga", unidade: "séries", icone: "🏋️", piso: 24, teto: 240, passo: 2 },
    corrida: { titulo: "Corrida no mês", unidade: "km", icone: "🏃", piso: 10, teto: 120, passo: 1 },
    semanas: { titulo: "Semanas em movimento", unidade: "semanas", icone: "🌱", piso: 3, teto: 5, passo: 1 }
  };
  // Ordem de relevância por objetivo do quiz; a primeira vira a âncora do mês.
  var META_ORDEM = {
    massa: ["series", "carga", "constancia", "sessoes", "minutos", "semanas", "corrida"],
    forca: ["series", "carga", "constancia", "sessoes", "minutos", "semanas", "corrida"],
    correr: ["corrida", "constancia", "minutos", "semanas", "sessoes", "series", "carga"],
    gordura: ["constancia", "minutos", "semanas", "sessoes", "series", "corrida", "carga"],
    saude: ["constancia", "minutos", "semanas", "sessoes", "series", "corrida", "carga"],
    wod: ["sessoes", "minutos", "constancia", "series", "semanas", "carga", "corrida"]
  };
  var META_ORDEM_PADRAO = ["constancia", "series", "minutos", "sessoes", "semanas", "carga", "corrida"];
  var TITULOS_MES = ["Guardião do Ritmo", "Explorador da Constância", "Forjador de Hábitos",
    "Viajante do Mês", "Sentinela do Treino", "Colecionador de Dias Bons"];

  function numPos(v) { var n = Number(v); return isFinite(n) && n > 0 ? n : 0; }
  function dataOk(s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function anoMesOk(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}$/.test(s)) return false;
    var m = Number(s.slice(5, 7));
    return m >= 1 && m <= 12;
  }
  // "AAAA-MM" deslocado de n meses (n pode ser negativo).
  function deslocarAnoMes(anoMes, n) {
    var total = Number(anoMes.slice(0, 4)) * 12 + (Number(anoMes.slice(5, 7)) - 1) + n;
    var ano = Math.floor(total / 12), mes = total - ano * 12 + 1;
    return ano + "-" + String(mes).padStart(2, "0");
  }
  // Segunda-feira da semana da data (chave AAAA-MM-DD), para contar semanas
  // em movimento sem depender do fuso do aparelho.
  function segundaDaSemana(data) {
    var d = new Date(Date.UTC(Number(data.slice(0, 4)), Number(data.slice(5, 7)) - 1, Number(data.slice(8, 10))));
    var volta = (d.getUTCDay() + 6) % 7; // seg = 0
    d.setUTCDate(d.getUTCDate() - volta);
    return d.toISOString().slice(0, 10);
  }
  // Agrega as entradas de um mês (prefixo AAAA-MM) nas métricas das metas.
  function agregarMes(entradas, anoMes) {
    var dias = {}, semanas = {};
    var ag = { constancia: 0, sessoes: 0, minutos: 0, series: 0, carga: 0, corrida: 0, semanas: 0 };
    (Array.isArray(entradas) ? entradas : []).forEach(function (e) {
      if (!e || !dataOk(e.data) || (anoMes && e.data.slice(0, 7) !== anoMes)) return;
      var sessoes = numPos(e.sessoes), minutos = numPos(e.minutos), series = numPos(e.series);
      var carga = numPos(e.seriesCarga), km = numPos(e.kmCorrida);
      if (!sessoes && !minutos && !series && !km) return; // dia sem treino registrado
      if (!dias[e.data]) { dias[e.data] = true; ag.constancia++; }
      var sem = segundaDaSemana(e.data);
      if (!semanas[sem]) { semanas[sem] = true; ag.semanas++; }
      ag.sessoes += sessoes || 1;
      ag.minutos += minutos;
      ag.series += series;
      ag.carga += carga;
      ag.corrida += km;
    });
    ag.corrida = Math.round(ag.corrida * 10) / 10;
    return ag;
  }
  function arredondarPasso(v, passo) { return Math.round(v / passo) * passo; }
  function limitar(v, piso, teto) { return Math.min(teto, Math.max(piso, v)); }

  // Metas de entrada (sem histórico suficiente): piso fazível, ajustado pela
  // rotina declarada quando ela existe — três semanas da rotina, não quatro,
  // para sobrar folga logo no começo.
  function alvoEntrada(tipo, perfil) {
    var def = META_TIPOS[tipo];
    var diasSemana = limitar(Math.round(numPos(perfil && perfil.dias)) || 3, 2, 6);
    var tempo = limitar(Math.round(numPos(perfil && perfil.tempo)) || 30, 15, 90);
    if (tipo === "constancia" || tipo === "sessoes") return limitar(diasSemana * 3, def.piso, 16);
    if (tipo === "minutos") return limitar(arredondarPasso(diasSemana * tempo * 3, def.passo), def.piso, 900);
    return def.piso;
  }

  // historico: entradas diárias normalizadas (qualquer período; só os 3 meses
  // anteriores a anoMes dimensionam). perfil: { objetivo, local, trilha,
  // auxiliar, dias, tempo, iniciante21 }. anoMes: "AAAA-MM".
  function metasDoMes(historico, perfil, anoMes) {
    perfil = ehObjeto(perfil) ? perfil : {};
    if (!anoMesOk(anoMes)) return { anoMes: anoMes || null, iniciante: false, entrada: false, tituloMes: null, metas: [] };
    if (perfil.iniciante21 || perfil.noDesafio21)
      return { anoMes: anoMes, iniciante: true, foco: "desafio-21-dias", entrada: false, tituloMes: null, metas: [] };

    var anteriores = [deslocarAnoMes(anoMes, -3), deslocarAnoMes(anoMes, -2), deslocarAnoMes(anoMes, -1)];
    var agregados = anteriores.map(function (am) { return agregarMes(historico, am); });
    var primeiroComTreino = -1, diasJanela = 0, kmJanela = 0;
    agregados.forEach(function (ag, i) {
      if (ag.constancia > 0 && primeiroComTreino < 0) primeiroComTreino = i;
      diasJanela += ag.constancia;
      kmJanela += ag.corrida;
    });
    // Histórico suficiente: pelo menos 4 dias de treino na janela. Abaixo
    // disso, metas de entrada — começo leve, sem fingir que há ritmo medido.
    var entrada = primeiroComTreino < 0 || diasJanela < 4;
    // Meses que entram na média: do primeiro mês com treino até o anterior.
    // Mês zerado depois do começo conta como zero (puxa a meta para baixo).
    var incluidos = entrada ? [] : agregados.slice(primeiroComTreino);
    var baseDe = function (tipo) {
      var somaPond = 0, pesos = 0;
      incluidos.forEach(function (ag, i) { somaPond += ag[tipo] * (i + 1); pesos += i + 1; });
      return pesos ? somaPond / pesos : 0;
    };
    var ultimoDe = function (tipo) { return incluidos.length ? incluidos[incluidos.length - 1][tipo] : 0; };

    var corridaOk = perfil.objetivo === "correr" || perfil.trilha === "corrida" ||
      perfil.auxiliar === "corrida" || perfil.local === "rua" || kmJanela > 0;
    var cargaOk = perfil.local === "academia" || perfil.local === "casa-equipamentos" ||
      perfil.local === "halteres" || (!perfil.local && perfil.trilha === "academia");
    var ordem = META_ORDEM[perfil.objetivo] || META_ORDEM_PADRAO;
    var pool = ordem.filter(function (tipo) {
      if (tipo === "corrida" && !corridaOk) return false;
      if (tipo === "carga" && !cargaOk) return false;
      // Com histórico, tipo sem nenhum registro recente não vira meta (ex.:
      // séries para quem só treina por vídeo) — salvo se faltar tipo para
      // fechar as três, caso em que ele entra pelo piso de entrada.
      return true;
    });
    var comRitmo = entrada ? pool : pool.filter(function (tipo) { return baseDe(tipo) > 0; });
    if (comRitmo.length < 3) comRitmo = comRitmo.concat(pool.filter(function (t) { return comRitmo.indexOf(t) < 0; }));

    // Âncora (mais ligada ao objetivo) + rotação determinística das demais.
    var indiceMes = Number(anoMes.slice(0, 4)) * 12 + Number(anoMes.slice(5, 7));
    var resto = comRitmo.slice(1);
    var inicio = resto.length ? indiceMes % resto.length : 0;
    var escolhidos = [comRitmo[0]].concat(resto.slice(inicio).concat(resto.slice(0, inicio))).slice(0, 3);

    var metas = escolhidos.map(function (tipo) {
      var def = META_TIPOS[tipo], base = entrada ? 0 : baseDe(tipo), alvo;
      if (entrada || base <= 0) {
        alvo = alvoEntrada(tipo, perfil);
      } else {
        var ultimo = ultimoDe(tipo);
        var fator = ultimo >= base ? 1.10 : ultimo >= base * 0.6 ? 1.05 : 1.0;
        alvo = arredondarPasso(base * fator, def.passo);
        // Retomada depois de mês fraco: no máximo um passo acima do mês
        // anterior, para a meta voltar a ser alcançável antes de crescer.
        if (ultimo < base * 0.6) alvo = Math.min(alvo, Math.ceil(ultimo * 1.25 / def.passo) * def.passo);
        alvo = limitar(alvo, def.piso, def.teto);
      }
      return {
        k: tipo, anoMes: anoMes, titulo: def.titulo, icone: def.icone, unidade: def.unidade,
        alvo: alvo, base: Math.round(base * 10) / 10,
        descricao: entrada || base <= 0
          ? "Começo leve, no seu ritmo: constância primeiro, o resto vem."
          : "Um pouco acima do seu ritmo recente — esticar um pouco, não parede."
      };
    });
    return {
      anoMes: anoMes, iniciante: false, entrada: entrada,
      tituloMes: TITULOS_MES[indiceMes % TITULOS_MES.length], metas: metas
    };
  }

  // Progresso real de uma meta a partir das entradas do mês. logsDoMes pode
  // trazer o histórico todo: só o mês da meta conta.
  function progressoMeta(meta, logsDoMes) {
    var alvo = meta ? numPos(meta.alvo) : 0;
    var ag = meta && anoMesOk(meta.anoMes) ? agregarMes(logsDoMes, meta.anoMes) : agregarMes(logsDoMes, null);
    var atual = meta && typeof ag[meta.k] === "number" ? ag[meta.k] : 0;
    atual = Math.round(atual * 10) / 10;
    return {
      atual: atual, alvo: alvo,
      pct: alvo > 0 ? Math.min(100, Math.round((atual / alvo) * 100)) : 0,
      completa: alvo > 0 && atual >= alvo,
      faltam: Math.round(Math.max(0, alvo - atual) * 10) / 10
    };
  }

  /* ---------- Progressão explicável (Orion com carga, Ronin calistenia) ----------
     A próxima meta de um exercício sai só do histórico real registrado, com o
     porquê em linguagem simples — a mesma frase vai para a ficha e para o
     contexto do Coach, para os dois responderem igual. Regras:
       - rep perdida (série faltando, rep abaixo do topo da faixa ou carga
         abaixo da prescrita) NUNCA sobe carga nem reps: repete e fecha;
       - bateu tudo (todas as séries no topo da faixa, na carga prescrita)
         sobe um degrau pequeno: carga +2,5–5% arredondado ao incremento real
         do equipamento (prescricaoAtual.incrementoKg; padrão 2,5 kg — halter
         costuma ser 2 kg, quem chama informa), voltando à base da faixa;
         sem carga, +1 rep (tempo: +5 s);
       - stall: mesmo desempenho, sem progresso e sem fechar o topo, em 3
         sessões comparáveis (mesma carga de topo) → deload de ~10% por
         1 semana, dito sem vergonha: semana leve para voltar a subir;
       - sem histórico: mantém a prescrição e explica que é calibração —
         nenhum número é inventado (carga só aparece se foi prescrita).
     Entrada: { historicoExercicio: [{ data|k, series|sets: [{ kg?, r }] }]
     (série também pode ser só o número de reps), prescricaoAtual: { series,
     reps: "8-12"|número, repsMin?, repsMax?, cargaKg?, incrementoKg? },
     tipo: "carga"|"reps"|"tempo" (aliases "academia"/"calistenia"; sem tipo,
     infere pela carga prescrita ou registrada) }.
     Saída: { acao: "subir"|"manter"|"deload",
              proximaMeta: { series, reps, cargaKg }, porque }.
     proximaMeta.reps é o alvo por série (segundos no tipo tempo) e cargaKg é
     null quando não há carga envolvida. Função pura: não muta as entradas. */

  function fmtNum(v) { return String(Math.round(v * 10) / 10).replace(".", ","); }
  function faixaDe(prescricao) {
    var min = numPos(prescricao.repsMin), max = numPos(prescricao.repsMax);
    if (!max) {
      var nums = String(prescricao.reps == null ? "" : prescricao.reps).match(/\d+(?:[.,]\d+)?/g) || [];
      min = min || (nums[0] ? Number(nums[0].replace(",", ".")) : 0);
      max = nums[1] ? Number(nums[1].replace(",", ".")) : min;
    }
    if (max && min > max) min = max;
    return { min: min || max, max: max };
  }
  // Sessões normalizadas em ordem cronológica (mesma data funde), só com
  // séries válidas (r > 0). Cada sessão resume a carga de topo e as reps nela.
  function sessoesDe(historico) {
    var porData = {}, ordem = [];
    (Array.isArray(historico) ? historico : []).forEach(function (h, i) {
      if (!h || typeof h !== "object") return;
      var brutas = Array.isArray(h.series) ? h.series : Array.isArray(h.sets) ? h.sets : [];
      var sets = brutas.map(function (s) {
        if (typeof s === "number") return { kg: 0, r: s };
        if (!s || typeof s !== "object") return null;
        return { kg: numPos(s.kg), r: numPos(s.r) };
      }).filter(function (s) { return s && s.r > 0; });
      if (!sets.length) return;
      var data = typeof h.data === "string" ? h.data : typeof h.k === "string" ? h.k : "#" + i;
      if (!porData[data]) { porData[data] = { data: data, sets: [] }; ordem.push(data); }
      porData[data].sets = porData[data].sets.concat(sets);
    });
    return ordem.sort().map(function (data) {
      var sets = porData[data].sets;
      var topoKg = Math.max.apply(null, sets.map(function (s) { return s.kg; }).concat(0));
      var topo = sets.filter(function (s) { return s.kg === topoKg; });
      return { data: data, sets: sets, topoKg: topoKg, topo: topo,
        repsTopo: topo.map(function (s) { return s.r; }),
        melhor: Math.max.apply(null, sets.map(function (s) { return s.r; })) };
    });
  }
  // Degrau de carga: ~3,75% (meio da faixa 2,5–5%) em incrementos inteiros do
  // equipamento, no mínimo um incremento, pousando num múltiplo real dele.
  function cargaSubindo(base, incremento) {
    var degraus = Math.max(1, Math.round((base * 0.0375) / incremento));
    var alvo = Math.round((base + degraus * incremento) / incremento) * incremento;
    if (alvo <= base) alvo += incremento;
    return Math.round(alvo * 100) / 100;
  }
  function cargaDeload(base, incremento) {
    var alvo = Math.round((base * 0.9) / incremento) * incremento;
    if (alvo >= base) alvo -= incremento;
    return Math.max(0, Math.round(alvo * 100) / 100);
  }

  function explicarProgressao(entrada) {
    entrada = ehObjeto(entrada) ? entrada : {};
    var prescricao = ehObjeto(entrada.prescricaoAtual) ? entrada.prescricaoAtual : {};
    var series = Math.max(1, Math.round(numPos(prescricao.series)) || 1);
    var faixa = faixaDe(prescricao);
    var cargaPrescrita = numPos(prescricao.cargaKg != null ? prescricao.cargaKg : prescricao.kg);
    var incremento = numPos(prescricao.incrementoKg) || 2.5;
    var sessoes = sessoesDe(entrada.historicoExercicio);
    var tipo = entrada.tipo === "academia" ? "carga" : entrada.tipo === "calistenia" ? "reps" : entrada.tipo;
    if (tipo !== "carga" && tipo !== "reps" && tipo !== "tempo")
      tipo = cargaPrescrita > 0 || sessoes.some(function (s) { return s.topoKg > 0; }) ? "carga" : "reps";
    var unidade = tipo === "tempo" ? "s" : " reps";
    var alvoTxt = faixa.max
      ? (faixa.min < faixa.max ? faixa.min + "–" + faixa.max : String(faixa.max)) + unidade
      : "o máximo que sair com técnica";

    if (!sessoes.length) {
      return { acao: "manter",
        proximaMeta: { series: series, reps: faixa.min || null, cargaKg: cargaPrescrita || null },
        porque: "sem registro anterior deste exercício, esta sessão é calibração: manter a prescrição (" +
          series + " × " + alvoTxt + (cargaPrescrita ? " a " + fmtNum(cargaPrescrita) + " kg" : "") +
          ") e registrar o que sair de verdade — a próxima meta nasce desse histórico, sem número inventado." };
    }

    var ult = sessoes[sessoes.length - 1];
    var baseKg = tipo === "carga" ? ult.topoKg : 0;
    var repsTxt = ult.repsTopo.join(", ");
    var cargaTxt = baseKg ? " a " + fmtNum(baseKg) + " kg" : "";
    var fechouTopo = !!faixa.max && ult.topo.length >= series &&
      ult.topo.slice(0, series).every(function (s) { return s.r >= faixa.max; });
    var cargaAbaixo = tipo === "carga" && cargaPrescrita > 0 && baseKg < cargaPrescrita;

    if (fechouTopo && !cargaAbaixo) {
      if (tipo === "carga" && baseKg > 0) {
        var novaKg = cargaSubindo(baseKg, incremento);
        return { acao: "subir",
          proximaMeta: { series: series, reps: faixa.min, cargaKg: novaKg },
          porque: "você fechou " + series + " séries de " + faixa.max + " reps" + cargaTxt +
            " (topo da faixa prescrita), então sobe um degrau pequeno: " + fmtNum(novaKg) +
            " kg, buscando " + faixa.min + " reps por série para reconstruir até o topo." };
      }
      var degrau = tipo === "tempo" ? 5 : 1;
      return { acao: "subir",
        proximaMeta: { series: series, reps: faixa.max + degrau, cargaKg: null },
        porque: "você fechou " + series + " séries de " + faixa.max + unidade +
          " (topo da faixa prescrita), então sobe um degrau pequeno: " + (faixa.max + degrau) + unidade + " por série." };
    }

    // Stall: 3 sessões comparáveis (mesma carga de topo), nenhuma fechando o
    // topo e desempenho sem subir da primeira para a última. Só então deload;
    // uma rep perdida isolada é manter, não semana leve.
    var ultimas3 = sessoes.slice(-3);
    var desempenho = function (s) {
      return s.topo.slice(0, series).reduce(function (a, x) { return a + x.r; }, 0);
    };
    var stall = ultimas3.length === 3 && !!faixa.max && ultimas3.every(function (s) {
      return s.topoKg === ult.topoKg &&
        !(s.topo.length >= series && s.topo.slice(0, series).every(function (x) { return x.r >= faixa.max; }));
    }) && desempenho(ultimas3[2]) <= desempenho(ultimas3[0]);
    if (stall) {
      var leve = tipo === "carga" && baseKg > 0
        ? { series: series, reps: faixa.min, cargaKg: cargaDeload(baseKg, incremento) }
        : { series: series,
            reps: Math.max(1, tipo === "tempo" ? Math.round(faixa.max * 0.9 / 5) * 5 : Math.floor(faixa.max * 0.9)),
            cargaKg: null };
      return { acao: "deload", proximaMeta: leve,
        porque: "nas últimas 3 sessões" + cargaTxt + " o desempenho ficou no mesmo lugar (" +
          ultimas3.map(function (s) { return s.repsTopo.join(", "); }).join(" · ") + unidade +
          "), sem fechar o topo de " + faixa.max + unidade + ". Isso é sinal de recuperar, não de falhar: " +
          "1 semana leve de deload (" + (leve.cargaKg != null
            ? fmtNum(leve.cargaKg) + " kg buscando " + leve.reps + " reps"
            : leve.reps + unidade + " por série") +
          ", cerca de 10% abaixo) e depois voltar a subir a partir daí." };
    }

    // Rep perdida ou topo ainda aberto: mantém carga e alvo, sem subir nada.
    var porque;
    if (!faixa.max) {
      var recorde = Math.max.apply(null, sessoes.map(function (s) { return s.melhor; }));
      return { acao: "manter",
        proximaMeta: { series: series, reps: recorde, cargaKg: baseKg || null },
        porque: "a prescrição é " + alvoTxt + " e seu recorde registrado é " + recorde + unidade +
          " (última vez: " + repsTxt + unidade + cargaTxt + "); a meta é igualar ou passar esse recorde, sem degrau automático." };
    }
    if (cargaAbaixo)
      porque = "última vez você fez " + repsTxt + " reps" + cargaTxt + ", abaixo dos " +
        fmtNum(cargaPrescrita) + " kg prescritos; rep perdida não sobe carga — repetir " +
        fmtNum(baseKg) + " kg e fechar " + series + " séries de " + faixa.max + " reps antes do próximo degrau.";
    else if (ult.topo.length < series)
      porque = "última vez foram " + ult.topo.length + " de " + series + " séries" + cargaTxt +
        " (" + repsTxt + unidade + "); série faltando não sobe " + (tipo === "carga" ? "carga" : "reps") +
        " — repetir" + cargaTxt + " e fechar as " + series + " séries buscando " + faixa.max + unidade + " em cada uma.";
    else
      porque = "última vez: " + repsTxt + unidade + cargaTxt + " — ainda não fechou " + faixa.max + unidade +
        " em todas as " + series + " séries, então mantém" + cargaTxt + " e busca o topo da faixa antes de subir.";
    return { acao: "manter",
      proximaMeta: { series: series, reps: faixa.max, cargaKg: baseKg || null },
      porque: porque };
  }


  /* ---------- Exportar meus dados + apagar conta (Item 5) ----------
     Funções puras: montarExportacao limpa segredos de uma cópia do estado,
     treinosParaCsv monta o CSV de treinos e confirmacaoApagarOk é a trava
     da confirmação forte. Download e exclusão de verdade ficam no app.js. */
  // Chaves que nunca entram na exportação: sessão, tokens, senha, push e
  // carimbos internos de sincronização. Comparação sem caixa, por trecho.
  var CHAVE_SEGREDO = /sessao|token|senha|password|secret|segredo|authorization|p256dh|endpoint|_sync/i;
  var CHAVE_SEGREDO_EXATA = { pushUid: 1, convite: 1, auth: 1, keys: 1 };
  function limparParaExportar(v, profundidade) {
    if (v === null || typeof v !== "object") return v === undefined ? null : v;
    if ((profundidade || 0) > 40) return null; // estado real é raso; trava contra ciclo
    if (Array.isArray(v)) return v.map(function (x) { return limparParaExportar(x, (profundidade || 0) + 1); });
    var out = {};
    for (var k of Object.keys(v)) {
      if (CHAVE_SEGREDO_EXATA[k] || CHAVE_SEGREDO.test(k)) continue;
      var limpo = limparParaExportar(v[k], (profundidade || 0) + 1);
      if (limpo !== undefined) out[k] = limpo;
    }
    return out;
  }
  // Exportação completa do que é da pessoa (estado S + o que o app juntar do
  // servidor em estado.servidor), com metadados e sem nenhum segredo.
  function montarExportacao(estado, agoraIso) {
    var e = estado && typeof estado === "object" ? estado : {};
    var dados = limparParaExportar(e, 0);
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) dados = {};
    if (!dados.consentimentos || typeof dados.consentimentos !== "object") dados.consentimentos = {};
    if (!Array.isArray(dados.consentimentosHistorico)) dados.consentimentosHistorico = [];
    if (!("quiz" in dados)) dados.quiz = null;
    if (!dados.logs || typeof dados.logs !== "object") dados.logs = {};
    var geradoEm = typeof agoraIso === "string" && agoraIso ? agoraIso : new Date().toISOString();
    return { app: "nexus-quest", versaoFormato: 1, geradoEm: geradoEm,
      metadados: { geradoEm: geradoEm, versaoFormato: 1, origem: "Herói → Privacidade e consentimentos → Exportar meus dados",
        aviso: "Arquivo pessoal: contém seus dados de treino e saúde. Guarde em lugar seguro; ele não contém senha nem tokens de sessão." },
      dados: dados };
  }
  function campoCsv(v) {
    if (v === null || v === undefined) return "";
    var t = String(v);
    return /[",\r\n;]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }
  // Aceita linhas já resumidas ({data, treino, programa, series, reps, carga,
  // minutos}) e linhas do app ({data, programa, titulo, minutos, detalhes:{sets}}):
  // séries = total de séries registradas, reps = soma, carga = maior carga (kg).
  function treinosParaCsv(linhas) {
    var cab = ["data", "treino", "programa", "series", "reps", "carga_kg", "minutos", "concluido"];
    var out = [cab.join(",")];
    var lista = Array.isArray(linhas) ? linhas.slice() : [];
    lista.sort(function (a, b) { return String(a && a.data || "").localeCompare(String(b && b.data || "")); });
    for (var l of lista) {
      if (!l || typeof l !== "object") continue;
      var series = l.series, reps = l.reps, carga = l.carga != null ? l.carga : l.cargaKg;
      var sets = l.detalhes && typeof l.detalhes === "object" ? l.detalhes.sets : null;
      if ((series == null || reps == null || carga == null) && sets && typeof sets === "object") {
        var nSeries = 0, nReps = 0, maiorKg = null, temReps = false;
        for (var ex of Object.keys(sets)) {
          var arr = Array.isArray(sets[ex]) ? sets[ex] : [];
          nSeries += arr.length;
          for (var st of arr) {
            if (typeof st === "number" && isFinite(st)) { nReps += st; temReps = true; }
            else if (st && typeof st === "object") {
              if (isFinite(Number(st.r))) { nReps += Number(st.r); temReps = true; }
              if (isFinite(Number(st.kg)) && Number(st.kg) > 0) maiorKg = maiorKg === null ? Number(st.kg) : Math.max(maiorKg, Number(st.kg));
            }
          }
        }
        if (series == null) series = nSeries || "";
        if (reps == null) reps = temReps ? nReps : "";
        if (carga == null) carga = maiorKg === null ? "" : maiorKg;
      }
      out.push([l.data || "", l.treino || l.titulo || "", l.programa || "",
        series == null ? "" : series, reps == null ? "" : reps, carga == null ? "" : carga,
        l.minutos == null ? "" : l.minutos,
        l.concluido === true ? "sim" : l.concluido === false ? "nao" : ""].map(campoCsv).join(","));
    }
    return out.join("\n") + "\n";
  }

  // ---- Cálculo do jogo: XP/nível/classe, meta da semana e recomendação ----
  // Regras puras extraídas fiéis do app.js (Item 6): o app chama estas funções
  // via window.NQ_NUCLEO e os testes exercitam as mesmas, sem regra duplicada.
  // Classes: uma a cada 5 níveis, do nível 1 (Recruta) ao 50 (Imortal).
  var CLASSES_NIVEL = [
    ["recruta", "Recruta", "bronze"], ["escudeiro", "Escudeiro", "bronze"], ["guerreiro", "Guerreiro", "bronze"],
    ["cavaleiro", "Cavaleiro", "prata"], ["paladino", "Paladino", "prata"], ["campeao", "Campeão", "prata"],
    ["mestre-de-armas", "Mestre de Armas", "ouro"], ["tita", "Titã", "ouro"], ["lenda", "Lenda", "diamante"], ["imortal", "Imortal", "diamante"]
  ];
  var NIVEL_MAX = 50;
  // XP total acumulado para chegar ao nível n. O nível 2 pede 300 XP (a ficha +
  // uns 3 dias de treino com as missões); depois, intervalos crescentes de 80 em 80.
  function xpParaNivel(n) { return n <= 1 ? 0 : 40 * n * (n - 1) + 220; }
  // Curva antiga, só para o piso de quem já tinha nível antes da curva nova.
  function xpParaNivelAntigo(n) { return 40 * n * (n - 1); }
  // Nível/classe a partir do XP acumulado. piso = nível já alcançado que nunca
  // se perde (curva antiga ou conta), limitado ao teto de 50.
  function nivelDeXp(xp, piso) {
    if (piso === undefined) piso = 1;
    var n = 1;
    while (n < NIVEL_MAX && xp >= xpParaNivel(n + 1)) n++;
    n = Math.min(NIVEL_MAX, Math.max(n, Math.round(Number(piso)) || 1));
    var ci = Math.min(CLASSES_NIVEL.length - 1, Math.floor((n - 1) / 5));
    var classe = CLASSES_NIVEL[ci];
    var ini = xpParaNivel(n), fim = n < NIVEL_MAX ? xpParaNivel(n + 1) : ini;
    return { xp: xp, nivel: n, classe: classe[1], slug: classe[0], metal: classe[2], ci: ci,
      rank: ((n - 1) % 5) + 1, ini: ini, fim: fim,
      pct: fim > ini ? Math.max(0, Math.min(100, Math.round(((xp - ini) / (fim - ini)) * 100))) : 100 };
  }
  // Dias por semana guardados no perfil de um plano do Coach: primeiro dígito
  // do texto salvo ("5 dias" -> 5); sem dígito, 0 (plano não manda).
  function diasDoPerfil(valor) {
    var m = String(valor || "").match(/\d/);
    return Number(m ? m[0] : "") || 0;
  }
  // Meta de treinos da semana. Plano do Coach montado manda mais; sem plano, a
  // rotina declarada no quiz vira a meta, travada entre 2 e 6. Sem quiz, a
  // declarada cai no piso 2 (comportamento atual: os padrões por trilha abaixo
  // só valeriam se a declarada pudesse ser 0, o que o piso impede).
  // planos: { glad, hiper, c21, run } com o "dias" cru de cada perfil.
  function metaSemanaDe(trilha, diasQuiz, planos) {
    planos = planos || {};
    var declarada = Math.min(6, Math.max(2, Number(diasQuiz) || 0)) || 0;
    if (trilha === "academia") return diasDoPerfil(planos.glad) || diasDoPerfil(planos.hiper) || declarada || 4;
    if (trilha === "calistenia") return diasDoPerfil(planos.c21) || declarada || 5;
    if (trilha === "cross") return declarada || 3;
    if (trilha === "corrida") return diasDoPerfil(planos.run) || declarada || 4;
    if (trilha === "hibrido") return declarada || 5;
    return declarada || 6;
  }
  // Trilha (mestre principal) recomendada pelo local + objetivo do quiz. O sexo
  // nunca entra aqui: ele só define a arte/nivela o treino, não o mestre.
  // Local de academia/halteres ou objetivo massa -> Orion (academia); barra/
  // praça ou objetivo força -> Mei (calistenia); o resto -> Takeshi (híbrido).
  function trilhaSugeridaDe(r) {
    r = r || {};
    if (r.local === "academia" || r.local === "halteres" || (r.local === "casa-equipamentos" && (r.arsenal || []).includes("halteres")) || r.objetivo === "massa") return "academia";
    if (r.local === "barra" || r.local === "praca" || r.objetivo === "forca") return "calistenia";
    return "hibrido";
  }
  // Mestre auxiliar sugerido pelo objetivo (só após o 1º treino, na home):
  // correr -> Zion e Kaya, gordura/saúde -> Kenji, WOD -> Freya; senão, nenhum.
  function auxiliarSugeridoDe(r) {
    var objetivo = r && r.objetivo;
    return objetivo === "correr" ? "corrida"
      : objetivo === "gordura" || objetivo === "saude" ? "insanos"
      : objetivo === "wod" ? "cross" : null;
  }
  // Nível do teste de fundamentos do quiz (flexões + barra fixa).
  function nivelDoTesteDe(r) {
    r = r || {};
    if (r.nivel && r.flexoes === undefined) return r.nivel; // quiz antigo salvo
    var f = Number(r.flexoes || 0), b = r.barraTeste === "sem" ? 0 : Number(r.barraTeste || 0);
    return f >= 25 || b >= 6 ? "Avançado" : f >= 10 || b >= 1 ? "Intermediário" : "Iniciante";
  }
  // Rotina fundida do quiz ("3x45") derivando dias/tempo que o Coach espera.
  function rotinaDerivadaDe(rotina) {
    var m = /^(\d)x(\d+)$/.exec(rotina || "");
    return m ? { dias: m[1], tempo: m[2] } : null;
  }
  // Trava do iniciante: o Caminho do Monge só libera após concluir o Desafio
  // 21 dias da Mei. Exceções: dono, quem já treinava no Monge antes da trava
  // (logs existentes) e o fallback sem o catálogo da Mei.
  function mongeLiberadoDe(estado) {
    estado = estado || {};
    return !!(estado.donoAtivo || !estado.temC21 || estado.formouC21 || estado.temLogs);
  }
  // Confirmação forte para apagar a conta: digitar APAGAR (EXCLUIR, a palavra
  // antiga do diálogo, continua valendo). Qualquer outra coisa não apaga.
  function confirmacaoApagarOk(texto) {
    var t = String(texto == null ? "" : texto).trim().toUpperCase();
    return t === "APAGAR" || t === "EXCLUIR";
  }

  var api = { sha256Hex: sha256Hex, textoCanonicoConsentimento: textoCanonicoConsentimento,
    carimbarCampos: carimbarCampos, mesclarPorCarimbo: mesclarPorCarimbo, escritaVelha: escritaVelha,
    metasDoMes: metasDoMes, progressoMeta: progressoMeta, explicarProgressao: explicarProgressao,
    montarExportacao: montarExportacao, treinosParaCsv: treinosParaCsv, confirmacaoApagarOk: confirmacaoApagarOk,
    CLASSES_NIVEL: CLASSES_NIVEL, NIVEL_MAX: NIVEL_MAX, xpParaNivel: xpParaNivel,
    xpParaNivelAntigo: xpParaNivelAntigo, nivelDeXp: nivelDeXp, diasDoPerfil: diasDoPerfil,
    metaSemanaDe: metaSemanaDe, trilhaSugeridaDe: trilhaSugeridaDe,
    auxiliarSugeridoDe: auxiliarSugeridoDe, nivelDoTesteDe: nivelDoTesteDe,
    rotinaDerivadaDe: rotinaDerivadaDe, mongeLiberadoDe: mongeLiberadoDe };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (global) global.NQ_NUCLEO = api;
})(typeof window !== "undefined" ? window : null);

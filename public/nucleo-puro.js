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

  var api = { sha256Hex: sha256Hex, textoCanonicoConsentimento: textoCanonicoConsentimento };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (global) global.NQ_NUCLEO = api;
})(typeof window !== "undefined" ? window : null);

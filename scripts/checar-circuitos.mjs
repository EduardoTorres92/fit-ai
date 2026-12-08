import "../public/academia.js";
import "../public/circuitos-academia.js";
const ids = new Set(globalThis.FITAI_ACADEMIA.map((e) => e.id));
const miss = [];
for (const x of globalThis.FITAI_CIRCUITOS_ACADEMIA)
  for (const e of x.ex) if (!ids.has(e.id)) miss.push(`${x.id}:${e.id}`);
console.log(miss.length ? `FALTAM: ${miss.join(", ")}` : `OK: ${globalThis.FITAI_CIRCUITOS_ACADEMIA.length} circuitos`);
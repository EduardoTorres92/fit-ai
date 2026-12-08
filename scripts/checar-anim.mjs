/* Confere o catálogo de academia e as animações mapeadas no app. Uso: node scripts/checar-anim.mjs */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PUB = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
await import("../public/academia.js");
const cat = globalThis.FITAI_ACADEMIA;
const ids = cat.map((e) => e.id);
const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
const app = readFileSync(join(PUB, "app.js"), "utf8");
const hiper = app.match(/const ANIM_HIPER = "([^"]+)"/)[1].split(" ");
const semArq = hiper.filter((id) => !existsSync(join(PUB, "assets/anim", `${id}.mp4`)) || !existsSync(join(PUB, "assets/anim", `${id}.jpg`)));
const foraCat = hiper.filter((id) => !ids.includes(id));
console.log(`catálogo: ${cat.length} exercícios; duplicados: ${dup.join(",") || "nenhum"}`);
console.log(`ANIM_HIPER: ${hiper.length}; sem arquivo: ${semArq.join(",") || "nenhum"}; fora do catálogo: ${foraCat.join(",") || "nenhum"}`);
console.log(`academia sem animação: ${ids.filter((id) => !hiper.includes(id)).join(",") || "nenhum"}`);
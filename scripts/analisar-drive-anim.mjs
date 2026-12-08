import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const animDir = join(import.meta.dirname, "../public/assets/anim");
const pasta = readdirSync(animDir).find((n) => n.startsWith("+400"));
if (!pasta) throw new Error("Pasta +400 não encontrada em public/assets/anim");
let driveDir = join(animDir, pasta);
const sub = readdirSync(driveDir, { withFileTypes: true }).find((e) => e.isDirectory());
if (sub) driveDir = join(driveDir, sub.name);

const hash = (f) => createHash("sha1").update(readFileSync(f)).digest("hex");

const proj = readdirSync(animDir).filter((f) => f.endsWith(".mp4"));
const porHash = new Map(proj.map((f) => [hash(join(animDir, f)), f]));

const drive = readdirSync(driveDir)
  .filter((f) => f.toLowerCase().endsWith(".mp4"))
  .map((f) => {
    const n = Number(f.match(/\((\d+)\)/)?.[1] ?? NaN);
    const p = join(driveDir, f);
    return { arquivo: f, n, kb: Math.round(statSync(p).size / 1024), igualA: porHash.get(hash(p)) || null };
  })
  .sort((a, b) => a.n - b.n);

const nums = drive.map((d) => d.n).filter(Number.isFinite);
const faltando = [];
for (let i = Math.min(...nums); i <= Math.max(...nums); i++) if (!nums.includes(i)) faltando.push(i);

const iguais = drive.filter((d) => d.igualA);
console.log("Pasta:", pasta);
console.log("Vídeos no Drive:", drive.length, "| numeração", Math.min(...nums), "a", Math.max(...nums), "| buracos:", faltando.length ? faltando.join(", ") : "nenhum");
console.log("Idênticos (mesmo arquivo) a vídeos já no projeto:", iguais.length);
iguais.forEach((d) => console.log("  ", d.arquivo, "=", d.igualA));
console.log("Novos (não estão no projeto):", drive.length - iguais.length);
writeFileSync(join(import.meta.dirname, "drive-anim.json"), JSON.stringify(drive, null, 1));
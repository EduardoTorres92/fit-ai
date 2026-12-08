import { spawnSync } from "node:child_process";
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const animDir = join(import.meta.dirname, "../public/assets/anim");
const pasta = readdirSync(animDir).find((n) => n.startsWith("+400"));
let driveDir = join(animDir, pasta);
const sub = readdirSync(driveDir, { withFileTypes: true }).find((e) => e.isDirectory());
if (sub) driveDir = join(driveDir, sub.name);

const W = 18, H = 32, T = W * H;
function quadros(f) {
  const r = spawnSync(FF, ["-hide_banner", "-loglevel", "error", "-i", f, "-vf", `fps=2,scale=${W}:${H},format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 26 });
  const b = r.stdout, out = [];
  for (let i = 0; i + T <= b.length; i += T) {
    const q = new Float32Array(T);
    let m = 0;
    for (let j = 0; j < T; j++) m += b[i + j];
    m /= T;
    for (let j = 0; j < T; j++) q[j] = b[i + j] - m;
    out.push(q);
  }
  return out;
}
const dist = (a, b) => { let s = 0; for (let j = 0; j < T; j++) { const d = a[j] - b[j]; s += d * d; } return Math.sqrt(s / T); };
// Distância entre dois vídeos: média, sobre os quadros do menor, do quadro mais parecido no outro
function dv(A, B) {
  if (!A.length || !B.length) return 999;
  const [p, q] = A.length <= B.length ? [A, B] : [B, A];
  let s = 0;
  for (const a of p) { let m = Infinity; for (const b of q) { const d = dist(a, b); if (d < m) m = d; } s += m; }
  return s / p.length;
}

const proj = readdirSync(animDir).filter((f) => f.endsWith(".mp4")).map((f) => ({ id: f.slice(0, -4), q: quadros(join(animDir, f)) }));
console.log("projeto:", proj.length);
const drive = readdirSync(driveDir).filter((f) => f.toLowerCase().endsWith(".mp4"))
  .map((f) => ({ n: Number(f.match(/\((\d+)\)/)?.[1]), q: quadros(join(driveDir, f)) }))
  .sort((a, b) => a.n - b.n);
console.log("drive:", drive.length);

const LIM = 12;
const res = drive.map((d) => {
  let best = null, bd = Infinity;
  for (const p of proj) { const x = dv(d.q, p.q); if (x < bd) { bd = x; best = p.id; } }
  return { n: d.n, noProjeto: bd < LIM ? best : null, maisParecido: best, dist: Math.round(bd * 10) / 10 };
});

// Repetidos dentro do próprio Drive
const grupos = [];
const visto = new Set();
for (let i = 0; i < drive.length; i++) {
  if (visto.has(i)) continue;
  const g = [drive[i].n];
  for (let j = i + 1; j < drive.length; j++) if (!visto.has(j) && dv(drive[i].q, drive[j].q) < LIM) { g.push(drive[j].n); visto.add(j); }
  grupos.push(g);
}
const rep = grupos.filter((g) => g.length > 1);
const semPar = proj.filter((p) => !res.some((r) => r.noProjeto === p.id)).map((p) => p.id);

writeFileSync(join(import.meta.dirname, "casar-anim.json"), JSON.stringify({ res, grupos, semPar }, null, 1));
console.log("Drive já no projeto:", res.filter((r) => r.noProjeto).length);
console.log("Projeto sem par no Drive:", semPar.length, semPar.join(", "));
console.log("Grupos de repetidos no Drive:", rep.length, "| vídeos únicos no Drive:", grupos.length);
console.log("Únicos que NÃO estão no projeto:", grupos.filter((g) => !g.some((n) => res.find((r) => r.n === n).noProjeto)).length);
const ds = res.map((r) => r.dist).sort((a, b) => a - b);
console.log("distâncias (quantis):", [0.1, 0.25, 0.3, 0.4, 0.5, 0.75].map((q) => ds[Math.floor(q * ds.length)]).join(" "));
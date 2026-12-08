import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const animDir = join(import.meta.dirname, "../public/assets/anim");
const pasta = readdirSync(animDir).find((n) => n.startsWith("+400"));
let driveDir = join(animDir, pasta);
const sub = readdirSync(driveDir, { withFileTypes: true }).find((e) => e.isDirectory());
if (sub) driveDir = join(driveDir, sub.name);

const out = join(tmpdir(), "fitai-frames");
const quadros = join(out, "q");
rmSync(quadros, { recursive: true, force: true });
mkdirSync(quadros, { recursive: true });

const ff = (args) => spawnSync(FF, ["-hide_banner", ...args], { encoding: "utf8" });
const duracao = (f) => {
  const m = ff(["-i", f]).stderr.match(/Duration: (\d+):(\d+):([\d.]+)/);
  return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 0;
};
const resolucao = (f) => ff(["-i", f]).stderr.match(/Video: .*?, (\d{2,5}x\d{2,5})/)?.[1] || "?";

const videos = readdirSync(driveDir)
  .filter((f) => f.toLowerCase().endsWith(".mp4"))
  .map((f) => ({ f, n: Number(f.match(/\((\d+)\)/)?.[1]) }))
  .sort((a, b) => a.n - b.n);

const meta = [];
videos.forEach((v, i) => {
  const p = join(driveDir, v.f);
  const dur = duracao(p);
  meta.push({ n: v.n, arquivo: v.f, dur: Math.round(dur * 10) / 10, res: resolucao(p) });
  const vf = [
    "scale=240:426:force_original_aspect_ratio=decrease",
    "pad=244:430:(ow-iw)/2:(oh-ih)/2:color=black",
    `drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${v.n}':x=6:y=6:fontsize=30:fontcolor=yellow:box=1:boxcolor=black@0.75:boxborderw=4`,
  ].join(",");
  ff(["-y", "-ss", String(Math.max(0.5, dur * 0.4)), "-i", p, "-frames:v", "1", "-vf", vf, join(quadros, `f${String(i).padStart(4, "0")}.jpg`)]);
  if (i % 50 === 0) console.log("quadro", i, "/", videos.length);
});

ff(["-y", "-framerate", "1", "-i", join(quadros, "f%04d.jpg"), "-vf", "tile=6x4:padding=4:color=white", "-q:v", "4", join(out, "folha-%02d.jpg")]);
writeFileSync(join(import.meta.dirname, "drive-anim-meta.json"), JSON.stringify(meta, null, 1));
console.log("folhas em", out);
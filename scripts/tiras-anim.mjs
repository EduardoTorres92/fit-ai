/* Tiras de conferência: 4 quadros de cada vídeo do pacote, 6 vídeos por imagem.
   Uso: node scripts/tiras-anim.mjs 275 280 ... */
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const DRIVE = join(homedir(), "Documents", readdirSync(join(homedir(), "Documents")).find((n) => n.startsWith("+400")));
const nums = process.argv.slice(2).map(Number);
const out = join(tmpdir(), "fitai-frames", "tiras");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const ff = (args) => spawnSync(FF, ["-hide_banner", ...args], { encoding: "utf8" });
const arquivo = (n) => join(DRIVE, readdirSync(DRIVE).find((f) => f.replace(/\s+/g, " ") === `Treinos (${n}).mp4`));
const dur = (f) => { const m = ff(["-i", f]).stderr.match(/Duration: (\d+):(\d+):([\d.]+)/); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : 4; };

let k = 0;
for (const n of nums) {
  const f = arquivo(n), d = dur(f);
  [0.12, 0.37, 0.62, 0.87].forEach((p, i) => {
    const txt = i === 0 ? `,drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${n}':x=4:y=4:fontsize=26:fontcolor=yellow:box=1:boxcolor=black@0.75` : "";
    ff(["-y", "-ss", String(d * p), "-i", f, "-frames:v", "1", "-vf", `scale=180:320:force_original_aspect_ratio=decrease,pad=184:324:(ow-iw)/2:(oh-ih)/2${txt}`, join(out, `t${String(k++).padStart(4, "0")}.jpg`)]);
  });
}
ff(["-y", "-framerate", "1", "-i", join(out, "t%04d.jpg"), "-vf", "tile=8x3:padding=3:color=white", "-q:v", "4", join(tmpdir(), "fitai-frames", "tira-%02d.jpg")]);
console.log(Math.ceil(nums.length / 6), "imagens em", join(tmpdir(), "fitai-frames"));
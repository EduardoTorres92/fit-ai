/* Importa animações do pacote "+400 Animações de treinos" para public/assets/anim/<id>.mp4 + <id>.jpg,
   no mesmo formato das existentes (480x854, 24 fps, sem áudio; capa 360x640). Corta a tela preta final.
   Uso: node scripts/importar-anim.mjs */
import { spawnSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LISTA = {
  "hiperextensao-lombar": 275,
  "rosca-polia": 280,
  "remada-alta": 315,
  "rosca-concentrada": 322,
  "roda-abdominal": 379,
  "agachamento-smith": 424,
  "triceps-coice": 473,
  "rosca-punho": 600,
};

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const DOCS = join(homedir(), "Documents");
const DRIVE = join(DOCS, readdirSync(DOCS).find((n) => n.startsWith("+400")));
const DEST = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "anim");

const ff = (args) => spawnSync(FF, ["-hide_banner", ...args], { encoding: "utf8" });
const arquivo = (n) => join(DRIVE, readdirSync(DRIVE).find((f) => f.replace(/\s+/g, " ") === `Treinos (${n}).mp4`));
const VF = "scale=480:854:force_original_aspect_ratio=decrease,pad=480:854:(ow-iw)/2:(oh-ih)/2,fps=24";

for (const [id, n] of Object.entries(LISTA)) {
  const src = arquivo(n);
  const info = ff(["-i", src, "-vf", "blackdetect=d=0.3:pix_th=0.12", "-an", "-f", "null", "-"]).stderr;
  const m = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const dur = +m[1] * 3600 + +m[2] * 60 + +m[3];
  const pretos = [...info.matchAll(/black_start:([\d.]+)/g)].map((x) => +x[1]).filter((t) => t > dur * 0.5);
  const fim = pretos.length ? pretos[0] : dur;
  const mp4 = join(DEST, `${id}.mp4`), jpg = join(DEST, `${id}.jpg`);
  ff(["-y", "-i", src, "-t", fim.toFixed(2), "-an", "-vf", VF, "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-maxrate", "260k", "-bufsize", "520k",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4]);
  ff(["-y", "-ss", (fim * 0.3).toFixed(2), "-i", src, "-frames:v", "1", "-vf", "scale=360:640:force_original_aspect_ratio=decrease,pad=360:640:(ow-iw)/2:(oh-ih)/2", "-q:v", "6", jpg]);
  console.log(`${id} ← ${n}: ${fim.toFixed(1)}s de ${dur.toFixed(1)}s, mp4 ${Math.round(statSync(mp4).size / 1024)} KB, jpg ${Math.round(statSync(jpg).size / 1024)} KB`);
}
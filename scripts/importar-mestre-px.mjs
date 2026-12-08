/* Corta arte 2 painéis (682×1024) em -1.webp e -2.webp (480 px largura). */
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const ASSETS = join(homedir(), ".cursor/projects/c-Users-edutor-Downloads-fit-ai/assets");
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "mestre");
const MAPA = [
  ["4954414921525431502__1_-54b2601a-db58-41ff-8704-e466c47b9bdb.jpg", "xt-triceps-cadeira"],
  ["4954414921525431503__1_-5553cfcb-50a4-40ee-b620-9163a55d5103.jpg", "xt-lateral-ombro-uma-perna"],
  ["4954414921525431501__1_-36624fdf-d42d-47b4-930f-dcdeeb03a077.jpg", "xt-flexao-plantar"],
  ["4954414921525431504__1_-2b87a1b2-3628-4e4d-b580-7934c7c44c34.jpg", "xt-remada-prancha"],
  ["4954414921525431500__1_-a7452805-0742-4652-bc9b-be5f2b7b2423.jpg", "xt-biceps-passada"],
];
mkdirSync(OUT, { recursive: true });
const ff = (args) => spawnSync(FF, ["-hide_banner", "-y", ...args], { encoding: "utf8" });

for (const [arq, id] of MAPA) {
  const src = join(ASSETS, arq);
  const vfTop = "crop=iw:ih/2:0:0,scale=480:-2:flags=lanczos";
  const vfBot = "crop=iw:ih/2:0:ih/2,scale=480:-2:flags=lanczos";
  for (const [n, vf] of [[1, vfTop], [2, vfBot]]) {
    const out = join(OUT, `${id}-${n}.webp`);
    const r = ff(["-i", src, "-vf", vf, "-c:v", "libwebp", "-quality", "82", out]);
    if (r.status !== 0) { console.error(id, n, r.stderr); process.exit(1); }
  }
  console.log(id, "←", arq);
}
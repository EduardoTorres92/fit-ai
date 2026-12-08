import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const FF = join(tmpdir(), "fitai-ff/node_modules/ffmpeg-static/ffmpeg.exe");
const { res, grupos } = JSON.parse(readFileSync(join(import.meta.dirname, "casar-anim.json"), "utf8"));
const ordem = res.map((r) => r.n);
const noProj = new Map(res.map((r) => [r.n, r.noProjeto]));
const novos = grupos.filter((g) => !g.some((n) => noProj.get(n))).map((g) => g[0]);

const base = join(tmpdir(), "fitai-frames"), dst = join(base, "novos");
rmSync(dst, { recursive: true, force: true });
mkdirSync(dst, { recursive: true });
novos.forEach((n, i) => copyFileSync(join(base, "q", `f${String(ordem.indexOf(n)).padStart(4, "0")}.jpg`), join(dst, `f${String(i).padStart(4, "0")}.jpg`)));
spawnSync(FF, ["-hide_banner", "-y", "-framerate", "1", "-i", join(dst, "f%04d.jpg"), "-vf", "tile=6x4:padding=4:color=white", "-q:v", "4", join(base, "novos-%02d.jpg")]);
writeFileSync(join(import.meta.dirname, "novos-ordem.json"), JSON.stringify(novos));
console.log(novos.length, "novos:", novos.join(" "));
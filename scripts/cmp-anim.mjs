import { readFileSync, readdirSync } from "fs";
import { join } from "path";

const animDir = join(import.meta.dirname, "../public/assets/anim");
const files = readdirSync(animDir);
const mp4 = new Set(files.filter((f) => f.endsWith(".mp4")).map((f) => f.slice(0, -4)));
const jpg = new Set(files.filter((f) => f.endsWith(".jpg")).map((f) => f.slice(0, -4)));

const semJpg = [...mp4].filter((b) => !jpg.has(b)).sort();
console.log("MP4 sem capa .jpg:", semJpg.length, semJpg.slice(0, 15).join(", "), semJpg.length > 15 ? "..." : "");

const ac = readFileSync(join(import.meta.dirname, "../public/academia.js"), "utf8");
const ids = [...ac.matchAll(/X\("([^"]+)"/g)].map((m) => m[1]);
const semMp4 = ids.filter((id) => !mp4.has(id));
console.log("Academia sem mp4:", semMp4.length ? semMp4.join(", ") : "(nenhum)");

const cal21 = readFileSync(join(import.meta.dirname, "../public/calistenia21.js"), "utf8");
const calIds = [...cal21.matchAll(/X\("([^"]+)"/g)].map((m) => m[1]);
const ANIM_CAL = "polichinelo skipping pe-na-bunda false-rope deslocamento-lateral mountain-climbers burpee agachamento agachamento-salto agachamento-isometrico afundo-elevacao afundo-saltando passada-lateral agachamento-reverencia agachamento-chute salto-frontal pistol-suporte ponte flexao-joelhos flexao-inclinada flexao-declinada flexao-explosiva flexao-diamante flexao-pike flexao-pike-elevada flexao-handstand extensao-triceps-barra dip-coreana-iso caminhada-pike barra-supinada escapula-barra superman-hold isometria-topo-barra barra-assistida prancha prancha-lateral prancha-alcance prancha-joelho-cotovelo prancha-rotacao prancha-toque-ombro prancha-elevacao-perna prancha-alta-baixa prancha-alta-baixa-flexao side-crunch chair-crunch sit-up canivete toe-touches bike leg-raises leg-flutters canoa-hold flexao-hold afundo-explosivo".split(" ");

const mapCal = (id) => {
  const extra = { "agachamento-sumo": "agachamento-sumo", afundo: "afundo-peso-corpo", "step-up": "step-up", panturrilha: "panturrilha-cal", "panturrilha-unilateral": "panturrilha-cal", flexao: "flexao", barra: "barra-fixa", "barra-australiana": "barra-australiana", dips: "paralelas", "triceps-banco": "triceps-banco", crunch: "abdominal-supra" };
  if (extra[id]) return extra[id];
  if (ANIM_CAL.includes(id)) return `cal-${id}`;
  return null;
};
const calSem = calIds.filter((id) => {
  const f = mapCal(id);
  return f && !mp4.has(f);
});
console.log("Calistenia mapeada sem mp4:", calSem.length ? calSem.join(", ") : "(nenhum)");

const orphans = [...mp4].filter((b) => !ids.includes(b) && !b.startsWith("cal-") && !b.startsWith("corr-") && b !== "agachamento-sumo" && b !== "afundo-peso-corpo" && b !== "step-up" && b !== "panturrilha-cal" && b !== "barra-australiana" && b !== "abdominal-supra" && b !== "flexao");
console.log("MP4 na pasta, não academia direto:", orphans.sort().join(", ") || "(nenhum extra)");
const h = new Set(
  "supino-reto-barra supino-reto-halteres supino-inclinado-halteres crucifixo-halteres crossover peck-deck paralelas puxada-frente barra-fixa remada-curvada remada-baixa remada-unilateral pulldown-corda levantamento-terra desenvolvimento-halteres elevacao-lateral crucifixo-inverso face-pull encolhimento rosca-direta rosca-alternada rosca-martelo rosca-scott triceps-corda triceps-testa triceps-frances agachamento-livre agachamento-goblet leg-press hack cadeira-extensora stiff afundo agachamento-bulgaro elevacao-pelvica cadeira-abdutora panturrilha-pe abdominal-supra mesa-flexora cadeira-flexora cadeira-adutora panturrilha-sentado esteira bike prancha abdominal-infra".split(
    " ",
  ),
);
const foraAnim = ids.filter((id) => !h.has(id));
console.log("Academia exercicios sem botao de anim (fora ANIM_HIPER):", foraAnim.join(", ") || "(nenhum)");
console.log("Total mp4 no projeto:", mp4.size);
console.log("Drive tem ~400+ arquivos Treinos (N).mp4 — no projeto:", mp4.size, "(faltam ~", 400 - mp4.size, "+ no repositorio, sem indice de nomes no Drive)");
/* Catálogo das animações do pacote "+400 Animações de treinos" que ainda não estão em public/assets/anim.
   Nomes identificados a olho por um quadro de cada vídeo: conferir no vídeo antes de usar. */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOMES = {
  273: "Postura em pé junto ao rack (certo × errado, a conferir)", 274: "Remada sentada na polia baixa", 275: "Hiperextensão lombar no banco 45°",
  276: "Remada baixa unilateral na polia", 277: "Leg press com pés afastados (adutores)", 280: "Rosca bíceps na polia em pé",
  281: "Puxada aberta na polia (vista de trás)", 282: "Agachamento no smith até o banco", 283: "Elevação com halter (vista lateral, ombro)",
  285: "Cadeira extensora (outro ângulo)", 287: "Abdução/adução de quadril na polia com tornozeleira", 292: "Flexão de braço",
  293: "Extensão de tríceps acima da cabeça com halteres", 294: "Afundo com halteres", 295: "Pegada na barra (close)",
  297: "Rosca Scott unilateral com halter", 298: "Elevação pélvica com foco no posterior", 299: "Desenvolvimento com barra (vista de trás)",
  305: "Puxada na máquina articulada", 306: "Extensão de tríceps com halter (close)", 308: "Exercício de bruços no banco (a conferir)",
  309: "Close de músculo (a conferir)", 311: "Crossover na polia média", 315: "Remada alta com barra (certo × errado)",
  318: "Pullover/supino com barra (errado)", 321: "Exercício em pé no smith (a conferir)", 322: "Rosca concentrada (certo × errado)",
  323: "Agachamento goblet × sumo (quadríceps × glúteos)", 325: "Coice de glúteo em 4 apoios", 329: "Remada unilateral (errado)",
  330: "Dobradiça de quadril / bom-dia (glúteos)", 331: "Elevação de panturrilha (erro)", 334: "Elevação lateral (certo × errado)",
  340: "Leg press (posição dos pés)", 341: "Alinhamento da coluna (close)", 343: "Remada unilateral no banco (certo × errado)",
  344: "Supino reto, pegada (vista de cima)", 352: "Puxada atrás da nuca (errado)", 353: "Crucifixo na polia em pé (ombro)",
  356: "Rosca concentrada", 357: "Mobilidade de tornozelo (90°)", 358: "Tríceps coice com halteres",
  359: "Remada deitada no banco (seal row)", 361: "Levantamento terra (certo)", 363: "Desenvolvimento unilateral (errado, close)",
  364: "Pegada na barra do smith (close)", 369: "Costas e bíceps (vista de trás)", 371: "Tríceps na polia unilateral (errado)",
  378: "Supino inclinado no smith", 379: "Roda abdominal", 387: "Escápulas na puxada (close)",
  388: "Abdominal reverso / elevação de quadril (3×20)", 391: "Supino pegada fechada", 392: "Puxada unilateral na polia (errado)",
  395: "Rosca com barra, pegada neutra", 397: "Stiff (glúteos × adutores)", 399: "Elevação lateral",
  400: "Desenvolvimento sentado (certo × errado)", 401: "Remada na máquina (vista de trás)", 403: "Elevação lateral (ombro)",
  404: "Agachamento com landmine", 414: "Rosca martelo (close)", 415: "Remada curvada com barra (certo × errado)",
  421: "Trapézio e ombro (close)", 422: "Retração escapular", 423: "Face pull / crucifixo inverso no crossover",
  424: "Agachamento no smith", 425: "Exercício apoiado na parede (a conferir)", 430: "Crucifixo com halteres (errado)",
  431: "Remada sentada com elástico/corda", 432: "Crucifixo inverso no crossover (meio das costas)", 434: "Rosca direta com halteres (certo)",
  435: "Rosca no banco inclinado", 438: "Tríceps francês sentado (errado)", 440: "Agachamento: academia × casa",
  441: "Desenvolvimento/remada alta com barra (frente)", 442: "Elevação lateral sentado (certo × errado)", 444: "Ângulo dos cotovelos no supino (75°)",
  446: "Rotação de tronco sentado (oblíquos)", 447: "Erro de joelho girando (afundo)", 455: "Elevação lateral sentado",
  459: "Supino inclinado com barra (certo)", 462: "Agachamento com barra (abdutores)", 463: "Glúteo ajoelhado (abdução)",
  464: "Supino: pegadas para tríceps, peito e ombro", 465: "Puxada pegada aberta (errado)", 470: "Barra fixa / puxada (trapézio)",
  473: "Tríceps coice (certo × errado)", 479: "Puxada unilateral sentado na polia", 492: "Desenvolvimento na máquina (errado, close)",
  494: "Flutter kick (abdominal)", 497: "Crucifixo na polia: academia × casa", 501: "Flexão (prancha baixa)",
  502: "Elevação pélvica no banco (errado)", 505: "Abdução de quadril deitado na máquina", 512: "Voador / crucifixo na máquina",
  515: "Cadeira abdutora (glúteo máximo, médio e mínimo)", 516: "Postura das escápulas (costas)", 524: "Ponte com pés na cadeira (3×15)",
  538: "Levantamento terra (close da barra)", 539: "Agachamento (vista de trás, glúteos)", 544: "Agachamento × stiff (quadríceps × glúteos)",
  545: "Abdução sentado com elástico", 548: "Face pull em pé (costas superiores)", 550: "Abdominal oblíquo com halter (3×15)",
  554: "Abdominal completo (V-up)", 558: "Barra fixa (vista de trás)", 561: "Remada curvada com halteres",
  565: "Mergulho no banco (certo)", 568: "Rosca de punho (antebraço)", 576: "Puxada na máquina (dorsal inferior)",
  577: "Alongamento lateral sentado", 578: "Puxada com escápulas travadas (certo × errado)", 579: "Crucifixo na polia unilateral (errado)",
  580: "Remada baixa (meio das costas)", 583: "Rosca martelo (close)", 584: "Flexão pike (errado)",
  585: "Elevação de pernas (leg raises)", 587: "Agachamento sumo", 591: "Flexão (posição das mãos)",
  595: "Supino reto com halteres", 596: "Crucifixo inverso curvado com halteres", 598: "Remada em pé na polia baixa com barra",
  599: "Alongamento de tríceps e ombro", 600: "Rosca de punho no banco", 601: "Puxada unilateral sentado no chão",
  603: "Alongamento postura da criança", 608: "Elevação frontal com barra", 612: "Flexão declinada",
  613: "Máquina de peito (errado)", 619: "Abertura de braços / alongamento de peito", 621: "Rosca Scott com barra (errado)",
  623: "Rosca bíceps ajoelhado", 628: "Puxada pegada fechada (vista de trás)", 629: "Mergulho de tríceps na cadeira",
  631: "Ponte de glúteo com kettlebell", 632: "Tríceps francês sentado (certo)", 633: "Crossover polia alta (errado)",
  634: "Agachamento sumo com barra (adutores)", 636: "Deslizamento na parede (wall slide)", 641: "Supino no chão com halteres",
  649: "Tríceps francês unilateral em pé", 652: "Afundo ajoelhado (erro de quadril)", 656: "Mountain climber",
  658: "Hiperextensão (costas × glúteos)", 663: "Postura ajoelhada / alongamento do flexor do quadril", 664: "Close de prancha (errado)",
  665: "Coice de glúteo em pé na máquina", 674: "Abdominal sentado no banco (knee tuck)",
};

const { res, grupos } = JSON.parse(readFileSync(join(import.meta.dirname, "casar-anim.json"), "utf8"));
const noProj = new Map(res.map((r) => [r.n, r.noProjeto]));
const jaNoApp = {};
for (const r of res) if (r.noProjeto) (jaNoApp[r.noProjeto] ||= []).push(r.n);
const novos = grupos.filter((g) => !g.some((n) => noProj.get(n))).map((g) => ({ arquivo: `Treinos (${g[0]}).mp4`, nome: NOMES[g[0]] || "(sem nome)", repetidos: g.slice(1) }));
writeFileSync(join(import.meta.dirname, "drive-anim-catalogo.json"), JSON.stringify({ novos, jaNoApp }, null, 1));
console.log(novos.length, "novos;", novos.filter((x) => x.nome === "(sem nome)").length, "sem nome;", Object.keys(jaNoApp).length, "exercícios do app achados no pacote");
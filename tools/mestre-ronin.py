"""Treino do Mestre Ronin: põe no app a arte de dois painéis (início em cima, fim embaixo) de um exercício.

Uso:  python tools/mestre-ronin.py <imagem> <id> [<imagem> <id> ...]
Ex.:  python tools/mestre-ronin.py ~/Downloads/biceps.jpg xt-biceps-abre-fecha

Para cada par: recorta os dois painéis (tirando a seta do meio), salva
public/assets/mestre/<id>-1.webp e <id>-2.webp (480 px) e inclui o id em PX_XT no public/app.js.
Os recortes seguem o formato aprovado (vertical 2:3, como 853x1280); outra proporção é recusada.
Depois, gera uma prévia em /tmp/mestre-ronin-previa.png com todos os quadros desta rodada.
"""
import re
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
PASTA = RAIZ / "public" / "assets" / "mestre"
APP = RAIZ / "public" / "app.js"
W = 480
# Faixas verticais (fração da altura) de cada painel, sem a seta: medidas na arte aprovada do Apoio na caixa.
TOPO = (75 / 1280, 605 / 1280)
BAIXO = (742 / 1280, 1272 / 1280)


def recortar(img: Path, ex_id: str):
    if not re.fullmatch(r"xt-[a-z0-9-]+", ex_id):
        sys.exit(f"id inválido: {ex_id}")
    im = Image.open(img).convert("RGB")
    w, h = im.size
    if abs(w / h - 2 / 3) > 0.03:
        sys.exit(f"{img.name}: proporção {w}x{h}; esperado vertical 2:3 com dois painéis")
    PASTA.mkdir(parents=True, exist_ok=True)
    quadros = []
    for n, (a, b) in ((1, TOPO), (2, BAIXO)):
        q = im.crop((0, round(a * h), w, round(b * h)))
        q = q.resize((W, round(W * q.height / q.width)), Image.LANCZOS)
        q.save(PASTA / f"{ex_id}-{n}.webp", quality=82)
        quadros.append(q)
    return quadros


def registrar(ids):
    src = APP.read_text(encoding="utf-8")
    m = re.search(r'const PX_XT = new Set\(\[(.*?)\]\);', src)
    if not m:
        sys.exit("PX_XT não encontrado no app.js")
    atuais = re.findall(r'"([^"]+)"', m.group(1))
    novos = atuais + [i for i in ids if i not in atuais]
    lista = ", ".join(f'"{i}"' for i in novos)
    APP.write_text(src[: m.start(1)] + lista + src[m.end(1):], encoding="utf-8")
    return [i for i in ids if i not in atuais]


def main(args):
    if not args or len(args) % 2:
        sys.exit(__doc__)
    pares = [(Path(args[i]).expanduser(), args[i + 1]) for i in range(0, len(args), 2)]
    linhas = []
    for img, ex_id in pares:
        linhas.append(recortar(img, ex_id))
        print(f"ok  {ex_id}")
    novos = registrar([i for _, i in pares])
    print(f"PX_XT: +{len(novos)} ({', '.join(novos) or 'nenhum novo'})")
    alt = linhas[0][0].height
    prev = Image.new("RGB", (W * 2 + 8, (alt + 8) * len(linhas)), (15, 20, 38))
    for k, (a, b) in enumerate(linhas):
        prev.paste(a, (0, k * (alt + 8)))
        prev.paste(b, (W + 8, k * (alt + 8)))
    prev.save("/tmp/mestre-ronin-previa.png")
    print("prévia: /tmp/mestre-ronin-previa.png")


if __name__ == "__main__":
    main(sys.argv[1:])

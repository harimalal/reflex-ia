#!/usr/bin/env python3
"""Assemble un carrousel « slides entières IA » (SKILL_CAROUSEL_FACTORY_V3.md, étape 7).

Pour chaque slide brute (832×1040, générée par sunburst) :
  1. agrandit à 1080×1350 (Lanczos + netteté) ;
  2. repère les carrés magenta #FF00FF (emplacements de logos) ;
  3. y colle le vrai logo (fond blanc arrondi + logo à 80 % du côté) ;
puis exporte les PNG et le PDF LinkedIn.

Usage : python3 scripts/carousel-compose.py <dossier_brut> <dossier_carrousel-ia> <plan.json>
  <dossier_brut>   s01.png … sNN.png (sorties brutes, après contrôle visuel)
  <dossier_carrousel-ia>  contient logos/<nom>.png ; reçoit instagram/ et linkedin/
  plan.json : {"slides": N, "groups": {"1": [{"order": "x", "logos": ["a","b","c"]}], ...}}
    chaque groupe : "order" = "x" (gauche→droite) ou "y" (haut→bas), "logos" = noms de fichiers
    dans logos/, "ymin"/"ymax" optionnels (px de l'image brute) pour séparer deux zones d'une même slide.
Dépendances : pillow, numpy, opencv-python (python3 -I pour ne pas charger de code du dossier courant).
"""
import json, sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter

RAW_W = 832
OUT_W, OUT_H = 1080, 1350
F = OUT_W / RAW_W


def magenta_boxes(path):
    a = np.array(Image.open(path).convert("RGB")).astype(int)
    m = ((a[:, :, 0] > 200) & (a[:, :, 1] < 90) & (a[:, :, 2] > 200)).astype(np.uint8)
    n, _, st, _ = cv2.connectedComponentsWithStats(m)
    return [tuple(int(v) for v in st[i][:4]) for i in range(1, n)
            if st[i][4] > 800 and st[i][2] > 30 and st[i][3] > 30]


def assign(boxes, groups):
    items, used = [], set()
    for g in groups:
        sel = [b for b in boxes if b not in used
               and g.get("ymin", -1) <= b[1] < g.get("ymax", 10**6)]
        sel.sort(key=lambda b: b[0] if g["order"] == "x" else b[1])
        if len(sel) != len(g["logos"]):
            sys.exit(f"✗ {len(sel)} emplacements magenta trouvés pour {len(g['logos'])} logos {g['logos']}")
        used.update(sel)
        items += list(zip(sel, g["logos"]))
    return items


def main(raw, out, plan_path):
    plan = json.load(open(plan_path))
    n_slides = plan["slides"]
    for d in ("instagram", "linkedin"):
        __import__("os").makedirs(f"{out}/{d}", exist_ok=True)
    for n in range(1, n_slides + 1):
        src = f"{raw}/s{n:02d}.png"
        groups = plan.get("groups", {}).get(str(n), [])
        items = assign(magenta_boxes(src), groups) if groups else []
        reste = len(magenta_boxes(src)) - len(items) if groups else len(magenta_boxes(src))
        if reste:
            print(f"⚠ slide {n} : {reste} carré(s) magenta sans logo")
        im = Image.open(src).convert("RGB").resize((OUT_W, OUT_H), Image.LANCZOS)
        im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
        d = ImageDraw.Draw(im)
        for (x, y, w, h), name in items:
            x0, y0, x1, y1 = [int(round(v * F)) for v in (x - 3, y - 3, x + w + 3, y + h + 3)]
            W, H = x1 - x0, y1 - y0
            d.rounded_rectangle((x0, y0, x1, y1), radius=int(min(W, H) * .22), fill=(255, 255, 255))
            lg = Image.open(f"{out}/logos/{name}.png").convert("RGBA")
            s = int(min(W, H) * .80)
            lg = lg.resize((s, s), Image.LANCZOS)
            im.paste(lg, (x0 + (W - s) // 2, y0 + (H - s) // 2), lg)
        im.save(f"{out}/instagram/slide-{n:02d}.png")
        print(f"slide {n:02d} ✓ {len(items)} logo(s)")
    pages = [Image.open(f"{out}/instagram/slide-{n:02d}.png").convert("RGB") for n in range(1, n_slides + 1)]
    pages[0].save(f"{out}/linkedin/carrousel-linkedin.pdf", save_all=True, append_images=pages[1:], resolution=100)
    print(f"PDF ✓ {n_slides} pages")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])

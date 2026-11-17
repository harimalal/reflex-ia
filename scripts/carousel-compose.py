#!/usr/bin/env python3
"""Assemble un carrousel « slides entières IA » (SKILL_CAROUSEL_FACTORY_V3.md, étape 7).

Pour chaque slide brute (832×1040, générée par sunburst) :
  1. agrandit à 1080×1350 (Lanczos + netteté) ;
  2. repère les carrés magenta #FF00FF (emplacements de logos) ;
  3. y colle le vrai logo (fond blanc arrondi + logo à 80 % du côté) ;
puis exporte les PNG et le PDF LinkedIn.

Usage : python3 scripts/carousel-compose.py <dossier_brut> <dossier_carrousel-ia> <plan.json> [dossier_2k]
  [dossier_2k] optionnel : versions 2160×2700 des mêmes slides (s01.png…, agrandies avec Real-ESRGAN, voir le skill V3).
  Les carrés magenta sont détectés sur le brut ; les logos sont collés à l'échelle 2K ; la sortie instagram/ (1080×1350)
  est réduite depuis le 2K, hires/ (JPEG 2160×2700) et le PDF LinkedIn sont en 2K.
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
    boxes = [tuple(int(v) for v in st[i][:4]) for i in range(1, n)
             if st[i][4] > 800 and st[i][2] > 30 and st[i][3] > 30]
    # ignore un îlot magenta enfermé dans un autre carré (pictogramme dessiné dans l'emplacement)
    inside = lambda a, b: a != b and b[0] <= a[0] and b[1] <= a[1] and a[0] + a[2] <= b[0] + b[2] and a[1] + a[3] <= b[1] + b[3]
    return [b for b in boxes if not any(inside(b, o) for o in boxes)]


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


def main(raw, out, plan_path, hires=None):
    plan = json.load(open(plan_path))
    big = OUT_W * 2 if hires else OUT_W
    big_h = OUT_H * 2 if hires else OUT_H
    fb = big / RAW_W
    n_slides = plan["slides"]
    for d in ("instagram", "linkedin") + (("hires",) if hires else ()):
        __import__("os").makedirs(f"{out}/{d}", exist_ok=True)
    for n in range(1, n_slides + 1):
        src = f"{raw}/s{n:02d}.png"
        fb = big / Image.open(src).width  # échelle réelle (832 px Sunburst, 928 px Nano Banana…)
        groups = plan.get("groups", {}).get(str(n), [])
        items = assign(magenta_boxes(src), groups) if groups else []
        reste = len(magenta_boxes(src)) - len(items) if groups else len(magenta_boxes(src))
        if reste:
            print(f"⚠ slide {n} : {reste} carré(s) magenta sans logo")
        if hires:
            im = Image.open(f"{hires}/s{n:02d}.png").convert("RGB")
            assert im.size == (big, big_h), f"{hires}/s{n:02d}.png doit faire {big}×{big_h}"
        else:
            im = Image.open(src).convert("RGB").resize((OUT_W, OUT_H), Image.LANCZOS)
            im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
        d = ImageDraw.Draw(im)
        for (x, y, w, h), name in items:
            k = Image.open(src).width / 928  # marges proportionnelles à la résolution du brut
            x0, y0, x1, y1 = [int(round(v * fb)) for v in (x - 6 * k, y - 6 * k, x + w + 6 * k, y + h + 9 * k)]
            W, H = x1 - x0, y1 - y0
            d.rounded_rectangle((x0, y0, x1, y1), radius=int(min(W, H) * .13), fill=(255, 255, 255))
            lg = Image.open(f"{out}/logos/{name}.png").convert("RGBA")
            s = int(min(W, H) * .80)
            lg = lg.resize((s, s), Image.LANCZOS)
            im.paste(lg, (x0 + (W - s) // 2, y0 + (H - s) // 2), lg)
        if hires:
            im.save(f"{out}/hires/slide-{n:02d}.png", optimize=True)
            im = im.resize((OUT_W, OUT_H), Image.LANCZOS)
        im.save(f"{out}/instagram/slide-{n:02d}.png")
        print(f"slide {n:02d} ✓ {len(items)} logo(s)")
    src_dir, ext = (f"{out}/hires", "png") if hires else (f"{out}/instagram", "png")
    pages = [Image.open(f"{src_dir}/slide-{n:02d}.{ext}").convert("RGB") for n in range(1, n_slides + 1)]
    pages[0].save(f"{out}/linkedin/carrousel-linkedin.pdf", save_all=True, append_images=pages[1:], resolution=200 if hires else 100, quality=95)
    print(f"PDF ✓ {n_slides} pages")


if __name__ == "__main__":
    if len(sys.argv) not in (4, 5):
        sys.exit(__doc__)
    main(*sys.argv[1:])

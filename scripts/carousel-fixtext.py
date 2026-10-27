#!/usr/bin/env python3
"""Corrige localement un petit bout de texte faux sur une slide brute (SKILL_CAROUSEL_FACTORY_V3.md, étape 6).

Efface la zone (inpainting du fond) puis réécrit le texte avec Inter. À réserver aux fautes isolées sur fond
quasi uni (un chiffre inversé, une virgule à la place d'un point). Plus grand ou sur une maquette : régénérer.

Usage : python3 -I scripts/carousel-fixtext.py <slide.png> <x0> <y0> <x1> <y1> "<texte>" <baseline_x> <baseline_y> <taille> [poids=Medium] [couleur=#201E3F]
Coordonnées en pixels de l'image brute 832×1040. Écrit <slide>_fixed.png ; comparer le recadrage avant de remplacer.
"""
import sys
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

if len(sys.argv) < 10:
    sys.exit(__doc__)
path = sys.argv[1]
x0, y0, x1, y1 = map(int, sys.argv[2:6])
text, bx, by, size = sys.argv[6], int(sys.argv[7]), int(sys.argv[8]), int(sys.argv[9])
weight = sys.argv[10] if len(sys.argv) > 10 else "Medium"
col = sys.argv[11] if len(sys.argv) > 11 else "#201E3F"
rgb = tuple(int(col.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
im = cv2.imread(path)
mask = np.zeros(im.shape[:2], np.uint8)
mask[y0:y1, x0:x1] = 255
im = cv2.inpaint(im, mask, 5, cv2.INPAINT_TELEA)
p = Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
font = ImageFont.truetype(f"/usr/share/fonts/opentype/inter/Inter-{weight}.otf", size)
ImageDraw.Draw(p).text((bx, by), text, font=font, fill=rgb, anchor="ls")
out = path.rsplit(".", 1)[0] + "_fixed.png"
p.save(out)
print("écrit", out)

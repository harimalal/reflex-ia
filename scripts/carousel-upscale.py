#!/usr/bin/env python3
"""Agrandit les slides brutes 832×1040 en 2160×2700 avec Real-ESRGAN (gratuit, sans GPU ni torch). SKILL_CAROUSEL_FACTORY_V3.md, étape 6 bis.

Installation (une fois) : apt-get update && apt-get install -y libomp5 ; pip install realesrgan-ncnn-py pillow
Usage : python3 -I scripts/carousel-upscale.py <dossier_brut> <dossier_2k> [nb_slides]
Entrée : s01.png … sNN.png (après contrôle visuel et corrections de texte). Sortie : s01.png … en 2160×2700.
Modèle : realesrgan-x4plus-anime (index 3), x4 puis réduction à 2160×2700. Environ 130 s par slide sur 4 cœurs.
Ensuite : scripts/carousel-compose.py <brut> <carrousel-ia> <plan.json> <dossier_2k> colle les logos à l'échelle 2K.
"""
import os, sys, time
from PIL import Image
from realesrgan_ncnn_py import Realesrgan

if len(sys.argv) < 3:
    sys.exit(__doc__)
raw, out = sys.argv[1], sys.argv[2]
n_slides = int(sys.argv[3]) if len(sys.argv) > 3 else 11
os.makedirs(out, exist_ok=True)
r = Realesrgan(gpuid=-1, tilesize=256, model=3)
for n in range(1, n_slides + 1):
    dst = f"{out}/s{n:02d}.png"
    if os.path.exists(dst):
        print(n, "déjà fait", flush=True)
        continue
    t = time.time()
    big = r.process_pil(Image.open(f"{raw}/s{n:02d}.png").convert("RGB"))
    big.resize((2160, 2700), Image.LANCZOS).save(dst)
    print(n, "ok", round(time.time() - t), "s", flush=True)

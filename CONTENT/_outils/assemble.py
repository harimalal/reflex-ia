#!/usr/bin/env python3
"""Rend les 6 pages d'un cas (Playwright) puis assemble hires/ (JPEG q95), instagram/ (PNG 1080x1350) et le PDF.
Usage : NODE_PATH=$(npm root -g) python3 assemble.py <dossier-du-cas> <nom-pdf>"""
import pathlib, subprocess, sys
from PIL import Image
d = pathlib.Path(sys.argv[1]).resolve(); pdf = sys.argv[2]
pages = [("schema-v3", "slide-1-schema"), ("info-detail", "slide-2-detail"), ("pilotage", "slide-3-pilotage"),
         ("prompt-unique", "slide-4-prompt"), ("cta", "slide-5-cta"), ("info-texte-post", "slide-6-texte-du-post")]
(d / "hires").mkdir(exist_ok=True); (d / "instagram").mkdir(exist_ok=True); tmp = d / "_tmp"; tmp.mkdir(exist_ok=True)
imgs = []
for h, n in pages:
    png = tmp / f"{n}.png"
    subprocess.run(["node", "render.cjs", str(d / f"{h}.html"), str(png)], cwd=d, check=True)
    im = Image.open(png).convert("RGB")
    im.save(d / "hires" / f"{n}.jpg", quality=95)
    im.resize((1080, 1350), Image.LANCZOS).save(d / "instagram" / f"{n}.png")
    imgs.append(im.resize((1620, 2025), Image.LANCZOS))
imgs[0].save(d / pdf, save_all=True, append_images=imgs[1:], resolution=150)
for f in tmp.iterdir(): f.unlink()
tmp.rmdir()
print("ok", (d / pdf).stat().st_size)

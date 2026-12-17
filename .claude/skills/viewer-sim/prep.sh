#!/usr/bin/env bash
# Prépare un reel pour la simulation GRATUITE (aucun appel API payant) : images + texte à l'écran/voix.
# Usage : prep.sh <reel.mp4> <dossier_sortie> [fichier_texte_voix.txt]
set -euo pipefail
MP4="$1"; OUT="$2"; TXT="${3:-}"; mkdir -p "$OUT/frames"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$MP4")
# 0–6 s : une image toutes les 0,5 s (le hook décide de tout) ; ensuite toutes les 2 s
ffmpeg -v error -y -i "$MP4" -t 6 -vf "fps=2,scale=360:-1" "$OUT/frames/a_%03d.jpg"
ffmpeg -v error -y -ss 6 -i "$MP4" -vf "fps=0.5,scale=360:-1" "$OUT/frames/b_%03d.jpg"
# planches de contact : 12 images max par planche, horodatées
python3 - "$OUT" "$DUR" <<'PY'
import sys,glob,os
from PIL import Image, ImageDraw
out,dur=sys.argv[1],float(sys.argv[2])
fr=[(i*0.5,f) for i,f in enumerate(sorted(glob.glob(out+'/frames/a_*.jpg')))]
fr+=[(6+i*2.0,f) for i,f in enumerate(sorted(glob.glob(out+'/frames/b_*.jpg')))]
for n in range(0,len(fr),12):
    chunk=fr[n:n+12]; im0=Image.open(chunk[0][1]); w,h=im0.size
    sheet=Image.new('RGB',(w*6,(h+18)*2),'white'); d=ImageDraw.Draw(sheet)
    for k,(t,f) in enumerate(chunk):
        x,y=(k%6)*w,(k//6)*(h+18); sheet.paste(Image.open(f),(x,y+18)); d.text((x+4,y+3),f"{t:.1f} s",fill='black')
    sheet.save(f"{out}/planche_{n//12+1}.jpg",quality=80)
print(f"{len(fr)} images, durée {dur:.1f} s, planches: {(len(fr)+11)//12}")
PY
[ -n "$TXT" ] && cp "$TXT" "$OUT/voix.txt" || true

#!/bin/bash
# Planche de dix images tirée d'une vidéo finie. bash outils/planche-video.sh 72-poli …
cd "$(dirname "$0")/.."
for f in "$@"; do d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f/$f.mp4); T=$(mktemp -d)
for i in 0 1 2 3 4 5 6 7 8 9; do ffmpeg -y -loglevel error -ss $(python3 -c "print(1.2+$i*($d-2.4)/9)") -i $f/$f.mp4 -frames:v 1 -vf scale=400:711 $T/$i.png; done
montage $T/[0-9].png -tile 5x2 -geometry +8+8 -background white -quality 90 planches/$f.jpg; echo $f; done

#!/bin/bash
# Planche d'une vidéo finie : bash outils/revue.sh 73-pince sortie.jpg (15 images réparties)
cd "$(dirname "$0")/.."; v=$1/$1.mp4; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v)
ffmpeg -y -loglevel error -i $v -vf "fps=15/$d,scale=270:-1,tile=15x1:padding=6:color=gray" -frames:v 1 $2

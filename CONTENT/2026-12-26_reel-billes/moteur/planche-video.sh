#!/bin/bash
# planche-video.sh video.mp4 sortie.png t1 t2 … : images tirées de la vraie vidéo
v=$1; o=$2; shift 2; d=$(mktemp -d); i=0; for t in "$@"; do ffmpeg -y -loglevel error -ss $t -i "$v" -frames:v 1 -vf "scale=360:640,drawtext=text='$t':x=10:y=8:fontsize=24:fontcolor=white:box=1:boxcolor=black@0.6" $d/$(printf %03d $i).png; i=$((i+1)); done
ffmpeg -y -loglevel error -framerate 1 -i $d/%03d.png -vf "tile=${COL:-6}x$(( (i+${COL:-6}-1)/${COL:-6} )):padding=8:color=white" -frames:v 1 "$o"; rm -r $d

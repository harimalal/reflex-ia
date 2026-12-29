#!/bin/bash
# Décor 3D de chaque film, sans titre, descendu dans le carré central. bash couvertures/scenes.sh 66 [seconde]
cd "$(dirname "$0")/.."; T=$(mktemp -d)
s(){ cp -rL $1 $T/$1; rm -rf $T/$1/tex $T/$1/*.mp4; sed -i "s/haut:$2/haut:$3/" $T/$1/film.html; sed -i 's/<\/style>/h1,#jauge,#chrono,#src{display:none!important}<\/style>/' $T/$1/film.html
 timeout 90 node ../../.claude/skills/video-libre/rendre.cjs $T/$1 couverture $PWD/couvertures/scenes/${1:0:2}.png --t $4 </dev/null; }
case "$1" in 66)s 66-sept 205 -270 ${2:-2.45};;67)s 67-entree 290 70 ${2:-1.8};;68)s 68-codes 218 -150 ${2:-13};;69)s 69-valise 205 -190 ${2:-13.2};;70)s 70-carte 70 -330 ${2:-1};;esac

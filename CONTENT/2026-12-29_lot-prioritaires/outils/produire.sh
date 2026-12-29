#!/bin/bash
# Un film complet : fond et son (si film.html a changé), présentateur, contrôle. bash outils/produire.sh 60-reservations [fond]
cd "$(dirname "$0")/.." || exit 1; R=../../.claude/skills; f=$1
( flock 9; [ $f/fond.ok -nt $f/film.html ] || { NP=${NP:-3} node $R/video-libre/rendre.cjs $f video $f/fond.mp4 && touch $f/fond.ok; } ) 9>/tmp/render.lock || exit 1
[ "$2" = fond ] && exit
python3 outils/presente.py $f && python3 $R/presentateur-reflexia/scripts/presentateur.py $f/travail.json $f/$f.mp4 && bash ../REELS_COMMUN/controle-reel.sh $f/$f.mp4

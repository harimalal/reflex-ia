#!/bin/bash
# rendre.sh <contenu> … : vérifie, rend et contrôle à la suite
cd "$(dirname "$0")/.."; for n in "$@"; do node ../../.claude/skills/video-moteur/rendre.cjs $n.json verifier | tail -1; node ../../.claude/skills/video-moteur/rendre.cjs $n.json video $n.mp4 2>&1 | tail -2; bash ../REELS_COMMUN/controle-reel.sh $n.mp4; done; echo FINI

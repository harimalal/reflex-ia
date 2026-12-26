#!/bin/bash
# rendu final : plan par plan, encodage au fur et à mesure, images effacées. Relançable : reprend où ça s'est arrêté.
cd /home/user/reflex-ia/CONTENT/2026-12-26_reel-billes/moteur; mkdir -p ../work/plans
for p in ${@:-make hook zapier regle n8n fin ramasse choix deborde}; do
 [ -s ../work/plans/$p.mp4 ] && continue
 /tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/bl/bin/python film.py final $p && /tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/bl/bin/python compo.py final $p ../work/plans/.$p.mp4 && mv ../work/plans/.$p.mp4 ../work/plans/$p.mp4 && find ../work/img-final/$p -name '0*.png' -delete
done; echo TOUT-FINI

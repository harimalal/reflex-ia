#!/bin/sh
# voir.sh n@t … : rend ces images et les met en grille (work/g.png)
cd "$(dirname "$0")"; mkdir -p ../work/vues; rm -f ../work/g.png ../work/vues/*; python3 -W ignore scenes.py ../work/vues "$@" | awk '{s+=$2} END{print NR" images",s" s"}'; A=""; for i in "$@"; do A="$A ../work/vues/$i.png=$i"; done; python3 planche.py ../work/g.png 4 480 $A

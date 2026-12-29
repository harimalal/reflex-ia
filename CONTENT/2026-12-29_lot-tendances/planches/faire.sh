#!/bin/bash
# Les dix planches avec présentateur, deux à la fois. bash planches/faire.sh [film…]
cd "$(dirname "$0")/.."
t(){ case $1 in 71*)echo 2.2 6 12.5 18 23 28.5 33.6 36 39 45;;72*)echo 1.6 7 13 16 21 27 33 38.5 47 50.5;;73*)echo 1.8 6.5 14 16.4 20.5 23.8 30.8 35 40 46;;74*)echo .6 6.5 14 19 24 29 36 42 47 50.5;;75*)echo 1.8 6 15.5 20.5 26 33.5 38 40.8 46 52;;76*)echo 1.6 8 12.8 18.5 24 30 35 38 43.5 48.5;;77*)echo 1.8 11.8 14.5 18.5 25 31.4 33 36.5 40.2 44.5;;78*)echo 2.2 6 14.5 18.5 25.5 32 38.7 46 49.5 53.5;;79*)echo 1.8 6 10.5 16.8 22.5 28.8 34 39 45.8 49.5;;80*)echo 1.8 11.6 14 18.5 22.8 25.5 27.4 32 37.5 42.5;;esac; }
[ $# = 0 ] && set -- 7[1-9]-* 80-*
while [ $# -gt 0 ]; do for f in $1 $2; do (timeout 400 python3 outils/provisoire.py $f && timeout 400 python3 outils/planche.py $f planches/$f.jpg $(t $f)) & done; wait; shift; shift 2>/dev/null; done; echo fini

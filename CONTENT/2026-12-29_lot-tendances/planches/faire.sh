#!/bin/bash
# Les dix planches avec présentateur, deux à la fois. bash planches/faire.sh [film…]
cd "$(dirname "$0")/.."
t(){ case $1 in 71*)echo 1.6 5.5 12.5 18 23 30.2 33.6 39 43.5 46;;72*)echo 1.6 7 13 17.8 21 31 35 38 41 45;;73*)echo 1.8 6.5 14 16.4 20.5 23.8 30.8 35 40 46;;74*)echo .6 6.5 13.5 19 23.5 28 35 41 45 49;;75*)echo 1.8 6 15.5 19.8 25.5 31.2 38 40.5 43.2 52;;76*)echo 1.6 7 12 19 24 29 34 36.5 41 46;;77*)echo 1.8 11.8 14.5 18.5 23 27.5 33.5 36.5 40.2 44.5;;78*)echo 1.8 9 15.8 19.5 26.8 28.6 33.5 40.8 46 48.5;;79*)echo 1.8 6 10.5 16.5 22.5 28.6 33 37.5 44.8 48;;80*)echo 1.8 11.6 14 18 22.8 25.5 27.4 32 37.5 42.5;;esac; }
[ $# = 0 ] && set -- 7[1-9]-* 80-*
while [ $# -gt 0 ]; do for f in $1 $2; do (timeout 400 python3 outils/provisoire.py $f && timeout 400 python3 outils/planche.py $f planches/$f.jpg $(t $f)) & done; wait; shift; shift 2>/dev/null; done; echo fini

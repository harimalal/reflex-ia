#!/bin/bash
# Les dix planches avec présentateur, deux à la fois. bash planches/faire.sh [film…]
cd "$(dirname "$0")/.."
t(){ case $1 in 71*)echo 1.6 5.5 12 16.5 22 27.6 34 39 44 46;;72*)echo 1.6 7 13 17.8 21 31 35 38 41 45;;73*)echo 1.8 6.5 14 16.4 20.5 23.8 30.8 35 40 46;;74*)echo .6 6.5 13.5 19 23.5 28 35 41 45 49;;75*)echo 1.8 6 13 21.5 26.5 32 36 40 45 51;;76*)echo 1.6 7 12 19 24 29 34 36.5 41 46;;77*)echo 1.8 9.8 13.6 17.4 21 26 31 37 41 43;;78*)echo 1.5 6 12.6 18.5 22 30 33 36 41 46;;79*)echo 1.8 6 9.6 16.5 21 28.5 33 37.2 43 48;;80*)echo 1.6 11 12.7 16.5 22.7 25 28 31.5 36 42;;esac; }
[ $# = 0 ] && set -- 7[1-9]-* 80-*
while [ $# -gt 0 ]; do for f in $1 $2; do (timeout 400 python3 outils/provisoire.py $f && timeout 400 python3 outils/planche.py $f planches/$f.jpg $(t $f)) & done; wait; shift; shift 2>/dev/null; done; echo fini

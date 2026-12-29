#!/bin/bash
# Les cinq planches, deux à la fois. bash planches/faire.sh [film…]
cd "$(dirname "$0")/.."
t(){ case $1 in 66*)echo 0.9 3.4 6.4 11 17 24 29 33.5 41.5 46;;67*)echo 1.2 6.3 12.5 20.5 24.5 33 40.3 45 51 53;;68*)echo 0.8 7.5 14.6 21.6 28.4 33.6 39.8 45 49 53;;69*)echo 0.9 6 14.5 17.2 23.5 28 33.5 40 44.5 47;;70*)echo 1 6 13 20 23 28 33 36 40.5 50;;esac; }
[ $# = 0 ] && set -- 66-sept 67-entree 68-codes 69-valise 70-carte
while [ $# -gt 0 ]; do for f in $1 $2; do timeout 200 python3 outils/planche.py $f planches/$f.jpg $(t $f) & done; wait; shift; shift 2>/dev/null; done

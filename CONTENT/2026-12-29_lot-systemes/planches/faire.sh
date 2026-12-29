#!/bin/bash
# Planches avec présentateur, deux à la fois : bash planches/faire.sh [film…]
cd "$(dirname "$0")/.."
t(){ python3 -c "import json;V=json.load(open('$1/tex/sons.json'))['voix'];print(*sorted([round(a+d*.85,1) for _,a,d in V]+[round(V[0][1]+1.2,1)]))"; }
[ $# = 0 ] && set -- 8[1-6]-*
while [ $# -gt 0 ]; do for f in $1 $2; do (timeout 500 python3 outils/planche.py $f planches/$f.jpg $(t $f) 2>&1 | tail -2) & done; wait; shift; shift 2>/dev/null; done; echo fini

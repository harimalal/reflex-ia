#!/bin/bash
# bash outils/faire.sh 87-applis… : film.html, puis voix (1 appel Google par film tant que le texte ne change pas)
cd "$(dirname "$0")/.."; . outils/mkc.sh
for f in "$@"; do mkc $f '' < outils/films/$f.js; done

#!/bin/bash
# Rend tous les films l'un après l'autre (le présentateur d'un film pendant le fond du suivant)
cd "$(dirname "$0")/.."; J=${J:-/tmp}; for f in ${@:-s01-typo s02-widget s03-boucle s07-collage s08-dessin s11-verre s12-donnees}; do bash outils/produire.sh $f fond > $J/r-$f.log 2>&1; bash outils/produire.sh $f >> $J/r-$f.log 2>&1 & done; wait; grep -hE 'PASSE|ÉCHEC|repli' $J/r-s*.log

# 10 variantes : motif, couleur [teinte, saturation, valeur], place du R. POLICE=<.woff2> bash lot-v10.sh
v(){ CFG="{\"m\":\"$2\",\"c\":$3,\"r\":$4}" timeout 100 python3 dessin.py v10/$1-base.png >/dev/null && echo $1 ok || echo $1 ECHEC; }
v 01 pique null "[0.60,0.80]" & v 02 rayures "[0.96,0.70,0.46]" "[0.67,0.685]" & v 03 chevrons "[0.43,0.55,0.40]" "[0.65,0.64]" & v 04 losanges "[0.62,0.20,0.20]" "[0.76,0.63]" & v 05 uni "[0.00,0.00,0.88]" "[0.67,0.685]" & wait
v 06 diagonales "[0.53,0.75,0.46]" "[0.67,0.685]" & v 07 grille "[0.58,0.42,0.72]" "[0.775,0.63]" & v 08 hexa "[0.76,0.50,0.40]" "[0.67,0.685]" & v 09 vagues "[0.49,0.80,0.45]" "[0.69,0.65]" & v 10 triangles "[0.02,0.72,0.58]" "[0.73,0.59]" & wait

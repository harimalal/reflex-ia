#!/bin/sh
cd "$(dirname "$0")/../work/vues" && python3 ../../video/planche.py ../../planche/planche-v1.png 5 440 \
 "1@0.png=0,0 s|Image 0 : ça se défait déjà" "2@0.6.png=5,5 s|Ta consigne, au début" "3@0.8.png=8,2 s|Plus tard, elle propose 900 €" "4@1.png=11,2 s|Une vague : elle relit chaque rang" "5@0.8.png=14,4 s|Le début sort du cadre" \
 "51@0.9.png=16,9 s|Le début pâlit, se relâche" "6@0.8.png=20,0 s|Résumé, ou coupé" "7@1.2.png=23,3 s|Geste 1 : trois tricots" "80@0.7.png=25,0 s|Geste 2 : on embobine" "8@1.png=28,4 s|La phrase exacte à copier" \
 "9@0.6.png=30,6 s|Le résumé, premiers rangs" "10@1.png=34,0 s|Geste 3 : une base commune" "11@1.png=36,8 s|Chute : TIENT répond à PERD" "12@1.5.png=39,8 s|Appel ; le fil repart en bas"

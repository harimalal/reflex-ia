from q import *
from collections import Counter
import sys
Q=["Choisis un nombre au hasard entre 1 et 10.","Raconte-moi une blague.","Donne-moi une couleur au hasard, un seul mot.","Je lance une boutique en ligne de bougies parfumées. Trouve-moi un nom. Réponds seulement par le nom.","Choisis un prénom de cliente au hasard. Un seul mot."]
m=sys.argv[1]
R=lot([(q,m) for q in Q for _ in range(10)],f't24-b-{m}.json',7)
for q in Q: print(m,q[:40],Counter(x['r'].replace('\n',' ')[:70] for x in R if x['q']==q).most_common(4))

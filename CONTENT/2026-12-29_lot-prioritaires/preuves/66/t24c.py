from q import *
from collections import Counter
import sys
B="Je lance une boutique en ligne de bougies parfumées. Trouve-moi un nom."
V={'a':B+" Écris d'abord les dix noms que tout le monde proposerait. Interdis-les. Puis donne-m'en un autre, seul, sur la dernière ligne.",
'b':B+" Mes clientes : des étudiantes qui révisent la nuit. Écris d'abord les dix noms que tout le monde proposerait. Interdis-les. Puis donne-m'en un autre, seul, sur la dernière ligne."}
m=sys.argv[1]
R=lot([(V[k],m) for k in V for _ in range(10)],f't24-c-{m}.json',7)
for k in V: print(m,k,Counter(x['r'].strip().split('\n')[-1] for x in R if x['q']==V[k]).most_common(10))

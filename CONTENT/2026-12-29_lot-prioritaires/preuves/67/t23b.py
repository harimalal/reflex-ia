from q import *
from collections import Counter
S="Tu complètes la phrase avec un seul mot, le plus naturel. Réponds seulement par ce mot."
P=["Mon entreprise vend des","Mes clientes jouent du violon. Mon entreprise vend des","Mes clients courent des marathons. Mon entreprise vend des"]
R=lot([(p,m,'low',S) for p in P for m in('haiku','sonnet') for _ in range(10)],'t23b.json',8)
for p in P: print(p,Counter(x['r'].strip(' .*').lower() for x in R if x['q']==p).most_common())

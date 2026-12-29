from q import *
from collections import Counter
P=["Le matin, je bois un","Pour mon anniversaire, on m'a offert un","Mon entreprise vend des"]
S="Tu complètes la phrase avec un seul mot, le plus naturel. Réponds seulement par ce mot."
R=lot([(p,'haiku','low',S) for p in P for _ in range(20)],'t23.json',6)
for p in P: print(p,Counter(x['r'].strip(' .*').lower() for x in R if x['q']==p).most_common())

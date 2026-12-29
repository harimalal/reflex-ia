# Consigne corrigée (retour de Hari) : dix noms différents, où on devine la bougie. python3 66/t24d.py opus
import sys,os,re;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from q import *
from collections import Counter
B="Je lance une boutique en ligne de bougies parfumées. "
F=" Réponds seulement par la liste numérotée des dix noms, sans rien d'autre."
V={'interdit':B+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, tous différents, où on devine la bougie."+F,
'moment':B+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, tous différents, où on devine la bougie et le moment où on l'allume."+F,
'clientes':B+"Mes clientes : des étudiantes qui révisent la nuit. Interdis les noms que tout le monde proposerait. Donne-m'en dix, tous différents, où on devine la bougie."+F}
m=sys.argv[1];os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=lot([(V[k],m) for k in V for _ in range(10)],f't24-d-{m}.json',10)
noms=lambda r:[re.sub(r'^\s*\d+[.)]\s*|\*','',l).strip() for l in r.split('\n') if re.match(r'\s*\d+[.)]',l)]
for k in V:
    L=[noms(x['r']) for x in R if x['q']==V[k]];C=Counter(n for l in L for n in l)
    print('\n##',m,k,'listes',[len(set(l)) for l in L],'distincts',len(C),'ambre',sum('ambre' in n.lower() for l in L for n in l),'\n plus fréquents',C.most_common(6))
    for l in L[:3]:print('  ',' | '.join(l))

# Consigne corrigée, suite : noms jolis, sans jeu de mots, sur le même modèle que « Lueur d'Ambre » (Opus). python3 66/t24e.py
import sys,os,re;sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from q import *
from collections import Counter
B="Je lance une boutique en ligne de bougies parfumées. "
F=" Réponds seulement par la liste numérotée des dix noms, sans rien d'autre."
C="Mes clientes : des étudiantes qui révisent la nuit. "
V={'jolis':B+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, jolis, tous différents, où on devine la bougie."+F,
'jolis-clientes':B+C+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, jolis, tous différents, où on devine la bougie."+F,
'sans-jeu':B+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, jolis et sans jeu de mots, où on devine la bougie."+F,
'sans-jeu-clientes':B+C+"Interdis les noms que tout le monde proposerait. Donne-m'en dix, jolis et sans jeu de mots, où on devine la bougie."+F}
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=lot([(V[k],'opus') for k in V for _ in range(10)],'t24-e-opus.json',10)
noms=lambda r:[re.sub(r'^\s*\d+[.)]\s*|\*','',l).strip() for l in r.split('\n') if re.match(r'\s*\d+[.)]',l)]
for k in V:
    L=[noms(x['r']) for x in R if x['q']==V[k]];C=Counter(n for l in L for n in l)
    print('\n##',k,'listes',[len(set(l)) for l in L],'distincts',len(C),'lueur ambre',sum('d’ambre' in n.lower().replace("'",'’') and 'lueur' in n.lower() for l in L for n in l),'\n',C.most_common(8))
    for l in L[:5]:print('  ',' | '.join(l))

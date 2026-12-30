# Écrit <film>/travail.json (présentateur) à partir des textes et des vraies durées de voix. python3 outils/presente.py 60-reservations
import json,sys,os;sys.dont_write_bytecode=True;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from textes import F,D
G={('s11-verre',2):[['deux',1.35]]}  # gestes imposés : (film, n° de phrase)
for f in sys.argv[1:]:
    c=F[f];V=json.load(open(f'{D}/{f}/tex/sons.json'))['voix'];t={k:a for k,a,_ in V};P=[];n=len(c['t']);autre={'g':'d','d':'g'}[c['cote']]
    for i,(k,h,v,s) in enumerate(c['t']): P.append(dict(debut=t[k] if i else 0.0,humeur=h,texte=(s or v).replace("'","’").replace(' ?','\u00a0?').replace(' !','\u00a0!').replace(' :','\u00a0:').replace(' ;','\u00a0;'),cote=c['cote'] if i<n//2 or i==n-1 else autre))
    for (a,i),g in G.items():
        if a==f: P[i]['gestes']=g
    json.dump(dict(voix='tex/voix.wav',fond='fond.mp4',polo=c['polo'],sous_titres='couleur',phrases=P),open(f'{D}/{f}/travail.json','w'),ensure_ascii=False,indent=1)

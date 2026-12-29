# « Plus simple » contre la règle des manuels d'avion (phrases de 20 mots au plus, une action par phrase).
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
Q="Explique à mon client comment installer son nom de domaine acheté ailleurs sur sa boutique en ligne."
S="Tu es Claude, un assistant utile. Tu réponds en français."
base=[ask(Q,'opus','low',S) for _ in range(1)]+lot([(Q,'opus','low',S)]*5,ICI+'/76/base.json',5)
V={'plus simple':"Réécris ce texte en plus simple.",'manuel':"Réécris ce texte comme un manuel d'avion : une action par phrase, 20 mots maximum par phrase, un seul mot pour chaque chose, la condition avant l'action."}
R=lot([(v+" Donne seulement le texte.\n\n"+b['r'],'opus','low',S) for v in V.values() for b in base for _ in range(2)],ICI+'/76/r.json',8)
def ph(t): 
    t=re.sub(r'[*#>`|]','',t);L=[l for l in re.split(r'(?<=[.!?:])\s+|\n+',t) if len(l.split())>1];return [len(l.split()) for l in L]
json.dump(base,open(ICI+'/76/base.json','w'),ensure_ascii=False,indent=1)
for k,L in(('base',base),('plus simple',R[:12]),('manuel',R[12:])):
    a=[ph(x['r']) for x in L];z=sum(a,[]);print(k,'mots',sum(z)//len(L),'moy/phrase',round(sum(z)/len(z),1),'max',[max(x) for x in a],'phrases>20 par texte',round(sum(v>20 for v in z)/len(L),2))
print(base[0]['r'],'\n=====\n',R[0]['r'],'\n=====\n',R[12]['r'])

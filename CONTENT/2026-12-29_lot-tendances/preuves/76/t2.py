# Le même essai avec la phrase EXACTE affichée dans la vidéo.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
S="Tu es Claude, un assistant utile. Tu réponds en français."
base=json.load(open(ICI+'/76/base.json'));P="Réécris ça comme un manuel d'avion : une action par phrase, 20 mots maximum.\n\n"
R=lot([(P+b['r'],'opus','low',S) for b in base for _ in range(2)],ICI+'/76/exact.json',6)
def ph(t):
    t=re.sub(r'[*#>`|]','',t);L=[l for l in re.split(r'(?<=[.!?:])\s+|\n+',t) if len(l.split())>1];return [len(l.split()) for l in L]
def L20(t): return [l for l in re.split(r'(?<=[.!?:])\s+|\n+',re.sub(r'[*#>`|]','',t)) if len(l.split())>20]
for k,L in(('base',base),('exact',R)):
    a=[ph(x['r']) for x in L];print(k,'mots',sum(map(sum,a))//len(L),'max',[max(x) for x in a],'textes avec phrase>20',sum(max(x)>20 for x in a))
for r in R: print(L20(r['r']))
print(base[0]['r'],'\n=====\n',R[0]['r'])

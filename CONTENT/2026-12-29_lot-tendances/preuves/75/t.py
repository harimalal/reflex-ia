# Même question, sans réglage puis avec trois phrases dans « Instructions ».
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
N="Tu es Claude, un assistant utile."
I=N+"\n\nInstructions de l'utilisateur : Je vends des formations de yoga en ligne, seule, à des mamans débordées. Réponds en moins de 80 mots, donne une seule recommandation, sans liste. S'il te manque une info, pose-moi une question au lieu de deviner."
Q=["Une idée pour vendre plus en janvier ?","Je baisse mes prix ou pas ?","Quoi poster cette semaine ?"]
R=lot([(q,'opus','low',s) for s in(N,I) for q in Q for _ in range(6)],ICI+'/75/r.json',8)
for k,L in(('sans',R[:18]),('avec',R[18:])):
    print(k,'mots',sorted(len(x['r'].split()) for x in L),'yoga/maman',sum(bool(re.search('yoga|maman',x['r'],re.I)) for x in L),'listes',sum(bool(re.search(r'^\s*([-*•]|\d+\.)',x['r'],re.M)) for x in L))
    for i in(0,6,12):print('  >',L[i]['r'][:420].replace('\n',' / '))

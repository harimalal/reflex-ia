# Les trois phrases EXACTES de la vidéo.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
I="Tu es Claude, un assistant utile.\n\nInstructions de l'utilisateur : Je vends des cours de yoga en ligne, à des mamans débordées. Moins de 80 mots, et une seule idée. S'il te manque une info, demande-moi au lieu de deviner."
Q=["Une idée pour vendre plus en janvier ?","Je baisse mes prix ou pas ?","Quoi poster cette semaine ?"]
R=lot([(q,'opus','low',I) for q in Q for _ in range(6)],ICI+'/75/exact.json',6)
for i in(0,6,12):
    L=R[i:i+6];print(Q[i//6],[len(x['r'].split()) for x in L],'yoga/maman',sum(bool(re.search('yoga|maman',x['r'],re.I)) for x in L));print(' >',L[0]['r'])
for x in R[1:6]: print('--',x['r'])

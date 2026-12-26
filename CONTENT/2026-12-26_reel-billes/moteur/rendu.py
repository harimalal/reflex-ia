# python rendu.py <plan> <t1,t2,...> <dossier> [pct=75] [spp=16]
import sys,time,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plans import *
nom,ts,out=sys.argv[1:4]; pct=int(sys.argv[4]) if len(sys.argv)>4 else 75; spp=int(sys.argv[5]) if len(sys.argv)>5 else 16
sc=neuf(pct=pct,spp=spp); p=PLANS[nom](sc)
for t in map(float,ts.split(',')):
    p.pose(t); a=time.time(); rend(sc,f'{out}/{nom}_{t:06.3f}.png'); print('TEMPS',nom,t,round(time.time()-a,1),flush=True)

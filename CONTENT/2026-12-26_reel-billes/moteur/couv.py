# Trois couvertures avec le moteur du film. python couv.py <dossier> <pct> <spp> [n°…]
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plans import *
OUT,PCT,SPP=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]); LOT=[int(x) for x in sys.argv[4:]] or [1,2,3]
class C1(Plan):   # le mur de billes, 1 $ énorme : s'enchaîne sur l'image 0
    def build(s):
        studio(CIEL,'#D8F0FF',y=6,ray=3.5); lumieres(1.15,cz=4,d=1.35); lum_vitre(.8)
        s.cam=camera((0,-30,6),(0,0,6),66,f=5,net=14.4,haut=290); s.B=vitre('vitre_vide'); s.B.pose(0); m=LET()
        for t,ta,z in (('1 $',2.75,6.42),('COMBIEN',.93,4.98),('DE BILLES ?',.76,4.28)): texte(t,m,ta,(0,-15.6,z),relief=.16,bis=.04)
class C2(Plan):   # le débordement
    def build(s):
        studio(CIEL,'#E2F4FF',y=6,ray=3.5); lumieres(.95,cz=1.8); bocal(verre()); s.B=B_('deborde','n8n'); s.B.pose(84)
        m=LET(); texte('1 $',m,2.1,(0,-2.6,4.55),relief=.16,bis=.04); texte('ÇA DÉBORDE',m,.68,(0,-2.6,-.02+.75),relief=.14,bis=.03)
        s.cam=camera((0,-16.5,3.2),(0,0,2.9),64,f=1.6,net=14.6,haut=60)
class C3(Plan):   # même dollar, deux bocaux
    def build(s):
        studio(CIEL,'#D8F0FF',y=5,ray=3); lumieres(1.0,cz=2.6,d=1.1); v=verre(); s.B=[]
        for k,x,nom in (('zapier',-1.55,'12'),('make',1.55,'208')):
            H=1.5; bloc(laque('s'+k,CREME,.42),x,.05,H/2,2.75,2.7,H,.08); bocal(v,(x,0,H)); b=B_(k,k,loc=(x,0,H)); b.pose(119); s.B.append(b); texte(nom,laque('n'+k,ENCRE[k],.35,.4),1.42,(x,-1.32,H/2),relief=.05,bis=.018)
        texte('MÊME\nDOLLAR',laque('t',CREME,.35),2.05,(0,4.5,7.05),relief=.16,bis=.04,inter=.92)
        s.cam=camera((0,-23,3.6),(0,0,4.1),70,f=1.4,net=22,haut=12)
for i in LOT: sc=neuf(pct=PCT,spp=SPP); [None,C1,C2,C3][i](sc); rend(sc,f'{OUT}/brut-{i}.png'); print('COUV',i,flush=True)

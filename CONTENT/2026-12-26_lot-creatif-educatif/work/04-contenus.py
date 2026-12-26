# écrit 04-skill.json, 08-charte.json, 09-croquis-page.json à partir des positions mesurées
import json,os
W=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(W)
P={}
for n in('04','08','09'):P.update(json.load(open(f'{W}/{n}-positions.json')))
import re
def code_de(f):
    # vrai HTML des captures, sans les lignes que le contrôle prendrait pour des chiffres affichés
    t=open(f'{W}/{f}.html').read().split('<body>')[1].replace('><','>\n<').split('\n')
    return [l[:76] for l in t if not re.search(r'\d[\d .,]*\s?(%|€|\$|k\b|M\b|milli|fois|×)',l[:76])][:200]
def r(k,m=8,i=None):
    v=P[k]; v=v if i is None else v[i]
    return [v[0]-m,v[1]-m,v[2]+2*m,v[3]+2*m]
def ctr(k,i=None):
    v=r(k,0,i); return [round(v[0]+v[2]/2),round(v[1]+v[3]/2)]
im=lambda n:f'img/{n}.jpg'
def app(id,titre,adr,vues,cam,et,min,**k):
    return dict(type='app',id=id,titre=titre,adresse=adr,vues=[dict(t=t,image=im(n)) for t,n in vues],cam=cam,etiquettes=et,min=min,**k)
def frappe(b,n,t0,t1):return [(0 if i==0 else round(t0+(t1-t0)*(i-1)/(n-2),2),f'{b}-{i}') for i in range(n)]
C='claude.ai'
def ecrire(n,sc,src):
    json.dump(dict(modele='ecran-biais',theme='papier',musique='vif',scenes=sc,sources=[dict(fait=f,valeur=v,url='exemple fictif',date='2026-12-26') for f,v in src]),open(f'{D}/{n}.json','w'),ensure_ascii=False,indent=1)
d=r('04-skill-6.d2',0);desc=[d[0]-8,d[1]-6,660,3*47+51]
ec=ctr('04-phrase-7.env');ea=ctr('04-quatre-3.env');aj=ctr('04-ajout.aj')
ecrire('04-skill',[
 app('hook','Claude',C,[(0,'04-historique')],[[0,1.45,1110,570]],[[0,'Tu recolles *encore* ça ?']],2.6,cadres=[dict(r=r('04-historique.rep',6,i),t=.1+.45*i) for i in range(3)]),
 app('phrase','Claude',C,frappe('04-phrase',8,.9,3.6),[[0,1.45,1110,570,.4,1],[.7,1.88,1110,900,.7]],[[0,'Tape-la *une dernière fois*'],[3.9,'La phrase *qui change tout*']],6.8,souris=[[-1,1000,1010],[.6,900,760,1],[1.1,1000,1080],[5.4,1000,1080],[6.2,ec[0],ec[1],1]],cadres=[dict(r=r('04-phrase-7.cle'),t=4.0)]),
 app('fichier','newsletter-du-mardi','SKILL.md',[(round(.5*i,2),f'04-skill-{i}') for i in range(7)],[[0,1.5,930,570,.4,1],[4.5,1.62,935,480,.7]],[[0,'Claude *écrit ta méthode*'],[4.5,'Cette ligne *la déclenche*']],7.2,cadres=[dict(r=desc,t=5.1)]),
 app('ajout','Claude',C,[(0,'04-ajout')],[[0,1.5,1110,570,.4,1],[.5,1.85,1110,640,.6]],[[0,'Ajoute-le *une seule fois*']],2.6,souris=[[-1,1000,760],[1.6,aj[0],aj[1],1]]),
 app('quatre','Claude',C,frappe('04-quatre',4,.9,1.9),[[0,1.5,1110,590,.4,1],[.5,1.88,1110,700,.6]],[[0,'Le mardi suivant : *4 mots*']],4.2,souris=[[-1,1000,900],[3.5,ea[0],ea[1],1]]),
 app('resultat','Claude',C,[(0,'04-resultat-0'),(1.9,'04-resultat-1'),(2.4,'04-resultat-2'),(2.9,'04-resultat-3'),(3.4,'04-resultat-4')],[[0,1.5,675,570,.4,1],[1.5,1.45,1471,570,.6],[4.1,1.75,1466,740,.6]],[[0,'Il reconnaît *le travail*'],[1.6,'Ta méthode, *toute seule*']],6.6,cadres=[dict(r=r('04-resultat-0.util'),t=.4,fin=1.5)]+[dict(r=r(f'04-resultat-4.b{i}',4),t=4.5+.35*i,vert=1) for i in range(4)]),
 app('fin','Newsletters','notes et newsletter',[(0,'04-verif')],[[0,1.45,632,570,.4,1]],[[0,'Vérifie *les chiffres*'],[2.4,'Commente SKILL','appel']],4.6,cadres=[dict(r=r('04-verif.n1'),t=.5,vert=1),dict(r=r('04-verif.b0',4),t=1.1,vert=1)]),
],[('newsletter, notes et prix inventés','450 €')])
ep=ctr('08-phrase-6.env');ek=ctr('08-change-3.env')
code=code_de('08-etroit-1')
g='Mes documents'
ecrire('08-charte',[
 app('hook',g,'Cap Limpide',[(0,'08-avant')],[[0,1.45,965,570]],[[0,'3 documents, *3 styles*']],2.6),
 app('charte','ma-charte.pdf','Cap Limpide',[(0,'08-charte')],[[0,1.45,960,570,.4,1],[1.0,1.52,962,600,.7]],[[0,'Ta charte tient *sur une page*']],3.2),
 app('phrase','Claude',C,frappe('08-phrase',7,1.0,3.4),[[0,1.5,1110,600,.4,1],[.7,1.75,1110,860,.7]],[[0,'La charte et les *3 fichiers*'],[3.7,'La limite *à écrire*']],6.6,souris=[[-1,1000,1010],[.6,900,770,1],[1.1,1000,1120],[5.2,1000,1120],[6.0,ep[0],ep[1],1]],cadres=[dict(r=r('08-phrase-6.cle',5,i),t=3.8) for i in range(len(P['08-phrase-6.cle']))]),
 dict(type='accelere',id='accelere',code=code,secondes=196,etapes=[[0,'Lit la charte'],[.12,'Refait la proposition'],[.36,'Refait la page de vente'],[.56,'Refait le post'],[.84,'Compare chaque mot et chaque prix']],
  apercus=[dict(t0=.1,t1=.5,image=im('08-etroit-1'),blocs=[[20,20,560,150],[20,170,560,120],[20,290,560,240],[20,530,560,282],[20,836,560,100],[20,936,560,279],[20,1240,560,90]]),dict(t0=.54,t1=.84,image=im('08-etroit-2'),blocs=[[20,20,560,100],[20,120,560,220],[20,340,560,130],[20,470,560,342],[20,836,560,86],[20,936,560,86],[20,1036,560,100]])],
  cam=[[0,1.75,690,440,.4,1],[1.3,1.66,1275,560,.5]],etiquettes=[[0,'Il lit, *puis il refait*'],[1.4,'Bloc par bloc, *en accéléré*']],min=7.4),
 app('apres',g,'Cap Limpide',[(0,'08-avant'),(.7,'08-apres')],[[0,1.45,962,570,.4,1]],[[0,'Avant'],[.7,'Après : *une seule marque*']],3.6),
 app('demande','Claude',C,frappe('08-change',4,.7,1.9),[[0,1.5,1110,600,.4,1],[.4,1.85,1110,740,.6]],[[0,'Change *une* couleur']],3.6,souris=[[-1,1000,960],[3.0,ek[0],ek[1],1]]),
 app('suit',g,'Cap Limpide',[(0,'08-apres'),(.6,'08-bascule-1'),(1.2,'08-bascule-2'),(1.8,'08-framboise')],[[0,1.45,965,570,.4,1]],[[0,'Tout *suit*']],3.6,cadres=[dict(r=r('08-avant.dv',6),t=.6,fin=1.2),dict(r=r('08-avant.ml',6),t=1.2,fin=1.8),dict(r=r('08-avant.af',6),t=1.8,fin=2.6)]),
 app('fin','Avant et après','proposition.docx',[(0,'08-verif')],[[0,1.45,942,570,.4,1]],[[0,'Aucun prix *n’a bougé*'],[2.4,'Commente CHARTE','appel']],4.6,cadres=[dict(r=r('08-verif.tot',12,0),t=.5,vert=1),dict(r=r('08-verif.tot',12,1),t=1.1,vert=1)]),
],[('entreprise, prix et documents inventés','700 €, 540 €, 120 €, 40 €, 90 €, 290 €')])
e9=ctr('09-phrase-6.env');k9=ctr('09-change-3.env');bt=ctr('09-ligne-0.bt');j1=ctr('09-ligne-1.j1');h1=ctr('09-ligne-1.h1')
cle=P['09-phrase-6.cle'];cle=cle if isinstance(cle[0],list) else [cle]
bl=[[P[f'09-etroit-1.b{i}'][q] for q in range(4)] for i in range(6)]
bl=bl[:4]+[[0,768,600,75]]+[[0,843+59*i,600,59] for i in range(4)]+bl[5:]
A="Page d’accueil"
code=code_de('09-etroit-1')
ecrire('09-croquis-page',[
 app('hook','Photos','IMG_2047.jpg',[(0,'09-visionneuse')],[[0,1.45,972,570]],[[0,'Ce croquis devient *une page*']],2.4),
 app('rature','Photos','IMG_2047.jpg',[(0,'09-visionneuse')],[[0,1.45,960,570,.4,1],[.3,2.3,1080,900,.7]],[[0,'Même raturé, *ça suffit*']],2.4),
 app('phrase','Claude',C,frappe('09-phrase',7,1.0,3.6),[[0,1.5,1110,600,.4,1],[.7,1.85,1110,800,.7]],[[0,'La photo, *puis la phrase*'],[3.9,'Précise *ce qui ne bouge pas*']],6.8,souris=[[-1,1000,1080],[.6,900,680,1],[1.1,1000,1130],[5.4,1000,1130],[6.2,e9[0],e9[1],1]],cadres=[dict(r=[c[0]-6,c[1]-5,c[2]+12,c[3]+10],t=4.0) for c in cle]),
 app('doute','Claude',C,[(0,'09-change-0')],[[0,1.85,405,560,.4,1]],[[0,'Un doute ? *Il demande*']],2.6,cadres=[dict(r=r('09-change-0.dou',12),t=.5)]),
 dict(type='accelere',id='accelere',code=code,secondes=148,etapes=[[0,'Lit le croquis'],[.1,'Pose le titre et le dessin'],[.42,'Le bouton, *en orange*'],[.55,'Recopie les 4 tarifs'],[.84,'Les 7 jours']],
  apercus=[dict(t0=.08,t1=.9,image=im('09-etroit-1'),blocs=bl)],cam=[[0,1.75,690,440,.4,1],[1.0,1.66,1275,560,.5]],etiquettes=[[0,'Il lit *ton dessin*'],[1.1,'Bloc par bloc, *en accéléré*']],min=7.0),
 app('change','Claude',C,frappe('09-change',4,1.0,2.2)+[(3.7,'09-change-4'),(4.6,'09-change-5')],[[0,1.45,1311,570,.4,1],[.9,1.8,405,930,.5],[3.9,1.45,1311,570,.6]],[[0,'Ta page est là'],[1.0,'Demande *un changement*'],[4.6,'Fond jaune, *tarifs en haut*']],7.2,souris=[[-1,300,1200],[3.4,k9[0],k9[1],1]],cadres=[dict(r=r('09-change-5.tar',4),t=5.2)]),
 app('fin','Petit Pas','page d’accueil',[(0,'09-ligne-0'),(1.1,'09-ligne-1'),(2.2,'09-ligne-2')],[[0,1.45,960,570,.4,1],[1.2,1.5,960,600,.5]],[[0,'Teste *le bouton*'],[3.0,'Commente CROQUIS','appel']],5.0,souris=[[-1,900,1100],[1.0,bt[0],bt[1],1],[1.7,j1[0],j1[1],1],[2.2,h1[0],h1[1],1]]),
],[('application et prix inventés','0 €, 3 €, 4 €, 5 €, 8 €')])

# Montages finaux du lot A (n°4, 5, 9) : sorties réelles des démonstrations du 26/12/2026. Les voix et coupes déjà faites sont gardées.
import json,os,re
W=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(W);C='claude.ai'
P=json.load(open(W+'/04-positions.json'));P9=json.load(open(W+'/09-positions.json'));Q=json.load(open(W+'/09-reel-positions.json'));E=Q['ecrans'];VO=json.load(open(W+'/voix.json'))
FI=json.load(open(W+'/04-fiche-positions.json'))['04-fiche-4.d']
ST='Dis ce texte comme une personne complice qui montre une astuce à un ami : souriante, vive mais posée, chaque mot bien articulé : '
im=lambda n:f'img/{n}.jpg'
def app(id,titre,adr,vues,cam,et,min,**k): return dict(type='app',id=id,titre=titre,adresse=adr,vues=[dict(t=t,image=im(n)) for t,n in vues],cam=cam,etiquettes=et,min=min,**k)
def tape(b,n,t0,t1): return [(0 if i==0 else round(t0+(t1-t0)*(i-1)/(n-2),2),f'{b}-{i}') for i in range(n)]
def r(v,m=8): return [v[0]-m,v[1]-m,v[2]+2*m,v[3]+2*m]
def ctr(v): return [round(v[0]+v[2]/2),round(v[1]+v[3]/2)]
def garder(n,d):
    f=f'{D}/{n}.json';o=json.load(open(f));d['voix']=VO[n];d['voix_style']=ST
    if o.get('force_end'):d['force_end']=o['force_end']
    json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)
src=lambda f,v,u:[dict(fait=f,valeur=v,url=u,date='2026-12-26')]
B='CONTENT/2026-12-26_lot-creatif-educatif/preuves/'
# ---------- 04 skill
ec=ctr(P['04-phrase-7.env']);ea=ctr(P['04-quatre-3.env']);aj=ctr(P['04-ajout-0.aj']);d=P['04-skill-6.d2']
garder('04-skill',dict(modele='ecran-biais',theme='papier',musique='vif',scenes=[
 app('hook','Claude',C,[(0,'04-historique')],[[0,1.45,1110,570]],[[0,'Tu recolles *encore* ça ?']],2.3,cadres=[dict(r=r(P['04-historique.rep'][i],6),t=.05+.4*i) for i in range(3)]),
 app('phrase','Claude',C,tape('04-phrase',8,.9,4.4),[[0,1.45,1110,570,.4,1],[.6,1.88,1110,900,.7]],[[0,'La même, *chaque mardi*'],[2.6,'Tape-la *une dernière fois*'],[5.6,'Ajoute : *fais-en un skill*']],8.0,souris=[[-1,1000,1010],[.6,900,760,1],[1.1,1000,1080],[6.6,1000,1080],[7.4,ec[0],ec[1],1]],cadres=[dict(r=r(P['04-phrase-7.cle']),t=5.7)],frappe=[.9,4.4]),
 app('fichier','newsletter-mardi','SKILL.md',[(0,'04-fiche-0'),(.45,'04-fiche-1'),(.95,'04-fiche-2'),(1.45,'04-fiche-3'),(1.95,'04-fiche-4')],[[0,1.45,930,600,.4,1],[2.5,1.5,915,470,.6]],[[0,'Claude *écrit ta méthode*'],[2.6,'Cette ligne *le déclenche*']],5.0,cadres=[dict(r=r(FI,8),t=2.9)],frappe=[.1,1.9]),
 app('ajout','Claude','claude.ai, tes skills',[(0,'04-ajout-0'),(1.05,'04-ajout-1')],[[0,1.6,1110,470,.4,1]],[[0,'Active-le *une seule fois*']],2.2,souris=[[-1,1000,760],[1.0,aj[0],aj[1],1]]),
 app('quatre','Claude',C,tape('04-quatre',4,1.9,2.9),[[0,1.5,1110,590,.4,1],[.4,1.88,1110,640,.6]],[[0,'Le mardi suivant'],[1.9,'Seulement *4 mots*']],4.2,souris=[[-1,1000,900],[3.7,ea[0],ea[1],1]],frappe=[1.9,2.9]),
 app('resultat','Claude',C,[(0,'04-resultat-0'),(2.6,'04-resultat-1'),(3.4,'04-resultat-2'),(4.2,'04-resultat-3'),(5.3,'04-resultat-4')],[[0,1.5,675,520,.4,1],[2.2,1.62,1466,470,.6],[5.0,1.62,1466,690,.5]],[[0,'Il ouvre *le bon skill*'],[2.4,'Ta méthode, *sans la répéter*']],7.6,cadres=[dict(r=r(P['04-resultat-0.util']),t=.4,fin=2.1)]+[dict(r=r(P[f'04-resultat-4.b{i}'],4),t=t,vert=1) for i,t in enumerate([2.8,3.6,4.4,5.5])]),
 app('fin','Newsletters','notes et newsletter',[(0,'04-verif')],[[0,1.45,632,570,.4,1]],[[0,'Vérifie *les faits*'],[2.7,'Commente SKILL','appel']],6.2,cadres=[dict(r=r(P['04-verif.n1']),t=.6,vert=1),dict(r=r(P['04-verif.b0'],4),t=1.3,vert=1)]),
],sources=src('test réel : skill créé puis relu dans une nouvelle demande ; newsletter et prix inventés pour l’exemple','450 €, 150 mots, 5 minutes, 3 fois',B+'04/')))
# ---------- 05 bug
o=json.load(open(D+'/05-ca-bug.json'));S={s['id']:s for s in o['scenes']}
S['accroche']['notes'][0].update(texte='« Ça marche pas »|ne suffit pas');S['accroche']['min']=2.1
S['bouton']['notes'][0]['fin']=1.2;S['bouton']['notes'][1]['t']=1.3;S['bouton']['cadres'][0]['t']=1.5;S['bouton']['min']=3.8
S['message']['notes'][0]['fin']=.9;S['message']['notes'][1]['t']=1.0;S['message']['min']=3.0
S['depuis']['notes'][0]['fin']=1.5;S['depuis']['notes'][1]['t']=1.6;S['depuis']['cadres'][0]['t']=1.7;S['depuis']['min']=3.7
S['demande']['min']=5.8;S['demande'].pop('conseil',None);S['accroche']['etiquettes']=[[0,'Ta page bugue ?']]
S['trouve']=dict(id='trouve',type='reponse',min=5.4,titre='Trouvé : *le prix effacé*',pas=178,lignes=[dict(icone='crosshair',texte='Cause : le code promo',t=1.5),dict(icone='circle-check',texte='Avec le code : 232 €',t=3.3),dict(icone='circle-check',texte='Sans le code : 290 €',t=3.8),dict(icone='circle-check',texte='Deux clics : 232 €',t=4.3)],cam=[1.02,889,500,0],apres=0,etiquettes=[[0,'Il répare, *puis il teste*']])
S['resultat'].update(min=3.9);S['resultat']['vues'][1]['t']=1.0;S['resultat']['vues'][0]['clic']=[560,882];S['resultat']['notes'][0]['t']=2.0
S['fin'].update(min=3.6,pas=178,titre='Quand *ça bugue*',etiquettes=[[0,'Commente BUG',True]])
o['scenes']=[S[k] for k in('accroche','bouton','message','depuis','demande','trouve','resultat','fin')]
o['sources']=src('test réel : page de démonstration réparée par un agent neuf avec la seule phrase affichée ; page et prix inventés','290 €, 232 €, 4 infos',B+'05/')
garder('05-ca-bug',{k:v for k,v in o.items() if k!='force_end'})
# ---------- 09 croquis
cle=P9['09-phrase-6.cle'];cle=cle if isinstance(cle[0],list) else [cle];e9=ctr(P9['09-phrase-6.env']);k9=ctr(E['09-reel-change-3.env']);bt=ctr(Q['ctaSite']);z=688/430
ok=ctr([616+51*z,8+558*z,328*z,73*z])
code=[l[:76] for l in re.sub(r'<style>.*?</style>','<style>/* … */</style>',re.sub(r'base64,[^)]*',' … ',open(W+'/09-page-reelle-1.html').read()),flags=re.S).split('\n') if l.strip()]
code=[l for l in code if not re.search(r'\d[\d .,]*\s?(%|€|\$|k\b|M\b|milli|fois|×)',l)][:200]
K=600/430;sy=Q['sy'];bk=lambda k,h=0:[round(max(0,Q[k]['x']*K-6)),round((Q[k]['y']-sy)*K)-6,round(min(600,Q[k]['width']*K+16)),round((h or Q[k]['height'])*K)+14]
garder('09-croquis-page',dict(modele='ecran-biais',theme='papier',musique='vif',scenes=[
 app('hook','Photos','IMG_2047.jpg',[(0,'09-visionneuse')],[[0,1.45,972,570]],[[0,'Ce croquis devient *une page*']],2.4),
 app('rature','Photos','IMG_2047.jpg',[(0,'09-visionneuse')],[[0,1.45,960,570,.4,1],[.2,2.3,1080,900,.7]],[[0,'Même raturé, *ça suffit*']],2.6),
 app('phrase','Claude',C,tape('09-phrase',7,1.0,4.0),[[0,1.5,1110,600,.4,1],[.7,1.85,1110,800,.7]],[[0,'La photo, *puis la phrase*'],[3.6,'Précise *ce qui ne bouge pas*']],7.0,souris=[[-1,1000,1080],[.6,900,680,1],[1.1,1000,1130],[5.8,1000,1130],[6.5,e9[0],e9[1],1]],cadres=[dict(r=[c[0]-6,c[1]-5,c[2]+12,c[3]+10],t=4.1) for c in cle],frappe=[1.0,4.0]),
 dict(type='accelere',id='accelere',fichier_code='page.html',code=code,secondes=70,etapes=[[0,'Lit ton écriture'],[.12,'Pose le titre'],[.26,'Dessine le téléphone'],[.42,'Le bouton, *en orange*'],[.55,'Recopie les 4 tarifs'],[.74,'Les 7 jours'],[.88,'Teste le bouton']],
  apercus=[dict(t0=-.1,t1=.44,image=im('09-reel-etroit-1'),blocs=Q['a1']),dict(t0=.52,t1=.9,image=im('09-reel-etroit-2'),blocs=[[0,0,600,300],bk('tar1'),[0,round((Q['sem1']['y']-sy)*K),600,round(Q['sem1']['height']*K)]])],
  cam=[[0,1.75,690,440,.3,1],[.45,1.66,1275,560,.45]],etiquettes=[[0,'Il lit *ton dessin*'],[.8,'Bloc par bloc, *en accéléré*']],min=6.6),
 app('compris','Ton croquis, ta page','page.html',[(0,'09-reel-duo-0'),(2.75,'09-reel-duo-1')],[[0,1.45,960,570,.4,1]],[[0,'Rayé ? *Il garde 3 €*'],[2.75,'Et le bouton *est orange*']],5.0,cadres=[dict(r=r(Q['duo0']['cro'],6),t=.5,fin=2.75),dict(r=r(Q['duo0']['page'],2),t=1.1,fin=2.75,vert=1),dict(r=[1090,50,238,190],t=3.0),dict(r=r(Q['duo1']['page'],2),t=3.4,vert=1)]),
 app('change','Claude','page.html',tape('09-reel-change',4,.5,1.9)+[(2.6,'09-reel-change-4'),(3.3,'09-reel-change-5')],[[0,1.8,405,930,.4,1],[2.75,1.45,1311,700,.5]],[[0,'Demande *un changement*'],[3.3,'Fond jaune, *tarifs en haut*']],5.4,souris=[[-1,300,1200],[2.4,k9[0],k9[1],1]],cadres=[dict(r=r(Q['tarPan'],4),t=3.8)],frappe=[.5,1.9]),
 app('fin','Petit Pas','page.html',[(0,'09-reel-site-1'),(.9,'09-reel-site-2'),(1.7,'09-reel-site-3'),(2.7,'09-reel-site-4')],[[0,1.45,960,570,.4,1],[.95,1.45,960,730,.4]],[[0,'Teste *le bouton*'],[2.9,'Commente CROQUIS','appel']],5.5,souris=[[-1,900,1100],[.85,bt[0],bt[1],1],[1.5,900,1050],[2.6,ok[0],ok[1],1]]),
],sources=src('test réel : page construite par un agent neuf à partir du dessin ; application et prix inventés','70 s, 0 €, 3 €, 4 €, 5 €, 8 €, 7 jours',B+'09/')))

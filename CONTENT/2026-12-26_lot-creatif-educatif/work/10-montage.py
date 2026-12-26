import json,os,re
W=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(W);f=D+'/10-bilan-vendredi.json';o=json.load(open(f));P=json.load(open(W+'/10-positions.json'))
im=lambda n:f'img/10-{n}.jpg';r=lambda v,m=7:[round(v[0]-m),round(v[1]-m),round(v[2]+2*m),round(v[3]+2*m)];c=lambda v:[round(v[0]+v[2]/2),round(v[1]+v[3]/2)]
def app(id,t,a,vues,cam,et,min,**k): return dict(type='app',id=id,titre=t,adresse=a,vues=[dict(t=x,image=im(n)) for x,n in vues],cam=cam,etiquettes=et,min=min,**k)
code=[l[:76] for l in open(D+'/preuves/10/bilan.html').read().split('\n') if l.strip() and not re.search(r'\d[\d .,]*\s?(%|€|\$|k\b|M\b|milli|fois|×)|&#8239;',l)][:200]
e=c(P['10-phrase-7.env']);cl=P['10-phrase-7.cle'];cl=cl if isinstance(cl[0],list) else [cl];sr=P['10-verif.sar'];sr=sr if isinstance(sr[0],list) else [sr]
q=lambda k,m=0:[max(0,x) if i<2 else x for i,x in enumerate(r(P[k],m))]
N=[P[f'10-page.n{i}'] for i in range(4)]
json.dump(dict(modele='ecran-biais',theme='papier',musique='aucune',voix=o['voix'],voix_style=o['voix_style'],scenes=[
 app('hook','Ma semaine','ven. 18 déc., 16 h',[(0,'hook')],[[0,1.45,932,570]],[[0,'Ta semaine : *combien ?*'],[1.6,'Et qui a payé *2 fois ?*']],3.0),
 app('fichiers','Ma semaine','4 fichiers',[(0,'quatre')],[[0,1.45,932,570,.4,1]],[[0,'La réponse est *éparpillée*']],5.8,cadres=[dict(r=r(P['10-quatre.'+k],2),t=t,fin=g) for k,t,g in(('a',2.4,3.3),('b',3.3,4.1),('c',4.1,4.9),('d',4.9,5.8))]),
 app('phrase','Claude','claude.ai',[(t,f'phrase-{i}') for i,t in enumerate([0,.8,1.3,1.8,2.3,2.9,4.1,4.7])],[[0,1.55,1110,420,.4,1],[.5,1.8,1110,560,.6]],[[0,'Tes *4 fichiers*'],[1.4,'Une page, *4 réponses*'],[3.7,'La phrase *qui change tout*']],6.5,souris=[[-1,1000,900],[.5,900,440,1],[.9,1000,860],[5.4,1000,860],[6.0,e[0],e[1],1]],cadres=[dict(r=r(x,5),t=4.95) for x in cl],frappe=[.8,4.7]),
 dict(type='accelere',id='accelere',fichier_code='bilan.html',code=code,secondes=54,etapes=[[0,'Lit les 4 fichiers'],[.2,'Additionne les paiements'],[.4,'Compte les abonnés'],[.58,'Cherche les messages sans réponse'],[.76,'Croise les fichiers'],[.9,'Écrit la page']],
  apercus=[dict(t0=-.1,t1=.46,image=im('etroit-1'),blocs=[q('10-etroit-1.'+k) for k in 'hab']),dict(t0=.52,t1=.92,image=im('etroit-2'),blocs=[q('10-etroit-2.'+k) for k in 'abc'])],
  cam=[[0,1.75,690,440,.4,1],[.5,1.66,1275,560,.45]],etiquettes=[[0,'Il compte, *il croise*'],[.9,'Fini en *54 secondes*']],min=4.8),
 app('page','bilan.html','ta semaine sur une page',[(0,'page-1'),(2.05,'page-2'),(3.25,'page-3')],[[0,2.0,700,480,.4,1],[2.0,2.0,1190,480,.45],[3.2,2.0,700,900,.45]],[[0,'Encaissé'],[2.1,'Nouveaux abonnés'],[3.3,'À qui *répondre*']],5.0,cadres=[dict(r=r(N[0],4),t=.3,fin=2.0,vert=1),dict(r=r(N[1],4),t=2.4,fin=3.2,vert=1),dict(r=r(N[2],4),t=3.6)]),
 app('bizarre','bilan.html','ce qui paraît bizarre',[(0,'bizarre'),(2.45,'lettre')],[[0,1.45,932,540,.4,1]],[[0,'Un client a payé *deux fois*'],[2.45,'Et personne *n’a répondu*']],5.0,cadres=[dict(r=[590,150,410,110],t=.7,fin=2.45),dict(r=r(P['10-lettre.rep'],8),t=3.4)]),
 app('verif','Ma semaine','paiements.csv',[(0,'verif')],[[0,1.45,932,570,.4,1],[.5,1.5,925,500,.6]],[[0,'Vérifie *dans ton fichier*']],3.4,cadres=[dict(r=[sr[0][0]+2,sr[0][1],sr[0][2]-4,sr[0][3]*2],t=.9)]),
 app('fin','bilan.html','ta semaine sur une page',[(0,'entier')],[[0,1.45,932,585,.4,1]],[[0,'Commente BILAN','appel']],2.9),
],sources=[dict(fait='test réel : bilan écrit par un agent neuf à partir de quatre fichiers d’exemple inventés ; comptes revérifiés à la main',valeur='1 708 €, 24 abonnés, 2 clients, 54 s, 290 €',url='CONTENT/2026-12-26_lot-creatif-educatif/preuves/10/',date='2026-12-26')]),open(f,'w'),ensure_ascii=False,indent=1)

import json,os,re
W=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(W);f=D+'/08-charte.json';d=json.load(open(f));P=json.load(open(W+'/08-positions.json'));S={s['id']:s for s in d['scenes']}
r=lambda v,m=7:[v[0]-m,v[1]-m,v[2]+2*m,v[3]+2*m]
g=lambda k:r(P['08-framboise.'+k])
code=re.sub(r'base64,[^)"]*',' … ',open(D+'/preuves/08/v-page-de-vente.html').read());code=[l[:76] for l in code.split('\n') if l.strip() and not re.search(r'\d[\d .,]*\s?(%|€|\$|k\b|M\b|milli|fois|×)',l)][:200]
S['hook']['min']=2.2;S['charte'].update(min=3.0,cadres=[dict(r=r(P['08-charte.lo'],10),t=1.35,fin=1.85),dict(r=r(P['08-charte.coul'],8),t=1.85,fin=2.35),dict(r=r(P['08-charte.ti'],10),t=2.35)]);S['phrase']['min']=6.6
a=S['accelere'];a.update(secondes=127,code=code,fichier_code='page-de-vente.html',min=5.6)
a['cam']=[[0,1.75,690,440,.3,1],[.5,1.66,1275,560,.45]];a['etiquettes'][1][0]=.9;a['apercus'][0]['t0']=-.1
a['apercus'][0]['blocs']=[[20,20,560,120],[20,140,560,130],[20,270,560,230],[20,500,560,220],[20,760,560,150],[20,910,560,349],[20,1290,560,90]]
a['apercus'][1]['blocs']=[[20,20,560,130],[20,150,560,190],[20,340,560,100],[20,440,560,280],[20,760,560,86],[20,860,560,86],[20,960,560,100]]
S['apres'].update(min=3.6);S['apres']['vues'][1]['t']=.8;S['apres']['etiquettes'][1][0]=.8
S['demande']['min']=3.6
S['suit'].update(min=3.2,cadres=[dict(r=g('dv'),t=.6,fin=1.2),dict(r=g('ml'),t=1.2,fin=1.8),dict(r=g('af'),t=1.8,fin=2.6)])
S['fin'].update(min=5.4,cam=[[0,1.45,942,570,.4,1],[1.2,1.49,940,600,.6]],cadres=[dict(r=r(P['08-verif.tot'][i],4),t=t,vert=1) for i,t in enumerate([.6,1.4])],etiquettes=[[0,'Aucun prix *n’a bougé*'],[3.0,'Commente CHARTE','appel']])
d['sources']=[dict(fait='test réel : trois fichiers modifiés par un agent neuf, mots et montants comparés par script ; marque et prix inventés',valeur='127 s, 3 documents, 700 €',url='CONTENT/2026-12-26_lot-creatif-educatif/preuves/08/',date='2026-12-26')]
json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)

import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));f=D+'/06-article-3-contenus.json';d=json.load(open(f));S={s['id']:s for s in d['scenes']}
im=lambda n:'img/'+n+'.jpg'
S['article'].update(min=2.6);S['phrase'].update(min=9.9,taille=66,frappe=[1.0,8.4])
S['agents'].update(min=4.4,vues=[dict(t=round(.2+.2*i,2) if i else 0,image=im(f'06-agents-{i:02d}')) for i in range(15)])
S['carrousel'].update(min=3.6,vues=[dict(t=round(.75*i,2),image=im(f'06-carrousel-{i}')) for i in range(5)])
S['post'].update(min=2.4);S['script'].update(min=2.8)
S['fin'].update(min=5.4,vues=[dict(t=t,image=im(f'06-meme-fond-{i}')) for i,t in enumerate([0,.7,1.2,1.7])],etiquettes=[[0,'Mêmes erreurs, *3 formes*'],[2.9,'Commente ARTICLE',1]])
d['sources']=[dict(fait='test réel : trois agents lancés en même temps sur le même article ; article et marque inventés',valeur='3 agents, 5 slides, 30 s, 190 €, 4 semaines',url='CONTENT/2026-12-26_lot-creatif-educatif/preuves/06/',date='2026-12-26')]
json.dump(d,open(f,'w'),ensure_ascii=False,indent=1)

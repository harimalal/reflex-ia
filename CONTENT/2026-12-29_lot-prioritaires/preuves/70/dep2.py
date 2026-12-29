import json,re,concurrent.futures as cf
exec(open('dep.py').read().split('a=dict')[0])
def p(i):
    t=call(dict(resource_id="34ca3062-5d5f-4295-869d-546e0d4a81d9",filter_column="annee",filter_value="2026",page_size=100,page=i));d=json.loads(re.search(r'data: (.*)',t)[1])['result']['content'][0]['text'];return [dict(re.findall(r'^\s+(\w+): (.*)$',b,re.M)) for b in d.split('Row ')[1:]]
with cf.ThreadPoolExecutor(3) as x: L=[r for l in x.map(p,range(1,10)) for r in l]
print(len(L),sorted({r['carburant'] for r in L}))
E_=[r for r in L if r['carburant'].lower().startswith(('electrique','électrique'))];print(sorted({r['carburant'] for r in E_}),len(E_))
D={r['geocode_departement']:[r['libelle_departement'],int(float(r['numerateur'])),int(float(r['denominateur'])),float(r['valeur'])] for r in E_}
json.dump(D,open('dep.json','w'),ensure_ascii=False)
for k in(1,3): print(sorted(D.values(),key=lambda v:-v[k])[:5],sorted(D.values(),key=lambda v:v[k])[:3])
print('90' in D,'13' in D,sum(v[1] for v in D.values()))

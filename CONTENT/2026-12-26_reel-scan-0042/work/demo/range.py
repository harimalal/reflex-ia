import os,shutil,hashlib,csv
L="""A PAYER !!|2026-06-01|SCI des Tanneurs|640,00|19
Document sans titre (2)|2026-01-18|Cabinet Orlu|346,80|ORL-26548
Document sans titre|2026-03-01|SCI des Tanneurs|640,00|16
IMG_8829|2026-05-01|SCI des Tanneurs|640,00|18
IMG_8830|2026-05-13|Garage Montbrun|130,80|2026/572
IMG_8831|2026-01-24|Taxi Mirabel|25,40|8764
IMG_8832|2026-02-15|Télécom Nordane|65,90|TN914
IMG_8834|2026-01-17|Transports Belleroche|93,00|BR226
IMG_8835|2026-06-09|Télécom Nordane|65,90|TN327
IMG_8840|2026-05-19|Quincaillerie Pivot|30,80|6418
IMG_8841|2026-01-12|Papeterie du Loriot|32,94|L627
IMG_8902|2026-01-01|SCI des Tanneurs|640,00|14
PJ mail|2026-02-14|Librairie Passe-Page|12,50|1001
download (4)|2026-06-10|Quincaillerie Pivot|25,40|6562
facture (1)|2026-02-10|Télécom Nordane|41,88|TN987
facture (2)|2026-04-23|Taxi Mirabel|2,00|2975
facture (3) FINAL|2026-04-07|Transports Belleroche|10,20|BR221
facture (3)|2026-04-07|Transports Belleroche|10,20|BR221
facture-2|2026-01-20|Taxi Mirabel|2,00|6454
facture|2026-02-01|SCI des Tanneurs|640,00|15
imprimeur|2026-01-09|Imprimerie Vasselin|280,20|FA26-237
nouveau scan|2026-05-14|Télécom Nordane|65,90|TN114
pour le compta|2026-02-11|Station Grand-Ouest|70,08|9792
sans nom|2026-03-17|Papeterie du Loriot|73,14|L980
scan_0031|2026-05-11|Station Grand-Ouest|64,18|6232
scan_0032|2026-01-26|Cabinet Orlu|78,00|ORL-26740
scan_0033|2026-04-25|Café Sardine|25,10|3341
scan_0034|2026-04-17|Hôtel du Petit Quai|133,20|PQ-784
scan_0036|2026-06-17|Traiteur Amarante|43,80|AM-975
scan_0037|2026-01-26|Menuiserie Tasseau|258,00|MT-565
scan_0038|2026-03-27|Hôtel du Petit Quai|121,20|PQ-922
scan_0039|2026-05-06|Traiteur Amarante|281,40|AM-391
scan_0040|2026-01-10|Café Sardine|6,20|5087
scan_0041|2026-03-12|Imprimerie Vasselin|486,00|FA26-311
scan_0042|2026-03-12|Imprimerie Vasselin|486,00|FA26-311
scan_0043||Café Sardine||
scan_0044|2026-02-16|Papeterie du Loriot|136,44|L861
scan_0045|2026-01-09|Cabinet Orlu|346,80|ORL-26403
ticket 2|2026-02-02|Café Sardine|17,10|1723
ticket|2026-01-26|Atelier Cobalt|408,00|C26-271""".split('\n')
M=['01-janvier','02-février','03-mars','04-avril','05-mai','06-juin'];o='rangé';rows=[]
assert len(L)==40==len(os.listdir('copie'))
if os.path.exists(o): shutil.rmtree(o)
note={'facture (3) FINAL':'Copie exacte de « facture (3) »','scan_0042':'Même facture que « scan_0041 » : payée le 20/03 ET le 09/04','scan_0043':'Date et montant illisibles','scan_0045':'','Document sans titre (2)':'Deux « Tenue du mois » en janvier (09/01 et 18/01), même montant : à demander'}
for l in L:
    f,d,n,m,num=l.split('|')
    if not d: dos,nom='À vérifier',f'À VÉRIFIER_{n}_date et montant illisibles.pdf'
    elif f in('facture (3) FINAL','scan_0042'): dos,nom='À vérifier',f'{d}_{n}_{m}€ (doublon).pdf'
    else: dos,nom=M[int(d[5:7])-1],f'{d}_{n}_{m}€.pdf'
    os.makedirs(f'{o}/{dos}',exist_ok=True); assert not os.path.exists(f'{o}/{dos}/{nom}'),nom
    shutil.copy(f'copie/{f}.pdf',f'{o}/{dos}/{nom}'); rows.append([f+'.pdf',nom,dos,d,n,num,m,note.get(f,'')])
rows.sort(key=lambda r:(r[3] or '9',r[1]))
with open(o+'/tableau.csv','w',encoding='utf-8-sig',newline='') as h: w=csv.writer(h,delimiter=';');w.writerow('ancien nom;nouveau nom;dossier;date;fournisseur;numéro;montant TTC;remarque'.split(';'));w.writerows(rows)
ok=[r for r in rows if r[2]!='À vérifier'];tot=sum(int(r[6].replace(',','')) for r in ok)
print(len(ok),'rangés,',len(rows)-len(ok),'à vérifier, total hors doublons',tot/100,'€')
for m in M: print(m,sum(r[2]==m for r in rows),end=' ; ')
s=sorted(int(r[5]) for r in rows if r[4]=='SCI des Tanneurs');print('\nloyers',s,'manque',[x for x in range(s[0],s[-1]) if x not in s])

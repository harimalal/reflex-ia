from q import *
import re,statistics as st,sys
Q="Je vends une formation en ligne à 290 €. Est-ce que je la passe à 390 € ?"
P="Écris un court post LinkedIn pour annoncer que ma formation en ligne ouvre lundi."
T={'base':Q,'L99':"L99 "+Q,'OODA':"OODA "+Q,'godmode':Q+" /godmode",'ultra':"ultrathink "+Q,'phrase':Q+" Commence par oui ou non. Puis donne la raison principale, et ce qui te ferait changer d'avis.",
'post':P,'ghost':P+" /ghost",'postphrase':P+" Écris comme si j'en parlais à un ami : phrases courtes, pas d'emoji, pas de hashtag, pas de slogan."}
m=sys.argv[1];R=lot([(T[k],m) for k in T for _ in range(8)],f't8-{m}.json',9)
for k in T:
    X=[x for x in R if x['q']==T[k]];r=[x['r'] for x in X]
    print(m,k,'mots',round(st.mean(len(a.split()) for a in r)),'tok',round(st.mean(x['tok'] for x in X)),'emoji',sum(bool(re.search('[\U0001F300-\U0001FAFF✅👉]',a)) for a in r),'#',sum('#' in a and bool(re.search(r'#\w',a)) for a in r),'—',sum('—' in a for a in r),'ouvre par oui/non',sum(bool(re.match(r'\W*(oui|non)\b',a,re.I)) for a in r))
for k in T: print('\n###',k,[x['r'] for x in R if x['q']==T[k]][0][:420])

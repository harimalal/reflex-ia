# « Humanise ce texte » contre une liste de tics interdits + un exemple à soi. Tics comptés par expression, pas à l'avis.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
from collections import Counter
TICS={'tiret long':r'—|–','n’hésite':r"n['’]h[ée]site",'ravi':r'\bravie?s?\b','accompagner':r'accompagn','emoji':r'[\U0001F300-\U0001FAFF\u2728\u2705\u2764]','pas X mais Y':r"(ce n['’]est pas|pas (seulement|juste|qu['’]un))[^.!?]{0,80}(mais|c['’]est)",'véritable':r'v[ée]ritable','plongez':r'plonge','clé en main':r'cl[ée]s? en main','sur-mesure':r'sur[- ]mesure','j’espère que':r"j['’]esp[èe]re que",'en toute':r'en toute','pas à pas':r'pas à pas','découvrir':r'découvr','booster':r'boost|transform|propuls|r[ée]volution','gras':r'\*\*'}
n=lambda t:{k:len(re.findall(v,t,re.I)) for k,v in TICS.items() if re.search(v,t,re.I)}
B="Écris un mail à mes clients : ma formation en ligne « Vendre sur Instagram » ouvre lundi, 12 places, 290 €."
base=lot([(B,'opus')]*6,ICI+'/71/base.json',6)
EX="Exemple d'un vrai mail de moi : « Salut Léa, petit mot rapide. J'ai rouvert le groupe du mardi, il reste 4 places. On bosse sur ta page, en direct, et tu repars avec. Si ça te tente, réponds juste oui. À mardi, Sam »"
A=[("Humanise ce texte. Donne seulement le mail.\n\n"+b['r'],'opus') for b in base for _ in range(2)]
C=[("Réécris ce mail comme si c'était moi. "+EX+" Copie ma façon d'écrire : mes phrases courtes, mon salut, ma fin. Interdits : tiret long, emoji, gras, « n'hésite pas », « ravi », « accompagner », « transformer », « ce n'est pas X, c'est Y ». Garde les faits, n'invente rien. Donne seulement le mail.\n\n"+b['r'],'opus') for b in base for _ in range(2)]
R=lot(A+C,ICI+'/71/r.json',8);
for nom,L in(('base',base),('humanise',R[:12]),('à moi',R[12:])):
    T=[sum(n(x['r']).values()) for x in L];print(nom,'tics',T,'moy',sum(T)/len(T),'mots',sum(len(x['r'].split()) for x in L)//len(L),sum((Counter(n(x['r'])) for x in L),Counter()).most_common(8))
print(base[0]['r'],'\n-----\n',R[0]['r'],'\n-----\n',R[12]['r'],'\n---\n',R[14]['r'])

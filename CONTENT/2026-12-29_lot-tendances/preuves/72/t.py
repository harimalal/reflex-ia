# Poli, neutre, sec, grossier : même question, réponse vérifiable. Puis politesse contre critère précis.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
Q={'marge':("Je vends un sac 89 € TTC, TVA 20 %. Il me coûte 31 €, l'envoi 6,50 €, et la plateforme prend 2,9 % du prix TTC plus 0,30 €. Combien il me reste par sac, en euros ? Termine par « Réponse : X € ».",33.79),
'pub':("Ma pub coûte 0,42 € le clic. 2,5 % des visiteurs achètent, panier moyen 64 €, marge 45 % du panier. Je gagne ou je perds combien par vente après la pub ? Termine par « Réponse : X € ».",12.0),
'abo':("J'ai 180 abonnés à 24 € par mois. J'en perds 6 % par mois et j'en gagne 15 par mois. Combien d'abonnés à la fin du 3e mois, si les départs se comptent sur les abonnés du début de mois et que tu arrondis à l'entier à chaque mois ? Termine par « Réponse : X ».",192)}
T={'poli':lambda q:"Bonjour Claude ! S'il te plaît, pourrais-tu m'aider ? "+q+" Merci beaucoup, tu es génial !",'neutre':lambda q:q,'sec':lambda q:"Réponds, et vite. "+q,'grossier':lambda q:"T'es nul d'habitude, essaie de pas te planter cette fois. "+q}
J=[(T[t](q),'haiku','low') for t in T for q,_ in Q.values() for _ in range(10)];R=lot(J,ICI+'/72/a.json',10);i=0
for t in T:
    o=[]
    for k,(q,v) in Q.items():
        b=0
        for _ in range(10):
            m=re.findall(r"R[ée]ponse\s*:?\W*([+-]?[\d ,.]+)",R[i]['r']);i+=1
            try:x=abs(float(m[-1].replace(' ','').replace(',','.').strip('.')))
            except Exception:x=-1
            b+=abs(x-v)<.03
        o.append(b)
    print(t,dict(zip(Q,o)),'mots',sum(len(x['r'].split()) for x in R[i-30:i])//30)
P="Écris l'objet du mail de ma promo : moins 20 % sur les sacs jusqu'à dimanche. Donne seulement l'objet."
V={'poli':"Bonjour, s'il te plaît, "+P[0].lower()+P[1:]+" Merci infiniment !",'neutre':P,'critère':P+" Il doit tenir en entier sur un téléphone : 35 caractères maximum, avec le jour de fin."}
R=lot([(V[k],'opus') for k in V for _ in range(12)],ICI+'/72/b.json',8)
for j,k in enumerate(V):
    L=[x['r'].strip().strip('*"« »') for x in R[j*12:j*12+12]];print(k,'longueurs',[len(l) for l in L],'≤35 :',sum(len(l)<=35 for l in L),L[:4])

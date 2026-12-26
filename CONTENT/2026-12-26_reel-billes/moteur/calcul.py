# Calcul du nombre de billes : 1 bille = 1 scénario complet (1 déclencheur + N actions) payé par 1 dollar. Troncature, jamais d'arrondi au-dessus.
import math
EUR=1.0704  # BCE, 18/12/2026
def billes(prix,unites,par_scenario): return unites/par_scenario/prix
for titre,z,m,n in (("ANNUEL (retenu)",19.99,12,20),("MENSUEL",29.99,16,24)):
    print(titre)
    for N in (1,3,6,7,10):
        a,b,c=billes(z,750,N),billes(m,10000,N+1),billes(n*EUR,2500,1); print(f"  {N:2} actions : Zapier {a:7.2f} -> {math.floor(a):4} | Make {b:7.2f} -> {math.floor(b):4} | n8n Cloud {c:7.2f} -> {math.floor(c):4}")
print("Make, ancien prix 9 $ :",10000/4/9,"| n8n si facturé 20 $ :",2500/20)
print("Scénarios par mois (3 actions) : Zapier",750/3,"Make",10000/4,"n8n",2500)

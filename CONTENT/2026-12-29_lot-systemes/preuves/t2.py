# Nouveaux essais après le 1er tour de notes.
exec(open(__file__.replace('t2.py','t.py')).read().split("if __name__")[0])
C81='''Rôle : tu m'aides à choisir mon outil de vente, sans me pousser vers le plus cher.
Contexte : je vends un coaching à des indépendantes. J'ai 120 contacts, 1 offre, 2 ventes par mois. Budget : 30 € par mois.
Prix relevés : Systeme.io gratuit jusqu'à 2 000 contacts, 3 tunnels, 1 formation. GoHighLevel 97 $ par mois. ClickFunnels 97 $ par mois. Kajabi 179 $ par mois.
Mission : dis-moi l'outil le moins cher qui couvre mes besoins d'aujourd'hui.
Format : l'outil, pourquoi en 2 lignes, et la limite précise qui me fera en changer.
Limites : n'invente aucun prix ni aucune fonction.'''
a=sys.argv[1]
if a=='81': run(C81,{},'81/essais.json',tools='Read')
if a=='84': run("Résume mes notes d'appel : notes.txt.",{'notes.txt':NOTES},'84/sans-resume.json')
P82='''Voici mon automatisation : un paiement la déclenche, puis contrat, facture, accès, mail écrit par l'IA, rappel.
Elle tourne 200 fois par mois.
Calcule ce que compteraient Zapier (actions réussies, déclencheur gratuit), Make (un crédit par module) et n8n (une exécution par scénario entier).
Montre le calcul. N'invente aucun prix.'''
if a=='82': run(P82,{},'82/essais.json',tools='Read')
P82b=P82+'''\nPremiers paliers payants relevés : Zapier 750 tâches, Make 10 000 crédits, n8n 2 500 exécutions.
Pour chaque outil, dis si mon volume rentre dans ce premier palier.'''
if a=='82b': run(P82b,{},'82/essais-palier.json',tools='Read')

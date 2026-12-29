# Six pages à envoyer en message privé ; elles s'ouvrent sur LE bloc promis. python3 outils/ressources.py
import os,html
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=open(D+'/../2026-12-26_lot-claude-fonctions/ressources/APPLI_excel-en-application.html').read()
style=T[T.index('<style>'):T.index('</head>')].replace('.q p{margin:0}','.q p{margin:0;white-space:pre-line}');fin=T[T.index('</main>'):]
q=lambda t:f'<div class="q"><p>{html.escape(t,quote=False)}</p><button type="button">Copier</button></div>'
ul=lambda *l:'<ul>'+''.join(f'<li>{x}</li>' for x in l)+'</ul>'
def page(nom,titre,desc,intro,systeme,verif,exemple):
    c='<h2>Le système à copier-coller</h2><p>Remplis les cases entre crochets, puis colle tout dans Claude :</p>'+q(systeme)+'<h2>Vérifie</h2>'+ul(*verif)+'<h3>Ce qu’on a testé</h3><p>'+exemple+'</p>'
    open(f'{D}/ressources/{nom}.html','w').write(f'<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>{titre}</title>\n<meta name="description" content="{desc}">\n{style}</head><body><main><h1>{titre}</h1><p>{intro}</p>{c}{fin}')
import json
P=D+'/preuves/'
def pr(f): return json.load(open(P+f))
page('81_REFLEXIA_choisir-ou-vendre','Où vendre ton coaching','La consigne pour choisir ton outil de vente selon ton étape, avec les prix relevés.','Ne commence pas par le plus cher. <mark>Change d’outil quand une limite te bloque.</mark>',
"Rôle : tu m'aides à choisir mon outil de vente, sans me pousser vers le plus cher.\nContexte : je vends [mon offre] à [mes clientes]. J'ai [nombre] contacts, [nombre] offres, [nombre] ventes par mois. Budget : [montant] par mois.\nMission : dis-moi l'outil le moins cher qui couvre mes besoins d'aujourd'hui, parmi Systeme.io, GoHighLevel, ClickFunnels et Kajabi.\nFormat : l'outil, pourquoi, et la limite précise qui me fera en changer.\nLimites : n'invente aucun prix. Si tu n'es pas sûr d'un tarif, écris [À VÉRIFIER SUR LE SITE].",
['Prix par mois relevés le 29 décembre 2026 sur des sites tiers, pas sur les pages officielles : Systeme.io gratuit (2 000 contacts, 3 tunnels, 1 formation), GoHighLevel 97 $, ClickFunnels 97 $, Kajabi 179 $ (143 $ payé à l’année).','Ouvre la page de prix de l’outil avant de payer.','Les notes (GoHighLevel 18/20, Systeme.io 15/20, ClickFunnels 14/20) viennent de la <a href="https://reflex-ia.com/blog/">grille de notre comparatif</a>.'],
'Cette vidéo n’est pas un essai des outils : elle reprend la grille du comparatif Reflex IA et des prix relevés le 29 décembre 2026. La consigne ci-dessus n’a pas été testée telle quelle.')
page('82_SYSTEME_compter-avant-de-choisir','Compte avant de choisir','Le calcul à faire avant de choisir Zapier, Make ou n8n.','Les trois outils ne comptent pas la même chose. <mark>Compare la facture, pas le chiffre.</mark>',
"Voici mon automatisation, étape par étape : [ce qui la déclenche, puis chaque action].\nElle tourne environ [nombre] fois par mois.\n\nCalcule ce que compteraient Zapier (actions réussies, déclencheur gratuit), Make (un crédit par module exécuté) et n8n (une exécution par scénario entier).\nMontre le calcul. N'invente aucun prix : dis-moi quelle ligne de chaque page de prix je dois lire.",
['Règles de comptage relevées le 29 décembre 2026 sur des sites tiers : vérifie sur la page de l’outil.','Une tâche, un crédit et une exécution n’ont pas le même prix.','Make peut aussi compter des vérifications à vide.'],
'Exemple calculé, pas mesuré : 1 paiement et 5 actions, 200 fois par mois. Zapier : 1 000 tâches. Make : environ 1 200 crédits. n8n : 200 exécutions.')
page('83_CODE_claude-md-de-ton-activite','La mémoire de ton activité','Le fichier CLAUDE.md en cinq blocs, à remplir.','Une page lue au début de chaque session. <mark>Tu ne te représentes plus.</mark>',
"# Mon activité\nJe suis [métier]. Je m'appelle [prénom].\n## Mes clients\n[Qui ils sont, en une phrase].\n## Mon offre\n« [Nom] » : [contenu], [prix], [paiement]. [Places ou délais].\n## Comment j'écris\n[Je tutoie ou je vouvoie]. Phrases courtes. Une seule question à la fin.\nJamais : « [tes mots interdits] ».\n## Règles\nJamais de [remise]. Jamais de fausse urgence.",
['Enregistre ce texte dans un fichier nommé CLAUDE.md, à la racine de ton dossier.','Vise moins de 200 lignes.','Jamais de mot de passe ni de donnée d’une cliente dedans.','Demande un message, puis relis les prix et les dates.'],
'Une entreprise inventée, quatre essais de chaque côté avec Claude Sonnet. Sans le fichier : aucun message signé du prénom. Avec : quatre sur quatre signés, au « tu ». <a href="https://code.claude.com/docs/en/memory">Documentation officielle</a>.')
S84=pr('84/avec.json')['fichiers']['.claude/skills/apres-appel/SKILL.md']
page('84_SKILL_apres-un-appel','Le skill « après un appel »','Le fichier SKILL.md qui prépare proposition et relances depuis tes notes.','Tu colles tes notes. <mark>La suite est prête à relire.</mark>',
S84.replace("« Clarté » : 6 semaines, 750 €. Je tutoie. Jamais de remise.","« [nom] » : [durée], [prix]. [Je tutoie]. Jamais de remise."),
['Enregistre ce texte dans .claude/skills/apres-appel/SKILL.md.','Relis le prix et les dates avant d’envoyer : c’est toi qui envoies.','Retire le nom de famille et les coordonnées de la cliente de tes notes.'],
'Une cliente et des notes inventées, trois essais. Sans le skill : un résumé. Avec : la proposition à 750 €, trois relances à J+2, J+5, J+10 et une liste de questions, 3 fois sur 3. <a href="https://code.claude.com/docs/en/skills">Documentation officielle</a>.')
page('85_PROMPT_la-vraie-objection','La vraie objection de tes appels','La consigne pour compter les objections dans tes notes d’appel.','Avant de baisser ton prix, <mark>compte.</mark>',
pr('85/essais.json')['prompt'],
['Range un fichier par appel dans un dossier appels/, avec ta page dans page-de-vente.md.','Enlève les noms et les coordonnées.','Ouvre au moins une citation dans son fichier.'],
'Vingt notes d’appel inventées, avec des comptes connus d’avance (le temps : 9 sur 20). Trois essais : le temps trouvé à 9 sur 20 les trois fois. Tes notes à toi seront moins nettes.')
page('86_PROMPT_ton-associe-stratege','Ton associé stratège','La consigne en deux temps : cinq questions, puis un seul levier.','N’ouvre pas sur « une stratégie ». <mark>Fais-le d’abord questionner.</mark>',
pr('86/structure.json')['prompt']+"\n\n--- Après ses questions, réponds, puis ajoute ---\n\nMaintenant : un seul levier prioritaire, pourquoi les autres attendront, le plan sur 4 semaines, et le chiffre à regarder chaque vendredi.",
['Réponds avec des chiffres, même approximatifs.','S’il te dit que l’objectif ne tient pas, demande le calcul et vérifie-le.','Un plan n’est pas une garantie de vente.'],
'Une activité inventée, trois essais avec Claude Sonnet. La demande en une phrase donne des conseils généraux. Aucune vente n’a été mesurée.')

#!/usr/bin/env python3
# Construit state.json pour le mini-serveur local du cockpit.
# Données : SELECT en lecture seule sur cockpit-db (24/12/2026), 8 projets seulement.
# Les adresses (repo, live_url, url) sont remplacées : jamais affichées. Aucun jeton, aucune table settings.
import json, sys
OUT = sys.argv[1]
LINK = "https://exemple.invalid/ouvrir"

projects = [
 ("arteasy","ArtEasy","🛠️","#D97B0A","ERP pour artisans.",0),
 ("reflexia","Reflex IA","📰","#4739A8","Site de blog/articles sur l'IA et l'agentique.",1),
 ("aifactory","AI Factory","🏭","#E84393","Les systèmes qui produisent Reflex IA, vendus en kits prêts à l'emploi.",1.5),
 ("worthit","Worthit","🎬","#2563EB","App liée à YouTube.",2),
 ("appmee","AppMee","🗂️","#2D7A6E","Plateforme multi-apps + notes de veille et build logs personnels.",3),
 ("dropit","Dropit","🎯","#BF5B44","App de productivité personnelle assistée par IA.",4),
 ("declic","Déclic","🌸","#B5533C","",4.5),
 ("masterai","Master AI","🧠","#6B4FA0","Catalogue vivant des skills, agents et workflows IA.",4.6),
]
P = [dict(id=i,name=n,icon=ic,color=c,description=d,repo="",live_url="",position=p,hidden=0) for i,n,ic,c,d,p in projects]

axes = [dict(id="strategie",label="Stratégie",project_id=None,position=1),dict(id="produit",label="Produit",project_id=None,position=2),
        dict(id="marketing",label="Marketing",project_id=None,position=3),dict(id="vente",label="Vente",project_id=None,position=4),
        dict(id="content-factory",label="Content Factory",project_id="aifactory",position=0),dict(id="formation-rag",label="Formation RAG",project_id="masterai",position=1)]

G = {
 "appmee":("Remettre en marche la sécurité du site (en-têtes, redirections).","Une vraie connexion et une première app branchée : Facturation.","Une plateforme d'apps métier vendue par abonnement aux artisans."),
 "arteasy":("Finir le module d'import et fermer la faille IA avant d'ouvrir aux clients.","10 ventes : 15 interviews, 10 utilisateurs actifs, 3 à 5 témoignages.","Un moteur de croissance répétable : parrainage, communautés par métier, SEO."),
 "dropit":("Ouvrir Dropit à un cercle restreint, avec un onboarding qui mène vite à la première valeur.","Prouver un canal d'acquisition : des utilisateurs actifs chaque semaine, l'app Android publiée, Product Hunt en point d'orgue.","Un palier payant collaboratif (12–15 €/mois) pour les couples, familles et petites équipes."),
 "reflexia":("Assainir le site : dépôt propre, dépendances à jour, build automatique.","Tester une offre payante sans toucher au code du site.","Un espace membre (newsletter payante, formations) si la demande est prouvée."),
 "worthit":("Savoir exactement où en est l'extension.","Publier l'extension sur le Chrome Web Store.","Un modèle économique qui tient."),
 "masterai":("Avoir l'inventaire complet des skills, agents et workflows déjà utilisés, avec pour chacun : commande, description, livrable produit et cas d'usage.","Un seul endroit où consulter quel outil utiliser pour quel besoin, pour arrêter de recréer ce qui existe déjà.","Une routine IA personnelle standardisée et documentée : chaque projet pioche dans la même boîte à outils plutôt que de réinventer ses propres automatisations."),
 "aifactory":("Trancher les prix, la garantie et le sort de la Vidéo Factory, puis mesurer l'audience pour choisir entre kits à 197 € et école à 49 € par mois.","Brancher le paiement, enregistrer les vidéos de démo, nettoyer les kits des spécificités Reflex IA et vendre les premiers.","Vendre les systèmes qui produisent Reflex IA, prêts à l'emploi : des kits à 197 €, un pack complet, et peut-être une école à 49 € par mois alimentée par le contenu gratuit."),
}
goals=[]
for pid,(c,m,l) in G.items():
    for hz,o in (("court",c),("moyen",m),("long",l)):
        goals.append(dict(project_id=pid,horizon=hz,objective=o,updated_at="2026-10-14T00:00:00Z"))

steps=[]
def S(id,pid,hz,ax,title,detail,status,pos,done=""):
    steps.append(dict(id=id,project_id=pid,horizon=hz,axis=ax,title=title,detail=detail,status=status,position=pos,ref="",source="claude",
                      created_at="2026-09-25T21:00:00Z",updated_at=done or "2026-09-25T21:00:00Z",done_at=done))
# AppMee (complet)
S("appmee-court-01","appmee","court","produit","Réactiver _headers et _redirects","Renommés en .txt, Cloudflare ne les lit plus : en-têtes de sécurité et route /login inactifs.","todo",1)
S("appmee-long-01","appmee","long","vente","Encaisser les abonnements avec Stripe","Paiement → webhook → abonnement activé.","todo",1)
S("appmee-moyen-01","appmee","moyen","produit","Remplacer la connexion de démonstration par Supabase","Aujourd'hui les mots de passe sont hachés dans le navigateur.","todo",1)
S("appmee-court-02","appmee","court","strategie","Cockpit projets : objectifs et étapes par projet","","todo",2)
S("appmee-moyen-02","appmee","moyen","produit","Brancher l'application Facturation","Dans apps/facturation. Le lien du catalogue est déjà prêt.","todo",2)
S("appmee-court-03","appmee","court","strategie","Notes de veille archivées dans Notes/","6 fiches : MAESTRO, Blog Factory, Hermes Agent…","todo",3)
S("appmee-court-cockpit-recherche","appmee","court","produit","Cockpit : accueil sur /cockpit/ + recherche par mots-clés","Barre de recherche dans tous les projets : objectifs, étapes, livrables, idées ; accents ignorés, raccourci « / ».","done",99,"2026-11-02T21:45:00Z")
S("appmee-court-maestro-cloud","appmee","court","produit","Adapter MAESTRO à Claude cloud","Skill maestro réécrit pour le cloud, skill compagnon cadrage-projet créé, 8 références, 8 templates, 5 scripts de verrouillage testés (27 vérifications), 3 cas de test écrits.","done",102,"2026-11-06T00:00:00Z")
S("appmee-court-maestro-2","appmee","court","produit","Installer maestro et cadrage-projet sur le compte Claude","Les deux fichiers .skill sont à installer ensemble pour avoir les skills dans toutes les sessions.","todo",103)
S("appmee-court-maestro-3","appmee","court","produit","Lancer les 3 cas de test de MAESTRO et optimiser sa description","Cas écrits dans .claude/skills/maestro/evals.","todo",104)
S("appmee-court-maestro-4","appmee","court","produit","Valider le process MAESTRO dans la vue Lancer","La ligne maestro du registre des skills est en brouillon.","todo",105)
# ArtEasy
AR=[("court-01","court","produit","Terminer l'onglet Recettes du module d'import","Correspondance par nom quand la référence manque, conversion des unités, jamais d'EAN inventé.","done",1,"2026-11-12T00:11:04Z"),
("long-01","long","vente","Lancer le programme Ambassadeur Fondateur","1 à 2 mois offerts au parrain et au filleul, dès qu'il y a des utilisateurs actifs.","todo",1,""),
("moyen-01","moyen","vente","Envoyer 30 à 50 messages personnalisés sur Instagram","Artisans repérés par hashtags de niche.","todo",1,""),
("court-02","court","produit","Ajouter un quota d'appels IA à l'import BC quotidien","Faille trouvée par l'audit : ai_analyse_bc.js n'a aucune limite.","todo",2,""),
("long-02","long","marketing","Publier 2 à 4 articles SEO par mois","Requêtes de niche, en tâche de fond.","todo",2,""),
("moyen-02","moyen","marketing","Rejoindre 15 à 20 groupes Facebook/Instagram par métier","Apporter de la valeur avant de parler d'ArtEasy.","todo",2,""),
("court-03","court","produit","Trancher les 3 correctifs de l'import IA","","todo",3,""),
("long-03","long","produit","Signature « Facturé avec ArtEasy » sur les factures","Le produit devient un canal d'acquisition passif.","todo",3,""),
("moyen-03","moyen","marketing","Publier les posts LinkedIn du calendrier 30 jours","Déjà écrits dans le carnet de sprint.","todo",3,""),
("court-04","court","produit","Tester l'extraction IA avec un vrai PDF fournisseur","","todo",4,""),
("long-04","long","strategie","Roadmap distribution 12 mois en 4 phases","","todo",4,""),
("moyen-04","moyen","vente","Tenir un stand sur 2 ou 3 marchés de créateurs","Démo en boucle sur écran + affiche QR.","todo",4,""),
("court-05","court","produit","Glisser-déposer : identifier la cause","","done",5,"2026-11-12T00:11:16Z"),
("moyen-05","moyen","vente","Appeler une CMA régionale","","todo",5,""),
("court-06","court","produit","Supprimer ou rebrancher admin.exporterTout()","","done",6,"2026-11-12T00:11:20Z"),
("moyen-06","moyen","vente","Brief pour le partenaire commercial","3 profils clients, 3 scripts d'appel, objections, check-list pré-import.","todo",6,""),
("court-07","court","marketing","Mettre en place le suivi des sources","UTM sur chaque lien partagé.","todo",7,""),
("moyen-07","moyen","vente","Jeu de données de démonstration","75 bons de commande + 4 CSV catalogue.","todo",7,""),
("court-08","court","produit","Parseur CSV corrigé (virgule, point-virgule, guillemets)","","done",8,"2026-11-12T00:11:25Z"),
("moyen-08","moyen","strategie","Sprint de lancement : plan J1 → J30, carnet, 40 contenus","","todo",8,""),
("court-09","court","produit","Import IA qui renvoyait 0 sur 6 corrigé","","todo",9,""),
("court-10","court","produit","Bouton Import de données + page tuto + comptage des doublons","","todo",10,""),
("court-11","court","produit","Bouton de connexion réparé","","todo",11,""),
("court-12","court","produit","Test qualité de l'extraction IA sur 75 documents","","todo",12,""),
("court-13","court","produit","Audit de robustesse pour 40–50 utilisateurs/jour","RLS actif sur les 18 tables, 1 faille trouvée.","todo",13,"")]
for k,hz,ax,t,d,st,pos,dn in AR: S("arteasy-"+k,"arteasy",hz,ax,t,d,st,pos,dn)
RF=[("court-01","court","produit","Nettoyer le dépôt","","todo",1,""),("long-01","long","produit","Construire l'espace membre si la demande existe","","todo",1,""),
("moyen-01","moyen","strategie","Choisir comment construire le payant","","todo",1,""),("court-02","court","produit","Corriger les 11 vulnérabilités npm et passer à Astro 7","3 versions majeures de retard. Build vert à chaque étape.","done",2,"2026-11-12T00:19:36Z"),
("long-02","long","produit","Ajouter les formations","","todo",2,""),("moyen-02","moyen","vente","Tester une offre payante pendant une semaine","","todo",2,""),
("court-03","court","produit","Ajouter ESLint, Prettier et un build automatique","","todo",3,""),("long-03","long","strategie","Synthèse de la marque : 5 piliers","","todo",3,""),
("court-04","court","produit","Audit des fondations techniques","","todo",4,""),("court-05","court","marketing","Refonte des titres : anatomie, thermomètre, avant/après","","done",5,"2026-11-12T00:19:44Z")]
for k,hz,ax,t,d,st,pos,dn in RF: S("reflexia-"+k,"reflexia",hz,ax,t,d,st,pos,dn)
# Autres projets : lignes réelles (statut/horizon), titres masqués (jamais affichés dans ces captures)
COUNTS={"aifactory":{("court","done"):8,("court","todo"):7,("long","todo"):2,("moyen","todo"):7},
 "declic":{("court","done"):27,("court","todo"):13,("long","todo"):9,("moyen","doing"):1,("moyen","done"):4,("moyen","todo"):12},
 "dropit":{("court","archived"):1,("court","done"):6,("court","todo"):8,("long","done"):1,("long","todo"):4,("moyen","done"):2,("moyen","todo"):6},
 "masterai":{("court","doing"):1,("court","done"):6,("court","todo"):9,("long","todo"):1,("moyen","todo"):5},
 "worthit":{("court","done"):3,("court","todo"):1,("long","todo"):1,("moyen","todo"):2}}
for pid,cc in COUNTS.items():
    n=0
    for (hz,st),k in cc.items():
        for _ in range(k):
            n+=1; S(f"{pid}-s{n:02d}",pid,hz,"produit","Étape","",st,n,"2026-11-01T00:00:00Z" if st=="done" else "")

D=[]
def L(pid,kind,date,title,note=""): D.append(dict(id=f"{pid}-{len(D):03d}",project_id=pid,kind=kind,title=title,url=LINK,note=note,created_at=date))
# Reflex IA (54)
for kind,date,title,note in [
("doc","2026-11-27","Reel Tri Watch Later : versions 90 s et 45 s (sans « limites », CTA abonnement)","Deux versions 9:16 du reel (89 s et 45 s, voix du cache)."),
("doc","2026-11-27","Reel « histoire » : créer des carrousels automatiquement (v2, 56,7 s, voix Google)",""),
("doc","2026-11-27","Reel « histoire » : Comment j'ai publié 64 articles de blog en deux mois (82 s, voix Google)",""),
("doc","2026-11-26","Reel « histoire » : le SEO d'indexation avec Claude Code (95 s, voix, couverture)",""),
("doc","2026-11-26","Reel « histoire » : trier 511 vidéos YouTube avec Claude in Chrome (1 min 56)",""),
("article","2026-11-20","Système IA : Dossier de subvention (carrousel 6 pages)","Boucle de conformité vérificateur/rédacteur, plan validé ; slide output Notion + Drive."),
("article","2026-11-19","Système IA : Article SEO de A à Z (carrousel 6 pages)","Boucle rédacteur/évaluateur (note ≥ 8, 3 tours), plan validé par l'humain ; slide output Notion."),
("article","2026-11-19","Système IA : Pilotage de projet en agence (carrousel 6 pages)","Hub central et 5 satellites, alerte seuil vers l'humain ; slide output Notion + Gmail."),
("article","2026-11-19","Système IA : Webinaire de A à Z (carrousel 6 pages)","Ligne du temps avant/pendant/après ; slide output Notion + Gmail."),
("article","2026-11-19","Système IA : Lancement de produit (carrousel 6 pages)","Compte à rebours, 4 points de contrôle, logo Claude Code sur les agents."),
("article","2026-11-19","Système IA : Rapport client mensuel","Carrousel 6 pages, boucle de fiabilité, 6 agents"),
("article","2026-11-19","Système IA : Newsletter hebdomadaire","Carrousel 6 pages, boucle de vérification, 6 agents"),
("article","2026-11-19","Système IA : 1 article = 5 posts","Carrousel 6 pages, boucle de fidélité, 6 agents"),
("doc","2026-11-18","Système IA veille concurrentielle : schéma, 8 agents, prompt Claude Code (9 pages)","9 pages 4:5 2160x2700 (HTML/SVG) : schéma de flux, entrées/outils, 8 agents, processus, livrables."),
("doc","2026-11-18","Système IA prospection : de la demande au rendez-vous (9 pages)","9 pages 4:5 (HTML/SVG) : schéma en branches chaud/tiède/froid, 7 agents, relances, prompt en 3 parties."),
("doc","2026-11-18","Système IA réunions : de la discussion aux actions suivies (9 pages)","Carrousel 4 slides 4:5 : schéma, détail de chaque section en 4 encarts, prompt unique à coller dans Claude Code."),
("doc","2026-11-18","Système IA compta : du justificatif perdu à la clôture (4 slides)","4 slides 4:5 : schéma à flux convergents + table de rapprochement, détail en encarts, prompt unique."),
("doc","2026-11-18","Système IA onboarding client : de la signature au démarrage (4 slides)","4 slides 4:5 : parcours jalonné J0 à J+5, 7 agents, détail en encarts, prompt unique."),
("doc","2026-11-18","Liste des carrousels Reflex IA (base Notion, 67 lignes)","Base Notion Systèmes IA : 50 systèmes IA, 14 comparatifs d'outils, 3 cas d'usage agents."),
("artefact","2026-11-18","Système IA réclamations clients : du mail furieux à la bonne réponse (4 slides + texte du post, PDF 5 pages)","Routage en 3 couloirs selon la gravité, contrôle hors barème, 7 agents."),
("artefact","2026-11-18","Système IA tri des candidats v2 : entonnoir, dashboard Notion, texte du post (PDF 6 pages)","Slide dashboard Notion (exemple fictif), entonnoir, 7 agents."),
("article","2026-11-18","Système IA : Support client avec escalade (carrousel 6 pages)","Routeur + 3 niveaux, contrôleur, humain."),
("doc","2026-11-17","Carrousel « Claude Code ou Hermes Agent ? »","10 slides IA (PNG + PDF) : duel Claude Code / Hermes Agent et alternatives."),
("doc","2026-11-17","Carrousel use case : agent IA pour une agence immobilière (v2 plat)","10 slides IA (PNG + PDF), design plat sans 3D."),
("doc","2026-11-17","Carrousel use case : agent IA pour une boutique Shopify","11 slides en 2160x2700, ICP + bénéfice en couverture, vue d'ensemble, vrais outils."),
("doc","2026-11-17","Carrousel use case agent IA : freelance (devis et relances)","11 slides 2160x2700 en style hybride, PDF LinkedIn inclus."),
("doc","2026-11-17","Carrousel use case agent IA : freelance (skill d'origine, 3D)","11 slides 2160x2700 dans le style du skill V3 d'origine, PDF LinkedIn inclus."),
("doc","2026-11-17","Post 1 slide : système d'agents IA du devis au paiement (freelance)","Une image 4:5 2160x2700 : ICP + douleur, outils, harnais, agents orchestrés, sorties."),
("doc","2026-11-17","Post 1 slide : Système IA du devis au paiement (schéma métro, freelance)","Carrousel 2 slides 4:5 : schéma métro + prompt à coller dans Claude Code."),
("doc","2026-11-17","Système IA contenu LinkedIn : schéma de flux et prompt Claude Code (4 slides)","4 slides 4:5 : schéma complet entrées, 9 sous-agents, décisions, boucles, pack livré."),
("artefact","2026-11-02","Rendu AI Factory","Rendu final de la maquette « Les systèmes de Reflex IA en kit » : catalogue de 7 systèmes et un pack, pages de vente et panier."),
("artefact","2026-10-27","Atelier carrousels IA","6 carrousels (62 slides) générés en slides entières, le skill V3 qui les produit et l'étude des modèles d'image."),
("doc","2026-10-23","Carrousel « Agents IA autonomes : OpenClaw, Hermes, Manus »","Carrousel-ia (slides générées), avec storyboard"),
("doc","2026-10-23","Carrousel « Combien coûte OpenClaw : prix réel et alternatives »","Famille A : carrousel HTML d'article, avec visuels et posts"),
("artefact","2026-10-07","Le Grand Comparatif","Lead magnet, 33 comparatifs d'outils IA"),
("doc","2026-10-05","Carrousel « Avatars IA vidéo pour l'entreprise »","Carrousel-ia (slides générées), avec storyboard"),
("doc","2026-10-04","Carrousel « Outils GEO : Peec AI, Semrush, Ahrefs, visibilité IA »","Carrousel-ia (slides générées), avec storyboard"),
("doc","2026-10-03","Carrousel « Vapi : avis, prix, agent vocal IA, alternatives »","Famille A : carrousel HTML d'article"),
("doc","2026-10-02","Carrousels « Agents de code IA autonomes : Claude Code, Codex, Devin » (HTML + version IA)","Famille A : carrousel HTML et carrousel-ia"),
("doc","2026-10-01","Carrousel « App builders IA : Lovable, Bolt, Replit »","Famille A : carrousel HTML d'article"),
("doc","2026-09-26","Pipeline Affiliation","Suivi des 248 outils cités dans les articles Reflex IA, à inscrire aux programmes d'affiliation."),
("doc","2026-09-24","Carrousel « Descript vs Riverside vs Podcastle : podcast IA »","Famille A : carrousel HTML de référence du gabarit"),
("doc","2026-09-18","Carrousel « Bases de données : Supabase, Firebase, MongoDB »","Famille A : carrousel HTML d'article, avec posts LinkedIn et X"),
("doc","2026-09-15","Carrousel « Créative pub IA : AdMakeAI, AdCreative, Predis »","Carrousel-ia (slides entières générées par IA)"),
("artefact","2026-09-13","Anatomie des Titres",""),("artefact","2026-09-13","Fondations Reflex IA",""),("artefact","2026-09-13","Titres Avant Après",""),
("artefact","2026-09-12","Thermomètre des Titres",""),
("doc","2026-08-16","Carrousels « Opus Clip, Quso, Munch : shorts et reels IA » (HTML + version IA)","Famille A : carrousel HTML et carrousel-ia (slides générées)"),
("doc","2026-08-12","Carrousel « Code IA : Cursor, Windsurf, Copilot »","Famille A : carrousel HTML d'article"),
("doc","2026-08-07","Carrousel « Make vs n8n : automatisation 2026 »","Famille A : carrousel HTML d'article, avec posts LinkedIn et X"),
("artefact","2026-08-02","Reflex IA — Toi conçois, l'IA exécute",""),("artefact","2026-08-02","Reflex IA — Bande-annonce",""),("artefact","2026-08-02","Reflex IA — Synthèse","")]:
    L("reflexia",kind,date,title,note)
# ArtEasy (25)
for kind,date,title,note in [
("doc","2026-11-21","Vidéo carrousel chocolatier (voix Google, 2 min 07)","Carrousel de 13 slides animé en 4:5, voix off Gemini TTS, version posée validée."),
("artefact","2026-10-11","Cockpit de lancement — audit production","Risques infra/sécu/tests avant 100 à 1000 clients, 9 volets"),
("artefact","2026-10-11","Base démo ArtEasy","Compte démo, 5 anomalies remontées"),
("artefact","2026-09-27","Diagnostic de stock",""),("artefact","2026-09-27","Onboarding d'un artisan confiturier",""),
("doc","2026-09-26","Audit Import IA","Suite du rapport qualité : 90% -> 100% de lignes correctement associées après correctif. 3 défauts trouvés, 2 corrigés."),
("artefact","2026-09-26","Session ARTEASY — 26 sept.",""),("artefact","2026-09-26","Commande prioritaire & Messages équipe",""),("artefact","2026-09-26","Refonte accueil ARTEASY",""),
("artefact","2026-09-24","Audit de robustesse AppMee","RLS vérifié actif sur les 18 tables, next_ref() atomique confirmé. Faille : ai_analyse_bc.js sans quota d'appels IA."),
("artefact","2026-09-24","Rapport qualité import IA (v1)",""),
("artefact","2026-09-24","Rapport qualité — Import IA","Test sur 75 bons de commande : client 100 %, lignes 90 %. 3 défauts identifiés, correctifs en attente de décision."),
("artefact","2026-09-24","Brief prospection ArtEasy","Partenaire commercial : 3 profils clients, scripts d'appel, objections."),
("artefact","2026-09-16","Onboarding ArtEasy — Import des données","Design canvas Claude"),
("artefact","2026-08-29","Landing de lancement ArtEasy",""),("artefact","2026-08-29","Carnet de Sprint ArtEasy",""),("artefact","2026-08-29","Sprint de lancement ArtEasy",""),
("artefact","2026-08-24","ARTEASY — 4 Sessions, 2 Features Prod, Playbook Complet",""),("artefact","2026-08-24","ARTEASY — 4 jours, 2 features en prod, 100% piloté par IA",""),
("artefact","2026-08-24","ARTEASY — Livrables business · August 2026",""),
("artefact","2026-08-22","ARTEASY — Facture + Commande pour Artisans",""),("artefact","2026-08-22","Roadmap Distribution ARTEASY",""),
("artefact","2026-08-22","ARTEASY — Gestion pour Artisans",""),("artefact","2026-08-22","ARTEASY — ERP pour Artisans",""),("artefact","2026-08-22","Benchmark ARTEASY","")]:
    L("arteasy",kind,date,title,note)
# AppMee (13)
for kind,date,title,note in [
("doc","2026-11-26","Skill reel-histoire : raconter un travail terminé en reel 9:16","Skill transverse (problème, situation, solution, process, résultat) avec porte de validation avant production."),
("doc","2026-11-06","MAESTRO adapté à Claude cloud (+ cadrage-projet)","Skill de mission autonome (cadrer une fois, valider une fois) rendu opérationnel en cloud."),
("artefact","2026-10-06","Blog Factory à main levée",""),("artefact","2026-10-04","Comparatif Factory",""),("artefact","2026-10-04","Blog Factory",""),
("artefact","2026-09-25","Cockpit Projets (version artefact)",""),("artefact","2026-09-24","Pilote Multi-Projets (ancien)",""),
("artefact","2026-08-30","Le système MAESTRO",""),
("artefact","2026-08-24","Spécialisation d'agents IA & boucle d'auto-amélioration",""),
("artefact","2026-08-24","Claude Code de zéro : premier site, première app, GitHub, déploiement",""),
("artefact","2026-08-24","Hermes Agent sur VPS : installation & configuration",""),
("artefact","2026-08-23","Blog Factory Playbook",""),("artefact","2026-08-23","Blog Factory — Automatisation Claude Code","")]:
    L("appmee",kind,date,title,note)
# Autres projets (titres réels, sans note)
for pid,rows in {
"aifactory":[("artefact","2026-12-04","OpenSource | The Playbooks : bibliothèque des 5 playbooks"),("doc","2026-12-04","Playbooks en ligne sur Cloudflare (worthit /playbooks/)"),("artefact","2026-12-04","Playbook Premiers clients sans notoriété"),("artefact","2026-12-04","Playbook abonnement (hors bibliothèque OpenSource)"),("artefact","2026-12-04","Playbook carrousels Instagram"),("artefact","2026-12-04","Carte Vidéo Factory"),("artefact","2026-11-11","Playbook Entreprise Autonome"),("artefact","2026-11-11","Playbook SaaS rentable"),("artefact","2026-11-11","Playbook SEO et GEO qui rapportent"),("artefact","2026-11-11","Atelier playbooks vidéo (Content Factory)"),("doc","2026-11-11","Kit Video Playbook : skill video-playbook (SKILL.md, gabarit, moteur)"),("artefact","2026-11-11","Playbook Communauté qui construit"),("artefact","2026-11-02","Rendu AI Factory : catalogue, pages de vente et pack"),("doc","2026-10-29","Catalogue AI Factory (page /systemes)"),("doc","2026-10-29","Page de vente d'un système (/systemes/[slug])"),("doc","2026-10-29","Données des systèmes : prix, étapes, bonus, FAQ"),("doc","2026-10-29","Aperçus en éventail et images réelles"),("doc","2026-10-29","Panier (tiroir, mémorisé dans le navigateur)"),("doc","2026-10-29","Schémas des systèmes (SVG générés)"),("doc","2026-10-29","Kit Blog Factory : SKILL_BLOG_FACTORY.md"),("doc","2026-10-29","Kit Comparatif Factory : SKILL_COMPARATIF_FACTORY.md"),("doc","2026-10-29","Kit Content Factory : SKILL_CONTENT_FACTORY.md"),("doc","2026-10-29","Kit Carousel Factory : SKILL_CAROUSEL_FACTORY_V3.md"),("doc","2026-10-29","Kit Agent REFLEX'IA : AGENT_REFLEXIA_MASTER.md"),("doc","2026-10-29","Kit Pilote automatique : prompt de cron du blog")],
"dropit":[("artefact","2026-11-02","Vidéo lancement Dropit v5"),("artefact","2026-10-29","Fabrication d'une vidéo"),("artefact","2026-10-29","Fabrique de la vidéo"),("artefact","2026-10-24","Tutoriel Dropit"),("artefact","2026-10-14","Kit Product Hunt Dropit"),("artefact","2026-10-13","Dropit en anglais"),("artefact","2026-10-13","Trente cartes d'inspiration"),("artefact","2026-10-13","Dropit Launch Hub"),("artefact","2026-10-13","Cartes d'inspiration Dropit"),("artefact","2026-09-29","Audit DROPIT — Sauvegarde et nettoyage"),("artefact","2026-09-28","Le jour des tuiles"),("artefact","2026-09-23","Dropit en un coup d'œil"),("artefact","2026-09-15","Le questionnaire d'arrivée"),("artefact","2026-09-14","Onboarding Dropit"),("artefact","2026-09-12","L'usine à contenu Dropit"),("artefact","2026-09-11","Le sprint de lancement Dropit"),("artefact","2026-09-11","Le prix de Dropit"),("artefact","2026-09-08","Icônes d'urgence")],
"worthit":[("artefact","2026-08-28","Worthit sur YouTube"),("artefact","2026-08-26","Worthit Phase 1.5 — PWA Share Flow"),("artefact","2026-08-26","Confidentialité Worthit")],
"declic":[("doc","2026-10-14","Inventaire des fichiers du dépôt et de leur rôle")]*1+[("doc","2026-10-14","Lexique du projet : les mots utilisés dans la plateforme"),("doc","2026-10-13","Évaluation UX coach et cliente"),("doc","2026-10-13","Phase de correction : plan, cartographie et évaluation UX"),("doc","2026-10-12","Carte du code et causes des anomalies"),("doc","2026-10-12","Plan de correction en 3 lots"),("doc","2026-10-11","Scénarios de test Playwright"),("artefact","2026-10-11","Schéma du workflow cible"),("doc","2026-10-11","Version v0.4"),("doc","2026-10-11","Version v0.5"),("doc","2026-10-11","Cahier des charges v2"),("doc","2026-10-10","Branche main : version en production"),("doc","2026-10-10","Schéma de la base partagée prévue"),("doc","2026-10-10","Plateforme complète (en ligne)"),("doc","2026-10-10","Version v0.2"),("doc","2026-10-10","Version v0.3"),("doc","2026-10-09","Version v0.1")],
"masterai":[("artefact","2026-12-04","Formation · Démo 1 J3 — Un graphe extrait par un LLM"),("artefact","2026-12-04","Formation · J1 TP2 — Analyser une architecture GenAI"),("artefact","2026-12-04","Formation · J2 TP1 — Du document aux extraits"),("artefact","2026-12-04","Formation · J2 TP2 — Le premier RAG complet"),("artefact","2026-12-04","Formation · J2 TP3 — Le même RAG en LangChain"),("artefact","2026-12-04","Formation · J2 TP4 — Concevoir une architecture RAG"),("artefact","2026-12-04","Formation · J3 TP1 — Du SI au graphe"),("artefact","2026-12-04","Formation · J3 TP2 — Question à plusieurs sauts (GraphRAG)"),("artefact","2026-12-04","Formation · J3 TP3 — Latence et coût"),("artefact","2026-12-04","Formation · J3 TP4 — Décider d'une nouvelle version"),("artefact","2026-12-04","Solution IA — Contenu d'autorité LinkedIn, X, Instagram (agence B2B)"),("artefact","2026-12-04","Formation · J2 — Mes captures de TP"),("doc","2026-12-04","Formation RAG · Support Jour 1 (PDF)"),("doc","2026-12-04","Formation RAG · Support Jour 2 (PDF)"),("doc","2026-12-04","Formation RAG · Support Jour 3 (PDF)"),("artefact","2026-12-04","Formation · J3 Atelier — L'architecture cible"),("doc","2026-12-04","Formation RAG · Extranet apprenant"),("doc","2026-12-04","Formation RAG · GitHub formateurdata"),("doc","2026-12-04","Formation RAG · Dépôt IGAL (GitHub)"),("artefact","2026-11-12","Playbook premiers clients"),("artefact","2026-11-05","Jette : artefact de capture d'idées (version 5, actuelle)"),("doc","2026-11-05","Jette : version Cloudflare Pages"),("artefact","2026-11-05","Jette : artefact version 1"),("artefact","2026-11-05","Jette : artefact version 2"),("artefact","2026-11-05","Jette : artefact version 3"),("artefact","2026-11-05","Jette : artefact version 4"),("artefact","2026-11-02","Bilan démos vidéo et carrousels"),("doc","2026-11-02","Skill — script-video"),("artefact","2026-10-29","Démo Carrousels IA"),("artefact","2026-10-29","Démo Lancement Product Hunt"),("artefact","2026-10-29","Démo Blog Factory"),("artefact","2026-10-29","Planche design Carrousels IA"),("artefact","2026-10-29","Planche design Blog Factory"),("artefact","2026-10-29","Planche design démo"),("artefact","2026-10-29","Scripts oraux Carrousels IA"),("doc","2026-10-29","Skill — voix-off-slides"),("artefact","2026-10-28","Inventaire DeepSeek"),("doc","2026-10-28","Systèmes IA d'automatisation : contenu, vente, gestion"),("artefact","2026-10-28","Systèmes IA d'automatisation (version lisible)"),("artefact","2026-10-28","Démo Cockpit Projets"),("artefact","2026-10-28","Démo Veille YouTube"),("artefact","2026-10-28","Avant Après Historique"),("artefact","2026-10-28","Veille YouTube"),("artefact","2026-10-28","Veille YouTube (première version)"),("artefact","2026-10-28","Rangement des conversations"),("doc","2026-10-15","Livrables Manus vérifiés"),("doc","2026-10-14","Skill — cockpit"),("doc","2026-10-14","Skill Claude — code-review"),("doc","2026-10-14","Skill Claude — simplify"),("doc","2026-10-14","Skill Claude — security-review"),("doc","2026-10-14","Skill Claude — loop"),("doc","2026-10-14","Skill Claude — run"),("doc","2026-10-14","Skill Claude — update-config"),("doc","2026-10-14","Skill Claude — fewer-permission-prompts"),("doc","2026-10-14","Skill Claude — claude-api"),("doc","2026-10-14","Skill Claude — skill-creator"),("doc","2026-10-14","Skill Claude — dataviz"),("doc","2026-10-14","Skill Claude — artifact-design"),("doc","2026-10-14","Skill Claude — artifact-capabilities"),("doc","2026-10-14","Agent — Explore"),("doc","2026-10-14","Agent — general-purpose"),("doc","2026-10-14","Agent — Plan"),("doc","2026-10-14","Workflow — babysitting de PR"),("doc","2026-10-14","Workflow — synchronisation du cockpit"),("doc","2026-10-14","Workflow — stack Cloudflare Pages + D1 + Pages Functions"),("doc","2026-10-14","Manus, capacités réelles"),("doc","2026-10-14","Coût réel par livrable"),("artefact","2026-08-20","SLIDES V1 — Skill /playbook Technical Architecture"),("artefact","2026-08-20","SLIDES V2 — Skill /playbook Transformation Story")],
}.items():
    for kind,date,title in rows: L(pid,kind,date,title)

ideas=[dict(id="i1",project_id="dropit",text="Pour l'onboarding, faire goûter l'application puis paywall direct.",status="new",claude_note="",created_at="2026-09-26T06:58:33Z"),
       dict(id="i2",project_id="dropit",text="Onboarding : rendre le questionnaire encore plus engageant à la fin.",status="new",claude_note="",created_at="2026-09-26T07:00:33Z"),
       dict(id="i3",project_id="reflexia",text="Nouveaux articles",status="new",claude_note="",created_at="2026-10-18T20:19:37Z")]

sub=[]
SB=[("appmee-court-01-1","appmee-court-01","Corriger","Renommer _headers.txt → _headers et _redirects.txt → _redirects (Claude, dans le dépôt)","todo",1),
("appmee-court-01-2","appmee-court-01","Corriger","Vérifier après le prochain déploiement que Cloudflare applique les règles (toi)","todo",2),
("appmee-court-01-3","appmee-court-01","Corriger","Tester que /login redirige bien (toi, une fois en ligne)","todo",3),
("appmee-court-02-4","appmee-court-02","État","Cockpit publié sur Cloudflare (fait par Claude)","done",1),
("appmee-court-02-5","appmee-court-02","État","Remplir le plan pas-à-pas des autres étapes (Claude, en cours)","todo",2),
("appmee-court-02-6","appmee-court-02","État","Relier un nom de domaine perso si tu veux (toi, optionnel)","todo",3),
("appmee-court-03-7","appmee-court-03","Vérifier","Vérifier qu'aucune note ne traîne hors de Notes/ (Claude)","todo",1),
("appmee-court-03-8","appmee-court-03","Vérifier","Cocher une fois vérifié (toi)","todo",2),
("appmee-moyen-01-9","appmee-moyen-01","Préparer","Créer un projet Supabase — gratuit jusqu'à 500 Mo (toi)","todo",1),
("appmee-moyen-01-10","appmee-moyen-01","Préparer","Me donner l'URL et la clé du projet (toi)","todo",2),
("appmee-moyen-01-11","appmee-moyen-01","Brancher","Remplacer _apiLogin/_apiRegister par supabase.auth dans auth.js (Claude)","todo",1),
("appmee-moyen-01-12","appmee-moyen-01","Brancher","Migrer les comptes de démo existants si besoin (Claude)","todo",2),
("appmee-moyen-01-13","appmee-moyen-01","Vérifier","Tester connexion, déconnexion, expiration de session en réel (toi)","todo",1),
("appmee-moyen-02-14","appmee-moyen-02","Brancher","Me dire où se trouve le dossier de l'app Facturation (toi)","todo",1),
("appmee-moyen-02-15","appmee-moyen-02","Brancher","Copier le dossier dans apps/facturation/ (Claude, une fois le dossier localisé)","todo",2),
("appmee-moyen-02-16","appmee-moyen-02","Brancher","Tester le clic depuis le catalogue en réel (toi)","todo",3),
("appmee-long-01-17","appmee-long-01","Compte","Créer un compte Stripe — gratuit, commission par transaction (toi)","todo",1),
("appmee-long-01-18","appmee-long-01","Compte","Me donner les tarifs voulus pour créer les produits (toi)","todo",2),
("appmee-long-01-19","appmee-long-01","Intégration","Créer un Worker Cloudflare qui reçoit le webhook Stripe (Claude)","todo",1),
("appmee-long-01-20","appmee-long-01","Intégration","Écrire la table subscriptions et l'activer à la réception (Claude)","todo",2),
("appmee-long-01-21","appmee-long-01","Tester","Faire un paiement test en mode bac à sable Stripe (toi)","todo",1)]
for i,s,sec,t,st,pos in SB: sub.append(dict(id=i,step_id=s,section=sec,title=t,status=st,position=pos))

state=dict(projects=P,axes=axes,goals=goals,steps=steps,deliverables=D,ideas=ideas,substeps=sub,skills=[],tasks=[],at="2026-12-24T10:00:00Z")
json.dump(state,open(OUT,"w"),ensure_ascii=False)
from collections import Counter
c=Counter((d["project_id"],d["kind"]) for d in D)
print(len(D),"livrables;",len(steps),"étapes")
for pid in [p[0] for p in projects]:
    print(pid, sum(v for (p,k),v in c.items() if p==pid), "livrables")

# Faits du reel n°34 : le cockpit de tes artefacts

Source unique : la base du Cockpit Projets de Hari (lecture seule, requêtes SELECT du 24/12/2026) et le skill `cockpit` (`/home/user/appmee./.claude/skills/cockpit/SKILL.md`). Aucune écriture dans la base. Rien d'autre n'est cité à la voix ni à l'écran comme un chiffre.

## Chiffres cités

| Fait | Valeur | Requête / source |
|---|---|---|
| Artefacts rangés | **132** | `SELECT SUM(kind='artefact') FROM deliverables` (24/12/2026) |
| Documents | **151** | idem, `kind='doc'` |
| Articles | **9** | idem, `kind='article'` |
| Livrables au total | **292** | `SELECT COUNT(*) FROM deliverables` = 132 + 151 + 9 |
| Étapes AppMee (affichées dans la vue plan) | 11 : court terme 8 (2 faites), moyen terme 2, long terme 1 | `SELECT horizon, status FROM steps WHERE project_id='appmee'` |
| Nombres sur les onglets projets (étapes ouvertes) | Reflex IA 14, ArtEasy 21, Dropit 18, AppMee 9, Worthit 4, Déclic 35, Master AI 16, AI Factory 16 | `COUNT(steps) WHERE status IN ('todo','doing')` |
| Onglet « Fait & livrables » | Reflex IA 56 (2 étapes faites + 54 livrables), ArtEasy 29 (4 + 25) | `steps done + deliverables` (formule de `index.html`) |

Remarque : le total « 292 » compte aussi des projets que la page n'affiche pas ou que cette vidéo ne montre pas. À l'écran on ne montre que 8 projets. La voix ne dit pas « 14 projets » pour éviter toute incohérence.

## Ce que fait le skill (à ne pas dépasser dans le script)

Source : `SKILL.md` du skill `cockpit`.
- Il enregistre un livrable (artefact, document, page, code livré) dans le cockpit « avec explication, lien, et plan d'action quand c'est pertinent » (champ `description`).
- Il s'auto-déclenche « juste après avoir publié un artefact, terminé une étape de code, produit un document de travail ».
- Pour chaque livrable il écrit : un titre, un lien, une explication en une phrase (« le pourquoi »), et la date.
- Si le livrable appelle des actions, il ajoute des étapes classées par horizon (court, moyen, long) et par axe.
- Commande en langage naturel : « mets à jour le cockpit » (compare ce qui a été publié à la base et comble les trous), « logue ça dans le cockpit de [projet] ».
- Limite honnête : c'est le skill de Hari, branché sur sa propre base en ligne. La ressource offerte (`cockpit-starter`) est une version simplifiée qui range dans un fichier.

## Ce qui est montré à l'écran (confidentialité)

- Projets visibles : Reflex IA, ArtEasy, Dropit, AppMee, Worthit, Déclic, Master AI, AI Factory.
- Jamais affichés : EndoReconversion, Les Confits, Turf, BeautyRadar, NOJ NOVOLENS, CosmeticsAI, le token, la table `settings`, l'identifiant de la base, les adresses complètes de la page et des liens.
- Titres de livrables montrés (réels, neutres) : Reflex IA (Système IA : Newsletter hebdomadaire, Rapport client mensuel, Lancement de produit, Webinaire de A à Z, Article SEO de A à Z, Dossier de subvention, etc.), ArtEasy (Cockpit de lancement — audit production, Vidéo carrousel chocolatier, Audit Import IA, Refonte accueil ARTEASY), cartes d'artefacts de la bibliothèque (Jette version 2/3/4, Carte Vidéo Factory, Bilan démos vidéo et carrousels, Le sprint de lancement Dropit, Cockpit Projets, Le système MAESTRO, etc.).
- Note du livrable ouvert dans le tiroir : « Risques infra/sécu/tests avant 100 à 1000 clients, 9 volets » (champ `note` réel).
- Vue plan : étapes AppMee réelles (court terme : Adapter MAESTRO à Claude cloud, faite ; Notes de veille archivées dans Notes/ ; moyen : Brancher l'application Facturation ; long : Encaisser les abonnements avec Stripe).
- Éléments reconstitués et signalés « reconstitution » : les conversations avec Claude (audit de lancement, « mets à jour le cockpit ») ; leurs résultats sont illustratifs, aucun chiffre qui en sort n'est cité.
- Polices de remplacement pour reproduire la page (Fraunces et IBM Plex indisponibles dans le rendu) : Caladea, Inter, JetBrains Mono.

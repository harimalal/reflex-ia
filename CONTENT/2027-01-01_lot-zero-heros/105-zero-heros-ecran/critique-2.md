# Critique 2 : reel 105 « zéro à héros », écran filmé

Sources : planche `planches/105-zero-heros-ecran.jpg` (vue d'ensemble à jour), détail `planches/q5.jpg`, texte dit `contenu.json` (champ « sous »). Mesures faites sur la planche, ramenées en pixels 1080×1920 (échelle ×3,27). Le bas sous y = 1250 n'est pas jugé (présentateur et sous-titres).

## Premières impressions (écrites avant de lire le texte dit)

- **À 0,5 s, sans le son** : « 132 articles écrits par Claude » sur la page de listing d'un site, avec un badge « 132 articles ». Je comprends que quelqu'un a fait écrire un site entier par Claude. Je ne vois pas encore ce que j'y gagne, seulement qu'il y a un « comment » à découvrir.
- **À 3 s** : « Le secret : 1 seul fichier ». Là, la question est posée : quel fichier ? C'est une seule chose à découvrir, et c'est clair.
- **La seconde où je pars : 26 s.** « Et tout le reste : 411 livrables » reste à l'écran environ 8 s pendant que cinq écrans défilent (carrousels, playbooks, pages, agents, cockpit). L'histoire des articles est finie, la réponse (« un skill ») est tombée à 16 s, et ce passage est un inventaire de l'auteur où une coach ne trouve rien à faire. Les mots « playbooks », « agents », « cockpit », « livrables » la perdent.
- **L'image dont je me souviens** : le terminal avec « = 23 articles » en gris puis « = 109 articles » en orange (12,3 s puis 19,8 s). C'est la meilleure preuve du film.

## Test des deux secondes

Image à 0,6 s + « Claude a écrit 132 articles pour moi ! » : la vidéo parle d'un site de 132 articles écrit par Claude. Le gain n'est pas dit. On devine « je vais savoir comment », mais il faut attendre 3,5 s et « Le secret : un seul fichier » pour savoir ce qu'il y a à découvrir. J'hésite sur le gain pour ce public : une coach ne cherche pas forcément à publier 132 articles. La promesse qui la concerne (« une méthode écrite une fois, que l'IA réapplique ») n'arrive qu'à 16 s.

## Notes

| Critère | Poids | Note | Pourquoi |
|---|---|---|---|
| Accroche | 20 % | 7 | Sujet nommé et chiffre fort, compris sans le son. Mais le gain pour le spectateur n'est pas dit, et la chose à découvrir (« 1 fichier ») arrive à 3,5 s. |
| Compréhension | 20 % | 7 | Les titres racontent l'histoire sans le son, et « un skill » est bien expliqué (« ma méthode écrite une fois, dans un fichier »). De 26 à 35 s, l'inventaire en jargon perd la personne qui écoute les yeux fermés. On entend le geste à faire, pas le résultat qu'il donne. |
| Valeur | 20 % | 7 | Le geste se refait ce soir : 5 rubriques (rôle, contexte, mission, format, limites) dans un projet Claude. Le résultat est montré, mais on ne peut pas le lire (voir 48 s), et la fenêtre n'est pas la vraie interface des projets Claude. |
| Rétention | 15 % | 7 | Deux retournements (12,3 s « c'est lent », 35,5 s « le piège »). Le geste arrive à 41 s (80 %). La fin reprend « 1 fichier » et « 132 articles » du début. Le creux va de 26 à 35 s. |
| Image | 15 % | 6 | Titres très lisibles et ça bouge. Mais les titres sont dans la zone du haut d'Instagram, l'écran déborde à 6,2 s, le résultat et la règle sont trop petits, et « 411 » apparaît trois fois sur la même image. |
| Style | 10 % | 8 | L'écran filmé montre bien le mécanisme : le compte dans le terminal, le fichier skill, la règle ajoutée dans CLAUDE.md, les instructions du projet. La fenêtre « Projet » posée sur reflex-ia.com/comparatifs sonne faux. |

**Total pondéré : 69,5 / 100.**

## Défauts bloquants

1. **48,2 à 51 s, résultat illisible.** L'objet et le conseil de la newsletter (« Tu n'as pas besoin de tout faire cette semaine », « choisis une seule priorité ») font environ 20 px de haut. C'est la preuve que le geste marche, et personne ne la lira sur un téléphone. Correction : grossir l'objet dans une étiquette de 48 px ou plus, à côté de l'écran, et le faire dire par la voix.
2. **24,5 s, 27,2 s et 28,3 s : chiffres non prouvés à l'écran.** « 96 vidéos » : on voit une grille d'une quinzaine de vignettes, sans compteur. « 11 playbooks » : on voit une seule page de playbook. « 59 pages à envoyer » : on voit un seul document. Correction : montrer le compte réel (pied de dossier « 96 éléments », `ls | wc -l`, liste des 11), ou couper ces chiffres (voir correction 1).
3. **31,8 s : chiffre qui contredit la voix.** Dans le cockpit, la barre « Reflex IA » vaut **54**, alors que la voix et le badge disent **132** articles pour Reflex IA. Sans explication, le spectateur voit deux chiffres différents. Correction : ajouter l'unité sur la barre (par exemple « 54 livrables en cours »), ou retirer ce plan.
4. **6,2 s : texte coupé et écran qui déborde.** Le titre de l'article est coupé par le bord droit (« Gamma App vs Canva : avis, prix e… »). L'écran sort de la zone des 120 px de droite et descend jusqu'à y ≈ 1460, donc sous le présentateur, avec l'encadré « Pour qui / Point fort / Point faible ». Correction : réduire ou recentrer la tablette pour qu'elle tienne entre x = 60 et 960 et au-dessus de y = 1250.

Rien à signaler sur les autres points bloquants : le fond est clair, aucune donnée privée n'est visible (noms de projets autorisés, CLAUDE.md sans secret), l'exemple est une coach et pas un artisan. Aucune faute de français.

## À corriger (du plus grave au moins grave)

1. **26,2 à 35 s : inventaire trop long.** Environ 9 s sous le même titre, cinq écrans en 6 s, jargon réservé à l'auteur. Correction : un seul plan de 3 s, le cockpit avec la somme 411 visible, et la voix « Aujourd'hui, un skill par tâche : 411 livrables suivis. » Le geste tomberait alors vers 35 s (environ 75 %).
2. **Toutes les images : titres dans la zone du haut.** La première ligne du titre commence à y ≈ 151 px, donc dans les 220 px que recouvre l'interface Instagram. Correction : descendre le bloc titre à y ≥ 230 et réduire un peu la tablette pour garder le bas au-dessus de 1250.
3. **35,5 s : la règle n'est pas lisible et ne reprend pas les mots de la voix.** Le texte de CLAUDE.md fait environ 26 px. Le titre « Chaque erreur : 1 règle de plus » ne dit pas quelle erreur. La voix dit « jamais 2 fois les mêmes outils », l'écran dit « Un comparatif source ne se publie qu'UNE fois ». Correction : grossir la ligne ajoutée dans une étiquette avec les mots de la voix. Dans le titre, nommer le piège : « Le piège : 2 fois le même article ».
4. **41 à 51 s : fenêtre « Projet » peu crédible.** Elle est posée sur une page reflex-ia.com/comparatifs et ne ressemble pas à l'écran des projets Claude. Correction : filmer la vraie page d'un projet sur claude.ai (le champ « Instructions »), pour que la spectatrice sache où cliquer ce soir.
5. **31,8 s : « 411 » trois fois sur la même image** (titre, cockpit, badge). Correction : garder le titre et le chiffre du cockpit, supprimer le badge.
6. **48,2 à 51 s : image figée environ 2,5 s** (48,2 s et 50,5 s sont identiques). Correction : un léger zoom sur l'étiquette « 1 fichier », ou l'apparition du mot « SYSTÈME » dans le champ de commentaire.
7. **35,5 s : tache orange fantôme** derrière la fenêtre CLAUDE.md, à droite (un ancien badge qui transparaît). Correction : la supprimer.
8. **12,3 s et 19,8 s : terminal incohérent.** `grep '^date:' blog/*.md | uniq -c` ne peut pas sortir un compte par mois, et les lignes « = 23 » et « = 109 » sont mal alignées avec la colonne des comptes. Un spectateur qui code le verra. Correction : `grep -h '^date:' … | cut -c7-13 | sort | uniq -c`, ou une commande plus simple, et aligner les totaux.

## Verdict

**À corriger.** L'idée tient : un fichier de méthode qu'on écrit une fois, une preuve chiffrée et vérifiable à l'écran (23 puis 109, soit 132), un piège corrigé par une règle, un geste adapté à une coach, une fin qui revient au début. Il faut couper l'inventaire de 26 à 35 s avec ses chiffres non prouvés, rendre lisible le résultat de la newsletter et la règle, et descendre les titres hors de la zone Instagram.

## Les trois corrections qui font le plus monter la note

1. **26,2 à 35 s** : remplacer l'inventaire (6 carrousels, 11 playbooks, 59 pages, 11 agents) par un seul plan de 3 s du cockpit, somme 411 visible. Ça enlève les chiffres non prouvés et la contradiction du « 54 », et ça avance le geste vers 35 s. Gain en rétention, compréhension et valeur.
2. **41 à 51 s** : montrer la vraie page d'un projet Claude, et grossir l'objet et le conseil de la newsletter à 48 px ou plus, dits aussi par la voix (« Résultat : "Tu n'as pas besoin de tout faire cette semaine" »). Gain en valeur, image et compréhension les yeux fermés.
3. **Tout le film, plus 6,2 s et 35,5 s** : descendre les titres à y ≥ 230, faire tenir la tablette de 6,2 s dans le cadre et au-dessus de 1250, grossir la règle de 35,5 s avec les mots de la voix. Gain en image.

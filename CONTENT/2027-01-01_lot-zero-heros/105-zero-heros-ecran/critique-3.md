# Critique 3 : 105 « zéro à héros », écran filmé

Sources : planche `planches/105-zero-heros-ecran.jpg` (17 images, 0,6 à 50 s), détail `planches/q6.jpg`, texte dit `contenu.json` (champ « sous »). Je n'ai rien lu d'autre.

## Premières impressions (écrites avant de lire le texte)

- **À 0,5 s, sans le son** : « 132 articles écrits par Claude », le listing d'un vrai site et une pastille « 132 articles ». Je comprends qu'une personne a fait écrire 132 articles par Claude. Ce que j'y gagne n'est pas dit : je devine « comment il a fait ».
- **À 3 s** : « Le secret : 1 seul fichier » avec la fenêtre `SKILL_BLOG_FACTORY.md`. La promesse est claire : un seul fichier fait le travail, et je veux savoir lequel.
- **La seconde où je pars : vers 27 s.** Le même titre « Et tout le reste : 411 livrables » reste 6 s pendant qu'on fait défiler des listes de fichiers (playbooks, pages HTML, agents) puis des noms de projets que je ne connais pas. C'est un bilan de l'auteur, pas quelque chose pour moi, et 6 + 11 + 59 + 11 ne fait pas 411.
- **L'image dont je me souviens** : le terminal de 19,8 s (3, 14, 6, puis 52, 40, 17) et la newsletter écrite par Claude à 47 s (« Mon conseil : choisis une seule priorité »).

## 1. Test des deux secondes (0,6 s + « Claude a écrit 132 articles pour moi ! »)

Le sujet est clair : un solo a fait écrire 132 articles par Claude. **J'hésite sur le gain** : rien ne dit ce que le spectateur va repartir avec. La réponse (« un seul fichier ») n'arrive qu'à 3 s. Pour un coach qui ne tient pas de blog, « 132 articles » impressionne sans le concerner.

## 2. Notes

| Critère | Poids | Note | Pourquoi |
|---|---|---|---|
| accroche | 20 % | 7 | Sujet nommé, chiffre fort, compris sans le son en 1 s ; gain implicite, et le mystère (« 1 seul fichier ») est révélé dès 3 s |
| compréhension | 20 % | 6 | Voix claire jusqu'à 24 s. Ensuite : 411 à l'écran pendant que la voix dit 6, 11, 59, 11 ; « = 109 articles » sous des lignes qui font 132 ; jargon (« playbooks », « 59 pages à envoyer », « agents ») |
| valeur | 20 % | 7 | Geste réel et faisable ce soir (5 champs dans un projet Claude), avec un résultat montré. Le lien « skill = instructions relues à chaque fois » n'est pas dit à ce moment-là |
| rétention | 15 % | 6 | Deux retournements (12,3 s « c'est lent » ; 35,5 s « le piège »). Geste à 43 s (84 %) et boucle finale « 1 fichier / 132 articles ». Mais la clé arrive à 16 s (31 %) et le passage de 24 à 35 s est une énumération plate |
| image | 15 % | 6 | Lisible dans l'ensemble et ça bouge. Pastilles dans la zone droite d'Instagram, titre qui chevauche la tablette, lignes « = » collées au bord du terminal, date de preuve illisible, fenêtre Claude sous une URL reflex-ia.com |
| style | 10 % | 8 | L'écran filmé montre vraiment le mécanisme : grep des dates, fichier skill, règle ajoutée dans CLAUDE.md |

**Note pondérée : 66/100.**

## 3. Défauts bloquants

1. **26,2 à 31 s, chiffre à l'écran différent de la voix.** Le titre « Et tout le reste : 411 livrables » s'affiche pendant que la voix dit « 6 carrousels, 11 playbooks, 59 pages, 11 agents ». 6 + 11 + 59 + 11 = 87, donc sans le son le 411 paraît faux. La voix ne le dit qu'à la fin, pour le cockpit, et le cockpit (31,8 s) mélange d'autres projets (Master AI, ArtEasy, Dropit…) sans dire ce qu'est un « livrable ».
2. **24,5 s, 96 vidéos non prouvé.** On ne voit qu'une pastille et 16 vignettes ; la fenêtre `CONTENT/REELS_INSTAGRAM/` n'affiche aucun total. C'est pareil à 28,6 s pour les 59 pages : le titre de la fenêtre `ls CONTENT/*/ressources/*.html` n'a pas de total et les noms ne se comptent pas. Les playbooks (« · 11 dossiers ») et les agents (11 lignes) sont, eux, prouvés.
3. **47,5 s, texte recouvert.** La pastille « sans Claude Code » va jusqu'à x ≈ 1 070 sur 1 080, dans la zone droite de 120 px, donc sous les boutons d'Instagram. C'est le message qui rassure ceux qui ne savent pas coder. La pastille « je ne sais pas coder » de 6,2 s va jusqu'à x ≈ 1 020, elle aussi dans la zone.

Rien d'autre de bloquant : pas de fond coloré, pas de donnée privée (noms de projets autorisés), et l'exemple est une coach, pas un artisan ni un commerce local.

## 4. Verdict : **à corriger**

Du plus grave au moins grave :

1. **26,2 à 31,8 s** : 411 affiché contre 6, 11, 59, 11 dits (voir bloquant 1). **Correction** : titre « Et tout le reste : » avec la partie surlignée qui suit la voix (6 carrousels, puis 11 playbooks, 59 pages, 11 agents). « 411 livrables suivis » seulement sur le cockpit, avec une ligne au-dessus des barres : « articles, vidéos, pages, carrousels… ».
2. **24,5 s et 28,6 s** : totaux absents. **Correction** : ajouter « · 96 dossiers » au titre de la fenêtre des reels et « · 59 fichiers » (ou `| wc -l` → 59) à celle des ressources, comme « PLAYBOOK/ · 11 dossiers ».
3. **47,5 s** (et 47 s sur q6) : « sans Claude Code » dans la zone droite. **Correction** : la ramener à gauche de x = 940, ou la centrer sous la réponse de Claude. **6,2 s** : décaler « je ne sais pas coder » pour qu'elle finisse avant x = 940.
4. **19,8 s** : « = 23 articles » et « = 109 articles » sous six lignes qui totalisent 132, avec les « = » collés au bord gauche du terminal (c'est déjà le cas à **12,3 s**). **Correction** : aligner les « = » sur la colonne des chiffres, mettre une accolade « +109 » sur les lignes 2026-08 à 2026-10 et finir par « = 132 articles » en orange. Cela prouve l'accroche.
5. **43,5 à 50 s** : la fenêtre « Projet · Newsletter du lundi » est dans un navigateur dont l'URL est reflex-ia.com, puis reflex-ia.com/comparatifs à 50 s. Pour un style « vrais écrans », ça fait faux. **Correction** : mettre claude.ai dans l'URL et utiliser une vraie capture de projet Claude avec le champ Instructions.
6. **47,5 s** : le surlignage de « un projet Claude » chevauche le haut de la tablette. **Correction** : réduire la tablette ou la descendre d'environ 40 px, comme aux autres plans.
7. **6,2 s** : la preuve « 8 avril 2026 », entourée d'orange, fait environ 10 px de haut, gris sur noir, donc elle est illisible. **Correction** : une pastille grossie « 8 avril 2026 » à côté du cercle.
8. **35,5 s** : une pastille rose fantôme reste à droite de « + Jamais 2 fois les mêmes outils. », et la planche n'a aucune image entre 35,5 et 43,5 s. **Correction** : supprimer ce reste. Vérifier que l'écran CLAUDE.md ne reste pas figé plus d'une seconde pendant la phrase du piège : y montrer d'abord les deux pages de comparatif identiques côte à côte, puis la règle qui s'ajoute.
9. **24,5 s** : des noms de skills sont coupés par la fenêtre des reels (« presentateur-r… », « hook-patterns »). **Correction** : décaler la fenêtre des reels de 60 px vers la droite.
10. **Tous les plans** : le haut des titres est à y ≈ 213, soit 7 px dans la zone haute de 220 px. **Correction** : descendre les titres de 15 à 20 px.

Pour information, pas un défaut : le bas de la tablette descend jusqu'à y ≈ 1 280–1 460 (1 460 à 6,2 s, où les lignes « Pour qui / Point fort / Point faible » seront sous le présentateur). Rien d'important n'y est.

## Les trois corrections qui feraient le plus monter la note

1. **26,2 à 31,8 s** : faire suivre la voix par l'écran (corrections 1 et 2), montrer 411 seulement sur le cockpit et ramener le passage à environ 4 s. Cela lève deux bloquants et aide la compréhension et la rétention.
2. **19,8 s** : accolade « +109 » et total « = 132 articles » dans le terminal, avec les « = » alignés (correction 4). La vidéo prouve alors son accroche et la fin répond au début.
3. **43,5 à 50 s** : vraie capture claude.ai, « sans Claude Code » sorti de la zone droite, titre qui ne chevauche plus la tablette, et une ligne qui fait le lien « comme mon skill : Claude relit ces consignes à chaque message » (corrections 3, 5, 6). Cela aide l'image, le style et la valeur.

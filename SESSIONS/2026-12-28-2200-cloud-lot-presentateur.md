# 28/12/2026 · cloud · reels n°60 à 65 avec le présentateur

- Demande : mettre les playbooks dans le cockpit, puis produire toutes les vidéos de la planche A à F avec le présentateur et la voix.
- Cockpit : cinq playbooks ajoutés au projet Création de contenu.
- Vidéos : 60 APPEL (écran filmé), 61 CAFÉ (motion design), 62 CINQ (table de montage), 63 DUEL (frontière mobile), 64 BROUILLON (fichier vivant), 65 NOTES (cahier au stylo).
- Vrais tests gardés dans `CONTENT/2026-12-28_lot-presentateur/preuves/`.
- Nouveau : `video-libre/dom.js` et `dom.css`, chaîne `outils/produire.sh`.
- Avec chaque vidéo : couverture, légende, page de ressource, fiche Notion « À valider », ligne du cockpit.
- Point d'arrêt : validation de Hari, puis mise en ligne des six pages de ressource avant toute publication.

## Couvertures : retours de Hari
- Icônes à plat : refusées. Matières (velours, pâte à modeler, broderie) : refusées, « trop artistique ». Illustration au trait sur aplat : refusée, « oudaté ».
- Demande : moderne, rédactionnel, imagé, IA. Un style différent par vidéo ; la couverture peut garder un seul format.
- Quatre directions proposées : `couvertures/essais/PLANCHE_4_DIRECTIONS.jpg` (interface, photo studio, magazine, verre lumineux). En attente de son choix.
- Films 60 à 65 : rendus arrêtés, à refaire après validation d'une planche.
- Choix de Hari : direction 1 (interface) **avec l'avatar**, variantes selon le sujet, la thématique et la couleur de fond. Six couvertures faites : `couvertures/couvertures.html` + `couvertures.cjs`, avatars détourés par `couvertures/avatars.py` (pose, côté, polo, bouche, humeur). Planche : `couvertures/PLANCHE_COUVERTURES.jpg`.
- Suite : planche des six vidéos (un style différent chacune), à valider avant tout rendu.
- Recherche faite (`RECHERCHE.md`) : cinq textes contredisaient nos preuves. Six textes réécrits dans `outils/textes.py` (pas encore enregistrés ; `contenu.json` et les voix sont ceux de l'ancienne version). Contrôle script-ami : 6/6 PASSE.
- Planche des six styles : `planche/PLANCHE_VIDEOS_1.jpg` et `_2.jpg`. **En attente de validation** avant voix et rendu.
- À refaire après validation : `film.html`, voix, légendes (`LEGENDES.md` contient encore les anciennes affirmations), ressources à relire.
- N°65 : attendre une vraie photo de notes de Hari, sinon ne pas parler de « vraie lecture ».

## Production des six vidéos (planche validée par Hari)
- Hari : « Je valide », avec trois demandes : titres jamais coupés sur le mur de publication, bouche propre (deux traits au-dessus de la barbe à supprimer), logo figé (couronne à la hauteur du bouton du milieu, à l'aplomb de la pointe du col ; une main peut passer devant).
- Couvertures : titre et avatar descendus dans le carré central ; `couvertures.cjs` signale tout titre hors du carré.
- Présentateur : logo posé une seule fois, au même endroit, après les mouvements ; plis du visage effacés ; une seule moustache.
- Six voix refaites sur les textes corrigés, six films refaits (interface géante, écran de biais, magazine, écran coupé, avant / après, cahier annoté).
- Légendes et ressources alignées sur les vrais textes : plus de « réponses déjà préparées », plus de « vraie lecture ».

## Fonds refusés, tout remis à plat
- Les six films en fonds unis : refusés (« laid », « très basique »), rendus arrêtés avant la fin. Leurs `film.html` restent dans le dépôt mais ne sont pas à livrer.
- Mini-série avec des personnages récurrents : refusée. **Aucun personnage à part l'avatar.** Un concept et un style graphique différents par vidéo.
- Images clés cinématiques avec titre posé dessus (verre, réseau, prisme, stade, vue éclatée, enquête) : refusées. Hors du dépôt.
- Niveau attendu : les films en papier découpé et en matière modelée, **leur processus et pas leur style** (monde entier inventé, une matière, objets qui jouent, intrigue, un plan par phrase, planche, critique).
- Toujours valables : textes, six voix, corrections du présentateur, règle du carré central pour les couvertures.

## Suite : un rendu par vidéo
- Maquette en bois (n°60) et objets sur table (n°65) construits puis écartés : trop loin du business et de la tech, et mélange avec des écrans refusé.
- Règle notée dans `PILIERS_ET_STYLES.md` : outil = 100 % écrans filmés ; histoire = 100 % illustration moderne.
- n°60 refait 100 % écrans filmés (vraies captures du test), contrôle PASSE, envoyé à Hari. Moteur d'écran : `outils/plateau.js`.
- n°65 : trois styles illustrés envoyés au choix (`couvertures/styles-illustres-65.jpg`). Arrêt en attente du choix.
- Retour de Hari : styles illustrés refusés ; toutes les vidéos en écran filmé, clair et lumineux. n°60 éclairci et relancé.

## Suite : n°61 à 65, cinq concepts d'écran filmé (en attente de validation de Hari)
- 61 téléphone filmé, 62 toile géante, 63 duel en écran coupé, 64 page qui se monte, 65 photo qui devient une liste. Planches : `planches/61.jpg` à `65.jpg` (`python3 outils/planche.py <film> <jpg> <secondes…>`, avec présentateur et sous-titres).
- Critique indépendante passée, corrections faites. Rendu : après accord seulement, `NP=4 bash outils/produire.sh <film>`.

## Vidéos 61 à 65 livrées, puis 30 nouveaux sujets (29/12/2026)
- 61 à 65 rendues, contrôlées, envoyées à Hari ; 65 recadrée (tableau coupé à 17–19 s). Notion « À valider » et cockpit remplis (couvertures Notion non jointes).
- Retour de Hari : « c'est pas mal, mais la valeur ajoutée du sujet est pauvre ». Demande : partir des vidéos qui surperforment (vidIQ : IA, Claude, outils, éducatif), garder accroche, fil rouge et mécanique, changer tout le visuel ; 30 sujets.
- Livré : `CONTENT/REELS_VEILLE/2026-12-29_30-sujets-vidiq/` (30 crédits vidIQ, reste 115). Suite : Hari choisit, puis tests réels, planches, vidéos.

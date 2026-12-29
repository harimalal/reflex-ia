# Session 29/12/2026 — Lot tendances, reels 71 à 80 (planches)

## Demande de Hari
« Lance 10 autres sujet sur les sujet tendances qui superforment, toujours même objectif »

## Fait
- Veille vidIQ et choix des dix sujets : `CONTENT/REELS_VEILLE/2026-12-29_10-tendances/SUJETS.md`.
- Un vrai essai ou une vérification officielle par sujet : `CONTENT/2026-12-29_lot-tendances/preuves/`.
- Dix textes (`outils/textes.py`), contrôle `script-ami` sans erreur.
- Dix films avec un décor différent chacun (`<film>/film.html`) et dix planches avec présentateur (`planches/`).

## Décisions
- « Une douche = combien de questions » abandonné (chiffres publics trop disputés), remplacé par « L'IA conseille ton concurrent ».
- 80 : l'essai ne trouve plus de violet ; l'angle est devenu « tes jumeaux ».
- Outils nouveaux dans `outils/` : `commun.js` (fonds, robots, panneaux, cadrage `recul`), `mk.sh` (créer un film), `vite.sh` (planche rapide sans présentateur).

## Reprise : planches refusées, refaites
- Hari : « Attention, interdit les fonds colorés. C'est horrible. Prends les premiers fonds Reflex IA. Et varie les styles de format, mets des formats classiques. »
- Les dix films sont réécrits en HTML sur le fond des reels n°1 à 12 (`outils/clair.css`, `clair.js`, `mkc.sh`), un format par vidéo : avant/après, tableau, face-à-face, liste, tuto écran, texte annoté, vraie page, schéma, conversation, galerie. Les décors 3D restent dans l'historique (commit 04a3f5d).
- Textes inchangés, sauf 72 (« on change juste le ton » au lieu de « on tourne le bouton »).
- 76 : la phrase trop longue montrée est une vraie phrase du test ; 2 phrases de plus de 20 mots par texte en moyenne avant (12 sur 6 textes), 0 sur 12 textes après.
- Règle « fonds colorés interdits » écrite dans CLAUDE.md, PILIERS_ET_STYLES, LEGENDE_ET_COUVERTURE et les skills video-libre, hook-patterns, video-papier.

## Point d'arrêt
Attendre l'accord de Hari sur les nouvelles planches. Ensuite : voix, rendus, critique, couvertures (sur fond clair aussi), légendes, ressources, Notion, cockpit, playbooks (dont la règle de couverture du playbook « légendes, couvertures, sous-titres »). Voix et vidéos non lancées.

## Suite : fin du lot 71 à 80
- **Reel Factory** (`.claude/skills/reel-factory/`) : phases, six portes, note sur 100 par un juge neuf, seuil 80.
- **Accroches** : reprises de vidéos qui ont surperformé sur le même sujet, outil nommé dès la première phrase.
- **Dépassement** : cinq films (72, 76, 77, 78, 79) ont eu plus de trois tours de note.
- **Vidéos finies jugées** : 77 annonçait une page vide (faux), 76 montrait une phrase différente de la phrase testée, 78 laissait croire à un test dans Skills. Essais refaits (`preuves/75/exact.json`, `preuves/76/exact.json`, `preuves/78/skills.json`), voix et images refaites.
- **Règle ajoutée** : contrôle des faits contre les réponses brutes, phrase à copier testée mot pour mot.
- Rien n'est publié.
- **Note finale (vidéo finie ou dernière planche)** : 71 81 · 72 81 · 73 85 · 74 79,8 · 75 79,8 · 76 77 · 77 80,5 · 78 74,5 · 79 81 · 80 84,5. Les 76 et 78 ont été corrigées après cette note, sans nouvelle note. Porte 4 non verte : 74, 75, 76, 78.
- Derniers essais : `preuves/78/devis-skills.json` (6 sur 6), `preuves/79/opus-exact.json` (3 messages, 5 sur 5).
- Notion (« À valider ») et cockpit : dix fiches ajoutées. À faire : pages à envoyer en ligne, première ligne des titres à vérifier sur téléphone (zone haute d'Instagram).

## Rangement (demande de Hari)
- Notion = base de publication et de tous les contenus : 11 lignes ajoutées (carrousel 1, anciens posts LinkedIn/X et carrousels), statut « Brouillon », avec liens vers les fichiers. Publication passée de ces anciens contenus non vérifiée.
- Cockpit = livrables et artefacts seulement (pas les légendes) : 12 entrées ajoutées.
- Playbook `PLAYBOOK/2026-12-reel-factory/` créé ; en ligne avec « Styles et formats » (reels 60 à 80 ajoutés).
- Adresse reflexi-ai.com remplacée par reflex-ia.com dans les posts.
- Script : les « lignes » signalées par `controle-script.py` sont des blocs de sous-titres, pas des phrases. Le contrôle signale désormais les phrases de plus de 18 mots et les accroches de plus de 2,5 s. Écarts restants : accroche n°71, 74, 75 ; phrase longue n°73, 76 ; appel de 3,2 à 4 s.
- En attente : mise en ligne des pages à envoyer sur reflex-ia.com.

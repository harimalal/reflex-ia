# 29/12/2026 : lot prioritaires, reels 66 à 70 (sujets 24, 23, 8, 6, 5)

Demande de Hari : un concept visuel par vidéo, au niveau des vidéos de référence, adapté au sujet (les écrans filmés 61 à 65 plaisent mais se ressemblent trop).

| N° | Sujet | Univers | Mot-clé |
|---|---|---|---|
| 66 | Le nombre 7 et les réponses attendues | plateau de jeu télé en 3D | SEPT |
| 67 | Ce qui se passe quand on appuie sur Entrée | descente d'étage en étage sous la touche | ENTRÉE |
| 68 | Codes secrets de Claude testés | banc d'essai, tapis, cartouches, cadran | CODES |
| 69 | Quota qui fond | enregistrement d'aéroport, valise sur la balance | VALISE |
| 70 | Claude branché sur data.gouv.fr | France en relief, 96 départements réels | CARTE |

- Tests réels : `CONTENT/2026-12-29_lot-prioritaires/preuves/`. Moteur 3D partagé : `outils/trois.js`.
- Planches validées par Hari (« Oui go »), puis voix Google et rendus des cinq vidéos.
- Voix : 66, 67, 68, 70 en une prise ; 69 en quatre appels (consigne de ton lue à voix haute, puis deux passages avalés, réécrits en « Tu changes de sujet ? » et « tu lui demandes »).
- Corrigé pendant la production : 67, mots qui se chevauchaient à l'étage 2 ; 68, verdicts plus tôt et modèle testé écrit à l'écran (« sur Claude Sonnet »), car sur Opus Ghost enlève bien les emojis ; légende du 66, « Panne de Secteur » sort 7 fois sur 10, pas 6.
- Couvertures : même format que 60 à 65, décor du film derrière l'avatar (`couvertures/scenes.sh` puis `couvertures.cjs`).
- Avec chaque vidéo : légende (`LEGENDES.md`), page à envoyer (`ressources/`), index, registre, fiche Notion « À valider », ligne du cockpit, playbook des styles.
- Dépenses : voix Google et transcriptions de contrôle. Aucun crédit vidIQ, Picsart ou ElevenLabs.
- Point d'arrêt : validation de Hari, puis mise en ligne des pages de ressource avant toute publication.
- Après relecture des rendus : sous-titres de la 69 réalignés sur la voix refaite (`outils/textes.py` gardait l'ancien texte), et le présentateur ne commence plus un sous-titre par une ponctuation. À faire à chaque lot : comparer `voice-report.json` et `travail.json` avant le rendu final.
- **Retour de Hari sur la 66** : après la consigne, « Panne de Secteur » revenait 7 fois sur 10 et n'évoquait pas la bougie. Nouvelle consigne testée (`preuves/66/t24d.py`, `t24e.py`, Opus) : dix noms différents par réponse, 0 « Lueur d'Ambre » en dix essais ; « La Mèche Studieuse » dans 6 listes sur 10 avec les clientes. Voix, film, légende, page SEPT, Notion et cockpit refaits. Règle : le résultat montré « après » doit être visiblement meilleur, pas seulement différent.

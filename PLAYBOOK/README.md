# Playbooks Reflex IA

Un playbook = ce qu'on a fait, comment, ce qui a été refusé, et comment le refaire. Skill utilisé : `.claude/skills/playbook/`.

| Playbook | Pour |
|---|---|
| `2026-12-styles-formats-reels/` | Toutes les vidéos et leurs planches, rangées par style ; quel format pour quel sujet |
| `2026-12-reel-factory/` | Produire des reels sans intervention : accroches, phases, notes, contrôle des faits |
| `2026-12-sept-styles-animes/` | Sept styles de motion design, de la maquette au reel fini (n°97 à 103) ; quel style pour quel sujet, ce que le juge corrige |
| `2026-12-classements/` | Transformer un comparatif du site en reel de classement (n°92 à 96) ; refus, styles validés, méthode |
| `2026-12-creer-une-planche/` | Fabriquer une planche et la faire valider avant toute vidéo |
| `2026-12-skills-video/` | Les skills et agents vidéo, leur ordre, comment en créer un |
| `2026-12-legendes-couvertures-sous-titres/` | Légende, couverture, sous-titres, ressource promise |
| `2026-12-images-et-personnage/` | Le présentateur et les images, avec les prompts exacts |
| `2026-11-seo-indexation-gsc/` | Indexation Search Console |
| `2026-09-titres-et-navigation/` | Titres et navigation du site |
| `2026-08-seo-indexation/` | Première campagne d'indexation |

Dans chaque dossier vidéo : `index.html` (galerie à regarder), `PLAYBOOK.md` (à lire), `SLIDES.html` (à raconter, flèches du clavier), `SESSION_LOG.md` (historique).

## Mettre à jour un playbook vidéo
1. Modifier `_atelier/contenu/<dossier>.py` (jamais les fichiers générés).
2. Nouvelle planche : l'ajouter dans `_atelier/images.py`, ou poser un `.webp` dans `_atelier/img/`.
3. `python3 PLAYBOOK/_atelier/generer.py`

## En ligne (pages privées)
- Les sept styles animés : https://claude.ai/artifact/3vrUWmk67h6v4HKixexxXg
- Les classements d'outils : https://claude.ai/artifact/A3c8rKe7KrH4zpaNkpLB4f
- Styles et formats : https://claude.ai/artifact/VNfgpRpd4DchpPjBgbnnGL
- Créer une planche : https://claude.ai/artifact/NrX5V6vC3kNYr4LhF2M6xp
- Skills vidéo : https://claude.ai/artifact/5T7nVQEdA8p2stQeyjxhdX
- Légendes, couvertures, sous-titres : https://claude.ai/artifact/9rnHRQ7BXqcQSZWWEiHoHk
- Images et présentateur : https://claude.ai/artifact/1rCdbFxybquZ8xDPAHPcyH
- La Reel Factory : https://claude.ai/artifact/DcayBPxX8cQ9aVQhQaCc1N

Version en ligne : `VIDEOS=<dossier des vidéos 360 px> python3 PLAYBOOK/_atelier/generer.py <dossier de sortie>`.

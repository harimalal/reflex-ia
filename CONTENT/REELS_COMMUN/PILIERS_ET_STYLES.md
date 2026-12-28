# Piliers et styles des reels (validés par Hari, 28/12/2026)

**Niche : les entrepreneurs solo en ligne qui ne codent pas.** Tout reel entre dans un de ces piliers, sinon il ne se fait pas.

| Pilier | Exemples |
|---|---|
| 1. Construire sans coder | un Excel devient une application, une idée devient un site |
| 2. **Automatise une tâche** | relances, mails clients, comptes rendus de réunion |
| 3. Fabriquer son contenu | carrousels, reels, miniatures, avec les coulisses |
| 4. Choisir le bon outil | duels, vrais prix, classements tirés des articles |

## Styles : large, jamais restrictif
- Montrer tout ce que Claude Code sait produire : un style différent d'une vidéo à l'autre, sur un vrai sujet. L'utile avant l'artistique.
- Trois familles demandées : illustration SVG, motion design, écran comme filmé au téléphone. S'y ajoutent fichier vivant, duel, coulisses.
- **Reprendre aussi les styles des liens Instagram envoyés par Hari** (fiches dans `CONTENT/REELS_VEILLE/`, modèles `video-*`), ceux à venir, et en inventer d'autres. On reprend la mécanique, jamais le texte ni les images de l'auteur.
- Le papier découpé est un style parmi d'autres, jamais celui par défaut.
- **Une planche à valider avant de lancer quoi que ce soit** (voix, rendu).

## Présentateur
Il parle en bas de la vidéo, bouche calée sur la voix. **Modèle validé par Hari (28/12/2026) :** rendu, visage et lèvres de `v10/05` ; polo à col normal seulement, couleur unie foncée (marine, noir, bordeaux, vert, anthracite), qui change à chaque vidéo ; petit R royal couronné doré sur la poitrine ; micro de podcast sur bras articulé, à gauche ; homme de 40 ans, ni lunettes, ni croix, ni motif. Dessin raster (pas de SVG). Fichiers : `CONTENT/PERSONNAGES/presentateur/v11/` (`planche-v11.png`, couleurs via `dessin.py`). **Test bouche et positions :** v1 refusée. **Règles de Hari :** présentateur dans le tiers bas de l’écran, bas du buste jamais visible, yeux qui clignent, mains naturelles. v2 refusée (mains détachées du corps) : **les mains ne sont jamais des pièces séparées**, on enchaîne des images complètes à poses différentes (ou elles ne bougent pas) ; placement v2 validé ; présentateur tantôt à gauche, tantôt à droite. v3 à améliorer : mouvement fluide et naturel, mains qui suivent l’humeur (devant, croisées, pas symétriques, pas toujours visibles), tête qui penche et tourne, clignement toutes les 5 à 10 s, **lèvres exactement celles du modèle n°05** (bouches corrigées : `test/v05/`, `test/levres.py`). v4 (bras dessinés par le code) refusée : finition différente du personnage. Bras : **fins, dessinés, avec quelques traits de muscle, jamais gonflés** (« trop musclé » refusé). **v5 validée par Hari (28/12/2026), pour toutes les prochaines vidéos ; fabrication : skill `presentateur-reflexia`** (essai d'origine : `test/test-v5-poses-animees.mp4`, sept poses complètes (`gen-muscle.py`, `test/muscle/`), animation par le code (`test/marionnette.py`), voix Sadachbia).

## Sous-titres (validés par Hari, 28/12/2026)
Une seule ligne, fond noir, en bas devant le présentateur ; les lettres passent du blanc au jaune une par une. Le cadre qui glisse sur les lettres est refusé. Posés par le skill `presentateur-reflexia`.

## Un rendu par vidéo, jamais de mélange (Hari, 28/12/2026)
| Sujet | Rendu | Du début à la fin |
|---|---|---|
| Tutoriel, démonstration, outil | **Écrans filmés** de trois quarts, comme à l'iPhone | vraies interfaces, vrais logos, vraies captures du test |
| Histoire, idée, conseil | **Illustration moderne** | univers business, tech, IA, design |

- Jamais d'écran d'interface dans une vidéo illustrée, jamais de décor créatif dans une vidéo d'écrans.
- Un seul personnage : le présentateur. Pas de fond uni.
- Refusé : jouet en bois, carnet et nappe, matières artisanales, tout ce qui s'éloigne du business et de la tech.
- Un style illustré différent par vidéo ; textes de l'image en français, écrits par nous.

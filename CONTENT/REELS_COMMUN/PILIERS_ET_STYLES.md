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
- La planche est jugée par la note de la Reel Factory (80/100 au moins), plus par Hari (29/12/2026 : « sans que j'aie à intervenir »).

- **Sept styles animés gardés par Hari (30/12/2026, « on garde tout »)** : typographie, petits écrans façon téléphone, boucle parfaite, collage photo, dessin à la main, verre dépoli, données animées. Lequel pour quel sujet : skill `video-styles`.

## Fond et formats (Hari, 29/12/2026)
« Interdit les fonds colorés. C'est horrible. Prends les premiers fonds Reflex IA. Et varie les styles de format. » Puis : « Je te parle du fond seulement. »
- **Un seul fond** : pêche, rose et bleu très pâles et très flous (reel n°21, capture envoyée par Hari). Titre Inter noir, mot clé surligné en pêche. Code : `CONTENT/2026-12-29_lot-tendances/outils/clair.css`.
- **Trois familles de forme** : fenêtres et interfaces illustrées, écran filmé, et quelques concepts imagés (« mais n'en abuse pas » : 30 % au plus).
- Le sujet donne l'angle, l'angle donne la structure du texte et le format : skill `reel-factory`. Un lot de dix montre dix formats, pour montrer tout ce qu'on sait faire.
- Cette règle l'emporte sur toute consigne plus ancienne qui demande un fond coloré.

## Présentateur
Il parle en bas de la vidéo, bouche calée sur la voix. **Modèle validé par Hari (28/12/2026) :** rendu, visage et lèvres de `v10/05` ; polo à col normal seulement, couleur unie foncée (marine, noir, bordeaux, vert, anthracite), qui change à chaque vidéo ; petit R royal couronné doré sur la poitrine ; micro de podcast sur bras articulé, à gauche ; homme de 40 ans, ni lunettes, ni croix, ni motif. Dessin raster (pas de SVG). Fichiers : `CONTENT/PERSONNAGES/presentateur/v11/` (`planche-v11.png`, couleurs via `dessin.py`). **Test bouche et positions :** v1 refusée. **Règles de Hari :** présentateur dans le tiers bas de l’écran, bas du buste jamais visible, yeux qui clignent, mains naturelles. v2 refusée (mains détachées du corps) : **les mains ne sont jamais des pièces séparées**, on enchaîne des images complètes à poses différentes (ou elles ne bougent pas) ; placement v2 validé ; présentateur tantôt à gauche, tantôt à droite. v3 à améliorer : mouvement fluide et naturel, mains qui suivent l’humeur (devant, croisées, pas symétriques, pas toujours visibles), tête qui penche et tourne, clignement toutes les 5 à 10 s, **lèvres exactement celles du modèle n°05** (bouches corrigées : `test/v05/`, `test/levres.py`). v4 (bras dessinés par le code) refusée : finition différente du personnage. Bras : **fins, dessinés, avec quelques traits de muscle, jamais gonflés** (« trop musclé » refusé). **v5 validée par Hari (28/12/2026), pour toutes les prochaines vidéos ; fabrication : skill `presentateur-reflexia`** (essai d'origine : `test/test-v5-poses-animees.mp4`, sept poses complètes (`gen-muscle.py`, `test/muscle/`), animation par le code (`test/marionnette.py`), voix Sadachbia).

## Sous-titres (validés par Hari, 28/12/2026)
Une seule ligne, fond noir, en bas devant le présentateur ; les lettres passent du blanc au jaune une par une. Le cadre qui glisse sur les lettres est refusé. Posés par le skill `presentateur-reflexia`.

## Le rendu des vidéos : écran filmé, clair et lumineux (Hari, 28/12/2026)
- Du début à la fin : de vrais écrans filmés de trois quarts, comme à l'iPhone. Vraies interfaces, vrais logos, vraies captures du test.
- **Clair et lumineux** : blancs francs, couleurs vives, pas de coins sombres, pas de voile gris ni crème.
- Jamais de mélange entre écrans et décor créatif. Un seul personnage : le présentateur.
- Refusé : maquette en bois, carnet et nappe, bureau en volume, illustration de magazine, affiche graphique.
- Moteur : `CONTENT/2026-12-28_lot-presentateur/outils/plateau.js` (`ecran`, `filme`, `claude`, `page`) ; exemple : n°60.

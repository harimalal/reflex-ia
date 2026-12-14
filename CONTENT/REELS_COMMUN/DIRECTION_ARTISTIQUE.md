# Direction artistique Reflex IA — proposition v1 (14/12/2026) — **À VALIDER PAR HARI**
Source : analyse de 6 reels « direction artistique » fournis par Hari (`CONTENT/REELS_VEILLE/2026-12-14_lot1/SYNTHESE-DA.md`). Rien n'est appliqué à `camera.js` tant que Hari n'a pas validé. On reprend des principes, jamais d'images, textes ou éléments des créateurs.

## 1. Palette (tokens)
| Token | Hex | Rôle | Part de l'image |
|---|---|---|---|
| `--fond` | #0E0F13 | fond par défaut (noir légèrement bleuté, uni, léger vignetage) | 60–75 % |
| `--fond-2` | #1A1C24 | cartes, fenêtres, nœuds | 10–20 % |
| `--trait` | #2C2F3A | bordures, fils inactifs, grilles | fin |
| `--texte` | #F4F3EE | texte principal (blanc cassé, jamais #FFF pur) | — |
| `--texte-2` | #8B8E99 | texte secondaire, mots à venir | — |
| `--accent` | #FFE600 | **un seul accent** : mot dit, élément actif, chiffre clé (jaune Reflex IA, déjà notre curseur et notre pastille) | ≤ 5 % |
| `--ok` | #3DDC84 | validé / coche (usage rare) | ≤ 2 % |
| `--alerte` | #FF5A4E | barré, erreur, « payant » (usage rare) | ≤ 2 % |
| `--respiration` | #F2F0EA | fond clair chaud pour 1 séquence max (démo d'interface claire) | 0–1 séquence |
Règles : une vidéo = `--accent` + au plus un de `--ok`/`--alerte` ; pas de pastel, pas de ronds flous multicolores ; lumière = accent à 20–40 % d'opacité en glow.

## 2. Typographie
- Texte : sans-serif géométrique (Inter / équivalent déjà utilisé), blanc cassé, graisse 600–800.
- Contraste émotionnel : **1 mot par phrase clé en serif italique** (ex. Instrument Serif / Playfair Italic), même taille, couleur `--accent` ou blanc.
- Chiffres : sans-serif 800, très grands (200–320 px de haut à l'échelle 1080×1920), compteur qui monte.
- Labels : petites capitales espacées (letter-spacing 0,12 em), 22–26 px, `--texte-2`.
- Mot à mot : texte de la voix affiché mot par mot ; mot dit en `--accent` (ou inversé sur fond `--accent`), mots à venir en `--texte-2` à 35 %.
Échelle (px, 1080 de large) : 300 chiffre · 96 titre · 64 phrase · 44 sous-titre · 30 carte · 24 label.

## 3. Mise en page
- Un **monde par reel** : soit un canevas (workflow de nœuds reliés), soit un gabarit répété (tier list, liste n/N avec barre de progression), soit une fenêtre d'interface unique. La caméra se déplace dans ce monde au lieu de changer de décor.
- Titre-promesse **fixe** en haut (2 lignes max, capitales grasses, 1 segment en `--accent`) **ou** texte mot à mot en haut : pas les deux.
- Sous-titres bas (pastille sombre, une ligne) gardés si le texte n'est pas déjà en haut.
- Progression visible pour toute liste : « 2/9 », barre, compteur.

## 4. Mouvement (easing et durées)
- Caméra : poussées et glissés doux, `cubic-bezier(0.22, 1, 0.36, 1)` (sortie lente), 0,6–1,2 s ; plan moyen 5–7 s ; 0 à 10 coupes par reel ; dézoom final sur l'ensemble du monde.
- Éléments : apparition par échelle 0,92 → 1 + opacité, léger rebond (dépassement 3–5 %), 0,35–0,5 s ; cascade 60–90 ms entre éléments.
- Lumière vivante : halo qui respire (période 2–3 s), fils lumineux où une particule circule, rayons qui tournent lentement derrière l'élément-héros.
- Hook (0,7–3 s) : un « impact » unique : mot ou chiffre géant + explosion de lumière/particules en `--accent`.

## 5. Transitions
Autorisées : déplacement de caméra dans le même monde ; ouverture par la lumière (halo qui grandit) ; bascule franche sombre → `--respiration` (1 fois max) ; zoom à travers un élément.
Interdites : volets, glissements de diapositive, flous de transition génériques, changements de fond de couleur à chaque scène.

## 6. Son
Voix Sadachbia (inchangée), ≈ 3,2–3,6 mots/s ; musique électronique discrète 95–115 bpm sous la voix ; impact sonore (whoosh + basse) sur le hook et sur chaque chiffre clé ; ticks courts pour les cases cochées / la progression ; −14 LUFS intégrés.

## 7. Fin
Dézoom sur tout le monde (résultat d'ensemble) → maquette du commentaire avec le mot-clé en `--accent` (ou CTA partage) ; pas d'écran logo final.

## 8. Ce qui change par rapport aux reels actuels (à valider)
Fond sombre uni au lieu du pastel à ronds flous ; un seul accent (jaune) au lieu de 4 couleurs ; glow/halos/fils lumineux ; serif italique pour un mot ; titre fixe ou mot à mot (pas de titre qui change à chaque scène) ; progression n/N ; dézoom final. Inchangé : voix, curseur pixel jaune, vraies captures, commande tapée, durée selon le contenu, ouverture 0,7–1 s + hook.

## Retours de Hari sur les 10 planches (14/12/2026) — PRIORITAIRES sur la proposition ci-dessus
- **Fond clair par défaut** (il préfère le clair aux fonds foncés) ; les planches sombres 1, 2, 4, 7 sont gardées pour leur structure, à passer en clair.
- Préférées : **1, 2, 4** ; la meilleure : **7** (titre-promesse fixe en capitales + chiffre géant + compteur).
- Défaut général : « encore un peu plat ». Objectif : **une complexité visuelle au départ, une simplicité dans le mouvement** ; amener le workflow comme **un chemin, une histoire**, par une progression visuelle fluide ; **petit effet 3D** (couches, blocs, ombres) avec des éléments qui **ressortent de l'écran**.
- **Montrer le résultat** (contrairement aux autres options).
- Ne plus se contenter de nos références (blog, carrousels…) : **créer des images réalistes avec Picsart** (MCP).
- Prochaine étape : Hari envoie d'autres vidéos ; on recompile la DA ; on commence avec les skills actuels.

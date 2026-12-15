# Direction artistique Reflex IA — proposition v1 (14/12/2026) — **À VALIDER PAR HARI**

## Retours de Hari du 15/12 — PRIORITAIRES sur tout ce qui suit
- **Chartes retenues : planches 21 (bleu clair épuré), 28 (corail relief), 30 (verre bleu/lavande), 31 (corail sur pêche).** Les autres chartes sont rejetées. Tokens CSS exacts dans `CHARTE_REELS_V8.md`.
- **Les 6 formats sont gardés** : canevas de workflow (n°21), interface Claude (n°23), chemin 1→6 (n°24), système puis zoom (n°7), Notion en verre (n°22), carrousels (n°3). Charte conseillée par format dans `CHARTE_REELS_V8.md`.
- **Plus de jaune** (fond, surlignage, contour, pastille), sauf le curseur pixel ; **surlignages pastel proches du fond**.
- **« Pas de texte ombres couleur » (interprétation à confirmer)** : interdit d'avoir une ombre, une extrusion ou un contour de texte en couleur ; texte sans ombre ou ombre neutre très discrète. Les ombres de cartes restent en gris neutre.
- **Interfaces d'outils le plus réalistes possible** : toute interface montrée (Claude, Notion, Gmail, Vinted, GitHub, terminal, Instagram…) est une vraie capture ou une reproduction fidèle au maximum (typographie, icônes, barres latérales, onglets, états réels, données de démo plausibles), en très grand, jamais un schéma générique. Par format : quelles interfaces, où sont les captures dans nos dossiers reel, et ce qu'il reste à capturer ou reproduire → tableau « Interfaces réelles à montrer par format » de `CHARTE_REELS_V8.md` (liste à faire : chat Claude, terminal Claude Code, écrans Metricool/Brevo/Calendly/HubSpot/Sheets, GitHub, Cloudflare Pages, espace Notion de démo, Instagram, annonce Vinted).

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

## Lot 2 : interface Claude en clair (15/12/2026, d'après CG-01 à CG-04) — à valider par Hari
Source : `CONTENT/REELS_VEILLE/2026-12-14_lot1/SYNTHESE-CG.md`. Principes seulement, jamais d'images ni de textes des créateurs.

### Tokens clairs
| Token | Valeur | Rôle |
|---|---|---|
| `--fond-clair` | #FAF7F2 (blanc cassé chaud) | fond par défaut, pleine page |
| `--forme` | #EFE8DE à 40 % | grandes formes organiques très pâles derrière (remplacent les ronds flous multicolores) |
| `--carte` | #FFFFFF | fenêtres, cartes, pastilles |
| `--encre` | #1B1A18 | titres, texte principal |
| `--encre-2` | #8A857D | texte secondaire, étapes à venir |
| `--accent` | #FFE600 (jaune Reflex IA) ; à tester : terracotta #C8553D comme second choix | un seul accent par reel (mot dit, étape active, chiffre clé) |
| `--ok` / `--stop` | #2E9E5B / #D64545 | coches, tampons « bloqué » (rares) |
| `--ombre` | 0 24px 60px rgba(40,30,20,.14) + 0 4px 12px rgba(40,30,20,.10) | relief des cartes (deux couches) |

### Typo
Titres en sans-serif arrondie très grasse (noir) ; texte « de Claude » et chiffres géants en serif ; étiquettes d'étape en petites capitales espacées. Chiffre géant 280–320 px, titre 96 px, étiquette 24 px (échelle 1080 × 1920).

### Relief (réponse à « encore un peu plat »)
Cartes empilées en 3 plans (arrière flou léger, milieu, avant net) avec ombre portée à deux couches ; éléments qui **dépassent** du cadre de la fenêtre (carte qui sort de l'écran, logo qui flotte) ; léger parallaxe (avant 1,0 / milieu 0,9 / arrière 0,8) pendant les poussées de caméra ; tampons inclinés (−6° à −10°) qui claquent (échelle 1,3 → 1 en 0,25 s) ; halo coloré de l'accent derrière l'élément actif.

### Interface en grand
Fenêtre d'app à 90–96 % de la largeur, barre d'onglets (Chat / Cowork / Code ou équivalents), points de fenêtre rouge-orange-vert, hauteur y 300 → 1500 ; on remplit le même cadre étape après étape ; curseur pixel jaune, clics visibles.

### Séquence « prompt → résultat »
1) L'étape s'annonce (étiquette « NIVEAU 3 SUR 8 » + titre court + barre segmentée en haut). 2) Le champ de texte s'agrandit, le prompt se tape caractère par caractère (curseur de saisie). 3) Le résultat se construit en direct dans la fenêtre. 4) Un gros plan sur le livrable, le mot clé en accent. 5) Retour au plan large, l'étape se coche, on passe à la suivante.

### Complexité → simplicité (chemin)
Plan 1 : le système entier visible (carte du workflow ou grille de cadenas), numéroté ; puis la caméra suit un chemin lumineux de 1 à N, un secteur à la fois (le reste s'estompe) ; dézoom final sur le tout, résultats allumés. Une couleur de zone par étape reste possible si le fond reste clair et l'accent unique.

### Mouvement
Easing `cubic-bezier(0.22,1,0.36,1)`, poussées 0,6–1,2 s, apparitions échelle 0,92 → 1 + fondu, cascade 60–90 ms, un changement visuel toutes les 3–5 s, 0 à 10 coupes.

### Fin
Récap en cartes cochées → maquette « Follow + Comment » avec le mot-clé tapé → bouton « Abonné ✓ » ; pas d'écran logo.

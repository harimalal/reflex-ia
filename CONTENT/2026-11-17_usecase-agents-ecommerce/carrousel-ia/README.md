# Carrousel « Boutique Shopify : des réponses clients prêtes en un clic » — 11 slides, 2160×2700, style « juste milieu »

**API Google, modèle `gemini-nano-banana-2.1`**, 2K natif (1856×2304) agrandi à **2160×2700** (le double du 1080×1350), logos collés à cette taille. Script : `scripts/carousel-generate-google.py` (taille 2K : variable `imageSize`) puis `scripts/carousel-compose.py <brut> <sortie> <plan> <dossier_2k>` ; prompts : `prompts-nano-banana-2.1-2k.json`.
Style (retours de Hari du 17/11) : **juste milieu entre le plat et le 3D** — fonds en dégradé pastel avec grands cercles translucides, trames de points et arcs fins (comme la version 3D) ; cartes blanches à ombre douce ; **quelques rendus 3D légers** (icônes douces mates sur les slides 3, 4, 7 et la couverture) ; texte très lisible ; surligneur jaune.
Cas : ICP = boutique en ligne (Shopify) de 2 à 10 personnes ; douleur = les mêmes questions clients. 1re slide : ICP et bénéfice en grand. Éléments : `../atomes.md`, `../positions.md`.
Ordre : 1 couverture (3 logos) · 2 le quotidien (boîte mail) · 3 ce que vous gagnez · 4 de la question à la réponse · 5 l'organisation en un coup d'œil (4 logos) · 6 en entrée : vos outils (4 logos + droits) · 7 le harnais · 8 l'équipe d'agents (1 logo) · 9 un SKILL.md par agent · 10 en sortie (3 logos) · 11 CTA reflex-ia.com.

## Fichiers
`instagram/` PNG 1080×1350 · `hires/` JPEG q95 2160×2700 (les PNG sans perte ne sont pas dans le dépôt, ~50 Mo : à régénérer par `carousel-compose.py` avec le dossier 2K) · `linkedin/carrousel-linkedin.pdf` (2K, ≈ 10 Mo).
Versions écartées : `ancienne-version-nb21-1k/` (plat, 1K), `ancienne-version-sunburst/`, `source-html/slide-09-skillmd.html`, `test-nano-banana-pro-s02.png`.

## Coût (estimé ; tarifs Google relevés sur des sites tiers, à vérifier)
- Version 2K « juste milieu » : 17 images 2K Nano Banana 2.1 (2 tests + 11 slides + 4 corrigées) ≈ 28 560 tokens d'image (30 $/M) + réflexion + entrée ≈ 1,07 $ ≈ **0,99 €**.
- Versions précédentes de ce carrousel : ≈ 0,77 € (1K plat, test Pro, 3 slides Sunburst). Total carrousel ≈ **1,76 €**.

## Points à vérifier
- Scénario illustratif non testé ; outils cités à titre d'exemple ; droits d'accès = hypothèses ; aucun gain chiffré.
- Logos : Shopify 144 px, Colissimo 256 px, Notion 256 px, Gmail 96 px, Claude 248 px ; **Slack 35 px, très doux** (slide 10). Les logos sont agrandis depuis ces sources.
- Défauts de génération corrigés par régénération : badge de la couverture (point en trop), pictogrammes de type emoji et puce qui débordait (slide 7), fiches qui se chevauchaient (slide 9), coches délavées (slide 11). Restent : la frise de la slide 4 répète le numéro dans la pastille et dans le texte ; quelques petites formes décoratives flottantes à la slide 2.

## Retour de Hari (17/11, après cette version)
Cette version « juste milieu » est jugée **« average »** : la 3D partout avait 10 fois plus d'impact, le plat 5 fois mieux. À refaire en **plat avec icônes, badges et logos en 3D** (variante hybride du skill `SKILL_CAROUSEL_FACTORY_V3_PLAT.md`) si Hari le demande.

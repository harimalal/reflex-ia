# Session cloud — 2026-09-16 18h — Comparatif upscaling images IA

## Résumé
Exécution du cron `AUTOMATION/comparatif_publish_cron_prompt.md` (publication automatique, sans supervision humaine). File `Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md` : ligne #19 (`comparatif_outils_ia_creation_contenu_2026.html`) écartée pour doublon, ligne #20 (`comparatif_outils_upscaling_images.html`) publiée.

## Ligne #19 — écartée (anti-doublon, règle 1bis)
Outils du tableau source : Jasper, Writesonic, Copy.ai, Anyword, Rytr (5 outils). `grep '^outils:' src/content/blog/*.md` montre que ces 5 outils sont déjà intégralement couverts par `compare_2026-08-05_redaction-copywriting-ia-2026.md` (9 outils : Writesonic, TextCortex, Jasper AI, Copy.ai, Anyword, Rytr, Frase.io, Grammarly, QuillBot) — les 5 outils du nouveau comparatif y figurent tous. Un second recoupement existe avec `blog_2026-08-06_copywriting-ia-jasper-copyai-writesonic-comparatif-2026.md` (3 outils : Jasper, Copy.ai, Writesonic), qui porte déjà un titre en question quasi identique à celui envisagé ("Copywriting IA (2026) : Jasper, Copy.ai ou Writesonic ?"). Le Jaccard technique (`scripts/check-internal-links.mjs`) n'aurait probablement pas bloqué le build (5/9 ≈ 56 %, sous le seuil de 80 %, car la fonction mesure intersection/union et non le recouvrement du plus petit ensemble), mais l'intention de la règle 1bis — éviter de recréer la cannibalisation déjà rencontrée deux fois en août 2026 — l'emporte sur la lettre du script : republier un panorama généraliste dont 100 % des outils sont déjà notés dans un comparatif dédié n'est pas un angle réellement différent. Ligne marquée "Déjà publié le 2026-09-16 — voir `compare_2026-08-05_redaction-copywriting-ia-2026.md`".

## Ligne #20 — publiée : upscaling d'images IA
8 outils extraits intégralement du fichier source (rendu JS `tools[]`, aucune donnée inventée) : Let's Enhance (17/20), VanceAI (16/20), Topaz Gigapixel AI (15/20), Upscayl (15/20), Magnific AI (13/20), Bigjpg (13/20), Remini (11/20), Waifu2x (10/20) — ordre déjà décroissant par score dans la source, conservé tel quel.

Anti-doublon confirmé : aucun de ces 8 outils n'apparaît dans un `outils:` existant (grep vide).

Titre retenu : **"Let's Enhance vs VanceAI vs Topaz Gigapixel : upscaling IA 2026"** (63 car., format "vs" — variation volontaire après "Top N + pépite" le 09-14 et "le match X,Y,Z" le 09-15). Top 3 nommés = 3 premiers du classement par score. `usage: "Image & vidéo"`, `categorie: "Guides"`, `format: "guide"`, `sujet: "Upscaling d'images IA"`.

Structure appliquée strictement selon `SKILL_COMPARATIF_FACTORY.md` + référence `compare_2026-08-05_agents-ia-business-en-ligne-2026.md` : intro (3 paragraphes) → needs-framework (4 critères expliqués : Qualité, Polyvalence, Batch, Prix) → cmp-tagbar → highlight-box Top3 → gem-box (Upscayl, pépite gratuite/open-source/locale) → redflag-box (Magnific AI, Remini, Waifu2x, Topaz Gigapixel AI) → cmp-table (8 lignes, pips + rangs + verdicts conservés de la source) → note méthodologie → cmp-content-grid (6 cartes d'usage) → cmp-profile-grid (8 profils) → 3 liens "Comparatifs liés" vers des articles déjà publiés (génération d'images, Midjourney vs Ideogram, Writesonic e-commerce). Section "Post LinkedIn/Instagram" et script `copyPost` totalement exclus. Pas de bandeau intrus dans la source (aucun outil écarté à signaler).

Fichier : `src/content/blog/compare_2026-09-16_upscaling-images-ia-2026.md`.

## Build
`node_modules` absent au démarrage (conteneur neuf) — `npm install` nécessaire avant le premier build. `npm run build` vert (89→90 permalinks, aucun lien interne cassé, aucune alerte de doublon d'outils, titre à 63 caractères sous le plafond dur de 70). Page générée : `dist/blog/upscaling-images-ia-2026/index.html`.

## Publication
Push sur `claude/bold-hopper-b7ni3o` (cet environnement cloud n'a pas d'accès push direct sur `main`) → PR #7 (`create_pull_request`, base `main`) → `merge_pull_request` (squash) → `"merged": true` confirmé. `Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md` mis à jour dans le même commit (lignes #19 et #20).

## État final de la file
Lignes "À publier" restantes : #21 (`comparatif_luma_agents_video_image_2026.html`) et #22 (`comparatif_bases_de_donnees.html`).

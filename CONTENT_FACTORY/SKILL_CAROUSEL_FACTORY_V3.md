# SKILL_CAROUSEL_FACTORY_V3.md — Carrousels Reflex IA en slides entières générées par l'IA
# Créé le 2026-10-27, après 6 carrousels produits avec cette méthode (journal : `CONTENT_FACTORY/carrousel/LOG_CARROUSELS_IA.md`).
# Remplace le V2 pour tout ce qui touche à l'image et au rendu. Le V2 reste la référence pour la fiche de faits, la position et le registre.
# Exécuté dans Claude Code (cloud ou CLI) avec le connecteur ElevenLabs (outils `creative_*`).

## Principe

Les modèles de Hari (`CONTENT_FACTORY/carrousel/references/`) ne sont pas des slides montées en HTML : texte, cartes, icônes, tableaux et maquettes d'interface sortent **d'un seul rendu** du modèle d'image. D'où la lumière cohérente, les ombres et les écrans qui paraissent réels. Le HTML, même avec de belles photos, reste plat (essais du 26/10 : argile 3D refusée, rendu plat refusé).

| V2 (HTML + images sans texte) | V3 (slide entière IA) |
|---|---|
| Texte en HTML, garanti juste | Texte généré, **vérifié slide par slide** à la vision, corrigé ou régénéré |
| Images décoratives sans texte, 2 à 4 par carrousel | Toute la slide est une image : titre, cartes, icônes, tableau, interface |
| Logos : bibliothèque de marques | Logos : **vrais favicons collés** sur des carrés magenta (étape 7) |
| Coût : 2 à 4 images ≈ 0,07 à 0,20 € | Coût : **256 crédits la slide ≈ 0,051 €**, 11 slides ≈ 2 800 crédits ≈ 0,56 € |

Ce qui reste verrouillé : aucune donnée inventée (tout vient de l'article), position écrite avant la première slide, domaine **reflex-ia.com**, format 4:5.

## Prérequis

- Connecteur ElevenLabs avec les outils `creative_create_flow`, `creative_add_flow_node`, `creative_run_flow_nodes`, `creative_get_flow_run_status`, `creative_attach_reference_file`, `creative_get_available_assets` (outils différés : les charger avec ToolSearch).
- Python avec `pillow`, `numpy`, `opencv-python` (venv dans le scratchpad) ; polices Inter dans `/usr/share/fonts/opentype/inter/`.
- Forfait : 25 000 crédits = 5 € → **0,0002 € le crédit**. Toujours compter en crédits puis en euros (les anciens README parlent de « $ » : c'est le même montant en €, à lire en €).

## Étapes (dans l'ordre, chacune produit un fichier)

| # | Étape | Fichier | Bloquant si |
|---|---|---|---|
| 1 | Lire l'article source en entier | `CONTENT/<date>_<slug>/atomes.md` (faits C1…Cn, avec statut) | un fait sans appui dans l'article |
| 2 | Écrire la position (thèse, verdicts, pépite, red flags) | `positions.md` (modèle `MODELE_FICHE_POSITION.md`) | absente |
| 3 | Tirer l'archétype, la suite de types et les formats d'illustration (voir « Diversification ») | `registre.json` lu avant | même suite que l'un des 3 derniers |
| 4 | Storyboard : 8 à 11 slides, texte exact en français (25 mots max par slide), un message par slide | dans `atomes.md` / README | un chiffre absent de `atomes.md` |
| 5 | Générer : 1 flow, 1 nœud par slide, `gpt-image-2.5-sunburst`, 4:5, 1K, qualité haute, `generations_count: 1` | `carrousel-ia/prompts.md` (prompts envoyés) | — |
| 6 | **Contrôle visuel de chaque slide brute** (checklist ci-dessous) ; régénérer ou corriger localement | — | une faute de texte, un chiffre faux, un logo déformé |
| 6 bis | **Option 2K** : agrandir les slides contrôlées avec Real-ESRGAN (gratuit, ≈ 130 s la slide sur CPU) : `scripts/carousel-upscale.py` | `hires/`, PDF 2K | — |
| 7 | Logos : favicons → carrés magenta → `scripts/carousel-compose.py` | `logos/*.png`, `plan-logos.json`, `instagram/`, `linkedin/` | un carré magenta resté nu |
| 8 | README, dépenses, registre, journal | `README.md`, `depenses-images.json`, `registre.json`, `LOG_CARROUSELS_IA.md`, `AUTOMATION/production_log.md` | — |
| 9 | Commit en français, push, envoi des 11 PNG + PDF à Hari (message court : coût et points à vérifier seulement) | — | — |

Dossier de sortie : `CONTENT/<date>_<slug>/carrousel-ia/{instagram,linkedin,logos,prompts.md,plan-logos.json,README.md}`.

## Génération (étape 5)

1. `creative_create_flow` (un flow pour les slides, un second pour les favicons).
2. Un nœud `creative_add_flow_node` par slide, modèle `gpt-image-2.5-sunburst`, **4:5, 1K, qualité haute** (255,84 crédits). Lancer les 11 d'un coup avec `creative_run_flow_nodes` (`generations_count: 1`, `estimate_only` possible), puis `creative_get_flow_run_status`.
3. La sortie de `get_flow_run_status` dépasse la limite : elle est sauvegardée dans un fichier ; le lire avec python (`generations[i].content_url` dans l'ordre des nœuds) et télécharger les PNG (832×1040). Les URL signées durent environ 2 h.
4. Attente : `timeout 55 bash -c 'until [ -f /nonexistent ]; do sleep 5; done'` (pas de `sleep` enchaînés).

### Bible de style (bloc fixe, à coller dans chaque prompt)

Garder cette ossature et ne changer que le contenu (exemple complet : `CONTENT/2026-09-15_creative-pub-ia-admakeai-adcreative-predis-2026/carrousel-ia/prompts.md`) :

```
Premium Instagram carousel slide, portrait 4:5, in French, polished SaaS-marketing style like a Dribbble/Behance case study. <FOND PASTEL de la slide> with large soft translucent circles in a corner.
TOP: white pill-shaped brand badge top-left reading exactly "REFLEX•IA" in heavy black sans-serif with a red dot; small rounded translucent pill top-right reading "n/N".
TITLE (very large, ultra-bold black geometric sans-serif, left-aligned, tight leading): "<ligne 1>" / "<ligne 2>" — the words "<1 à 3 mots>" sit on a bright yellow (#FFD93B) rounded highlighter band.
<BLOCS : cartes blanches arrondies, ombres douces, libellés entre guillemets, icônes>
FOOTER (small grey): "<mention de statut : scores éditoriaux / compilé / non testé>"
STYLE OF ANY ICON: light 3D cut-out objects or icons on a frosted-glass badge surface; never flat clip-art; no emoji.
STRICT: no plants, no mugs, no notebooks, no desk objects, no people; no laptop unless it shows a realistic interface. All visible French text must be spelled exactly as written above, with correct accents. Any other text must be abstract unreadable grey lines, no other numbers, no English words. No extra words, no watermark.
```

Règles de prompt apprises :
- **Texte rare et gros** : titres et libellés courts entre guillemets ; le modèle écrit bien les titres, mal les petites lignes. Les micro-textes des maquettes sont des lignes grises abstraites.
- **Aucun chiffre ni marque dans les maquettes** (une maquette avec « 1.2M Views » ressemble à une mesure réelle). Si un pourcentage décoratif subsiste (92 %, 78 %), le signaler dans le README.
- **Logos** : demander « exactly N solid flat pure magenta (#FF00FF) rounded squares, nothing inside, no gradient, no outline, no shadow » à l'endroit de chaque logo, et écrire le nom de l'outil à côté (orthographe exacte).
- **Pagination** : `n/N` du carrousel complet dès la première génération (renuméroter après coup coûte une retouche).
- **Fonds par slide, dans l'ordre des modèles** : lavande → pêche/rose → bleu clair → menthe → bleu → rose → … → **bleu nuit (#0B1433) pour le résumé**. Une couleur de fond par slide, jamais deux slides voisines identiques.
- **Style « juste milieu » (retours de Hari du 17/11)** : le rendu 3D en verre dépoli « faisait trop IA », mais le tout plat perdait la finition premium. Retenu : **fonds en dégradé pastel avec grands cercles translucides, trames de points et arcs fins**, cartes blanches à ombre très douce, texte très lisible, **quelques icônes 3D légères** (objets mats arrondis, ombrage doux, jamais brillants ni en verre), pas de robots ni de mascottes, pas d'emoji. Bloc de style : `CONTENT/2026-11-17_usecase-agents-ecommerce/carrousel-ia/prompts-nano-banana-2.1-2k.json`. Les pictogrammes de type emoji dans les puces se corrigent en demandant des puces « text-only ».
- **Surligneur jaune toujours** (pas de couleur par carrousel : retour de Hari du 26/10, aligné sur ses modèles).

## Diversification : un format d'illustration par message

Hari refuse les carrousels qui se ressemblent et les décors d'ordinateurs partout. **Choisir le format d'illustration d'après le message de la slide**, pas d'après l'habitude :

| Message de la slide | Format d'illustration |
|---|---|
| Un outil et sa limite | écran d'interface réaliste (fenêtre en verre dépoli) + panneau de limites |
| Un processus, des étapes | workflow vertical ou horizontal, flèches, cartes d'étapes |
| Des différences entre familles | trois colonnes ou trois cartes avec mini-interfaces |
| Des critères | 4 encarts explicatifs (icône 3D, titre, définition de l'article, pastille « point clé ») |
| Un classement | podium 3D (or, argent, bronze) + liste, ou barres, ou tour classée |
| Un prix ou un volume | barres comparatives, jauges d'usage, ticket de crédits, camembert |
| Un avant / après | deux objets reliés par une flèche (verrou → bouton), frise |
| Une chronologie | frise avec jalons |
| Des risques | schéma d'architecture ou arbre de décision, triangles d'alerte 3D |
| Besoin → outil | tableau en cartes flottantes (en-tête violet, une icône par ligne) |
| Conclusion | liste cochée + carte CTA « Lire le comparatif » + `reflex-ia.com` |

**Tirage obligatoire** : avant d'écrire le storyboard, lire `CONTENT_FACTORY/carrousel/registre.json` ; le nouveau carrousel ne reprend ni l'archétype, ni la dominante, ni la suite de types de l'un des 3 derniers. Suite de départ (à adapter, jamais deux fois de suite) :
`cover (tuiles de logos + fenêtre d'interface)` · `problème (workflow)` · `familles/logiques (3 cartes)` · `critères (4 encarts)` · `classement (podium + liste)` · `zoom outil 1` · `zoom outil 2 ou duo` · `pépite (illustre le principe, pas seulement un chiffre)` · `red flags (lignes avec triangle d'alerte)` · `profils (tableau)` · `résumé + CTA`.

Contraintes de forme apprises : pas d'emoji (icônes seulement) ; pas de plantes, tasses, carnets, objets de bureau ; ordinateur **seulement** avec une interface réaliste et jamais sur toutes les slides ; la slide « pépite » doit illustrer le principe et l'expliquer ; les 4 critères sont toujours en encarts expliqués.

## Contrôle visuel (étape 6) — slide par slide, jamais en planche seule

Lire chaque PNG brut (pas une planche) et vérifier, dans cet ordre :

1. **Titre et sous-titre** : mot à mot contre le storyboard, accents, apostrophes.
2. **Ponctuation et chiffres** : un « AdCreative,ai » (virgule au lieu du point) et un « 39 » dont le 9 était inversé sont déjà sortis. **Zoomer** (recadrage ×4) sur chaque nombre et nom d'outil.
3. **Chiffres de l'article** : prix, scores, crédits, pourcentages comparés à `atomes.md`.
4. **Pagination** `n/N` et nom de la marque `REFLEX•IA`.
5. **Emplacements magenta** : nombre exact ; position cohérente avec le nom d'outil écrit à côté.
6. **Interdits** : emoji, plante, tasse, carnet, ordinateur sans interface, texte anglais décoratif, chiffre inventé dans une maquette.
7. **CTA** : `reflex-ia.com` (le domaine `reflexi-ai.com` de CLAUDE.md et du V2 est faux).

Réponse à une faute :
- **Faute isolée** (un chiffre, une virgule) sur fond quasi uni → `scripts/carousel-fixtext.py` (inpainting + Inter), recadrage de contrôle avant de remplacer.
- **Faute dans un titre, une carte, une maquette, un logo déformé** → **régénérer ce nœud seul** (0,051 €). Maximum 2 essais ; au-delà, simplifier le prompt (moins de texte).
- Ne jamais corriger à l'œil sans relire : un seul passage de contrôle est insuffisant.

## Logos réels (étape 7)

1. Favicons : `https://www.google.com/s2/favicons?domain=<domaine>&sz=256` ; les sites des éditeurs renvoient 403 depuis le bac à sable, mais `creative_attach_reference_file` (paramètre `url`) les récupère.
2. `creative_get_available_assets` → `preview_url` (valable ~2 h) → télécharger (`.webp`) → convertir en PNG (`logos/<nom>.png`).
3. Qualité : 180 à 256 px = bon ; 48 px (AdMakeAI, HeyGen, Hermes) = doux ou inutilisable ; GitHub 32 px = doux. Le dire dans le README.
4. `plan-logos.json` : pour chaque slide, des groupes `{"order": "x"|"y", "ymin"/"ymax" optionnels, "logos": [...]}` (ordre gauche→droite ou haut→bas des carrés magenta détectés).
5. `python3 -I scripts/carousel-compose.py <brut> <carrousel-ia> <plan-logos.json>` : agrandit à 1080×1350 (Lanczos + netteté), colle les logos (fond blanc arrondi, logo à 80 %), exporte `instagram/slide-NN.png` et `linkedin/carrousel-linkedin.pdf`. Le script s'arrête si le nombre de carrés magenta ne correspond pas au plan.
6. Mascottes, logos dessinés par le modèle (Slack, Notion, Claude Code…) : décoratifs, à signaler « à vérifier » dans le README.

## Coût et suivi (étape 8)

| Réglage | Crédits | € |
|---|---|---|
| `gpt-image-2.5-sunburst` 4:5 1K qualité haute (**retenu**) | 255,84 | 0,051 |
| `gpt-image-2` 4:5 1K qualité haute | 973 | 0,195 |
| `gpt-image-2` 1280×720 qualité moyenne (images décoratives V2) | 185 | 0,037 |
| `flux-3-image` 2K (chiffré, non testé) | 1 164 | 0,23 |
| `bytedance-seedream-5-pro` 3:4 2K (chiffré, non testé) | 818 | 0,16 |

Carrousel de 11 slides sans perte : 2 814 crédits ≈ 0,56 €. Compter **toutes** les générations (régénérations comprises) dans `CONTENT_FACTORY/carrousel/depenses-images.json` (clé `AAAA-MM`, en €) et dans `LOG_CARROUSELS_IA.md`. Étude détaillée des modèles : `CONTENT_FACTORY/carrousel/ETUDE_MODELES_IMAGE.md`.

Limites connues : sortie 832×1040 (petits textes flous au zoom ; l'option 2K gratuite de l'étape 6 bis les rend nets sans régénérer, test du 27/10 sur le carrousel pubs IA) ; texte jamais garanti à 100 % à la génération (d'où l'étape 6) ; logos de 48 px doux.

## Alternative retenue le 17/11 : API Google (Nano Banana) au lieu d'ElevenLabs
Quota ElevenLabs épuisé (10 039 crédits sur le plan) ; la clé `GOOGLE_API_KEY` de l'environnement et l'hôte `generativelanguage.googleapis.com` suffisent. Test comparatif sur la même slide : texte français sans faute avec `gemini-nano-banana-2.1` et `gemini-3-pro-image` ; **2.1 retenu** (rendu plus aéré, ≈ 0,034 $ l'image en 1K soit ≈ 0,04 € avec la réflexion, contre ≈ 0,13 € pour Pro). Sortie 928×1152 en 1K, **1856×2304 en 2K** (`imageSize: "2K"`, ≈ 0,05 $ l'image ; Hari veut les carrousels en **2160×2700** : composer avec le dossier 2K de `carousel-compose.py`). Commande : `python3 -I scripts/carousel-generate-google.py <prompts.json> <brut> [modèle] [slides]`, puis `carousel-compose.py` (lit la largeur réelle). Les prompts V3 (bible de style) fonctionnent tels quels ; les emplacements magenta aussi (le modèle y dessine parfois un pictogramme, recouvert par le script). Tarifs Google relevés sur des sites tiers : à vérifier sur la page officielle. Garder une génération par slide, refaire une slide seule en cas de défaut (pictogrammes de type emoji, par exemple : ajouter « chips contain text only »).

## Livrables et message final

11 PNG 1080×1350 + PDF LinkedIn + README du dossier + prompts. Le message à Hari tient en quelques lignes : lien des fichiers, coût en crédits et €, points à vérifier (logos doux, pourcentages illustratifs, logos dessinés par le modèle). **Ne pas décrire une liste de changements que Hari voit lui-même** (consigne du 27/10).

## Références visuelles

`CONTENT_FACTORY/carrousel/references/` : les 21 visuels de Hari (carrousel réunions IA en 8 slides, couvertures duel Perplexity / ChatGPT et podcast, planches d'ensemble). Analyse pixel par pixel : `CONTENT_FACTORY/carrousel/DESIGN_SYSTEM_ORIGINAUX.md`. Squelette des modèles : couverture (question d'achat + tuiles de logos + écran qui déborde) · définition · 4 critères · podium · zoom · « les autres » · quel outil pour quel profil · résumé sur fond nuit avec carte CTA.

## Pièges rencontrés (à ne pas refaire)

- Domaine `reflexi-ai.com` dans les CTA (corrigé sur 3 carrousels ; encore présent dans CLAUDE.md, le V2 et 14 fichiers texte).
- Anciennes versions écrasées sans copie : garder `ancienne-version/` quand une slide est refaite sur retour de Hari.
- Régénérer toutes les slides pour une retouche : ne refaire que les slides concernées (le reste ne se refait pas).
- Écran trop sage : demander des maquettes d'interface réalistes (barre latérale, onglets, cartes), pas un ordinateur posé sur un bureau.

# SKILL_CAROUSEL_FACTORY_V2.md — Carrousels Reflex IA, bons du premier coup, jamais deux fois pareils
# ⚠ Remplacé par SKILL_CAROUSEL_FACTORY_V3.md (2026-10-27) pour l'image et le rendu : slides entières générées, contrôle visuel, logos réels. Garder ce V2 pour la fiche de faits, la position et le registre.
# Fusion (2026-10-26) du skill de Hari « REFLEX·IA Carousel Factory v1.1 » et du système Claude Code de ce repo.
# Exécuté dans Claude Code. Remplace la partie « processus » de SKILL_POST_CARROUSEL.md (qui reste la référence technique du gabarit).

## Principe : cadrer le fond, libérer la forme

| Verrouillé (jamais laissé au modèle) | Libre (c'est là que naît la variété) |
|---|---|
| Texte, chiffres, logos : HTML, vérifiés contre la fiche | L'**angle** (archétype) et la **position** |
| Marque : pastille REFLEX●IA, numéro n/N, surligneur jaune, CTA reflexi-ai.com | Le **concept visuel** et les **images générées sans texte** |
| Format 1080×1350 (4:5), marges sûres, 6 blocs max par slide | L'**enchaînement** des types de slide (12 types) |
| Contrôles automatiques bloquants | La **couleur de fond par rôle** de chaque slide |

Pourquoi le v1.1 échouait au premier essai : le générateur dessinait le texte (accents, chiffres, logos déformés), la composition était décrite en mots (interprétation libre), le contrôle était subjectif. Ici, le générateur ne fait que des images sans texte ; le reste est du code.
Domaine : **reflexi-ai.com** (le v1.1 écrivait reflex-ia.com, à ne pas reprendre).

## Étapes (dans l'ordre, chacune produit un fichier)

| # | Étape | Fichier | Bloquant si |
|---|---|---|---|
| 1 | Lire l'article source en entier (repo `src/content/blog/`) | `atomes.md` : titre, URL canonique, faits avec statut, idées exclues | un fait n'a pas d'appui dans l'article |
| 2 | Écrire la position (ce que Hari pense : ça vaut la peine ?, red flags, pépite, cas d'usage) | `positions.md` (modèle `MODELE_FICHE_POSITION.md`) | absente |
| 3 | Brief : archétype, concept, suite de types, tons, prompts d'image | `carrousel.json` → `brief` | `content-qa` rouge (concept ou structure trop proches des derniers) |
| 4 | Storyboard : texte exact de chaque slide dans `slides[]` | `carrousel.json` | plus de 6 blocs, une slide sans message propre |
| 5 | Images générées (0 à 4, sans texte) | `node scripts/gen-art.mjs …/carrousel.json` → `assets/` | Claude regarde chaque image ; une image ratée est régénérée seule (`--force` après suppression) |
| 6 | Rendu | `node scripts/render-carousel.mjs …/carrousel.json` → `carrousel/instagram/slide-NN.png` + `carrousel/linkedin/carrousel-linkedin.pdf` | un ✗ (débordement, image écrasée) |
| 7 | Contrôle | `node scripts/content-qa.mjs CONTENT/[dossier]` + relecture visuelle des 8 PNG par Claude (une planche) | rouge ; texte ou visuel faux à l'œil |
| 8 | Registre + journal | `carrousel/registre.json`, `AUTOMATION/production_log.md` | — |

Règles du v1.1 conservées : une idée par slide ; chaque slide apporte une information nouvelle ; aucun fait, chiffre, outil ou test inventé ; exemples pédagogiques signalés comme exemples ; statut « compilé / testé / supposé » visible ; validation humaine avant publication ; ne jamais annoncer un fichier non vérifié.

## Variété : ce qui doit changer d'un carrousel à l'autre

1. **Archétype** (SKILL_DIRECTION_ARTISTIQUE.md §2) : panorama, classement, duel, coût réel, démo critiquée, pépite, pièges, tutoriel.
2. **Types de slide** (12) : `cover` (tuiles + maquette, ou art), `duel`, `hero` (image pleine page), `stat` (chiffre géant), `rows`, `criteria`, `compare`, `avantapres`, `steps`, `podium`, `list` (pépite / red flags), `quote` (avis réels sourcés), `zoom`, `profiles`, `cards`, `final`.
3. **Le contrôle refuse** une suite de types qui reprend à 60 % ou plus (même type, même position) l'un des 3 derniers carrousels, et avertit sous 5 types différents.
4. **Tons de fond par rôle** (palette du v1.1, clé `"tone"` par slide) : `lavande` couverture et outils · `rose` problème, red flags · `menthe` méthode, solution, pépite · `bleu` comparatif, architecture · `peche` exemples, cas pratiques. La dernière slide reste bleu nuit.
5. **Images** : un concept par sujet (objet qui porte la tension de l'angle), jamais le même que les 5 derniers.

Suites de départ (à adapter, jamais copier deux fois de suite) :
- classement : cover · rows (position) · criteria · podium · zoom · list · profiles · final
- duel : duel · compare · stat · rows (position) · zoom · zoom · profiles · final
- coût réel : hero · stat · rows · avantapres · list · steps · final
- pièges : cover · rows (position) · list · stat · podium · profiles · final
- tutoriel : hero · avantapres · steps · zoom · quote · final
- pépite : duel · stat · zoom · compare · quote · final

## Images générées (étape 5)

**Style retenu par Hari (2026-10-26) : photoréaliste, pas de 3D « clay » basique ni d'illustration plate.** Appareils réels (ordinateur, smartphone) montrant une interface claire avec du contenu photo (personnes, paysages, produits), sur fond studio de la couleur de la slide, lumière douce, ombres réelles. En couverture : `cover` + `tiles` + `art` → les tuiles de logos sous le titre, l'image détourée en débord en bas à droite (comme les modèles de Hari). Modèle : gpt-image-2 via ElevenLabs (~185 crédits, ~0,037 $ l'image en 1280×720). Le texte visible dans les écrans générés est décoratif ; ne jamais y mettre un chiffre ou une marque d'outil réel.

- Uniquement : objet d'accroche (`hero`), éléments flottants, fonds. **Jamais** de texte, chiffre, logo ou interface d'outil réel (une capture réelle de Hari passe en `"ui"`).
- Gabarit de prompt : SKILL_DIRECTION_ARTISTIQUE.md §5 (bloc de style commun à tout le carrousel).
- Coût : environ 0,05 $ (moyenne qualité) à 0,17 $ (hero haute qualité) par image ; 2 à 4 images par carrousel ; plafond `ART_BUDGET_USD` (25 $ par mois par défaut) suivi dans `carrousel/depenses-images.json`.
- Prérequis : `OPENAI_API_KEY` ou `GEMINI_API_KEY` dans l'environnement, domaine autorisé dans la politique réseau. Sans clé, Claude dessine les visuels en SVG (plus plats, gratuits).

## Économie de tokens (exécution)

- Lire l'article une fois, en extrayant le texte (sed sur les balises), pas le HTML complet.
- Ne regarder qu'une planche des 8 slides (`sheet`), puis zoomer seulement sur une slide signalée.
- Corriger le JSON par petites éditions, relancer le rendu d'un seul format pendant les essais (`… carrousel.json instagram`).

## Livrables

8 PNG 1080×1350 numérotés `slide-01.png`…, PDF LinkedIn (une page par slide, même ratio), posts LinkedIn et X (SKILL_STYLE_ECRITURE.md), bilan : contrôles passés, limites restantes (logos manquants, images non générées).

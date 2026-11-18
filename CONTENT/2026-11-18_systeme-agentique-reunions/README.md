# Système IA — Réunions : de la discussion aux actions suivies (9 pages 4:5, 2160×2700)

Quatrième cas du format « Système IA », avec une **logique propre au sujet : le temps de la réunion** (avant, pendant, après, suivi) et non un pipeline de lots.
**Schéma en 4 bandes** : 1 AVANT (invitation Agenda + actions ouvertes → Préparateur haiku → ordre du jour) · 2 PENDANT (vous menez la réunion, transcript ou notes) · 3 APRÈS (Synthétiseur → Extracteur → Rédacteur, tous sonnet ; Vérificateur sonnet contre le transcript ; décisions « Fidèle et complet ? » (retour 2 tours max) et « Vous validez ? » ; Planificateur haiku ; base Actions) · 4 SUIVI (Relanceur haiku : « Faite à temps ? » oui → clôturée ; non → relance, 2 max, puis report à la prochaine réunion = boucle qui revient dans « Avant »). Rail violet vertical = harnais lu par tous les agents. Boucle mensuelle : Analyste (opus) → règles de réunion.
**Pages** : 1 schéma · 2 entrées et outils · 3 les 8 agents · 4 le processus (7 étapes, 3 décisions) · 5 les livrables (7 items) · 6 à 8 prompt à copier-coller en 3 parties (CTA sur la 8) · 9 texte du post + 5 hashtags.
**Fonds variés Reflex IA** : ciel (schéma), rose, sable, menthe, pêche, lavande, ciel, bleu nuit (page du CTA), menthe.
Fabrication : HTML/SVG, 0 crédit d'image (`build-reunions.py`, rendu `node render.cjs`). Prompts : `prompt-claude-code.md` ; texte du post : `texte-du-post.md`. PDF : `carrousel-reunions.pdf` (9 pages) et `…-sans-texte-du-post.pdf` (8 pages).

## Points à vérifier
- Prompt et système non testés dans Claude Code ; connecteur Gmail parfois absent de `/mcp` ; planification (veille de réunion, échéances) à confirmer (`/loop` ou tâche planifiée).
- **Transcript** : produit par l'outil de visio de l'utilisateur (ou ses notes) puis collé ou déposé en fichier ; le système ne se connecte pas à Zoom, Teams ou Meet. L'enregistrement des participants relève du consentement et du RGPD, à encadrer par l'utilisateur.
- Aucun envoi automatique : brouillons Gmail uniquement, l'utilisateur relit et envoie ; les relances sont des brouillons.
- Le statut des actions est mis à jour à la main dans Notion (hypothèse) ; aucun gain chiffré.

## Variantes du schéma (18/11, demande de Hari)
Traits plus fins (cartes 2 px, bandes 2 px, flèches et losanges 2,4 px au lieu de 3 à 5 px) ; **chaque bande a pour fond la couleur de son trait en version claire** (13 % de la couleur sur blanc, `color-mix`). Trois fonds de slide testés dans `variantes-schema/` : `fond-ciel` (dégradé bleu pâle d'origine), `fond-clair` (quasi blanc bleuté), `fond-blanc`. Générer une variante : `SCHEMA_BG=light|white|sky python3 build-reunions.py` puis rendre `schema-v3.html`. Les autres pages du carrousel ne sont pas modifiées.

## Schéma v2 (18/11, 2e retour de Hari) — `variantes-schema/schema-v2-fond-clair-*.jpg`
Fond de slide clair retenu. Titres de section (AVANT, PENDANT, APRÈS, SUIVI, SORTIES) **centrés sur le bord haut de leur bande** ; **espaces entre sections augmentés** (+14 px par section, diagramme réduit à 94 %) ; **trait vertical violet supprimé** (le harnais est rappelé dans la légende : « ■ harnais : lu par tous les agents »). Deux versions : `avec-contour` et `sans-contour` (bandes sans trait, fond teinté à 18 %). Génération : `SCHEMA_BG=light OUTLINE=1|0 python3 build-reunions.py`, rendu de `schema-v3.html`.

**Schéma v3 (18/11)** : une couleur distincte par section : AVANT bleu, PENDANT rose, APRÈS turquoise, SUIVI violet, SORTIES vert (les cartes de chaque section reprennent sa couleur). Fichiers `variantes-schema/schema-v3-couleurs-distinctes-*.jpg`.

**Schéma v4 (18/11)** : allégé : cartes sans ombre et à bordure fine (1,2 px, couleur éclaircie), textes en gras moyen (600) et un peu plus petits, pastilles de modèle plus discrètes, flèches plus fines et plus légères. Fichiers `variantes-schema/schema-v4-allege-*.jpg`.

**Schéma v5 (18/11)** : cartes sans contour dans les sections (blanc sur fond teinté, ombre très légère) ; sections sans contour non plus. Génération : `SCHEMA_BG=light OUTLINE=0 CARDLINE=0 python3 build-reunions.py`. Fichier `variantes-schema/schema-v5-cartes-sans-contour.jpg`. Les cartes de la boucle mensuelle (hors sections) gardent leur trait fin pour rester visibles sur le fond clair.

**Schéma v6 (18/11)** : sous-titre en écriture manuscrite au feutre (police Kalam gras, licence OFL, fichier `fonts/`) avec un trait de surligneur jaune derrière, légèrement penché. Options : `MFONT=kalam|gochi|pm` (pm = Permanent Marker, tout en capitales, écarté car trop lourd), `MARKER=0` pour revenir au sous-titre d'origine. Fichier `variantes-schema/schema-v6-sous-titre-feutre.jpg`. Appliqué au schéma seulement (page 1).

**Schéma v7 (18/11)** : sous-titre au feutre écrit **droit** (plus de rotation), surlignage jaune **fin** (13 px) et droit. Fichier `variantes-schema/schema-v7-sous-titre-droit.jpg`.

## Version validée (18/11) — modèle de référence
Page 1 = schéma v7 (fond clair, sections de couleurs distinctes sans contour, titres centrés, sous-titre au feutre droit). Pages 2 à 5 harmonisées (bords fins, sans ombre, sous-titre au feutre). PDF `carrousel-reunions.pdf` (9 pages) et `…-sans-texte-du-post.pdf` (8 pages) mis à jour ; première version rangée dans `ancienne-version-v1/`. Modèle documenté dans `CONTENT_FACTORY/SKILL_CAROUSEL_SYSTEME_IA.md`.

**Schéma v8 (18/11)** : chaque section numérotée dans une pastille ronde de sa couleur, **coin haut gauche** (1 à 5) ; le numéro est retiré du titre central (« AVANT », « PENDANT », « APRÈS », « SUIVI », « SORTIES »). Fichier `variantes-schema/schema-v8-sections-numerotees.jpg` ; page 1 des PDF mise à jour.

**Schéma v9 (18/11)** : le titre de chaque section est précédé de son rôle : « DONNÉES D'ENTRÉE · AVANT », « DONNÉES D'ENTRÉE · PENDANT », « SYSTÈME AGENT IA · APRÈS », « SYSTÈME AGENT IA · SUIVI », « LIVRABLES EN SORTIE ». Fichier `variantes-schema/schema-v9-types-de-sections.jpg` ; page 1 des PDF mise à jour. Remarque : le Préparateur (agent) est dans la section 1, étiquetée « données d'entrée ».

**Schéma v10 (18/11)** : les rôles ne sont plus dans le titre des sections mais dans **trois bandeaux verticaux à gauche**, à la hauteur des sections concernées : « DONNÉES D'ENTRÉE » (sections 1 et 2), « SYSTÈME AGENT IA » (sections 3 et 4), « LIVRABLES EN SORTIE » (section 5). Les titres centraux redeviennent AVANT, PENDANT, APRÈS, SUIVI, SORTIES ; les numéros restent dans les pastilles du coin. Fichier `variantes-schema/schema-v10-roles-sur-le-cote.jpg` ; page 1 des PDF mise à jour.

**Schéma v11 (18/11)** : les bandeaux bleu nuit sont remplacés par des **accolades** (trait fin violet foncé, pointe vers l'extérieur) à la hauteur des sections concernées, avec le rôle **écrit au feutre** (Kalam gras, même police que le sous-titre, lisible de bas en haut) : « Données d'entrée » (sections 1-2), « Système agent IA » (3-4), « Livrables en sortie » (5). Fichier `variantes-schema/schema-v11-accolades-feutre.jpg` ; page 1 des PDF mise à jour.

## Nouveau format 4 slides (18/11, demande de Hari) — version actuelle
Le PDF ne contient plus que **ce que LinkedIn charge automatiquement : 4 slides 2160×2700** : 1 schéma · 2 **le détail de chaque section sur une seule slide en 4 encarts** (données d'entrée et outils · 8 agents · processus · livrables, avec logos, modèles, étiquettes AUTO/VOUS/DÉCISION/BOUCLE) · 3 **un seul prompt** à coller dans Claude Code (version compacte, 6 étapes) · 4 **CTA premium** : fond bleu nuit, maquette de champ de commentaire avec le mot-clé « SYSTÈME IA », « Je vous envoie, en message » : prompt complet détaillé, tuto pas à pas, schéma haute définition. Plus de sticker scotché.
`carrousel-reunions.pdf` = ces 4 slides (à publier comme document). Le **texte du post** (description + hashtags) ne peut pas être chargé avec le PDF : il se colle dans le post, fichier `texte-du-post.md`. Prompt détaillé en 3 parties (à envoyer à ceux qui commentent) : `prompt-claude-code.md` ; prompt compact de la slide 3 : `prompt-compact.md`. Mot-clé du CTA : variable `CTA_KW` (défaut « SYSTÈME IA »). Version à 9 pages rangée dans `ancienne-version-v2/`.

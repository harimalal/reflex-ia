# SKILL — Carrousel Reflex IA « Système IA » (cas d'usage : schéma de flux + prompt à copier-coller)

**Statut : modèle validé par Hari le 18/11/2026** (« je valide fort »), à partir du cas « Réunions ». Source du gabarit : `CONTENT_FACTORY/systeme-ia/gabarit-systeme-ia.py` (cas modèle `CONTENT/2026-11-18_systeme-agentique-reunions/`).

## Quand l'utiliser
- Un post / carrousel LinkedIn ou X qui présente **un système IA pour un métier ou un objectif** (contenu LinkedIn, veille concurrents, prospection, réunions, …) : entrées → Claude Code et agents → sorties, avec décisions et boucles, puis le prompt à copier-coller.
- Le **second type de carrousel Reflex IA, les cas d'usage « agents »** (agence immobilière, boutique Shopify, freelance : bénéfice, organisation, entrées, agents, sorties) : on le refait avec ce modèle en priorité.
- **Pas pour la comparaison d'outils** (ex. « Claude Code vs Hermes Agent ») : ce type reste sur le skill d'origine `SKILL_CAROUSEL_FACTORY_V3.md` (images IA 3D, inchangé).
- Les skills `SKILL_CAROUSEL_FACTORY_V3.md` (3D partout) et `SKILL_CAROUSEL_FACTORY_V3_PLAT.md` (plat / hybride, images IA) restent pour les carrousels illustrés par IA.

## Format : 9 pages 4:5 (2160×2700), HTML/SVG, 0 crédit d'image
| # | Page | Contenu |
|---|---|---|
| 1 | Schéma | puce « SYSTÈME IA » (sticker, haut gauche), badge REFLEX•IA centré, titre du cas en badge blanc (texte bleu nuit), sous-titre manuscrit au feutre, pastille ✔ (résultat) et ✘ (douleur), schéma, légende, badges ICP « POUR … » |
| 2 | Entrées et outils | données d'entrée (5 max) + outils connectés (6 cartes) + mention des outils gratuits |
| 3 | Les agents | une ligne par agent : nom, modèle (haiku / sonnet / opus), rôle, outils |
| 4 | Le processus | 7 étapes numérotées, étiquetées AUTO / VOUS / DÉCISION / BOUCLE |
| 5 | Les livrables | liste numérotée des livrables + où les trouver + « comment les recevoir » |
| 6-8 | Prompt à copier-coller | 3 parties dans une fenêtre type terminal Claude Code, bouton « Copier n/3 » ; sticker « Commentez SYSTÈME IA » scotché sur la dernière |
| 9 | Texte du post | description + 5 hashtags (page à copier, pas une slide) |
PDF : `carrousel-….pdf` (9 pages) et `…-sans-texte-du-post.pdf` (8 pages à publier comme document LinkedIn).

## Style validé (schéma, page 1)
1. **Fond de slide clair** (`SCHEMA_BG=light`, quasi blanc bleuté) ; variantes `sky` (dégradé bleu pâle) et `white`.
2. **Traits fins** : flèches 1,5 px à 65 % d'opacité, losanges 1,5 px, cartes sans ombre.
3. **Une couleur distincte par section** (jamais deux sections de la même couleur) : bleu, rose, turquoise, violet, vert ; le fond de chaque section = sa couleur à 13 % sur blanc (`color-mix`), les cartes de la section reprennent sa couleur.
4. **Titres de section centrés** sur le bord haut de leur bande (sans numéro). **Rôle de chaque groupe de sections à gauche : une accolade fine (violet foncé) à la hauteur des sections concernées + le rôle écrit au feutre** (même police que le sous-titre, pivoté de 90°, jamais en `writing-mode` vertical : l'apostrophe y devient un tiret) : « Données d'entrée », « Système agent IA », « Livrables en sortie ». Les bandeaux pleins bleu nuit ont été jugés moches (v10) et abandonnés, bien espacés (≥ 45 px entre sections). **Chaque section est numérotée dans une pastille ronde de sa couleur, coin haut gauche** (1, 2, 3…, la dernière section SORTIES incluse).
5. **Sans contour** : sections sans trait (`OUTLINE=0`) et cartes sans trait dans les sections (`CARDLINE=0`, blanc sur fond teinté, ombre très légère). Les cartes hors sections (ex. boucle du bas) gardent un trait fin pour rester visibles.
6. **Pas de grand trait vertical violet** : le harnais est rappelé dans la légende (« ■ harnais : lu par tous les agents »).
7. **Textes légers** : titres de cartes en gras moyen (600), sous-textes gris clair, pastilles de modèle petites.
8. **Sous-titre manuscrit au feutre** : police Kalam gras (`MFONT=kalam`, licence OFL, fichier `fonts/`), **ligne droite**, surligneur jaune **fin** (13 px) derrière. Alternatives écartées : Permanent Marker (tout en capitales, trop lourd), Gochi Hand.
9. **Pas de robots ni de mascottes** pour représenter l'IA ; logos réels (Gmail, Notion, Google Agenda, Claude) ; icônes SVG simples dessinées à la main (globe, lien, personne, document).
10. Pages 2 à 5 : mêmes principes (bords fins de 4 px, sans ombre, textes en gras moyen, sous-titre au feutre) ; **fond différent à chaque page**, tiré des couleurs Reflex IA (pêche, menthe, ciel, rose, lavande, sable) ; page du dernier prompt en **bleu nuit**. *Harmonisation des pages 2 à 5 faite le 18/11 sur le cas Réunions, à confirmer par Hari.*

## Logique du schéma : à adapter au sujet (ne pas copier le cas précédent)
- **Contenu LinkedIn / veille** : flux vertical entrées → pipeline (base Notion) → agents → pack livré + boucle hebdo (cas dans `CONTENT/2026-11-17_systeme-agentique-consultant/` et `…-veille-concurrents/`, dont une **variante horizontale** avec mémoire partagée au centre : `build-horizontal.py`).
- **Prospection** : traitement lead par lead, **branches chaud / tiède / froid**, relances, retour du lead (`CONTENT/2026-11-18_systeme-agentique-prospection/`).
- **Réunions** : **bandes dans le temps** (Avant / Pendant / Après / Suivi), boucle des actions en retard (`CONTENT/2026-11-18_systeme-agentique-reunions/`).
- Toujours montrer : **entrées → Claude Code (chef d'orchestre) + agents → sorties**, **qui alimente quoi** (mémoire partagée, harnais), **décisions** (losanges) et **boucles** (correction 2 tours max ; apprentissage), et **ce qui est livré et où** (Notion, Gmail brouillon, Agenda).

## Règles de contenu (STRICT)
- Angle : « un prompt `fais-moi un post, agis comme un expert` n'est pas un système » → voici le vrai système (entrées, outils, agents, processus, livrables, boucle).
- Scénario **illustratif non testé**, outils cités à titre d'exemple, **aucun chiffre de gain** inventé.
- **Humain en validation** : rien n'est envoyé ni publié sans l'utilisateur ; Gmail = brouillons uniquement ; relances = brouillons.
- **Outils gratuits** si possible et **MCP disponibles dans Claude Code** : Notion (`claude mcp add --transport http notion https://mcp.notion.com/mcp`, puis `/mcp`), Gmail et Google Agenda via les connecteurs claude.ai (bugs signalés : Gmail parfois absent de `/mcp`, prévoir le cas), recherche et lecture web intégrées. Claude Code lui-même n'est pas gratuit (abonnement ou API) : le dire.
- Sous-agents : fichiers `.claude/agents/`, champs `name`, `description`, `tools`, `model` (haiku / sonnet / opus selon la difficulté). Un modèle adapté par agent.
- Réseaux sociaux : lecture automatique souvent bloquée → l'utilisateur dépose les liens ou textes. Données de personnes (prospects, réunions) : RGPD et consentement à encadrer par l'utilisateur.
- Prompt à copier-coller **détaillé en 3 parties** : (1) outils, Notion, harnais ; (2) agents ; (3) orchestration, boucle, test à blanc. Il pose des questions avant d'écrire, teste les connexions, vérifie qu'aucun agent ne peut envoyer.
- Texte du post : 5 hashtags, une phrase d'objectif, appel « Commentez SYSTÈME IA » (le tuto détaillé reste **à écrire**).

## Fabrication
```
cd CONTENT_FACTORY/systeme-ia        # ou copier le dossier dans CONTENT/<date>_systeme-agentique-<cas>/
python3 gabarit-systeme-ia.py          # génère schema-v3.html, info-*.html, prompt-v3-*.html, prompt-claude-code.md, texte-du-post.md
NODE_PATH=$(npm root -g) node render.cjs "$PWD/schema-v3.html" schema.png   # rendu Playwright 2160×2700 (à répéter pour chaque page)
```
Variables : `SCHEMA_BG=light|sky|white|peach|mint|rose|lav|sand|night` · `OUTLINE=0|1` · `CARDLINE=0|1` · `MARKER=1|0` · `MFONT=kalam|gochi|pm` · `MSIZE=52`.
**Pour un nouveau cas** : copier le gabarit, puis remplacer uniquement les zones propres au sujet : `ICPS`, titre et pastilles ✔/✘, **le bloc du schéma** (entre `CTR = …` et `legend_html`), `PART1-3` (prompt), `inp` / `tools2` (page 2), `AG` (agents), `ST` (processus), `LV` (livrables), `CAPTION` et `HASH`. Les logos sont lus dans `logos/` (ajouter les PNG nécessaires, 256 px de préférence).
Assemblage : JPEG q95 (`hires/`), PNG 1080×1350 (`instagram/`), PDF 9 pages et PDF 8 pages (Pillow, 200 dpi). Ne jamais supprimer l'ancienne version : la ranger dans `ancienne-version-<n>/`.

## Contrôle visuel avant livraison (regarder chaque page, pas seulement la planche)
Texte qui déborde d'une carte ou d'un badge · flèches qui traversent un titre de section · titres de section non centrés · deux sections de même couleur · logo masqué · accents et apostrophes · page de texte du post qui déborde · hashtags sur une seule ligne · carte « Règles » ou « Vous regardez » coupée.

## Livraison et cockpit
Dossier dans `CONTENT/`, README (logique, pages, points à vérifier), ligne dans `AUTOMATION/production_log.md`, livrable dans le cockpit (`deliverables`), commit sur la branche du carrousel. Envoyer à Hari : planche des 9 pages, schéma en grand, PDF complet et PDF 8 pages. Signaler : prompt non testé, connecteurs à vérifier, hypothèses, ce qui n'est pas fait.

## Cas réalisés avec ce modèle ou ses versions précédentes
Contenu LinkedIn (consultant) · Veille concurrentielle (+ variante horizontale) · Prospection · Réunions (**référence validée**). Les trois premiers n'ont pas encore reçu l'harmonisation du 18/11 (fond clair, sections sans contour, sous-titre au feutre) : à faire sur demande.

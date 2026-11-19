# Journal des carrousels « slides entières IA » (méthode V3)

Un bloc par carrousel. Méthode : `../SKILL_CAROUSEL_FACTORY_V3.md` · étude des modèles : `ETUDE_MODELES_IMAGE.md` · références : `references/`. Coûts en crédits ElevenLabs et en € (0,0002 €/crédit), régénérations comprises. Total d'octobre : `depenses-images.json`.
Colonne « Modèle » : tous en `gpt-image-2.5-sunburst` 4:5 1K qualité haute (255,84 crédits la slide), sauf mention.

| # | Date | Carrousel | Article source (reflex-ia.com/blog/…) | Slides | Générations | Crédits | € | Flow ElevenLabs |
|---|---|---|---|---|---|---|---|---|
| 1 | 26/10 | Shorts IA (Opus Clip, Quso, Munch) | `opus-clip-quso-munch-shorts-reels-ia-2026` | 8 | 7 sunburst + 2 `gpt-image-2` (+ essais HTML) | ≈ 6 279–6 930 | 1,26 | 2wfG9d11sXg6a7K10EM5, N71S0hm7Ig7tBVklfXSQ |
| 2 | 26/10 | Avatars IA vidéo (HeyGen, Synthesia, Colossyan) | `avatars-ia-video-entreprise-2026` | 11 | 12 | 3 070 | 0,61 | Exy6kIZznHBwnmy78VcT |
| 3 | 26/10 | Outils GEO (Peec AI, Semrush, Ahrefs) | `outils-geo-peec-ai-semrush-ahrefs-visibilite-ia-2026` | 10 | 10 | 2 558 | 0,51 | kETYNZcKqkYjcdE2GxGI |
| 4 | 26/10 | Agents IA autonomes (OpenClaw, Hermes, Manus) — v1 puis v2 (workflows et interfaces, sans ordinateur ni plante) | `agents-ia-autonomes-openclaw-hermes-manus-2026` | 11 | 22 | 5 628 | 1,13 | IjBTk2AtUi6RmPc9KEww |
| 5 | 27/10 | Agents de code (Claude Code, Codex, Devin) — angle « déléguer le code, garder l'idée », 5 slides refaites | `agents-code-ia-autonomes-claude-code-codex-devin-2026` | 11 | 16 | 4 093 | 0,82 | uwhJdUYozXG6aPhM8Nqg |
| 6 | 27/10 | Pubs IA (AdMakeAI, AdCreative.ai, Predis.ai) | `creative-pub-ia-admakeai-adcreative-predis-2026` | 11 | 12 | 3 070 | 0,61 | wi06rXhZv3UQAGLWJNq0 (slides), 3oWhhWKp4usqIgWStHT7 (logos) |
| | | **Total** | | **62** | **≈ 79** | **≈ 24 700** | **4,94** | |

Dossiers : `CONTENT/<date>_<slug>/carrousel-ia/` (PNG 1080×1350 dans `instagram/`, PDF dans `linkedin/`, `README.md`). Les anciens carrousels HTML du registre (Make vs n8n, podcast, bases de données, OpenClaw coût, app builders, Cursor, Vapi) restent dans `CONTENT/<dossier>/carrousel/`.

## Détail par carrousel

### 1 · Shorts IA — 26/10
Premier essai de la méthode : 4 images argile refusées → images photoréalistes HTML refusées → slides entières `gpt-image-2` (2 slides, 0,195 € pièce) → `sunburst`. Slide 5 régénérée (faux chiffres d'analytics, texte anglais). Logos d'Opus Clip, Quso, Munch : imitations génériques (aucune source). 55 % des crédits partis dans les essais. Leçon : choisir `sunburst` et la slide entière dès le départ.

### 2 · Avatars IA vidéo — 26/10
8 slides puis 4 nouvelles (couverture, critères, HeyGen, red flags) sur demande ; renumérotation n/8 → n/11. Logos HeyGen (48 px, doux), Synthesia, Colossyan (256 px) collés par chroma-key (premier usage de la technique). Perte : l'ancienne couverture (0,05 €).

### 3 · Outils GEO — 26/10
10 slides sans régénération. Logos Peec AI, Semrush, Ahrefs, Otterly.AI (180–256 px). Restent décoratifs : logos ChatGPT / Perplexity / Google de la slide 2.

### 4 · Agents IA autonomes — 26/10
v1 jugée trop chargée en ordinateurs et plantes, critères pas assez expliqués. v2 : 11 slides régénérées avec la clause « no laptops, no plants, no mugs, no notebooks, no desk objects », workflows 3D en verre, 4 critères en encarts. À vérifier : logos Hermes, Claude Code, Codex, Gemini CLI (slide 9) et Slack / Notion / Drive (slides 2 et 8) dessinés par le modèle.

### 5 · Agents de code — 27/10
Angle jugé « pas concret pour tous » (le ticket) → « déléguer le code, garder la main sur l'idée et la conception ». Slides 1, 2, 4, 6, 9 refaites (couverture avec ordinateur à interface réelle, trois workflows verticaux automatisation / assistant / agent, classement avec icônes d'outils, interface Claude Code + limites, pépite OpenHands en 3 étapes). Anciennes versions dans `carrousel-ia/ancienne-version/`. Icônes Claude, OpenAI, Devin, OpenHands, Jules ; GitHub (32 px, doux) pour Copilot.

### 6 · Pubs IA — 27/10
Dernier carrousel de la série, 8 logos réels collés (Creatopy, Omneky, Canva, PicsArt, QuickAds, AdMakeAI, AdCreative.ai, Predis.ai). Couverture régénérée : « AdCreative,ai » ; le « 39 » au 9 inversé repeint en local. Prompts conservés dans `prompts.md`, plan des logos dans `plan-logos.json`, assemblage reproductible avec `scripts/carousel-compose.py` (sortie identique au pixel). Pourcentages 92 / 78 / 61 et « 76 » des maquettes (slides 3 et 7) illustratifs. Scores /20 éditoriaux, outils non testés par Reflex IA.

### 7 · Claude Code vs Hermes Agent — 17/11
Demande de Hari : un carrousel sur les agents autonomes (Claude Code, Hermes Agent, alternatives) ; angle choisi : le duel. 10 slides, faits tirés des deux articles existants. Les logos dessinés par le modèle (Hermes différent d'une slide à l'autre) ont fait régénérer les slides 2, 3, 6, 7 et 10 avec emplacements magenta : 3 838 crédits au total (≈ 0,77 €). Logos réels collés : Claude Code, Hermes (48 px, pixellisé), OpenHands, Jules, Paperclip (32 px). Script de composition ajusté (coins magenta).

### 8 · Use case agent IA, agence immobilière — 17/11
Demande de Hari (hub) : un carrousel use case (business précis, ICP, douleur ; entrées, harnais, skills, agents, outils et connexions, sorties). Cas : agence immobilière indépendante, douleur = demandes sans réponse qualifiée rapide + visites planifiées à la main. v1 (3D, outils en catégories) : 2 814 crédits. Retour de Hari : vrais outils nommés avec logos, bénéfice utilisateur d'abord, vue d'ensemble sur 1 slide (entrées / agents / sorties), « moins de 3D, ça fait trop IA ». v2 : 10 slides en design plat (aplats unis, icônes à traits, pas de 3D), 5 logos réels collés (Gmail, Google Agenda, HubSpot, SeLoger, Leboncoin) + Claude : 2 558 crédits. Total carrousel 5 372 crédits (≈ 1,07 €). Ancienne version : `ancienne-version-3d/`. Scénario illustratif non testé, sans chiffre de résultat.

### 9 · Use case agent IA, boutique Shopify — 17/11
Autre ICP que l'immobilier, ICP + bénéfice en grand sur la 1re slide, slide « un SKILL.md par agent » (test de format demandé par Hari). Quota ElevenLabs épuisé après 3 slides : bascule sur l'**API Google (Nano Banana 2.1)** après test comparatif avec Nano Banana Pro (même prompt, texte français sans faute des deux côtés, 2.1 retenu : meilleur rendu et 3 fois moins cher). 11 slides en design plat, 8 logos réels (dont Shopify, Gmail, Colissimo, Notion, Slack, Claude). Coût de la v1 (1K, plat) ≈ 0,77 € (≈ 0,49 € Nano Banana 2.1, 0,13 € test Pro, 0,15 € Sunburst). Script `scripts/carousel-generate-google.py`.
**v2 (retour de Hari : résolution doublée, retrouver la finition premium)** : refonte en **2K natif** agrandi à 2160×2700, style « juste milieu » (fonds dégradés pastel avec cercles et motifs de la version 3D, cartes à ombre douce, quelques icônes 3D légères), 11 slides + 4 corrigées : ≈ 0,99 €. Total carrousel ≈ 1,76 €.

### Décision de style — 17/11 (retours de Hari)
Cas d'usage : le rendu 3D partout a 10 fois plus d'impact mais « trop de 3D » ; le plat est 5 fois mieux (contenu compris) ; le « juste milieu » (dégradés, cercles, icônes 3D mates) est « average » et abandonné. **Le skill V3 d'origine (3D) est conservé tel quel** ; le plat est enregistré dans `SKILL_CAROUSEL_FACTORY_V3_PLAT.md` avec la variante hybride à tester (mise en page plate, icônes / badges / logos en 3D).

## À faire / ouvert

- Agrandissement 2K gratuit (Real-ESRGAN) : fait pour le carrousel pubs IA (`hires/` + PDF 2K) ; à appliquer aux 5 autres carrousels (≈ 130 s la slide, 51 slides ≈ 1 h 50) si Hari valide le rendu.
- Remplacer `reflexi-ai.com` par `reflex-ia.com` dans CLAUDE.md, le skill V2 et 14 fichiers texte (posts LinkedIn / X, atomes) — en attente de l'accord de Hari.
- Refaire GEO, Avatars, Shorts dans le style le plus récent (workflows et interfaces, sans ordinateur partout).
- Tester `flux-3-image` 2K sur une couverture (résolution native).
- Posts LinkedIn / X des carrousels 2 à 6.

### Use case freelance — 17/11 (`CONTENT/2026-11-17_usecase-agents-freelance/`)
Style **hybride choisi par Hari** (mise en page plate, 3D réservée aux icônes, badges et logos), 11 slides 2160×2700, API Google Nano Banana 2.1, 5 logos réels : ≈ 0,9 € (15 images 2K dont 4 tests plat/hybride et 2 tests du style d'origine 3D partout, rangés dans `ancienne-version-3d-partout/`). Dépenses d'images de novembre : ≈ 4,51 €.

Use case freelance, **version « skill d'origine » (3D partout)** demandée par Hari le 17/11 : 11 slides 2160×2700 dans `CONTENT/2026-11-17_usecase-agents-freelance/carrousel-ia-3d-skill-origine/` (10 images 2K ≈ 0,6 €). La version hybride reste dans `carrousel-ia/`. Dépenses d'images de novembre : ≈ 5,11 €.

### Décision de style — 18/11 : modèle « Système IA » validé
Hari valide le modèle du cas « Réunions » (schéma HTML/SVG, fond clair, sections de couleurs distinctes sans contour, titres centrés, traits fins, sous-titre au feutre droit avec surligneur fin). Enregistré dans `CONTENT_FACTORY/SKILL_CAROUSEL_SYSTEME_IA.md` avec le gabarit `CONTENT_FACTORY/systeme-ia/`. Valable pour les posts « Système IA » et pour les carrousels de cas d'usage « agents » (pas pour la comparaison d'outils, qui reste sur le skill V3 d'origine).

- 18/11 — Format « Système IA » passé à **4 slides** (schéma, détail en encarts, prompt unique, CTA premium en dernière slide) ; PDF = slides uniquement, texte du post en fichier séparé. Cas Réunions refait (`CONTENT/2026-11-18_systeme-agentique-reunions/`).

- 18/11 — Système IA « Réclamations clients » (routage en 3 couloirs selon la gravité, 7 agents), 4 slides + page du texte du post en image (PDF 5 pages), HTML/SVG, 0 crédit d'image (`CONTENT/2026-11-18_systeme-agentique-reclamations/`).

- 18/11 — Système IA « Tri des candidats » v2 (entonnoir, écartés en refus brouillon à valider, 7 agents), slide dashboard Notion ajoutée, texte du post refait (prompt standard à la main vs système sur toute la pile), PDF 6 pages ; v1 dans `ancienne-version-v1/`, 0 crédit d'image (`CONTENT/2026-11-18_systeme-agentique-tri-candidats/`).
- 18/11 — Système IA « Support client avec escalade » (routeur + 3 niveaux en parallèle, contrôleur, hors règles → humain, 6 agents), première slide « output visuel » (Slack, Notion, Gmail, exemple fictif), texte du post en prompt standard vs système, PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-18_systeme-agentique-support/`).
- 19/11 — Système IA « Article SEO de A à Z » (boucle Rédacteur ⇄ Évaluateur avec note ≥ 8/10 et 3 tours max, plan validé par l'humain, vérification des sources, 6 agents), slide output visuel (Notion : file d'articles, évaluation, article à relire, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-19_systeme-agentique-seo/`).
- 19/11 — Système IA « Pilotage de projet en agence » (hub central et 5 satellites, double sens mission/rapport, alerte seuil → humain, 6 agents), slide output visuel (Notion portefeuille, alertes, brouillons Gmail, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-19_systeme-agentique-agence/`).
- 19/11 — Système IA « Webinaire de A à Z » (ligne du temps en 3 phases avant / pendant / après relayées en serpentin, contrôleur avant envoi, 6 agents), slide output visuel (Notion tableau et questions, brouillons Gmail, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-19_systeme-agentique-webinaire/`).
- 19/11 — Système IA « Lancement de produit » (compte à rebours J-30 à J+7, 4 points de contrôle humains, 7 agents, logo Claude Code sur chaque agent, enveloppe pointillée marron autour du système agentique + accolade), slide output visuel (Notion, aperçu Netlify, Gmail, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-19_systeme-agentique-lancement/`).
- 20/11 — Système IA « Dossier de subvention » (chaîne avec boucle de conformité vérificateur ⇄ rédacteur, plan validé par l'humain, 6 agents, pointillé marron 2x plus épais), slide output visuel (Notion, conformité, dossier Drive, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-20_systeme-agentique-subvention/`).

21/11 — Système IA « Rapport client mensuel » (chaîne avec boucle de fiabilité Contrôleur/Vérificateur ⇄ Rédacteur, plan validé par l'humain, 6 agents), slide output visuel (Notion, contrôle des chiffres, Drive et Gmail, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-21_systeme-agentique-rapport-client/`).
22/11 — Système IA « Newsletter hebdomadaire » (chaîne avec boucle de vérification Vérificateur ⇄ Rédacteur, angle validé par l'humain, 6 agents), slide output visuel (Notion, vérification, Notion et Gmail, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-22_systeme-agentique-newsletter/`).
23/11 — Système IA « 1 article = 5 posts » (une source vers 5 sorties avec boucle de fidélité Vérificateur ⇄ Rédacteur, angles validés par l'humain, 6 agents), slide output visuel (Notion, fidélité, posts et calendrier, exemple fictif), PDF 6 pages, 0 crédit d'image (`CONTENT/2026-11-23_systeme-agentique-article-5-posts/`).
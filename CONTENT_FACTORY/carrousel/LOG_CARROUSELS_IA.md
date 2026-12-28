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

## À faire / ouvert

- Agrandissement 2K gratuit (Real-ESRGAN) : fait pour le carrousel pubs IA (`hires/` + PDF 2K) ; à appliquer aux 5 autres carrousels (≈ 130 s la slide, 51 slides ≈ 1 h 50) si Hari valide le rendu.
- Fait le 28/12/2026 : adresse `reflex-ia.com` corrigée dans CLAUDE.md, les skills et le modèle de carrousel. Reste à vérifier dans les anciens posts déjà écrits (`CONTENT/`).
- Refaire GEO, Avatars, Shorts dans le style le plus récent (workflows et interfaces, sans ordinateur partout).
- Tester `flux-3-image` 2K sur une couverture (résolution native).
- Posts LinkedIn / X des carrousels 2 à 6.

### Couvertures reels n°31 et n°32 — 23/12
ElevenLabs absent de la session → modèle Google `gemini-2.5-flash-image` (clé Google de Hari, validée par lui ; prix public ≈ 30 $ / M jetons image, 1 290 jetons par image ≈ 0,039 $). Format 9:16 natif (768×1344), illustration seule sans texte, titre et étiquettes posés en HTML.
12 générations, plafond atteint : 8 de base + 4 reprises (n°31 : cadenas manquants sur 2 touches, cadenas sur la tuile orange, 8 boutons au lieu de 6 et texte « ON »). Coût ≈ 12 × 0,039 = **0,46 $**. Deux retouches locales gratuites (`inpaint.py`) : cadenas effacé sur la touche orange et sur l'app orange. Rejetées : p31d v1 et v2 (5 tuiles, cadenas mal placés), p31c v1. Sorties : `CONTENT/2026-12-21_reel-carte-claude/couvertures-v6/`, `CONTENT/2026-12-21_reel-prompt-skill-agent-remix/couvertures-v5/` (prompts dans `src/prompts/`).

## 24/12/2026 — reel n°33 v2, version B (illustrations des 12 visuels)
- Modèle : `gemini-3.1-flash-lite-image` (clé Google de Hari), le moins cher des 6 modèles image listés par l'API (≈ 0,0336 $ l'image 1K selon les comparateurs publics ; page de prix Google non joignable depuis la session).
- 12 images générées, 0 reprise (plafond fixé : 16) ; ≈ 1 120 jetons image chacune ; coût estimé ≈ 0,40 $.
- Fichiers : `CONTENT/2026-12-24_reel-visuels-claude/video-v2/img/` (prompts dans `gen-img.py`, journal `appels.log`).

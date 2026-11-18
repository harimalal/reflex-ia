> Point d'entrée et aiguillage : `SKILL_CARROUSEL_REFLEXIA.md` (à charger en premier pour tout carrousel Reflex IA).
# Processus : voir SKILL_CAROUSEL_FACTORY_V2.md. Ce fichier = référence technique du gabarit.
# SKILL_POST_CARROUSEL.md — Fabrique carrousels (Instagram, LinkedIn PDF, Pinterest, TikTok photo)
# Charger avec : SKILL_VOIX_REFLEXIA.md + SKILL_DIRECTION_ARTISTIQUE.md (brief créatif, à écrire AVANT les slides) + la fiche d'atomes (article) ou la fiche de test (démo).

Un seul fichier `carrousel.json` produit les 4 déclinaisons. Gabarit v2 : `CONTENT_FACTORY/carrousel/template.html`. Exemples de référence : `CONTENT/2026-09-24_descript-vs-riverside-podcastle-podcast-ia/` (podcast) et `CONTENT/2026-09-18_bases-donnees-supabase-firebase-mongodb-2026/` (bases de données : 4 logos réels, 3 maquettes, slide pépite).

```bash
npm install --no-save playwright simple-icons @iconify-json/logos @lobehub/icons-static-svg   # une fois
node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json              # 4 formats
node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json instagram    # un seul
```
Le script sort ✗ si un texte ou une image sort de la zone sûre (code de sortie 1). Corriger le contenu, pas le gabarit.

---

## Style « originaux » (2026-10-26, à privilégier)

`"style": "originaux"` dans le JSON applique le design system des modèles de Hari (`carrousel/DESIGN_SYSTEM_ORIGINAUX.md`) : pas de surtitre, surligneur jaune (`"hl": "#FFD93B"`), fonds pastel dans l'ordre lavande, rose, menthe, bleu ciel, pêche, bleu, lavande-rose, fin bleu nuit, pastilles rondes, coches violettes, maquettes qui débordent du cadre. `"formats": ["instagram", "linkedin"]` limite le rendu au 4:5 (priorité actuelle de Hari).
Types ajoutés : `duel` (couverture centrée : `title` avec `**Outil**` en trait de feutre, `title2` en violet, `tools`, `modes`, `pictos`), `compare` (deux colonnes à coches : `cols[{tool, points}]`), `profiles` (profil avec icône → outil, sur fond clair). Types v2 : `stat` (`value`, `unit`, `context`), `avantapres` (`before`/`after` : `{t, points}`), `steps` (`items[{t, d}]`), `quote` (`items[{q, who}]`, avis réels sourcés uniquement), `hero` (`art` pleine page) ; clé `tone` par slide (lavande, rose, menthe, bleu, peche). Types ajoutés ensuite : `podium` (`items[{tool, score, d}]`, 1er au centre, 2e à gauche, 3e à droite), `list` (« autres outils » : `items[{n, tag, kind: gem|flag, points}]`), couverture à tuiles (`cover` + `tiles` + `mock`, maquette qui déborde à droite). Maquettes ajoutées : `make`, `n8n`, `lovable`. Exemple podium : `CONTENT/2026-10-01_app-builders-ia-lovable-bolt-replit-2026/`. Exemple : `CONTENT/2026-08-07_make-vs-n8n-automatisation-2026/`.

## Règles de design (retours de Hari, 2026-10-24)

- **Surtitre** (`kicker`) : obligatoire sur chaque slide, violet plein #6C5CE7 + texte blanc, **identique partout**, y compris sur la slide sombre.
- **Surlignage** (`**mot**`) : façon stabilo. Couleur semi-transparente, sur toute la hauteur de ligne, bords arrondis, en multiply sur fond clair (sur la slide sombre : fond presque plein, texte foncé). Une seule zone surlignée par titre. **Une seule couleur pour toutes les slides d'un carrousel, différente d'un carrousel à l'autre** (retour de Hari, 2026-10-24, remplace l'alternance slide par slide). Avec un brief, la couleur est la `dominante` du brief (la première de la charte absente des 3 derniers carrousels) et se met dans `hl`. Sans brief (ancien), le script tire la couleur au sort parmi la charte (jaune #FFD93B, bleu #5FB0FF, orange #FF9552, rose #FF6FB1, vert #2FD4A0) au premier rendu et l'écrit dans le JSON (clé `hl`) : les 4 formats et les re-rendus restent identiques. Pour en changer, modifier ou supprimer `hl`. Ne pas mettre `hl` sur une slide isolée.
- **Aucune image recadrée ni coupée.** Les images et maquettes sont en « contain » dans une zone flexible, avec des marges de 84 px minimum. Une maquette garde au moins 78 % de sa hauteur naturelle (jamais une vignette) : si elle ne tient pas, le texte est réduit puis, à défaut, le rendu sort ✗ et il faut raccourcir les points. Si le contenu ne tient pas, le texte est réduit par paliers (jusqu'à 60 %) ; s'il reste de la place, il est agrandi (jusqu'à ×1,25 sur une slide à maquette, ×1,7 sur une slide de lignes ou de cartes).
- **Mise en page par format** : le gabarit lit les dimensions et applique l'échelle de texte et les zones sûres de chaque réseau.

| Format | Dimensions | Zone sûre (haut / bas / côtés) | Échelle texte | Sortie |
|---|---|---|---|---|
| Instagram | 1080 × 1350 (4:5) | 84 / 84 / 84 | 1,00 | PNG |
| LinkedIn | 1080 × 1350 | 84 / 84 / 84 | 1,00 | PDF (document) |
| Pinterest | 1080 × 1620 (2:3) | 100 / 100 / 84 | 1,06 | PNG |
| TikTok (photo) | 1080 × 1920 (9:16) | 200 / 380 / 84 gauche, 150 droite | 1,12 | PNG |

Sur TikTok, le bas et la colonne de droite sont réservés à l'interface de l'app, et les lignes passent en pile (nom au-dessus du texte). Zones sûres à confirmer avant une campagne payante : valeurs standard, pas des données officielles.

---

## Structure des slides : fixée par l'archétype du brief

Plus de structure unique. L'enchaînement vient de l'archétype choisi dans `SKILL_DIRECTION_ARTISTIQUE.md` (panorama, classement, duel, coût réel, démo critiquée, pépite, pièges, tutoriel). Le tableau ci-dessous est l'enchaînement `classement` / `panorama`, celui des deux carrousels de référence.

| # | Type | Contenu |
|---|---|---|
| 1 | `cover` | Question d'achat, sous-titre, `mocks` (3 interfaces en perspective) ou `art` (image 3D du brief), puces logos |
| 2 | `rows` ou `criteria` | Les approches, ou les critères |
| 3-5 | `zoom` | Un outil par slide : `tool` + `badge` (note G2), `mock` ou `ui`, 3 points forts, `warn` = sa limite |
| 6 | `rows` | Prix + `tip` |
| 7 | `cards` | Les pièges ou la pépite (3 cartes avec icône `ic`) |
| 8 | `final` | Profils → outils (`items`) + appel « Lire le comparatif complet » |

Ne pas appliquer ce tableau par défaut : écrire d'abord le brief, puis les slides dans l'ordre de `brief.sequence`.

Une ligne de `rows` peut porter `"ic": "coins"` pour une pastille d'icône quand ce n'est pas un outil (au lieu d'initiales).

Autres types : `criteria` (cartes numérotées), `cards` à 2 ou 4 éléments (grille 2 colonnes).

## Interfaces des outils

- `mock` : maquette HTML **redessinée** par nous : `riverside`, `descript`, `async` (podcast), `supabase`, `firebase`, `mongodb` (bases de données) (voir `template.html`). Fidèle à la structure connue de l'outil, textes en français, **jamais présentée comme une capture** : chaque slide qui en porte une affiche `src` : « Interface redessinée à titre d'illustration, pas une capture d'écran. »
- `ui` : chemin d'une **vraie capture** (PNG/JPG, relatif au JSON), fournie par Hari. À privilégier dès qu'elle existe : mettre `"ui": "assets/descript.png"` à la place de `mock`.
- Pour ajouter un outil : écrire une fonction `mockNom()` dans `template.html` (1280 × 720) et l'enregistrer dans `MOCKS`.

## Logos

Ordre de recherche du rendu : fichier fourni `CONTENT_FACTORY/carrousel/logos/<slug>.svg|png` (clé `logo`) > Lobe Icons (clé `lh`, outils IA : Claude, OpenAI, Devin, OpenHands, Manus, Hermes, Perplexity…) > Iconify « logos » (clé `il` : Descript, Supabase, Notion, Zapier, n8n…) > Simple Icons (clé `si`) > initiales colorées. Le script liste les logos manquants. Pas dans les bibliothèques : Riverside, Podcastle/Async, Gumloop, Lindy, Clay, Relay.app. À fournir (kit presse officiel), jamais redessinés.

## Images générées (3D, décors)

Seulement sans texte : le texte et les chiffres restent en HTML. Générateurs essayés le 2026-10-24 : ElevenLabs (gpt-image-2, ~0,04 $ l'image, crédits épuisés), Canva (ne renvoie qu'une miniature 161 × 200 depuis ici), Gamma (image hébergée sur un domaine bloqué depuis le conteneur). Aucun n'était exploitable ce jour-là ; le gabarit marche sans image 3D grâce aux maquettes. Une image se passe en `"art": "assets/x.png"` (cover) ; format paysage accepté, elle n'est jamais recadrée.

## Règles de contenu

- Chaque chiffre, score et prix vient de la fiche d'atomes ou de la fiche de test. Notes : celles de l'article (G2), jamais un score /20 inventé pour le visuel.
- Pas de « tests terrain » pour un comparatif compilé : `src` dit « compilé ».
- Domaine : **reflexi-ai.com**.
- 8 slides max, 5 lignes max sur une slide `rows`/`final`, titres de 4 à 10 mots.

## Schéma `carrousel.json`

```json
{ "source": "chemin de l'article",
  "hl": "#2FD4A0",
  "brief": { "angle": "la tension du sujet", "archetype": "cout-reel", "concept": "…", "dominante": "#2FD4A0", "fond": "…", "sequence": ["cover", "rows", "cards", "zoom", "final"], "prompts": [{ "role": "hero", "fichier": "assets/hero.png", "prompt": "…" }] },
  "tools": { "Nom": { "il": "slug", "short": "Ab", "color": "#hex" } },
  "slides": [
    { "type": "cover", "kicker": "…", "title": "Texte **surligné**", "sub": "…", "mocks": ["riverside", "descript", "async"], "tools": ["Nom"] },
    { "type": "rows", "kicker": "…", "title": "…", "items": [{ "n": "Nom", "d": "**Mot** et texte" }], "tip": "…" },
    { "type": "zoom", "kicker": "…", "tool": "Nom", "badge": "4,6/5 G2", "title": "…", "mock": "descript", "points": ["…"], "warn": "…", "src": "…" },
    { "type": "cards", "kicker": "…", "title": "…", "items": [{ "ic": "coins", "t": "…", "d": "…" }] },
    { "type": "final", "kicker": "…", "title": "…", "items": [{ "p": "profil", "tools": ["Nom"] }], "cta": "Lire le comparatif complet", "src": "…" }
  ] }
```
Icônes `ic` : bolt, check, lock, coins, code, cloud, user, users, doc, mic, clock, tag, calendar, warn, shield, target, loop, list.

## Checklist

- [ ] Brief écrit et conforme (`SKILL_DIRECTION_ARTISTIQUE.md` §7), ligne ajoutée à `CONTENT_FACTORY/carrousel/registre.json`.
- [ ] Surtitre sur chaque slide, même couleur.
- [ ] Une seule couleur de surlignage sur tout le carrousel (clé `hl` du JSON), une zone par titre.
- [ ] Aucun ✗ au rendu, 4 formats vérifiés à l'œil (marges, rien de coupé).
- [ ] Logos réels là où ils existent ; manquants signalés à Hari.
- [ ] Interfaces : `src` « illustration » présent, ou vraie capture.
- [ ] Données uniquement issues de la fiche ; statut « compilé » ou « testé » correct.

Note : l'ancien mode `illus` (schémas SVG) est retiré. Le carrousel `CONTENT/2026-10-02_agents-code…` a été fait avec lui : ses PNG restent valides, à regénérer avec le gabarit v2.

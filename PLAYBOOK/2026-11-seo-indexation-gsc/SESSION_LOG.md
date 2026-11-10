# Journal — correctifs d'indexation Search Console (méthode « 5 correctifs vérifiés »)

Un bloc par correctif. Méthode : `PLAYBOOK.md` (même dossier) · captures et sorties brutes : `docs/seo-indexation/` (sur `main`) · playbook d'août : `../2026-08-seo-indexation/`. Aucun coût en crédits : toute la méthode est locale ; le seul suivi est le temps et les mesures avant/après.
Session cloud du 10/11/2026 (UTC). Fusion dans `main` : PR #57, commit `aecc2b0`. Les hashes ci-dessous sont ceux de `main` ; sur la branche de session `claude/article-titles-purchase-intent-ph6ku8`, les mêmes correctifs ont les hashes `13c9e97`, `a75547d`, `b6cc293`, `9a69154`, `d771ae5`, `4d54470`.

| # | Correctif | Commit (`main`) | Fichiers principaux | Avant | Après |
|---|---|---|---|---|---|
| 1 | Slash final partout | `2a245cd` | `astro.config.mjs`, `src/lib/url.ts`, `BaseLayout`, `HomeLayout`, `ArticleRichLayout`, 9 pages | `item` fil d'Ariane sans slash : 140 ; canonical sans slash : 10 pages | 0 ; 0 |
| 2 | Filtres en `#f=` | `7fc1a81`, puis `2af4296` | `HomeLayout.astro`, `[categorie].astro`, `public/robots.txt` | `href` avec `?f=` : 23 | 0 |
| 3 | Index de recherche à nom stable | `bde19d5` | `scripts/build-search-index.mjs`, `.gitignore`, `robots.txt` | `search-index.d7b4d2ce.json` (hash par build) | `search-index.json?v=d7b4d2ce` |
| 4 | Redirections en une étape | `6aa0dc4` | `public/_redirects` | 3 cibles sans slash (chaînes 301 → 308) | 0 chaîne sur 23 règles |
| 5 | Maillage des 9 articles | `91f392e` | `src/data/maillage-indexation.ts`, `Sidebar.astro`, `tous-les-articles.astro` | 0 lien ciblé | 27 liens sur 24 pages + 9 liens sur la page liste |
| | **Documents** | `3e4bfa6`, `2a64ec8` | `docs/seo-indexation/`, `SESSIONS/` | | |
| | **Fusion** | `aecc2b0` | PR #57 | 52 commits d'avance sur `main` pour la branche de session | 8 commits reportés (build vert, 155 pages) |

Sitemap inchangé à chaque étape : **153 URLs, toutes avec slash final**. Build de la branche de session : 164 pages ; build de la branche reportée sur `main` : 155 pages (sans la maquette `/systemes/`).

## Détail par correctif

### 1 · Slash final — 10/11
Baseline d'abord (`npm run build`, preview, mesures et captures « avant »). `trailingSlash: 'always'`, helper `withTrailingSlash` centralisé dans les trois layouts : les 8 `canonical:` du frontmatter sont corrigés sans toucher aux articles. Liens statiques corrigés par remplacement ciblé puis relecture du diff ; 3 liens dynamiques à la main. Restent 6 liens sans slash, tous dans `src/content` (hors périmètre, déjà redirigés). Découverte : la page `/guides/` n'a pas de JSON-LD ; les URLs sans slash du prompt étaient dans les fils d'Ariane des articles.

### 2 · Filtres — 10/11
Les filtres de `[categorie].astro` étaient déjà des boutons ; le `?f=Famille d'usage` du HTML était un commentaire JS. Les 23 vrais liens `?f=` venaient des menus déroulants de l'accueil. Menus en `#f=`, lecture du hash avec repli sur l'ancien `?f=`, `:focus-visible`, `Disallow: /*?f=`. Test Playwright en 6 scénarios : le scénario « Tous » a révélé qu'un `?f=` hérité restait dans l'URL (corrigé : `replaceState` avec `pathname + hash`), et le focus mesuré à 0 px venait de `transition: all` (attente avant mesure).

### 3 · Index de recherche — 10/11
Nom stable, hash déplacé en paramètre de version, ancien fichier à hash supprimé par le script. `Disallow: /search-index*.json`. Aucun `<link>` ni `<script src>` à retirer. Les anciennes URLs à hash restent en 404 jusqu'à la validation dans Search Console.

### 4 · Redirections — 10/11
Les 4 règles demandées existaient déjà. Corrigées : les cibles sans slash (`/tous-les-articles`, `/comparatifs`, `/manifeste`) ; ajoutées : `/claude-code/` et `/automatisations/`. Contrôle de chaînes en Python : 23 règles, 0 chaîne, 9 cibles présentes dans `dist/`.

### 5 · Maillage — 10/11
Pas de composant « articles liés » : table `maillage-indexation.ts` (9 cibles × 3 sources, ancres descriptives), choisie par l'utilisateur plutôt qu'un tri automatique ou des liens écrits dans 27 articles. Sources exclues si elles sont elles-mêmes des cibles. `/blog/` redirige vers `/tous-les-articles/` : le bloc « À lire aussi » y est placé. Un premier comptage de la sidebar (regex) a donné 0 par erreur ; recomptage par découpage : 27 liens, 24 pages.

### Test sur la preview Cloudflare — 10/11
Preview de la branche de session (alias `claude-article-titles-purcha.reflex-ia.pages.dev`). Le proxy de la session refusait l'hôte (403) : ajout de l'hôte exact à l'environnement après approbation. Résultats : `/cgu` et `/guides` → 308 vers la version avec slash ; `/claude-code` → 301 `/outils-ia/` ; `/blog` → 301 `/tous-les-articles/` ; `/tutoriels` → 301 `/comparatifs/` ; `/build-in-public` → 301 `/manifeste/` ; toutes les cibles en 200 ; `robots.txt` correct ; canonical de `/cgu/` avec slash ; fil d'Ariane avec slash ; 0 `?f=` sur l'accueil.

### Fusion — 10/11
Demande « fusionne tout ce qui n'a pas été fusionné ». Constat avant d'agir : la branche de session avait 52 commits d'avance sur `main` (45 sans rapport : maquette boutique `/systemes/`, carrousels, posts), une PR ouverte (#34) et une quarantaine d'autres branches non fusionnées. Périmètre demandé à l'utilisateur : « seulement les 7 correctifs SEO ». Report par `cherry-pick` sur une branche partie de `main` ; 1 conflit (pages `systemes/` absentes de `main`, retirées du commit) ; `npm run build` vert (155 pages, mêmes mesures) ; PR #57 ; fusion en commit de merge pour garder un commit par correctif.

## À faire / ouvert

- **Déploiement de `main`** : vérifier dans Cloudflare Pages (onglet Deployments) qu'il est en Success, puis tester `https://reflex-ia.com/cgu` (308 vers `/cgu/`).
- **Search Console** (après déploiement) : « Valider la correction » (404, canonique, explorée non indexée) ; demander l'indexation des 9 articles, 8 à 10 par jour ; soumettre à nouveau `sitemap-index.xml` ; revérifier le rapport le **08/12/2026** (objectif 155 à 160 pages indexées).
- **Table de maillage** : retirer les cibles de `maillage-indexation.ts` une fois indexées.
- **Non fusionné, à décider** : les 45 commits antérieurs de la branche de session (maquette boutique `/systemes/`, carrousels) ; la PR #34 (2 articles Make du 26/09, risque de doublon) ; les ~40 autres branches distantes (à examiner une par une, jamais en bloc).
- **Hors périmètre, non touché** : 6 liens sans slash dans `src/content` (déjà redirigés) ; domaine `reflexi-ai.com` encore présent dans CLAUDE.md, le skill carrousel V2 et 14 fichiers texte (accord de Hari en attente).
- **Playbook** : ce dossier est sur la branche de session ; l'amener sur `main` si l'on veut qu'il serve aux prochaines sessions (le dossier `PLAYBOOK/` existe déjà sur `main`).

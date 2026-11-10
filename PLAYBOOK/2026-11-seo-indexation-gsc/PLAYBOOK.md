# PLAYBOOK.md — Corriger l'indexation Search Console par l'audit du code (méthode « 5 correctifs vérifiés »)
# Créé le 2026-11-10, après une session de bout en bout : rapport GSC du 10/11 (285 pages non indexées) → 5 correctifs → fusion dans `main` (PR #57, `aecc2b0`).
# Journal et chiffres : `SESSION_LOG.md` (même dossier). Captures et sorties brutes avant/après : `docs/seo-indexation/` (sur `main`).
# Complète le playbook d'août (`../2026-08-seo-indexation/PLAYBOOK.md`, diagnostic par buckets GSC et curl en direct) : celui-ci part du code, pas du rapport.
# Exécuté dans Claude Code (cloud ou CLI), site Astro statique sur Cloudflare Pages, GitHub via le connecteur MCP.

## Principe

Un rapport GSC dit **quoi** Google voit, pas **pourquoi**. Le prompt de départ (écrit à partir du rapport) contenait cinq hypothèses ; **quatre étaient en partie fausses** et ne se voyaient qu'en lisant le code. D'où la règle : explorer d'abord (lecture seule), corriger ensuite, mesurer chaque correctif avant/après.

| Hypothèse du prompt | Ce que le code montrait | Conséquence |
|---|---|---|
| « Les filtres `?f=` sont des liens à transformer en boutons » | Les filtres de `/guides/` étaient **déjà des `<button>`** qui filtrent en JS sans toucher l'URL. Le `?f=Famille d'usage` vu dans le HTML était un **commentaire JS** recopié dans le script. Les vrais liens `?f=` : les menus déroulants de l'accueil (`HomeLayout.astro`, 23 `href` dans le HTML construit). | On a corrigé la vraie source (menus en `#f=`), pas les boutons. |
| « Le JSON-LD de `/guides/` contient une URL sans slash » | La page de listing n'a pas de JSON-LD. Les URLs sans slash étaient dans les **fils d'Ariane des articles** (140 occurrences, dont 28 vers `/guides`). | Vérification déplacée sur les pages article. |
| « Ajouter les liens dans le composant "articles liés" » | Ce composant n'existe pas : la sidebar trie par `categorie` seule, et les blocs « Articles liés » sont du HTML écrit à la main dans chaque article (interdit de modifier). | Table de liens séparée (`src/data/maillage-indexation.ts`), décision demandée à l'utilisateur. |
| « Bloc "À lire aussi" sur `/blog/` » | `/blog/` n'est pas une page : `_redirects` le renvoie vers `/tous-les-articles/`. | Bloc placé sur `/tous-les-articles/`. |
| « Sitemap : 153 URLs » | Un `dist/` ancien (29/10) en comptait 132. Le sitemap reconstruit en compte bien 153. | Toujours reconstruire avant de mesurer (voir « Pièges »). |

Ce qui reste verrouillé : aucun contenu d'article modifié (`src/content`), un commit par correctif, `npm run build` vert **avant** tout push (règle de CLAUDE.md), aucun push ni déploiement sans accord explicite.

## Prérequis

- Node et `npm install` faits ; Chromium et Playwright préinstallés dans l'environnement cloud (`require('playwright')`, pas de réinstallation).
- Connecteur GitHub MCP (outils différés : les charger avec ToolSearch). Pas de `gh` dans l'environnement cloud.
- Le réseau de l'environnement est **limité** : un hôte `*.pages.dev` est refusé par le proxy (403 `connect_rejected`) tant qu'il n'est pas ajouté. Ajout par `update_environment` (hôte exact, jamais de joker), après approbation de l'utilisateur.
- Aucun coût en crédits ni en euros : toute la méthode est locale. Le seul « budget » est le temps (voir « Suivi »).

## Étapes (dans l'ordre, chacune produit un fichier ou un commit)

| # | Étape | Sortie | Bloquant si |
|---|---|---|---|
| 0 | Exploration en lecture seule, 3 agents en parallèle (slash/JSON-LD/liens · filtres/index/redirections · maillage) | rapports avec `fichier:ligne` | une hypothèse du prompt non vérifiée dans le code |
| 1 | **Baseline** : `npm run build`, preview, mesures et captures « avant » | `mesures-avant.txt`, PNG | build rouge avant même de toucher au code |
| 2 | Correctif 1 : slash final | commit « SEO : slash final partout… » | un canonical ou `item` sans slash dans `dist/` |
| 3 | Correctif 2 : filtres en hash | commit « filtres en hash… » | un `href` avec `?f=` dans `dist/` |
| 4 | Correctif 3 : index de recherche à nom stable | commit « index de recherche à nom stable… » | un `search-index.<hash>.json` dans `dist/` ou le HTML |
| 5 | Correctif 4 : redirections en une étape | commit « redirections en une seule étape… » | une cible qui est elle-même une source (chaîne) |
| 6 | Correctif 5 : maillage ciblé | commit « maillage ciblé… » | une cible sans 3 liens entrants dans le HTML construit |
| 7 | Test fonctionnel dans un vrai navigateur (filtres) | script Playwright | un des 6 scénarios en échec |
| 8 | Mesures et captures « après », récapitulatif | `docs/seo-indexation/` | un chiffre « après » non mesuré |
| 9 | Push de la branche de session, **test sur la preview Cloudflare** | tableau de redirections | un code HTTP différent de l'attendu |
| 10 | Fusion dans `main` : **vérifier d'abord le périmètre** (`git rev-list --count origin/main..branche`), PR, merge | PR + commit de merge | le nombre de commits d'avance n'est pas celui annoncé à l'utilisateur |
| 11 | Journal, playbook, puis actions Search Console | `SESSION_LOG.md`, ce fichier | — |

## Correctif 1 — Slash final (étape 2)

1. `astro.config.mjs` : `trailingSlash: 'always'` (le défaut `ignore` laissait le canonical dépendre du chemin tapé).
2. `src/lib/url.ts` : `withTrailingSlash(url)` ajoute `/` aux chemins sans extension ; query, hash, fichiers (`.xml`, `.json`, `.png`) et chemins déjà terminés par `/` restent intacts.
3. **Centraliser plutôt que patcher page par page** : appliquer le helper dans `BaseLayout` et `HomeLayout` (canonical et `og:url`) et dans `ArticleRichLayout` (`canonicalUrl`, `item` du fil d'Ariane, URL de l'Article). Les 8 `canonical:` du frontmatter sans slash sont ainsi corrigés **sans toucher aux articles**.
4. Liens internes statiques : remplacement ciblé sur les `.astro` des seuls chemins simples (`href="/cgu"` → `href="/cgu/"`), en excluant les ancres `/#newsletter` et l'endpoint `/api/subscribe` ; puis **relire le diff**. Les liens dynamiques (`/${catSlug}`, `/systemes/${slug}`) à la main.
5. `scripts/check-internal-links.mjs` ne scanne que `src/content` et accepte déjà les deux formes : aucun conflit.

## Correctif 2 — Filtres (étape 3)

- Menus de l'accueil : `menuHref` produit `/<rubrique>/#f=<usage>` (Google ignore le fragment).
- `[categorie].astro` : lire le hash en priorité **et l'ancien `?f=` en repli** (liens déjà partagés) ; `hashchange` écouté ; au clic, `history.replaceState` avec `pathname + hash` — **sans** `location.search`, sinon un `?f=` hérité survit à « Tous » (défaut trouvé au test, corrigé dans un commit à part).
- `.filter-btn:focus-visible` (aucune règle n'existait). Rendu, `aria-pressed` et classes inchangés.
- `robots.txt` : `Disallow: /*?f=` sous `User-agent: *`, avec `Allow: /` et `Sitemap:` conservés.

## Correctif 3 — Index de recherche (étape 4)

- `scripts/build-search-index.mjs` écrit `public/search-index.json` (nom fixe) et le manifeste `src/lib/search-index.json` contient `{"url": "/search-index.json?v=<hash8>"}` : le hash de contenu devient une **version de cache**, plus un nom de fichier.
- Le script supprime encore les anciens `search-index.<hash>.json` ; `.gitignore` : `public/search-index*.json`.
- `robots.txt` : `Disallow: /search-index*.json`.
- Aucun `<link rel="preload">` ni `<script src>` à retirer : l'URL n'apparaît que dans le `fetch` du script inline de `[categorie].astro`.

## Correctif 4 — Redirections (étape 5)

- Les 4 règles du prompt existaient déjà dans `public/_redirects` ; seule la variante `/claude-code/` manquait (ajoutée, avec `/automatisations/`).
- Vraie anomalie : trois **cibles sans slash** (`/tous-les-articles`, `/comparatifs`, `/manifeste`) donnaient 301 puis 308. Toutes les cibles ont maintenant le slash.
- Contrôle de chaînes : lire toutes les règles (hors lignes `http…`), vérifier qu'**aucune cible n'est une source** (avec ou sans slash), et que chaque cible existe dans `dist/`.

## Correctif 5 — Maillage (étape 6)

- `src/data/maillage-indexation.ts` : `{ cible → [{ source, ancre }] }`, clés et sources = **permalinks** (pas les noms de fichiers `.md`). 9 cibles × 3 sources = 27 liens, ancres descriptives et différentes d'une source à l'autre.
- **Choix des sources** : articles publiés d'`usage` ou d'`outils` proches, **qui ne sont pas eux-mêmes des cibles** (on ne renforce pas un article non indexé avec un autre). Vérifier chaque permalink sur disque avant d'écrire : `grep -lE '^permalink: "?<slug>"?\s*$' src/content/blog/*.md`.
- `Sidebar.astro` : retrouver l'article courant par `currentPostId`, afficher un bloc « À lire aussi » seulement si la table le prévoit (classes `rec-article` existantes, aucun CSS neuf).
- `tous-les-articles.astro` : bloc « À lire aussi » avec les 9 cibles.
- Trois sources servent deux cibles chacune : 27 liens sur **24 pages**, c'est normal.
- À retirer de la table quand la cible est indexée.

## Contrôle (étapes 7 à 9) — mesurer, jamais supposer

Vérifications finales, sur `dist/` reconstruit :

| # | Vérification | Résultat attendu (obtenu) |
|---|---|---|
| a | `/guides/` en preview → 200 ; `item` du fil d'Ariane sans slash sur les pages article | 200 ; 140 → 0 |
| b | Liens internes sans slash dans `dist/` | 0 hors `src/content` (6 restants : `/blog`, `/blog/comparatif-hebergeur-web-2026` ×2, `/build-in-public` ×2, `/templates/second-cerveau-ia`) |
| c | `href` avec `?f=` | 23 → 0 |
| d | `robots.txt` | `Allow: /`, les deux `Disallow`, `Sitemap` |
| e | `sitemap-0.xml` | 153 URLs, 0 sans slash |
| f | `search-index` dans le HTML | uniquement `search-index.json?v=…` dans le `fetch` inline |
| g | Canonical sans slash | 0 |

Test fonctionnel des filtres (Playwright, 6 scénarios, tous obligatoires) : clic → URL en `#f=…` ; rechargement avec le hash → bon filtre actif ; lien du menu de l'accueil → filtre actif ; ancien `?f=` encore lu ; « Tous » → URL propre ; focus clavier visible (attendre ≈ 400 ms avant de mesurer l'outline : `transition: all .2s` l'anime).

**Test sur la preview Cloudflare** (jamais seulement en local) : `/cgu` et `/guides` → 308 vers la version avec slash ; `/claude-code` → 301 `/outils-ia/` ; `/blog` → 301 `/tous-les-articles/` ; `/tutoriels` → 301 `/comparatifs/` ; `/build-in-public` → 301 `/manifeste/` ; chaque cible en 200 ; `robots.txt`, canonical de `/cgu/`, fil d'Ariane et bloc « À lire aussi » présents.

Un compteur qui renvoie 0 est suspect autant qu'un compteur qui renvoie trop : **recompter par une seconde méthode** avant de conclure (voir « Pièges »).

## Suivi

| Mesure | Avant | Après (build) | Cible GSC |
|---|---|---|---|
| Pages non indexées (GSC 10/11) | 285 | — | — |
| Pages indexées | — | — | 155 à 160 le 08/12/2026 |
| Fils d'Ariane et canonicals sans slash | 140 / 10 pages | 0 / 0 | — |
| `href` `?f=` | 23 | 0 | groupe « Autre page avec balise canonique correcte » (66) en baisse |
| Fichiers `search-index.<hash>.json` | 1 par build | 0 | groupe « Introuvable (404) » en baisse |
| Maillage des 9 articles | 0 lien ciblé | 3 liens entrants + 1 page liste | passage de « explorée, non indexée » à « indexée » |

Temps réel mesuré sur les journaux : de la baseline (build de 00:14 UTC) à la fusion (PR #57 fusionnée à 00:37 UTC), **≈ 23 min** de code, build, tests et fusion, hors exploration initiale et hors captures. Les groupes « redirection » et « canonique » de GSC n'ont pas vocation à tomber à zéro.

Actions Search Console **après** le déploiement de `main` :
1. Rapport Pages : « Valider la correction » pour « Introuvable (404) », « Autre page avec balise canonique correcte », « Explorée, actuellement non indexée ».
2. Inspecter l'URL puis « Demander une indexation » sur les 9 articles : **8 à 10 par jour au maximum**.
3. Soumettre à nouveau `https://reflex-ia.com/sitemap-index.xml`.
4. Revérifier le rapport le **08/12/2026**.

Limites connues : les anciennes URLs `search-index.<hash>.json` déjà connues de Google restent en 404 jusqu'à la validation ; `Disallow: /*?f=` empêche l'exploration mais n'efface pas seul les URLs déjà signalées ; l'effet sur l'indexation ne se mesure qu'au rapport GSC suivant (plusieurs jours à semaines).

## Livrables et message final

Récapitulatif court : fichiers modifiés, résultat de chaque vérification (a à g), ce que l'utilisateur doit faire ensuite. **Ne pas lister les changements que l'utilisateur voit lui-même dans le diff.** Signaler tout ce qui n'a pas été fait et pourquoi (liens dans `src/content`, branches non fusionnées).

## Pièges rencontrés (à ne pas refaire)

- **Croire le prompt sans lire le code** : quatre hypothèses sur cinq étaient fausses ou incomplètes (tableau « Principe »). Explorer en lecture seule d'abord.
- **`dist/` périmé** : un ancien `dist/` annonçait 132 URLs au sitemap, le build actuel en a 153. Toujours `npm run build` avant de mesurer.
- **Compteur à 0 trompeur** : une regex de comptage des liens de la sidebar a renvoyé 0 alors que les 27 liens existaient (le commit était déjà fait). Recompter par un découpage de chaîne, sur un exemple réel (`grep -o 'À lire aussi</div>.\{0,400\}'` sur une page source).
- **Remplacement Perl/sed sur du code Astro** : un échappement de `${…}` dans un modèle de chaîne a fait échouer une substitution (erreur de syntaxe). Utiliser `sed -E` avec un motif simple ou `Edit`, puis relire le diff.
- **`transition: all`** : l'outline du focus mesuré à 0 px juste après le focus, car animé. Attendre avant de lire `getComputedStyle`.
- **`?f=` hérité** : conserver `location.search` dans `replaceState` garde l'ancien paramètre dans l'URL. Écrire `pathname + hash` seulement.
- **`trailingSlash: 'always'` et preview local** : `/cgu` sans slash y renvoie 404 (200 avant). Ce n'est **pas** un défaut : Cloudflare Pages sert le 308. Mais ne le laisser conclure qu'après un test sur la preview Cloudflare.
- **Proxy de la session** : `*.pages.dev` répond 403 tant que l'hôte n'est pas autorisé ; ajouter l'hôte exact (l'alias de branche, stable), pas un joker. Ne pas conclure que « le site est bloqué ».
- **Fusion « de tout »** : la branche de session avait **52 commits d'avance sur `main`**, dont 45 sans rapport (maquette boutique `/systemes/`, carrousels). Compter avec `git rev-list --count origin/main..branche` **avant** d'annoncer ce qui part en production, puis demander le périmètre. Reporter seulement les commits voulus (`git cherry-pick`) sur une branche partie de `main`, **reconstruire**, puis ouvrir la PR.
- **Conflit au report** : `src/pages/systemes/*` n'existe pas sur `main` (modifié d'un côté, absent de l'autre). Le résoudre en retirant ces fichiers du commit, pas en les recréant.
- **Branches « non fusionnées »** : une quarantaine d'autres branches distantes existent (crons de blog, anciennes branches de 200+ commits). Ne jamais les fusionner à l'aveugle : risque de doublons (le build échoue au-delà de 80 % d'outils communs) ou de défaire du travail récent.
- **Push et branche** : la consigne de la session désignait une branche ; le prompt en demandait une autre. Demander, ne pas choisir. Aucun push sans accord explicite (le hook « commits non poussés » n'est pas un accord).
- **Domaine** : `reflexi-ai.com` figure encore dans CLAUDE.md, le skill carrousel V2 et 14 fichiers texte. Le site est sur `reflex-ia.com` (non corrigé, en attente de l'accord de Hari).

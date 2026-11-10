# Correctifs d'indexation reflex-ia.com — récapitulatif (10/11/2026)

Branche : `claude/article-titles-purchase-intent-ph6ku8` · 5 commits de correctifs · aucun push.
Captures : `captures/avant/` et `captures/apres/` (mêmes scénarios, `mesures-*.txt` = sorties brutes).

## Problème → correctif → résultat

| # | Problème constaté | Correctif | Résultat mesuré (avant → après) |
|---|---|---|---|
| 1 | Canonical, `og:url` et JSON-LD sans slash final sur 10 pages ; `item` du fil d'Ariane sans slash (140 occurrences) ; liens de menu/footer sans slash | `trailingSlash: 'always'`, helper `src/lib/url.ts`, liens corrigés | `item` sans slash 140 → 0 ; canonical sans slash → 0 ; liens internes sans slash : il reste 6 occurrences, toutes dans `src/content` (hors périmètre, déjà redirigées) |
| 2 | 23 liens `href="…?f=…"` dans le HTML (menus de l'accueil) | Liens en `#f=…`, lecture du hash (et de l'ancien `?f=`), écriture du hash au clic, `:focus-visible`, `Disallow: /*?f=` | `href ?f=` 23 → 0 |
| 3 | `search-index.<hash>.json` change à chaque build → 404 après déploiement | Fichier stable `search-index.json`, chargé avec `?v=<hash>`, `Disallow: /search-index*.json` | Plus aucun fichier à hash dans `dist/` ni dans le HTML |
| 4 | Redirections avec cibles sans slash (chaînes 301 → 308), variantes manquantes | Cibles avec slash, ajout de `/claude-code/` et `/automatisations/` | 0 chaîne sur 23 règles, 9 cibles existent dans `dist/` |
| 5 | 9 articles « explorés, non indexés » sans lien entrant ciblé | Table `src/data/maillage-indexation.ts`, bloc « À lire aussi » en sidebar (27 liens sur 24 pages) et sur `/tous-les-articles/` (9 liens) | 3 liens entrants par cible |

## Vérifications finales

- a) `/guides/` → 200. Le JSON-LD de `/guides/` n'existe pas : les URLs sans slash étaient dans les fils d'Ariane des articles, désormais à 0.
- b) Liens internes sans slash : 6 restants, tous dans `src/content` (`/blog`, `/blog/comparatif-hebergeur-web-2026`, `/build-in-public`, `/templates/second-cerveau-ia`).
- c) `href` avec `?f=` : 0.
- d) `dist/robots.txt` : `Allow: /`, les deux `Disallow`, `Sitemap`.
- e) `dist/sitemap-0.xml` : 153 URLs, 0 sans slash.
- f) Seule référence à l'index : le `fetch` inline `search-index.json?v=…`, aucun `<link>` ni `<script src>`.
- Filtres testés dans Chromium : clic → `#f=…` ; rechargement → filtre rétabli ; lien du menu d'accueil → filtre actif ; ancien `?f=` toujours lu ; « Tous » → URL propre ; focus clavier visible.
- `npm run build` : vert (164 pages).

## À savoir

- En preview local, `/cgu` sans slash renvoie désormais 404 (strict avec `trailingSlash: 'always'`). Sur Cloudflare Pages, le 308 vers `/cgu/` reste géré par la plateforme.
- `/blog/` n'est pas une page : il redirige vers `/tous-les-articles/`, où le bloc « À lire aussi » a donc été ajouté.
- Les anciennes URLs `search-index.<hash>.json` déjà connues de Google resteront en 404 jusqu'à la validation dans Search Console.
- Les 4 liens sans slash dans `src/content` n'ont pas été touchés (consigne).

## Search Console (à faire après déploiement)

1. Rapport Pages : « Valider la correction » pour « Introuvable (404) », « Autre page avec balise canonique correcte », « Explorée, actuellement non indexée ».
2. Inspecter l'URL puis « Demander une indexation » sur les 9 articles, 8 à 10 par jour au maximum.
3. Soumettre à nouveau `https://reflex-ia.com/sitemap-index.xml`.
4. Revérifier le rapport le 08/12/2026 (objectif 155 à 160 pages indexées).

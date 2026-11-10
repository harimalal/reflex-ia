# Session 2026-11-10 — cloud — correctifs d'indexation (Search Console)

- Point de départ : rapport GSC du 10/11/2026, 285 pages non indexées. Exploration du code avant de toucher quoi que ce soit : le problème réel était plus étroit que le prompt (les filtres de `/guides/` étaient déjà des boutons ; le `?f=Famille d'usage` venait d'un commentaire JS ; les vrais liens `?f=` étaient les menus de l'accueil).
- Correctif 1 — slash final : `trailingSlash: 'always'`, helper `src/lib/url.ts` (`withTrailingSlash`), canonical / `og:url` / JSON-LD / liens internes. `item` du fil d'Ariane sans slash 140 → 0, canonical sans slash → 0.
- Correctif 2 — filtres : menus en `#f=` (Google ignore le fragment), hash écrit au clic, ancien `?f=` encore lu, `:focus-visible`, `Disallow: /*?f=`. Liens `?f=` 23 → 0. Testé dans Chromium (6 scénarios).
- Correctif 3 — index de recherche : `search-index.json?v=<hash>` (nom stable), `Disallow: /search-index*.json`.
- Correctif 4 — `_redirects` : cibles avec slash (plus de chaîne 301 → 308), `/claude-code/` et `/automatisations/` ajoutés.
- Correctif 5 — maillage : `src/data/maillage-indexation.ts` (9 cibles × 3 sources), bloc « À lire aussi » dans `Sidebar.astro` (27 liens, 24 pages) et sur `/tous-les-articles/` (`/blog/` redirige vers cette page).
- Captures avant/après et récapitulatif : `docs/seo-indexation/`.
- Build vert (164 pages), sitemap inchangé (153 URLs, toutes avec slash). 7 commits poussés sur `claude/article-titles-purchase-intent-ph6ku8`, sans pull request.

## Point d'arrêt

- Vérifier sur l'URL de preview Cloudflare que `/cgu` (sans slash) renvoie bien un 308 vers `/cgu/` : en preview local Astro, il renvoie maintenant 404.
- Décider de la fusion dans `main` (déploiement automatique Cloudflare Pages).
- Search Console après déploiement : « Valider la correction » (404, canonique, explorée non indexée), demandes d'indexation des 9 articles à 8-10 par jour, renvoi de `sitemap-index.xml`, contrôle le 08/12/2026 (objectif 155 à 160 pages indexées).
- Hors périmètre, non touchés : 4 liens sans slash dans `src/content` (déjà redirigés) ; table de maillage à vider quand les 9 articles seront indexés.
- Toujours ouvert (session précédente) : domaine `reflexi-ai.com` dans CLAUDE.md alors que le site est sur `reflex-ia.com`.

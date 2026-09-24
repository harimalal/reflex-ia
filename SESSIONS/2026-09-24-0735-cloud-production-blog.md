# Session cloud — 2026-09-24 07:35 — Production blog (2 articles)

## Contexte

Exécution du cron `AUTOMATION/blog_cron_prompt.md` : production de 2 articles blog complets (sélection → recherche → rédaction → audit → publication → maillage → git → PR/merge), branche isolée `claude/vigilant-ptolemy-fwyeqd`.

## Sélection des sujets

Lecture complète du CSV (133 lignes "À faire" sur 218) et de `production_log.md`. Constat : les 10 outils prioritaires (Notion AI, Copy.ai, Writesonic, Jasper, Taskade, Clay, n8n, Zapier, Make, Semrush) ont tous désormais un cluster dédié — le Niveau 1 "pur" (outil prioritaire sans aucun article) est épuisé depuis plusieurs sessions. Filtrage du CSV restant par mention des 10 outils prioritaires dans les champs Titre/Titre_comparatif/Titre_tutoriel/Titre_focus/Mots_cles_princ : 31 lignes candidates (dont doublons de lignes CSV identiques constatés, ex. s003, s013, s090). Un sujet Niveau 2 initialement envisagé (s013, newsletter IA) a été rejeté après vérification : `blog_2026-04-30_outils-ia-newsletter-2026.md` couvre déjà exactement cette intention (Beehiiv/Mailchimp inclus) — anti-redondance appliquée avant rédaction, pas après.

**Article 1 — s049** : "Pipeline d'analyse de sentiment pour vos avis clients" (CSV : comparatif MonkeyLearn vs Levity vs API directe). Recherche Phase 1 a révélé que Levity a intégralement pivoté vers l'automatisation d'emails de fret/logistique (page d'accueil "Reliable AI Automation for Logistics Operations") — plus un classifieur généraliste utilisable pour ce cas d'usage. Levity écarté du comparatif, angle recentré sur Make + IA généraliste vs MonkeyLearn (toujours actif sous Medallia mais au statut mal connu) vs Guest Suite (alternative française tout-en-un).

**Article 2 — s064** : "Outils IA pour podcasters" (CSV : comparatif Descript vs Riverside vs Podcastle). Recherche Phase 1 a révélé le rebranding Podcastle → Async (janvier 2026, annonce officielle du CEO), absent de la quasi-totalité des comparatifs encore en ligne, plus l'écart de couverture linguistique de transcription (Riverside 100+ langues vs Descript 25). Anti-doublon vérifié contre `descript-vs-capcut-montage-video-ia.md` (Jaccard 25%, intention distincte : production podcast à distance vs montage vidéo grand public).

## Articles publiés

| # | Titre | Fichier | Mots (prose) | Score QA |
|---|-------|---------|--------------|----------|
| 1 | Analyser le sentiment de ses avis clients avec Make (2026) | `src/content/blog/blog_2026-09-24_analyser-sentiment-avis-clients-make-2026.md` | 5208 | 93/100 |
| 2 | Descript vs Riverside vs Podcastle : quelle suite IA podcast ? | `src/content/blog/blog_2026-09-24_descript-vs-riverside-podcastle-podcast-ia.md` | 5011 | 94/100 |

Les deux articles portent `format`, `usage`, `outils`, `categorie` et `sujet` conformes. `outils` vérifié sous le seuil Jaccard 80% contre tout le corpus existant (`analyser-sentiment...` : `["Make","MonkeyLearn"]`, max 33% avec le cluster Make ; `descript-vs-riverside-podcastle...` : `["Descript","Riverside","Podcastle"]`, 25% avec `descript-vs-capcut`).

## Maillage interne

9 liens retour ajoutés dans des articles existants (4 + 1 pour l'article 1, 5 pour l'article 2) : `repondre-avis-google-make-automatique-2026`, `alimenter-crm-emails-make-2026`, `automatiser-veille-technologique-make-2026`, `make-ai-agents-autonomie-risques-2026`, `crm-marketing-ia-2026` (comparatif), `descript-vs-capcut-montage-video-ia`, `video-ia-generation-montage-2026`, `opus-clip-quso-munch-shorts-reels-ia-2026`, `elevenlabs-vs-resemble-ai-clonage-vocal-2026`, `runway-vs-kling-vs-veo3-generation-video-ia`.

## Build

`npm run build` (après `npm install`, node_modules absent au départ de la session) : vert. `scripts/check-internal-links.mjs` OK — 107 fichiers, 107 permalinks vérifiés, 28 avertissements de longueur de titre non bloquants (préexistants + notre article 2 à 62 caractères, justifié : 3 outils nommés). Astro build : 130 pages générées, aucune erreur.

## Post-production

- `production_log.md` : 2 lignes ajoutées avec justification anti-doublon détaillée.
- CSV : statuts s049 et s064 passés de "À faire" à "Publié" (sed sur les lignes exactes, y compris les 2 lignes dupliquées de s049 dans le fichier source).
- 2 commits distincts créés sur la branche `claude/vigilant-ptolemy-fwyeqd`.

## Statut push/PR/merge

Voir la suite de la session — push, création de PR vers `main` et merge squash à confirmer après ce commit.

# Session cloud — 2026-09-25 07:37 — Production blog (2 articles)

## Contexte

Exécution automatique quotidienne du cron `AUTOMATION/blog_cron_prompt.md` (sans supervision humaine) : production de 2 articles blog complets (sélection → recherche → rédaction → audit → publication → maillage → git → PR/merge), branche isolée `claude/vigilant-ptolemy-ka3x1x`. Délégué à deux agents séquentiels (un par article), chacun exécutant l'intégralité du cron de bout en bout, y compris PR + merge squash.

## Sélection des sujets

CSV : 130 lignes "À faire" sur 217 au démarrage. Les 10 outils prioritaires ont tous déjà un cluster dédié — Niveau 1 "pur" épuisé. Sélection en Niveau 2 pour les deux articles.

**Article 1 — s115** : "Automatiser la création d'un livre blanc B2B avec Make (2026)". Titre du CSV reformulé pour écarter le stack à trois marques "Claude + Canva + Make" (proscrit par CLAUDE.md) : un seul outil nommé (Make) + la tâche. Angle central trouvé en recherche : le module Anthropic Claude natif de Make time-out au-delà d'1 minute d'exécution par appel (forum Make Community) — solution documentée : découpage section par section via itérateur. Anti-doublon confirmé sur 108 fichiers, distinct de `generer-un-ebook-complet-avec-l-ia-de-a-a-z` (ebook grand public, duo Jasper+Designrr, aucun chevauchement d'outils).

**Article 2 — s098** : "Notion AI : automatiser l'onboarding RH de vos employés (2026)". Titre du CSV reformulé pour écarter "Notion + Make + IA" (stack proscrit) et écarté le Titre_comparatif alternatif ("Workday AI vs BambooHR vs Leapsome IA") qui ne nommait aucun des 10 outils prioritaires. Angle central : la limite stricte de l'API Notion (3 req/s + 1000 req/5min) qui casse silencieusement un provisionnement groupé de comptes lors d'un recrutement saisonnier — solution documentée : itérateur avec délai. Anti-doublon confirmé sur 109 fichiers, distinct de `onboarding-client-notion-make-ia-2026` (accueil CLIENT B2B) et `automatiser-tri-cv-make-2026` (présélection CV avant embauche) — celui-ci couvre l'intégration de l'employé après signature du contrat.

## Articles publiés

| # | Titre | Fichier | Score QA |
|---|-------|---------|----------|
| 1 | Automatiser la création d'un livre blanc B2B avec Make (2026) | `src/content/blog/blog_2026-09-25_automatiser-livre-blanc-b2b-make-2026.md` | 91/100 |
| 2 | Notion AI : automatiser l'onboarding RH de vos employés (2026) | `src/content/blog/blog_2026-09-25_notion-ai-onboarding-rh-nouveaux-employes-2026.md` | 90/100 |

Les deux articles portent `format`, `usage`, `outils`, `categorie` et `sujet` conformes. Deux articles Notion AI + Make déjà publiés (calendrier éditorial, suivi de devis) partagent le même couple `outils` que l'article 2 — hors du garde-fou automatique du build (Jaccard ne s'applique qu'à partir de 4 outils) ; anti-cannibalisation confirmée manuellement sur l'intention (3 tâches disjointes du funnel RH), conforme au pattern déjà établi sur ce cluster.

## Maillage interne

9 liens retour ajoutés dans des articles existants : `generer-un-ebook-complet-avec-l-ia-de-a-a-z`, `relance-commerciale-ia-make-claude-2026`, `automatiser-visuels-reseaux-sociaux-make-2026`, `automatiser-production-agence-creative-make-2026` (article 1) ; `automatiser-tri-cv-make-2026`, `onboarding-client-notion-make-ia-2026`, `notion-ai-suivi-relance-devis-automatise-2026`, `notion-ai-calendrier-editorial-automatise-2026`, `make-ai-agents-autonomie-risques-2026` (article 2).

## Build

`npm run build` vert avant chaque push (règle absolue respectée dans les deux cas) : 131 pages après l'article 1, 132 pages après l'article 2, aucun lien interne cassé, aucun doublon d'outils ≥80%.

## Post-production

- `production_log.md` : 2 lignes ajoutées (s115, s098) avec justification anti-doublon détaillée.
- CSV : statuts s115 et s098 passés de "À faire" à "Publié".
- Entre les deux articles, la branche `claude/vigilant-ptolemy-ka3x1x` a été réinitialisée sur `origin/main` (squash merge de la PR #30) avant de démarrer l'article 2, pour éviter toute divergence d'historique.

## Statut push/PR/merge

- PR #30 (article 1, s115) — mergée en squash sur `main`, `"merged": true` confirmé, sha `e5b997e`.
- PR #31 (article 2, s098) — mergée en squash sur `main`, `"merged": true` confirmé, sha `70f91b3`.

Les deux articles sont en production sur `main`. Branche de session resynchronisée sur `origin/main` en fin de run.

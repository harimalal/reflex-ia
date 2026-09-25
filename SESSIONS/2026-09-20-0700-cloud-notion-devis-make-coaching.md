# Session cloud — 2026-09-20 — Notion AI relance de devis + Make coaching automatisé

## Résumé
Production autonome de 2 articles blog (SKILL_BLOG_FACTORY, phases 0-4) selon `blog_cron_prompt.md`, via deux subagents dédiés lancés séquentiellement (chacun phases 0-4 complètes + maillage + mise à jour des fichiers partagés), commit/push/PR/merge gérés ensuite par la session orchestratrice.

## Contexte de sélection
Niveau 1 (outils prioritaires sans cluster) totalement épuisé : Notion AI, Copy.ai, Writesonic, Jasper, Taskade et Semrush ont désormais tous un cluster publié (vérifié dans `production_log.md`). Bascule niveau 2 : sur les 108 lignes "À faire" uniques du CSV (53 IDs dupliqués détectés, anomalie de données pré-existante non corrigée — hors scope), seuls Zapier (1 ligne marginale) et Make (25 lignes) restent parmi les 10 outils prioritaires en correspondance directe de champ Titre*, plus 13 lignes citant "Notion" en tant que brique secondaire d'un stack "ToolA + ToolB + ToolC" à démonter selon la règle anti-stack de CLAUDE.md.

## Article 1 — s114, Notion AI : suivi et relance de devis
Titre_focus brut du CSV ("Notion + Make + Claude : le système de relance de devis IA") écarté — stack à 3 marques proscrit. Retenu : **"Notion AI : suivi et relance de devis (2026)"** (44 car.), Notion AI au titre (priorité 1) + Make détaillé en corps (priorité 9), reproduisant le pattern déjà validé de `notion-ai-calendrier-editorial-automatise-2026`.

Anti-doublon confirmé (`outils:` grep) : distinct de `relance-commerciale-ia-make-claude-2026` (prospection sortante), `alimenter-crm-emails-make-2026` (capture email entrante) et `automatiser-facturation-freelance-make-2026` (facturation).

Recherche : pricing Notion AI/Make réutilisés du corpus déjà vérifié (cohérence intentionnelle) ; PandaDoc/Qwilr/Proposify/HubSpot Quotes recherchés indépendamment pour le comparatif. reddit.com/g2.com bloqués par le proxy réseau (confirmé à nouveau) — citations Make Community / r/Notion déjà vérifiées dans le corpus réutilisées, aucune donnée inventée.

Résultat : 6495 mots, 16/16 composants, score audit ~94/100. `outils: ["Notion AI", "Make"]`, usage `Prospection & CRM`, categorie `Automatisation`.

Fichier : `blog_2026-09-20_notion-ai-suivi-relance-devis-automatise-2026.md`.

## Article 2 — s088, Make : automatiser un programme de coaching
Titre_focus brut du CSV ("Notion + Make + Claude : l'architecture IA du coach et formateur augmenté") écarté — même anti-pattern. Retenu : **"Make pour automatiser un programme de coaching (2026)"** (53 car.), un seul outil au titre (Make), Notion/Claude cités en corps.

Anti-doublon confirmé : aucun article existant sur l'automatisation d'un programme de coaching/formation ; distinct de `automatiser-visuels-reseaux-sociaux-make-2026` (visuels) et `onboarding-client-notion-make-ia-2026` (onboarding B2B générique).

Angle éditorial central : la tension "automatiser sans déshumaniser" du sujet CSV traitée en H2 dédié + H3 GEO + red-flag-box explicite, pas juste un sous-titre décoratif. Comparatif Make + outils coaching vs Kajabi/Teachable/Kartra/Podia (pricing 2026 réels).

Résultat : 5829 mots, 16/16 composants, score audit 91/100. `outils: ["Make"]` (Notion/Kajabi/Teachable/Kartra/Podia cités sans tool-card, donc hors `outils`), usage `Automatisation & agents`, categorie `Automatisation`.

Fichier : `blog_2026-09-20_automatiser-programme-coaching-make-2026.md`.

## Maillage interne
5 liens sortants par article (10 au total) ; liens retour ajoutés dans 8 fichiers existants : `notion-ai-proposition-commerciale-pandadoc-2026`, `automatiser-facturation-freelance-make-2026`, `relance-commerciale-ia-make-claude-2026`, `alimenter-crm-emails-make-2026` (×2), `onboarding-client-notion-make-ia-2026` (×2), `automatiser-visuels-reseaux-sociaux-make-2026`, `make-ai-agents-autonomie-risques-2026`, et un lien croisé entre les deux articles du jour.

## Build
`node_modules` absent au démarrage (jamais installé dans ce conteneur cloud) — `npm install` (`npm ci`) nécessaire avant le premier build, comme les sessions précédentes. `npm run build` vert après chaque article puis après fusion des deux (121 puis 122 pages construites), aucun lien interne cassé, aucun conflit Jaccard sur `outils`, `grep -L '^sujet:' src/content/blog/*.md` vide.

## Git / PR
Un seul PR pour les 2 articles (cohérent avec le pattern des jours précédents où les 2 articles d'un même jour sont regroupés) : commit 1 (article Notion AI + liens retour), commit 2 (article Make + liens retour), push sur `claude/vigilant-ptolemy-u4qemf`, PR #14 vers `main`, `merge_pull_request` (squash), `"merged": true` confirmé (commit `801a669`).

## État final CSV / log
CSV : s114 (une seule ligne trouvée) et s088 (2 lignes dupliquées, anomalie pré-existante) passés de "À faire" à "Publié". `production_log.md` à jour avec les 2 nouvelles entrées détaillées.

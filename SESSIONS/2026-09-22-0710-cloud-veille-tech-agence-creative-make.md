# Session cloud — 2026-09-22 — Veille technologique Make/Perplexity + agence créative Make

## Résumé
Production autonome de 2 articles blog (SKILL_BLOG_FACTORY, phases 0-4) selon `blog_cron_prompt.md`, via deux subagents dédiés lancés séquentiellement (chacun phases 0-3 : recherche + rédaction + audit + maillage + liens retour), build/commit/push/PR/merge gérés ensuite par la session orchestratrice après vérification manuelle du frontmatter, des classes CSS et de l'absence de CSS inline non autorisé.

## Contexte de sélection
Niveau 1 (outils prioritaires sans cluster) toujours épuisé — les 10 outils prioritaires (Notion AI, Copy.ai, Writesonic, Jasper, Taskade, Clay, n8n, Zapier, Make, Semrush) ont tous un cluster publié (8 à 19 articles chacun). Sur les 138 lignes "À faire" du CSV, seuls Make (27 lignes en correspondance directe de champ Titre*) et Zapier (1 ligne marginale, outil secondaire d'un sujet transcription audio hors liste) restent en niveau 2. Sélection des 2 sujets Make les plus pertinents (Priorité Haute, anti-doublon vérifié par grep `outils:` + Jaccard) sans passer par un sujet niveau 3, conformément à l'ordre d'alternance 2:1 du cron.

## Article 1 — s123, Automatiser sa veille technologique avec Make
Titre_tutoriel brut du CSV ("Créer son système de veille IA personnalisé avec Perplexity + Feedly + Make") écarté — stack à 3 marques proscrit. Retenu : **"Automatiser sa veille technologique avec Make (2026)"** (52 car.), Make au titre + Perplexity en second outil réellement évalué (tool-card dédié), Feedly cité en comparaison sans tool-card.

Anti-doublon confirmé : seul recoupement avec `automatiser-veille-concurrentielle-make-chatgpt` (Make+ChatGPT+Google Sheets) — intention distincte (veille concurrentielle vs veille technologique personnelle), Jaccard `outils` 20%.

Angle central : la fonctionnalité Scheduled Tasks de Perplexity automatise la recherche récurrente mais reste isolée par Space, sans dédoublonnage inter-sujets ni avec les flux RSS — Make comble ce manque en orchestrant plusieurs appels API + RSS en un digest unique priorisé.

Résultat : 6024 mots, score audit 96/100. `outils: ["Make", "Perplexity"]`, usage `Automatisation & agents`, categorie `Automatisation`, sujet `Veille technologique IA`.

Correction orchestrateur avant build : un `<blockquote style="...">` inventé par le subagent (CSS inline non prescrit par la skill) remplacé par un `<blockquote>` nu — un style global existe déjà dessus dans `src/styles/global.css`.

Fichier : `blog_2026-09-22_automatiser-veille-technologique-make-2026.md`.

## Article 2 — s076, Agence créative : automatiser sa production avec Make
Titre_focus brut du CSV ("Make + Claude + Notion : l'architecture IA d'une agence créative performante — blueprint") écarté — même anti-pattern. Retenu : **"Agence créative : automatiser sa production avec Make (2026)"** (61 car., légèrement au-dessus de la cible 40-60 mais sous le plafond dur 70), un seul outil au titre (Make), Notion/Claude cités en corps sans tool-card.

Anti-doublon confirmé : seul recoupement thématique avec `copyai-agences-multi-clients` (Copy.ai, angle pricing/plans) — intention totalement différente (pipeline brief → production → révisions → livraison via Make).

Angle central vérifié par recherche réelle : le goulot d'étranglement des agences créatives n'est pas la vitesse de production mais les révisions non tracées entre email/Slack/réunion (coût chiffré $60K-180K/an de reprises pour une agence à 40 assets/mois selon études creative ops croisées).

Résultat : 5784 mots, score audit 100/100. `outils: ["Make"]`, usage `Automatisation & agents`, categorie `Automatisation`, sujet `Pipeline agence créative`. Aucune correction nécessaire (zéro CSS inline hors les 3 exceptions documentées par la skill).

Fichier : `blog_2026-09-22_automatiser-production-agence-creative-make-2026.md`.

## Maillage interne
5 liens sortants par article (10 au total) ; liens retour ajoutés dans 10 fichiers existants (certains articles Make du cluster Automatisations reçoivent un lien retour des deux articles du jour) : `perplexity-ai-2026-vs-google-chatgpt-recherche-pro`, `automatiser-veille-concurrentielle-make-chatgpt`, `poster-automatiquement-linkedin-rss-ia`, `make-ai-agents-autonomie-risques-2026` (×2), `make-vs-n8n-automatisation-2026`, `onboarding-client-notion-make-ia-2026`, `automatiser-reporting-client-make-2026`, `n8n-vs-zapier-vs-make-guide-complet-2026`, `agents-creatifs-ia-canva-luma-kling-2026`.

## Build
`node_modules` absent au démarrage (conteneur cloud neuf) — `npm ci` nécessaire avant le premier build. `npm run build` vert après chaque article (125 puis 126 pages construites), aucun lien interne cassé, aucun conflit Jaccard sur `outils`, `grep -L '^sujet:' src/content/blog/*.md` vide à chaque étape.

## Git / PR
Un PR par article (contrairement au jour précédent) car l'article 1 a été mergé avant le lancement de l'article 2 :
- Article 1 : commit `520dd22`, push, PR #20 vers `main`, `merge_pull_request` (squash), `"merged": true` confirmé (commit `7f9ae53`).
- Article 2 : commit `9714ba1`, push, PR #21 — premier `merge_pull_request` refusé (405, conflit de merge dû au squash de l'article 1 qui a divergé l'historique de la branche persistante). Résolu par `git merge origin/main` (2 conflits simples : ajouts en fin de fichier des deux côtés sur `production_log.md` et un `<li>` de lien retour dans `make-ai-agents-autonomie-risques-2026.md`), rebuild vert, repush (commit `999f0cc`), puis `merge_pull_request` (squash) réussi, `"merged": true` confirmé (commit `38b89df`).

**Note pour les prochaines sessions :** la branche `claude/vigilant-ptolemy-3so8v7` est persistante et squash-mergée à chaque PR — son historique divergera systématiquement de `main` après le premier merge du jour. Faire un `git fetch origin main && git merge origin/main` avant de pousser un 2e (ou N-ième) article dans la même session, pour éviter le refus 405 de `merge_pull_request`.

## État final CSV / log
CSV : s123 et s076 (une seule ligne chacun) passés de "À faire" à "Publié". `production_log.md` à jour avec les 2 nouvelles entrées détaillées.

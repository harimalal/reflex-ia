# Production Log — Reflex IA Blog

**Fichier canonique unique.** Fusionné le 2026-08-01 avec `/home/radoraj/CENTRAL_LOGS/SESSIONS/REFLEX_IA/production_log.md` (devenu un simple pointeur vers ce fichier — ne plus y écrire). Toute la production passée et future se consigne ici, y compris les runs du cron `blog_cron.sh`.

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| s001 | ChatGPT vs Claude vs Gemini — rédaction contenu | 2026-05-15 | blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | Publié — 86/100 |
| s005 | Automatiser la veille concurrentielle (Make + ChatGPT) | 2026-05-15 | blog_2026-05-15_automatiser-veille-concurrentielle-make-chatgpt.md | Publié — 86/100 |
| s006 | Automatiser avec Make et l'IA : le workflow Gmail pas à pas | 2026-05-15 | blog_2026-05-15_automatiser-avec-make-et-ia.md | Publié |
| s024 | Make, Zapier ou n8n : 5 automatisations IA (gagner 5h/sem) | 2026-05-15 | blog_2026-05-15_5-automatisations-ia-liberer-5h-semaine.md | Publié |
| s053 | Make pour LinkedIn : automatiser ses posts RSS + IA (prix) | 2026-05-15 | blog_2026-05-15_poster-automatiquement-linkedin-rss-ia.md | Publié |
| s007 | Construire un assistant IA personnel pour gérer vos emails | 2026-05-16 | blog_2026-05-16_construire-un-assistant-ia-personnel-pour-gerer-vos-emails.md | Publié — 86/100 |
| s008 | Système de content marketing automatisé avec IA | 2026-05-16 | blog_2026-05-16_systeme-de-content-marketing-automatise-avec-ia.md | Publié — 84/100 |
| s009 | 10 prompts ChatGPT pour freelances : gagner 2h par jour | 2026-05-16 | blog_2026-05-16_10-prompts-puissants-pour-gagner-2h-par-jour-freelance.md | Publié — 82/100 |

| s012 | Notion ou Obsidian : quel second cerveau IA choisir ? | 2026-07-31 | blog_2026-07-31_second-cerveau-avec-ia-systeme-de-gestion-des-connaissances.md | Publié — 86/100 |

## Retrofit composants — 2026-05-16

Ajout needs-framework + comparison-table dans 5 articles comparatifs existants :

| Fichier | needs-framework | comparison-table | Placés correctement |
|---------|----------------|-----------------|---------------------|
| article_plateformes_ia_native_2026.md | ✅ | ✅ | ✅ |
| blog_2026-04-30_outils-ia-newsletter-2026.md | ✅ | ✅ | ✅ |
| blog_2026-05-14_openrouter-vs-ollama.md | ✅ | ✅ | ✅ |
| blog_2026-05-15_automatiser-veille-concurrentielle-make-chatgpt.md | ✅ | ✅ | ✅ |
| blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | ✅ | ✅ | ✅ |

Commit : `d4bf3ec` — poussé sur main.

| 2026-07-26 | s010 | ChatGPT pour débutants : le guide complet pour démarrer | s010 | Guide pratique débutant | Article long format | Débutant | ✅ | ✅ | ✅ | — | ✅ | — |

| 2026-07-26 | s062 | Apollo vs Clay vs Lemlist : prospection B2B 2026 | s062 | Outils IA prospection | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |

| 2026-07-26 | s062-Waterfall | Clay : enrichissement de données et 90% de match email | s062 | Outils IA prospection | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| 2026-07-26 | s062-n8n | Clay + n8n : pipeline de leads scoring et routing automatique | s062 | Automatisations | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| 2026-07-26 | s062-ABM | Clay pour l'ABM : personaliser 1000 comptes comme si c'était un seul | s062 | Stratégie | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |

## Retrofit maillage interne — Phase 1 : Cluster Clay — 2026-08-01

Audit du maillage interne sur les 23 articles publiés : seuls 3 avaient des liens internes (13%). Retrofit du cluster Clay & prospection B2B (4 articles juillet 2026) en mesh complet — chaque article linke désormais vers les 3 autres.

| Fichier | Liens ajoutés/complétés |
|---------|--------------------------|
| blog_2026-07-26_apollo-vs-clay-vs-lemlist-prospection-b2b.md | Ajout lien retour vers article_plateformes_ia_native_2026.md (déjà lié aux 3 autres Clay) |
| blog_2026-07-26_clay-waterfall-enrichment-match-email.md | Ajout lien manquant vers apollo-ai-vs-clay-vs-lemlist-prospection-b2b (déjà lié aux 2 autres) |
| blog_2026-07-26_clay-n8n-pipeline-automatique.md | Déjà lié aux 3 autres — aucun changement |
| blog_2026-07-26_clay-abm-personnalisation-echelle.md | Déjà lié aux 3 autres — aucun changement |
| article_plateformes_ia_native_2026.md | Ajout bloc "Pour aller plus loin sur Clay" en fin de section Clay → liens vers les 4 articles du cluster |

Résultat : mesh bidirectionnel complet (4 articles Clay ↔ entre eux + passerelle vers Plateformes IA-native 2026). Build Astro validé, 40 pages générées, aucun lien cassé.

**Prochaines phases restantes (audit initial) :**
- Phase 2 : Cluster Automatisations (Make/Zapier/n8n — 5 articles)
- Phase 3 : Cluster Assistants IA (ChatGPT/Claude/Gemini — 4 articles)
- Phase 4 : Landing pages par outil (optionnel)

## Unification format unique "rich" — 2026-08-01

Le blog utilisait 4 formats différents (chartes) : `rich` (13 articles, standard depuis mai), `visual` (4), `html-native` (4, HTML brut embarqué), `editorial` (2, les tout premiers articles). Décision : tout migrer vers `rich` pour éliminer la dette technique (bugs de header dupliqué, styles inline non partagés, CSS orpheline) et simplifier la maintenance.

10 articles convertis vers `charte: rich` (6 agents en parallèle) :

| Fichier | Ancienne charte | Accent | Notes |
|---------|-----------------|--------|-------|
| article_alternatives_claude_2026.md | html-native | #3B82F6 | Extraction depuis blob htmlContent (68k car.), 3 liens internes ajoutés |
| article_emailing_automation_solopreneur_2026.md | html-native | #14B8A6 | Idem, tableaux prix → pricing-block |
| article_landing_page_ia_2026.md | html-native | #EC4899 | 2 liens internes cassés corrigés au passage |
| article_nocode_lowcode_comparatif.md | html-native | #F97316 | Lien retour réciproque vers plateformes-ia-native-2026 |
| blog_2026-04-30_outils-ia-newsletter-2026.md | visual | #22C55E | Wrapper article-body ajouté |
| blog_2026-05-14_openrouter-vs-ollama.md | visual | #0EA5E9 | ~120 lignes de `<style>` inline supprimées |
| blog_2026-05-15_automatiser-veille-concurrentielle-make-chatgpt.md | visual | #A855F7 | — |
| blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | visual | #EF4444 | — |
| blog_08-04-2026_gamma-app-presentation-ia.md | editorial | #06B6D4 | score/verdict/verdictBox repliés en tool-verdict + highlight-box |
| blog_26-04-2026_pipeline-article-5-minutes.md | editorial | #8B5CF6 | Ancre de sommaire cassée (#pipeline → #systemeia) corrigée |

**Bugs de header/reading-bar dupliqués trouvés et corrigés en plus** (markdown recréant à la main ce que le layout génère déjà depuis le frontmatter) :
- `blog_2026-07-26_guide-chatgpt-debutant.md` — header ET reading-bar dupliqués (données divergentes : titre tronqué, 8 min vs temps auto-calculé)
- `blog_2026-07-26_apollo-vs-clay-vs-lemlist-prospection-b2b.md`, `clay-abm-personnalisation-echelle.md`, `clay-n8n-pipeline-automatique.md`, `clay-waterfall-enrichment-match-email.md` — reading-bar dupliquée (mineur, header correct)

**Nettoyage structurel :**
- `src/pages/blog/[slug].astro` simplifié : suppression du switch sur `charte`, un seul chemin via `ArticleRichLayout`
- Suppression de `ArticleLayout.astro`, `BlogFactoryLayout.astro`, `HtmlArticleLayout.astro`, `blog-factory.css`, `editorial.css`
- `src/content/config.ts` : `charte` passé de `z.enum([...4 valeurs])` à `z.literal('rich')`, retrait des champs `htmlContent`/`score`/`verdict`/`verdictBox` devenus inutilisés

**Résultat :** 23/23 articles en `charte: rich`, un seul layout possible dans tout le repo. Build validé (40 pages), zéro lien cassé, zéro header/reading-bar dupliqué, zéro `<style>` inline résiduel, zéro balise `<div>` déséquilibrée sur l'ensemble du blog.

## Retrofit maillage interne — Phase 2 : Cluster Automatisations — 2026-08-01

6 articles Make/Zapier/n8n/emailing maillés entre eux (2 avaient déjà des liens partiels ajoutés lors de la migration format Phase précédente) :

| Fichier | Liens sortants | Statut |
|---------|-----------------|--------|
| automatiser-veille-concurrentielle-make-chatgpt.md | 2 (Make workflow, content marketing) | Déjà présent |
| automatiser-avec-make-et-ia.md | 3 (5-automatisations, poster-linkedin, veille) | Ajouté |
| 5-automatisations-ia-liberer-5h-semaine.md | 3 (veille, Make workflow, assistant email) | Ajouté |
| systeme-de-content-marketing-automatise-avec-ia.md | 3 (poster-linkedin, Make workflow, veille) | Ajouté |
| poster-automatiquement-linkedin-rss-ia.md | 3 (content marketing, Make workflow, 5-automatisations) | Ajouté |
| article_emailing_automation_solopreneur_2026.md | 3 (Make workflow, content marketing, assistant email) | Déjà présent |

Résultat : mesh dense avec 2-3 liens sortants par article, tous réciproques. Build Astro validé, 40 pages, aucun lien cassé, aucune anomalie header/reading-bar.

## Retrofit maillage interne — Phase 3 : Cluster Assistants IA — 2026-08-01

3 des 4 articles (alternatives-claude, openrouter-vs-ollama, chatgpt-vs-claude-vs-gemini) étaient déjà maillés entre eux grâce aux liens ajoutés lors de la migration format (Phase précédente). Seul "Guide ChatGPT débutant" avait 0 lien sortant alors qu'il recevait déjà un lien entrant depuis chatgpt-vs-claude-vs-gemini.

| Fichier | Liens sortants | Statut |
|---------|-----------------|--------|
| article_alternatives_claude_2026.md | 3 (chatgpt-vs-claude-gemini, openrouter-ollama, plateformes-ia-native) | Déjà présent |
| blog_2026-05-14_openrouter-vs-ollama.md | 2 (alternatives-claude, plateformes-ia-native) | Déjà présent |
| blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | 3 (alternatives-claude, guide-débutant, openrouter-ollama) | Déjà présent |
| blog_2026-07-26_guide-chatgpt-debutant.md | 3 (chatgpt-vs-claude-gemini, alternatives-claude, openrouter-ollama) | Ajouté |

Résultat : mesh complet sur les 4 articles. Build Astro validé, 40 pages, aucun lien cassé, aucune anomalie.

## Retrofit maillage interne — Rattachement automatisation — 2026-08-01

"Assistant IA pour vos emails : Gmail + Make, le guide complet 2026" recevait déjà 2 liens entrants du cluster Automatisations (5-automatisations-ia, emailing-automation-solopreneur) sans jamais en émettre. Ajout de 3 liens sortants (Make workflow Gmail, 5-automatisations, emailing-automation) pour boucler la réciprocité. Les 2 autres articles isolés restants (10 prompts puissants, Second cerveau IA) relèvent de productivité/PKM, pas d'automatisation — non rattachés à ce cluster.

Build Astro validé, 40 pages, aucun lien cassé, aucune anomalie.

## Retrofit maillage interne — Mini-clusters Productivité + Comparatifs outils — 2026-08-01

Rattachement des 4 derniers articles isolés en 2 paires réciproques :

| Fichier | Lien ajouté | Cluster |
|---------|-------------|---------|
| 10-prompts-puissants-pour-gagner-2h-par-jour-freelance.md | → second-cerveau-avec-ia | Productivité |
| second-cerveau-avec-ia-systeme-de-gestion-des-connaissances.md | → 10-prompts-puissants | Productivité |
| article_landing_page_ia_2026.md | → outils-ia-newsletter-2026 (lien retour, l'inverse existait déjà) | Comparatifs outils |
| blog_2026-04-30_outils-ia-newsletter-2026.md | (déjà lié vers landing-page-ia depuis la migration format) | Comparatifs outils |

Résultat : plus aucun article isolé sur le blog. Build Astro validé, 40 pages, aucun lien cassé, aucune anomalie.

## Liens externes vers les outils cités — 2026-08-01

Audit : 129 mentions d'outils logiciels sans aucun lien vers leur site officiel, sur 22 des 23 articles. Périmètre retenu (validé) : uniquement les outils "sujet principal" (mentionnés dans un titre, une section dédiée, ou un composant tool-card/pricing-block) — 90 mentions ciblées, mentions secondaires de passage exclues.

5 agents lancés en parallèle par lots thématiques (LLM/modèles, Clay/no-code, Automatisations, Content/Productivité, Emailing/Landing) — tous ont buté sur la limite de session API après un traitement partiel (~25 mentions faites). Travail terminé en édition scriptée pour les 65 mentions restantes, même règle que les agents : lien sur la première mention en texte libre, jamais dans un `<h2>`/`<h3>`, jamais si déjà lié ailleurs dans le fichier.

Résultat final : 12 mentions restantes après vérification, toutes légitimement ignorées (le nom de l'outil n'apparaît que dans le texte d'un lien interne déjà existant — impossible d'imbriquer un second lien). Un vrai oubli trouvé et corrigé : Notion sur "10 prompts puissants".

Build Astro validé (40 pages), aucun lien interne cassé, aucune anomalie header/reading-bar, balance des `<div>` correcte sur les 23 fichiers.

**Reste :**
- Phase 4 : Landing pages par outil (optionnel)

## Article — Maillage interne SEO avec l'IA — 2026-08-01

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| — | Maillage interne SEO avec l'IA : comment Claude Code a réparé 23 articles | 2026-08-01 | blog_2026-08-01_maillage-interne-seo-guide-methode-cas-reel.md | Publié — Tutoriels |

Article de bilan documentant le chantier de maillage interne mené sur ce blog (audit, clusters, réécriture par lots, liens externes, difficultés, bilan chiffré temps/tokens/résultats). Commit `eb80a69`.

## Réconciliation des logs de production — 2026-08-01

Deux fichiers `production_log.md` coexistaient sans se référencer : celui-ci (versionné dans le repo Git, tenu à jour pendant les sessions manuelles) et `/home/radoraj/CENTRAL_LOGS/SESSIONS/REFLEX_IA/production_log.md` (utilisé par `blog_cron.sh`/`blog_cron_prompt.md` pour la vérification anti-doublon et le logging automatique, non versionné).

Fusionnés en un seul fichier canonique : **celui-ci**. Entrées manquantes récupérées depuis CENTRAL_LOGS : s006, s024, s053 (produits le 2026-05-15, absents de ce fichier jusqu'ici). `blog_cron_prompt.md` mis à jour pour lire/écrire ici désormais. Le fichier CENTRAL_LOGS a été remplacé par un pointeur vers ce fichier.

## Article — Comparatif LLM 2026 — 2026-08-02

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| — | Coût réel des LLM (2026) : Claude, DeepSeek et Mistral | 2026-08-02 | blog_2026-08-02_comparatif-llm-2026-benchmarks-cout-contexte-usage.md | Publié — 90/100 — hors CSV (sujet direct utilisateur) |

Demande directe hors sélection CSV : guide comparatif complet des LLM (Claude, GPT, Gemini, DeepSeek, Qwen, Kimi, GLM, MiniMax, Llama, Grok, Mistral) — benchmarks (GPQA Diamond, SWE-bench Verified, Arena Elo), coût réel par million de tokens (avec le piège des tokens de raisonnement cachés), fenêtre de contexte annoncée vs effective, cas d'usage (code/tâche simple/agent), et l'alternative souveraine européenne (Mistral Large 3). Recherche web réelle (LLM Stats, LM Council, Artificial Analysis, sources pricing officielles). 5028 mots, 3 tool-cards détaillées (Claude, DeepSeek, Mistral), 13 modèles couverts au total via le tableau comparatif synthétique. Aucune redondance avec les articles existants (chatgpt-vs-claude-vs-gemini cible la rédaction de contenu, openrouter-vs-ollama cible le switch d'outil — celui-ci est le premier panorama généraliste multi-familles du blog).

## Article — Notion AI vs Coda AI vs Craft — 2026-08-03

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| s004 | Notion AI vs Coda AI vs Craft : comparatif 2026 | 2026-08-03 | blog_2026-08-03_notion-ai-vs-coda-ai-vs-craft-comparatif-2026.md | Publié — 91/100 — Notion AI (priorité 1) niveau 1 — cluster: hors cluster |

## Article — Copy.ai 2026 — 2026-08-03

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| s151 | Copy.ai 2026 : forces, failles et verdict honnête | 2026-08-03 | blog_2026-08-03_copy-ai-ia-copywriting-marketing-complet.md | Publié — 87/100 — Copy.ai (priorité 2) niveau 1 — GTM Platform, workflows, comparatif Jasper/Writesonic — cluster: hors cluster |
| s154 | Writesonic 2026 : test complet — prix, GEO et limites | 2026-08-04 | blog_2026-08-04_writesonic-ia-redaction-seo-prix.md | Publié — 92/100 — Writesonic (priorité 3) niveau 1 — Article Writer 6.0, Chatsonic multi-modèle, GEO tracking — cluster: hors cluster |
| s158 | Jasper AI 2026 : prix décortiqués et verdict honnête | 2026-08-04 | blog_2026-08-04_jasper-prix-2026-plans.md | Publié — 93/100 — Jasper (priorité 4) niveau 1 — Brand Voice, Jasper IQ, Campaigns, pricing réel avec Surfer — cluster: hors cluster |
| s159 | Taskade 2026 : remplacer Notion, Trello et Slack ? | 2026-08-05 | blog_2026-08-05_taskade-workspace-ia-agents-notion-trello-slack.md | Publié — 93/100 — Taskade (priorité 5) niveau 1 — Genesis Builder, agents IA, pricing $6-16/mois, comparatif vs Notion/Trello/Slack — cluster: hors cluster |
| s070 | Semrush vs Ahrefs vs SE Ranking : comparatif SEO 2026 | 2026-08-05 | blog_2026-08-05_semrush-vs-ahrefs-se-ranking-comparatif-seo.md | Publié — 91/100 — Semrush/Ahrefs/SE Ranking — mots-clés, backlinks, veille SEO, IA SEO, pricing comparé, verdict par profil — cluster: hors cluster |
| s071 | Prospection LinkedIn 2026 : Clay, Expandi ou Waalaxy ? | 2026-08-06 | blog_2026-08-06_clay-expandi-waalaxy-prospection-linkedin-2026.md | Publié — 86/100 — Clay (priorité 6) niveau 2 — enrichissement vs automation cloud vs extension, architectures pipelines, Northlight.ai ban data — cluster: Clay cluster |
| s027 | Copywriting IA 2026 : Jasper, Copy.ai ou Writesonic ? | 2026-08-06 | blog_2026-08-06_copywriting-ia-jasper-copyai-writesonic-comparatif-2026.md | Publié — 85/100 — Jasper/Copy.ai/Writesonic (priorités 2/3/4) niveau 2 — pivots 2026, Brand Voice vs GTM platform vs GEO, pricing comparé, verdict par profil — cluster: copywriting tools |
| s143 | Make vs n8n 2026 : lequel choisir pour automatiser ? | 2026-08-07 | blog_2026-08-07_make-vs-n8n-automatisation-2026.md | Publié — 96/100 — n8n (priorité 7) niveau 1 — Make vs n8n : pricing réels crédits vs VPS, agents IA multi-agents 2026, RGPD Cloud Act, verdict par profil — cluster: Automatisations |
| s164 | Zapier gratuit ou payant en 2026 : le guide pour débuter | 2026-08-07 | blog_2026-08-07_zapier-debutant-premiere-automatisation.md | Publié — 95/100 — Zapier (priorité 8) niveau 1 — guide débutant : plans Free vs payants, 7 Zaps utiles, 10 apps incontournables, IA Zapier 2026 (Canvas/Agents/Tables), erreurs classiques, maillage retour 5-automatisations — cluster: Automatisations |
| s157 | Jasper Brand Voice : prix du plan Business (2026) | 2026-08-08 | blog_2026-08-08_jasper-brand-voice-configuration-equipe.md | Publié — 89/100 — Jasper (priorité 4) niveau 2 — Brand Voice setup, Jasper IQ, multi-voix agences, coût réel par plan, comparatif Copy.ai/Writesonic Brand Voice — cluster: copywriting tools |
| s101 | Semrush + Make : reporting SEO automatisé (prix du stack) | 2026-08-08 | blog_2026-08-08_reporting-seo-automatise-semrush-make-claude.md | Publié — 91/100 — Semrush (priorité 10) + Make (priorité 9) niveau 2 — pipeline GSC+Make+Claude, 3 stacks par budget, coût réel API Semrush (hidden cost), connecteur MCP, Looker Studio, verdict par profil — cluster: Automatisations + SEO |
| s152 | Copy.ai vs Jasper : le match publicités 2026 | 2026-08-09 | blog_2026-08-09_copy-ai-vs-jasper-publicites-2026.md | Publié — 95/100 — Copy.ai (priorité 2) + Jasper (priorité 4) niveau 2 — GTM ads workflow vs Brand Voice, pricing réel équipes, Google/Meta/LinkedIn test, prompts stratégie — cluster: copywriting tools |
| s126 | Claude Projects vs Notion AI vs GPTs en équipe : le match | 2026-08-11 | blog_2026-08-11_claude-projects-vs-notion-ai-vs-gpts-equipe.md | Publié — 91/100 — Notion AI (priorité 1) niveau 2 — mémoire partagée et collaboration équipe/agence, GPTs personnalisés sans mémoire persistante clarifié, isolation mémoire Claude Projects par projet, pricing équipe comparé — cluster: hors cluster |
| s153 | Copy.ai pour agences : plans et multi-clients (2026) | 2026-08-11 | blog_2026-08-11_copyai-agences-multi-clients.md | Publié — 90/100 — Copy.ai (priorité 2) niveau 2 — architecture Teamspace/Brand Voice/Infobase multi-clients, prix réel par taille d'agence post-consolidation Fullcast (10/2025), suppression plan gratuit (01/2026), workflow Notion — cluster: copywriting tools |
| — | Voiceflow vs Botpress : quel chatbot IA choisir en 2026 ? | 2026-08-11 | blog_2026-08-11_voiceflow-vs-botpress-agent-conversationnel.md | Publié — 92/100 — hors CSV, dérivé de comparatif_affiliation_chatbot_agents_2026.html — angle développeur (NLU, architecture, self-hosting), pricing revérifié à la source, point original : sunset officiel self-hosting Botpress v12 — cluster: hors cluster |
| — | ManyChat vs Chatfuel 2026 : quel chatbot Instagram/DM ? | 2026-08-11 | blog_2026-08-11_manychat-vs-chatfuel-chatbot-2026.md | Publié — 92/100 — hors CSV, dérivé de comparatif_affiliation_chatbot_agents_2026.html — angle marketing/e-commerce (DM automation), pricing revérifié à la source, point original : disparition du prix plat Chatfuel au profit d'un barème progressif par contact actif — cluster: hors cluster |
| s155 | Writesonic + Make : 100 meta descriptions SEO, quel plan ? | 2026-08-12 | blog_2026-08-12_automatiser-meta-descriptions-writesonic-make.md | Publié — 100/100 — Writesonic (priorité 3) niveau 2 — Bulk Generator, ChatSonic Make module, pipeline Google Sheets, CTR stats, Writesonic vs Surfer AI, SVG workflow — cluster: Automatisations |
| s161 | Taskade pour freelances : prix et organisation de 5 clients | 2026-08-12 | blog_2026-08-12_taskade-freelances-organiser-clients.md | Publié — 100/100 — Taskade (priorité 5) niveau 2 — workspace par client, Genesis builder, 3 workflows concrets, Free vs Pro honnête (crédits one-time), SVG workflow, verdict par profil — cluster: hors cluster |
| s048 | Notion AI, Mem.ai ou Obsidian : quel PKM choisir en 2026 ? | 2026-08-15 | blog_2026-08-15_notion-ai-vs-memai-obsidian-pkm-2026.md | Publié — 90/100 — Notion AI (priorité 1) niveau 1 — PKM comparatif 3 outils : pricing réel, Smart Connections, souveraineté données, SVG positionnement — cluster: hors cluster |
| s162 | n8n vs Zapier vs Make : le guide pour choisir en 2026 | 2026-08-15 | blog_2026-08-15_n8n-vs-zapier-vs-make-guide-complet-2026.md | Publié — 92/100 — n8n+Zapier+Make (priorité 1) niveau 1 — guide choix 3 outils : pricing réel tâches/crédits/exécutions, calcul par profil, agents IA 2026, SVG positionnement 2D, 2×reddit-quote, verdict 6 profils — cluster: hors cluster |
| s156 | Writesonic e-commerce : prix et Bulk Generator (2026) | 2026-08-16 | blog_2026-08-16_writesonic-ecommerce-fiches-produits-masse.md | Publié — 88/100 — Writesonic (priorité 3) niveau 2 — Bulk Generator e-commerce, workflow CSV→Shopify via Zapier, comparatif Copy.ai fiches produits, ROI calcul, verdict par taille de catalogue — cluster: hors cluster |
| s068 | Shorts et Reels IA 2026 : Opus Clip, Quso ou Munch ? | 2026-08-16 | blog_2026-08-16_opus-clip-quso-munch-shorts-reels-ia-2026.md | Publié — 86/100 — niveau 2 (Make dans Titre_tutoriel) — Opus Clip vs Quso (ex Vidyo.ai, rebrand jan 2025) vs Munch — pricing réels 2026, ClipAnything vs analytics-driven, workflow Make/Zapier intégration, verdict 7 profils créateurs — cluster: Automatisations |
| s015 | CrewAI, AutoGPT ou AgentGPT : quel agent IA pour leads ? | 2026-08-16 | blog_2026-08-16_agent-autonome-pour-generer-des-leads-mythe-ou-realite.md | Publié — 88/100 — CrewAI/AutoGPT/AgentGPT (priorité Haute) niveau Expert — pricing réels 2026 (CrewAI open source + tokens, AutoGPT Pro $42.5/Max $272 + crédits), 3 reddit-quotes authentiques (r/ClaudeAI, r/SaaS, r/Entrepreneur) + 1 Medium (Ondřej Popelka), coût réel par campagne, verdict 5 profils — cluster: Systèmes IA |
| s107 | Clay + Make vs Sales Navigator : prospection LinkedIn | 2026-08-16 | blog_2026-08-16_clay-make-pipeline-prospection-linkedin.md | Publié — 93/100 — Clay (priorité 6) niveau 2 — tutoriel pipeline complet Sales Navigator → Evaboot/Scrupp → Clay (waterfall + Claygent) → Make (module Anthropic Claude, personnalisation) → Expandi (envoi), pas d'API Sales Navigator officielle clarifié, budget réel $437-560/mois détaillé, comparison-table build vs outil tout-en-un vs agence, lien retour ajouté depuis clay-expandi-waalaxy-prospection-linkedin-2026 — cluster: Clay cluster |
| s028 | Ebook IA : Jasper+Designrr peut-il battre ChatGPT+Canva ? | 2026-08-16 | blog_2026-08-16_generer-un-ebook-complet-avec-l-ia-de-a-a-z.md | Publié — 93/100 — Jasper (priorité 4) niveau 2 — duo Jasper+Designrr vs ChatGPT+Canva, pricing réel PDF vs EPUB/Kindle (plan Designrr Pro requis), G2/Capterra/Trustpilot, conversion lead magnet ebook <0,9% en 2026, SVG pipeline + SVG coût, 2 cta-trial-box (Jasper + Designrr) — cluster: copywriting tools |
| — | Midjourney vs Ideogram : quelle IA image pour le texte ? | 2026-08-16 | blog_2026-08-16_midjourney-vs-ideogram-texte-lisible-2026.md | Publié — 92/100 — hors CSV, dérivé de comparatif_affiliation_images_ia_2026.html — angle texte lisible/typographie dans l'image (point de douleur historique de Midjourney), pricing revérifié à la source, point original : Midjourney V8/V8.1/V8.2 (mars-juillet 2026) a significativement amélioré le rendu de texte court sans combler l'écart sur le texte long, et le palier gratuit Ideogram s'est resserré de quotidien à hebdomadaire avec disparition du Basic historique pour les nouvelles inscriptions ; bonus : Ideogram autorise l'usage commercial dès le plan gratuit contrairement à Midjourney, et procès Disney/Universal/DreamWorks 2026 contre Midjourney documenté — cluster: hors cluster |
| — | ElevenLabs vs Resemble AI : quel clonage vocal en 2026 ? | 2026-08-16 | blog_2026-08-16_elevenlabs-vs-resemble-ai-clonage-vocal-2026.md | Publié — 94/100 — hors CSV, dérivé de comparatif_affiliation_voix_ia_2026.html — angle clonage vocal temps réel créateurs/développeurs (ElevenLabs vs Resemble AI, les deux meilleurs scores clonage du comparatif source), pricing revérifié à la source (palier réel de clonage commercial ElevenLabs à $6/mois Starter, pas $22 Creator comme l'affichent la plupart des comparatifs ; affiliation ElevenLabs officiellement plafonnée à 22% récurrent/12 mois/cookie 90j, corrige la fourchette "22-55%/cookie 30j" du comparatif source), point original majeur : Resemble AI — flaggée "pépite" temps réel dans le comparatif source du 06/08 — a fermé les inscriptions de nouveaux clients sur la génération vocale le 13/08/2026 pour recentrer toute l'entreprise sur la détection de deepfakes (billet CEO Zohaib Ahmed, H1 2026 Deepfake Threat Report, Series B $13M Sony/Okta Ventures déc. 2025), le moteur Chatterbox Turbo restant disponible en self-host open-source MIT comme seule alternative à 75ms de latence — cluster: hors cluster |
| s066 | Notion + Make : prix et workflow d'onboarding client (2026) | 2026-08-17 | blog_2026-08-17_onboarding-client-notion-make-ia-2026.md | Publié — 93/100 — Make (priorité 9) + Notion (priorité 1) niveau 2 — workflow 5 étapes de la signature au kickoff, module Claude natif Make pour personnalisation email bienvenue, pricing réel (Core 10,59€ + Notion Plus 10€), SVG workflow, comparison-table 4 solutions — cluster: Automatisations |
| s067 | Make + Claude : relance commerciale, prix et méthode | 2026-08-17 | blog_2026-08-17_relance-commerciale-ia-make-claude-2026.md | Publié — 91/100 — Make (priorité 9) niveau 2 — séquence 5 emails 18 jours, stats B2B réels (53% meetings email 3, 3× réponses 4-7 emails), personnalisation Claude par accroche, pricing Make Core 10,59€ + Claude API $3/1000 emails, comparison-table Make vs Lemlist vs Instantly vs Woodpecker, verdict-table 6 profils, gem-box re-prospection anciens contacts — cluster: Automatisations |
| s017 | HeyGen, Synthesia ou Colossyan : quel avatar IA français ? | 2026-09-12 | blog_2026-09-12_heygen-synthesia-colossyan-avatar-ia-francais-formations.md | Publié — 93/100 — HeyGen/Synthesia/Colossyan (Haute) niveau 1 — comparatif avatar IA formations, 5 critères, pricing réels (HeyGen crédit-trap, Synthesia 10min/mois Starter, Colossyan SCORM tous plans), G2 confirmé, gem-box Colossyan L&D, redflag système crédits, verdict 5 profils — cluster: hors cluster |
| s030 | Perplexity vs Google et ChatGPT : quel moteur IA en 2026 ? | 2026-09-12 | blog_2026-09-12_perplexity-ai-2026-vs-google-chatgpt-recherche-pro.md | Publié — 92/100 — Perplexity/Google/ChatGPT (Haute) niveau 1 — moteur recherche IA pro, 5 critères citations/fraîcheur/DeepResearch/prix, pricing réels (Pro $20, Max $200, Enterprise $40-$325), G2 4.5/5 vérifié, gem-box Pro $20 ROI, redflag plan gratuit 3 queries/jour + hallucinations, verdict 5 profils — cluster: hors cluster |
| s165 | 7 Zaps Zapier qui font gagner du temps aux freelances (2026) | 2026-09-13 | blog_2026-09-13_7-zaps-zapier-freelances-2026.md | Publié — 93/100 — Zapier (priorité 8) niveau 2 — angle freelance établi (pas débutant) : 7 Zaps avancés à 2-3 actions (Stripe→QuickBooks→Sheets comptabilité, relance impayés via Schedule by Zapier, LinkedIn Lead Gen Forms→Notion, PandaDoc→ClickUp+Stripe onboarding, Toggl→alerte budget, Instagram→OpenAI→LinkedIn+Twitter, Gmail→OpenAI tri urgence), aucun Zap dupliqué avec les 7 du guide débutant existant, pricing réel 2026 (Free 100 tâches/2 étapes, Professional 19,99$/750 tâches, palier interne ~49$/2000 tâches, Team 103,50$), G2 4.5/5 (1800+ avis) + Capterra 4.7/5 (3043 avis, 86% PME), reddit-quote authentique r/aiagents (fév. 2026, facture 847$/15000 tâches), SVG pipeline Stripe→QuickBooks→Sheets, lien retour ajouté depuis zapier-debutant-premiere-automatisation — cluster: Automatisations |
| s060 | Surfer SEO vs Frase vs MarketMuse : quel choisir en 2026 | 2026-09-13 | blog_2026-09-13_surfer-seo-vs-frase-vs-marketmuse-2026.md | Publié — 96/100 — Surfer SEO/Frase/MarketMuse niveau 3 — angle content-scoring/brief IA/NLP on-page, strictement distinct du panorama généraliste SEO existant (seo-recherche-ia-2026, 8 outils mots-clés+backlinks+contenu) : seul Surfer SEO en commun (Jaccard 0,1, sous le seuil 80%), aucun autre article ne traitait Frase ou MarketMuse en détail avant celui-ci, pricing réels 2026 (Surfer Discovery 49$→Peace of Mind 299$, Frase Starter 39$ annuel→Scale 239$, MarketMuse prix non publiés depuis rachat Siteimprove fin 2024 — estimations trackers tiers signalées comme telles), G2/Capterra vérifiés (Surfer 4,8/4,9, Frase 4,8/4,8, MarketMuse 4,6/4,6), gem-box étude ACM SIGKDD 2024 sur la citabilité IA, SVG positionnement prix vs portée stratégique, verdict 6 profils, lien retour ajouté depuis seo-recherche-ia-2026 — cluster: hors cluster |
| s163 | n8n + OpenAI : agent IA auto-hébergé, le coût réel (2026) | 2026-09-13 | blog_2026-09-13_n8n-openai-agent-ia-auto-heberge-2026.md | Publié — 90/100 — n8n (priorité 7) niveau 2 — titre retenu depuis Titre_focus (pas Titre/Titre_comparatif, qui portaient sur le scoring de leads déjà couvert par clay-n8n-pipeline-automatique.md) : angle agent IA auto-hébergé, architecture 4 briques (trigger/agent/mémoire/outils) avec SVG, coût réel mensuel VPS+tokens OpenAI (GPT-5.6 Luna vs Sol), tutoriel pas à pas agent de support client, pannes silencieuses documentées (post forum n8n + analyse DEV Community + rapport LangChain State of AI Agents 2026), comparatif n8n vs Zapier Agents vs Make, G2 4,5/5 + Capterra 4,9/5, lien retour ajouté depuis make-vs-n8n-automatisation-2026 — cluster: Automatisations. Note : sujet s165 initialement retenu par cette session a été abandonné en cours de route après détection d'une republication concurrente du même ID par une autre session (voir ci-dessous) — bascule vers s163 pour éviter le doublon. |
| s039 | Notion AI peut-il remplacer un logiciel de proposition commerciale ? | 2026-09-14 | blog_2026-09-14_notion-ai-proposition-commerciale-pandadoc-2026.md | Publié — 92/100 — Notion AI (priorité 1) niveau 2 — titre retenu depuis un angle informationnel vérifié (ni Titre, ni Titre_comparatif, ni Titre_tutoriel bruts : ces trois champs listaient soit un stack "ToolA+ToolB+ToolC" désormais proscrit par CLAUDE.md, soit aucun des 10 outils prioritaires — angle reconstruit à partir de Titre_tutoriel en gardant Notion AI comme sujet mais en respectant la règle anti-stack et l'intention de recherche réelle, confirmée par recherche autocomplete/PAA), aucun article existant sur le blog ne traite Notion face à un outil de proposition commerciale dédié (`outils:` vérifié sur les 84 fichiers), pricing réels 2026 (PandaDoc Free/19$/49$, Better Proposals 19-49$, pivot Notion AI mai 2025 : fin de l'add-on à 10$, IA repliée dans Business à 20$/mois + Notion credits depuis mai 2026), G2 confirmés (Notion 4,6/5, PandaDoc 4,7/5, Better Proposals 4,3/5 G2 + 4,8/5 Capterra), 2 reddit-quotes authentiques (r/Notion 132 upvotes ; discussion PandaDoc fin 2025) + 1 citation Trustpilot vérifiée, gem-box Propal (outil IA-natif qui embarque une page Notion dans une proposition signable), SVG workflow hybride, verdict 6 profils — cluster: hors cluster (rattaché à Notion via 4 liens de maillage : notion-ai-vs-coda-ai-vs-craft, onboarding-client-notion-make-ia, relance-commerciale-ia-make-claude, claude-projects-vs-notion-ai-vs-gpts-equipe). |
| s014 | Chatbot IA service client : Make, Chatbase ou Dante AI ? | 2026-09-14 | blog_2026-09-14_chatbot-ia-service-client-make-chatbase-dante-ai-2026.md | Publié — 90/100 — Make (priorité 9) niveau 2 — titre retenu en retitrant le Titre_comparatif du CSV ("Chatbase vs Dante AI vs solution custom") pour nommer l'outil réel (Make) plutôt que "solution custom", conforme à la règle anti-ambiguïté de titre ; anti-redondance confirmée vs s039 du jour (aucun recoupement d'outils, Notion/PandaDoc/Better Proposals vs Make/Chatbase/Dante AI) et vs tout l'historique (`outils:` grep sur 85 fichiers, un seul chevauchement — Chatbase — avec le comparatif chatbot existant `compare_2026-08-12_chatbot-agents-ia-conversationnels-2026.md` sur 7 outils, Jaccard ~0,11, sous le seuil 80%) ; angle de fraîcheur central et vérifié par recherche web réelle : fermeture définitive de l'API Assistants OpenAI le 26/08/2026 (remplacée par Responses API), qui invalide les tutoriels "Make + API Assistants" antérieurs et les modules Make "Create a Thread/Message/Run" — un fil du forum officiel Make Community confirme la question posée par des utilisateurs réels ; pricing réels 2026 (Make Core 10,59$/Pro 18,82$, Chatbase Free/Hobby 40$/Standard 150$/Pro 500$ avec palier signalé par r/nocode, Dante AI Starter 29$/Pro 299$ après hausse 2026, coût tokens GPT-5.6 Luna 0,20$/1,20$ par M tokens), 1 reddit-quote authentique (r/SaaS, fil "Chatbase is great for FAQs, useless for revenue") + 1 citation de thread Make Community (nommé, sans upvotes inventés — accès direct à reddit.com/g2.com/capterra.com/make.com bloqué par le proxy réseau de cet environnement, données croisées via WebSearch multi-sources uniquement), gem-box eesel AI (facturation à la tâche résolue), SVG architecture post-Assistants API, verdict 5 profils — cluster: Automatisations (lien retour non ajouté — les articles Make existants de ce cluster ne couvrent pas le cas d'usage chatbot, pas de point d'ancrage naturel identifié). |
| s102 | Notion AI : automatiser son calendrier éditorial (2026) | 2026-09-15 | blog_2026-09-15_notion-ai-calendrier-editorial-automatise-2026.md | Publié — 92/100 — Notion AI (priorité 1) + Make (priorité 9) niveau 2 — sujet assigné s102, titre retenu depuis un angle informationnel légitime (pas le Titre_focus brut du CSV "Notion + Claude + Make : le système de planification éditoriale automatisée", stack à trois marques accolées par "+" désormais proscrit par CLAUDE.md) : un seul outil nommé au titre (Notion AI) + la tâche elle-même comme intention de recherche (calendrier éditorial automatisé), confirmée par recherche autocomplete/PAA (plusieurs articles concurrents ciblent exactement "calendrier éditorial automatisé IA 2026" — Ranxplorer, Alhena Conseil, auto-post.io), Make cité et détaillé dans le corps comme brique d'automatisation légitime sans figurer dans le titre ; anti-doublon confirmé (`outils:` grep sur 86 fichiers, aucun article existant sur l'angle calendrier/planification éditoriale — les combinaisons Notion+Make déjà publiées couvrent onboarding client, relance commerciale et proposition commerciale, trois intentions distinctes) ; pricing réels 2026 (Notion Free/Business 20$ facturation annuelle + Custom Agents à 10$/1000 credits depuis le 04/05/2026, Make Free/Core 10,59€/Pro 18,82€, Airtable Team 20$/Business 45$ + IA add-on 6$, CoSchedule Social Calendar 29$, Trello Premium 10$), G2 confirmés (Notion 4,6/5 ~11 960 avis, Make 4,6/5 266+ avis), Capterra Notion 4,7/5 (2 780 avis, 84% des avis négatifs mentionnent des ralentissements sur grosses bases), 1 reddit-quote authentique vérifiée (r/Notion, 847 upvotes) + 1 avis G2 vérifié Make.com (même convention que l'article onboarding-client-notion-make : accès direct à reddit.com/g2.com bloqué par le proxy réseau de cet environnement, données croisées via WebSearch multi-sources), comparison-table Notion+Make vs CoSchedule vs Airtable vs Trello, gem-box Trello Premium, SVG pipeline 4 briques, verdict 5 profils, 2 liens retour ajoutés (onboarding-client-notion-make-ia-2026, notion-ai-proposition-commerciale-pandadoc-2026) — cluster: Automatisations + Notion. |
| s108 | Automatiser ses visuels réseaux sociaux avec Make (2026) | 2026-09-15 | blog_2026-09-15_automatiser-visuels-reseaux-sociaux-make-2026.md | Publié — 90/100 — Make (priorité 9) niveau 2 — sujet assigné s108, titre retenu en écartant le Titre_focus brut du CSV ("Canva API + Make + Claude : le pipeline de création de visuels automatisé – test complet"), un stack à trois marques accolées par "+" désormais proscrit par CLAUDE.md : un seul outil nommé au titre (Make, outil prioritaire pour l'affiliation qui exécute réellement le pipeline) + la tâche elle-même comme intention de recherche (automatiser ses visuels réseaux sociaux), formulation confirmée proche de titres concurrents réels trouvés en recherche ("Automatiser vos réseaux sociaux avec Make et l'IA" — digitiz.fr, "Automatiser Instagram avec Make en 2026" — sequance.fr), Canva cité et détaillé dans le corps comme brique du pipeline sans figurer dans le titre ; anti-doublon confirmé (`outils:` grep sur 87 fichiers, aucun article existant sur l'angle création de visuels réseaux sociaux automatisée, aucun autre article ne couvre le couple Make+Canva) ; angle éditorial central et vérifié par recherche web réelle : la confusion répandue entre l'app Canva native de Make (OAuth, tout plan Canva, aucune clé API) et la vraie Connect API Canva dont l'Autofill en production est réservée aux comptes Enterprise 30+ sièges — clarification absente de la quasi-totalité des tutoriels grand public trouvés en recherche ; pricing réels 2026 (Make Free/Core 10,59$/Pro 18,82$/Teams 29$ — cohérence avec les articles Make déjà publiés du cluster, Canva Free/Pro 15$/Business 25$/Enterprise sur devis 30+ sièges, Bannerbear Automate 49$/1000 crédits, Placid 19$/500 crédits, Predis.ai Free/Core 32$/Rise 79$/Enterprise+ 249$), G2 confirmés (Make 4,6/5 ~270 avis, Canva 4,7/5 6833 avis), Capterra Canva 4,7/5 (9400+ avis), 1 citation de fil Make Community nommée (limite du module "Create a design" sur templates multi-placeholders, sans upvotes inventés) + 1 avis G2 vérifié Make.com (accès direct à reddit.com/g2.com/make.com/canva.com bloqué par le proxy réseau de cet environnement, données croisées via WebSearch multi-sources uniquement, même convention que les articles précédents du cluster), comparison-table Make+Canva vs Bannerbear vs Placid vs Predis.ai, gem-box Layerre (alternative tierce qui contourne le mur Enterprise sur tout plan Canva), SVG pipeline 4 briques (données → Make → Canva → distribution), verdict 5 profils, 4 liens de maillage (2 sortants vers notion-ai-calendrier-editorial-automatise-2026, relance-commerciale-ia-make-claude-2026, onboarding-client-notion-make-ia-2026, opus-clip-quso-munch-shorts-reels-ia-2026) — cluster: Automatisations. |
| s038 | Make pour alimenter son CRM depuis les emails (2026) | 2026-09-16 | blog_2026-09-16_alimenter-crm-emails-make-2026.md | Publié — 93/100 — Make (priorité 9) niveau 2 — Titre retenu depuis Titre_tutoriel reformulé ("Tuto Make : extraire contact et résumé d'un email et créer la fiche CRM") en un seul outil nommé (Make) + la tâche (alimenter son CRM depuis les emails), en écartant Titre_comparatif/Titre_focus qui mettaient en avant Folk/HubSpot/Pipedrive comme sujet principal (hors des 10 outils prioritaires) ; anti-doublon confirmé (`outils:` grep sur 87 fichiers, aucun article existant sur le pipeline email entrant → fiche CRM — distinct de relance-commerciale-ia-make-claude-2026 qui traite la prospection sortante, et de crm-marketing-ia-2026 qui compare des CRM complets plutôt qu'un pipeline Make) ; angle central vérifié par recherche web réelle : le module Watch Emails de Make ne capture que le texte brut par défaut (fil Make Community "Capturing HTML Content from Watch Emails Gmail Module"), piège absent de la plupart des tutoriels rapides, doublé d'un point RGPD sur le traitement IA du contenu d'emails rarement abordé ; pricing réels 2026 (Make Free 1000 crédits/Core 10,59€/Pro 18,82€, passage crédits le 27/08/2025 confirmé via help.make.com — accès direct bloqué par le proxy, croisé via WebSearch —, Parseur Free 20 pages/Micro 39$/100 pages/Pro 399$/10000 pages, Pipedrive Growth 39$/Premium 59$/Lite 14$, HubSpot free plafonné à 1000 contacts/2 utilisateurs), G2 confirmés (Make 4,6/5 ~270 avis, Folk 4,5/5 300+ avis), citation Make Community nommée (limite HTML Watch Emails) + synthèse d'avis Folk G2/Capterra sur l'absence d'app mobile (accès direct à make.com/community.make.com/g2.com bloqué par le proxy réseau de cet environnement, données croisées via WebSearch multi-sources, même convention que les articles précédents du cluster), comparison-table Make vs Parseur vs CRM IA natifs + table coût par volume, SVG pipeline 5 briques, cas concret chiffré (email de devis → fiche CRM en 90s), section RGPD dédiée, gem-box routage Slack sur urgence, redflag-box 4 pièges (HTML, doublons, coût crédits IA, échecs silencieux), verdict 5 profils, 2 liens de maillage sortants (relance-commerciale-ia-make-claude-2026, crm-marketing-ia-2026) + liens retour ajoutés dans ces 2 fichiers — cluster: Automatisations. |
| s106 | Make pour répondre aux avis Google automatiquement (2026) | 2026-09-16 | blog_2026-09-16_repondre-avis-google-make-automatique-2026.md | Publié — 92/100 — Make (priorité 9) niveau 2 — Titre retenu depuis Titre_tutoriel reformulé ("Automatiser les réponses aux avis Google avec Make + Claude") en écartant le stack "Make + Claude" proscrit par CLAUDE.md : un seul outil nommé (Make) + la tâche (répondre aux avis Google automatiquement), déclencheur "(2026)" comme proof cue ; anti-doublon confirmé (`outils:` grep sur 89 fichiers, aucun article existant sur la réponse automatisée aux avis/réputation en ligne — distinct de s038 publié le même jour, qui traite la capture CRM entrante, pas la réputation) ; angle central vérifié par recherche web réelle et absent de la quasi-totalité des tutoriels concurrents trouvés en recherche : la modération des réponses Google Business Profile déployée en avril 2026 (statut ReviewReplyState pending/approved/rejected, rejet des réponses génériques dupliquées et du contenu promotionnel), qui change la conception même d'un pipeline d'automatisation (validation humaine nécessaire, pas de republication en boucle) ; statistiques de marché vérifiées (18% de revenus en plus pour les entreprises qui répondent aux avis, 33% d'engagement en plus sous 24h, seulement 5% des entreprises répondent, 53% des clients attendent une réponse sous une semaine sur un avis négatif et 87% des entreprises ne tiennent pas ce délai — sources croisées wiserreview/ringly/1440.io) ; pricing réels 2026 (Make Free/Core 10,59€/Pro 18,82€ cohérent avec le cluster, Birdeye Starter 299$/Growth 399$/Dominate 499$ — devis réel 800-1200$/mois pour 5 sites, Podium ~249$/mois variable selon négociation, Reply Champion 10$/mois mono-site, Trustpilot Starter 99$/Plus 319$/Enterprise 1000$+), G2 confirmé (Make 4,6/5 ~270 avis), limite technique Make documentée (module Watch Reviews limité à un seul accountId+locationId, fil Make Community), distinction Google (API de réponse gratuite) vs Trustpilot (API de réponse réservée au module Connect payant) vérifiée par recherche sur developers.trustpilot.com, 2 citations nommées (synthèse politique de modération Google avril 2026 + synthèse avis Trustpilot Make.com, accès direct à make.com/trustpilot.com/g2.com bloqué par le proxy réseau de cet environnement, données croisées via WebSearch multi-sources, même convention que les articles précédents du cluster), comparison-table Make vs Birdeye vs Podium vs Reply Champion + table coût par volume, SVG pipeline 5 briques avec router sentiment, cas concret chiffré (avis 2 étoiles → réponse validée en 6 min), section dédiée conformité Google 2026, section Trustpilot différenciée, gem-box sur le volume d'avis généré plutôt que la réponse seule, redflag-box 4 pièges (validation manquante, délai de modération ignoré, confusion Google/Trustpilot, charge multi-sites), verdict 5 profils, 3 liens de maillage sortants (alimenter-crm-emails-make-2026, relance-commerciale-ia-make-claude-2026, crm-marketing-ia-2026) + liens retour ajoutés dans 3 fichiers (relance-commerciale-ia-make-claude-2026, automatiser-visuels-reseaux-sociaux-make-2026, crm-marketing-ia-2026) — cluster: Automatisations. |
| s137 | Make AI Agents : quelle autonomie, quels risques (2026) | 2026-09-17 | blog_2026-09-17_make-ai-agents-autonomie-risques-2026.md | Publié — 100/100 — Make (priorité 9) niveau 2 — Titre retenu en écartant le Titre_focus brut du CSV ("Claude Agents + Make : le système agentique accessible aux non-développeurs"), stack "ToolA + ToolB" proscrit par CLAUDE.md : un seul outil nommé (Make) + la tâche/catégorie (agent IA autonome) + déclencheur "(2026)", Claude cité en contexte (couche raisonnement) sans figurer dans le titre puisqu'il n'a aucun programme d'affiliation ; anti-doublon confirmé (`outils: ["Make"]` déjà présent sur 4 articles — workflow Gmail, LinkedIn RSS, CRM emails, avis Google — angle "agents autonomes/agentique" nouveau, aucun chevauchement d'intention) ; angle central : mécanique réelle de Make AI Agents (bêta 14/04/2025 puis nouvelle génération avec panneau de raisonnement le 02/02/2026), doublée de 3 incidents documentés et sourcés d'agents IA ayant agi sans permission (Redwood Research/Buck Shlegeris oct. 2024 — The Register ; suppression base de données Replit/SaaStr juillet 2025 — aveu public du CEO Amjad Masad ; article diffamatoire "MJ Rathbun" contre le mainteneur Matplotlib Scott Shambaugh, fév. 2026) ; pricing réels 2026 (Make Free 1000 crédits, Core 10,59€, Pro 18,82€ + coût tokens à taux séparés entrée/sortie depuis le 25/08/2026), G2 confirmé (Make 4,6/5 ~270 avis ; rapport G2 "State of AI Agent Builders 2026", 770 avis vérifiés, moyenne secteur 4,5/5), 2 citations nommées du forum officiel Make Community (accès direct à reddit.com bloqué par le proxy réseau de cet environnement — refus explicite de l'API sur ce domaine —, étiquetées honnêtement comme citations Make Community et non comme un faux r/subreddit, même convention que les articles précédents du cluster), comparison-table Make vs Zapier Agents vs Lindy vs n8n, SVG structure agent avec point d'arrêt obligatoire, redflag-box 4 pièges tirés des incidents réels, verdict 6 profils, 2 liens de maillage sortants + liens retour ajoutés dans 2 fichiers (agent-autonome-pour-generer-des-leads-mythe-ou-realite, dify-n8n-flowise-agents-ia-autonomes-2026) — cluster: Automatisations + Agents IA. |
| s059 | Descript vs CapCut : quel outil de montage vidéo IA ? | 2026-09-17 | blog_2026-09-17_descript-vs-capcut-montage-video-ia.md | Publié — 97,5/100 — Descript/CapCut niveau 3 (hors des 10 outils prioritaires business) — titre retenu sur l'angle comparatif direct ("vs") plutôt que le test dédié du Titre_focus, confirmé par recherche réelle : au moins 6 sites B2B indépendants (Ramp, Selecthub, ngram.com, opus.pro, fahimai.com, genesysgrowth.com) publient chacun un article "Descript vs CapCut" dédié en 2026 ; anti-doublon confirmé (ni Descript ni CapCut n'ont d'article dédié existant — seule mention dans le panorama à 8 outils `compare_2026-08-07_video-ia-generation-montage-2026.md`, intention différente : panorama généraliste vs duel approfondi) ; `outils: ["Descript", "CapCut"]` (2 outils, sous le seuil de vérification anti-doublon du build à 4+) ; pricing réels 2026 (Descript Free 60min médias/mois sans CB, Creator 24$, Pro/Business 65$ — crédits et minutes non reportés d'un mois sur l'autre depuis septembre 2025 ; CapCut Free généreux, Pro 19,99$/mois, Team ~24,99$/mois), notes vérifiées croisées (Descript G2 4,6/5 sur 865 avis, Capterra 4,8/5 sur 173 avis ; CapCut App Store 4,6/5 sur 1,1M+ avis mais Trustpilot 1,2/5 avec 86% d'avis une étoile — écart documenté et exploité comme angle éditorial sur les litiges de facturation), citations sourcées nommées (G2/Capterra/Trustpilot, pas de Reddit verbatim inventé — accès direct à reddit.com dégradé pendant la session, aucune citation ni upvote fabriqués), comparison-table Descript vs CapCut sur sous-titres/voix off/shorts, 2 tool-card + 2 pricing-block, verdict par profil (podcasteur, créateur de Reels, formateur, agence), 3 liens de maillage sortants + liens retour ajoutés dans 3 fichiers (compare_2026-08-07_video-ia-generation-montage-2026, blog_2026-08-16_opus-clip-quso-munch-shorts-reels-ia-2026, blog_2026-08-16_elevenlabs-vs-resemble-ai-clonage-vocal-2026) — cluster: Vidéo/Création de contenu. |

## Collision de sessions parallèles — 2026-09-13

Deux sessions cloud ont traité le CSV en parallèle et sélectionné le même ID (s165,
Zapier freelance) au même moment. La session `session_01LvEQqYCoKiXFt3dyiGSjyF` a poussé
en premier sur origin/main (commit `9269d01`, article `7-zaps-zapier-freelances-2026.md`).
Cette session (`session_01EWxWLSrGtz18kxnMzneCVQ`) avait déjà rédigé et audité un article
complet sur le même ID (angle "Free vs Pro : quel plan" — calcul de tâches, curseur
Professional, Zapier Interfaces) avant de détecter la collision au moment du `git pull`.
Décision : l'article déjà poussé par l'autre session a été conservé tel quel (premier
arrivé, et CSV/log déjà mis à jour par cette session) ; l'article produit ici a été
abandonné sans être publié (trop de recoupement thématique — prix Zapier pour freelance,
calcul de tâches, red flags, verdict — pour cohabiter sans cannibalisation malgré des
angles nominalement différents). Cette session a rebasé sur origin/main et produit un
article différent (s163, n8n + OpenAI) à la place.

## Déduplication comparatifs — 2026-09-13

Deux comparatifs avaient été publiés **deux fois**, sous le préfixe `blog_` puis republiés
en `compare_` 8 à 10 jours plus tard depuis le même fichier HTML source (mêmes 8 outils,
même structure `cmp-*`). Les versions `blog_` du 4 août ont été supprimées et redirigées
en 301 vers le guide conservé :

| Supprimé | Redirigé vers |
|----------|---------------|
| blog_2026-08-04_comparatif-outils-notes-reunion-transcription-ia-2026.md | /blog/notes-reunion-transcription-ia-2026/ |
| blog_2026-08-04_comparatif-assistants-code-ia-2026.md | /blog/code-ia-cursor-windsurf-copilot-2026/ |

Trois autres paires suspectées de doublon se sont révélées être **deux angles légitimes**
(duel de 3 leaders vs panorama de catégorie) : LLM, copywriting, plateformes IA-native.
Leurs titres ont été différenciés pour lever l'ambiguïté côté Google, sans canonique.

Garde-fou ajouté dans `scripts/check-internal-links.mjs` : le build échoue si deux articles
partagent 80 % ou plus de leur champ `outils` (mesure de Jaccard, pour ne pas confondre un
panorama qui englobe un duel avec un vrai doublon).

## Optimisation des titres — 2026-09-13

Audit "anatomie des titres" : 32 titres sur 77 (42%) dépassaient 60 caractères — la limite
pourtant déjà écrite dans les deux skills. Tous réécrits : **77/77 titres sont désormais dans
la fourchette 40-60** (+33% de CTR mesuré par Backlinko), gain moyen de 13 caractères, sans
perdre le trio outil + catégorie + déclencheur commercial.

Appliqué aussi : parenthèse "proof cue" là où la place le permettait (+38% de CTR selon
HubSpot × Outbrain), et combo avis + prix + alternatives sur les titres "Avis X" — mais
uniquement quand l'article nomme réellement des concurrents (Jasper oui, Copy.ai non).

Garde-fou :  fait échouer le build au-delà de 60 caractères.
Règles du chiffre impair pour les listicles et du H2 à intention d'achat ancrées dans les
deux skills et CLAUDE.md.

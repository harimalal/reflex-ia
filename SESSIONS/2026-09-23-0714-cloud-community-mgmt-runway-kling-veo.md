# Session cloud — 2026-09-23 — Community management Make/MEE6 + Runway vs Kling vs Veo 3

## Résumé
Production autonome de 2 articles blog (SKILL_BLOG_FACTORY, phases 0-4) selon `blog_cron_prompt.md`, exécutée directement par la session orchestratrice (recherche WebSearch, rédaction, audit, maillage, build, git, PR, merge) plutôt que via des subagents dédiés.

## Contexte de sélection
Niveau 1 (outils prioritaires sans cluster) toujours épuisé — les 10 outils prioritaires ont tous un cluster publié. Sélection d'un sujet Make niveau 2 (s113) pour l'article 1, puis d'un sujet niveau 3 (s056, Runway/Kling/Veo3, aucun des 10 outils prioritaires) pour l'article 2 — première insertion d'un niveau 3 depuis plusieurs jours de niveau 2 consécutifs, pour se rapprocher de l'alternance 2:1 prescrite par le cron.

## Article 1 — s113, Automatiser son community management avec Make
Titre_focus brut du CSV ("Make + Claude + Discord : le système de community management IA — configuration et résultats") écarté — stack à deux marques proscrit. Retenu : **"Automatiser son community management avec Make (2026)"** (53 car.), Make au titre + MEE6 en second outil réellement évalué (tool-card dédié), eesel AI cité en comparaison sans tool-card.

Anti-doublon confirmé : aucun article existant sur la modération/l'automatisation de community management (mentions de "Discord" dans le corpus toutes incidentelles).

Angle central : distinction entre un bot de règles par mots-clés (MEE6, plugin Moderator, aucune compréhension du contexte) et un pipeline Make orchestré par IA capable de router les cas ambigus vers un humain. Angle réglementaire original : obligation de transparence de l'article 50 de l'AI Act européen (applicable depuis le 02/08/2026) pour tout bot IA qui interagit avec des membres — quasi absent des tutoriels Make/Discord trouvés en recherche.

Résultat : 5725 mots, score audit 100/100. `outils: ["Make", "MEE6"]`, usage `Automatisation & agents`, categorie `Automatisation`, sujet `Community management IA`.

Fichier : `blog_2026-09-23_automatiser-community-management-make-2026.md`.

## Article 2 — s056, Runway vs Kling vs Veo 3 : quel générateur vidéo IA (2026) ?
Titre du CSV conservé quasi tel quel (format "vs" déjà validé sur ce blog : Descript vs CapCut, Make vs n8n). Niveau 3 — aucun des 10 outils prioritaires business n'est concerné.

Anti-doublon confirmé : aucun duel dédié Runway/Kling/Veo existant — seules mentions dans des panoramas plus larges (`agents-creatifs-ia-canva-luma-kling-2026`, 7 outils ; `video-ia-generation-montage-2026`, incl. Runway ML), intention distincte (duel text-to-video pur vs panoramas généralistes).

Angle de fraîcheur central, absent de la plupart des comparatifs encore en ligne : Google a retiré Veo 3 et Veo 2 le 30/06/2026, Veo 3.1 étant désormais la seule génération disponible — beaucoup de comparatifs "Veo 3" trouvés en recherche n'ont pas été mis à jour. Angle réputation original : score Trustpilot de Kling AI très dégradé (1,2-2,8/5 selon les relevés, 95% d'avis négatifs sur 100 analysés), plaintes récurrentes de facturation post-annulation et de crédits sans report, doublé d'un problème de répétabilité documenté (même prompt, résultats divergents).

Résultat : 5022 mots, score audit 100/100. `outils: ["Runway", "Kling AI", "Veo"]`, usage `Image & vidéo`, categorie `Création de contenu`, sujet `Génération vidéo IA`.

Fichier : `blog_2026-09-23_runway-vs-kling-vs-veo3-generation-video-ia.md`.

## Maillage interne
5 liens sortants par article (10 au total) ; liens retour ajoutés dans 10 fichiers existants : `chatbot-ia-service-client-make-chatbase-dante-ai-2026`, `make-ai-agents-autonomie-risques-2026`, `voiceflow-vs-botpress-agent-conversationnel`, `make-vs-n8n-automatisation-2026`, `automatiser-visuels-reseaux-sociaux-make-2026` (article 1) ; `agents-creatifs-ia-canva-luma-kling-2026`, `video-ia-generation-montage-2026`, `descript-vs-capcut-montage-video-ia`, `elevenlabs-vs-resemble-ai-clonage-vocal-2026`, `opus-clip-quso-munch-shorts-reels-ia-2026` (article 2).

## Build
`node_modules` absent au démarrage (conteneur cloud neuf) — `npm install` nécessaire avant le premier build. `npm run build` vert après chaque article (127 puis 128 pages construites), aucun lien interne cassé, aucun conflit Jaccard sur `outils`, `grep -L '^sujet:' src/content/blog/*.md` vide à chaque étape.

## Git / PR
Un PR par article, article 1 mergé avant le lancement de l'article 2 :
- Article 1 : commit `ddfd1fd`, push, PR #24 vers `main`, `merge_pull_request` (squash), `"merged": true` confirmé (commit `a20599c`).
- Article 2 : branche remise à `origin/main` (`git checkout -B claude/vigilant-ptolemy-e77xkk origin/main`) avant de repartir, pour éviter le conflit de squash rencontré par une session précédente. Commit `5eaa599` construit sur ce nouveau point de départ a divergé de l'ancien état distant de la branche (`ddfd1fd`) — `git push` normal rejeté (non-fast-forward), résolu par `git push --force-with-lease` (branche de travail à usage unique par run, écrasement sans risque). PR #25, `merge_pull_request` (squash) réussi du premier coup, `"merged": true` confirmé (commit `33bf0a8`).

**Note pour les prochaines sessions :** repartir de `origin/main` fraîchement pullé avant chaque nouvel article (`git checkout -B claude/vigilant-ptolemy-e77xkk origin/main`) évite les conflits de merge sur `merge_pull_request`, mais rend le push suivant non-fast-forward par rapport à l'ancien état de la branche distante — utiliser `git push --force-with-lease` dans ce cas précis (branche de travail par run, jamais partagée).

## État final CSV / log
CSV : s113 et s056 (une seule ligne chacun) passés de "À faire" à "Publié". `production_log.md` à jour avec les 2 nouvelles entrées détaillées.

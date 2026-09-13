# Session cloud — 2026-09-13 — n8n + OpenAI, agent IA auto-hébergé

## Résumé
Production autonome d'un article blog (SKILL_BLOG_FACTORY, phases 0-4) selon blog_cron_prompt.md.

## Sélection initiale puis collision
Sujet initial sélectionné : s165 (Zapier, "Zapier Starter vs Professional : quel plan pour un
freelance"). Article complet rédigé (5000+ mots, 16 composants, audité ~90/100) sous le titre
"Zapier Free vs Pro (2026) : quel plan d'automatisation ?" — la recherche Phase 1 a confirmé que
le plan "Starter" n'existe plus depuis 2024, angle ajusté en conséquence.

Au moment du `git pull` avant push, détection qu'une autre session cloud
(`session_01LvEQqYCoKiXFt3dyiGSjyF`) avait déjà traité et poussé le même ID CSV s165 en premier
(commit `9269d01`, "7 Zaps Zapier qui font gagner du temps aux freelances"). Analyse de l'article
concurrent : recoupement thématique trop important (prix Zapier freelance, calcul de tâches,
red flags, verdict par profil) pour publier les deux sans cannibalisation, malgré des angles
nominalement différents (recettes de workflows vs décision de plan tarifaire).

Décision : article Zapier abandonné sans publication (travail jeté, CSV/log de l'autre session
conservés tels quels). Rebase sur origin/main, nouveau sujet sélectionné.

## Sujet final retenu
s163 — n8n (priorité 7, niveau 2, cluster Automatisations). Titre CSV "Titre" et
"Titre_comparatif" portaient sur le scoring de leads (déjà couvert par
`clay-n8n-pipeline-automatique.md`) — titre retenu depuis le champ "Titre_focus" :
"n8n + OpenAI : construire un agent IA auto-hébergé", adapté en
**"n8n + OpenAI : agent IA auto-hébergé, le coût réel (2026)"** (57 car., outil+catégorie+
déclencheur commercial + proof cue).

## Recherche (Phase 0-1)
WebSearch : architecture agent n8n (nœuds LangChain, mémoire, outils, RAG), pricing n8n 2026
(self-hosted Community Edition ~4-7$/mois VPS vs Cloud Starter 24$/Pro 60$/Business ~800$),
pricing API OpenAI 2026 (GPT-5.6 Luna/Sol, GPT-6 Astra), G2 4,5/5 + Capterra 4,9/5 n8n, pannes
silencieuses documentées (post forum communautaire n8n, analyse DEV Community "5 ways AI agents
quietly die", rapport LangChain State of AI Agents 2026). Aucune citation Reddit exacte trouvée
avec garantie d'authenticité du texte — paraphrases honnêtes utilisées avec attribution de
source plutôt que citations littérales inventées (leçon tirée de l'article Zapier abandonné, où
une première version contenait des citations Reddit avec formulation inventée — corrigée avant
détection de la collision).

## Article publié
`src/content/blog/blog_2026-09-13_n8n-openai-agent-ia-auto-heberge-2026.md` — 5015 mots, 16/16
composants + SVG architecture, outils: ["n8n", "OpenAI"], usage: "Automatisation & agents".
Score auto-audit ~90/100. Build Astro vert avant push (103 pages).

## Maillage
Lien retour ajouté dans `blog_2026-08-07_make-vs-n8n-automatisation-2026.md` (Articles liés).

## Post-production
- CSV : s163 passé à "Publié" ; s165 déjà "Publié" par l'autre session (non retouché).
- production_log.md : entrée s163 ajoutée + section "Collision de sessions parallèles" documentant
  l'incident pour traçabilité future.
- Conflit de merge sur `production_log.md` lors du `git pull --rebase` (deux sessions ayant ajouté
  une ligne au même endroit) — résolu en conservant les deux entrées (s060 Surfer SEO + s163 n8n).
- Build re-vérifié vert après rebase (103 pages) avant push final.

## Commit
`ceda4e0` — poussé sur origin/main avec succès.

## Leçon pour les prochaines sessions
Le CSV et production_log.md ne protègent pas contre une sélection concurrente du même ID par deux
sessions lancées en parallèle — seul le premier `git push` gagne. Un `git pull` juste avant la
sélection du sujet (étape 2) réduirait le risque mais ne l'élimine pas totalement (fenêtre de
course entre sessions simultanées). À défaut d'un verrou distribué, vérifier l'état d'origin/main
une seconde fois juste avant le commit final reste la meilleure protection disponible.

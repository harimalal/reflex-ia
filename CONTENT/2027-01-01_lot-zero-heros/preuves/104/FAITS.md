# Faits du n°104, relevés le 01/01/2027 (dépôt reflex-ia et cockpit, lecture seule)

## Manifeste (src/pages/manifeste.astro)
sans venir de l'informatique, sans savoir coder au départ.
Je pilote plusieurs projets en parallèle sur environ deux heures par jour, et je garde une trace de tout 
j'ai construit mon propre tableau de bord pour suivre les outils IA que je teste et les livrables que je produis, projet par projet

## Articles du site par mois (champ date des 132 fichiers de src/content/blog)
      3 2026-04
     14 2026-05
      6 2026-07
     52 2026-08
     40 2026-09
     17 2026-10
Total : 132 ; brouillons : 0
Premier article : blog_08-04-2026_gamma-app-presentation-ia.md
Avril à juillet = 3+14+0+6 = 23 ; août à octobre = 52+40+17 = 109

## Skill des articles (SKILL_BLOG_FACTORY.md)
709:- **Version :** 1.0 (final)
710:- **Créé :** 2026-08-01

## Skills du dépôt (.claude/skills) : 23
hook-patterns playbook presentateur-reflexia reel-factory reel-orchestrateur script-ami video-agentique video-camera-devant video-camera-tableau video-concept video-ecran-agents video-ecran-biais video-ecran-demo video-feuille-de-route video-libre video-mecanismes video-moteur video-papier video-schema-vivant video-styles video-stylo video-une-page viewer-sim 

## Vidéos terminées (CONTENT/REELS_INSTAGRAM, numéros distincts) : 96
Premiers dossiers de reels : 2026-11-26_reel-seo-indexation

## L'erreur répétée (.claude/CLAUDE.md, ligne 69)
- **Un comparatif source ne se publie qu'UNE fois, quel que soit le préfixe du fichier.** Avant de publier un comparatif, vérifier qu'aucun article existant n'évalue déjà le même jeu d'outils (`grep '^outils:' src/content/blog/*.md`). `npm run build` échoue si deux articles partagent 80 % ou plus de leurs outils. Arrivé deux fois en août 2026 : un comparatif publié en `blog_*`, puis la même source republiée en `compare_*` 8 jours plus tard — deux pages identiques qui se cannibalisent.

## Cockpit (table deliverables, lu le 01/01/2027)
- ArtEasy : « ARTEASY — Facture + Commande pour Artisans » (2026-08-22) ; « ARTEASY — 4 jours, 2 features en prod, 100% piloté par IA » (2026-08-24)
- Déclic : « Site Déclic — plateforme complète (en ligne) » (2026-10-10), note : site public, portail cliente, emails et factures automatiques ; « Scénarios de test Playwright » (2026-10-11)
- AppMee : « Claude Code de zéro : premier site, première app, GitHub, déploiement » (2026-08-24)
- Cockpit lui-même : « Cockpit Projets (version artefact) » (2026-09-25) ; manifeste : « j'ai construit mon propre tableau de bord »
- Dropit : 18 livrables du 2026-09-08 au 2026-11-02 (dont « Kit Product Hunt Dropit »)
- Formation RAG suivie le 2026-12-04 (supports PDF, TP GraphRAG, LangChain)
- Déclic, coaching : « docs/EVALUATION_UX.md : évaluation UX coach et cliente » (2026-10-13) ; « Version v0.2 : formulaires standards et démo à 2 clientes » (2026-10-10)

## Contrôle des faits (agent neuf, 01/01/2027) : corrections appliquées
« au départ » dans l'accroche ; 2 h par jour au présent ; Claude Code non daté ; « tout réexpliquer » (non prouvé) remplacé par « 23 articles en 4 mois, c'est lent » ; « plateforme de coaching » → « portail pour une coach et ses clientes » ; « chaque erreur … dans le fichier » → « cette erreur … dans mon fichier de consignes » (.claude/CLAUDE.md).

## Tour 2 (après le juge)
- « Claude le relit à chaque article » : `AUTOMATION/blog_cron_prompt.md`, ligne 3 : « Charge `./SKILL_BLOG_FACTORY.md` et exécute PHASES 0-4 » à chaque lancement de la production d'articles.
- « 1 fichier » à l'écran (au lieu de « 23 skills ») : le skill `SKILL_BLOG_FACTORY.md`, un seul fichier.
- Applis sans nom de projet : factures (ArtEasy, cockpit 22/08/2026), portail de coaching (Déclic, cockpit 10/10/2026), tableau de bord (Cockpit Projets, 25/09/2026).
- « moins de 2 par semaine » : 23 articles du 8 avril au 31 juillet 2026 = 16,4 semaines, soit 1,4 par semaine.
- Le fichier du geste (newsletter, coach, 300 mots) est un exemple, pas un test : signalé dans la légende.
  (ce fichier de lancement est dans git depuis le 23/09/2026 ; avant, le skill était chargé à la main à chaque article, comme le dit CLAUDE.md : « SKILL_BLOG_FACTORY.md — production d'articles blog »)

## Tour 4 (nouvelle accroche)
- « Claude a écrit 132 articles pour moi » : les 132 fichiers de `src/content/blog/` sont produits par les sessions Claude de ce dépôt (CLAUDE.md : « production 2 articles/jour via cron », skill `SKILL_BLOG_FACTORY.md`) ; les sujets viennent du fichier de sujets de Hari (`AUTOMATION/📚 Sujets Reflex IA 2026 *.csv`, cité dans CLAUDE.md). Nuance dans la légende : « Je donne la liste des sujets, Claude écrit. »

# CLAUDE_MEMOIRE — Reflex IA

Dernière mise à jour : 2026-08-15

## Priorités

| Priorité | Statut | Note |
|---|---|---|
| Refonte page d'accueil (V2) | Fait, en production | Mergée sur main le 2026-08-15, PR https://github.com/harimalal/reflex-ia/pull/1 |
| Classement des articles par catégorie/besoin | À faire | Diagnostiqué le 2026-08-15, à traiter en session dédiée (voir Contexte continu) |
| Harmoniser en-tête/pied de page sur tout le site | À faire, plus tard | La nouvelle homepage a son propre en-tête/pied de page distinct du reste du site, volontairement, pour ne rien casser. À unifier ultérieurement. |

## Contexte continu

Le site a deux systèmes de classification qui coexistent sans être reliés : le champ `categorie` existant dans le frontmatter des articles (Outils IA: 19, Comparatifs: 18, Automatisations: 8, Systèmes IA: 5, Bases & Hacks: 3, Création de sites: 2, Automatisation: 2, Stratégie: 1, Claude Code: 1 — 59 articles au total), et la nouvelle logique par "besoin" introduite par la homepage V2 (Écrire, Créer, Automatiser, Coder, Analyser, Vendre). Certains liens de la nouvelle page pointent donc vers `/tous-les-articles` faute de catégorie correspondante. Un bug distinct existe aussi dans le fichier qui génère les pages de catégorie : une fonction de normalisation singulier/pluriel (`Automatisation` vs `Automatisations`) est écrite mais jamais appliquée au filtre, ce qui fait que la page `/automatisation` n'affiche que 2 articles sur 10. Plan proposé : corriger ce bug en un fix isolé, puis ajouter un champ optionnel de classification par besoin (en plus de `categorie`, jamais à la place) et créer une page filtrée dédiée, sans dupliquer ni réécrire aucun article. À faire dans une session neuve pour rester économe en contexte.

## Livrables

| Date | Livrable | Lien |
|---|---|---|
| 2026-08-15 | Nouvelle page d'accueil (V2) | file:///home/radoraj/REFLEX%20IA/src/pages/index.astro |
| 2026-08-15 | Gabarit dédié homepage (en-tête/pied de page V2) | file:///home/radoraj/REFLEX%20IA/src/layouts/HomeLayout.astro |
| 2026-08-15 | Plan d'implémentation détaillé | file:///home/radoraj/REFLEX%20IA/docs/superpowers/plans/2026-08-14-homepage-v2-redesign.md |
| 2026-08-15 | Log détaillé de la session | file:///home/radoraj/REFLEX%20IA/CLAUDE_LOG_2026-08-15.md |
| 2026-08-15 | Pull Request de mise en production | https://github.com/harimalal/reflex-ia/pull/1 |

## Commandes / process utilisés

- Skills superpowers : brainstorming (implicite), writing-plans, subagent-driven-development, using-git-worktrees, finishing-a-development-branch
- Sous-agents dispatchés en cascade (implémenteur + relecteur indépendant par tâche, relecture finale de branche sur le modèle le plus capable)
- Vérification visuelle systématique par capture d'écran (desktop 1440px + mobile 375px) après chaque changement, via navigateur automatisé

## Learnings

- Toujours restaurer les éléments dynamiques existants (ex. carrousel du site) plutôt que de les remplacer par un exemple statique tiré d'une maquette, même si la maquette ne montre qu'un seul état figé.
- Un plan validé en amont (feasibility + déploiement) accélère fortement la phase d'exécution automatisée qui suit — l'essentiel du temps de cette session a été passé sur des ajustements visuels itératifs post-livraison, pas sur la construction initiale.
- Séparer dans le temps la mise en production d'une chose (ici la homepage) et un chantier de fond qui la touche indirectement (ici le classement des articles) évite de mélanger les risques.
- Pour ce projet : toujours pousser en branche + Pull Request avant de fusionner sur main, jamais de fusion locale directe, pour bénéficier de la prévisualisation Cloudflare Pages avant impact réel.

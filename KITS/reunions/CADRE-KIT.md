# Cadre commun d'un kit « Système IA » (à remplir pour chaque cas d'usage)

Un kit complet contient toujours les mêmes briques. Pour chaque cas d'usage, définir :
1. **Résultat** : ce que l'utilisateur obtient, où il le voit, ce qu'il décide.
2. **Entrées** : fichiers, boîtes mail, bases, accès nécessaires.
3. **Outils** : connecteurs (MCP), droits (lecture, brouillons), outil d'envoi à interdire.
4. **Agents** : pour chacun, un fichier `.claude/agents/<nom>.md` avec `name`, `description`, `model`, éventuellement `tools`, puis un prompt qui dit : à lire (CLAUDE.md, learnings.md), étapes, règle absolue, ce que l'agent rend.
5. **Skill d'orchestration** : `.claude/skills/<cas>/SKILL.md` : modes, ordre d'appel, points de validation humaine, boucles et limites de tours.
6. **CLAUDE.md modèle** : règles à trous `{{...}}`, interdits, confidentialité, où ranger.
7. **Formulaire** : texte à trous pour adapter le kit au contexte de la personne.
8. **Prompt de démarrage** : colle le formulaire, génère CLAUDE.md, vérifie les connexions, crée les bases, fait un test à blanc.
9. **Jeu de test** : une entrée fictive avec des pièges (manque d'information, vague, hors règles) et le résultat attendu.
10. **Coûts** : modèles utilisés, estimation par traitement, comment mesurer (`/cost`).
11. **Dépannage et limites** : tableau symptôme / piste ; conformité (RGPD, droits d'auteur) à cadrer par l'utilisateur.
12. **Modes d'usage** : Claude Code, Claude chat (skills), Cowork : ce qui marche, à vérifier.

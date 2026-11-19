# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de rapports clients mensuels : chaque client traité avec le même processus d’un mois à l’autre, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie rien.


1 · OUTILS
Avec /mcp, vérifie Notion, Google Drive et Gmail. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. La recherche web est intégrée. Teste chaque connexion.


2 · NOTION
Crée la base Rapports (client, mois, échéance, statut, contrôle des chiffres, lien) et une page par rapport : plan, commentaires, synthèse, notes de chaque tour.


3 · HARNAIS
Pose-moi 7 questions (mes clients et leurs objectifs, indicateurs suivis, ton, gabarit, seuil de fiabilité, jour d’envoi, qui valide), puis écris CLAUDE.md (jamais d’envoi, chaque chiffre vient d’une pièce, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
analyste (opus) : écarts et tendances · chercheur (sonnet) : faits du mois, sourcés · redacteur (sonnet) : commentaires du rapport · controleur (sonnet) : recalcule chaque chiffre · verificateur (sonnet) : compare aux sources, sans réécrire · assembleur (haiku) : mise en page, synthèse, brouillon Gmail. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Pour chaque client : analyste, chercheur, puis je valide le plan. redacteur écrit, controleur recalcule, verificateur compare : un écart, retour avec les corrections, 3 tours maximum, puis le rapport me revient avec ses notes. Ensuite assembleur. Je relis et j’envoie moi-même.


6 · TEST
Fais un tour à blanc avec des chiffres fictifs, montre le plan, le contrôle des chiffres, la synthèse, le brouillon et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

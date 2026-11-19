# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de dossiers de subvention : chaque appel à projets traité avec le même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne dépose rien.


1 · OUTILS
Avec /mcp, vérifie Notion et Google Drive. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. La recherche web est intégrée. Teste chaque connexion.


2 · NOTION
Crée la base Dossiers (appel, financeur, échéance, statut, conformité, lien) et une page par dossier : plan, texte, budget, checklist, notes de chaque tour.


3 · HARNAIS
Pose-moi 7 questions (mon association et son projet, financeurs visés, montants et cofinancements, ton, pièces disponibles, seuil de conformité, qui valide), puis écris CLAUDE.md (jamais de dépôt, jamais de chiffre sans source ou sans pièce, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
analyste (opus) : critères, pièces, dates · chercheur (sonnet) : contexte et chiffres sourcés · redacteur (sonnet) : sections du dossier · budgetiste (sonnet) : budget et cohérence · verificateur (sonnet) : conformité critère par critère, sans réécrire · assembleur (haiku) : pièces, checklist, export. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Pour chaque appel : analyste, chercheur, puis je valide le plan. redacteur et budgetiste écrivent, verificateur contrôle : non conforme, retour avec les corrections, 3 tours maximum, puis le dossier me revient avec ses notes. Ensuite assembleur. Je relis et je dépose moi-même.


6 · TEST
Fais un tour à blanc avec un faux appel à projets, montre le plan, les notes de conformité, la checklist et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

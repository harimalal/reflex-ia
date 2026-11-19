# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de pilotage de projets d’agence : tous mes projets passés en revue d’un coup, même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun e-mail.


1 · OUTILS
Avec /mcp, vérifie Notion, Gmail et Google Agenda. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail et Agenda : lecture, brouillons seulement. Aide-moi à créer le label « projets ». Teste chaque connexion.


2 · NOTION
Crée la base Projets (client, statut vert, orange ou rouge, avancement, budget vendu et consommé, prochain jalon, responsable, lien) et la base Comptes rendus.


3 · HARNAIS
Pose-moi 7 questions (projets en cours, jalons types, seuils d’alerte budget et délai, jour du point client, ton des relances, qui valide quoi, suivi du temps), puis écris CLAUDE.md (jamais d’envoi, jamais de promesse au client, seuils) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
chef-de-projet (opus) : une mission par satellite, relit les rapports, ouvre les alertes · planificateur (sonnet) : jalons et charge · gardien (sonnet) : budget, délais, risques · relanceur (haiku) : relances en brouillon · rapporteur (sonnet) : point client en brouillon · scribe (sonnet) : comptes rendus. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Pour chaque projet, même processus : chef-de-projet envoie une mission à chaque satellite et relit leurs rapports. Seuil dépassé : alerte dans Notion, je décide. Relances et point client : je relis et j’envoie moi-même. Puis mise à jour du portefeuille.


6 · TEST
Fais un tour à blanc avec 3 projets fictifs (un vert, un orange, un rouge), montre le portefeuille, une alerte et les brouillons, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

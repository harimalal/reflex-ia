# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de réunions : de la discussion aux actions suivies. Va étape par étape, demande ma validation avant d’enregistrer quoi que ce soit et n’envoie aucun mail.


1 · OUTILS
Avec /mcp, vérifie Gmail, Google Agenda et Notion. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail absent : dis-le-moi. Le transcript : je le colle ou je dépose un .txt ou .vtt. Teste chaque connexion.


2 · NOTION
Crée 2 bases : Réunions (titre, date, participants, ordre du jour, compte rendu, statut) et Actions (action, réunion, responsable, échéance, statut, relances, à confirmer).


3 · HARNAIS
Pose-moi 6 questions (types de réunions, rôles, longueur du compte rendu, nombre max d’actions, ton, règles de relance), puis écris CLAUDE.md (une action = un responsable + une échéance, rien d’inventé, jamais d’envoi) et un learnings.md vide. Montre-les-moi avant.


4 · 8 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
preparateur (haiku) : ordre du jour · synthetiseur (sonnet) : décisions · extracteur (sonnet) : actions · redacteur (sonnet) : compte rendu + brouillon Gmail · verificateur (sonnet) : relit le transcript, lecture seule · planificateur (haiku) : rappels Agenda · relanceur (haiku) : relances en brouillon, 2 max · analyste (opus) : 3 règles par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Avant : preparateur. Après : synthetiseur, extracteur, redacteur, puis verificateur (non conforme : retour, 2 tours max), je valide et j’envoie moi-même, planificateur. À chaque échéance : relanceur. Chaque mois : analyste, règles ajoutées à learnings.md après mon accord.


6 · TEST
Fais un tour à blanc avec un faux transcript, montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

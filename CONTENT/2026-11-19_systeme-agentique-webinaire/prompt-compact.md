# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de webinaire : avant, pendant, après, même processus du premier jour au dernier, avec un tableau Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun e-mail.


1 · OUTILS
Avec /mcp, vérifie Notion, Gmail, Google Agenda et Drive. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail : brouillons seulement. Teste chaque connexion.


2 · NOTION
Crée la base Webinaires (titre, date, statut, inscrits, présents, questions, lien) et la base Questions (question, qui, statut, réponse proposée).


3 · HARNAIS
Pose-moi 7 questions (sujet et public, date et durée, mon outil de webinaire et ses exports, ton, calendrier des rappels, promesses interdites, qui valide), puis écris CLAUDE.md (jamais d’envoi, jamais de promesse hors règles) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
planificateur (sonnet) : rétro-planning dans l’Agenda · redacteur (sonnet) : page et mails de rappel · controleur (haiku) : dates, liens, promesses · scribe (sonnet) : questions et points clés du live · relanceur (haiku) : présents, absents, replay en brouillon · analyste (opus) : bilan chiffré et leçons. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Avant : planificateur, redacteur, controleur, puis je valide et j’envoie. Pendant : j’anime ; scribe note les questions depuis l’export du chat. Après : relanceur prépare les brouillons, analyste le bilan ; je relis et j’envoie. Notion est mis à jour à chaque phase.


6 · TEST
Fais un tour à blanc avec un faux webinaire et 10 faux inscrits, montre chaque livrable et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

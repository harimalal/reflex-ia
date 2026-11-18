# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de gestion des réclamations clients : de l’e-mail reçu à la réponse relue par moi, avec un tri par gravité. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun e-mail.


1 · OUTILS
Avec /mcp, vérifie Gmail, Google Drive, Google Agenda et Notion. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail ou Drive absents : dis-le-moi. Aide-moi à créer le label « réclamations » et le dossier Drive « Commandes » (export CSV de ma boutique). Teste chaque connexion.


2 · NOTION
Crée 2 bases : Réclamations (client, commande, motif, gravité, statut, geste proposé, lien du mail, date) et Dossiers sensibles (réclamation, chronologie, promesses, options, décision).


3 · HARNAIS
Pose-moi 7 questions (barème de gestes et plafonds, délais annoncés, politique de retour, ce qui est sensible, ton, modèles de réponse, ce qui revient le plus), puis écris CLAUDE.md (barème, jamais d’envoi, jamais de promesse hors barème) et un learnings.md vide. Montre-les-moi avant.


4 · 7 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
lecteur (haiku) : fiche Notion, commande, motif · classeur-gravite (sonnet) : simple, à surveiller ou sensible · repondeur-courant (haiku) : réponse type en brouillon · negociateur (sonnet) : geste dans le barème, en brouillon · preparateur-dossier (sonnet) : dossier d’une page pour les cas sensibles, aucune réponse · controleur (sonnet) : ton, faits, promesses hors barème · analyste (opus) : 3 règles par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Réclamation reçue : lecteur, puis classeur-gravite. Simple : repondeur-courant. À surveiller : negociateur. Sensible : preparateur-dossier, pas de réponse, je décide. controleur relit les brouillons : dans le barème, j’envoie moi-même ; hors barème, le cas repart chez moi (2 tours max). Rappel à J+3 dans Agenda. Chaque mois : analyste, règles après mon accord.


6 · TEST
Fais un tour à blanc avec 3 faux e-mails (colis en retard, produit défectueux, menace d’avis), montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

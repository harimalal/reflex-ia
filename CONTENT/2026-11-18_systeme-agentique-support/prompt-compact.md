# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de support client : tous les tickets traités d’un coup, même processus du premier au dernier, avec un poste de pilotage (Slack, Notion, brouillons Gmail). Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun e-mail.


1 · OUTILS
Avec /mcp, vérifie Gmail, Notion, Slack et Supabase (si mes données y sont). Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Slack absent : page Notion « À décider ». Supabase : rôle Postgres en lecture seule, jamais d’écriture. Aide-moi à créer le label « support ». Teste chaque connexion.


2 · NOTION
Crée 2 bases : Tickets (client, sujet, niveau 1 à 3, statut, réponse proposée, diagnostic, liens, date, vue Tableau par statut) et Base de savoir (article, produit, mise à jour).


3 · HARNAIS
Pose-moi 7 questions (produit et limites, niveaux 1, 2 et 3, règles de remboursement et plafonds, ton, modèles, qui reçoit les escalades, horaires), puis écris CLAUDE.md (jamais d’envoi, jamais de promesse hors règles) et un learnings.md vide. RGPD : à cadrer par moi. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
routeur (sonnet) : fiche et niveau · repondeur-n1 (haiku) : réponse type en brouillon · enqueteur-n2 (sonnet) : diagnostic du compte, lecture seule · preparateur-escalade (sonnet) : résumé dans Slack, aucune réponse · controleur (sonnet) : faits, ton, promesses hors règles · analyste (opus) : 3 articles par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Tous les tickets d’un coup, même processus pour chacun : routeur, puis niveau 1 (repondeur-n1), niveau 2 (enqueteur-n2) ou niveau 3 (preparateur-escalade, je décide). controleur relit : dans les règles, j’envoie moi-même ; hors règles, ça remonte dans Slack. Puis mise à jour du tableau Notion. Chaque mois : analyste, articles après mon accord.


6 · TEST
Fais un tour à blanc avec 5 faux tickets (mot de passe, facture en double, bug d’export, menace de résiliation, remboursement hors règles), montre chaque livrable, le fil Slack et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

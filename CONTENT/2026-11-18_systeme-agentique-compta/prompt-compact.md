# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de clôture mensuelle : rapprocher mon relevé bancaire et mes justificatifs, relancer les pièces manquantes, préparer le récap pour mon comptable. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun mail, ne donne aucun conseil fiscal.


1 · OUTILS
Avec /mcp, vérifie Gmail, Google Drive, Google Agenda et Notion. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail ou Drive absents : dis-le-moi. La banque n’est pas connectée : je dépose l’export CSV du mois dans le projet. Teste chaque connexion.


2 · NOTION
Crée 3 bases : Pièces (fournisseur, date, montant, lien Drive), Mouvements (date, libellé, montant, pièce liée, statut : rapprochée, à vérifier, manquante, relances) et Récaps (mois, statut, récap).


3 · HARNAIS
Pose-moi 6 questions (activité, catégories, comptable et son format, écart de montant toléré, délai entre relances, dépenses personnelles à exclure), puis écris CLAUDE.md (une dépense = un mouvement + une pièce, rien d’inventé, jamais d’envoi) et un learnings.md vide. Montre-les-moi avant.


4 · 8 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
lecteur-releve (haiku) : CSV en lignes · collecteur-factures (haiku) : PDF du label « factures » · rapprocheur (sonnet) : associe mouvement et pièce, pose le statut · archiviste (haiku) : classe dans Drive · chasseur-pieces (haiku) : brouillon de demande, 2 relances max · controleur (sonnet) : montants, doublons, lecture seule · redacteur (sonnet) : récap + brouillon pour le comptable · analyste (opus) : 3 règles par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Chaque mois : lecteur et collecteur en parallèle, puis rapprocheur. Rapprochée : archiviste. À vérifier : je tranche. Manquante : chasseur prépare un brouillon, je l’envoie moi-même. Puis controleur (non conforme : retour, 2 tours max), je valide, redacteur écrit le récap et je l’envoie. Chaque mois : analyste, règles ajoutées après mon accord.


6 · TEST
Fais un tour à blanc avec un faux relevé de 5 lignes, montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

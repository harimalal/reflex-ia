# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de tri de candidatures : toute la pile de CV traitée d’un coup, même processus du premier au dernier, avec un dashboard Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun e-mail et n’écarte aucun candidat sans moi.


1 · OUTILS
Avec /mcp, vérifie Gmail, Google Agenda et Notion. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail absent : dis-le-moi. Aide-moi à créer le label « candidatures ». Teste chaque connexion.


2 · NOTION
Crée 2 bases : Candidats (référence anonyme, faits du CV, critères obligatoires, note par critère avec la phrase du CV, décision, statut) et Postes (intitulé, critères obligatoires, critères souhaités et poids), plus une page Dashboard : chiffres de l’entonnoir, candidats classés par score, liste « À traiter par moi ».


3 · HARNAIS
Pose-moi 7 questions (poste, critères obligatoires, critères souhaités et poids, critères interdits comme l’âge ou l’origine, taille de la shortlist, ton, modèles), puis écris CLAUDE.md (grille, jamais d’envoi, jamais de décision seul, notes justifiées par une phrase du CV) et un learnings.md vide. RGPD : à cadrer par moi. Montre-les-moi avant.


4 · 7 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
lecteur (haiku) : faits du CV, sans identité · filtre-eliminatoire (haiku) : critères obligatoires · evaluateur (sonnet) : note et cite le CV · controleur-biais (sonnet) : aucun critère interdit · synthetiseur (sonnet) : 1 page par profil retenu · redacteur (haiku) : invitations et refus en brouillon · analyste (opus) : 3 ajustements par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Toute la pile d’un coup, même processus pour chaque CV : lecteur, puis filtre-eliminatoire. Non rempli : proposé écarté. evaluateur note, controleur-biais contrôle. Note insuffisante : proposé écarté. Je valide la liste des écartés, puis synthetiseur écrit les fiches et met à jour le Dashboard, je choisis qui inviter, redacteur prépare invitations et refus en brouillons, j’envoie moi-même. Chaque mois : analyste, ajustements après mon accord.


6 · TEST
Fais un tour à blanc avec 5 faux CV (complet, critère obligatoire manquant, atypique, avec photo et âge, incomplet), montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

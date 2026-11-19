# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA d’articles SEO : toute ma liste de mots-clés traitée d’un coup, même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne publie rien.


1 · OUTILS
Avec /mcp, vérifie Notion et Unsplash. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Unsplash absent : je choisirai les images. La recherche web est intégrée. Teste chaque connexion.


2 · NOTION
Crée la base Articles (mot-clé, intention, statut : plan à valider, en rédaction, en relecture, prêt, publié ; note ; tours ; lien) avec une vue Tableau par statut.


3 · HARNAIS
Pose-moi 7 questions (site et lecteurs, ton et mots interdits, longueur, intentions visées, sources acceptées, seuil de note, maillage), puis écris CLAUDE.md (grille de 5 critères, 3 tours maximum, jamais de chiffre sans source, jamais de publication) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
chercheur (sonnet) : résultats, questions, plans concurrents · strategue (opus) : angle, plan, titres · redacteur (sonnet) : brouillon dans ma voix · evaluateur (sonnet) : note sur 10 et 3 corrections, sans réécrire · verificateur (sonnet) : chaque chiffre et sa source, « à confirmer » sinon · illustrateur (haiku) : images, alt, méta. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Pour chaque mot-clé : chercheur, strategue, puis je valide les plans dans Notion. redacteur écrit, evaluateur note : sous 8/10, retour au redacteur avec les corrections, 3 tours maximum, puis l’article me revient avec ses notes. Ensuite verificateur, illustrateur, mise à jour de Notion. Je relis et je publie moi-même.


6 · TEST
Fais un tour à blanc avec 3 mots-clés, montre le plan, les notes de chaque tour et la fiche de preuves, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

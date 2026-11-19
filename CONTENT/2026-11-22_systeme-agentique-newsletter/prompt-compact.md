# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de newsletter hebdomadaire : chaque numéro préparé avec le même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie rien.


1 · OUTILS
Avec /mcp, vérifie Notion et Gmail. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. La recherche web est intégrée. Teste chaque connexion.


2 · NOTION
Crée la base Numéros (titre, jour d’envoi, sujet, statut, vérification, lien) et une page par numéro : angle, texte, objets, notes de chaque tour.


3 · HARNAIS
Pose-moi 7 questions (mon public, ma promesse et mon ton, structure, sources, longueur, jour d’envoi, qui valide), puis écris CLAUDE.md (jamais d’envoi, jamais de fait sans source, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
veilleur (sonnet) : actualité et sources · editeur (opus) : angle et plan · redacteur (sonnet) : texte du numéro · correcteur (sonnet) : style, ton, langue · verificateur (sonnet) : faits et liens, sans réécrire · assembleur (haiku) : mise en forme, 3 objets, brouillon Gmail. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Chaque semaine : veilleur, editeur, puis je valide l’angle. redacteur écrit, correcteur polit, verificateur contrôle : une erreur, retour avec les corrections, 3 tours maximum, puis le numéro me revient avec ses notes. Ensuite assembleur. Je relis et j’envoie moi-même.


6 · TEST
Fais un tour à blanc avec un numéro fictif, montre l’angle, les notes de vérification, les objets, le brouillon et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

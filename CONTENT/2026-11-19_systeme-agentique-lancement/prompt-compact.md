# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA de lancement de produit : de J-30 à J+7, même processus à chaque étape, avec 4 points de contrôle où je valide, et un tableau Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne publie ni n’envoie rien.


1 · OUTILS
Avec /mcp, vérifie Notion, Gmail, Netlify et Unsplash. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail : brouillons seulement. Netlify : aperçu seulement, jamais de mise en production. Teste chaque connexion.


2 · NOTION
Crée la base Lancement (étape, date, statut, point de contrôle validé ou non) et la base Contenus (type, statut, lien).


3 · HARNAIS
Pose-moi 7 questions (produit et promesse, public, prix et offre, date de lancement, ton, promesses interdites, ce que je teste moi-même), puis écris CLAUDE.md (jamais d’envoi, jamais de mise en ligne, jamais de promesse de résultat) et un learnings.md vide. Montre-les-moi avant.


4 · 7 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
strategue (opus) : positionnement, promesse · planificateur (sonnet) : compte à rebours · redacteur (sonnet) : page, mails, posts · illustrateur (haiku) : visuels, légendes · developpeur (sonnet) : page et aperçu · controleur (sonnet) : même promesse, même prix, liens · analyste (opus) : bilan à J+7. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
J-30 : strategue, planificateur, contrôle 1 (je valide). J-14 : redacteur, illustrateur, developpeur, contrôle 2 (je valide). J-7 : controleur, je teste, contrôle 3. Jour J : je publie. J+7 : analyste. Je dois valider chaque contrôle avant l’étape suivante.


6 · TEST
Fais un tour à blanc avec un faux produit, montre le plan, l’aperçu, les brouillons et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

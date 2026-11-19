# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA « 1 article = 5 posts » : chaque article traité avec le même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne publie rien.


1 · OUTILS
Avec /mcp, vérifie Notion et Google Drive. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Teste chaque connexion.


2 · NOTION
Crée la base Articles (titre, lien, statut, fidélité) et une page par article : idées clés, 5 angles, 5 posts, calendrier, notes de chaque tour.


3 · HARNAIS
Pose-moi 7 questions (mes réseaux et mon public, mon ton avec 3 posts de référence, formats qui marchent, sujets interdits, rythme, seuil de fidélité, qui valide), puis écris CLAUDE.md (jamais de publication, jamais de chiffre ou de citation inventés, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.


4 · 6 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
extracteur (sonnet) : idées clés et citations · stratege (opus) : 5 angles · redacteur (sonnet) : les 5 posts · adaptateur (sonnet) : format par réseau · verificateur (sonnet) : fidélité à la source, sans réécrire · planificateur (haiku) : calendrier et visuels. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Pour chaque article : extracteur, stratege, puis je valide les angles. redacteur écrit, adaptateur ajuste, verificateur compare à l’article : un écart, retour avec les corrections, 3 tours maximum, puis les posts me reviennent avec leurs notes. Ensuite planificateur. Je relis et je publie moi-même.


6 · TEST
Fais un tour à blanc avec un article fictif, montre les angles, les notes de fidélité, le calendrier et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

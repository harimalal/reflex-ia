# Prompt de démarrage (à coller dans Claude Code, dans le dossier du kit)

```
Tu vas mettre en place mon système « Réunions ». Dans ce dossier se trouvent déjà : .claude/agents/ (8 sous-agents), .claude/skills/reunions/SKILL.md, CLAUDE.md.modele et learnings.md.

Voici mon formulaire rempli :
<<< COLLEZ ICI LE FORMULAIRE REMPLI >>>

Étapes, une par une, en attendant mon accord à chaque fois :
1. Lis CLAUDE.md.modele et remplace chaque {{...}} par mes réponses. Montre-moi le CLAUDE.md obtenu avant de l'enregistrer. Si une réponse manque, pose-moi la question au lieu d'inventer.
2. Vérifie avec /mcp que Notion, Gmail et Google Agenda sont connectés. S'il manque Notion : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp pour l'authentifier. Dis-moi ce qui manque et comment le brancher.
3. Crée dans Notion les 2 bases décrites dans CLAUDE.md (Réunions et Actions). Montre-moi leur structure avant de créer.
4. Dis-moi le nom exact de l'outil qui permet d'ENVOYER un e-mail (visible dans /mcp), pour que je l'interdise dans /permissions. Tu ne dois jamais l'utiliser.
5. Fais un test à blanc avec le fichier entrees/exemple-transcript.txt : lance /reunions apres entrees/exemple-transcript.txt, montre chaque résultat, puis attends mon feu vert.
Termine par la liste de ce qui reste à régler.
```

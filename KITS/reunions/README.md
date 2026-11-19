# Kit « Réunions » : de la discussion aux actions suivies

Ce kit vous permet de monter, seul·e, un système qui transforme le texte d'une réunion en compte rendu fidèle, en actions suivies et en relances, avec Claude Code. Rien n'est envoyé sans vous : vous relisez et vous envoyez.

> **État honnête** : la structure des fichiers suit la documentation officielle (sous-agents, skills, MCP). Le kit n'a **pas encore été testé de bout en bout sur un compte réel** : faites d'abord le test à blanc (étape 6) et notez les écarts.

## 1. Ce qu'il vous faut
| Besoin | Détail | Coût |
|---|---|---|
| Claude Code | Inclus dans les forfaits payants Claude (Pro, Max…) ou utilisable avec une clé API | Voir « Coûts » |
| Notion | Compte gratuit suffisant | 0 € |
| Gmail et Google Agenda | Comptes Google existants | 0 € |
| Le texte de vos réunions | Transcription de votre outil de visio ou vos notes (fichier .txt/.vtt, ou texte collé) | selon votre outil |
| Un dossier sur votre ordinateur | Le dossier du kit | 0 € |
Le système ne se connecte **pas** à Zoom, Teams ou Meet : c'est vous qui fournissez le texte.

## 2. Coûts (à vérifier sur les pages officielles)
- **Abonnement** : Claude Code est inclus dans les forfaits payants ; vos traitements consomment la limite de votre forfait (session de 5 heures et limite hebdomadaire). Les tarifs des forfaits changent : voir la page officielle claude.com/pricing.
- **Clé API (alternative)** : vous payez à la consommation. Tarifs relevés à la date du kit (par million de tokens) : Haiku 5.5 : 0,10 $ en entrée / 0,50 $ en sortie ; Sonnet 5.5 : 2 $ / 10 $ ; Opus 5.5 : 4 $ / 20 $. 
- **Ordre de grandeur (estimation, non mesurée)** : une réunion d'une heure ≈ 10 000 mots ≈ 15 000 tokens. Les agents Sonnet la lisent ~4 fois : ≈ 60 000 tokens en entrée + ≈ 5 000 en sortie ≈ **0,15 à 0,20 $ par réunion** à tarif API. L'analyste (Opus) ne tourne qu'une fois par mois. Mesurez le vôtre avec la commande `/cost` après le test à blanc.
- Pour réduire : les agents simples sont déjà sur Haiku ; ne lancez l'analyste qu'une fois par mois.

## 3. Installation en 5 étapes
1. **Installer Claude Code** (instructions officielles : code.claude.com/docs), puis ouvrir un terminal dans le dossier du kit et lancer `claude`.
2. **Remplir le formulaire** `00-formulaire.md` (5 minutes).
3. **Coller le prompt de démarrage** `01-prompt-demarrage.md` avec votre formulaire. Claude génère votre `CLAUDE.md`, vérifie les connexions et crée les bases Notion, en demandant votre accord à chaque étape.
4. **Brancher les outils** avec la commande `/mcp` : Notion (`claude mcp add --transport http notion https://mcp.notion.com/mcp`, puis authentification dans `/mcp`), Gmail et Google Agenda (connecteurs claude.ai ; s'ils n'apparaissent pas, voir « Dépannage »).
5. **Interdire l'envoi d'e-mail** : dans `/mcp`, repérez l'outil qui envoie un e-mail, puis dans `/permissions` ajoutez-le en « refusé ». C'est la protection la plus sûre : même par erreur, rien ne peut partir.

## 4. Utiliser le système au quotidien
Dans Claude Code, tapez :
- `/reunions avant` : prépare l'ordre du jour d'une réunion à venir ;
- `/reunions après entrees/ma-reunion.txt` : traite le texte d'une réunion (compte rendu, actions, brouillon d'e-mail) ;
- `/reunions suivi` : prépare les relances des actions en retard ;
- `/reunions bilan` : bilan du mois (une fois par mois).
Vous validez à chaque point : le compte rendu avant d'enregistrer les actions, les rappels d'agenda avant leur création, chaque brouillon avant envoi.

## 5. Test à blanc (obligatoire avant le vrai usage)
Lancez `/reunions après entrees/exemple-transcript.txt`. Résultat attendu :
- 4 actions trouvées : maquette page contact (Camille, jeudi), relancer le client (Karim, demain), devis Atelier Nova (Karim, vendredi), photos de la page équipe (**responsable et échéance « à confirmer »**) ;
- 1 décision : mise en ligne repoussée à la semaine prochaine, après validation des textes ;
- « on verra » n'est **pas** transformé en action ;
- un brouillon d'e-mail dans Gmail, **rien d'envoyé** ;
- le vérificateur rend « FIDÈLE ET COMPLET » (ou liste ≤ 5 corrections).
Si un de ces points manque, voir « Dépannage ».

## 6. Les 3 façons de l'utiliser (à vérifier selon votre compte)
| Mode | Pour qui | Ce qui change |
|---|---|---|
| **Claude Code** (terminal, application ou extension d'éditeur) | Vous voulez tout le système avec sous-agents | Ce kit est conçu pour ce mode : `.claude/agents/` et `.claude/skills/` |
| **Claude (chat) avec Skills** | Vous préférez le chat | Le skill `reunions` peut être importé (dossier zippé) ; pas de sous-agents : le skill fait les étapes à la suite. Disponibilité selon forfait : à vérifier |
| **Cowork** | Vous voulez un assistant dans l'application bureau | Mêmes skills ; sous-agents et connecteurs selon ce que Cowork propose : à vérifier |
Dans tous les cas, `CLAUDE.md` (ou les instructions du projet) porte vos règles.

## 7. Ce que vous pouvez régler
Tout se règle dans `CLAUDE.md` : longueur du compte rendu, nombre d'actions, ton, délai et nombre de relances, sujets interdits. Pour changer le comportement d'un agent, modifiez son fichier dans `.claude/agents/` (le texte après les `---`). Pour changer un modèle : ligne `model:` (`haiku`, `sonnet` ou `opus`).

## 8. Dépannage
| Problème | Piste |
|---|---|
| Gmail ou Agenda absents de `/mcp` | Connecteurs à activer dans les paramètres claude.ai (Connecteurs), puis relancer Claude Code ; sinon le système marche sans : il vous donne le brouillon en texte |
| Notion refuse de se connecter | Relancer `/mcp` et refaire l'authentification ; vérifier que la page Notion est partagée avec l'intégration |
| Une action reçoit un responsable inventé | Renforcer la règle dans `CLAUDE.md` ; ajouter la correction dans `learnings.md` ; garder le vérificateur actif |
| Compte rendu trop long | Baisser la longueur dans `CLAUDE.md` |
| Trop de sessions consommées | Vérifier `/cost` ; traiter une réunion à la fois ; garder Haiku pour les agents simples |
| Le skill n'apparaît pas | Vérifier que le fichier est bien `.claude/skills/reunions/SKILL.md` ; relancer Claude Code |

## 9. Limites et prudence
- Le résultat dépend de la qualité du texte de départ.
- Les actions « à confirmer » doivent être complétées par vous.
- **Confidentialité** : faites connaître aux participants que la réunion est transcrite ; ne mettez pas de sujets sensibles dans le texte traité si vous ne le souhaitez pas. Ce kit n'est pas un avis juridique.
- Vérifiez toujours un compte rendu avant de l'envoyer.

## 10. Sources officielles utilisées
- Sous-agents : code.claude.com/docs/en/sub-agents
- Skills : code.claude.com/docs/en/skills
- Plans et tarifs : claude.com/pricing et support.claude.com (Claude Code avec les forfaits)

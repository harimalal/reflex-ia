# Prompt à coller dans Claude Code : Système IA gestion des réclamations (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de gestion des réclamations clients pour ma boutique en ligne : de l’e-mail reçu à la réponse relue par moi, avec un tri par gravité, des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun e-mail ne part sans moi.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Drive, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail ou Drive n’apparaissent pas, dis-le-moi et propose une alternative. Explique-moi comment créer le label Gmail « réclamations » et un dossier Drive « Commandes » où je dépose l’export CSV de ma boutique. Teste chaque connexion : lis 3 mails du label, lis le CSV, lis une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Réclamations : client, commande, motif, gravité (simple, à surveiller, sensible), statut (reçue, brouillon prêt, envoyée, résolue), geste proposé, lien du mail, date
• Dossiers sensibles : réclamation, chronologie, ce qui a été promis, options, décision


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mon barème de gestes (remboursement, remplacement, remise, plafonds), mes délais de livraison annoncés, ma politique de retour, ce que je considère comme sensible (menace d’avis, litige, ton agressif, montant élevé), le ton de mes réponses, mes modèles de réponse courants, ce qui revient le plus. Puis écris CLAUDE.md (barème, règles : jamais d’envoi, jamais de promesse hors barème, rien d’inventé, « à confirmer » sinon) et learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• lecteur (haiku) : lit la réclamation du label, retrouve la commande dans le CSV, extrait motif, produit, ton et montant, crée la fiche dans Réclamations. Outils : Gmail (lecture), Drive (lecture), Notion.

• classeur-gravite (sonnet) : classe en simple, à surveiller ou sensible, avec la raison en une phrase, selon les définitions de CLAUDE.md. Outils : Notion.

• repondeur-courant (haiku) : réponse type personnalisée, en brouillon Gmail, pour les cas simples ; crée le rappel de suivi à J+3. Outils : Gmail (brouillons), Agenda, Notion.

• negociateur (sonnet) : propose un geste dans le barème, jamais au-dessus, et rédige le brouillon ; crée le rappel de suivi à J+3. Outils : Gmail (brouillons), Agenda, Notion.

• preparateur-dossier (sonnet) : pour un cas sensible, écrit un dossier d’une page (chronologie, ce qui a été promis, options) dans Dossiers sensibles ; n’écrit aucune réponse. Outils : Gmail (lecture), Notion.

• controleur (sonnet) : relit chaque brouillon : ton, faits de la commande, promesse hors barème. Hors barème : renvoie le cas chez moi. Lecture seule.

• analyste (opus) : chaque mois, lit les réclamations résolues, repère les causes qui reviennent, propose 3 règles et un rapport. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un e-mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Une réclamation arrive dans le label : lecteur crée la fiche, classeur-gravite la classe.
2. Simple : repondeur-courant. À surveiller : negociateur. Sensible : preparateur-dossier, SANS réponse automatique, et JE DÉCIDE.
3. controleur relit chaque brouillon. Dans le barème : JE RELIS ET J’ENVOIE moi-même. Hors barème : le cas repart chez moi (2 tours max).
4. Rappel à J+3 dans Agenda : le client est-il satisfait ? Sinon, la fiche repasse à surveiller.


ÉTAPE 6 · BOUCLE
Chaque mois, analyste lit les motifs et les causes qui reviennent (transporteur, produit, description), propose 3 règles et un rapport ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 3 faux e-mails : un colis en retard, un produit défectueux, une menace d’avis 1 étoile. Montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un e-mail. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

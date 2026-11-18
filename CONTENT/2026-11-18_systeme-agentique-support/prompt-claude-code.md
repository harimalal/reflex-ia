# Prompt à coller dans Claude Code : Système IA support client (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de support client : il traite tout ce qui arrive d’un coup, avec le même processus du premier au dernier ticket, et rend un poste de pilotage (Slack, Notion, brouillons Gmail). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun e-mail ne part sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Gmail, Notion, Slack et, si les données de mes clients sont dans Supabase, Supabase. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Si Slack n’est pas disponible (droits, plan), remplace-le par une page Notion « À décider ». Pour Supabase, aide-moi à créer un rôle Postgres en lecture seule, limité aux tables nécessaires : jamais d’écriture. Explique-moi comment créer le label Gmail « support ». Teste chaque connexion : lis 3 mails du label, une page Notion, le canal Slack #support, et une lecture sur le compte d’un client test.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Tickets : client, canal, sujet, niveau (1, 2 ou 3), statut (reçu, réponse prête, à décider, résolu), réponse proposée, diagnostic, lien du mail, lien Slack, date. Ajoute une vue Tableau groupée par statut.
• Base de savoir : article, produit, dernière mise à jour


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mon produit et ses limites connues, ce qui relève du niveau 1, du niveau 2 et du niveau 3, mes règles (remboursements, délais, gestes, plafonds), le ton de mes réponses, mes modèles de réponse, qui reçoit les escalades, mes horaires. Puis écris CLAUDE.md (règles : jamais d’envoi, jamais de promesse hors règles, rien d’inventé, « à confirmer » sinon) et learnings.md vide. Rappelle-moi que les données clients relèvent du RGPD : accès et droits sont à cadrer par moi. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• routeur (sonnet) : lit chaque ticket du label, crée la fiche dans Tickets et choisit un seul niveau : 1 (réponse type), 2 (diagnostic du compte) ou 3 (cas sensible), selon CLAUDE.md. Outils : Gmail (lecture), Notion.

• repondeur-n1 (haiku) : rédige une réponse type personnalisée à partir de la base de savoir, en brouillon Gmail. Outils : Gmail (brouillons), Notion.

• enqueteur-n2 (sonnet) : lit le compte du client (lecture seule), établit la cause probable, rédige le diagnostic et le brouillon de réponse. Outils : Supabase (lecture seule), Gmail (brouillons), Notion.

• preparateur-escalade (sonnet) : pour un cas sensible, écrit un résumé (contexte, historique, 2 ou 3 options) et le poste dans Slack ; n’écrit aucune réponse. Outils : Slack, Notion.

• controleur (sonnet) : relit chaque brouillon : faits du compte, ton, promesse hors règles. Hors règles : le cas remonte dans Slack. Lecture seule.

• analyste (opus) : chaque mois, lit les tickets résolus, repère les questions qui reviennent, propose 3 articles pour la base de savoir et un rapport. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un e-mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Tu traites TOUS les tickets du label d’un coup, avec exactement le même processus du premier au dernier : routeur crée la fiche et choisit le niveau.
2. Niveau 1 : repondeur-n1. Niveau 2 : enqueteur-n2. Niveau 3 : preparateur-escalade poste le résumé dans Slack, SANS réponse, et JE DÉCIDE.
3. controleur relit chaque brouillon. Dans les règles : JE RELIS ET J’ENVOIE moi-même. Hors règles : le cas remonte dans Slack et JE DÉCIDE.
4. À la fin du traitement, tu mets à jour le tableau Notion (statuts) pour que je voie ce qui est prêt, ce qui est à décider et ce qui est résolu.


ÉTAPE 6 · BOUCLE
Chaque mois, analyste lit les tickets résolus, propose 3 articles et un rapport ; après mon accord, ils vont dans la base de savoir et learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 5 faux tickets : un mot de passe oublié, une facture en double, un bug d’export, une menace de résiliation, une demande de remboursement hors règles. Montre chaque livrable, le fil Slack et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un e-mail et que l’Enquêteur ne peut rien écrire dans la base. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

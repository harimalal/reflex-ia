# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA d’onboarding client : de la signature du devis au kick-off planifié, avec des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun mail ne part sans moi.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Drive, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail ou Drive n’apparaissent pas, dis-le-moi et propose une alternative. Explique-moi comment créer le label Gmail « signés » (devis signés reçus en pièce jointe) et un dossier Drive « Clients ». Teste chaque connexion : lis 3 mails du label, liste le dossier Drive, lis une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Clients : nom, contact, prestation, montant, date de signature, statut (signé, accueil envoyé, brief reçu, brief complet, kick-off planifié, mission lancée), lien Drive
• Missions : client, objectifs, périmètre, planning, jalons, statut


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : ma prestation type, mes délais de réponse, le brief que je demande à chaque client (questions, accès, fichiers), le ton de mes mails, la durée d’un kick-off, ce qui bloque le plus souvent un démarrage. Puis écris CLAUDE.md (modèle de brief, éléments obligatoires, règles : jamais d’envoi, rien d’inventé, « à confirmer » sinon) et learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• preparateur-dossier (haiku) : lit le devis signé du label « signés », crée la fiche dans Clients et le dossier Drive du client avec ses sous-dossiers. Outils : Gmail (lecture), Drive, Notion.

• redacteur-accueil (sonnet) : écrit le mail de bienvenue avec les questions du brief, en brouillon Gmail. Outils : Gmail (brouillons), Notion.

• planificateur (haiku) : lit mon Agenda et propose 3 créneaux de kick-off ; après mon accord, crée le kick-off et les jalons. Outils : Agenda, Notion.

• verificateur-brief (sonnet) : compare les réponses du client aux éléments obligatoires et liste ce qui manque. Lecture seule.

• relanceur (haiku) : rédige une relance en brouillon pour les éléments manquants, 2 au maximum. Outils : Gmail (brouillons), Notion.

• synthetiseur-kickoff (sonnet) : écrit la fiche de cadrage d’une page (objectifs, périmètre, planning) dans Missions. Outils : Notion.

• analyste (opus) : chaque mois, lit les retards et les éléments souvent manquants, propose 3 règles d’onboarding. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Devis signé reçu : preparateur-dossier crée la fiche et le dossier.
2. redacteur-accueil écrit le mail, planificateur propose 3 créneaux ; JE RELIS ET J’ENVOIE moi-même.
3. Le client répond : verificateur-brief contrôle. Brief complet : suite. Incomplet : relanceur prépare un brouillon, JE L’ENVOIE, et le brief repasse au contrôle (2 relances maximum).
4. synthetiseur-kickoff écrit la fiche de cadrage ; JE VALIDE (sinon retour, 2 tours max) ; la mission est lancée et les jalons créés dans Agenda.


ÉTAPE 6 · BOUCLE
Chaque mois, analyste lit les délais de démarrage et les éléments souvent manquants, propose 3 règles d’onboarding ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux devis signé et un brief incomplet, montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

# Prompt à coller dans Claude Code : Système IA pilotage d’agence (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de pilotage de projets d’agence : il passe en revue TOUS mes projets d’un coup, avec le même processus du premier au dernier, et rend un poste de pilotage Notion (portefeuille, alertes, brouillons). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé à un client sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion, Gmail et Google Agenda. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Gmail et Agenda : lecture seule, et brouillons pour Gmail ; aucun envoi. Explique-moi comment créer le label Gmail « projets ». Teste chaque connexion : lis 3 mails du label, une page Notion et les événements de la semaine dans l’Agenda.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Projets : client, statut (vert, orange, rouge), avancement en %, budget vendu, budget consommé, prochain jalon, responsable, lien du dossier. Ajoute une vue Tableau et une vue groupée par statut.
• Comptes rendus : projet, date, décisions, actions, responsable


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mes projets en cours et leurs clients, les jalons types, mes seuils d’alerte (budget consommé par rapport à l’avancement, retard de jalon, retour client en attente), le jour du point client, le ton de mes relances, qui valide quoi, mon outil de suivi du temps. Puis écris CLAUDE.md (seuils, jamais d’envoi, jamais de promesse de délai ou de prix au client, « à confirmer » sinon) et learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• chef-de-projet (opus) : le hub. Pour chaque projet, envoie une mission à chaque satellite, relit leurs rapports, tranche ce qui est vert, orange ou rouge et ouvre une alerte quand un seuil est dépassé. Outils : Notion.

• planificateur (sonnet) : vérifie jalons et charge avec l’Agenda et propose un replanning. Outils : Google Agenda (lecture), Notion.

• gardien (sonnet) : compare budget consommé, avancement et délais aux seuils de CLAUDE.md ; résume le risque avec 2 ou 3 options. Outils : Notion.

• relanceur (haiku) : repère les retards et les pièces manquantes, rédige les relances en brouillon Gmail. Outils : Gmail (lecture, brouillons), Notion.

• rapporteur (sonnet) : prépare chaque semaine le point client en brouillon : avancement, risques, prochaines étapes. Outils : Gmail (brouillons), Notion.

• scribe (sonnet) : transforme décisions et échanges en comptes rendus dans Notion. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un e-mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Tu passes en revue TOUS mes projets d’un coup, avec exactement le même processus du premier au dernier : chef-de-projet collecte projets, agenda et mails, puis envoie une mission à chaque satellite.
2. gardien compare aux seuils. Seuil dépassé : alerte dans Notion avec le résumé et les options, et JE DÉCIDE. Après ma décision, planificateur met à jour les jalons.
3. relanceur et rapporteur préparent leurs brouillons ; scribe écrit les comptes rendus.
4. JE RELIS ET J’ENVOIE moi-même. Le portefeuille Notion est mis à jour pour que je voie en un coup d’œil les verts, les oranges et les rouges.


ÉTAPE 6 · BOUCLE
Quand je corrige une alerte ou un brouillon, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Propose-moi comment lancer le passage en revue (chaque lundi, ou à la demande, ou /loop). Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 3 projets fictifs : un vert, un orange, un rouge. Montre le portefeuille, l’alerte du rouge avec ses options, les brouillons de relance et de point client, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un e-mail et qu’aucune promesse de délai ou de prix ne figure dans un brouillon. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

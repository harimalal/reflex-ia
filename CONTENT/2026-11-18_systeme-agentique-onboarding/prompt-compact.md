# Prompt compact (affiché sur la slide)

```
Tu es mon chef d’orchestre. Mets en place mon système IA d’onboarding client : de la signature du devis au kick-off planifié. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun mail.


1 · OUTILS
Avec /mcp, vérifie Gmail, Google Drive, Google Agenda et Notion. Notion manquant : claude mcp add --transport http notion https://mcp.notion.com/mcp puis /mcp. Gmail ou Drive absents : dis-le-moi. Teste chaque connexion.


2 · NOTION
Crée 2 bases : Clients (nom, contact, prestation, montant, date de signature, statut, lien Drive) et Missions (client, objectifs, périmètre, planning, jalons, statut).


3 · HARNAIS
Pose-moi 6 questions (prestation type, délais, brief demandé au client, ton, durée du kick-off, ce qui bloque un démarrage), puis écris CLAUDE.md (modèle de brief, éléments obligatoires, jamais d’envoi) et un learnings.md vide. Montre-les-moi avant.


4 · 7 SOUS-AGENTS dans .claude/agents/ (name, description, tools, model)
preparateur-dossier (haiku) : fiche Notion + dossier Drive · redacteur-accueil (sonnet) : mail de bienvenue + questions du brief · planificateur (haiku) : 3 créneaux de kick-off, puis jalons · verificateur-brief (sonnet) : éléments manquants, lecture seule · relanceur (haiku) : relances en brouillon, 2 max · synthetiseur-kickoff (sonnet) : fiche de cadrage d’une page · analyste (opus) : 3 règles par mois. Tous lisent CLAUDE.md et learnings.md.


5 · ORCHESTRATION
Devis signé : preparateur-dossier. Puis redacteur-accueil et planificateur ; j’envoie moi-même. Le client répond : verificateur-brief. Incomplet : relanceur prépare un brouillon, j’envoie, retour au contrôle (2 relances max). Complet : synthetiseur-kickoff, je valide (sinon retour, 2 tours max), jalons dans Agenda. Chaque mois : analyste, règles après mon accord.


6 · TEST
Fais un tour à blanc avec un faux devis signé et un brief incomplet, montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.
```

Version détaillée en 3 parties : prompt-claude-code.md

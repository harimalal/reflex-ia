# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de réunions : de la discussion aux actions suivies, avec des sous-agents, des décisions et une boucle de suivi. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun mail ne part sans moi.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour le transcript, dis-moi comment te le fournir : je colle le texte, ou je dépose un fichier .txt ou .vtt dans le dossier du projet (il vient de mon outil de visio ou de mes notes). Teste chaque connexion : lis un événement de mon Agenda, une page Notion et crée un brouillon Gmail de test.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Réunions : titre, date, participants, ordre du jour, compte rendu, décisions, statut (préparée, tenue, compte rendu validé)
• Actions : action, réunion, responsable, échéance, statut (ouverte, faite, en retard, clôturée), nombre de relances, à confirmer (oui ou non)


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mes types de réunions (équipe, client, comité), les participants et leurs rôles, la longueur voulue du compte rendu, le nombre maximum d’actions par réunion, le ton des e-mails, mes règles de relance. Puis écris CLAUDE.md (rôles, format du compte rendu, règles : une action = un responsable + une échéance, rien d’inventé, « à confirmer » sinon, jamais d’envoi) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• preparateur (haiku) : avant la réunion, lit l’événement Agenda et les actions ouvertes de Notion, prépare l’ordre du jour et les points en suspens. Outils : Agenda, Notion.

• synthetiseur (sonnet) : lit le transcript ou mes notes, en tire les décisions et les points ouverts. Outils : Notion.

• extracteur (sonnet) : liste chaque action (quoi, qui, pour quand) et marque « à confirmer » si le responsable ou l’échéance manque. Outils : Notion.

• redacteur (sonnet) : rédige le compte rendu d’une page et l’e-mail de suivi aux participants, en brouillon Gmail. Outils : Gmail (brouillons), Notion.

• verificateur (sonnet) : relit le transcript et vérifie que chaque décision et chaque action y figure, rien d’inventé. Lecture seule.

• planificateur (haiku) : crée dans Agenda les rappels d’échéance (la veille) et le prochain point, après mon accord. Outils : Agenda, Notion.

• relanceur (haiku) : à chaque échéance, lit les statuts, prépare un brouillon de relance pour les actions en retard (2 au maximum). Outils : Gmail (brouillons), Notion.

• analyste (opus) : chaque mois, mesure les actions faites à temps, cherche pourquoi (trop d’actions, responsable flou) et propose 3 règles de réunion. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Avant : preparateur lit l’Agenda et les actions ouvertes, prépare l’ordre du jour.
2. Pendant : je mène la réunion et je dépose le transcript ou mes notes.
3. Après, dans l’heure : synthetiseur, extracteur et redacteur travaillent à la suite et rangent tout dans Notion.
4. verificateur contrôle : décision ou action absente du transcript, responsable ou échéance manquant : retour à l’agent concerné, 2 tours maximum.
5. JE VALIDE puis J’ENVOIE l’e-mail moi-même ; planificateur crée les rappels Agenda.
6. À chaque échéance, relanceur lit le statut : fait, il clôture ; en retard, brouillon de relance (2 maximum), puis l’action revient à la réunion suivante.


ÉTAPE 6 · BOUCLE
Chaque mois, analyste mesure les actions faites à temps et propose 3 règles de réunion ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer la préparation (la veille de chaque réunion) et le suivi des échéances : /loop ou tâche planifiée. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux transcript de 15 lignes (3 décisions, 4 actions dont une sans échéance), montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

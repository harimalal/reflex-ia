# Prompt à coller dans Claude Code : Système IA webinaire (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de webinaire : il suit le webinaire de bout en bout (avant, pendant, après), avec le même processus du premier jour au dernier, et rend un tableau Notion (étapes, questions, bilan). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé sans moi : tu proposes, je décide. C’est moi qui anime le live.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion, Gmail, Google Agenda et Google Drive. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Gmail : lecture et brouillons, aucun envoi. Aide-moi à placer l’export des inscrits et du chat de mon outil de webinaire dans un dossier Drive (je te dirai quel outil j’utilise). Teste chaque connexion : un événement test dans l’Agenda, un brouillon test, une page Notion, un fichier du dossier Drive.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Webinaires : titre, date, statut (en préparation, prêt, terminé), inscrits, présents, questions, lien du replay. Ajoute une vue Tableau.
• Questions : question, qui l’a posée, statut (à traiter, réponse proposée, traité), réponse proposée


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : le sujet et le public, la date et la durée, mon outil de webinaire et ce qu’il peut exporter, mon ton, le calendrier des rappels (par exemple J-14, J-7, J-1, le jour même), les promesses interdites (offre, prix, garanties), qui valide les envois. Puis écris CLAUDE.md (jamais d’envoi, jamais de promesse hors règles, rien d’inventé) et learnings.md vide. Rappelle-moi que la liste des inscrits contient des données personnelles : consentement et droits à cadrer par moi. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• planificateur (sonnet) : construit le rétro-planning à partir de la date et crée les jalons dans l’Agenda. Outils : Google Agenda, Notion.

• redacteur (sonnet) : rédige la page d’inscription et les mails de rappel dans mon ton, en brouillon Gmail. Outils : Gmail (brouillons), Drive, Notion.

• controleur (haiku) : relit tout avant mon feu vert : dates, fuseau, liens, promesses hors règles. Lecture seule.

• scribe (sonnet) : après le live, lit l’export du chat et la transcription fournis, liste les questions et les points clés dans Notion. Outils : Drive (lecture), Notion.

• relanceur (haiku) : prépare les brouillons pour les présents (merci, replay) et les absents (replay), avec les liens fournis. Outils : Gmail (brouillons), Drive.

• analyste (opus) : chiffre le webinaire (inscrits, présents, questions) et propose des leçons pour le prochain. Outils : Notion, Drive (lecture).

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un e-mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. AVANT : planificateur crée le rétro-planning, redacteur écrit la page et les mails, controleur relit. JE VALIDE ET J’ENVOIE moi-même.
2. PENDANT : J’ANIME. Après le live, scribe lit l’export du chat et classe les questions dans Notion.
3. APRÈS : relanceur prépare les brouillons, analyste chiffre le bilan. JE RELIS ET J’ENVOIE moi-même.
4. À chaque phase, tu mets à jour le tableau Notion pour que je voie ce qui est fait, ce qui reste et ce qui m’attend.


ÉTAPE 6 · BOUCLE
Après chaque webinaire, propose des lignes pour learnings.md (heure, durée, taux de présence, questions fréquentes) ; après mon accord, tu les ajoutes. Tous les agents la liront. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux webinaire et 10 faux inscrits. Montre le rétro-planning, la page et les mails, les brouillons de relance, les questions classées et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un e-mail et qu’aucune promesse hors règles ne figure dans un brouillon. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

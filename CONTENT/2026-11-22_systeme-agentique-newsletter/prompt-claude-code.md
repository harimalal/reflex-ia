# Prompt à coller dans Claude Code : Système IA newsletter hebdomadaire (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de newsletter hebdomadaire : chaque semaine, il applique le même processus du premier au dernier numéro, et rend un poste de pilotage Notion (tableau des numéros, vérification, newsletter prête à envoyer). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion et Gmail. La recherche web est intégrée à Claude Code. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Aide-moi à déposer dans Notion mes idées de la semaine et mes anciens numéros. Teste chaque connexion : lis une page Notion, fais une recherche web, crée un brouillon Gmail.


ÉTAPE 2 · NOTION
Crée la base Numéros : titre, jour d’envoi, sujet, statut (angle à valider, en rédaction, prêt à relire, envoyé), vérification, lien. Ajoute une vue Tableau. Chaque numéro a sa page : angle, texte, objets au choix, notes de chaque tour.


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mon public, ma promesse et mon ton, la structure d’un numéro, les sources à suivre, la longueur visée, le jour d’envoi, qui valide quoi. Puis écris CLAUDE.md (jamais d’envoi, jamais de fait sans source, liens tous testés, un seul appel à l’action) et learnings.md vide. Rappelle-moi que le contenu publié est de ma responsabilité. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• veilleur (sonnet) : parcourt mes sources et l’actualité du métier, garde les sujets utiles avec leur lien. Outils : recherche web, Notion.

• editeur (opus) : choisit l’angle du numéro et propose le plan d’après mes idées, mes anciens numéros et la veille. Outils : Notion.

• redacteur (sonnet) : écrit le numéro d’après le plan validé et mon ton ; n’invente aucun fait. Outils : Notion.

• correcteur (sonnet) : corrige style, ton et langue sans changer le fond, et garde ma voix. Outils : Notion.

• verificateur (sonnet) : contrôle chaque fait et chaque lien, donne 3 corrections au plus, sans réécrire. Lecture seule, recherche web.

• assembleur (haiku) : met en forme le numéro, propose 3 objets de mail et prépare un brouillon. Outils : Notion, Gmail (brouillons seulement).

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Chaque semaine, exactement le même processus : veilleur, puis editeur. L’angle et le plan arrivent dans Notion et JE VALIDE.
2. redacteur écrit, correcteur polit, verificateur contrôle faits et liens. Une erreur : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, le numéro me revient avec ses notes et JE DÉCIDE.
3. Prête : assembleur met en forme, propose 3 objets et prépare un brouillon Gmail.
4. JE RELIS ET J’ENVOIE moi-même.


ÉTAPE 6 · BOUCLE
Quand je corrige un numéro ou que mes lecteurs réagissent, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un numéro fictif. Montre l’angle, le texte de chaque tour, les notes de vérification, les 3 objets, le brouillon et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer et qu’aucun fait n’est resté sans source. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

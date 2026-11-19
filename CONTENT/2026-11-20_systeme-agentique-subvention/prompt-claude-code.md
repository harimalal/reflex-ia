# Prompt à coller dans Claude Code : Système IA dossier de subvention (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de dossiers de subvention : pour chaque appel à projets, il applique le même processus du premier au dernier, et rend un poste de pilotage Notion (tableau des dossiers, conformité, checklist des pièces). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est déposé sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion et Google Drive. La recherche web est intégrée à Claude Code. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Aide-moi à placer l’appel à projets (PDF), les statuts, les comptes et les devis dans un dossier Drive. Teste chaque connexion : lis un fichier du dossier, une page Notion, fais une recherche web.


ÉTAPE 2 · NOTION
Crée la base Dossiers : appel à projets, financeur, échéance, statut (plan à valider, en rédaction, prêt à relire, déposé), conformité, lien. Ajoute une vue Tableau. Chaque dossier a sa page : plan, texte, budget, checklist des pièces, notes de chaque tour.


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mon association et son projet, les financeurs visés, les montants et cofinancements, mon ton, les pièces disponibles, le seuil de conformité par critère (8/10 par défaut), qui valide quoi. Puis écris CLAUDE.md (grille de conformité reprenant les critères de l’appel, 3 tours maximum, jamais de dépôt, jamais de chiffre sans source ou sans pièce, aucune promesse d’obtention) et learnings.md vide. Rappelle-moi que les pièces officielles et les données de l’association sont à vérifier par moi. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• analyste (opus) : lit l’appel à projets, en tire les critères, les pièces demandées, les dates et le plafond. Outils : Drive (lecture), Notion.

• chercheur (sonnet) : réunit des données de contexte (chiffres, études) avec leur source. Outils : recherche web, Notion.

• redacteur (sonnet) : rédige les sections du dossier d’après le plan validé et mon ton ; n’invente aucun chiffre. Outils : Notion.

• budgetiste (sonnet) : construit le budget prévisionnel d’après mes pièces et vérifie qu’il colle avec le texte. Outils : Drive (lecture), Notion.

• verificateur (sonnet) : compare le dossier aux critères, note chaque critère sur 10 et donne 3 corrections au plus, sans réécrire. Lecture seule.

• assembleur (haiku) : établit la checklist des pièces (présentes, à fournir) et prépare l’export. Outils : Drive (lecture), Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de déposer.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Pour chaque appel à projets, exactement le même processus : analyste, puis chercheur. Le plan arrive dans Notion et JE VALIDE.
2. redacteur et budgetiste écrivent, verificateur contrôle. Un critère sous le seuil : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans conformité, le dossier me revient avec ses notes et JE DÉCIDE.
3. Conforme : assembleur établit la checklist des pièces et met Notion à jour.
4. JE RELIS ET JE DÉPOSE moi-même.


ÉTAPE 6 · BOUCLE
Quand je corrige un dossier ou qu’un financeur répond, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucun dépôt automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux appel à projets. Montre le plan, les notes de conformité de chaque tour, le budget, la checklist et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut déposer et qu’aucun chiffre n’est resté sans source. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

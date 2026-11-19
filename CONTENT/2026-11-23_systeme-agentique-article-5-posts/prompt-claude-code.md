# Prompt à coller dans Claude Code : Système IA 1 article = 5 posts (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA « 1 article = 5 posts » : pour chaque article, il applique le même processus du premier au dernier, et rend un poste de pilotage Notion (tableau des articles, fidélité à la source, 5 posts avec leur calendrier). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est publié sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion et Google Drive. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Aide-moi à déposer dans Notion mes articles source et un échantillon de mes posts passés. Teste chaque connexion : lis une page Notion, un fichier du dossier Drive.


ÉTAPE 2 · NOTION
Crée la base Articles : titre, lien, statut (angles à valider, en rédaction, prêt à relire, publié), fidélité, lien. Ajoute une vue Tableau. Chaque article a sa page : idées clés, 5 angles, 5 posts, calendrier, notes de chaque tour.


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mes réseaux et mon public, mon ton avec 3 posts de référence, les formats qui marchent, les mots et sujets interdits, le rythme de publication, le seuil de fidélité à la source, qui valide quoi. Puis écris CLAUDE.md (chaque idée vient de l’article, jamais de publication, jamais de chiffre ou de citation inventés, un seul message par post) et learnings.md vide. Rappelle-moi que l’article source est de ma propriété et que je suis responsable de ce que je publie. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• extracteur (sonnet) : lit l’article et en tire les idées clés, les chiffres et les citations exactes. Outils : Notion, Drive (lecture).

• stratege (opus) : choisit 5 angles différents et le réseau de chacun d’après mes posts passés. Outils : Notion.

• redacteur (sonnet) : écrit les 5 posts d’après les angles validés et mon ton ; n’invente rien. Outils : Notion.

• adaptateur (sonnet) : ajuste chaque post au format de son réseau (longueur, accroche, hashtags) sans changer le fond. Outils : Notion.

• verificateur (sonnet) : compare chaque post à l’article, signale tout ajout ou déformation, 3 corrections au plus, sans réécrire. Lecture seule.

• planificateur (haiku) : propose un calendrier de publication et une idée de visuel par post. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de publier.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Pour chaque article, exactement le même processus : extracteur, puis stratege. Les 5 angles arrivent dans Notion et JE VALIDE.
2. redacteur écrit, adaptateur ajuste, verificateur compare à l’article. Un écart : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, les posts me reviennent avec leurs notes et JE DÉCIDE.
3. Fidèle : planificateur propose le calendrier et les idées de visuels.
4. JE RELIS ET JE PUBLIE moi-même.


ÉTAPE 6 · BOUCLE
Quand je corrige un post ou qu’un post performe, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucune publication automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un article fictif. Montre les 5 angles, les posts de chaque tour, les notes de fidélité, le calendrier et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut publier et qu’aucune citation n’est inventée. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

# Prompt à coller dans Claude Code : Système IA article SEO (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA d’articles SEO : je lui donne une liste de mots-clés, il traite tout d’un coup avec le même processus du premier au dernier, et rend un poste de pilotage Notion (file d’articles, notes, articles prêts à relire). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est publié sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion et Unsplash. La recherche web est intégrée à Claude Code. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Unsplash n’apparaît pas, dis-le-moi : je choisirai les images moi-même, et je vérifierai leur licence. Teste chaque connexion : une recherche web, la lecture d’une page Notion, une recherche d’image.


ÉTAPE 2 · NOTION
Crée la base Articles : mot-clé, intention de recherche, statut (plan à valider, en rédaction, en relecture, prêt, publié), note sur 10, nombre de tours, lien de l’article, date. Ajoute une vue Tableau groupée par statut. Chaque article a sa page : plan, brouillon, fiche de preuves, notes de chaque tour.


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mon site et mes lecteurs, mon ton et mes mots interdits, la longueur visée, les intentions de recherche qui m’intéressent, les sources acceptées, le seuil de note (8/10 par défaut), les articles existants à relier. Puis écris CLAUDE.md : la grille de notation (intention couverte, faits sourcés, ton et voix, lisibilité, mots-clés naturels), 3 tours maximum, jamais de chiffre sans source, « à confirmer » sinon, aucune promesse de position dans Google, jamais de publication. Écris aussi learnings.md, vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• chercheur (sonnet) : pour un mot-clé, lit les pages qui se classent, relève l’intention, les questions posées et ce qui manque aux concurrents. Outils : recherche web, Notion.

• strategue (opus) : propose l’angle, le plan (titres et sous-titres), les questions à couvrir et les liens internes. Outils : Notion.

• redacteur (sonnet) : écrit le brouillon d’après le plan validé et mes règles de voix ; n’invente aucun chiffre. Outils : Notion.

• evaluateur (sonnet) : note le brouillon sur 10 d’après la grille de CLAUDE.md et donne 3 corrections au plus, précises ; il ne réécrit jamais. Outils : lecture seule.

• verificateur (sonnet) : vérifie chaque chiffre et chaque affirmation, ajoute la source ou marque « à confirmer ». Outils : recherche web, Notion.

• illustrateur (haiku) : choisit les images, écrit les légendes, le texte alternatif, le titre et la description méta. Outils : Unsplash, Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de publier.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Tu traites TOUTE ma liste de mots-clés d’un coup, avec exactement le même processus du premier au dernier : chercheur, puis strategue. Les plans arrivent dans Notion au statut « plan à valider » et JE VALIDE.
2. Plan validé : redacteur écrit, evaluateur note. Sous 8/10, le brouillon retourne au redacteur avec les corrections ; 3 tours au maximum. Au 3e tour sans 8/10, l’article me revient avec ses notes et JE DÉCIDE.
3. Note suffisante : verificateur puis illustrateur. Notion est mis à jour (statut, note, tours, fiche de preuves).
4. JE RELIS ET JE PUBLIE moi-même.


ÉTAPE 6 · BOUCLE
Quand je corrige un article, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucune publication automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 3 mots-clés. Montre le plan de chacun, les notes de chaque tour, la fiche de preuves et la file d’articles dans Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut publier, que l’Évaluateur ne réécrit rien, et qu’aucun chiffre n’est resté sans source. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

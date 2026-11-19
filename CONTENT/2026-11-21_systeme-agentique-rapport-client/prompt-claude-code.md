# Prompt à coller dans Claude Code : Système IA rapport client mensuel (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de rapports clients mensuels : pour chaque client, il applique le même processus d’un mois à l’autre, et rend un poste de pilotage Notion (tableau des rapports, contrôle des chiffres, rapport prêt à envoyer). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion, Google Drive et Gmail. La recherche web est intégrée à Claude Code. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Aide-moi à ranger, dans un dossier Drive par client, les exports de chiffres du mois et le rapport précédent. Teste chaque connexion : lis un fichier du dossier, une page Notion, crée un brouillon Gmail.


ÉTAPE 2 · NOTION
Crée la base Rapports : client, mois, échéance, statut (plan à valider, en rédaction, prêt à relire, envoyé), contrôle des chiffres, lien. Ajoute une vue Tableau. Chaque rapport a sa page : plan, commentaires, synthèse, notes de chaque tour.


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : mes clients et leurs objectifs, les indicateurs suivis, le ton et le niveau de détail, le gabarit du rapport, le seuil de fiabilité (chaque chiffre recalculé, zéro écart toléré par défaut), le jour d’envoi, qui valide quoi. Puis écris CLAUDE.md (chaque chiffre vient d’une pièce, jamais d’envoi, jamais d’hypothèse présentée comme un fait) et learnings.md vide. Rappelle-moi que les données de mes clients sont à vérifier par moi et à traiter selon mes engagements de confidentialité. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• analyste (opus) : lit les chiffres du mois, calcule les écarts avec le mois d’avant et les objectifs, repère les tendances. Outils : Drive (lecture), Notion.

• chercheur (sonnet) : réunit les faits marquants du mois (actualité du secteur, changements de plateforme) avec leur source. Outils : recherche web, Notion.

• redacteur (sonnet) : rédige les commentaires du rapport d’après le plan validé et mon ton ; n’invente aucun chiffre. Outils : Notion.

• controleur (sonnet) : recalcule chaque chiffre du rapport depuis l’export d’origine et signale tout écart. Outils : Drive (lecture).

• verificateur (sonnet) : compare le rapport aux sources, chiffre par chiffre et phrase par phrase, et donne 3 corrections au plus, sans réécrire. Lecture seule.

• assembleur (haiku) : met en page le rapport, écrit la synthèse d’une page et prépare un brouillon de mail. Outils : Drive, Notion, Gmail (brouillons seulement).

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Pour chaque client, exactement le même processus : analyste, puis chercheur. Le plan arrive dans Notion et JE VALIDE.
2. redacteur écrit, controleur recalcule, verificateur compare aux sources. Un écart : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, le rapport me revient avec ses notes et JE DÉCIDE.
3. Fiable : assembleur met en page, écrit la synthèse et prépare un brouillon Gmail.
4. JE RELIS ET J’ENVOIE moi-même.


ÉTAPE 6 · BOUCLE
Quand je corrige un rapport ou qu’un client réagit, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec des chiffres fictifs. Montre le plan, le contrôle des chiffres de chaque tour, le rapport, la synthèse, le brouillon de mail et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer et qu’aucun chiffre n’est resté sans source. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

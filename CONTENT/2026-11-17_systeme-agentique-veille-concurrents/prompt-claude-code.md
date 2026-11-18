# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de veille concurrentielle : sites, newsletters, offres et réseaux sociaux de mes concurrents, avec des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. N’utilise que des informations publiques.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour les sites, utilise la recherche et la lecture de pages intégrées. Explique-moi comment créer dans Gmail un label « concurrents » et un filtre qui y range les newsletters reçues sur mon adresse dédiée. Teste chaque connexion.


ÉTAPE 2 · NOTION
Crée 3 bases :
• Concurrents : nom, site, pages à surveiller (tarifs, offres, blog, recrutement), comptes réseaux, offre et prix actuels, thèmes et fréquence des posts
• Signaux : concurrent, type (prix, offre, site, newsletter, réseau, recrutement), lien, date, résumé, importance (faible, moyenne, forte), statut (nouveau, à confirmer, vérifié, utile, inutile)
• Briefs : semaine, brief, 3 actions, statut (brouillon, validé)


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mon offre et mes prix, ma cible, mon positionnement, mes 3 à 5 concurrents (site, pages, comptes), ce qui compte pour moi, ce qu’est un signal « fort ». Puis écris CLAUDE.md (mon contexte, critères d’importance, garde-fous : toujours citer source et date, ne rien inventer, marquer « à confirmer » ce qui n’est pas vérifié, ne jamais contacter un concurrent) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• collecteur-sites (haiku) : lit les pages listées dans Concurrents, compare à la version enregistrée, note chaque changement de prix, d’offre ou de texte dans Signaux. Outils : lecture de pages, Notion.

• collecteur-mails (haiku) : lit les mails du label « concurrents », extrait offres, promos et annonces, les note dans Signaux. Outils : Gmail (lecture), Notion.

• collecteur-reseaux (haiku) : lit les liens ou textes de posts que je dépose, note thèmes, fréquence et formats. Outils : lecture de pages, Notion.

• analyste (sonnet) : classe chaque nouveau signal (type, importance), dit en une phrase ce que ça change pour moi, met à jour offre, prix et thèmes dans Concurrents. Outils : Notion.

• strategue (opus) : chaque lundi, propose 3 actions (réagir, ajuster mon offre, communiquer) ; le vendredi, d’après mes retours utile ou inutile, propose des règles de pertinence. Outils : Notion.

• redacteur (sonnet) : écrit l’alerte immédiate pour un signal fort et le brief hebdo d’une page. Outils : Notion.

• relecteur (sonnet) : vérifie que chaque affirmation a une source et une date, sinon la marque « à confirmer ». Lecture seule.

• planificateur (haiku) : crée dans Agenda le rappel de revue du lundi et les fins d’offre concurrente, après mon accord. Outils : Agenda, Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail, de s’inscrire ou de contacter un concurrent.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Chaque lundi, les 3 collecteurs travaillent en parallèle et rangent chaque signal dans Signaux (je peux aussi déposer un lien).
2. analyste classe les signaux et met à jour Concurrents.
3. Signal fort : redacteur écrit tout de suite une alerte.
4. strategue propose 3 actions ; redacteur écrit le brief hebdo.
5. relecteur contrôle les sources : s’il en manque, retour au rédacteur concerné, 2 tours maximum.
6. JE VALIDE (ou je commente et on retourne en 4) ; planificateur crée les rappels Agenda.
7. Brief, alertes, comparatif et radar sont rangés dans Notion.


ÉTAPE 6 · BOUCLE
Chaque vendredi, je marque dans Signaux chaque signal « utile » ou « inutile » ; strategue propose 3 règles de pertinence ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment planifier la collecte (lundi) et la boucle (vendredi) : /loop ou tâche planifiée. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc sur 2 concurrents, montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer ni publier. Si un réseau social bloque la lecture, dis-le-moi au lieu d’inventer. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

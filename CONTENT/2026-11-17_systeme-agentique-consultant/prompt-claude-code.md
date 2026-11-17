# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de contenu LinkedIn : du sujet au post planifié, avec des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’écrire quoi que ce soit.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour le web et les URL, utilise la recherche et la lecture de pages intégrées. Teste chaque connexion : lis 3 mails du label « veille », une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 3 bases :
• Pipeline de sujets : sujet, source (veille, mon idée, mon contenu), lien, angle, note sur 5, statut (nouveau, retenu, rédigé, publié)
• Posts : sujet, post, carrousel texte, légende, hashtags, date de publication, statut (brouillon, validé, planifié, publié)
• Métriques : post, vues, réactions, commentaires, date (je les saisis moi-même)


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mon métier, ma cible, mon ton, mes 3 sujets, mes 3 sujets interdits, ma fréquence de publication. Puis écris CLAUDE.md (voix, ligne éditoriale, garde-fous : aucun chiffre inventé, rien n’est publié sans ma validation) et un learnings.md vide pour les règles apprises. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• veille (haiku) : lit mes newsletters Gmail du label « veille » et le web, ajoute les sujets au pipeline (source = veille). Outils : Gmail, web.

• sources (haiku) : lit l’URL, l’article de blog ou la newsletter que je donne, en tire 3 sujets (source = mon contenu). Outils : lecture de pages, Notion.

• stratege (sonnet) : parmi les sujets « nouveau », en propose 3 avec angle et format (post, carrousel). Outils : Notion.

• post (sonnet) : rédige le post LinkedIn : accroche, corps, question finale, dans ma voix. Outils : Notion.

• carrousel (sonnet) : rédige un carrousel texte de 8 slides, titre + 2 lignes chacune. Outils : Notion.

• legende (haiku) : écrit la légende d’accompagnement et 5 hashtags ciblés. Outils : Notion.

• relecteur (sonnet) : vérifie voix, garde-fous, chiffres et sources, liste ce qui est à corriger. Lecture seule.

• planificateur (haiku) : propose 3 créneaux selon mon Agenda, crée l’événement après mon accord. Outils : Agenda, Notion.

• analyse (opus) : lit Métriques, compare les posts, me propose 3 règles datées. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md avant d’écrire. Aucun n’a le droit d’envoyer un mail ni de publier.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. veille et sources alimentent le pipeline (ou j’ajoute une idée dans Notion).
2. stratege propose 3 sujets : JE CHOISIS 1 sujet, sinon il en propose 3 autres.
3. post, carrousel et legende travaillent en parallèle.
4. relecteur contrôle : si non conforme, retour au rédacteur concerné, 2 tours maximum.
5. JE VALIDE (ou je commente et on retourne en 3).
6. planificateur crée l’événement Agenda.
7. Le pack complet (post, carrousel, légende, hashtags, date) est rangé dans Posts.


ÉTAPE 6 · BOUCLE
Chaque vendredi, je saisis mes métriques ; analyse me propose 3 règles ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment planifier veille (lundi) et analyse (vendredi) : /loop ou tâche planifiée. Aucune publication automatique : je publie moi-même.


ÉTAPE 7 · TEST
Fais un premier tour à blanc, montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer ni publier sans moi. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

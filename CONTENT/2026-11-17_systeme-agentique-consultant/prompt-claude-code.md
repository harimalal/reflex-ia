# Prompt à coller dans Claude Code — Système IA consultant (slides 2 et 3)

## Partie 1/2

```
Tu es mon chef d’orchestre. Mets en place mon système IA de consultant solo : de la veille au post LinkedIn, en boucle. Avance étape par étape et demande ma validation avant d’écrire quoi que ce soit.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour la veille, utilise la recherche web intégrée. Teste chaque connexion : lis 3 mails du label « veille », une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 3 bases :
• Idées : sujet, source, note sur 5 (sert à classer)
• Posts : titre, texte, statut (liste de choix : brouillon, validé, publié), date
• Métriques : post, vues, réactions, commentaires (je les remplis moi-même)


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mon métier, ma cible, mon ton, mes 3 sujets, mes 3 sujets interdits, ma fréquence de publication. Puis écris CLAUDE.md (voix, ligne éditoriale, garde-fous : aucun chiffre inventé, rien n’est publié sans ma validation) et un learnings.md vide pour les règles apprises. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/2

```
ÉTAPE 4 · AGENTS (un fichier chacun dans .claude/agents/)
• veille (model: haiku) : lit mes newsletters Gmail du label « veille » et le web, note chaque idée dans Idées avec sa source et une note sur 5.
• redaction (model: sonnet) : prend les 3 meilleures idées, écrit 3 posts (accroche, 8 lignes max, question finale) selon CLAUDE.md et learnings.md, les range dans Posts en brouillon.
• analyse (model: opus) : lit Métriques, compare les posts, me propose 3 règles datées ; après mon accord, les ajoute à learnings.md.
Dans l’en-tête de chaque fichier, renseigne name, description, tools (uniquement les outils utiles) et model.


ÉTAPE 5 · BOUCLE
Lundi : veille → rédaction → je valide → rappel de publication dans Google Agenda. Vendredi : analyse met à jour learnings.md. Propose-moi comment planifier ces deux passages (/loop ou tâche planifiée). Aucune publication automatique : je publie moi-même.


ÉTAPE 6 · TEST
Fais un premier tour à blanc, montre-moi chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer ni publier sans moi. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (slide 3) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).

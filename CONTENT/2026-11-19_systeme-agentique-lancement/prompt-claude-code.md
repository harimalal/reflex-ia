# Prompt à coller dans Claude Code : Système IA lancement de produit (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de lancement de produit : il conduit le lancement de J-30 à J+7, avec le même processus à chaque étape, s’arrête à 4 points de contrôle où je valide, et rend un tableau Notion (compte à rebours, contrôles, bilan). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est publié ni envoyé sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS
Avec /mcp, vérifie ce qui est connecté : Notion, Gmail, Netlify et Unsplash. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Gmail : lecture et brouillons, aucun envoi. Netlify : tu peux créer un aperçu (déploiement de prévisualisation) mais jamais une mise en production. Si Unsplash n’apparaît pas, dis-le-moi : je choisirai les visuels et vérifierai leur licence. Teste chaque connexion.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Lancement : étape, date, statut, point de contrôle (à valider, validé), commentaire. Ajoute une vue Tableau.
• Contenus : type (page, mail, post, visuel), statut, lien


ÉTAPE 3 · HARNAIS
Pose-moi 7 questions : le produit et sa promesse, le public, le prix et l’offre, la date de lancement, mon ton, les promesses interdites, ce que je teste moi-même (page, paiement, mails). Puis écris CLAUDE.md (jamais d’envoi, jamais de mise en ligne, jamais de promesse de résultat, « à confirmer » sinon) et learnings.md vide. Rappelle-moi que paiement, mentions légales et données de ma liste de contacts sont à cadrer par moi. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• strategue (opus) : pose le positionnement et la promesse à partir de mon produit et de mon public. Outils : Notion.

• planificateur (sonnet) : construit le compte à rebours de J-30 à J+7 avec les tâches et les dates. Outils : Notion.

• redacteur (sonnet) : rédige la page, les mails et les posts, avec la même promesse partout, en brouillon. Outils : Gmail (brouillons), Notion.

• illustrateur (haiku) : choisit les visuels et écrit les légendes. Outils : Unsplash, Notion.

• developpeur (sonnet) : construit la page et la met en aperçu de test. Outils : Netlify (aperçu seulement).

• controleur (sonnet) : vérifie que promesse, prix et dates sont identiques partout, que les liens marchent et qu’aucune promesse hors règles ne figure dans un contenu. Lecture seule.

• analyste (opus) : à J+7, chiffre le lancement et propose des leçons. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de publier ni d’envoyer.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. J-30 CADRER : strategue, planificateur. POINT DE CONTRÔLE 1 : JE VALIDE cadrage et dates.
2. J-14 CRÉER : redacteur, illustrateur, developpeur. POINT DE CONTRÔLE 2 : JE VALIDE contenus et page.
3. J-7 VÉRIFIER : controleur, puis JE TESTE page, paiement et mails. POINT DE CONTRÔLE 3 : JE VALIDE le feu vert.
4. JOUR J : JE PUBLIE moi-même (POINT DE CONTRÔLE 4). J+7 : analyste fait le bilan.
Tu ne passes jamais à l’étape suivante sans mon contrôle, et tu mets à jour le tableau Notion à chaque étape.


ÉTAPE 6 · BOUCLE
Après le bilan, propose des lignes pour learnings.md ; après mon accord, tu les ajoutes. Tous les agents la liront. Aucune publication automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux produit. Montre le plan, l’aperçu de la page, les brouillons et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut publier ni envoyer, et que la promesse et le prix sont identiques partout. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

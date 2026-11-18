# Système IA — Réclamations clients : du mail furieux à la bonne réponse (4 slides + page du texte, 4:5, 2160×2700)

Septième cas du modèle « Système IA » (format 4 slides validé le 18/11), premier avec **le texte du post en 5e page du PDF (image)**. **Douleur** : une réclamation mal gérée finit en avis 1 étoile ; un prompt répond pareil à un colis en retard et à une menace d'avis. **Résultat** : chaque réclamation est classée par gravité, traitée par le bon couloir, relue par le propriétaire ; rien n'est envoyé sans lui.
**Structure du schéma (différente des cas précédents)** : **routage en 3 couloirs verticaux côte à côte selon la gravité** (simple / à surveiller / sensible) après un tronc commun (réception, lecture, tri) ; les couloirs se rejoignent dans un contrôle (« Dans le barème ? ») ; le couloir sensible ne produit aucune réponse automatique et va directement chez le propriétaire ; sortie « non : hors barème » en pointillé orange vers « Vous décidez » ; boucle mensuelle. 7 sections de couleurs distinctes (violet, turquoise, bleu, ambre, rouge, ardoise, vert).
**7 agents** : Lecteur (haiku), Classeur de gravité (sonnet), Répondeur courant (haiku), Négociateur (sonnet), Préparateur de dossier (sonnet), Contrôleur (sonnet), Analyste (opus). Outils : Gmail, Google Drive (export CSV des commandes), Notion, Google Agenda (gratuits), Claude Code (abonnement ou API).
**Pages** : 1 schéma · 2 détail de chaque section (4 encarts) · 3 un seul prompt (compact) · 4 CTA premium (mot-clé « SYSTÈME IA ») · 5 **texte du post en image** (texte long, taille auto-ajustée). PDF `carrousel-reclamations.pdf` = 5 pages. Texte du post (1 633 caractères + 5 hashtags) : `texte-du-post.md`, recopié tel quel dans la base Notion. Prompt détaillé en 3 parties (envoyé aux commentaires) : `prompt-claude-code.md`. Fonds : schéma et détail clairs, prompt sable, CTA bleu nuit, texte menthe.
Fabrication : HTML/SVG, 0 crédit d'image. `build-reclamations.py` = gabarit Onboarding + blocs propres au cas dans `blocks/` (`patch.py` les a greffés) ; rendu `node render.cjs <html> <png>`.

## Points à vérifier
- Prompt et système **non testés** dans Claude Code ; Gmail et Drive parfois absents de `/mcp` (bugs signalés) ; lecture de l'export CSV des commandes à tester.
- Aucun envoi automatique : brouillons Gmail uniquement. Le système ne se connecte pas à Shopify ou à une autre boutique : l'export CSV est déposé à la main dans Drive.
- Le barème de gestes et les seuils de gravité sont définis par le propriétaire (CLAUDE.md) ; aucun chiffre de gain.
- Icône Google Drive : icône « dossier » générique dessinée en SVG.
- Tuto détaillé promis par le CTA : toujours à écrire.

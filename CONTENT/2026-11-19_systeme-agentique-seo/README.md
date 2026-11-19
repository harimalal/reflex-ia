# Système IA — Article SEO de A à Z : noté avant d'être publié (6 pages, 4:5, 2160×2700)

Dixième cas du modèle « Système IA » ; applique les deux règles du 18/11 (texte du post : demande standard à relancer à la main vs système sur toute la liste ; slide « output visuel » en page 3).
**Douleur** : à l'article n°20 le ton dérive, un chiffre n'a plus de source, personne ne relit avec la même grille. **Résultat** : un poste de pilotage Notion (file d'articles par statut, notes de l'Évaluateur, article prêt à relire avec ses sources). Rien n'est publié sans l'utilisateur ; aucune promesse de position dans Google.
**Structure du schéma** : 5 sections verticales. Préparer (Chercheur, Stratège, **validation du plan par l'humain**), puis **boucle Rédacteur ⇄ Évaluateur** (note ≥ 8/10 ? sinon corrections et retour au Rédacteur, 3 tours maximum), finition (Vérificateur, Illustrateur), relecture et publication par l'humain, pack livré. Premier cas avec une **boucle d'évaluation visible** (motif évaluateur-optimiseur).
**6 agents** : Chercheur (sonnet), Stratège (opus), Rédacteur (sonnet), Évaluateur (sonnet), Vérificateur (sonnet), Illustrateur (haiku). Outils : recherche web (intégrée à Claude Code), Notion, Unsplash.
**Pages du PDF (6)** : 1 schéma · 2 détail de chaque section · 3 **poste de pilotage** : 3 encarts (Notion file d'articles, évaluation avec notes par critère et tours, article prêt à relire avec sources), exemple fictif signalé · 4 un seul prompt · 5 CTA (« SYSTÈME IA ») · 6 texte du post en image (1845 caractères + 5 hashtags). `texte-du-post.md` = texte exact ; prompt détaillé : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-seo.py` = gabarit du cas Support + blocs dans `blocks/` (`patch.py`, `H_pilotage.txt`).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code.
- Connecteur **Unsplash** : disponibilité et licence des images à vérifier ; sinon l'utilisateur choisit les images.
- La slide de pilotage est une **maquette** : articles, notes, chiffres inventés, signalés sur la slide. La date de la facturation électronique y est volontairement marquée « à confirmer » : à vérifier avant tout usage réel.
- Seuil de 8/10 et 3 tours : réglages par défaut, à ajuster par l'utilisateur.
- « 20e article » dans le texte du post : image, pas une mesure.
- Tuto détaillé promis par le CTA : toujours à écrire.

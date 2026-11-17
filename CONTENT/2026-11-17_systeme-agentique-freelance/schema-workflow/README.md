# Post LinkedIn / X — « Système IA du devis au paiement » : schéma « métro » (1 slide 4:5, 2160×2700)

Retour de Hari (17/11) sur le post précédent (`../post-ia/`) : **plus de robots**, un vrai schéma de workflow en plan de métro qui montre que Claude Code est connecté aux outils (entrées), orchestre les agents et dépose les livrables dans les outils.
Lecture de gauche à droite : 1 outils (Gmail, Agenda, Qonto, Notion) → 2 Claude Code (chef d'orchestre, harnais, skills) → 3 trois lignes d'agents (Demandes bleu, Paiements vert, Relances orange ; lien « retards signalés » de Paiements vers Relances) → 4 livrables (devis et relance en brouillon Gmail, suivi dans Notion) → 5 validation humaine, puis exécution dans les outils. 
**Version 2 (retour de Hari, 17/11)** : titre = « Système IA du devis au paiement » ; ICP, livrables et douleur en sous-titre (3 pastilles) ; livrables explicités dans le schéma (cartes « dans Gmail » / « dans Notion ») ; bandeau Avant / Après supprimé et remplacé par trois listes explicatives en bas (outils, agents, livrables, avec une phrase chacun).
Fabrication : **HTML/SVG, 0 crédit d'image** (`build-schema.py` → `schema-workflow.html`, rendu par `render.cjs` avec Playwright à 2160×2700 ; logos réels lus dans `../post-ia/logos/`). Pour modifier un texte ou une couleur : éditer `build-schema.py`, relancer les deux commandes.
Fichiers : `hires/` JPEG q95 2160×2700 · `instagram/` PNG 1080×1350.

## Points à vérifier
- Scénario illustratif non testé, outils cités à titre d'exemple, aucun gain chiffré.
- « Claude Code relie les outils » = connecteurs (ex. MCP) ; les droits d'accès de chaque outil restent des hypothèses.
- Le schéma ne montre pas le « Récap du vendredi » (3 livrables au lieu de 4).

**Version 3 (retour de Hari, 17/11)** : titre « Système IA / Freelance » avec « du devis au paiement » sur une ligne en dessous ; logo Reflex IA centré en haut ; pastilles avec icônes (coche verte = livrables validés, croix rouge = douleur) au lieu des mots ; mention « scénario illustratif » du bas supprimée.

**Version 4 (retour de Hari, 17/11)** : titre recentré et agrandi (« Système IA » surligné, « Freelance », puis « du devis au paiement ») ; pastille ICP supprimée (le client type est dans le titre) ; coche verte et croix rouge sur une seule ligne centrée.

**Version 5 (retour de Hari, 17/11)** : espaces verticaux rééquilibrés (≈ 30 px entre chaque bloc : logo, titre, sous-titre, pastilles, étiquettes, schéma, listes) ; légendes sous les étiquettes de colonnes retirées, libellés des stations placés au-dessus des lignes Demandes et Paiements.

**Slide 2** : le prompt à copier-coller dans Claude Code (`slide-2-prompt.*`, texte brut dans `prompt-claude-code.md`) et appel « Commentez SYSTÈME IA pour recevoir le tuto détaillé ». PDF 2 pages : `carrousel-2-slides.pdf`. Source : `build-slide2.py`.

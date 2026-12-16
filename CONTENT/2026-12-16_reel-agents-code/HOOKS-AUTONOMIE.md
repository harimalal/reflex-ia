# Reel n°26 — angle AUTONOMIE : 10 hooks, 3 ouvertures rivales (16/12/2026)

Demande de Hari : sortir de la « fixette sur le prix » et développer l'**autonomie** (déléguer du code à une IA et faire autre chose). Protocole : `CONTENT/REELS_COMMUN/PROTOCOLE_EXPERTS.md`, skill `.claude/skills/hook-patterns/`, méthode `expert-hook`. **Rien n'est généré** (ni voix ni vidéo) : images fixes seulement.

Planche : `CONTENT/2026-12-16_reel-agents-code/planche-26-autonomie.png` (3 rangées × 8 images : 0, 0,5, 1, 2, 3, 5 s + raccord rang 6 + dernière image). Sources de la planche : `video/autonomie/` (`ouvertures.html`, `shot.cjs`, `planche.py`, `frames/`).

## 1. Leviers d'autonomie (sourcés)

Source A = article `src/content/blog/compare_2026-10-02_agents-code-ia-autonomes-claude-code-codex-devin-2026.md` · Source B = carrousel n°5, slide 2/11 (`CONTENT/CARROUSELS_INSTAGRAM/carrousel-instagram-reflexia-5/slide-02.png`).

| # | Fait | Source |
|---|---|---|
| F1 | Critère n°1 « Autonomie » = « la part du travail que l'agent mène seul, de la lecture du dépôt jusqu'à la branche ou la pull request, sans que vous restiez devant l'écran » | A (critères) |
| F2 | Un agent autonome « prend un ticket, lit le dépôt, modifie plusieurs fichiers, lance les tests et vous rend une branche ou une pull request » ; « déléguer, pas seulement être aidé » | A (intro) |
| F3 | Assistant : « vous écrivez → il suggère → vous validez ». Agent : « votre objectif → il planifie → il lit, modifie, teste (il corrige) → il rend le résultat → vous relisez le résultat ». Flèche « Vous faites → Vous déléguez » | B (slide 2) |
| F4 | Usage « Tâches de fond pendant que vous faites autre chose » : Codex, Jules ; tâches cloud lancées en parallèle, résultat sous forme de branche ou de PR | A (usages) |
| F5 | Jules : 3 tâches simultanées en gratuit, 15 en Pro. Codex : « le plus asynchrone » (badge), limites réinitialisées toutes les 5 h | A (usages, tableau) |
| F6 | Claude Code : sous-agents lancés en parallèle ; lecture du dépôt et plan avant d'éditer | A (usages) |
| F7 | Devin (offre Core) : jusqu'à 10 sessions simultanées | A |
| F8 | Devin : « environ 14 à 15 % de tâches complexes réussies en autonomie » (évaluations indépendantes citées dans les avis consultés) ; fragile sur les demandes ambiguës et les décisions d'architecture | A (red flag) |
| F9 | « La fiabilité varie fortement selon que la tâche est bien cadrée ou ambiguë » ; usage 1 = « corriger des tickets et des bugs bien cadrés » (un bug décrit avec les étapes pour le reproduire) | A (intro, usages) |
| F10 | Notes éditoriales par critère (points sur 5), colonne Autonomie : Claude Code 5 · Codex 4 · Devin 4 · OpenHands 3 · Jules 3 · Copilot 3. Colonne Fiabilité : Claude Code 5 · Codex 4 · Devin 3 · OpenHands 3 · Jules 3 · Copilot 3 | A (tableau) |

## 2. Non établi (à ne jamais écrire comme un fait)

- « **Pendant que tu dors** » / « la nuit » : l'article dit « pendant que vous faites autre chose » et « sans que vous restiez devant l'écran », rien sur la nuit.
- **Usage sans savoir coder** : rien dans l'article ni dans le carrousel. Hypothèse seulement (le public du site est celui des entrepreneurs).
- **Temps gagné** (heures, minutes) : aucune mesure.
- « Il livre » **sans relecture** : faux. Le carrousel dit « vous relisez le résultat » ; la fiabilité varie (F8, F9). Toute promesse d'autonomie doit rester « tâche bien cadrée ».
- Les **10 sessions** concernent **Devin (Core)** seulement, pas tous les agents.
- Les points de F10 sont un **jugement éditorial** Reflex IA, pas un test.
- Les écrans de la planche (ticket #142, notification « Pull request prête », agenda « 14:00 Réunion client ») sont des **reconstitutions** neutres, pas des captures d'outils.

## 3. Dix hooks (3 couches), aucun ne repose sur le prix

Grille /10 de l'expert hook (2 points par critère : tension, spécificité, véracité sourcée, lisible sans le son, ≤ 2,5 s). Mots dits ≈ 2,6 mots/s.

| n° | Famille · formule | Verbal | Texte écran | Visuel d'ouverture | Son | « Tu » | Sources | Note |
|---|---|---|---|---|---|---|---|---|
| 1 | Résultat d'abord · H2/H16 | « Tu lances. Tu pars. Il livre. » (6 mots, ≈ 2,3 s) | « Tu lances. Tu pars. Il livre. » | ticket → agent au travail → fenêtre fermée → « Pull request prête » | clic, whoosh, ding | oui | F1, F2, F9 | 7 (promesse sans chiffre ; « tu pars » vrai seulement si la tâche est cadrée → relance obligatoire) |
| 2 | « Tu » miroir · H42 | « Tu valides encore chaque suggestion ? » (5 mots) | « Chaque suggestion ? » | curseur qui accepte des lignes une à une, compteur qui monte | tic tic tic | oui | F3 | 8 (parle surtout à ceux qui utilisent déjà un assistant) |
| 3 | Interruption + « tu » · H48 | « Stop. Ton IA code. Toi, tu relis. » (6 mots) | « Stop · Elle code · Tu relis » | image figée 0,4 s, puis écran scindé : agent qui travaille / humain qui lit la PR | silence + impact | oui | F3 | 8 |
| 4 | Chiffre · H52 | « Un agent. 10 tâches en parallèle. » (6 mots) | « 10 tâches en parallèle » | 10 tuiles dont les barres avancent seules | tics en cascade | non | F7 (Devin Core) | 7 (le « 10 » est celui de Devin, à préciser dans la suite) |
| 5 | Contraste · H32 « ce n'est pas X, c'est Y » | « Autonome ne veut pas dire fiable. » (6 mots) | « Autonome ≠ fiable » | deux jauges : autonomie pleine, fiabilité qui s'arrête à ≈ 15 % | tic puis stop | non | F8, F10 | 8 (« 15 % » = tâches complexes de Devin, à dire « environ ») |
| 6 | Boucle · H30 phrase coupée + « tu » | « Il code pendant que tu… » → cut → « …fais autre chose. » (≈ 2,6 s au total) | « Il code pendant que tu… » | phrase en suspens, puis cut sur un agenda « 14:00 Réunion client » | coupe sèche | oui | F4 | 7 (2,65 s : 0,15 s au-dessus de la cible) |
| 7 | « Tu » + situation · H41 | « Tu as un bug bien cadré ? Délègue-le. » (7 mots, ≈ 2,7 s) | « Bug bien cadré ? Délègue » | un ticket glisse dans une file d'attente, coche verte | clic + ding | oui | F9 | 8 (très concret mais moins choquant ; 0,2 s trop long) |
| 8 | Interdiction bienveillante · H43 | « Tu peux déléguer. Pas n'importe quoi. » (6 mots) | « Déléguer ≠ tout déléguer » | deux tickets : clair ✓ / flou ? | swipe | oui | F9, F8 | 8 |
| 9 | Résultat d'abord · H16 | « Cette pull request s'est écrite toute seule. » (7 mots) | « PR écrite par l'IA » | une PR verte s'affiche dès la frame 1 | ding | non | F2 | 6 (« toute seule » surpromet : on relit ; durée 2,7 s) |
| 10 | Jeu / curiosité · H54 | « Devine le plus autonome. 5 secondes. » (6 mots) | « 5 · 4 · 3 · 2 · 1 » | compte à rebours sur les 6 logos en vrac | tic par seconde | impératif | F10 (points éditoriaux) | 8 |

Répartition : 6 familles (résultat d'abord, « tu » miroir/situation, interruption, chiffre, contraste, boucle) + jeu ; 6 hooks sur 10 en « tu » explicite (1, 2, 3, 6, 7, 8), 1 impératif (10).

## 4. Les 3 ouvertures rivales

Choix assumé : les 3 ouvertures testent **une seule idée** (la promesse de délégation), avec **une variable de moins à la fois**. Ce ne sont donc pas les 3 meilleures notes : les hooks 2, 5, 7 et 8 (8/10) restent en réserve pour un test suivant (le 5, « Autonome ne veut pas dire fiable », est la meilleure alternative : il se raccorde directement à la scène Devin).

| | Ligne dite | Cadre visuel | Moment de la récompense | Variable changée |
|---|---|---|---|---|
| **A** (référence) | « Tu lances. Tu pars. Il livre. » (0,85 → 3,1 s) | ticket #142 → « Lancer l'agent » (curseur pixel) → fenêtre de l'agent qui se ferme → notification « Pull request prête » | PR prête à 2,5–3 s | — |
| **B** | idem A | 6 agents (logos en vrac) dont les barres avancent seules, pastille « PR » qui sort sur chacun (2,5–3,4 s) | idem A | **le cadre visuel** (6 agents en parallèle au lieu d'un seul ticket) |
| **C** | « Il code pendant que tu… » cut « …fais autre chose. » (0,85 → 3,6 s) | cadre de B pendant la phrase en suspens, puis cut sur un agenda « 14:00 Réunion client » | retardée : la fin de phrase arrive à 2,6 s au lieu de 3,1 s mais la récompense *image* (le « autre chose ») n'apparaît qu'après la coupe | **la ligne dite** (phrase coupée, récompense retardée ≈ 1,2 s ; l'ordre de la phrase change aussi sa structure : variable unique « structure de la phrase ») |

**Relance commune (3,5 → 6,0 s ; 3,9 → 6,4 s pour C)** : « À une condition : une tâche bien cadrée. » Deux tickets à l'écran : « Bug décrit, étapes claires ✓ » et « Améliore l'appli ? ». Elle remplace « Et le premier cache un piège. », car elle garde la promesse honnête (F9) tout en ouvrant une boucle. Le suspense « Et le premier… » avant Claude Code reste inchangé.

### Boucle finale (miroir de l'ouverture)

CTA proposé : « Enregistre le classement **avant de déléguer**. » (remplace « avant de payer un abonnement », hors sujet prix).
- **A** : dernière image = la 1re composition (titre « Tu lances. Tu pars. Il livre. ») mais avec la notification « Pull request prête » à la place du ticket + bouton doré. L'image finale répond à l'image 1.
- **B** : dernière image = la 1re composition, les 6 logos en vrac avec **6 pastilles PR** et le bouton doré.
- **C** : dernière image = « Il code pendant que tu **fais autre chose.** » enfin complet, avec l'agenda et le bouton doré : la phrase coupée du début est terminée.

### Raccord vers « Sixième : Devin » (identique pour A, B, C)

Après la relance, les logos filent dans le rail (comme en v6, ≈ 6,0 à 6,4 s), puis « Sixième : Devin. » apparaît vers 6,3–6,7 s (v6 : 6,32 s). La durée du reel bouge de 0 à +0,4 s.

Changements proposés dans la suite (sans réécrire le reel) :
1. Ajouter sur la fiche de chaque rang la ligne **Autonomie ●●●○○** (F10, notes éditoriales). Devin : autonomie 4/5, fiabilité 3/5 (déjà montré sur la planche, image 7).
2. Remplacer la 1re phrase de chaque rang par un fait d'autonomie : Devin « jusqu'à 10 sessions en parallèle… mais ≈ 15 % des tâches complexes réussies » (F7, F8) ; Jules « tâche de fond : tu récupères une branche ou une PR… trois à la fois en gratuit » (F4, F5) ; Codex « le plus asynchrone » (F4, F5) ; OpenHands : autonomie 3/5, mais le code reste chez toi (F10) ; Claude Code « sous-agents en parallèle, lit le dépôt et planifie avant d'éditer » (F6), autonomie 5/5 et fiabilité 5/5 (F10).
3. Copilot : seule la note 3/5 est établie ; aucune affirmation « pas en tâche de fond » (non établie).
4. Les prix (« 10 $ barré », « à l'ACU », « au jeton ») peuvent sortir des phrases principales ; ils restent hors sujet de cet angle.

## 5. Limites

- Aucune de ces ouvertures n'est prouvée : seule la rétention à 3 s et à 6 s sur nos courbes tranchera ; la règle « tu avant je » reste une hypothèse (cf. `.claude/skills/hook-patterns/references/etudes-et-sources.md`).
- Durée dite de la ligne : A et B ≈ 2,25 s ; C ≈ 2,75 s (0,25 s au-dessus des 2,5 s visés, la coupe à 2,5 s étant le hook proprement dit). Les timings sont estimés à 2,6 mots/s, à recaler avec la vraie voix.
- Le ticket #142, la notification, l'agenda sont des reconstitutions. Aucun chiffre n'est inventé ; « 10 sessions » ne vaut que pour Devin (Core).
- Public : le site s'adresse à des entrepreneurs francophones ; l'ouverture « Tu valides encore chaque suggestion ? » (hook 2) suppose qu'on utilise déjà un assistant de code ; aucune donnée ne dit combien de nos spectateurs le font.
- Les points d'autonomie/fiabilité viennent d'une grille éditoriale (« jugement éditorial, pas un test personnel », écrit dans l'article).

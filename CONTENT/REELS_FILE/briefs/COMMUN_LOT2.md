# Consignes communes, lot du 26/12 (2) : n°40, 41, 42

Accord de Hari : « Garde tous les modèles, lance 3 sujets […] choisis le bon format adapté, j'attends un niveau au niveau des 2 premières vidéos dans le rendu […] optimise les tokens, les coûts, pas de vidéo native Google, que génération d'image juste nécessaire. »

**Le modèle donne la mécanique (rythme, déroulé, ce qui retient). Le rendu, lui, est sur mesure, au niveau des n°38 et 39** : un monde visuel à soi, de la matière, un geste physique par idée, un vrai plaisir à regarder. Un modèle rendu tel quel, avec des cartes et des icônes, est refusé.

## À lire, et rien de plus (les jetons comptent)
1. `CONTENT/REELS_FILE/briefs/COMMUN.md` (format, interdits, arrêt obligatoire) : tout s'applique, sauf ce qui est corrigé ici.
2. `CONTENT/REELS_COMMUN/HOOKS_RETENTION_2026.md`, sections 2 et 3 (12 hooks, contrôle en 6 questions, 5 scripts).
3. Le `SKILL.md` du modèle cité par ton brief.
4. Le niveau : regarde UNE planche, `CONTENT/2026-12-26_reel-piece-manquante/planche/` ou `CONTENT/2026-12-26_reel-journal-decembre/planche/`, et lis leur `CRITIQUE.md` pour ne pas refaire les mêmes défauts.
Pas de relecture des autres fiches d'agents : tu tiens les rôles accroche, DA, script, structure, réalisation, légende.

## Outils à copier plutôt qu'à réécrire
- Rendu image par image, voix, son, mixage : `CONTENT/2026-12-26_reel-journal-decembre/` (`video/`, `son/`) et `CONTENT/2026-12-26_reel-piece-manquante/video/render.cjs`. Moteur, icônes, 62 vrais logos, sons synthétisés : `.claude/skills/video-moteur/` (`voix.py` évite les coupes de voix à la main ; il attend `contenu.json`).
- Images : `CONTENT/2026-12-26_reel-piece-manquante/work/gen.py` (mets `PLAFOND` à ta valeur).

## Coûts
- **Aucune vidéo générée** (ni Google, ni ailleurs). Images Google `gemini-3.1-flash-lite-image` seulement quand le code ne peut pas faire aussi beau : plafond **10 par reel**, essais compris. Compteur dans `work/couts.json`.
- Voix : une prise, une seconde seulement si un mot est faux.
- Jetons : ne relis pas un fichier que tu viens d'écrire ; regarde des planches (une grille) plutôt que des images une par une ; sorties de commandes courtes ; pas de sous-agents.

## Exigences de rendu
- L'image 0 est déjà en action et porte la promesse, lisible sans le son. Accroche entière à l'écran pendant tout le premier plan.
- Sous-titres jamais sur un visage, une main ou l'objet important. Texte d'au moins 34 px de haut. Contraste franc.
- Deux plans de suite n'ont jamais la même composition. Aucun plan figé.
- Deux retournements (« mais », « sauf que »). La dernière image prépare la première.
- L'étiquette de scène ne recopie jamais le sous-titre.
- Fond clair ou coloré par défaut ; sombre seulement si l'idée l'exige.
- 25 à 42 s.

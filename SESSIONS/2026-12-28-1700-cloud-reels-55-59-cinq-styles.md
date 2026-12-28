# Reels n°55 à 59 : cinq styles différents

- Demande de Hari : « lance 5 nouvelles vidéos, chacune avec un style différent », tableau des sujets validé par « Lance tout ».
- Films : 55 BOSS (jeu en pixels), 56 FILE (foule miniature), 57 DÉPART (tableau de gare), 58 PAYÉ (affiche qui bouge), 59 SCANNER (radiographie). Lot `CONTENT/2026-12-27_lot-cinq-styles/`.
- Tests réels dans `preuves/`, légendes dans `LEGENDES.md`, pages à envoyer dans `ressources/` (à mettre en ligne).
- Nouveau skill `video-libre` : le moteur commun, l'univers s'écrit film par film. Option `"bruits": 0.75` dans `contenu.json` pour baisser tous les bruits.

## Défaut trouvé et corrigé
Le nettoyage de fin de phrase (`tts-sadachbia.py`) prenait un dernier mot court pour un bruit. Touchés : 57 (« moi »), 58 (« un lien »), et trois reels déjà livrés : 50 (« Innocent »), 52 (« envoie »), 53 (« tu le sais »). Règle resserrée, voix recoupées depuis les prises brutes, vidéos 50, 52 et 53 refaites et transcrites.

## Reste à faire
- Mettre en ligne les pages promises par les mots-clés.
- Accord de Hari pour corriger les anciens reels 7, 7b, 27 et 28.

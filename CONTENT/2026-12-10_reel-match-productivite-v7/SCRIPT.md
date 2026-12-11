# Reel n°12 v7 — Le match productivité (plan large)
Sortie : `out/reel-12-v7.mp4` (46,8 s) et `out/couverture.png` (pastille N°12). Source : `src/content/blog/compare_2026-08-06_productivite-collaboration-ia-2026.md` (Par usage, Profils, Red flags).
Format : colonne d'outils + cases « si tu veux ça → prends ça » (le logo vole dans sa case), « selon ton métier » en cartes de profil qui défilent (1 par métier, logo de l'outil recommandé), pièges en cases rouges. Fin : « Retrouve le détail de tout ça en commentant « match » ».
v7 : plus de « Reflex IA » en scène (gardé sur la couverture/intro), fond pleine page à ronds flous, aucun mouvement de caméra, cases sur toute la hauteur (y 450 → 1450), voix Zubenelgenubi en une prise, sans tempo.
Chaîne : tts.py /tmp/v7-12 → plan.py → layers.cjs → assemble.cjs → events.cjs → qa.cjs → synth.cjs → render.cjs (flock /tmp/render.lock) → mix.py (= REELS_COMMUN/mix-v8.py).
Limites : pas de capture réelle (standard.cjs « 0 % de captures » attendu pour un match de logos) ; Gamma = initiale violette ; voix : ASR a entendu « Cliquez »/« mythe ou » sur certaines prises (même audio entendu « ClickUp »/« Miro » sur d'autres) — à écouter.

# Reel n°20 v7 — « 10 choses que Claude fait à ta place » (10/12/2026)

Fichier : `out/reel-20-v7.mp4` · couverture `out/couverture.png` (pastille N°20) · 1080×1920, 30 i/s, **69,2 s** avant le ralentissement ×1,25, −14,0 LUFS, 0 image figée, aucune chute brutale du son (`chute.py`).
Faits et sources : `../2026-11-30_reel-claude-10-usages/SCRIPT.md` (inchangés). 10 prompts : `PROMPT_A_COPIER.md` (repris sans changement).

## Chaîne
`python3 -I tts.py /tmp/v7-20/work` → `python3 -I plan.py /tmp/v7-20/work` → `node layers.cjs .` → `node assemble.cjs` → `node events.cjs` → `node qa.cjs` → `node standard.cjs` → `node synth.cjs /tmp/v7-20/work` → `render.cjs` (sous `flock /tmp/render.lock`) → `python3 -I mix.py /tmp/v7-20/work out/reel-muet.mp4 out/reel-20-v7.mp4 --sans-nappe --sfx 0.3` (mix-v8, anti-clic) → `node cover.cjs`.

## Règles v7 appliquées
- Pas de « Reflex IA » dans les scènes (ligne ajoutée en fin de `scenes20v7-body.js`) ; couverture et intro animée (briques de mots-clés) inchangées, pastille N°20.
- Fond pleine page à ronds flous (gabarit du skill, blur 64 px) ; caméra fixe dans les fenêtres (`CAMK = 0`) ; un seul zoom sur une vraie capture (Gmail, usage 1).
- Plus de badge « Accéléré ×8 » ; voix Zubenelgenubi en une prise, sans tempo.
- Texte resserré de 282 à 211 mots (sans nouvelle affirmation). Les numéros parlés (« Numéro un »…) sont retirés sauf le premier : le numéro reste à l'écran (« 1 · Zéro mail raté », pastilles de progression).
- Fin : « Retrouve le détail de tout ça en commentant dix » ; carte « Le détail de tout ça + les 10 prompts ».

## Réglages à ne pas perdre
- Plusieurs prises de voix ont été nécessaires : la synthèse **saute parfois** la phrase d'ouverture (« Gagner du temps, alléger ta charge mentale… ») quand la 2e phrase commence par « Zéro » sans « Numéro un ». Garder « Numéro un : » dans `s1`. Anciennes prises : `audio/old/`.
- `min` de la scène `u10` = 7,8 s (la démo « valider » a besoin de ce temps).
- Phases « vraie page » raccourcies (1,3 à 2,85 s) pour que les démos tiennent dans les phrases ; `standard.cjs` : 6 scènes sur 10 avec capture réelle (u2, u3, u6, u8 sans).

## Limites
- Les interfaces claude.ai, Gmail, relevé, lettre, tableau, applis sont reconstituées (étiquette « Reconstitution », contenus d'exemple).
- La reconnaissance automatique n'a pas de défaut sur la version finale (similarités 0,99–1,00) ; la fin est entendue « commentant dix ».
- Ralentissement ×1,25 à appliquer à la livraison : 69,2 s → 86,5 s.

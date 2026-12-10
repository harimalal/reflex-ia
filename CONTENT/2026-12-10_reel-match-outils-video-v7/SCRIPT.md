# Reel n°11 v7 — « Outils IA de vidéo : le match » (10/12/2026)

Ligne « plan large » (`../REELS_COMMUN/STYLE_CAMERA.md`, chapitre v7). Vidéo `out/reel-11-v7.mp4` (35,5 s) · couverture `out/couverture.png` (pastille N°11).
Voix Zubenelgenubi (gemini-3.8-flash-tts), une prise (0 appel : prise du 8/12 réutilisée) ; frontière s5/s6 corrigée à la main (`force_end` dans story.json).

## Texte (7 phrases)
1. Huit outils vidéo IA testés. Voilà lequel prendre.
2. Une formation ? Synthesia. Une pub ? Runway. Des vidéos courtes ? CapCut. Un podcast ? Descript. Traduire tes vidéos ? HeyGen. Un article en vidéo ? Pictory.
3. Selon ton métier, maintenant.
4. Créateur solo ? CapCut. Équipe formation ? Synthesia. Marque multilingue ? HeyGen. Motion designer ? Runway. Podcaster ? Descript. Marketeur pressé ? InVideo.
5. Et attention aux pièges.
6. InVideo mange tes crédits. Synthesia coûte cher. Lumen5 a vieilli. Et Runway rate parfois ses vidéos.
7. Commente « match » : je t'envoie le comparatif !

## Scènes (tout vrai : captures du comparatif « HeyGen, CapCut ou Descript », reflex-ia.com)
| Scène | Montré | Caméra |
|---|---|---|
| intro | couverture photo + 8 logos en calques | animation d'ouverture |
| usages | les 6 cartes « cas d'usage » ; le bon outil s'entoure, le curseur pointe et clique | plan large, une seule glissade lente |
| métiers | la grille des 6 profils entière ; la carte du profil nommé s'entoure | plan fixe |
| pièges | le bloc « Red flags à éviter » entier ; l'outil nommé s'entoure en rouge | plan fixe |
| cta | « match » tapé, le comparatif arrive | — |

Plus de « Reflex IA » dans les scènes (couverture et intro gardées). Notes /20, prix et étoiles : non montrés. « Testés » et « huit » : repris de l'article source.
Chaîne : `python3 -I tts.py /tmp/v7-11` → `plan.py` → `node layers.cjs .` → `node assemble.cjs` → `events.cjs` → `qa.cjs` / `standard.cjs` → `synth.cjs` → `render.cjs` (flock) → `mix.py --sans-nappe --sfx 0.3`.

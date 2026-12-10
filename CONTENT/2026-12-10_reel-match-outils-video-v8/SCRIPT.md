# Reel n°11 v8 — « Outils IA de vidéo : le match » (10/12/2026)

Retour de Hari sur la v7 : « trop au but, les captures ne vont pas au format ; logos et classement comme avant ; métiers sous une autre forme ; finir par "retrouve le détail en commentant match" ».
Vidéo `out/reel-11-v8.mp4` (37,0 s) · couverture `out/couverture.png` (pastille N°11, inchangée) · voix Zubenelgenubi gemini-3.8-flash-tts, UNE prise (1 appel facturé : le CTA a changé), tempo 1,15 sur les 3 énumérations.

## Texte (5 phrases)
1. Huit outils vidéo IA testés. Voilà lequel prendre.
2. Une formation ? Synthesia. Une pub ? Runway. Des vidéos courtes ? CapCut. Un podcast ? Descript. Traduire tes vidéos ? HeyGen. Un article en vidéo ? Pictory.
3. Selon ton métier, maintenant. Créateur solo ? CapCut. Équipe formation ? Synthesia. Marque multilingue ? HeyGen. Motion designer ? Runway. Podcaster ? Descript. Marketeur pressé ? InVideo.
4. Et attention aux pièges. InVideo mange tes crédits. Synthesia coûte cher. Lumen5 a vieilli. Et Runway rate parfois ses vidéos.
5. Retrouve le détail de tout ça en commentant « match », et je t'envoie le comparatif !

## Scènes
| Scène | Forme |
|---|---|
| usages | format v5 : colonne des 8 logos à gauche, 6 cases blanches « si tu veux ça », le logo vole dans sa case quand la voix dit l'outil |
| métiers | AUTRE forme : un paquet de grandes cartes de profils qui défilent (une par métier), le logo s'ajoute dans la carte, un récap de 6 emplacements se remplit en bas |
| pièges | colonne des logos + 4 cases rouges (croix) |
| cta | 8 logos, « match » tapé dans un commentaire, le comparatif (PDF) arrive |
Plus de « Reflex IA » dans les scènes (couverture et intro gardées), fond pleine page à ronds flous 64 px, caméra fixe, sujet pleine hauteur. Instants des questions et des noms d'outils mesurés sur les silences de la voix (trim/*.wav). Logos : 5 vrais, InVideo/Pictory/Lumen5 en initiale (aucune source).

## Chaîne
`python3 -I tts.py /tmp/v8-11` → `plan.py` → `node assemble.cjs` → `events.cjs` → `qa.cjs` → `synth.cjs /tmp/v8-11` → `render.cjs` (flock) → `mix.py /tmp/v8-11 out/reel-muet.mp4 out/reel-11-v8.mp4 --sans-nappe --sfx 0.3`.
`story.json -> force_end {s2: 13.81}` : frontière corrigée à la main (« Pictory » collé à la phrase suivante) ; ne pas relancer tts.py sans ce réglage.
`mix.py` : `clean_tail` coupe aussi une salve finale (> 18 dB au-dessus de ce qui précède, ≤ 0,3 s) collée à la voix — c'était le « clic » de fin du CTA.

# SCRIPT — Reel n°5 v6 « 28 comparatifs d'outils IA » (7-8/12/2026, 60,8 s)

Style caméra validé sur le n°2 v6b (`../REELS_COMMUN/STYLE_CAMERA.md`). Voix Zubenelgenubi, `gemini-3.8-flash-tts`, **une seule prise** découpée par transcription ; pas de tempo général (seules les énumérations c2–c4 à 1,15). Mix `mix.py` du n°2 v6 (fondus, retrait du bout parasite de fin de prise) + correctif local de `clean_tail` (morceaux séparés de < 0,06 s fusionnés : la phrase k1 gardait un bout parasite coupé en deux par une fenêtre de silence exact).

## Texte (avant → après)
- o0+o1+o2 « Chaque outil IA se dit le meilleur, hein ! / Alors comment tu t'y retrouves… / J'ai fait 28 comparatifs… » → « 28 comparatifs d'outils IA. Un par type d'outil. » + « Parce que chaque outil se dit le meilleur. »
- s0 « … c'est complet ! » → « Je les ai faits avec un skill et un système. »
- s0b → « Une simple question à ChatGPT ou à Claude reste superficielle : elle ignore les paramètres de chaque type d'outil. »
- s2/s3/c1/c2–c4/tb1/u1/pf1/n2/n3 : mêmes idées, sans remplissage (« Franchement », « direct », « Attention »…). k1 : « Tu veux le même système ? » placé en fin de n3 (collé dans la prise), puis « Commente « comparatif »… ».

## Visuels (un sujet plein cadre ≥ 80 % de la hauteur, caméra qui va chercher le mot)
Vrai (captures reflex-ia.com) : tableaux voix IA / code / CRM (en-têtes de critères, notes /20, prix, avis), grilles cas d'usage et profils, page Guides (« 28 articles »), titres réels de SKILL_COMPARATIF_FACTORY.md, les 8 outils voix du tableau (onglets).
Reconstitué (`recon`) : éditeur du skill, discussion avec une IA (réponse d'exemple, étiquetée « Exemple »), barre d'onglets de la méthode manuelle.
Méthode manuelle : « À la main : un onglet par outil » — les 8 outils du vrai tableau ouverts un à un au clic.

## Contrôles
qa, chevauchements, débordements, err, standard : verts · −14,0 LUFS · 0 gel (d 1,5 s ; 0,5 s sur 3 s) · 0 chute > −20 dB → silence en 20 ms.
Limite : k1 transcrit « Commande comparatif … adapté » (accord 0,96) ; non écouté.

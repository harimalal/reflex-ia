# Reel Instagram 9:16 — « 285 pages non indexées » (avant / après du travail SEO d'indexation)

Source des chiffres : artefact « Atelier indexation SEO » (`https://claude.ai/artifact/9gH8zC8vfwPVP1W9UVHhCV`), `PLAYBOOK/2026-11-seo-indexation-gsc/` et `docs/seo-indexation/` (mesures de build du 10/11/2026).
Statuts : **mesuré** = relevé sur le build ou la preview Cloudflare du 10/11/2026 · **supposé** = choix de montage non mesuré (le dépôt ne documente aucune mesure de rétention ; seule règle écrite : « le résultat dans les 2 premières secondes, puis le mais »).

## Fiche technique

| | |
|---|---|
| Format | 1080×1920 (9:16), 30 fps, **42,0 s**, H.264 High, yuv420p, BT.709, `faststart` |
| Son | voix Google + bruitages + nappe (voir « Son »), AAC-LC stéréo 48 kHz 192 kb/s, **-14,3 LUFS**, crête vraie -1,1 dBTP ; la vidéo n'est pas ré-encodée par l'ajout du son |
| Versions | **avec son** : `out/reel-A-perte-son.mp4` (hook « perte ») · `out/reel-B-benefice-son.mp4` (hook « bénéfice »). Versions muettes : `out/reel-A-perte.mp4`, `out/reel-B-benefice.mp4`. Seules les 4 premières secondes diffèrent (image et voix), tout le reste est identique |
| Affiches | `out/poster-A.png` (t = 1,2 s) · `out/poster-B.png` (t = 1,8 s) : à choisir comme couverture |
| Zones sûres | haut 200 · bas 380 · gauche 84 · droite 150 px (valeurs TikTok du dépôt, « standard, pas officielles » : à confirmer pour les Reels). Tout le texte est dedans |
| Charte | fonds pastel un par scène (jamais deux voisins identiques), bleu nuit #0B1433 pour la fin, surligneur jaune #FFD93B, pastille REFLEX•IA, Inter 900. Aucun emoji |

## Les deux hooks (A/B à tester)

| | Écran | Pourquoi |
|---|---|---|
| **A — perte** | « 285 » (compteur 0→285, rouge) · « pages non indexées » · puis « Le rapport dit quoi. Pas pourquoi. » | Chiffre-choc dès la première image, puis le « mais » avant 2,5 s (règle du dépôt) |
| **B — bénéfice** | « 5 correctifs » · « 23 minutes » · « pour 285 pages » · puis le même « Le rapport dit quoi. Pas pourquoi. » | Promesse chiffrée côté résultat |
| C — écart (non rendu) | « Annoncé : 5 hypothèses. Obtenu : 4 en partie fausses. » | Accroche n°2 du dépôt (« l'écart »), à réserver à un 3e test |

Le choix entre A et B reste à trancher par Hari : rien dans le dépôt ne dit lequel retient le mieux. Les deux sont rendues pour un test A/B sur deux publications ou deux horaires.

## Script minuté (version A ; B ne change que 0–4 s)

| # | Temps | Texte à l'écran | Mouvement | Mécanisme de rétention | Source du chiffre |
|---|---|---|---|---|---|
| 1 | 0,0–4,0 | « 285 » · « pages non indexées » · « Le rapport dit quoi. Pas pourquoi. » | Compteur avec rebond, surligneur jaune balayé, battement du chiffre, carte qui monte à 2,4 s | **Résultat dans les 2 s puis le « mais »** (documenté) ; battement pour garder l'image vivante (supposé) | 285 : rapport GSC du 10/11/2026 |
| 2 | 4,0–9,5 | « 5 hypothèses au départ » · Filtres ?f= · JSON-LD /guides/ · Articles liés · Page /blog/ · Sitemap 153 URLs · « 4 en partie fausses » | 5 cartes en cascade, tampons ✕ ×4 puis ✓ ×1, texte barré | Boucle ouverte : lesquelles ? (supposé) | Artefact, tableau « Hypothèses du prompt face au code » ; 153 URLs |
| 3 | 9,5–14,5 | « Règle 1 : lire le code » · « 3 explorations en parallèle » · 3 pistes (slash/JSON-LD/liens · filtres/index/redirections · maillage) | 3 barres de progression de durées différentes, coches | Montre la méthode, tempo rapide (supposé) | Artefact, étape 1 « 3 agents en parallèle » |
| 4 | 14,5–20,0 | « Les filtres : déjà des boutons » · capture réelle du menu · AVANT `/comparatifs/?f=…` · APRÈS `/comparatifs/#f=…` (frappé caractère par caractère) · « 23 → 0 liens ?f= » | Zoom lent sur la vraie capture, surbrillance du menu, saisie de l'URL, chiffres qui s'enchaînent | Preuve visuelle réelle, première révélation (supposé) | 23 → 0 : `mesures-avant.txt` / `mesures-apres.txt` ; URLs : mêmes fichiers |
| 5 | 20,0–27,0 | **AVANT / APRÈS** : Fils d'Ariane sans slash 140 → 0 · Liens ?f= 23 → 0 · Redirections en chaîne 3 → 0 · Liens vers 9 articles 0 → 27 | Un curseur vertical balaie l'écran de droite à gauche : la moitié rouge devient verte, coches en cascade | Plan signature : le cœur du « avant-après » (supposé) | Artefact, tableau « Les mesures » |
| 6 | 27,0–31,5 | « Un compteur à 0 est suspect » · Premier comptage 0 · Second comptage 27 · « Recompter autrement. » | Secousse du 0 + triangle d'alerte, second compteur 0→27 | Retournement (supposé) | Playbook, « Pièges » : une regex a affiché 0 alors que les 27 liens existaient |
| 7 | 31,5–35,5 | « 5 étapes, 1 commit chacun » · Slash final · Filtres · Index · Redirections · Maillage · « ≈ 23 min » | Coches dessinées en cascade, minuteur 0→23 | Sentiment d'accompli, résumé de la méthode (supposé) | 5 correctifs ; ≈ 23 min : baseline 00:14 UTC → fusion 00:37 UTC |
| 8 | 35,5–39,5 | « Effet sur Google : à mesurer » · page de calendrier « DÉCEMBRE 2026 » · **8** · « Mesuré sur le build du 10/11/2026 » | Page de calendrier qui se retourne | **Limite obligatoire** (style du dépôt) + boucle ouverte vers un suivi | Contrôle GSC prévu le 08/12/2026 |
| 9 | 39,5–42,0 | « La méthode complète » · **reflex-ia.com** · puis « 285 » | Carte CTA qui monte, puis sort ; le « 285 » revient | Une seule CTA ; la fin reboucle sur le hook (re-visionnage, supposé) | Domaine : `astro.config.mjs` |

Débit de lecture (mots par seconde de scène) : 2,0 à 3,5 sur toutes les scènes, maximum 25 mots par scène (contrôlé, voir « Contrôles »).

## Son

**Voix** : Google Gemini TTS (`gemini-3.8-flash-tts`), voix **Charon** (grave, posée), français. Texte seul : une consigne de ton (« dis ceci d'un ton posé… ») est lue à voix haute par le modèle, donc écartée. Chaque phrase est un segment calé à son instant (`voice.json`), accéléré au plus de ×1,16 (limite ×1,18, hauteur conservée) pour tenir dans la fenêtre de son image.

| Instant | Phrase dite | Image synchronisée |
|---|---|---|
| 0,10 s | A : « Deux cent quatre-vingt-cinq pages non indexées. » · B : « Cinq correctifs, vingt-trois minutes. » | Compteur du hook |
| 2,45 s | « Le rapport dit quoi. Pas pourquoi. » | La carte « mais » monte |
| 4,40 s | « Cinq hypothèses au départ. » | Titre de la scène 2 |
| 7,90 s | « Quatre en partie fausses. » | Pastille rouge finale |
| 9,70 s | « Règle un : lire le code avant de croire le rapport. » | Scène 3 |
| 14,75 s | « Les filtres étaient déjà des boutons. » | Capture du menu |
| 17,55 s | « Vingt-trois liens, zéro. » | Le compteur 23 → 0 |
| 21,80 s | « Avant, après. » | Début du balayage du curseur |
| 23,85 s | « Cent quarante, zéro. Vingt-sept liens ciblés. » | Pulsations des coches |
| 27,30 s | « Un compteur à zéro est suspect. Recompter autrement. » | Scène 6 |
| 31,70 s | « Cinq étapes, un commit chacun. Environ vingt-trois minutes. » | Coches et minuteur |
| 36,00 s | « L'effet sur Google : à mesurer le huit décembre. » | Page de calendrier |
| 39,55 s | « La méthode complète. Reflex IA point com. » | CTA |

**Bruitages** (synthétisés dans `synth.cjs`, sans échantillon ni service externe) : un impact grave au chiffre du hook et à son retour final (41,45 s), un balayage à chaque changement de scène, des « pops » à l'entrée des cartes, des coups sourds sur les tampons ✕, des carillons sur les validations, une frappe rapide pendant la saisie de l'URL, un grand balayage montant pendant le curseur avant/après (21,7 → 23,7 s), un bip d'alerte sur le « 0 » suspect, un froissement de page pour le calendrier. Chaque cue est calée sur un événement de `reel.html` (commentaires dans le code).

**Nappe** : synthétisée, 120 bpm (un temps = 0,5 s, comme la grille des animations), accords Am – F – C – G de 4 s, grosse caisse douce sur les temps forts, charleston léger sur les contretemps. Elle baisse sous la voix (sidechain), tout comme les bruitages (plus légèrement). Le son finit en fondu court et reboucle sur l'impact du début.

**Mixage** : EBU R128 à deux passes, cible -14 LUFS (réel : -14,3 pour A, -14,4 pour B), crête vraie -1,1 dBTP, aucun écrêtage. Équilibre (estimation d'après les gains, non mesuré séparément après mixage) : voix en tête, bruitages environ 8 dB dessous, nappe environ 11 dB dessous.

**Vérification (sans écoute possible de ma part)** : chaque phrase a été transcrite en retour par Gemini (`gemini-3.5-flash`) : similarité ≥ 0,91 avec le texte, et la transcription du mixage final retrouve les 13 phrases dans l'ordre, malgré la musique et les bruitages. Les débuts de parole mesurés dans la piste voix seule coïncident avec les instants prévus ; aucun dépassement de fenêtre, aucun chevauchement.

**Prononciations à écouter** : « commit » est dit « commi » (la transcription donne « commis »), « Reflex » est dit comme « réflexe », « recompter » et « recomptez » se prononcent pareil. Si l'une de ces prononciations ne convient pas, on peut réécrire la phrase (par exemple « un envoi de code » à la place de « un commit »).

## Légende Instagram (proposition)

> 285 pages non indexées au rapport Search Console du 10/11/2026. Cinq correctifs, un commit chacun, mesurés avant et après : 140 → 0 fils d'Ariane sans slash, 23 → 0 liens ?f=, 3 cibles de redirection sans slash (chaînes) → 0, 27 liens ciblés vers 9 articles.
> Un compteur à 0 est suspect : recompter autrement.
> Limite : l'effet sur Google se mesure au prochain rapport, le 8 décembre.

Sans appât d'engagement (« commente », « like ») ni suspense creux, conformément à `SKILL_STYLE_ECRITURE.md`. L'URL n'est pas dans la légende : le dépôt n'a pas de règle écrite pour les Reels (à confirmer par Hari ; pour les carrousels, le lien va en commentaire).

## Contrôles effectués (`qa.cjs`, 30 instants par version, A et B)

- Tout nombre affiché appartient à la liste autorisée : 0, 1, 3, 4, 5, 8, 9, 10, 11, 23, 27, 140, 153, 285, 2026.
- Aucun mot banni (`scripts/content-qa.mjs`), aucun emoji, aucun « reflexi-ai.com » ; « reflex-ia.com » présent dans la CTA.
- ≤ 25 mots par scène, ≤ 4 mots par seconde (réel : 2,0 à 3,5).
- Tout texte visible est dans les zones sûres et figure dans le script déclaré de sa scène.
- MP4 : `ffprobe` (1080×1920, 30 fps, h264 High, 42,0 s, 1260 images, `moov` avant `mdat`) ; `freezedetect` : aucune plage quasi figée de plus d'1 s ; images clés extraites des MP4 et relues.

## Ce qui n'est pas vérifié

- **L'écoute elle-même** : je ne peux pas écouter l'audio. Timbre, naturel de la voix, équilibre voix / musique / bruitages et goût des bruitages sont à juger à l'oreille (réglages dans `mix.py` : gains de la nappe et des bruitages, ducking).
- Le mixage est normalisé pour Instagram (-14 LUFS) ; l'application peut ré-encoder le son.
- Le rendu dans l'application Instagram (recadrage, interface par-dessus l'image) : les zones sûres sont celles de TikTok, pas des valeurs officielles Reels.
- L'effet des mécanismes de rétention : aucune mesure n'existe dans le dépôt, ils sont marqués « supposé ».
- Le tu/vous : le texte est impersonnel (le dépôt ne tranche pas ; la 1re personne attribuerait le travail à Hari) : à valider.
- L'effet sur l'indexation : non mesuré avant le rapport du 08/12/2026. La vidéo ne l'annonce pas.
- Deux chiffres des sources se contredisent (« 10 pages » ou « 12 lignes » de canonical sans slash ; « 6 » ou « 4 » liens restants dans `src/content`) : ils ne figurent pas dans la vidéo.

## Reproduire ou modifier

```
cd CONTENT/2026-11-26_reel-seo-indexation
NODE_PATH=$(npm root -g) node qa.cjs                      # contrôles de contenu et de mise en page
NODE_PATH=$(npm root -g) node render.cjs --hook A --out out/reel-A-perte.mp4 --frames /tmp/frames-A
NODE_PATH=$(npm root -g) node render.cjs --hook B --out out/reel-B-benefice.mp4 --frames /tmp/frames-B --reuse /tmp/frames-A

# son (GOOGLE_API_KEY requise pour tts.py ; les segments déjà générés sont en cache dans audio/voice-raw/)
python3 -I tts.py /tmp/audio                              # voix + transcription de contrôle
node synth.cjs /tmp/audio                                 # bruitages et nappe
python3 -I mix.py /tmp/audio A out/reel-A-perte.mp4 out/reel-A-perte-son.mp4
python3 -I mix.py /tmp/audio B out/reel-B-benefice.mp4 out/reel-B-benefice-son.mp4
```

`reel.html` est piloté par le temps (`window.__setTime(t)`) : ouvrir `reel.html?hook=A&debug=1` dans un navigateur affiche les zones sûres. Aucune génération d'image ni de vidéo. La voix passe par l'API Gemini de Google (clé `GOOGLE_API_KEY` de l'environnement) : 22 appels de synthèse (dont 4 essais de voix au départ et 3 régénérations après correction) et environ 35 transcriptions de contrôle ; coût non relevé. Seul le texte des phrases est envoyé.

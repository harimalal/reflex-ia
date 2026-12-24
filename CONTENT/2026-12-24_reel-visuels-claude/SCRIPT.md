# Reel n°33 — « Ajoute un mot… et Claude te dessine la réponse » (24/12/2026)

Remix de la mécanique de `CONTENT/REELS_VEILLE/2026-12-24_remix-3/` (« Study anything with 15 visual codes », 32 s) : liste qui défile, mot courant surligné, barre de progression, un visuel par mot, récap, CTA commentaire démontré. Tout refait dans la charte Reflex IA (fond « puce », interface claude.ai reconstituée, contenus FICTIFS : Atelier Lumen, bougies).

## Hook (3 ouvertures rivales, skill hook-patterns)
- **Retenu — promesse + démonstration (H « un seul geste »)** : « Ajoute un mot… et Claude te dessine la réponse. » ; texte écran « Ajoute 1 mot. Claude dessine. » ; visuel : 4 visuels qui défilent dans claude.ai avec le mot surligné dans la bulle.
- Rival 1 — interruption : « Arrête de demander du texte à Claude. » (plus agressif, mais promet moins concret).
- Rival 2 — liste chiffrée : « Douze mots qui transforment Claude en graphiste. » (fort mais « graphiste » survend des schémas).

## Structure
Hook (0–3,5 s) → démonstration avant / après, comment le déclencher (3,5–9 s : même demande, pavé de texte, puis « Même chose, en schéma. » tapé et envoyé) → liste des 12 mots (9–31 s, 4 mots avec exemple oral puis un rythme qui accélère, liaisons « Mais encore. » / « Encore plus fort. ») → récap 12 vignettes + « aussi avec l'offre gratuite » → CTA commentaire.

## Voix (Sadachbia, gemini-3.8-flash-tts, une prise ; s15 et s16 en prises séparées) — minutage réel
| t (s) | Voix |
|---|---|
| 0.1 | Ajoute un mot… et Claude te dessine la réponse. |
| 3.6 | Regarde. Sans le mot : un pavé de texte. |
| 6.3 | Avec le mot : un schéma, prêt à montrer. |
| 9.2 | En feuille de route : ton lancement, étape par étape. |
| 11.8 | En organigramme : tes commandes, sans oubli. |
| 14.3 | En matrice de décision : le bon outil, noté. |
| 17.3 | En frise : ton salon, jour par jour. |
| 19.8 | Mais encore. |
| 20.4 | En entonnoir. |
| 21.5 | En iceberg. |
| 22.7 | En cycle. |
| 23.7 | En arbre. |
| 24.7 | Encore plus fort. |
| 25.7 | En carte mentale. |
| 26.9 | En infographie. |
| 28.1 | En modèle d'affaires. |
| 29.7 | En avant et après. |
| 31.2 | Et ça marche aussi avec la version gratuite. |
| 33.5 | Douze mots. Douze visuels. |
| 35.4 | Commente « visuel », et je t'envoie les douze formules. |

## Sources (faits cités)
- Visuels intégrés (graphiques, schémas, visualisations dans la conversation), toutes les offres : https://claude.com/resources/articles/claude-builds-visuals
- Artefacts (schémas, organigrammes, tableaux de bord…), offres Free à Enterprise : https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
- Les « mots » sont des formulations à ajouter à une demande, pas des commandes officielles. Chiffres et noms des visuels : exemples fictifs (étiquette « exemple fictif » dans la fenêtre).

## Limites
- Hook dit en 3,3 s (au-delà de la cible de 2,5 s) : la phrase entière porte la promesse.
- « Canevas » prononcé « Canva » par la voix → remplacé par « En modèle d'affaires » (prise séparée) ; « En avant, après » bégayé → « En avant et après » (prise séparée).
- Le rendu réel d'un visuel par Claude varie d'une demande à l'autre : nos visuels sont des reconstitutions.
- CTA : Hari doit avoir la ressource « les 12 formules » (les 12 demandes types) à envoyer en message à ceux qui commentent VISUEL.

## Chaîne
`voix/tts.py` (une prise) → `voix/cut.py` (frontières mesurées) → `voix/tts-new.py` s15/s16 + `voix/pick.py` → `voix/plan.py` → `events-voix.cjs` → `voix/synth.cjs` → `render-voix.cjs` (flock /tmp/render.lock) → `voix/mix.py` → couverture option 2 en 1re image (fondu 0,30–0,42 s). Couvertures : `couvertures/shot.cjs` (window.__cover(n)).
Coût Google : 1 prise complète + 3 prises séparées + transcriptions de contrôle.


---

# v2 (24/12/2026) — plus direct, liste à gauche / visuel à droite, deux versions

Retour de Hari : « Plus direct. Liste des visuels à gauche, l'image à droite, le mot mis en avant à chaque fois. Images premium. Une version dessinée en SVG/HTML, ou une version en génération d'images la moins chère possible. »

## Hook (skill hook-patterns)
- **Retenu : liste chiffrée, dite en 1,8 s** : « Douze mots qui font dessiner Claude. » ; titre fixe « 12 mots qui font **dessiner Claude** » ; visuel : la liste des 12 apparaît en cascade dès 0,1 s + un vrai visuel déjà dessiné à droite.
- Rival 1 — interruption : « Arrête de demander du texte à Claude. »
- Rival 2 — un seul geste : « Ajoute un mot… et Claude te dessine la réponse. » (3,3 s en v1 : trop long).

## Mise en page (celle de la source)
Titre fixe + progression « 04/12 » en haut ; colonne des 12 mots à gauche (mot courant : pastille numéro colorée, surlignage marqueur, léger grossissement ; les autres atténués) ; grande carte à droite (la demande avec le mot surligné, puis le visuel) ; nom + description en dessous ; sous-titres karaoké en bas. Plus d'avant / après long : 1,7 s de démonstration du déclencheur (la demande s'écrit, « en feuille de route » s'ajoute, surligné).

## Voix (Sadachbia, gemini-3.8-flash-tts, UNE prise, transcription de chaque phrase ≥ 0,9) — minutage réel
| t (s) | Voix |
|---|---|
| 0.0 | Douze mots qui font dessiner Claude. |
| 2.1 | Ajoute-en un à ta demande. |
| 3.8 | En feuille de route. |
| 5.5 | En organigramme. |
| 7.2 | En matrice de décision. |
| 8.9 | En frise. |
| 10.6 | Mais encore. |
| 11.4 | En entonnoir. |
| 13.0 | En iceberg. |
| 14.7 | En cycle. |
| 16.4 | En arbre. |
| 18.1 | Encore plus fort. |
| 18.9 | En carte mentale. |
| 20.6 | En infographie. |
| 22.3 | En modèle d'affaires. |
| 24.0 | En avant et après. |
| 25.6 | Douze mots. Douze visuels. |
| 27.8 | Commente visuel, et je t'envoie les douze formules. |

## Deux versions, même voix / même minutage
- **A — visuels dessinés (SVG/HTML)** : `video-v2/out/reel-33-v2-svg.mp4`. Cartes en relief (ombres douces multicouches, dégradés), icônes en pastilles, traits qui se dessinent, éléments qui arrivent un par un ; contenus Atelier Lumen (fictif, signalé).
- **B — illustrations générées** : `video-v2/out/reel-33-v2-ia.mp4`. 12 images `gemini-3.1-flash-lite-image` (le moins cher des modèles image de la clé, ≈ 0,0336 $ l'image d'après les tarifs relevés par des comparateurs publics — page de prix Google non joignable depuis la session), format 3:4, sans texte ; sens porté par la demande surlignée et le nom sous la carte. Script `video-v2/gen-img.py`, compteur `video-v2/img/compteur.txt` (12 / plafond 16), journal `video-v2/img/appels.log`.
- Couverture en 1re image (fondu 0,30–0,42 s) : option 2 (entonnoir) de chaque version, `video-v2/couvertures/<svg|ia>/`.

## Limites
- La démonstration du déclencheur (2,0–3,8 s) montre une carte encore vide (« Claude attend ta demande… »).
- Version B : les images illustrent le concept (entonnoir, iceberg…) sans données métier ; le rendu réel d'un visuel de Claude varie d'une demande à l'autre (version A = reconstitutions).
- CTA : Hari doit avoir « les 12 formules » à envoyer à ceux qui commentent VISUEL.

## Chaîne v2
`video-v2/voix/gen.py` (1 synthèse + coupe de la consigne + 18 transcriptions) → `voix/plan.py` → `events.cjs` → `voix/synth.cjs` → `render.cjs --mode svg|ia` (flock /tmp/render.lock) → `voix/mix.py` → couverture (ffmpeg overlay alpha=1, eof_action=pass). Appels Google : 1 synthèse vocale + 24 transcriptions (6 pour couper la consigne, 18 de contrôle) + 12 images.

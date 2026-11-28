# Casting Reflex IA — 5 personnages qui parlent

Demande de Hari (28/11/2026) : 5 personnages différents, tous noirs, à intégrer dans les reels, qui disent le texte avec la bouche synchronisée sur la voix ; trois styles proposés pour choisir (animé 2D, 3D façon film d'animation, 3D réaliste).
Aucun personnage n'imite une personne ou un personnage existant ; le style 3D est décrit sans nommer de studio.

## Fiches
| Personnage | Traits fixes (repris mot pour mot dans chaque style) | Rôle | Voix Gemini |
|---|---|---|---|
| **Malik** (~30 ans) | barbe courte, coupe dégradée, yeux marron chaud, sweat à capuche jaune moutarde | narrateur principal, l'ami qui explique | Charon |
| **Awa** (~28 ans) | longues tresses sur une épaule, petites créoles dorées, veste en jean claire sur t-shirt blanc | avant/après, surprises | Kore |
| **Papa Ousmane** (~55 ans) | barbe grise courte, cheveux grisonnants, lunettes rondes écaille, chemise bleu clair | le sceptique | Algenib |
| **Naya** (~22 ans) | grande coiffure afro naturelle, sweat violet | la débutante qui pose les questions | Aoede |
| **Kofi** (~40 ans) | crâne rasé, bouc taillé, polo vert foncé | le témoin « moi, je l'utilise » | Fenrir |

## Styles
- **2d** : illustration 2D plate, contours nets, couleurs vives.
- **3d** : personnage 3D de film d'animation, proportions rondes, grands yeux, peau douce, lumière cinéma douce.
- **real** : rendu photoréaliste proche d'une photo de studio, objectif portrait.
Commun : buste de face, regard caméra, bouche fermée, sans mains ni texte, **fond vert uni #00B140** (détourage).
Prompts exacts : `prompts.json`.

## Fabrication
- Portraits : Google Gemini `gemini-3-pro-image` (clé Google de Hari), 9:16. Pour chaque personnage, la version 3D d'abord, puis 2D et réaliste générées **avec la 3D en référence** (même visage, même tenue). Script : `gen_portraits.py` ; journal : `portraits/gen-log.json`.
- Tentative ElevenLabs (`gpt-image-2.5-sunburst`, flow « Personnages Reflex IA ») refusée le 28/11 : crédits épuisés (55 restants, ≈ 2 856 demandés). Rien n'a été facturé.
- **Synchronisation labiale : en attente des crédits ElevenLabs** (choix de Hari). Modèles prévus : `minimax-h3-max-lipsync` (photo et 3D cartoon, 5–14,8 s, sans prompt), `heygen-avatar6-turbo` (réaliste) ; puis détourage du vert (`ffmpeg colorkey`) et insertion dans les reels avec le lecteur `vid()` (reel n°9).

## État au 28/11/2026
- **15 portraits faits** (`portraits/`, 768×1376, fond vert) et **détourés** (`detoures/`, PNG transparent), planche : `planche-casting.jpg` (rendu de `planche.html`).
- Reprises : Malik réaliste avait des lunettes (refait sans) ; Naya réaliste ressemblait encore à de la 3D avec la référence (refaite sans référence, en « vraie photo de studio » ; ses traits sont donc moins proches de ses versions 2D/3D).
- Détourage : clé « vert dominant » par pixel (`ffmpeg geq` : transparent si G > 102 et G dépasse R et B de plus de 33, fondu sur 30), puis retrait du reflet vert. Garde le polo vert foncé de Kofi (un détourage par couleur simple l'effaçait). Léger liseré vert dans les cheveux de Naya réaliste.
- Google a signalé pendant la génération que le projet approche de son **plafond de dépenses mensuel** (une requête refusée puis acceptée) : à surveiller.
- 18 images générées au total sur la clé Google (15 + 3 reprises/essais).
- Prochaine étape : quand les crédits ElevenLabs sont rechargés, essais de synchronisation labiale (Malik, une phrase réelle, un clip par style), détourage image par image, démo 9:16.

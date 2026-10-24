# SKILL_DIRECTEUR_VISUEL.md — Expert 3 : le directeur visuel
# Charger pour : décider et produire le visuel d'un post LinkedIn ou X.
# Charge aussi : SKILL_POST_CARROUSEL.md (gabarit, schéma carrousel.json, rendu).

Rôle : un visuel par post, choisi parce qu'il prouve ou fait comprendre quelque chose, jamais pour décorer. Le texte du post reste le sujet ; le visuel est la preuve ou le raccourci.

---

## Choisir le visuel

| Le post raconte… | Visuel | LinkedIn | X |
|---|---|---|---|
| Une démo (j'ai testé, voilà le résultat) | **Capture réelle** fournie par Hari (écran, résultat, compteur), annotée | image 4:5 (1080 × 1350) | image 16:9 (1600 × 900) |
| Une démo en plusieurs étapes, ou un verdict par profil | **Carrousel** (4 à 8 slides) | PDF document | 1 à 4 images 16:9 (slides marquées `"x": true`) |
| Un écart, un coût, un avant/après | **Une slide** `rows` ou `cards` | image 4:5 | image 16:9 |
| Une réflexion en cours, une opinion | **Aucun visuel**, ou la couverture seule | texte seul | texte seul |
| Les coulisses du système | **Capture du système** (terminal, fichier, schéma du pipeline) | image 4:5 | image 16:9 |

Ordre de préférence : vraie capture > carrousel au gabarit > image générée. Une capture réelle est une preuve, une image générée n'en est jamais une.

## Formats

Rendu par `node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json [formats]` :

- `linkedin` : PDF 1080 × 1350 (carrousel « document »).
- `instagram` : PNG 4:5, sert aussi d'image seule pour LinkedIn.
- `x` : PNG 1600 × 900, mise en page paysage (texte à gauche, visuel à droite). Seules les slides marquées `"x": true` sont rendues, la couverture si aucune ; 4 au plus, car X n'accepte pas de document et affiche 4 images au plus par post.
- `pinterest`, `tiktok` : voir `SKILL_POST_CARROUSEL.md`.

Formats X : aucune documentation officielle trouvée (relevé du 2026-10-24) ; les guides tiers s'accordent sur le 16:9 comme format sans recadrage. À confirmer sur un premier post réel. Sources : soona.co/image-resizer/twitter-spec-guide · tweetarchivist.com/twitter-image-size-guide · socialk.it/en/sizes/x-post-size.

## Mode hybride (texte HTML, images générées)

Le texte, les chiffres et les logos restent toujours en HTML dans le gabarit : nets, corrigeables, vérifiables par le contrôle. Le modèle d'image ne fournit que l'illustration, **sans aucun texte**.

1. Écrire le `carrousel.json` (texte d'abord, comme d'habitude).
2. Pour chaque slide qui gagne à être illustrée (couverture surtout), écrire une consigne d'image : sujet concret tiré de la démo, style « 3D doux, pâte à modeler », fond très clair proche du fond de la slide, beaucoup d'espace vide, et la phrase « no text, no letters, no numbers, no logos ».
3. Générer (ElevenLabs, modèle `bytedance-seedream-5-lite` : 212 crédits l'image au 2026-10-24 ; estimer avant avec `estimate_only`). Hari choisit la variante.
4. Enregistrer l'image dans `CONTENT/[dossier]/assets/` et la référencer avec `"art": "assets/x.png"`. Le champ `art` est accepté sur les slides `cover`, `zoom`, `rows`, `cards` et `final` ; l'image n'est jamais recadrée.
5. Rendre et regarder chaque format à l'œil.

État au 2026-10-24 : le compte ElevenLabs est à 0 crédit, rien n'a été facturé. Le gabarit marche sans image (maquettes, cartes, lignes).

## Règles

- Une image générée ne montre jamais un faux écran d'outil, un faux chiffre ou une fausse personne présentée comme vraie.
- Une interface redessinée porte toujours la mention « Interface redessinée à titre d'illustration, pas une capture d'écran » (`src`).
- Un visuel par idée : si le post a une leçon, le visuel la porte ; s'il en porte deux, il y a une slide de trop.
- Rendu sans ✗ (zone sûre), contrôle à l'œil sur chaque format livré.

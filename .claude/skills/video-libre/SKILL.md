---
name: video-libre
description: Moteur nu pour inventer un univers visuel entier (jeu en pixels, foule miniature, tableau à palettes, affiche typographique, radiographie…) quand aucun modèle vidéo existant ne convient ou quand Hari demande « un style différent ». Fournit le temps, la voix, les sous-titres, les bruits, la planche et le rendu ; tout le reste s'écrit dans film.html.
---
# Vidéo libre : un film, un univers

Lot témoin : `CONTENT/2026-12-27_lot-cinq-styles/` (n°55 à 59), cinq styles sans rapport entre eux.

## Un dossier de film
- `contenu.json` : `voix`, `sous` (`/` = nouvel écran, `|` = ligne, `*mot*` = accent), `avant` (silence avant chaque phrase), `fin`, `bruits` (niveau de tous les bruitages, 1 par défaut ; 0.75 si la voix est couverte).
- `film.html` : toute l'image. Il importe `/libre/libre.js` et appelle `film({prepare(S,T){…}, image(t,S,T){…}})`.
- `sons.py` (facultatif) : un bruit = une fonction sans argument, avec `tt, no, bp, lp, nrm, SR` déjà là.

```html
<div id="sub"></div>
<script type="importmap">{"imports":{"three":"/papier/lib/three.module.js"}}</script>
<script type="module">
import {film,son,suite,seg,io,out,pose,rebond,cl,mix,alea,fr} from '/libre/libre.js';
film({ async prepare(S,T){ /* construire la scène ; son(S.hook,'pose',.7,panoramique) */ },
       image(t,S,T){ /* tout recalculer depuis t : le rendu se fait dans le désordre */ } });
</script>
```
`S.scene` et `S.scene_f` : début et fin de chaque phrase, calés sur la vraie voix. `T.total` : durée.
Polices : `/moteur/fonts/…`, `/papier/fonts/…`, ou un `.woff2` dans le dossier du film.

## Film avec présentateur : partir de `dom.js` et `dom.css`
Un film en simples sections HTML, sans 3D (exemples : `CONTENT/2026-12-28_lot-presentateur/60…65`). `<link rel="stylesheet" href="/libre/dom.css">` puis :
```js
import {$,$$,met,flot,vient,secoue,tape,scenes,quand} from '/libre/dom.js';
joue=scenes(S,T,{hook:(u,t)=>{…},demande:(u,t)=>{…}});   // <section id="hook"> affichée le temps de sa phrase ; <h1 data-t="ligne|*accent*">
quand(S,T)('demande','cinq idées')                        // instant où le mot est dit, pris dans `sous` (apostrophe ’)
```
- Tout ce qui compte entre y = 110 et y = 1230 ; pas de `#sub` : le présentateur pose les sous-titres.
- Chaîne complète d'un film (fond, son, présentateur, contrôle) : `bash CONTENT/2026-12-28_lot-presentateur/outils/produire.sh 60-reservations`.
- Ne jamais relire une position dans `style.transform` sans accepter les espaces : le navigateur réécrit le texte.

## Commandes
```bash
M=.claude/skills/video-libre
python3 -I .claude/skills/video-moteur/voix.py $D/contenu.json
node $M/rendre.cjs $D planche $D/planche.jpg --t 0 1.2 3 --col 6 --l 330     # --t c = une image par phrase
flock /tmp/render.lock node $M/rendre.cjs $D video $D/film.mp4                # un rendu à la fois
node $M/rendre.cjs $D son $D/film.mp4                                         # refait le son seul
node $M/rendre.cjs $D couverture $D/couverture.png --t 0.3
bash CONTENT/REELS_COMMUN/controle-reel.sh $D/film.mp4
```

## Ce qui reste signé Reflex IA, quel que soit l'univers
- **Orange #D97757 = ce que Claude trouve**, le mot accentué et le mot à commenter. Rien d'autre n'est orange.
- La vraie phrase à recopier, complète et immobile au moins 2,5 s.
- Un vrai test, une fausse piste, un retournement, une vérification faite par le spectateur.
- « Commente X », et une dernière image qui répond à la première.
- Voix A (Sadachbia enjouée), un geste = un bruit, aucune musique.

## Inventer un univers
1. Le style **montre le mécanisme** du sujet : une file de gens pour des messages, un train sans conducteur pour une tâche sans responsable.
2. Il n'a jamais servi (`CONTENT/REELS_FILE/registre.json`).
3. Il a son propre mouvement, sa propre matière, son propre bruit. Changer les couleurs ne suffit pas.
4. **Fond : celui des premiers reels Reflex IA, toujours** (Hari, 29/12/2026 : « interdit les fonds colorés »). Pêche, rose et bleu très pâles et très flous : `CONTENT/2026-12-29_lot-tendances/outils/clair.css` et `clair.js`, `mkc.sh` pour créer un film. La variété vient du **format**, un format différent par vidéo, choisi par la `reel-factory`, jamais de la couleur du fond.
5. Des chiffres à l'échelle : 23 personnes = 23 silhouettes.

## Texte oral
Le texte s'écrit avec le skill `script-ami` : comme à un ami, compréhensible les yeux fermés, chaque plan raconté, structure de rétention, fin « Commente X, je t'envoie le système à copier-coller ». Il explique aussi comment refaire la voix d'un film fini sans toucher aux images (`contenu-oral.json`).

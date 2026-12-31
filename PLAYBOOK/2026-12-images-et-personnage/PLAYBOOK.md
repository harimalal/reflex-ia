# Playbook : Images et présentateur

> Fabriqué par `PLAYBOOK/_atelier/generer.py` depuis `_atelier/contenu/2026-12-images-et-personnage.py`. Pour corriger : modifier ce fichier, puis relancer.

Comment le présentateur des vidéos est passé de cinq dessins au hasard à un personnage qui parle, cligne des yeux et bouge les mains. Avec toutes les versions, les vrais prompts, et la fabrication des autres images.

Version à regarder : `index.html` (galerie) · version à raconter : `SLIDES.html` · historique : `SESSION_LOG.md`.

## Du premier dessin au personnage validé

Chaque étape répond à une phrase de Hari. Clique une planche pour l'agrandir.

### Avant lui : un casting mis de côté

Cinq personnages, trois styles chacun. L'animation des lèvres par un service payant demandait environ 2 856 crédits, il en restait 55 : rien n'a été lancé.

Planches : [Le casting de novembre](../_atelier/img/p-personnages-planche-casting.webp)

Dossiers : `CONTENT/PERSONNAGES/CASTING.md`

### 1. Cinq styles

« Il faut qu'on trouve un petit personnage qui parle en bas, en même temps que la vidéo. »

Planches : [Vecteur, BD, 3D, pâte à modeler, autocollant](../_atelier/img/p-personnages-presentateur-planche.webp)

### 2. Moins convenu, sans stéréotype

Planches : [V2 · dix propositions](../_atelier/img/p-personnages-presentateur-planche-v2.webp) · [V3 · huit modèles « bidouilleur »](../_atelier/img/p-personnages-presentateur-planche-v3.webp)

Aucun ne convenait : « laisse tomber, prends ces photos ». Les photos servent de modèle pour un dessin ; elles restent hors du dépôt.

### 3. D’après photos, avec un micro

Planches : [V4 · six styles](../_atelier/img/p-personnages-presentateur-planche-v4.webp) · [V5 · 40 ans, visage plus carré](../_atelier/img/p-personnages-presentateur-planche-v5.webp) · [V6 · polos de couleur](../_atelier/img/p-personnages-presentateur-planche-v6.webp)

### 4. Les détails du polo

Planches : [V7 · R royal, croix](../_atelier/img/p-personnages-presentateur-planche-v7.webp) · [V8 · sans croix](../_atelier/img/p-personnages-presentateur-planche-v8.webp) · [V9 · couture noire](../_atelier/img/p-personnages-presentateur-planche-v9.webp)

Croix enlevée, col blanc enlevé, logo rétréci. On ne change qu'une chose à la fois, sinon le visage dérive.

### 5. « Je valide le 05 »

Planches : [V10 · dix poses, la 05 retenue](../_atelier/img/p-personnages-presentateur-planche-v10.webp) · [V11 · validé, cinq couleurs](../_atelier/img/p-personnages-presentateur-planche-v11.webp)

**À garder :** à partir d'ici, on ne redessine plus : chaque nouvelle image part de celle-ci.

### 6. Il parle et il bouge

Essais : [Essai 1 · trop haut, buste coupé](../../CONTENT/PERSONNAGES/presentateur/test/test-bouche-positions.mp4) · [Essai 2 · mains détachées, refusé](../../CONTENT/PERSONNAGES/presentateur/test/test-v2-tiers-bas.mp4) · [Essai 3 · poses complètes](../../CONTENT/PERSONNAGES/presentateur/test/test-v3-poses.mp4) · [Essai 5 · validé](../../CONTENT/PERSONNAGES/presentateur/test/test-v5-poses-animees.mp4)

Planches : [Les huit poses finales](../_atelier/img/x-poses.webp) · [Les cinq bouches finales](../_atelier/img/x-bouches.webp)

Sur les bras : trop petits, puis trop musclés, puis « affinés, dessinés, pas gonflés ».

### 7. Il devient un skill

Essais : [Essai du skill, polo bordeaux](../../CONTENT/PERSONNAGES/presentateur/test/essai-skill-bordeaux.mp4) · [Avec ses sous-titres validés](../../CONTENT/PERSONNAGES/presentateur/test/sous-titres-couleur.mp4)

Planches : [En situation sur six sujets](../_atelier/img/p-2026-12-28-planche-presentateur-planche.webp)

Dossiers : `.claude/skills/presentateur-reflexia`, `CONTENT/PERSONNAGES/presentateur`

## Refaire un personnage, étape par étape

1. **Montrer des styles, pas un personnage** : cinq images très différentes. On cherche la direction.
2. **Donner une vraie référence** : une photo bien éclairée vaut dix descriptions. Elle ne va jamais dans le dépôt.
3. **Demander une liste de détails** : âge, forme du visage, lunettes, col, logo, micro.
4. **Changer une chose à la fois** : « garde tout identique, change seulement le col ».
5. **Faire valider une image unique** : elle devient la base de toutes les autres.
6. **Générer les poses depuis cette base** : bras et mains dessinés avec le corps, jamais collés après.
7. **Dessiner cinq bouches** : fermée, petite, grande, ronde, sourire. Le son choisit laquelle.
8. **Ajouter la vie** : clignement toutes les 5 à 8 s, tête qui penche, geste posé toutes les 5 à 6 s, doigts selon les chiffres du texte.
9. **Contrôler les déformations** : le script refuse si un trait se plie ou se dédouble.

**Regarder à chaque image**

- [ ] Cinq doigts par main, bien attachés
- [ ] Mêmes lèvres que l’image validée
- [ ] Logo R entier et doré
- [ ] Bas du buste hors de l’image
- [ ] Micro qui ne cache pas la bouche
- [ ] Même trait noir, même contour blanc
- [ ] Bras fins, pas gonflés

## Les prompts exacts

Modèle utilisé : `gemini-3.1-flash-lite-image`. Textes repris des scripts, sans retouche.

**La pose validée (n°05)**

```text
Redraw this same illustrated man in exactly the same style (bold black outlines, flat colours, thick white sticker outline, plain flat orange background). Same face, short black hair, trimmed beard, age 40, same skin tone, same polo collar shape with black stitching, solid navy blue polo, no logo, no text, no jewellery. LIPS: much lighter and natural, soft warm rosy brown, with only a thin soft brown line, never black or dark; mouth slightly open as if talking. NEW POSE: thumbs up with one hand low on the viewer's left, big smile. NEW MICROPHONE: a small black lavalier clip microphone on the collar, no boom arm. The microphone never hides the mouth. Keep the viewer's right side of the upper chest (where a logo would go) free of hands and microphone. Anatomically correct hands with five fingers.
```

**Changer le col et le micro**

```text
Edit this flat vector illustration. Keep absolutely identical: the face, lips, smile, hair, beard, pose, thumbs-up hand, sticker outline, background and style. Change only two things: (1) the polo collar becomes a classic normal polo shirt collar: two folded-down collar flaps, neat, open at the neck with a short button placket, fine black stitching. Solid navy polo, no logo, no text. (2) remove the small clip microphone and add a black dynamic podcast microphone on an articulated boom arm coming from the left edge, low, pointing toward his mouth. It stays low and never hides the mouth, the thumb or the upper chest on the viewer's right.
```

**Garder tout, affiner les bras**

```text
Edit this illustration. Keep absolutely everything identical and pixel-aligned: face, head size and position, hair, beard, neck, collar, microphone, colours, bold black outlines, white sticker border, plain orange background, framing and scale. Change ONLY the arms and shoulders: His arms are lean and toned, masculine but NOT bulky and NOT swollen: the same slim volume as a normal fit man, only slightly firmer than in this picture, with one or two thin drawn lines that suggest the muscle definition. Flat clean drawing, no rounded bulging biceps, no big shoulders. Hands masculine and well drawn, normal size, fingers not thick. 
```

**Les objets du papier découpé**

```text
1950s magazine advertising studio photograph, crisp focus, strong directional light from the upper left, rich contrast and clear tonal modelling, the subject completely isolated on a perfectly flat uniform saturated chroma green background (#00B140), no cast shadow on the background, no gradient, whole subject inside the frame with margins, absolutely no text, no letters, no numbers, no logo, no watermark. Subject: [ton objet, vu de face, sans texte]
```

## Comment il parle sans service payant

Tout est calculé sur la machine, à partir du fichier de voix.

| Élément | Comment |
|---|---|
| Bouche | le volume et la hauteur du son choisissent une des cinq formes |
| Silence | bouche fermée ou sourire |
| Yeux | un clignement toutes les 5 à 8 secondes |
| Tête | penche et tourne un peu ; dit non sur une négation |
| Mains | sept humeurs : accroche, étapes, explication, négation, affirmation, calme, appel |
| Place | tiers bas, tantôt à gauche, tantôt à droite |
| Polo | marine, noir, bordeaux, vert ou anthracite, différent de la vidéo d’avant |

## Les autres images des vidéos

### Le collage photo

Bouche, oreille, micro, papier déchiré : quatre objets par image générée, sur fond uni, puis un script les découpe et les passe en noir et blanc.

Résultat : [N°100](../_atelier/img/p-video-100.webp) · [Le mini-film d’essai](../_atelier/img/mf-s07-collage.webp)

**À garder :** des objets et des morceaux d'image, jamais une vraie personne. ≈ 0,034 $ la feuille de quatre objets.

Dossiers : `.claude/skills/video-styles/moteur`

### La troupe en papier

On demande une photo de studio des années 1950 sur fond vert uni, puis un script retire le vert, passe l'image en trame d'encre et ajoute un bord blanc.

Résultat : [Les pièces de la troupe](../_atelier/img/x-troupe.webp) · [N°50](../_atelier/img/c-50.webp) · [N°53](../_atelier/img/c-53.webp)

**À garder :** générer l'objet seul et sans texte, puis l'animer en code. Plafond fixé à 16 images.

Dossiers : `.claude/skills/video-papier/src-images`, `.claude/skills/video-papier/troupe`

### Images générées ou dessin en code ?

Le même reel fait des deux façons. Le dessin en code a gagné : plus net, plus homogène, corrigeable, gratuit.

Planches : [Avec images générées (≈ 0,40 $)](../_atelier/img/p-2026-12-24-reel-visuels-claude-planche-33-v2-ia.webp) · [Avec dessin en code](../_atelier/img/p-2026-12-24-reel-visuels-claude-planche-33-v2-svg.webp) · [Version retenue](../_atelier/img/p-2026-12-24-reel-visuels-claude-planche-33-v4.webp)

**À garder :** l'image générée sert quand il faut une matière ou un visage. Pour un écran, un schéma ou un objet simple, on dessine en code.

## Les refus, et ce qu’ils ont donné

| Refusé | Règle |
|---|---|
| Buste coupé visible | tiers bas, bas du corps hors de l’image |
| Mains flottantes | une image complète par pose |
| Bras dessinés par le code | même dessin partout, édité depuis `repos.png` |
| Bras gonflés | fins, deux traits de muscle au plus |
| Lèvres trop claires | couleur recalée sur le modèle 05 |
| Croix, col blanc, gros logo | polo uni, couture noire, petit R doré |
| Animation par un service payant (« Non, pas vidIQ ») | animation locale |

## Les demandes à redire

**Ajouter une pose**

```text
Ajoute la pose « [nom] » au présentateur : [ce que font les bras].
Pars de l'image de repos validée, ne change que les bras.
Montre-moi l'image avant de l'utiliser.
```

**Créer un autre personnage**

```text
Propose 5 styles très différents pour [personnage], en une planche.
Ensuite on en choisit un et on ne change qu'un détail à la fois.
Quand je valide, génère les poses et les bouches à partir de cette image, puis fais un test de 10 secondes avec ma voix.
```

---
Sources : scripts de `CONTENT/PERSONNAGES/presentateur/`, skill `presentateur-reflexia`, heures de l'historique git, retours de Hari. Les photos de référence ne sont ni montrées ni stockées. Mise à jour du 31 décembre 2026.

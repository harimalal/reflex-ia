# Playbook : Créer une planche vidéo

> Fabriqué par `PLAYBOOK/_atelier/generer.py` depuis `_atelier/contenu/2026-12-creer-une-planche.py`. Pour corriger : modifier ce fichier, puis relancer.

Une planche, c'est une seule image qui montre les moments clés d'une vidéo. Hari répond oui ou non en dix secondes, et rien n'est dépensé avant. Voici comment on la fabrique, avec toutes celles qui ont servi.

Version à regarder : `index.html` (galerie) · version à raconter : `SLIDES.html` · historique : `SESSION_LOG.md`.

## À quoi elle sert

- **Décider tôt** : changer une planche prend quelques minutes ; refaire une vidéo finie oblige à reprendre voix, rendu et contrôles.
- **Voir ce que verra le spectateur** : les images sortent du même code que la vidéo : ce n'est pas un croquis, c'est le vrai rendu arrêté sur image.
- **Comparer sans se perdre** : tout est côte à côte et numéroté. Hari répond « 4 oui, 7 non ».

## Sept planches, sept questions

On ne montre pas la même planche selon ce qu'on veut faire trancher.

| Planche | La question posée | Combien d’images | Exemple |
|---|---|---|---|
| **Planche de sujets** | Quels sujets, dans quels styles ? | 1 image par sujet, 6 au plus | sujets A à F |
| **Planche de styles** | Quel univers visuel ? | 6 images par style | formats A à D |
| **Planche d’ouvertures** | Est-ce que les 6 premières secondes accrochent ? | 9 images, de 0 à 6 s | n°26 v6 |
| **Planche en trois moments** | Est-ce que l’image raconte, sans texte ? | 3 images par style : début, preuve, fin | classements n°93 à 96 |
| **Planche de film** | Est-ce qu’on comprend l’histoire ? | 12 à 18 images | n°55 à 59 |
| **Planche de lot** | Est-ce que les vidéos du lot sont assez différentes ? | une ligne par vidéo | n°40 à 42 |
| **Planche de couvertures** | Laquelle donne envie de cliquer ? | 3 à 4 options, plus le recadrage 3:4 et la miniature 300 px | n°31, 33, 34 |

## La fabriquer en huit étapes

1. **Écrire une phrase par image** : ce qu'on voit, pas ce qu'on pense. Si la phrase est abstraite, l'image le sera.
2. **Partir d’un moment réel** : un mail reçu, un dossier en vrac, un contrat à signer. L'outil est ouvert et la phrase exacte est à l'écran.
3. **Choisir les instants** : trois dans les 2 premières secondes, puis un par scène, puis la fin.
4. **Réserver la place du présentateur** : titres au-dessus de y = 1230 ; tout ce qui est sous y = 1250 est à lui.
5. **Dessiner en vraie taille** : chaque scène en 1080×1920, dans une page HTML ou dans le modèle vidéo.
6. **Assembler** : vignettes de 330 à 540 px de large, un numéro ou une lettre et un nom sous chacune.
7. **Regarder en grand** : ouvrir trois ou quatre images à 100 % et corriger avant d'envoyer.
8. **Envoyer et s’arrêter** : une seule image, une seule question. Aucune voix, aucun rendu avant la réponse, qui est notée dans le fichier `VALIDE`.

**Avant de l’envoyer**

- [ ] Le titre se lit en miniature
- [ ] Rien de coupé, rien de vide
- [ ] Les images sont vraiment différentes les unes des autres
- [ ] On comprend sans le son et sans explication
- [ ] Les exemples sont du business en ligne, avec « exemple » écrit si c’est inventé
- [ ] Aucun texte ne passe sous le présentateur
- [ ] Aucun nom de projet privé ni de client
- [ ] Le lot mélange clair et coloré, et plusieurs styles

## Les commandes

Trois chemins selon la vidéo. Aucun ne déclenche d'appel payant.

**Avec un modèle existant**

```text
cd .claude/skills/video-agentique
python3 atelier.py modeles
python3 atelier.py lot "<thématique>" ecran-biais stylo feuille-de-route
# remplir les contenu.json
python3 atelier.py verifier CONTENT/<date>_lot-<theme>
python3 atelier.py planches CONTENT/<date>_lot-<theme>
# -> planche-lot.jpg : l'envoyer à Hari et s'arrêter
```

**Pour un univers inventé**

```text
M=.claude/skills/video-libre
node $M/rendre.cjs $D planche $D/planche.jpg \
  --t 0 0.8 1.6 4 7 10 14 18 22 26 30 34 --col 6 --l 330
# --t c : une image par phrase de la voix
```

**Une planche de sujets, avec le présentateur**

```text
# planche.html : une <section id="s1"> de 1080×1920 par sujet
# REGLAGES dans planche.py : (polo, humeur, côté) par sujet
python3 CONTENT/2026-12-28_planche-presentateur/planche.py
# -> planche.jpg, présentateur incrusté par le vrai skill
```

**Retrouver la planche d’une vidéo finie**

```text
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 film.mp4)
ffmpeg -i film.mp4 -vf "fps=12/$D,scale=260:-2,tile=6x2:padding=10" \
  -frames:v 1 planche.jpg
```

## Les planches, et ce qu’elles ont fait décider

Clique pour agrandir. Les planches de chaque reel sont aussi dans le playbook « Styles et formats des reels ».

### Douze styles sur une planche

Même présentateur, même cadre, douze rendus. Hari a répondu par des numéros : 1, 2, 3, 7, 8, 11, 12.

Planches : [Les 12 styles](../_atelier/img/p-2026-12-30-planche-styles-planche-styles.webp)

« On s'en fout de la véracité, je veux juste une maquette » : une planche de styles peut utiliser des chiffres d'exemple.

**À garder :** une planche de styles compare des styles, rien d'autre.

Dossiers : `CONTENT/2026-12-30_planche-styles`

### Classements : dix styles, puis cinq en trois moments

Dix images du même classement, cinq numéros validés, mais notés « 5 sur 10, en rendu et en visual telling ». Trois moments par style ont montré l'histoire qu'une seule image cachait.

Planches : [Dix styles classiques](../_atelier/img/cl-10-styles.webp) · [1 · typographie géante](../_atelier/img/cl-n2-1-typo-geante.webp) · [2 · cartes, validé](../_atelier/img/cl-n2-2-cartes.webp) · [3 · tableau](../_atelier/img/cl-n2-3-tableau.webp) · [4 · duel](../_atelier/img/cl-n2-4-duel.webp) · [7 · studio 3D](../_atelier/img/cl-n2-7-studio-3d.webp)

**À garder :** une image pour choisir un style, trois pour juger un récit : le début, la preuve, la fin.

Dossiers : `CONTENT/2026-12-29_lot-classements`

### Sujets A à F, avec le présentateur

Six sujets, six styles, cinq couleurs de polo. Un seul fichier HTML et un script d'assemblage.

Planches : [Sujets A à F](../_atelier/img/p-2026-12-28-planche-presentateur-planche.webp)

Deux défauts corrigés avant l'envoi : les bouches restaient figées en « o » (on capture maintenant à un moment de silence), et le cercle rouge ne tombait pas sur le bon mot.

**À garder :** montrer le présentateur tel qu'il sera, pas un dessin à sa place.

Dossiers : `CONTENT/2026-12-28_planche-presentateur`

### Lot éducatif : dix sujets, six gardés

« 1 non, 2 non, 3 non, 4 oui, 5 bon, 6 oui, 7 non, 8 oui, 9 oui, 10 oui. »

Première planche de chaque sujet : [Sujet 1 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-01.webp) · [Sujet 2 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-02.webp) · [Sujet 3 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-03.webp) · [Sujet 4 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-04.webp) · [Sujet 5 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-05.webp) · [Sujet 6 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-06.webp) · [Sujet 7 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-07.webp) · [Sujet 8 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-08.webp) · [Sujet 9 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-09.webp) · [Sujet 10 · gardé](../_atelier/img/p-2026-12-26-lot-creatif-educatif-planches-planche-10.webp)

Quatre vidéos évitées grâce à une image chacune. Les six gardées sont devenues les n°44 à 49.

Dossiers : `CONTENT/2026-12-26_lot-creatif-educatif`

### Les six gardés, refaits, et les quatre écartés

Entre les deux passages, tous les exemples ont changé : plus de commerce ni d'artisan, seulement du business en ligne.

Planches : [Sujet 4 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-04-planche.webp) · [Sujet 5 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-05-planche.webp) · [Sujet 6 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-06-planche.webp) · [Sujet 8 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-08-planche.webp) · [Sujet 9 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-09-planche.webp) · [Sujet 10 · planche finale](../_atelier/img/p-2026-12-26-lot-creatif-educatif-10-planche.webp) · [Sujet 1 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-ecartes-01-planche.webp) · [Sujet 2 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-ecartes-02-planche.webp) · [Sujet 3 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-ecartes-03-planche.webp) · [Sujet 7 · écarté](../_atelier/img/p-2026-12-26-lot-creatif-educatif-ecartes-07-planche.webp)

**À garder :** un refus sur l'exemple n'est pas un refus du design : on change le cas, pas le style.

### Cinq univers en planche de film

Dix-huit images par film environ, dont trois dans les deux premières secondes. Chaque film a été corrigé sur planche avant sa vidéo.

Planches : [N°55](../_atelier/img/p-2026-12-27-lot-cinq-styles-55-boss-planche.webp) · [N°56](../_atelier/img/p-2026-12-27-lot-cinq-styles-56-file-planche.webp) · [N°57](../_atelier/img/p-2026-12-27-lot-cinq-styles-57-depart-planche.webp) · [N°58](../_atelier/img/p-2026-12-27-lot-cinq-styles-58-paye-planche.webp) · [N°59](../_atelier/img/p-2026-12-27-lot-cinq-styles-59-scanner-planche.webp) · [N°58 · vérifié sur la vidéo](../_atelier/img/p-2026-12-27-lot-cinq-styles-58-paye-planche-video.webp)

Dossiers : `CONTENT/2026-12-27_lot-cinq-styles/COMMUN.md`

### Quatre styles à comparer

Même mise en page pour les quatre : on compare le style, pas la présentation.

Planches : [A · Motion design](../_atelier/img/p-2026-12-26-planches-formats-planche-a-motion-design-svg.webp) · [B · Histoire au trait](../_atelier/img/p-2026-12-26-planches-formats-planche-b-histoire-au-trait.webp) · [C · Plan de métro](../_atelier/img/p-2026-12-26-planches-formats-planche-c-tier-list-metro.webp) · [D · Quiz en lettres](../_atelier/img/p-2026-12-26-planches-formats-planche-d-typo-quiz.webp)

Dossiers : `CONTENT/2026-12-26_planches-formats/PLANCHES.md`

### Lot de trois, une ligne par vidéo

Le coup d'œil dit tout de suite si deux vidéos se ressemblent trop.

Planches : [N°40, 41, 42](../_atelier/img/p-2026-12-26-lot-cas-pratiques-planche-lot.webp) · [Modèles 1 à 3](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-1.webp) · [Modèles 4 à 6](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-2.webp) · [Modèles 7 à 9](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-3.webp)

### Planches d’ouverture du n°26

Neuf images pour les six premières secondes. C'est là que la vidéo jugée « exceptionnelle » s'est jouée.

Planches : [Ouverture v6, retenue](../_atelier/img/p-2026-12-16-reel-agents-code-planche-26-v6-hook.webp) · [Ouverture v5](../_atelier/img/p-2026-12-16-reel-agents-code-planche-26-v5-hook.webp) · [Piste A](../_atelier/img/p-2026-12-16-reel-agents-code-planche-26a.webp) · [Piste B](../_atelier/img/p-2026-12-16-reel-agents-code-planche-26b.webp)

**À garder :** quand le doute porte sur l'accroche, on ne montre que l'accroche.

## Les pièges déjà rencontrés

| Ce qui s’est passé | La parade |
|---|---|
| Bouches figées en « o » sur toute la planche | capturer l’image à un moment de silence (1,5 s) |
| Un repère dessiné à côté du mot visé | mesurer la position dans la page, ne pas l’estimer |
| Des planches belles mais abstraites (tricot, contrat-paysage) | écrire d’abord la phrase que tapera le spectateur |
| Le même écran sur six images | changer de cadre, d’échelle ou de lieu à chaque scène |
| Une planche trop chargée pour un téléphone | une image par sujet, trois colonnes au plus |
| Des noms de projets privés dans une capture | relire chaque image à 100 % avant l’envoi |

## La demande à redire

**Demander une planche**

```text
Prépare une seule planche pour ces sujets : [liste].
Une image par sujet, chacune dans un style différent, avec le présentateur en bas et une couleur de polo différente.
Titre court au-dessus de y = 1230, exemple tiré du business en ligne, marqué « exemple ».
Ne lance ni voix ni rendu. Envoie l'image et attends ma réponse.
```

**Répondre à une planche**

```text
A oui, B oui mais [ce qui change], C non, D oui.
Lance A, B et D.
```

---
Sources : `CONTENT/2026-12-28_planche-presentateur/planche.py`, `CONTENT/2026-12-26_lot-creatif-educatif/BRIEF.md`, `CONTENT/2026-12-27_lot-cinq-styles/COMMUN.md`, retours de Hari. Mise à jour du 31 décembre 2026.

# Playbook : La Reel Factory

> Fabriqué par `PLAYBOOK/_atelier/generer.py` depuis `_atelier/contenu/2026-12-reel-factory.py`. Pour corriger : modifier ce fichier, puis relancer.

La façon dont les reels n°71 à 80 ont été faits, le 29 décembre 2026, et ce que les lots suivants (n°81 à 103) ont changé : ce qui a marché, ce qui a été refusé, et comment relancer un lot avec une phrase.

Version à regarder : `index.html` (galerie) · version à raconter : `SLIDES.html` · historique : `SESSION_LOG.md`.

## Les sept phases

Le skill `reel-factory` déroule tout. Une porte rouge bloque la phase suivante.

1. **0. Sujet** : donné par toi, ou pris dans ce qui surperforme.
2. **1. Angle et preuve** : on fait le vrai test d'abord ; il décide de l'angle. Réponses brutes gardées dans `preuves/`.
3. **2. Texte** : `script-ami`, comme à un ami.
4. **3. Images** : film calé sur le texte, présentateur, fond clair.
5. **4. Note** : un juge qui n'a pas fait la vidéo note sur 100. On corrige, on renote.
6. **5. Production** : voix, rendu, contrôles, contrôle des faits.
7. **6. Livraison** : couverture, légende, page à envoyer, Notion « À valider », envoi.

**Commandes**

- [ ] `python3 .claude/skills/reel-factory/factory.py etat <lot>`
- [ ] `python3 .claude/skills/reel-factory/factory.py controle <lot> <phase>`
- [ ] `bash outils/produire.sh <film>` (depuis le dossier du lot)

## L’accroche se reprend, elle ne s’invente pas

Refus de Hari : « les hooks sont faibles et on ne comprend pas le sens ». Depuis, chaque accroche reprend la mécanique d'une vidéo qui a surperformé, avec l'outil nommé dès la première phrase.

| Moule | Multiple observé | Notre accroche |
|---|---|---|
| Arrête de [demande courante] à [outil] | ×866 | Arrête de demander à Claude d’humaniser tes mails ! |
| Si tu as [geste risqué], vérifie ces N endroits | ×2506 | Un secret confié à ChatGPT ? Vérifie 3 endroits ! |
| La question que tout le monde se pose | ×5275 | 2 IA toutes seules, ça parle de quoi ? |
| L’astuce venue d’un autre monde | ×1677 | Tes clients comprennent rien ? Dis ça à Claude ! |
| Gros résultat au même endroit | ×652 | Planifie toute ton année avec Claude ! |
| Contre-pied appuyé par le fabricant | ×398 | Huit agents IA ? Arrête, un seul suffit ! |
| [Outil] fait [chose] à ton entreprise | ×249 | Claude envoie tes clients chez ton concurrent ! |

## Les dix vidéos

### N°71 à 75

Avant/après, tableau, face-à-face, liste, écran filmé. Notes finales : 81 · 81 · 85 · 79,8 · 79,8.

Planches : [N°71 STYLE](../_atelier/img/p-video-71.webp) · [N°72 LIMITE](../_atelier/img/p-video-72.webp) · [N°73 PAGE](../_atelier/img/p-video-73.webp) · [N°74 CASIER](../_atelier/img/p-video-74.webp) · [N°75 RÉGLAGE](../_atelier/img/p-video-75.webp)

### N°76 à 80

Texte annoté, vraie page, schéma, conversation, galerie. Notes finales : 77 · 80,5 · 74,5 · 81 · 84,5. Les 76 et 78 ont été corrigées après leur note.

Planches : [N°76 AVION](../_atelier/img/p-video-76.webp) · [N°77 ANNÉE](../_atelier/img/p-video-77.webp) · [N°78 FICHE](../_atelier/img/p-video-78.webp) · [N°79 ARRÊT](../_atelier/img/p-video-79.webp) · [N°80 AFFICHE](../_atelier/img/p-video-80.webp)

Dossiers : `CONTENT/2026-12-29_lot-tendances`, `.claude/skills/reel-factory`

## Le contrôle des faits

Quatre films corrigés après la note, un refait : d'où ce contrôle.

- **La phrase à copier** : est testée mot pour mot, celle de l'écran. 
- **Avant et après** : viennent du même essai.
- **Un écran montré** : existe vraiment.
- **Le test** : se fait là où la vidéo dit de le faire.

## La trame d’une légende

1. **Première ligne** : le problème, lisible seul.
2. **La preuve** : ce qu'on a testé, avec les chiffres du test.
3. **L’appel** : « Commente MOT, je t’envoie le système à copier-coller. »
4. **La précision** : ce que le test ne prouve pas, la source.
5. **5 hashtags** : et 3 autres premières lignes gardées dans `LEGENDES.md`.

**Où retrouver les contenus**

- [ ] Publication et textes : base Notion « Publications réseaux Reflex IA »
- [ ] Livrables et artefacts : cockpit, projet Création de contenu
- [ ] Fichiers : `CONTENT/REELS_INSTAGRAM/`

## Ce qui reste imparfait sur ce lot

- **Accroche** : 2,8 à 2,9 s sur les n°71, 74 et 75, pour 2,5 s visées. 
- **Appel final** : 3,2 à 4 s, pour 3 s prévues : la phrase fixe est longue.
- **Deux phrases** : dépassent 18 mots (n°73 et n°76).
- **Titres** : la première ligne est haute : à vérifier sur téléphone.

## Monter le niveau : des systèmes, pas des micro-tâches

Le 29/12, six vidéos plus stratégiques. Vidéos finies notées de 63,5 à 73 : toutes sous 80, livrées avec leur note.

- **Planche et vidéo finie** : ne se notent pas pareil : la 83 passe de 82,8 (planche) à 73 (vidéo). Les écrans figés 5 à 7 s ne se voient que sur la vidéo.
- **Vidéo tronquée** : la 85 avait 21 s d'image pour 40 s de son, et le contrôle disait PASSE. Il compare maintenant les deux durées.
- **Deux rendus en parallèle** : ne jamais effacer les dossiers temporaires d'un rendu qui tourne. Un disque plein vient des images de rendu dans /tmp.
- **Contrôle des faits** : refait avant la livraison : une couverture disait « crédit » pour une exécution.

## Les six vidéos du lot 81 à 86

### N°81 à 86

Notes des vidéos finies : 70,5 · 63,5 · 73 · 71 · 69,8 · 71. Leurs pages à envoyer ne sont pas encore en ligne.

Vidéos : [N°81 · 97 dollars par mois ?](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-81.mp4) · [N°82 · Une fois, ou six ?](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-82.mp4) · [N°83 · Claude Code ne te connaît pas](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-83.mp4) · [N°84 · Appel fini](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-84.mp4) · [N°85 · Tes clients disent non ?](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-85.mp4) · [N°86 · Arrête de demander une stratégie](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-86.mp4)

Planches : [N°81](../_atelier/img/p-video-81.webp) · [N°82](../_atelier/img/p-video-82.webp) · [N°83](../_atelier/img/p-video-83.webp) · [N°84](../_atelier/img/p-video-84.webp) · [N°85](../_atelier/img/p-video-85.webp) · [N°86](../_atelier/img/p-video-86.webp)

Dossiers : `CONTENT/2026-12-29_lot-systemes`

## Quatre tours de juge : ce que ça change

Dernier lot, sept styles animés. Au premier tour, aucune vidéo ne passait 80 ; au quatrième, les sept. Détail dans le playbook « Les sept styles animés ».

| Tour | Notes | Ce qu’on corrige à ce moment-là |
|---|---|---|
| 1 | 71,5 à 78 | les défauts bloquants : texte coupé, consigne jamais testée, prix sans volume |
| 2 | 77 à 80,75 | la règle qui manque : quoi garder, par quoi commencer |
| 3 | 79,75 à 85,75 | les images seulement : écrans figés, mots partis trop tôt |
| 4 | 83 à 86,75 | des détails, corrigés sans renoter |

## Les phrases pour relancer

**Un sujet**

```text
Lance la Reel Factory sur : [sujet].
```

**Un lot**

```text
Lance 10 vidéos sur les sujets qui surperforment.
Varie les angles et les formats. Fond clair seulement.
Accroches reprises de vidéos qui ont marché.
```

---
Sources : `.claude/skills/reel-factory/`, `CONTENT/2026-12-29_lot-tendances/` (fiches, preuves, notes), `CONTENT/2026-12-29_lot-systemes/`, `CONTENT/2026-12-30_lot-sept-styles/`, retours de Hari. Mise à jour du 1er janvier 2027.

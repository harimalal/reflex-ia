---
name: reel-factory
description: Produit un ou plusieurs reels Reflex IA de bout en bout sans intervention de Hari, sur le modèle de la Blog Factory (phases, portes bloquantes, note sur 100, boucle de révision). À utiliser dès que Hari donne un sujet, une liste de sujets, ou dit « lance N vidéos », « produis », « lance la Reel Factory ». Choisit pour chaque sujet l'angle, la structure, le style et le format.
---

# Reel Factory

Demande de Hari (29/12/2026) : « Prends mon système Blog Factory et construis Reel Factory sur le même fonctionnement, pour qu'à chaque nouveau sujet tu puisses tout lancer sans que j'aie à intervenir. »
Comme la Blog Factory, elle adapte le contenu. En plus, elle adapte **le style et le format** au sujet.

**Autonome de la phase 0 à la phase 6.** Hari ne valide ni les planches ni les textes : les portes et les notes le font. Il reçoit les vidéos finies avec leur note. Seuls arrêts permis : dépense autre que la voix Google, donnée privée, **publication** (toujours son accord ; dans Notion, « À valider », jamais « Validé »).

## Niveau et sujets (Hari, 29/12/2026, à partir du n°81)
- **Public** : solos du business en ligne (coaching, formation, e-commerce) qui veulent apprendre à utiliser l'IA, Claude Code et des outils.
- **Sujets stratégiques, jamais de micro-tâches** : où vendre son offre, comment est facturée son automatisation, un système qui tourne chaque semaine. Trois familles par lot : classement tiré des grilles des comparatifs reflex-ia.com (prix revérifiés), format qui surperforme avec notre angle, méthode Claude Code très pratique.
- **Prompts structurés** (rôle, contexte, mission, format, limites), jamais une phrase isolée.
- **La vidéo donne le système** : on le voit se construire vite, en entier ; elle se garde et se partage même sans commenter. Dense : au moins trois choses apprises.
- **Mot à commenter** : uniquement `SYSTÈME`, `PROMPT`, `SKILL`, `CODE` ou `REFLEXIA` (on les suit). Jamais un mot au hasard. Champ `mot` de `fiche.json`, bloqué par `factory.py`.

## Les phases
Une porte rouge bloque la phase suivante : `F=.claude/skills/reel-factory/factory.py; python3 $F controle <lot> <phase>`.

| Phase | Ce qu'on fait | Avec quoi | Porte |
|---|---|---|---|
| **0. Sujet** | Sujet donné : le prendre tel quel. Sinon, prendre dans la veille ce qui surperforme. Pas déjà traité (`CONTENT/REELS_INSTAGRAM/INDEX.md`, `REELS_FILE/registre.json`) | `reel-veilleur`, `REELS_VEILLE/` | un sujet, une référence chiffrée |
| **1. Angle et preuve** | Faire **le vrai test**, garder les réponses brutes dans `preuves/NN/`. Le test décide de l'angle, pas l'inverse. Puis structure et format par la table (`factory.py choix`) et trois accroches, une gardée | `hook-patterns`, `HOOKS_ET_STRUCTURES.md`, `HOOKS_RETENTION_2026.md` | 1 : `fiche.json` complète, structure et format permis pour cet angle, lot varié |
| **2. Texte** | Écrire **selon la structure choisie**, comme à un ami | `script-ami` | 2 : `controle-script.py` sans erreur |
| **3. Images** | Film calé sur le texte, planche avec le présentateur, regardée en grand | `video-libre`, `presentateur-reflexia`, moteurs ci-dessous | 3 : fond clair, planche à jour |
| **4. Note et révision** | Un juge **qui n'a pas fait la vidéo** note ; on corrige ; on renote | agent `reel-critique`, grille ci-dessous | 4 : 80/100 au moins, aucun critère sous 7, aucun défaut bloquant |
| **5. Production** | Voix enjouée, relecture mot à mot, rendu, contrôle, contrôle des faits, seconde note sur la vidéo finie | `video-moteur/voix.py`, `outils/produire.sh` | 5 : `controle-reel.sh` PASSE, fond clair vérifié sur la vidéo |
| **6. Livraison** | Couverture, légende, page à envoyer, index, registre, playbook, Notion « À valider », commit, envoi à Hari | `reel-legende`, `LEGENDE_ET_COUVERTURE.md` | 6 : vidéo, couverture et légende présentes |

## Contrôle des faits (29/12/2026 : quatre films corrigés après la note, un refait parce qu'il montrait un écran faux)
Un agent neuf compare chaque phrase dite, montrée et écrite (légende, page à envoyer) aux réponses brutes de `preuves/`, avant la voix si possible.
1. **La phrase à copier est testée mot pour mot** : celle de l'écran, pas une version plus longue.
2. Un avant/après vient du même essai. Un écran montré existe vraiment (page ouverte, pas supposée).
3. Le test se fait là où la vidéo dit de le faire (fiches rangées dans Skills : essai avec de vraies fiches Skills).
4. Pas plus d'une seconde sans visuel sous le titre : le vérifier avec `outils/revue.sh`. Copier `sons.py` dans chaque film.

## Phase 1 en détail : l'angle décide de tout
1. Écrire l'angle en une phrase : « [ce que tu crois ou fais], alors que [ce que le test montre] ».
2. Trouver son type dans la table. La table donne la structure et les formats permis.
3. Choisir le format qui **montre le mécanisme** du sujet : une liste d'endroits = des casiers, un réglage = l'écran des réglages, une organisation = un schéma. L'écrire dans `pourquoi`.
4. `fiche.json` :
```json
{"sujet":"", "reference":"@compte, vues, ×multiple", "angle":"", "type_angle":"liste", "promesse":"", "preuve":"preuves/74",
 "hook":"", "moule":"", "accroche_origine":"@compte ×N : ce que disent la voix, l'écran et l'image", "hooks_ecartes":["… : raison","… : raison"], "structure":"D", "format":"concept-objet", "objet":"casiers",
 "pourquoi":"", "limite":"ce que le test ne prouve pas", "phrase_a_envoyer":""}
```

## L'accroche : reprendre un moule prouvé (retour de Hari, 29/12/2026 : « les hooks sont faibles et on ne comprend pas le sens »)
On n'invente pas une accroche. On prend celle de la vidéo qui a surperformé **sur ce sujet**, on garde sa mécanique (jamais son texte mot pour mot), on y met notre test.
1. Noter `accroche_origine` : ce que la vidéo de référence dit, écrit et montre dans les 3 premières secondes, avec son multiple. Sans elle, choisir un des moules ci-dessous. La mécanique va dans `moule`.
2. **L'outil ou le sujet est nommé dans la première phrase** (Claude, ChatGPT, IA). Pas de formule à deviner (« il en reste », « des jumeaux », « un manuel d'avion » : refusées).
3. Même promesse aux trois endroits : voix, titre à l'écran, première image.
4. **Test des deux secondes**, par le juge, avant tout le reste : il ne reçoit que la première image et la première phrase, et dit de quoi parle la vidéo et ce qu'il va y gagner. S'il se trompe ou hésite, l'accroche est refusée.

| Moule | Preuve | Notre exemple |
|---|---|---|
| Arrête de [demande courante] à [outil] | ×866, ×138, ×114 | Arrête de demander à Claude d'humaniser tes mails ! |
| Si tu as [geste risqué], vérifie ces N endroits | ×2506 | Un secret confié à ChatGPT ? Vérifie 3 endroits ! |
| La question simple que tout le monde se pose | ×5275 | 2 IA toutes seules, ça parle de quoi ? |
| L'astuce bizarre venue d'un autre monde | ×1677 | Tes clients comprennent rien ? Dis ça à Claude ! |
| [Gros résultat] au même endroit avec [outil], objet fini à l'image | ×652 | Planifie toute ton année avec Claude ! |
| Contre-pied appuyé par ceux qui fabriquent l'outil | ×398, ×270 | Huit agents IA ? Arrête, un seul suffit ! (puis : « même ceux qui fabriquent Claude le disent ») |
| [Outil connu] fait [chose] à ton entreprise | ×249 | Claude envoie tes clients chez ton concurrent ! |
| N choses à régler dans [outil] avant [date] | ×186 | 3 phrases à mettre dans Claude, ce soir ! |
| La question sur un geste que tu as déjà fait, puis le test | ×132 | T'as déjà été méchant avec ton IA ? On a testé ! |
| Le défaut de l'outil montré en vrai, puis la sortie | ×105 | Claude refait toujours le même site. Regarde ! |

« × » : vues comparées à l'habitude du compte, vidIQ, 29/12/2026. Un moule a servi une fois dans un lot : prendre un autre pour le sujet suivant.

## Varier sans forcer
- Trois familles : **fenêtres et interfaces illustrées**, **écran filmé** (comme au téléphone, de trois quarts), **concept imagé** (un objet qui raconte). Dans un lot de dix : les trois présentes, concepts à 30 % au plus.
- Jamais deux fois le même format dans un lot, jamais deux fois le même objet. Si deux sujets appellent le même format, changer l'angle du second, pas seulement ses couleurs.
- Pas de mélange écran et décor dans une même vidéo.
- **Fond unique, non négociable** : `clair.css` (pêche, rose, bleu très pâles et flous). Aucun fond coloré.
- Titre noir, mot clé surligné en pêche ; présentateur en bas, sous-titres une ligne.
- **Gestes du présentateur (validé par Hari le 29/12/2026)** : posé, droit, viril, pédagogue ; un changement de bras toutes les 5 à 6 s ; les doigts suivent les chiffres (1, 2, 3). Automatique dans `presentateur.py` : écrire les nombres dans `phrases[].texte`, détail dans `presentateur-reflexia`.

- **Les 7 styles animés gardés par Hari (30/12/2026)** : typographie, widgets, boucle, collage, dessin, verre, données. Moteur, table de choix et films modèles : skill `video-styles`. Leur fond suit la même règle : très pâle, mat ; `factory.py` le vérifie.

Moteurs prêts : `CONTENT/2026-12-29_lot-tendances/outils/` — `mkc.sh` et `clair.js` (fenêtres ; `P.ecran()` = écran filmé), `mk.sh`, `trois.js` et `commun.js` (objets 3D sur fond clair), `planches/faire.sh`, `produire.sh`.

## Phase 4 : la grille
Chaque critère sur 10. Note = somme pondérée sur 100.

| Critère | Poids | 10 quand… | Sous 7 quand… |
|---|---|---|---|
| `accroche` | 20 | sujet nommé et une seule chose à découvrir, comprise sans le son en 1 s | vague, ou dit déjà tout |
| `comprehension` | 20 | les yeux fermés on suit ; sans le son aussi | il faut l'image pour comprendre la phrase, ou l'inverse |
| `valeur` | 20 | un geste à refaire ce soir, avec un vrai résultat | conseil général, chiffre sans test |
| `retention` | 15 | deux retournements, la réponse vers 60–85 %, la fin répond au début | on a tout compris à mi-chemin |
| `image` | 15 | tout se lit, rien de coupé ni recouvert, ça bouge | texte caché, écran vide, plans identiques |
| `style` | 10 | le format montre le mécanisme, et rien d'autre dans le lot n'y ressemble | décor plaqué |

`notes.json`, un tour par ligne, jamais effacé :
```json
[{"tour":1,"juge":"reel-critique","notes":{"accroche":8,"comprehension":7,"valeur":9,"retention":7,"image":6,"style":8},"bloquants":["à 32 s le titre est caché"],"corrige":""}]
```
- Le juge reçoit la planche et le texte. Il ne reçoit ni la fiche ni les notes précédentes.
- **Bloquant** quelle que soit la note : chiffre non prouvé, texte illisible ou coupé, fond coloré, donnée privée, exemple d'artisan ou de commerce local.
- Corriger d'abord les bloquants, puis le critère le plus bas. Au 3e tour raté : revenir en phase 1, changer d'angle ou de format.
- Ne jamais monter une note soi-même, ne jamais livrer sous le seuil sans le dire.

## Terminé quand
`python3 $F etat <lot>` montre les six portes vertes pour chaque vidéo, tout est commité et poussé, et Hari a reçu les vidéos avec un tableau : n°, sujet, angle, format, note de départ → note finale.
Une vidéo bloquée n'arrête pas les autres : la livrer plus tard et dire laquelle et pourquoi.

## Classements d'outils (consigne de Hari, 29/12/2026 : mélanger la recette du n°26 et celle du papier)

**RÈGLE EN VIGUEUR (Hari, 30/12/2026 : « C nul, fais classique maintenant, arrête les allégories… fais juste des styles différents ») : elle prime sur tout ce qui suit.**
1. **Aucune allégorie dans un classement** : pas de course, d'immeuble, de match ni d'entretien d'embauche. On montre les outils, leur place et la raison, directement. Refusés : immeuble, gardiens de but, entretien d'embauche (`93-entretien/`, jamais livré).
2. **La variété vient du style de rendu**, pas d'une histoire : papier découpé, écran filmé, typographie géante, cartes, tableau, duel, tableau blanc, dessin plat, logo 3D en studio, mosaïque, notes de téléphone, habillage télé. Images de référence : `CONTENT/2026-12-29_lot-classements/styles-classement/images/`.
3. **Partir du comparatif** : les fonctions indispensables de ce type d'outil et qui les remplit vraiment.
4. **Images avant toute vidéo** : Hari choisit un numéro ; ni voix ni rendu avant.
5. **Styles validés le 30/12/2026** : typographie géante, cartes, tableau, duel, logo en studio 3D ; mais premières images notées « 5 sur 10, en rendu et en visual telling ». Niveau attendu : `styles-niveau2/images/`.
   - **La raison se voit, elle ne s'écrit pas** : la taille du chiffre (6 000 énorme, 1 200 minuscule), le ticket à 0 $, la phrase dite qui devient une fiche remplie, la ligne du duel qui avance du côté du gagnant.
   - **Une seule preuve par plan** ; dans un tableau, seule la colonne dont on parle est éclairée. Le gagnant reste caché au début (carte retournée).
   - Validés par Hari le 30/12/2026. **Style cartes : modèle `93-cartes/film.html`** (éventail, carte gagnante face cachée, une carte au centre par outil, poses par clés dans `Q`, couverture `couvertures/couverture-93.cjs`). Un style différent pour chaque classement suivant.
   - **Matière** : logos en relief 3D sur tuile brillante, ombres, reflets sur l'en-tête des cartes seulement (jamais sur un texte).

**Appel à l'action des classements (Hari, 30/12/2026)** : « Commente [OUTIL GAGNANT], je t'envoie le comparatif complet. » On envoie l'article du site. Même phrase dans la légende ; titre de fin : « Reçois le comparatif complet ».
**Styles déjà pris, un seul par vidéo** : cartes (93, validé), studio 3D (94), typographie géante (95), tableau vivant (96).

**Refusés** : graphiques et jauges, logos rangés en colonne puis posés dans des cases, captures du site zoomées (films 87 à 91, « pauvre et ennuyeux »). Ne pas reprendre `outils/scene.js` ni `v4.js`.
Exemple validé par Hari le 29/12/2026 (« Je valide, lance les prochains classements avec ce format plus ou moins classique ») : `CONTENT/2026-12-29_lot-classements/92-course/` (course 3D, `film.html` + `coureur.js`).
- **Chercher l'histoire dans les notes par critère** : qui mène au début, qui tombe, qui revient. Choisir le comparatif où l'ordre change, pas un sujet au hasard.
- **Un seul monde pour tout le film, où la note est un geste physique** (la distance parcourue, à l'échelle). Le classement en direct bouge avec lui.
- **Le fond est le lieu de l'histoire**, jamais un dégradé abstrait (Hari, 29/12/2026 : « le fond ne va pas avec le concept »). Une course = un stade : ciel, piste, pelouse, public (`stade.js`). Tons clairs et mats, public éclairci, pour que les logos dominent.
- **Les logos jouent** (jambes, chute, saut) : pas forcément en papier.
- **Une mise en scène par outil, qui montre son vrai défaut** (la vitre qui garde la base de données, la marche de 20 à 200 $). Jamais deux fois la même.
- Suspect, fausse piste, retournement, départage, piège du vainqueur. Chaque chiffre vient de l'article.
- Un plan par idée : large, gros plan, côté, plongée, face. Titre au-dessus de y = 330, l'action entre 340 et 1080, une ligne « + » ou « − » à 1100.

## Quand Hari refuse quelque chose
Écrire la règle ici ou dans `choix.json`, et si possible dans `factory.py` pour qu'elle bloque toute seule. Un refus ne doit pas se produire deux fois.

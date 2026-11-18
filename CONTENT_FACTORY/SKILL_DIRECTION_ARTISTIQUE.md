> Point d'entrée et aiguillage : `SKILL_CARROUSEL_REFLEXIA.md` (à charger en premier pour tout carrousel Reflex IA).
# SKILL_DIRECTION_ARTISTIQUE.md — Brief créatif des carrousels (et, plus tard, des vidéos)
# Charger avant d'écrire un `carrousel.json`, avec SKILL_VOIX_REFLEXIA.md et SKILL_POST_CARROUSEL.md.
# Origine : retour de Hari, 2026-10-24. Le gabarit fixait la structure ; rien ne portait la variété par sujet et par angle. Ses carrousels de référence changent d'accroche, de fond et d'approche, avec un socle commun.

Deux couches :
- **Le socle, jamais modifié** : logo Reflex IA, surtitre violet identique sur toutes les slides, une couleur de stabilo par carrousel, appel à l'action final, mention « compilé » / « testé », marges et zones sûres, texte et chiffres en HTML.
- **La couche créative, décidée par un brief pour chaque carrousel** : l'archétype de l'angle, le concept de l'accroche, l'enchaînement des slides, l'ambiance du fond, les images.

Le brief s'écrit **avant** les slides, et il est copié dans `carrousel.json` sous la clé `brief`. Le contrôle `scripts/content-qa.mjs` le vérifie (champs, cohérence avec les slides, écart avec les carrousels précédents).

---

## 1. Partir de la tension du sujet, pas de la catégorie

Question unique : **qu'est-ce qui surprend, coince ou sépare dans ce sujet ?** (la fiche d'atomes pour un article, la fiche de test pour une démo). Une phrase : c'est `brief.angle`.

Exemples : « trois outils qui ne font pas le même métier » · « le prix annoncé n'est pas le prix payé » · « 4 100 crédits partis sans qu'on me demande » · « une base gratuite qui devient la plus chère ».

Interdit : une accroche qui illustre la catégorie (un micro pour un podcast, un portable pour un logiciel) sans rapport avec l'angle. L'objet de l'accroche doit porter la tension.

## 2. Choisir l'archétype

Huit archétypes. Chacun impose un enchaînement, avec les types de slide qui existent aujourd'hui (`cover`, `criteria`, `cards`, `zoom`, `rows`, `final`).

| Archétype | Quand | Enchaînement (`brief.sequence`) | Accroche typique |
|---|---|---|---|
| `panorama` | Top N, plusieurs familles d'outils | cover, rows (familles), zoom × 3 (leaders), cards (pépite), rows (prix), final | un ensemble ordonné : étagère, carte, constellation |
| `classement` | Un choix à faire sur critères | cover, criteria (critères), zoom × 3, rows (prix), cards (pépite ou pièges), final | une chose qui se détache du lot |
| `duel` | Deux outils, A ou B | cover, criteria (angles du duel), zoom (A), zoom (B), cards (là où ils se valent), rows (prix), final | deux objets face à face, tension au centre |
| `cout-reel` | Le prix annoncé contre le prix payé | cover (le chiffre en grand), rows (prix annoncé), cards (coûts cachés), zoom (cas chiffré), final | une facture, une jauge ou un compteur qui monte |
| `demo-critiquee` | Test de Hari (statut « testé ») | cover (ce qui s'est passé), cards (ce que j'ai lancé), zoom (ce qui a marché, vraie capture `ui`), zoom (ce qui a coincé), rows (ce que ça a coûté), final (verdict, ce que je referais) | l'écran du test, pas une métaphore |
| `pepite` | Une alternative sous-estimée | cover, cards (le problème de l'outil connu), zoom (la pépite), rows (comparaison de prix), cards (migration, limites), final | un objet discret mis en lumière |
| `pieges` | Red flags, erreurs, limites | cover, cards × 2 (pièges), zoom (le pire cas), rows (comment s'en protéger), final | un objet fissuré, un voyant rouge, un seuil dépassé |
| `tutoriel` | Une tâche en étapes | cover (le résultat final), criteria (étapes numérotées), zoom (l'étape délicate), cards (erreurs courantes), final | le résultat fini, pas l'outil |

Une seule slide `final` à la fin, toujours. 8 slides maximum. `brief.sequence` doit être exactement la suite des `type` des slides.

Types de slide à créer pour étendre la variété (non disponibles aujourd'hui) : `stat` (un chiffre géant), `versus` (deux colonnes), `steps` (étapes verticales avec flèches), `timeline`. Tant qu'ils n'existent pas, les archétypes se différencient par l'ordre, le fond et les images.

## 3. Concept de l'accroche (`brief.concept`)

Une phrase : *un objet ou une scène + ce qu'il dit de l'angle*. Quatre ressorts à choisir selon la tension :

| Tension | Ressort | Exemple |
|---|---|---|
| ça déborde, ça coûte plus | **débordement** | des cylindres de données qui débordent d'un bocal |
| ils ne font pas le même métier | **côte à côte** | trois outils posés sur trois socles différents |
| ce qu'on ne voit pas | **coulisses** | un objet ouvert, ses mécanismes visibles |
| un choix à peser | **balance** ou **parcours** | une balance, un carrefour, une porte entrouverte |

Une accroche faite d'interfaces d'écran en perspective (le cas des deux premiers carrousels v2, podcast et bases de données) n'est autorisée qu'une fois sur cinq : c'est le défaut à éviter, pas un archétype.

## 4. Fond et dominante (`brief.dominante`, `brief.fond`)

- **Dominante** : une des cinq couleurs de la charte (jaune #FFD93B, bleu #5FB0FF, orange #FF9552, rose #FF6FB1, vert #2FD4A0). C'est aussi la couleur du stabilo (`hl` du JSON = `dominante`). On prend la première couleur qui n'a pas servi dans les 3 derniers carrousels du registre.
- **Fond** : une phrase d'ambiance (lumière, matière, décor) : « halo chaud sur dégradé violet pâle, grain léger », « nuit bleutée, reflets froids », « papier crème, ombres longues ». Différent des 2 derniers.
- Le violet #6C5CE7 reste l'accent commun, jamais la dominante.
- **Thème de fond** : clé `theme` du JSON. Défaut (violet, rose, vert, bleu) ou `"chaud"` (pêche, sable, rose chaud, slide finale bordeaux). À choisir avec la dominante : orange et jaune vont avec `chaud`, bleu et vert avec le défaut.
- **Sans générateur d'image** : le visuel d'accroche et les schémas peuvent être dessinés en SVG/HTML par Claude (reçu, pièces, jauge, grille de 144 points…), rendus en PNG transparent avec Playwright et passés en `"art"` (couverture) ou `"ui"` (zoom). Exemple : `CONTENT/2026-10-23_combien-coute-openclaw-prix-reel-alternatives-2026/assets/`. Plus plat qu'une image 3D générée ; aucun texte dans l'illustration sauf des graduations exactes.

## 5. Écrire les prompts d'image (`brief.prompts`)

Un prompt par image, avec son rôle : `hero` (accroche, 4:3), `flottant` (carte, pastille, icône : 1 image chacun, fond transparent, 3 maximum), `tuile` (support de logo, 1:1, vide), `fond` (arrière-plan, au format du réseau). Pas plus de 5 images par carrousel.

Gabarit, en anglais par défaut :

```
[objet ou scène portant la tension de l'angle], three-quarter view, centered with 15% empty margin on all sides.
Material: [matière]. Lighting: soft studio light from top left, soft contact shadow.
Palette: dominant [couleur de la dominante], accents violet #6C5CE7 and warm neutral. Background: [fond].
No text, no letters, no numbers, no logos, no watermark, no faces. Transparent background (PNG). Aspect ratio [4:3 | 1:1].
```

Règles :
- **Aucun texte, logo, chiffre dans l'image.** Le générateur déforme le français et les marques ; ils sont posés en HTML par-dessus (vrais logos).
- **Un bloc de style commun** (matière, lumière, palette) recopié tel quel dans tous les prompts d'un même carrousel : c'est ce qui fait qu'ils se ressemblent entre eux. Générer d'abord le `hero`, puis le passer en référence de style pour les autres si le générateur le permet.
- **Pas d'interface d'un outil réel** demandée au générateur : il en inventerait une fausse. Un écran générique sans texte lisible est possible, étiqueté « illustration ». Une vraie capture de Hari remplace tout (`"ui"`).
- Nommer ce qu'on veut éviter : « no clutter, no cartoon, no distorted hands ».
- Densité : 1 objet principal + 2 ou 3 éléments flottants au plus. Les originaux de Hari sont très chargés, il les trouve parfois « un peu trop » : rester un cran en dessous.
- Les prompts sont conservés dans `brief.prompts` pour pouvoir regénérer une image à l'identique ou la corriger.

Le générateur n'est pas fixé (choix de Hari à venir, images puis vidéo) : le brief reste valable quel qu'il soit. Les fichiers générés vont dans `CONTENT/[dossier]/assets/` et se branchent avec `"art"` (cover) ou `"ui"`.

## 6. Anti-répétition : le registre

`CONTENT_FACTORY/carrousel/registre.json` garde une ligne par carrousel produit : archétype, concept, dominante, fond, enchaînement. Avant d'écrire un brief : **lire les 5 dernières lignes**.

Le contrôle refuse (rouge) :
- un `concept` qui reprend à 60 % ou plus les mots d'un des 5 derniers ;
- une `dominante` identique à celle d'un des 3 derniers (sauf en style « originaux », où le jaune est fixe : la variété passe alors par le concept, l'archétype et les visuels).

Il avertit si le `fond` ou l'`archetype` + `sequence` sont identiques à l'un des 2 derniers.

Après le rendu, **ajouter la ligne du carrousel au registre** (le contrôle avertit si elle manque).

## 7. Checklist du brief

- [ ] `angle` : une phrase, la tension du sujet, tirée de la fiche d'atomes ou de la fiche de test.
- [ ] `archetype` parmi les huit, `sequence` = types des slides dans l'ordre.
- [ ] `concept` porte l'angle, pas la catégorie.
- [ ] `dominante` = `hl`, différente des 3 derniers ; `fond` différent des 2 derniers.
- [ ] Prompts : aucun texte ni logo demandé, bloc de style commun, 5 images au plus.
- [ ] Ligne ajoutée au registre.
- [ ] `node scripts/content-qa.mjs CONTENT/[dossier]` vert.

## 8. Vidéo (temps 2)

Même brief : l'archétype donne le scénario (cover = plan d'ouverture, enchaînement = séquence de plans), le concept et la dominante donnent la direction visuelle. Les prompts vidéo s'ajouteront à `brief.prompts` (`role: "plan"`). Plateformes à choisir par Hari.

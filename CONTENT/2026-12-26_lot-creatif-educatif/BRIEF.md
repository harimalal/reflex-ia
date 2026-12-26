# Lot « créatif + éducatif » : 10 sujets, étape PLANCHES (design seul)

Demande de Hari : une planche par sujet, **numérotée, sans script, juste le design**, sur le modèle le plus adapté. Hari valide, puis production en autonomie.

| N° | Sujet | Modèle | Fichier |
|---|---|---|---|
| 1 | La demande en 4 blocs (floue → claire) | camera-tableau, sans caméra | `01-quatre-blocs.json` |
| 2 | L'IA invente une source, on la fait vérifier | ecran-demo | `02-verifier.json` |
| 3 | Ce qu'il ne faut jamais coller dans une IA | stylo | `03-jamais-coller.json` |
| 4 | Les Skills : ta méthode expliquée une seule fois | ecran-biais | `04-skill.json` |
| 5 | Ça bug : à dire / à ne pas dire | camera-devant (colonnes) | `05-ca-bug.json` |
| 6 | Un article devient carrousel, post et script | ecran-agents | `06-article-3-contenus.json` |
| 7 | Un message vocal devient une semaine de contenus | feuille-de-route | `07-vocal-semaine.json` |
| 8 | Ta charte appliquée à tous tes documents | ecran-biais | `08-charte.json` |
| 9 | Un croquis sur papier devient une page web | ecran-biais | `09-croquis-page.json` |
| 10 | Ton bilan du vendredi, préparé tout seul | schema-vivant | `10-bilan-vendredi.json` |

## Règles
- **Pas de voix, pas de script, pas de vidéo, aucune image générée payante.** Textes d'écran courts seulement (étiquettes, titres, phrase tapée).
- **Cas pratique** : un moment précis de la vie d'un indépendant ou d'une petite entreprise, l'outil ouvert, la phrase exacte à taper, le résultat, la vérification. Test : « est-ce que je saurais le refaire ce soir ? »
- Refusé par Hari : trop illustré, concept abstrait, métaphore, bureau visible, halos, badges flottants, visuel vide, même écran d'un plan à l'autre.
- Entreprises, noms et chiffres d'exemple inventés et crédibles : `sources` avec `"url":"exemple fictif"`. Aucun chiffre sur le monde réel sans source. Aucun vrai client, pas de santé, pas de marque imitée hors l'outil lui-même. Pas de « Reflex IA » dans les scènes.
- Les résultats montrés à ce stade sont des **maquettes** : la vraie démonstration sera faite après validation. Note dans ton compte rendu ce qu'elle devra prouver.
- On ne modifie jamais un `modele.js`. On ne commite pas. On n'écrit que ses fichiers, `img/NN-*` et `work/NN-*`.

## Livrable par sujet
`NN-….json` + planche : `node .claude/skills/video-moteur/rendre.cjs <json> planche $D/NN-planche.jpg --t <6 instants choisis> --col 6 --l 360`
6 images clés : accroche, situation, phrase tapée (ou cœur du sujet), transformation, résultat, fin. Regarder la planche en grand et corriger avant de rendre : rien de coupé, rien de vide, 6 images vraiment différentes.
Compte rendu : 5 lignes par sujet au plus.

## UNIVERS DES EXEMPLES (retour de Hari, 26/12 : « j'aime pas du tout tes exemples, trop tourné commerce, chantier, artisans ») : PRIORITAIRE
Exemples **grand public, intemporels, business en ligne** : e-commerce, coaching, formation en ligne, solo-entrepreneur, créateur, SaaS, startup.
**Interdits** : artisan, chantier, menuiserie, cuisine posée, poterie, marché, restaurant, commerce de quartier, tout métier manuel ou local. Situation reconnaissable en une seconde, sans connaître le métier. Le design validé ne change pas, seul le cas change.
| N° | Nouveau cas |
|---|---|
| 1 | Un prospect a eu son appel découverte et reçu l'offre de coaching, puis silence |
| 2 | Un solo-entrepreneur veut annuler l'abonnement annuel d'un logiciel (fictif) : remboursé ou non ? Les conditions en PDF |
| 3 | Une cliente de ta boutique ou formation en ligne veut payer en 3 fois et donne trop d'infos |
| 4 | Ta newsletter de la semaine (ou tes fiches produit de boutique en ligne) : la méthode donnée une fois |
| 5 | La page de paiement de ta formation en ligne : le code promo casse le bouton Payer |
| 6 | Un article de blog business : « 3 erreurs qui font fuir les visiteurs de ta page de vente » |
| 7 | Un vocal juste après un appel avec un client de coaching devient cinq contenus |
| 8 | Une marque solo en ligne : page de vente, proposition, post, slides de présentation |
| 9 | Le croquis d'une page d'accueil de startup ou d'application |
| 10 | Le vendredi d'un business en ligne : ventes, abonnés, messages clients, semaine prochaine |

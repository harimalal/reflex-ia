# DA — n°37 « Les billes »
**Monde** : un studio de film publicitaire. Billes de verre opale veinées, vrais bocaux de verre épais, socles laqués, papier de fond courbe. Les mots sont des lettres laquées, posées ou collées dans le décor : elles prennent la lumière et portent ombre.
**Image signature** : le bocal qui déborde et noie le plateau, puis la petite pelle orange face à la mer de billes.

## Palette
Une couleur de bille par outil. Un plateau par plan, jamais deux fois le même de suite.
| Rôle | Couleur |
|---|---|
| Zapier (et orange Claude) | `#FF6A1F` |
| n8n | `#F03A70` |
| Make | `#7B3BF2` |
| Ciel (ouverture, débordement, fin) | `#58B7F0` |
| Crème (lettres, socles) | `#FFF4E6` |

Fonds dérivés, plus clairs : pêche, rose, lilas, sable. Encre des sous-titres : aubergine `#2B1238`.

## Moyens
- **Police** : Rubik (800 en relief, 700 pour les sous-titres). Coins ronds, comme les billes. Une seule famille.
- **Moteur** : Blender 5.3 (paquet pip `bpy`), rendu **Cycles**, un lancer de rayons physique. Réfraction vraie du verre, profondeur de champ, flou de bougé photographique, débruitage Open Image Denoise. **Pas de WebGL** : à temps égal, c'est ce qui sépare le film de la démo.
- **Physique** : rapier 3D, calculée une fois, enregistrée à 30 i/s avec les chocs (image, bille, force, position) pour le son.
- **Lumière** : grande boîte douce à gauche, liseré à droite, plafonnier. Les reflets viennent de cartes dégradées séparées, comme en photo de produit.
- **Caméra** : un point de vue par bocal (face, plongée, trois quarts, travelling avant). Mouvement lent, jamais de zoom gratuit.
- **Cadence** : 30 i/s, gravité légèrement ralentie.
- **Transitions** : coupe franche sur un choc. 
- **Sons** : tintement de verre par choc utile, hauteur liée à la force ; roulement ; averse au débordement ; silence sec avant « c'est toi qui ramasses ».

## Interdits
1. Aucune bille lisse sans reflet, aucun plastique mat : c'est ce qui fait jouet.
2. Aucun halo, aucun badge, aucun logo, rien qui flotte sans raison : une lettre est posée, collée, ou devant la vitre.
3. Aucun nombre à l'écran qui ne soit pas le nombre de billes tombées.

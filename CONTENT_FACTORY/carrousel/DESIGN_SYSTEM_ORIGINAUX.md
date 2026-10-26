# Design system des carrousels de référence de Hari (analyse du 2026-10-26)

Sources : trois modèles fournis par Hari (planche « No-code ou Low-code ? », planche « Tunnel de vente », couverture seule « Perplexity ou ChatGPT pour une recherche approfondie ? »). Couleurs relevées au pixel sur les images, arrondies.

## 1. Structure en 8 slides (identique dans les deux planches)

| # | Rôle | Mise en page |
|---|---|---|
| 1 | Couverture : question d'achat + promesse | Titre 4-5 lignes à gauche, sous-titre, grille de tuiles-logos (2 × 3 ou 2 × 4), ordinateur 3D qui sort par le bord droit |
| 2 | Définition / différence | Deux colonnes comparées (no-code / low-code) ou parcours en 4 étapes à pictos + capture |
| 3 | « 4 critères pour choisir » | Grille 2 × 2 de cartes : icône en carré pastel, titre gras, 2-3 lignes |
| 4 | Classement / podium 2026 | Podium 3D blanc, médailles or-argent-bronze, logo + nom + 2-3 lignes au-dessus de chaque marche |
| 5 | Zoom (1 outil ou 3) | Puces cochées + capture d'interface ou téléphone, souvent coupés par le bord |
| 6 | « Les autres outils » | Liste de lignes : logo, nom, description ou 3 puces cochées |
| 7 | « Quel outil pour quel profil / projet ? » | Lignes : icône de profil → flèche → logo + outil (+ sous-ligne) |
| 8 | Résumé + appel à l'action | Fond sombre (bleu nuit) ou clair, puces cochées vertes ou profils, carte CTA « comparatif complet » |

La couverture seule (Perplexity / ChatGPT) suit l'archétype **duel** : tout est centré.

## 2. Fonds

- Un pastel par slide, en dégradé très doux, avec un grand cercle translucide dans un coin (haut droit le plus souvent).
- Même ordre de couleurs dans les deux planches :

| Slide | Teinte | Relevé |
|---|---|---|
| 1 | lavande | #EEECFB / #EEEBF9 |
| 2 | rose | #FDEFF4 / #F5E9EF |
| 3 | menthe ou gris clair | #ECFAF9 / #E8F4F0 |
| 4 | bleu ciel | #E8F3FB |
| 5 | pêche | #FBF1ED / #FCF3EB |
| 6 | bleu | #ECF4FC / #EDF6FD |
| 7 | lavande-rose | #F1EFFD |
| 8 | bleu nuit #0B1433 (ou menthe #EEFBF7) | |

- Couverture duel : blanc bleuté (#F1F3FE) avec des halos lavande et menthe.

## 3. Charte

- **Marque** : pastille blanche arrondie « REFLEX●IA » en haut à gauche (au centre sur la couverture duel), point rouge.
- **Compteur** : « n/8 » dans une petite pastille claire en haut à droite.
- **Pas de surtitre** : contrairement à notre gabarit v2, aucun bandeau violet au-dessus du titre.
- **Titres** : très gras (900), noir bleuté, 2 à 5 lignes, interligne serré.
- **Surligneur** : **toujours jaune** (#FFE14D à #FDFB80), sur 1 à 3 mots par titre. Deux styles :
  - **pavé** : toute la hauteur de la ligne, bords arrondis (planches) ;
  - **trait de feutre** : bande basse irrégulière, sous la moitié inférieure des lettres (couverture duel).
- **Couleur secondaire de titre** : violet profond en dégradé (#3A1FD6 → #6C5CE7) sur la deuxième partie du titre de la couverture duel.
- **Sous-titres** : regular, gris anthracite, parfois un mot surligné.
- **Cartes** : blanches, arrondis d'environ 24 px, ombre très douce, aucune bordure.
- **Icônes** : traits fins dans un carré pastel arrondi, la couleur suit la fonction (violet, vert, bleu, orange, rose).
- **Puces** : coche ronde pleine, violette ou orange ; verte sur fond sombre.
- **Logos** : vrais logos, dans des tuiles carrées blanches avec le nom dessous.
- **Visuels** : ordinateurs, téléphones et podium en 3D clair. **Ils débordent volontairement du cadre** (coupés par le bord droit ou bas), ce qui donne la profondeur.
- **Décor** : petits traits d'accent par trois (« éclats ») en vert d'eau, violet ou jaune, près des titres ou des cartes.
- **CTA final** : carte blanche avec icône document en carré lavande, deux lignes, rond fléché à droite.

## 4. Couverture seule : ce qui la rend plus forte que les couvertures de planche

1. **Un seul message** : question d'achat en 2 lignes énormes, environ un tiers de la hauteur.
2. **Deux niveaux de couleur dans le titre** : noir surligné, puis violet.
3. **Le duel incarné** : deux cartes en verre légèrement inclinées en sens opposés, logo réel + nom + pastille de mode (« Deep Research » en menthe et en lavande), un rond « VS » au centre et une diagonale fine qui sépare.
4. **Un sommaire visuel** en bas : 4 pictos (Vitesse, Profondeur, Sources, Prix & quotas) qui annoncent les critères des slides suivantes.
5. **Beaucoup d'air** : fond presque blanc, aucune image de décor, tout repose sur la typographie et les deux cartes.

## 5. Écarts avec notre gabarit v2

| Point | Originaux | Gabarit v2 | Décision à prendre |
|---|---|---|---|
| Surtitre violet | absent | présent sur chaque slide | à garder ou retirer |
| Surligneur | jaune fixe, pavé ou feutre | une couleur de la charte par carrousel | revenir au jaune fixe ? |
| Visuels | débordent du cadre | jamais coupés (règle du 24/10) | autoriser le débord pour les ordinateurs et téléphones |
| Ordre des fonds | lavande, rose, menthe, bleu, pêche, bleu, lavande, nuit | cycle de 7 fonds dans un autre ordre | aligner l'ordre |
| Couverture | logos en tuiles + ordinateur 3D, ou duel centré | titre + pile de maquettes | ajouter un type `cover-duel` et un type `cover-tuiles` |
| Podium | podium 3D | aucun type « podium » | ajouter un type `podium` (dessiné en SVG) |
| Liste « autres outils » | logo + nom + 3 puces | `rows` (logo + phrase) | ajouter des puces à `rows` |
| Fin | résumé sombre + CTA | profils + CTA | proche, garder |

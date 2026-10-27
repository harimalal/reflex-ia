# Étude des modèles et des méthodes d'image pour les carrousels (26–27/10/2026)

Résumé des essais menés avec Hari pour atteindre le niveau de ses modèles (`references/`). Prix : forfait ElevenLabs 25 000 crédits = 5 € → 0,0002 €/crédit. Les montants viennent des prix renvoyés par ElevenLabs à chaque lancement ; ce ne sont pas des montants facturés vérifiés (relevé de crédits avant/après = la mesure fiable).

## 1. Le constat de départ

Les modèles de Hari sont des **slides entières générées par un modèle d'image** (texte, cartes, icônes, tableaux, maquettes d'une seule passe). Le gabarit HTML du V2, avec images décoratives, restait plat. Retours de Hari : « pas de 3D basique ni de rendu plat », « espace plein », « mise en forme de tableau premium », « l'effet réel des interfaces et des icônes ».

## 2. Méthodes comparées

| Méthode | Résultat | Coût / carrousel | Verdict |
|---|---|---|---|
| A. HTML + images 3D « argile » sans texte (`gpt-image-2`, 1280×720 moyenne) | plat, refusé par Hari | 4 images ≈ 738 crédits (0,15 €) | abandonné |
| B. HTML + images photoréalistes sans texte | mieux, mais l'image déborde / le texte rétrécit ; sous-titres anglais parasites | 7 images ≈ 1 292 crédits (0,26 €) | abandonné |
| C. Slide entière `gpt-image-2` 1K qualité haute | texte juste, effet réel des écrans | 973 crédits la slide (0,195 €) → ≈ 1,6 € pour 8 slides | qualité OK, trop cher |
| D. Slide entière `gpt-image-2.5-sunburst` 1K qualité haute | équivalent à C | **256 crédits la slide (0,051 €)** | **retenu** |
| E. Slide entière + correction HTML des textes faux | envisagée (recouvrir et réécrire) | gain faible (20–30 % de régénérations) | gardée en secours (`carousel-fixtext.py`), pas nécessaire en routine |

Pourquoi D : coût divisé par ~4 sans perte visible ; texte français juste sur la quasi-totalité des slides ; interfaces et ombres crédibles. Gain mesuré : le carrousel avatars (sunburst dès le départ) perd 8 % de ses crédits en essais, contre 55 % pour le premier carrousel shorts.

## 3. Modèles du catalogue ElevenLabs

| Modèle | Réglage | Crédits | € | Statut |
|---|---|---|---|---|
| `gpt-image-2` | 1280×720 moyenne | 185 | 0,037 | testé (images décoratives V2) |
| `gpt-image-2` | 4:5 1K haute | 973 | 0,195 | testé (2 slides) |
| `gpt-image-2.5-sunburst` | 4:5 1K haute | 255,84 | 0,051 | **utilisé sur 6 carrousels (≈ 80 générations)** |
| `flux-3-image` | 4:5 2K | 1 164 | 0,23 | chiffré, **non testé** (annoncé meilleur texte / mise en page, vrai 2K ou 4K) |
| `bytedance-seedream-5-pro` | 3:4 2K (pas de 4:5) | 818 | 0,16 | chiffré, **non testé** (photoréalisme, infographies) ; recadrage 3:4 → 4:5 |
| `gemini-3-pro-image`, `krea-3` | — | — | — | écartés (retouche / personnage constant ; look artistique) |

Test de 2 variantes de couverture en `sunburst` : aucune faute de texte, rendu à la hauteur de `gpt-image-2`, variante 2 avec tuiles plus grandes mais une tasse coupée (d'où la clause « no mugs, no desk objects »).

Pistes non explorées : tester `flux-3-image` 2K sur une couverture (résolution native, petits textes plus nets, 0,23 € la slide) ; générer en 2K sunburst si disponible.

## 4. Coûts réels par carrousel

| Carrousel | Slides | Crédits | € | Perte (essais, régénérations) |
|---|---|---|---|---|
| Shorts IA (Opus Clip, Quso, Munch) | 8 | ≈ 6 279 à 6 930 | 1,26 | ≈ 55 % (méthodes A, B, C avant le choix) |
| Avatars IA vidéo | 11 | 3 070 | 0,61 | 8 % (couverture refaite) |
| Outils GEO | 10 | 2 558 | 0,51 | 0 |
| Agents IA autonomes (v1 + v2) | 11 | 5 628 | 1,13 | 50 % (v2 refaite sur retour de Hari) |
| Agents de code (v1 + 5 slides refaites) | 11 | 4 093 | 0,82 | 31 % |
| Pubs IA (12 générations) | 11 | 3 070 | 0,61 | 8 % (couverture : virgule parasite) |
| **Total octobre** | | ≈ 24 700 | **4,94** | |

Écart non attribué : 650 crédits sur la soirée du 26/10 (probablement des régénérations du carrousel shorts en HTML). Un carrousel de 11 slides sans perte coûte 2 814 crédits (0,56 €) : le forfait de 25 000 crédits suffit pour ~9 carrousels.

## 5. Ce que les modèles font bien / mal (constaté sur ~80 générations)

Bien : titres très gras avec surligneur jaune, cartes et ombres, icônes 3D en verre, tableaux en cartes flottantes, podiums, maquettes d'interface, texte français avec accents.
Mal :
- **Petits textes et chiffres** : « AdCreative,ai » (virgule), « 3Я $ » (9 inversé), « référeecup » sur un modèle de Hari → contrôle visuel obligatoire, zoom sur les nombres.
- **Logos** : imitations génériques ou déformées → favicons réels collés sur des carrés magenta (technique du chroma-key).
- **Décor parasite** : plantes, tasses, carnets, ordinateurs partout → clause « STRICT » dans chaque prompt.
- **Données inventées dans les maquettes** (faux analytics, texte anglais) → « no readable words / no digits ».
- **Résolution** : sortie 832×1040 agrandie à 1080×1350 ; textes minuscules moins nets.
- **Récupération des favicons** : sites bloqués (403) depuis le bac à sable → `creative_attach_reference_file`. Qualité très variable (48 px à 256 px).

## 6. Process retenu

Voir `CONTENT_FACTORY/SKILL_CAROUSEL_FACTORY_V3.md` : fiche de faits → position → tirage dans le registre → storyboard → 1 génération par slide (bible de style fixe) → contrôle visuel slide par slide → correction locale ou régénération ciblée → logos réels par chroma-key → export 1080×1350 + PDF → README, dépenses, registre, journal.

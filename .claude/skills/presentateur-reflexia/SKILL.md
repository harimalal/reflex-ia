---
name: presentateur-reflexia
description: Use when producing or editing any Reflex IA reel, short or TikTok — Hari wants the validated animated presenter (illustrated man with podcast mic) in the bottom third of every next video — or when asked for « le présentateur », « le bonhomme », « le petit personnage qui parle en bas », lip-sync, gestes, or a change of polo colour.
---

# Présentateur Reflex IA

Personnage dessiné, bouche calée sur la voix, gestes, clignements, tantôt à gauche tantôt à droite.
**Validé par Hari le 28/12/2026 (« c'est parfait, utilise-les pour les prochaines vidéos ») : il va sur toutes les nouvelles vidéos**, sauf avis contraire de Hari. Ne pas le redessiner.

## Place à laisser dans la vidéo (à régler AVANT de fabriquer le fond)
- Le présentateur occupe **tout ce qui est sous y = 1250** (image 1080×1920), d'un côté puis de l'autre.
- Titres, **sous-titres**, chiffres, captures : tous **au-dessus de y = 1230**. Les moteurs vidéo placent souvent les sous-titres vers 1400 : remonter leur position.
- Regarder les images de contrôle : le moindre texte caché = refaire le fond, pas déplacer le présentateur.

## Utiliser
```bash
K=.claude/skills/presentateur-reflexia/scripts
python3 $K/presentateur.py travail.json controle --images 0.6 3 6 9   # d'abord, et regarder
python3 $K/presentateur.py travail.json sortie.mp4                    # puis la vidéo
```
`travail.json` (chemins relatifs à ce fichier) :
```json
{"voix": "voix.wav", "fond": "fond.mp4", "polo": "bordeaux",
 "phrases": [{"debut": 0.0, "humeur": "accroche"}, {"debut": 2.75, "humeur": "etapes"},
             {"debut": 5.5, "humeur": "negation"}, {"debut": 8.1, "humeur": "appel"}]}
```
| Clé | Valeurs |
|---|---|
| `voix` | piste **parlée** de la vidéo, alignée à 0 s (elle anime la bouche, elle n'est pas recoupée) |
| `fond` | vidéo, image ou couleur `#rrggbb` ; une vidéo garde sa durée et **son propre son** (`"son": "voix"` pour le remplacer) |
| `polo` | `marine` · `noir` · `bordeaux` · `vert` · `anthracite` — **une couleur différente de la vidéo précédente** |
| `phrases` | facultatif : sans lui, les reprises après silence et les humeurs sont devinées (affichées, à relire) |
| `humeur` | `accroche` · `etapes` · `explication` · `negation` (tête qui dit non) · `affirmation` · `calme` (mains parfois cachées) · `appel` (pouce, hochement) |
| `cote`, `gestes` | facultatifs par phrase : `"g"`/`"d"` ; `[["index", 0], ["deux", 1.0]]` (pose, secondes après le début) |

Poses : `repos mi index paume deux pouce mains jointes`. Voix : texte écrit avec `script-ami`, voix Sadachbia (`CONTENT/REELS_COMMUN/tts-sadachbia.py`), sans musique.

## Contrôle avant livraison
1. La sortie dit « déformation : aucun repli » (sinon : doigts ou traits dédoublés).
2. Images de contrôle regardées : aucun texte caché, bas du buste hors champ, logo R entier, cinq doigts.

## Règles de Hari (chacune vient d'un refus)
| Règle | Refusé |
|---|---|
| Tiers bas, bas du buste jamais visible | trop grand, buste coupé visible |
| Mains toujours attachées : images complètes | mains en pièces détachées |
| Même dessin partout : nouvelle pose = image éditée à partir de `assets/poses/repos.png` | bras dessinés par le code |
| Bras fins, quelques traits de muscle | bras gonflés |
| Lèvres du modèle n°05 (`assets/bouches/`) | lèvres trop claires |
| Polo à col, couleur unie foncée, petit R doré, micro podcast | motifs, croix, col blanc, gros logo |
| Fabrication locale ou Google peu cher ; pas de vidIQ pour lui | animation vidIQ |

## Nouvelle pose
`python3 $K/generer-pose.py nom "…"` (≈ 0,034 $), regarder l'image, ajouter `(coude, main)` en pixels 896×1200 dans `BRAS` et la pose dans une humeur de `HUMEURS`, puis relancer les images de contrôle.

Dépendances : Python (cv2, numpy, PIL, fontTools), ffmpeg, Node + Playwright. Police Cinzel Decorative (licence OFL jointe).

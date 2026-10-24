# planche-retexte : refaire les slides d'une planche IA avec le texte en HTML

Validé par Hari le 2026-10-24 sur deux planches : « plateformes IA native » (`CONTENT/planches/2026-10-24_plateformes-ia-native-notion-clickup-airtable/`, 3:4) et « podcast IA » (`CONTENT/planches/2026-10-24_podcast-descript-riverside-podcastle/`, 4:5 et 3:4).

Chaîne : découpe de chaque slide → agrandissement ×4 (EDSR, OpenCV, CPU, ~1 min par slide) → effacement du texte (inpainting sur fond dégradé ; aplat échantillonné sur les cartes ; mode `vcopy` pour ne pas étaler l'ombre d'un objet voisin) → texte refait en HTML (police Inter, largeur cible par ligne, centre vertical recalé sur l'encre de la source, surligneur derrière tout le texte) → rendu Playwright en 1080 px et 2160 px de large, en 3:4 (1080×1440) ou 4:5 (1080×1350, bords prolongés).

Ce qui reste en image : le texte DANS les interfaces d'ordinateur, les logos dessinés par l'IA, les étoiles, les icônes.

Préparation (hors repo) :
    python3 -m venv venv && venv/bin/pip install numpy opencv-contrib-python-headless pillow
    curl -L -o EDSR_x4.pb https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb
Dossiers : `src/sN.png` (slide recadrée au ratio 3:4 ou plus étroit, bords prolongés si besoin), `up/` (sorties agrandies), `plates/` (fonds sans texte), `out/`.
    venv/bin/python sr.py src/s1.png up/s1_edsr4.png                    # agrandissement (sr.py : voir exemples)
    CFG=cfg_podcast_ia ASP=45 venv/bin/python build.py 1 2 3 4 5 6 7 8     # ASP=34 (3:4) ou 45 (4:5) ; génère slideN_<ASP>.html
    node shot.mjs slide1_45.html out/s1.png 1                            # facteur 1 = 1080 px ; 2 = 2160 px
`CFG` = module de config (copier un fichier de `exemples/` à côté de build.py) : zones de texte à effacer (`bg`, `flat`, `vcopy`), pastille de compteur (`chip`), lignes à recréer (`items` : texte, x gauche, centre vertical, largeur cible). À réécrire pour chaque planche en lisant les coordonnées sur une grille posée sur la slide.

Limites : source de 380 px de large par slide (les visuels restent doux) ; une planche = un fond figé à son ratio (le 4:5 est obtenu en prolongeant les bords, pas en réinventant l'image) ; coins arrondis de la planche comblés par inpainting.

## Slides individuelles déjà en 4:5 (1080×1350), ajouté le 2026-10-24

Exemple : `CONTENT/planches/2026-10-24_reunions-fathom-fireflies-fellow/` (config : `exemples/cfg_reunions_ia_slides.py`). Plus de découpe de planche ni de bords à prolonger.
- Agrandissement ×2 par Lanczos + netteté légère (`SUF=lz2`) : EDSR ×2 sur du 1080×1350 prend ~7 min par slide sur CPU pour un gain à peine visible, abandonné ici. Sortie 2160×2700.
- `K=2 SUF=lz2 CFG=cfg_reunions_ia_slides ASP=45 venv/bin/python build.py 1 2 3 4 5 6 7 8`, puis `node shot.mjs slideN_45.html out/sN.png 2`.
- Options de config par slide : `corners` (comblement des coins arrondis), `edge=(g,d,h,b)` (bandes de bord à prolonger), `chip=None` si pas de compteur.
- Le texte posé dans une image tournée (carte inclinée) ou dans une interface est laissé en image ; les wordmarks des logos aussi.

# planche-retexte : refaire les slides d'une planche IA avec le texte en HTML

Test validé par Hari le 2026-10-24 sur la planche « plateformes IA native » (8 slides, `CONTENT/planches/2026-10-24_plateformes-ia-native-notion-clickup-airtable/`).

Chaîne : découpe de chaque slide, agrandissement ×4 (EDSR, OpenCV, sur CPU, ~1 min par slide), effacement du texte (inpainting sur fond dégradé, aplat blanc sur les cartes), texte refait en HTML (largeur cible par ligne, police Inter), rendu 1080×1440 et 2160×2880 par Playwright.

Les visuels (ordinateurs, logos, podium, icônes) restent ceux de la planche ; le texte qui est DANS une interface d'ordinateur reste en image.

Préparation (hors repo) :
    python3 -m venv venv && venv/bin/pip install numpy opencv-contrib-python-headless pillow
    curl -L -o EDSR_x4.pb https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb
Dossiers de travail : `src2/sN.png` (slide découpée au format 3:4), `up2/` (sorties agrandies), `plates/` (fonds sans texte), `out/`.
    venv/bin/python sr.py src2/s1.png up2/s1_edsr4.png      # agrandissement
    venv/bin/python build.py 1 2 3 4 5 6 7 8                 # fonds nettoyés + slideN.html
    node shot.mjs slide1.html out/s1.png 2                   # rendu (facteur 2 = 2160×2880)
`cfg.py` : coordonnées (px de la slide source) des zones de texte à effacer (`bg`, `flat`) et des lignes à recréer (`items`). À réécrire pour chaque nouvelle planche, en lisant les coordonnées sur une grille superposée à la slide.
Limites : planche source de 384×512 px par slide (les visuels restent doux) ; une planche = un format (3:4) ; coins arrondis de la planche comblés par inpainting.

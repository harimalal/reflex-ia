# Relancer le moteur
Outils hors dépôt (à réinstaller si la session a été vidée) :
```
python3.13 -m venv bl && bl/bin/pip install bpy numpy pillow fonttools brotli     # Blender 5.3.1, ≈ 430 Mo à télécharger
npm i @dimforge/rapier3d-compat
```
`BL` = python du venv ci-dessus. Tout est relançable : une image déjà faite n'est pas refaite.
1. `RAPIER=<…>/node_modules/@dimforge/rapier3d-compat node sim.mjs all ../work/sim` : physique (30 s), positions et chocs. Même graine, même résultat.
2. `montage.py` : le découpage (durées, voix, sous-titres, mentions). Tout le reste le lit.
3. `BL film.py final [plan…]` : images 720×1280, 6 à 8 échantillons débruités, plus deux plaques 1080p par plan. `film.py brouillon` pour un essai.
4. `BL compo.py final <plan> <sortie>` : agrandit et rend le détail des plaques. `BL couture.py <plan> <entrée> <sortie>` pour zapier, n8n, make, regle.
   `tout.sh` enchaîne 3 et 4 et efface les images.
5. `BL ../son/son.py ../voix/coupe mix.wav` puis `python3 surcouche.py` (avec `NODE_PATH`) puis `BL final.py ../work/plans mix.wav ../out/reel-37.mp4 1080 1920 ../couvertures/couverture-retenue.png`.
6. Couvertures : `BL couv.py ../couvertures 100 20`, `pastille.cjs`. Cadrage sans rendu : `BL cadrage.py`. Nombre de billes : `calcul.py`.
Voix : `../voix/tts.py` (appel payant), découpe `../voix/cut.py`.

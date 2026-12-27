# Consignes communes, reels n°55 à 59
Cinq films, cinq univers. Hari veut être **surpris** : matière, mouvement et histoire au niveau d'un petit film d'animation, pas d'une présentation animée.

## À lire, dans cet ordre
1. `.claude/skills/video-libre/SKILL.md` (moteur, commandes, contrat de `film.html`) et `libre.js`.
2. Ton `contenu.json` : **le texte et la voix sont faits, n'y touche pas** (seuls `avant` et `fin` se règlent, sans nouvel appel). Tout se cale sur `S.scene`.
3. `preuves/<N°>/` : entrée, demande, réponse réelle. **Tout texte ou chiffre à l'écran vient de là.** Rien d'inventé.
4. Regarde une seule image pour le niveau attendu : `CONTENT/REELS_INSTAGRAM/couverture-reel-instagram-reflexia-53.png`.

## Image
- 1080 × 1920. Rien d'important dans les 220 px du haut ni sous y = 1430 (Instagram). Sous-titres sur 1 ou 2 lignes, centrés vers y = 1512, police et support de ton univers, contraste fort. Ils ne couvrent jamais l'action. Marge de droite : 120 px libres entre y = 1000 et 1430 si possible.
- Titre d'accroche énorme et complet dès l'image 0, déjà en mouvement (3 à 6 mots). Les 3 premières secondes doivent arrêter le pouce sans le son.
- La phrase à recopier (`demande.txt`, mot pour mot, avec le nom Claude visible) : lisible au téléphone, **complète et immobile 2,5 s au moins**.
- Tout texte utile : 44 px au moins en hauteur de caractère, le principal bien plus. Un nombre est toujours accompagné de son unité.
- **Orange #D97757 réservé** à ce que Claude trouve, au mot accentué, au mot à commenter.
- Fond coloré et lumineux. Ni tout blanc, ni tout noir. Pas de halo, pas de badge flottant, pas de dégradé « IA » violet, pas d'emoji.
- Jamais le même cadre deux scènes de suite : caméra, échelle ou lieu changent. Aucune image figée plus de 1,2 s (contrôle automatique à 1,5 s) : il y a toujours un petit mouvement naturel dans le décor.
- Mouvement avec poids, élan, retombée, léger décalage entre objets. Un geste = un bruit (écris tes bruits dans `sons.py` ; pas de note tenue, pas de mélodie, pas de musique).
- Dernière image = réponse à la première (boucle).
- Pas de « Reflex IA », pas de vrai logo de réseau social, pas de personne réelle. Logo Claude disponible : `/papier/logo-claude.svg`.

## Méthode
1. Construis tout `film.html`, puis planche de 18 images (`--col 6 --l 330`) couvrant toutes les scènes et 3 images dans les 2 premières secondes. **Regarde-la vraiment**, plus 3 ou 4 images en grand. Corrige jusqu'à ce que tu en sois fier : chevauchements, textes coupés, vides, éléments illisibles, transitions molles.
2. Vérifie les transitions : images à ±0,1 s de chaque changement de scène.
3. Sors `planche.jpg` définitive et **arrête-toi** : rends un rapport de 10 lignes au plus (ce qu'on voit scène par scène, doutes restants). La vidéo complète se fait après mon accord.
- Le rendu 3D est logiciel (pas de carte graphique) : vise moins de 0,5 s par image. `flock /tmp/render.lock` pour toute vidéo. Cinq personnes partagent 4 cœurs : planches de 18 images au plus, et `--l 330`.
- Aucun autre appel payant (voix, image, vidéo). Aucune recherche web nécessaire. Ne commite pas, ne pousse pas, n'écris que dans ton dossier de film.
- Rapport et commentaires en français.

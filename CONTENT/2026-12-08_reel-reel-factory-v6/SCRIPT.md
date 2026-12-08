# Reel n°9 v6 — « Usine à reels » (8/12/2026)

Refonte du n°9 (`2026-11-28_reel-reel-factory/`) dans le style caméra validé (`REELS_COMMUN/STYLE_CAMERA.md`).
Vidéo : `out/reel-9-v6.mp4` · couverture : `out/couverture.png` (style n°2/3, « N°9 ») · voix Zubenelgenubi (gemini-3.8-flash-tts), une prise.

## Texte (12 phrases)

1. Je ne monte plus mes reels : c'est Claude qui le fait.
2. Les reels accrochent le plus, mais en faire un, c'est un casse-tête.
3. Il faut du fond, sinon on décroche.
4. Et de la forme : des effets, une transition toutes les quelques secondes, tout écrit au mot près.
5. Claude écrit le script, choisit les images, place les effets et cale la voix.
6. Toi, tu valides le texte. C'est tout.
7. Un truc ne te plaît pas ? Tu le dis, il refait.
8. Fond trop sombre, titre illisible : une phrase, et c'est corrigé.
9. C'est un système : tu le règles une seule fois. Ta charte, ton ton, tes effets préférés.
10. Ensuite, tu demandes : fais-moi une nouvelle vidéo. Elle sort en vingt minutes.
11. Toutes ces vidéos sont sorties comme ça.
12. Tu veux le même système ? Commente « reel », je te l'envoie.

Changements par rapport au n°9 : accroche réécrite (« Je ne monte plus mes reels : c'est Claude qui le fait. », 11 mots) ;
phrases raccourcies et plus directes ; appel « Commente « reel » ». Aucune affirmation nouvelle.
« Ce qui accroche le plus » et « vingt minutes » restent des dits de Hari, non mesurés (« hors retouches » à l'écran).

## Scènes

| Scène | Montré | Réel / reconstitué |
|---|---|---|
| intro | couverture en calques | réel (couverture) |
| craft | un vrai reel qu'on quitte d'un coup de pouce, puis le montage à la main (effets glissés, transitions, mots un par un) | reels réels ; éditeur reconstitué |
| claude | 4 postes : script (texte réel), images (vrais visuels), effets (vrais noms des briques), voix | espace reconstitué, contenus réels |
| valide | le texte de ce reel, clic « Valider » | document reconstitué, texte réel |
| refait | la vraie demande « Refais la couverture, qu'on voie bien le titre » → « C'est refait. », puis les deux vrais avant/après du n°8 au balayage | conversation reconstituée ; avant/après réels |
| systeme | 3 cartes qui se verrouillent : charte, ton (copain, tutoiement, voix), effets (glisse, halo, sticker, pastille, titres) | reconstitué, éléments réels du système |
| nouvelle | « Fais-moi une nouvelle vidéo » → le vrai reel n°2 sort, sticker « 20 min · hors retouches » | conversation reconstituée ; reel réel |
| montage | les 8 reels publiés qui tournent | réel |
| cta | on tape « reel » sous le post | Instagram reconstitué |

## Fabrication

`python3 -I tts.py /tmp/v6-9` → `python3 -I plan.py /tmp/v6-9` → `node layers.cjs .` → `node assemble.cjs` → contrôles (qa, standard, débordements, chevauchements, erreurs) → rendu sous verrou (`synth.cjs`, `render.cjs`, `mix.py --sans-nappe --sfx 0.3`).
Correctifs locaux : `tts.py` tolère une transcription vide ; `plan.py` ignore un clic de 90 ms en tête de phrase et cale s11 à la main (groupes 2-1-1).

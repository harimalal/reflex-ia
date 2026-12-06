# SCRIPT — Reel n°6 v5 « Mon site tourne à 0 € » (6/12/2026, ≈ 72,7 s)

Même texte que la v9 (`../2026-11-27_reel-deployer-site-claude/SCRIPT.md` : texte lu, sources, limites inchangés). Voix : Zubenelgenubi, `gemini-3.8-flash-tts`, tempo 1,16 et silences 0,08 s conservés.
Changement de forme : la phrase d'ouverture (o0) est dite sur la couverture animée ; les anciennes légendes courtes deviennent les étiquettes de scène ; le sous-titre suit la phrase lue (« zéro euro » écrit « 0 € »).

## Visuels (retours de Hari du 6/12 : seulement des interfaces où l'on clique, écrit, bouge la souris ; images entières ; deux fenêtres)
- Ouverture : vrais comparatifs du site, clic sur le filtre « Image & vidéo », puis « Automatisation & agents », clic sur une carte, l'article défile ; encart « Mise en ligne : 0 € — hors nom de domaine et abonnement Claude ».
- Autres moyens : onglets « Page à la main », « Wix », « WordPress » (simples noms, contenu gris générique, aucune affirmation) fermés au clic ; reste reflex-ia.com.
- Stack minimum : A = dépôt GitHub (noms de fichiers réels, 132 articles), puis Cloudflare Pages (reconstitution, sans chiffre), puis les 6 vraies pages entières ; B = Claude Code (commande tapée, étapes).
- Claude Code pilote : la demande se tape, la page passe en charte « océan » (build de démonstration) ; encart « 0 ligne de code tapée » (dit de Hari). Étiqueté « Illustration ».
- Pages : navigation dans le vrai site (clic carte, menu Comparatifs, menu Guides, URL tapées pour la page de vente et la newsletter).
- Charte : demande tapée ; accueil balayé en « océan », puis 4 pages entières en « océan » puis « forêt » (builds de démonstration, non publiés).
- Tous les articles : liste réelle des fichiers de `src/content/blog` qui passent au vert, build vérifié (liens, champs) ; « Illustration » : aucune opération réelle enregistrée.
- Appel : on tape « site » dans les commentaires (Instagram reconstitué).

## Réel / reconstitué
Réel : captures du site (build local du 27/11/2026), chartes de démonstration, noms de fichiers, 132 articles. Reconstitué : GitHub, Cloudflare Pages, terminal Claude Code, onglets, Instagram (sites externes inaccessibles depuis la session : astro.build, pages.cloudflare.com, github.com refusés par le proxy). Tuile « astro » : simple étiquette texte, pas le logo officiel.

## Contrôles
QA, chevauchements (728 instants), débordements, erreurs console, standard (captures réelles 71 %) : verts.

# SCRIPT — Reel n°6 v6 « Mon site tourne à 0 € » (7/12/2026, ≈ 51,6 s)

Style caméra validé sur le n°2 v6b (`../REELS_COMMUN/STYLE_CAMERA.md`) : un plateau par scène, la caméra va chercher ce que dit la voix, glissements, titre court par idée, sous-titres. Sujets grands (≥ 980 px de large au repos, règle de Hari du 7/12). Voix : Zubenelgenubi, `gemini-3.8-flash-tts`, **une seule prise** découpée phrase par phrase (accord ≥ 0,99) ; énumération des pages lue à 1,15.
Sources des faits : `../2026-11-27_reel-deployer-site-claude/SCRIPT.md` (inchangées).

## Texte avant (v9/v5) → après
- o0 « Voilà mon site, Reflex IA, pour trouver les meilleurs outils et systèmes IA ! » + o2 « Et en plus, sa mise en ligne me coûte zéro euro ! » → **t1 « Mon site tourne à 0 €. » t2 « Hors nom de domaine et abonnement Claude. »** (accroche)
- o0 + o1 « Les plus simples, les plus fiables, les plus efficaces, avec leurs vraies limites, pour ton besoin ! » → a1 « Reflex IA : les meilleurs outils et systèmes IA, avec leurs vraies limites. »
- v1 « Il existe plein d'autres moyens de faire un site, mais là, on va bien plus vite ! » → « D'autres moyens existent. Celui-ci va bien plus vite. »
- s1 « Mon système, c'est le stack minimum ! » → « Le stack minimum. » ; s3 « Cloudflare gère les évolutions : je change un truc, et c'est en ligne, tout seul ! » → « Cloudflare : je change un truc, c'est en ligne, tout seul. » ; s2, s4 quasi inchangées.
- n1 « … j'ai pas tapé une ligne de code ! » → « … zéro ligne de code tapée. »
- g1–g6 (6 phrases) → g1 « Résultat : l'accueil, les articles, les comparatifs, les rubriques, la page de vente, la newsletter. »
- c1 + c2 → c1 « Je change la charte une seule fois : toutes les pages suivent. »
- m1 + m2 → m1 « Optimiser tous les articles ? Une seule demande. » ; m3 « … le site se vérifie avant d'être mis en ligne. »
- k1 « … Commente « site », et je te l'envoie pour le répliquer à ta sauce ! » → « Tu veux le même système ? Commente « site », je te l'envoie. »
Aucune affirmation nouvelle.

## Visuels
- Site : vraie accueil (zoom sur le titre), vrai article (zoom sur l'encadré), puis 3 colonnes « Page à la main / Wix / WordPress » (noms seuls, contenu gris) qui tombent ; la vraie accueil arrive, sticker « Plus vite ».
- Stack : 3 tuiles hautes (GitHub, Cloudflare, Astro) ; dépôt GitHub (noms de fichiers réels, clic sur « src / content / blog · 132 articles ») ; Cloudflare Pages (En cours → Succès, clic « Voir le site ») ; la vraie accueil ; fichiers d'articles → les 4 vraies pages entières.
- Claude Code : la demande se tape en français, la vraie accueil passe en charte océan (build de démonstration), sticker « 0 ligne de code ».
- Pages : la caméra glisse d'une vraie page à l'autre, plein cadre.
- Charte : zoom sur l'accueil qui change de charte, puis les 4 vraies pages passent en océan, puis en forêt (builds de démonstration).
- Tous les articles : vrais noms de fichiers qui passent au vert (illustration), terminal du build.
- Appel : « site » tapé dans les commentaires (Instagram reconstitué).

## Réel / reconstitué
Réel : pages du site (build local du 27/11/2026), chartes océan/forêt (builds de démonstration, non publiés), noms de fichiers, 132 articles. Reconstitué (étiqueté) : GitHub, Cloudflare Pages, terminal Claude Code, colonnes « autres moyens », Instagram. Tuile « astro » : étiquette texte, pas le logo officiel.

## Contrôles
QA, chevauchements, débordements, erreurs console, standard (captures réelles 5/6 scènes) : verts. `standard.cjs` de ce dossier regarde le sous-titre au milieu de la phrase puis à ±10 % (un changement de groupe de sous-titres tombait pile au milieu de 3 phrases).

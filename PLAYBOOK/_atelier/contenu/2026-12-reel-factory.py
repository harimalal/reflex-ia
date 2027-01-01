P = dict(
 nom='La Reel Factory', h1='Tu donnes un sujet, la vidéo sort <mark>notée</mark>.',
 recherche="Playbook Reflex IA : Reel Factory, produire des reels sans intervention, accroches reprises de vidéos qui surperforment, phases, portes, note sur 100, contrôle des faits, légendes, reels 71 à 103.",
 lead="La façon dont les reels n°71 à 80 ont été faits, le 29 décembre 2026, et ce que les lots suivants (n°81 à 103) ont changé : ce qui a marché, ce qui a été refusé, et comment relancer un lot avec une phrase.",
 totaux=[('10', 'vidéos dans le premier lot (n°71 à 80)'), ('6', 'portes à passer par vidéo'), ('7 sur 7', 'au-dessus de 80 au dernier lot (n°97 à 103)'), ('0', 'publication sans ton accord')],
 blocs=[
  dict(t='etapes', id='chaine', nav='La chaîne', titre='Les sept phases', intro="Le skill `reel-factory` déroule tout. Une porte rouge bloque la phase suivante.", etapes=[
    ('0. Sujet', "donné par toi, ou pris dans ce qui surperforme."),
    ('1. Angle et preuve', "on fait le vrai test d'abord ; il décide de l'angle. Réponses brutes gardées dans `preuves/`."),
    ('2. Texte', "`script-ami`, comme à un ami."),
    ('3. Images', "film calé sur le texte, présentateur, fond clair."),
    ('4. Note', "un juge qui n'a pas fait la vidéo note sur 100. On corrige, on renote."),
    ('5. Production', "voix, rendu, contrôles, contrôle des faits."),
    ('6. Livraison', "couverture, légende, page à envoyer, Notion « À valider », envoi.")],
   ctitre='Commandes', controle=['`python3 .claude/skills/reel-factory/factory.py etat <lot>`', '`python3 .claude/skills/reel-factory/factory.py controle <lot> <phase>`', '`bash outils/produire.sh <film>` (depuis le dossier du lot)']),
  dict(t='table', id='accroches', nav='Accroches', titre='L’accroche se reprend, elle ne s’invente pas', intro="Refus de Hari : « les hooks sont faibles et on ne comprend pas le sens ». Depuis, chaque accroche reprend la mécanique d'une vidéo qui a surperformé, avec l'outil nommé dès la première phrase.", tetes=['Moule', 'Multiple observé', 'Notre accroche'], lignes=[
    ['Arrête de [demande courante] à [outil]', '×866', 'Arrête de demander à Claude d’humaniser tes mails !'],
    ['Si tu as [geste risqué], vérifie ces N endroits', '×2506', 'Un secret confié à ChatGPT ? Vérifie 3 endroits !'],
    ['La question que tout le monde se pose', '×5275', '2 IA toutes seules, ça parle de quoi ?'],
    ['L’astuce venue d’un autre monde', '×1677', 'Tes clients comprennent rien ? Dis ça à Claude !'],
    ['Gros résultat au même endroit', '×652', 'Planifie toute ton année avec Claude !'],
    ['Contre-pied appuyé par le fabricant', '×398', 'Huit agents IA ? Arrête, un seul suffit !'],
    ['[Outil] fait [chose] à ton entreprise', '×249', 'Claude envoie tes clients chez ton concurrent !']]),
  dict(t='cartes', id='videos', nav='Les dix', titre='Les dix vidéos', cartes=[
    dict(titre='N°71 à 75', src='Avant/après, tableau, face-à-face, liste, écran filmé. Notes finales : 81 · 81 · 85 · 79,8 · 79,8.', images=[('p-video-71', 'N°71 STYLE'), ('p-video-72', 'N°72 LIMITE'), ('p-video-73', 'N°73 PAGE'), ('p-video-74', 'N°74 CASIER'), ('p-video-75', 'N°75 RÉGLAGE')], images_titre='Planches'),
    dict(titre='N°76 à 80', src='Texte annoté, vraie page, schéma, conversation, galerie. Notes finales : 77 · 80,5 · 74,5 · 81 · 84,5. Les 76 et 78 ont été corrigées après leur note.', images=[('p-video-76', 'N°76 AVION'), ('p-video-77', 'N°77 ANNÉE'), ('p-video-78', 'N°78 FICHE'), ('p-video-79', 'N°79 ARRÊT'), ('p-video-80', 'N°80 AFFICHE')], images_titre='Planches', dossier=['CONTENT/2026-12-29_lot-tendances', '.claude/skills/reel-factory'])]),
  dict(t='cles', id='faits', nav='Les faits', titre='Le contrôle des faits', intro="Quatre films corrigés après la note, un refait : d'où ce contrôle.", items=[
    ('La phrase à copier', "est testée mot pour mot, celle de l'écran. "), ('Avant et après', "viennent du même essai."), ('Un écran montré', "existe vraiment."), ('Le test', "se fait là où la vidéo dit de le faire.")]),
  dict(t='etapes', id='legendes', nav='Légendes', titre='La trame d’une légende', etapes=[
    ('Première ligne', "le problème, lisible seul."), ('La preuve', "ce qu'on a testé, avec les chiffres du test."), ('L’appel', "« Commente MOT, je t’envoie le système à copier-coller. »"), ('La précision', "ce que le test ne prouve pas, la source."), ('5 hashtags', "et 3 autres premières lignes gardées dans `LEGENDES.md`.")],
   ctitre='Où retrouver les contenus', controle=['Publication et textes : base Notion « Publications réseaux Reflex IA »', 'Livrables et artefacts : cockpit, projet Création de contenu', 'Fichiers : `CONTENT/REELS_INSTAGRAM/`']),
  dict(t='cles', id='ecarts', nav='À corriger', titre='Ce qui reste imparfait sur ce lot', items=[
    ('Accroche', "2,8 à 2,9 s sur les n°71, 74 et 75, pour 2,5 s visées. "), ('Appel final', "3,2 à 4 s, pour 3 s prévues : la phrase fixe est longue."), ('Deux phrases', "dépassent 18 mots (n°73 et n°76)."), ('Titres', "la première ligne est haute : à vérifier sur téléphone.")]),
  dict(t='cles', id='systemes', nav='Lot 81 à 86', titre='Monter le niveau : des systèmes, pas des micro-tâches', intro="Le 29/12, six vidéos plus stratégiques. Vidéos finies notées de 63,5 à 73 : toutes sous 80, livrées avec leur note.", items=[
    ('Planche et vidéo finie', "ne se notent pas pareil : la 83 passe de 82,8 (planche) à 73 (vidéo). Les écrans figés 5 à 7 s ne se voient que sur la vidéo."),
    ('Vidéo tronquée', "la 85 avait 21 s d'image pour 40 s de son, et le contrôle disait PASSE. Il compare maintenant les deux durées."),
    ('Deux rendus en parallèle', "ne jamais effacer les dossiers temporaires d'un rendu qui tourne. Un disque plein vient des images de rendu dans /tmp."),
    ('Contrôle des faits', "refait avant la livraison : une couverture disait « crédit » pour une exécution.")]),
  dict(t='cartes', id='videos-81', nav='Vidéos 81 à 86', titre='Les six vidéos du lot 81 à 86', cartes=[
    dict(titre='N°81 à 86', src='Notes des vidéos finies : 70,5 · 63,5 · 73 · 71 · 69,8 · 71. Leurs pages à envoyer ne sont pas encore en ligne.', chips=[('6', 'vidéos'), ('40 à 44 s', '')], videos=[('81', 'N°81 · 97 dollars par mois ?'), ('82', 'N°82 · Une fois, ou six ?'), ('83', 'N°83 · Claude Code ne te connaît pas'), ('84', 'N°84 · Appel fini'), ('85', 'N°85 · Tes clients disent non ?'), ('86', 'N°86 · Arrête de demander une stratégie')], images=[('p-video-'+n, 'N°'+n) for n in ('81', '82', '83', '84', '85', '86')], dossier=['CONTENT/2026-12-29_lot-systemes'])]),
  dict(t='table', id='tours', nav='Lot 97 à 103', titre='Quatre tours de juge : ce que ça change', intro="Dernier lot, sept styles animés. Au premier tour, aucune vidéo ne passait 80 ; au quatrième, les sept. Détail dans le playbook « Les sept styles animés ».", tetes=['Tour', 'Notes', 'Ce qu’on corrige à ce moment-là'], lignes=[
    ['1', '71,5 à 78', 'les défauts bloquants : texte coupé, consigne jamais testée, prix sans volume'],
    ['2', '77 à 80,75', 'la règle qui manque : quoi garder, par quoi commencer'],
    ['3', '79,75 à 85,75', 'les images seulement : écrans figés, mots partis trop tôt'],
    ['4', '83 à 86,75', 'des détails, corrigés sans renoter']], gagne=[3]),
  dict(t='copier', id='copier', nav='À copier', titre='Les phrases pour relancer', items=[('Un sujet', "Lance la Reel Factory sur : [sujet]."), ('Un lot', "Lance 10 vidéos sur les sujets qui surperforment.\nVarie les angles et les formats. Fond clair seulement.\nAccroches reprises de vidéos qui ont marché.")])],
 pied="Sources : `.claude/skills/reel-factory/`, `CONTENT/2026-12-29_lot-tendances/` (fiches, preuves, notes), `CONTENT/2026-12-29_lot-systemes/`, `CONTENT/2026-12-30_lot-sept-styles/`, retours de Hari. Mise à jour du 1er janvier 2027.",
 slides=[
  dict(c='title-slide dark', sur='Playbook · la Reel Factory', h='Dix vidéos, et personne pour valider les planches', vo="C'est la note qui décide. Mais elle a failli laisser passer des choses fausses.", loop='Lesquelles ?'),
  dict(sur='La demande', h='« Que tu puisses tout lancer sans que j’aie à intervenir »', loop='Restait à savoir qui dit non.'),
  dict(c='dark', sur='La méthode', h='Six portes, un juge qui n’a pas fait la vidéo', cases=[('Prouver', 'Le vrai test d’abord.'), ('Écrire', 'Comme à un ami.'), ('Noter', '80 sur 100, aucun critère sous 7.'), ('Vérifier', 'Chaque phrase contre les preuves.')], loop='Premier refus : les accroches.'),
  dict(sur='Le grain de sable', h='Des accroches qu’on ne comprenait pas', vo="Des formules à deviner. La correction : reprendre le moule d'une vidéo qui a marché, et nommer l'outil tout de suite.", loop='Deuxième surprise : les faits.'),
  dict(c='dark', sur='Le contrôle des faits', h='Une belle vidéo peut montrer un écran qui n’existe pas', vo="Quatre films corrigés, un refait. Depuis, la phrase montrée est testée mot pour mot.", loop='Et le résultat ?'),
  dict(sur='Les chiffres', h='Six vidéos sur dix au-dessus du seuil', stats=[('10', 'vidéos'), ('85', 'meilleure note'), ('74,5', 'plus basse'), ('0', 'publiée')], loop='Et le lot d’après ? Pire.'),
  dict(c='dark', sur='La suite', h='Zéro sur six, puis sept sur sept', cases=[('N°81 à 86', 'Aucune au-dessus de 80 une fois la vidéo finie.'), ('Le changement', 'On juge la vidéo finie, plusieurs fois, avec un regard neuf.'), ('N°97 à 103', 'De 71,5 au premier tour à 83 au moins au quatrième.')], loop='Et toi, là-dedans ?'),
  dict(c='title-slide dark', sur='Et maintenant', h='Un sujet, une phrase, puis tu valides la publication', vo="Dans Notion, passe en « Validé » seulement ce que tu veux voir partir.", loop='Prochain épisode : la mise en ligne.')],
 journal=dict(fait=[('29/12', 'Skill `reel-factory` : phases, portes, note', 'En service'), ('29/12', 'Accroches reprises de vidéos qui surperforment', 'Demande de Hari'), ('29/12', 'Reels n°71 à 80, contrôle des faits, Notion et cockpit', '6 sur 10 à 80 ou plus'), ('29/12', 'Reels n°81 à 86, des systèmes', '63,5 à 73, livrés avec leur note'), ('30/12', 'Classements n°93 à 96', 'N°93 validé, les autres en attente'), ('30/12', 'Reels n°97 à 103, quatre tours de juge', '83 à 86,75, verdict de Hari attendu')],
  erreurs=['Accroches à deviner → moule prouvé et outil nommé.', 'Faits faux à l’écran → contrôle des faits avant la voix.', 'Plus de trois tours de note sur cinq vidéos → tester la preuve avant de fabriquer.', 'N°104 (histoire de Hari, « de zéro à héros ») : 64,5 → 64 → 69 → 69 en quatre tours, accroche 6/10. Une histoire personnelle promet « un seul fichier » mais en montre deux (règles à part) → une seule pièce du début à la fin, et le geste du spectateur montré jusqu’au résultat.', 'N°105 (même histoire en écran filmé) : 66 → 69,5 → 66. Un juge note un bilan comme une promesse : chaque chiffre dit doit se compter à l’écran (vraie liste, total dans le titre de la fenêtre), le titre suit la voix chiffre par chiffre, une réponse de preuve fait au moins 38 px.'],
  decisions=['Hari ne valide plus les planches ; la publication reste soumise à son accord.', 'Fond clair seulement, format différent par vidéo.'],
  appris=['Le test décide de l’angle, pas l’inverse.', 'La planche et la vidéo finie ne se notent pas pareil : juger la vidéo finie.', 'Un juge neuf à chaque tour, ou presque, trouve d’autres défauts.'], cout='Voix Google seulement. Jetons non mesurés.', arret='Lots 71 à 86 et 93 à 103 livrés, rien de publié.', suite=['Mettre en ligne les pages à envoyer avant de publier.', 'Viser 2,5 s d’accroche et raccourcir l’appel.']))

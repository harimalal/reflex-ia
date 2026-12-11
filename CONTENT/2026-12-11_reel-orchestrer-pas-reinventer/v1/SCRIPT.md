# Reel n°21 — « Ne réinvente pas la roue » (validé par Hari le 11/12/2026)

Idée de Hari : avec Claude Code on peut tout créer sans être développeur, presque gratuitement — mais recréer un outil qui existe déjà fait perdre le focus. La force de Claude : orchestrer des outils éprouvés, pas les refaire. Ajouts de Hari (11/12) : outil de posts = Metricool ; 6 usages ; introduction « tout le monde se croit développeur » illustrée par de vrais exemples vus sur les réseaux, avec les vrais logos.

Sortie : `out/reel-21.mp4` (1080×1920, 30 i/s), couverture `out/couverture.png` (pastille N°21). Voix Sadachbia enjouée, une prise (consigne de style coupée), sans tempo, non ralentie.

## Chaîne
`python3 -I tts.py /tmp/v21/work` → `python3 -I plan.py /tmp/v21/work` → `node layers.cjs .` → `node assemble.cjs` → `node events.cjs` → `node qa.cjs` → `node standard.cjs` → `node synth.cjs /tmp/v21/work` → `flock /tmp/render.lock env NODE_PATH=$(npm root -g) node render.cjs --out out/reel-muet.mp4 --frames /tmp/v21/frames` → `python3 -I mix.py /tmp/v21/work out/reel-muet.mp4 out/reel-21.mp4 --sans-nappe --sfx 0.3` (mix-v8) → `node cover.cjs` → `../REELS_COMMUN/controle-reel.sh out/reel-21.mp4`.
Réglages à garder : `force_end.s7 = 46.12` (sans lui « Google Sheets » part dans la phrase suivante). La consigne de style lue à voix haute a été coupée à 5,37 s (silence de 0,8 s) ; `tts.py` et `REELS_COMMUN/tts-sadachbia.py` cherchent maintenant un silence ≥ 0,6 s (au lieu de 0,9 s).

## Texte lu
1. Aujourd'hui, tout le monde se croit développeur. Tout le monde crée ses propres outils.
2. Il suffit d'ouvrir YouTube : des Shorts à des centaines de milliers de vues t'expliquent comment créer ton appli avec Claude.
3. Et c'est vrai : sans être développeur, tu peux créer tes propres outils. Et ça tourne presque gratuitement.
4. Mais pourquoi passer des semaines à refaire un outil qui existe déjà ? Ces outils ont des années de retours clients derrière eux.
5. Le recopier, ce sera moins cher. Mais tu hérites de tout le reste : les bugs, les réglages, la mise en ligne, les comptes.
6. Résultat : tu passes ton temps sur l'outil, pas sur ton travail.
7. Six exemples. Programmer tes posts ? Metricool. Ta newsletter ? Brevo. Tes rendez-vous ? Calendly. Le suivi de tes clients ? HubSpot. Tes formulaires ? Google Forms. Tes chiffres ? Google Sheets.
8. Et Claude, dans tout ça ? Il prépare, l'outil exécute : il rédige tes posts, ta newsletter, il remplit ton tableur.
9. Sa vraie force, ce n'est pas de réinventer la roue. C'est de tout orchestrer.
10. Ton objectif, ce n'est pas de devenir développeur, ni de lancer un SaaS. C'est ton résultat. Alors reste focus.
11. Commente « outils », et je t'envoie la liste des outils à brancher à Claude.

## Mise en scène (plan large, sans « Reflex IA » en scène)
- Intro : la couverture en calques (5 outils en carrés blancs).
- Vague de tutos : 5 vraies cartes de Shorts YouTube (miniature, titre, vues, date relative), « Shorts YouTube publics, vues relevées le 11 décembre ».
- « Et c'est vrai » : carte « Ton outil maison · avec Claude Code » + 3 coches.
- Le piège : « Outil éprouvé / Des années de retours clients » face à « Ton outil maison / Des semaines à refaire », puis 4 croix rouges (bugs, réglages, mise en ligne, comptes), puis « Sur l'outil / Pas sur ton travail ».
- 6 exemples : Claude au centre, 6 cases autour ; le logo arrive et un trait le relie à Claude quand la voix le nomme.
- « Claude prépare, l'outil exécute » : des paquets partent de Claude vers Metricool, Brevo et Google Sheets ; « Orchestrer ».
- Objectif : « Devenir développeur » et « Lancer un SaaS » barrés, « Ton résultat » coché, « Reste focus ».
- Fin : « outils » se tape dans un commentaire, puis la carte « La liste des outils à brancher à Claude ».

## Sources
- Shorts YouTube captés le 11/12/2026 par `../REELS_COMMUN/veille-shorts.cjs` (pages publiques, requêtes « claude code », « build your own app with claude », « claude code app no coding ») ; liste complète : `sources/veille-shorts-2026-12-11.json`. Cartes montrées (titres coupés à 2 lignes par « … ») :
  - nIsSK5iqr9M — « He Spent 11 Weeks Making a Game With Claude — It Feels Complete » — 774 k vues — il y a 1 mois
  - gVxN-F22N6o — « Claude Fable 5 in Antigravity Build insane Portfolio Website » — 430 k vues — il y a 5 mois
  - fwhcOK_OsRU — « Build apps with Claude Code plus Google Stitch » — 203 k vues — il y a 5 mois
  - x3TiPhHP5-g — « I Built These 3 Apps With Claude Code. Here Is How » — 174 k vues — il y a 2 mois
  - JscSoSLiAes — « Here is how you can build and lunch a Full Mobile App using Claude Code » — 109 k vues — il y a 5 mois
- Logos : paquets npm `simple-icons` 16.40.0 (Calendly, Brevo, Google Forms, Google Sheets, HubSpot, couleurs officielles du paquet) et `@iconify-json/logos` 1.2.21 (Claude, YouTube). Metricool : initiale « M » (aucun logo disponible dans ces paquets, site officiel inaccessible depuis la session).
- Couverture : photo du n°20 (Unsplash _c9iPLn7emA, Aerps.com, licence Unsplash).

## Limites
- Prix et offres gratuites NON vérifiés : les pages tarifs (metricool.com, brevo, calendly.com, hubspot.com, Google) sont bloquées par le réseau de la session ; le reel ne cite donc aucun prix. « Ça tourne presque gratuitement » reprend l'affirmation de Hari sur les outils maison.
- Aucun branchement direct à Claude n'est affirmé : formule « Claude prépare, l'outil exécute » ; le CTA « outils à brancher à Claude » est la promesse de Hari (la liste reste à écrire et à vérifier).
- Changements par rapport à la v1 : MailerLite → Brevo (pas de logo MailerLite disponible), Tally → Google Forms (pas de logo Tally), ajout de HubSpot.
- Instagram et TikTok sont bloqués par le réseau : seuls des Shorts YouTube servent de preuve de la « vague ».
- `standard.cjs` signale 17 % de captures réelles (minimum 60 %) : attendu pour le format logos + cases.

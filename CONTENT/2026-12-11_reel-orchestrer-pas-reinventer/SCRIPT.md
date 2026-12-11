# Reel n°21 v3 — « Ne réinvente pas la roue » (11/12/2026)

Retour de Hari sur la v2 : « Supprime toute mention disclaimer et reconstitution, fais les fenêtres en grand possible et avec des onglets pour les différentes interfaces à montrer, et une souris en forme de main avec un index jaune pour le clic. »

Sortie : `out/reel-21-v3.mp4` (même voix, même texte, même minutage que la v2 ; corps `scenes21v3-body.js`). v1 et v2 gardées (`out/reel-21.mp4`, `out/reel-21-v2.mp4`, `scenes21v2-body.js`).
- **Aucune étiquette à l'écran** : plus de « Reconstitution », « Exemple(s) fictifs » ni de mention de source sous les écrans (les sources restent listées ci-dessous dans ce fichier).
- **Grandes fenêtres à onglets** (x 40 → 1040, y 440 → 1510) : chaque interface est un onglet de la même fenêtre et la main clique l'onglet pour changer (le contenu glisse) :
  - La vague : onglet YouTube Shorts (le Short le plus vu en grand, 4 autres en liste).
  - Le rêve : Claude Code (la demande s'écrit, les étapes se cochent) → clic sur « mon-outil » (calendrier de posts) → clic sur Publier.
  - La réalité : Bugs (5 signalements) → Clés API (4 clés en erreur, « Publication en pause ») → Mise en ligne (terminal aux erreurs rouges, barre de progression rouge) → Compte (Comptes, Mises à jour, Sécurité qui tombent sur « Toi ») → Agenda (4 semaines rouges, « Ton vrai travail » qui rétrécit).
  - Skills : onglet « Skills et plugins » (les plus tentants), clic sur Installer, fenêtre « Ce skill demande : ».
  - Claude prépare, l'outil exécute : Claude en haut, flux de flèches vers l'onglet actif ; Metricool (planning de la semaine) → clic Brevo (nouvelle campagne, l'objet s'écrit) → clic Google Sheets (les lignes se remplissent). Puis le moyeu « Claude au centre » inchangé.
- **Main-curseur** : main qui pointe, index jaune #FFD93B, enfoncement + onde jaune au clic (remplace toutes les flèches).
- Code commun ajouté dans `../REELS_COMMUN/camera.js` (sans toucher à l'existant) : `makeHand`, `handPath`, `tabWin`.

---

# Reel n°21 v2 — « Ne réinvente pas la roue » (11/12/2026)

Retour de Hari sur la v1 : « Tes encarts reprennent mot pour mot ce qui est dit : illustre plutôt la difficulté ; rends plus design ; image de Claude au centre encore plus forte ; que ça reste dynamique, des flèches qui circulent ; fais des captures ou reproductions d'écran ; introduis aussi les skills de sources inconnues, parfois c'est tentant ; approfondis le message ; rendu premium et impactant. »

Sortie : `out/reel-21-v2.mp4` (1080×1920, 30 i/s), couverture `out/couverture.png` (N°21, Claude au centre). La v1 reste : `out/reel-21.mp4`, fichiers dans `v1/` (story.json, scenes21-body.js, cover.html, SCRIPT.md, couverture).
Voix : Sadachbia enjouée, une prise, sans tempo, non ralentie (1 appel facturé + 1 prise ratée : la 1re coupe de consigne avait aussi retiré la 1re phrase).

## Chaîne
`python3 -I tts.py /tmp/v21b/work` → `python3 -I plan.py /tmp/v21b/work` → `node cover.cjs` → `node layers.cjs .` → `node assemble.cjs` (corps : `scenes21v2-body.js` ; `BODY=scenes21-body.js` pour la v1 avec `v1/story.json`) → `node events.cjs` → `node qa.cjs` → `node standard.cjs` → `node synth.cjs /tmp/v21b/work` → `flock /tmp/render.lock env NODE_PATH=$(npm root -g) node render.cjs --out out/reel-muet-v2.mp4 --frames /tmp/v21b/frames` → `python3 -I mix.py /tmp/v21b/work out/reel-muet-v2.mp4 out/reel-21-v2.mp4 --sans-nappe --sfx 0.3` → `../REELS_COMMUN/controle-reel.sh out/reel-21-v2.mp4`.
Correctif de chaîne : `tts.py` (et `REELS_COMMUN/tts-sadachbia.py`) choisit maintenant la coupe de la consigne de style en vérifiant par transcription que la prise commence par la 1re phrase ; la prise brute est gardée en `.orig.wav`.

## Texte lu
1. Aujourd'hui, tout le monde se croit développeur. Tout le monde code ses propres outils.
2. Ouvre YouTube : des Shorts à des centaines de milliers de vues te montrent comment créer ton appli avec Claude.
3. Et c'est vrai : sans être développeur, tu peux le faire. Et ça tourne presque gratuitement.
4. Mais ton outil maison, il faut le faire vivre. Un bug un dimanche soir. Des clés API à régler. Une mise en ligne qui plante.
5. Les comptes, les mises à jour, la sécurité : tout ça, c'est toi qui le portes.
6. Tu voulais gagner du temps, et tu passes tes semaines sur l'outil.
7. Et puis il y a les skills et les plugins tout faits, trouvés on ne sait où. C'est tentant.
8. Mais tu ne sais pas ce qu'ils font, ce qu'ils lisent, ni qui les maintient.
9. Pendant ce temps, des outils éprouvés existent déjà. Tes posts ? Metricool. Ta newsletter ? Brevo. Tes rendez-vous ? Calendly. Tes clients ? HubSpot. Tes formulaires ? Google Forms. Tes chiffres ? Google Sheets.
10. Claude prépare, l'outil exécute : il rédige tes posts, ta newsletter, il remplit ton tableur.
11. Claude, ce n'est pas un ouvrier qui refait la roue. C'est ton chef d'orchestre.
12. Ta valeur, ce n'est pas le code. C'est ton résultat, et ton temps. Alors reste focus.
13. Commente « outils », et je t'envoie la liste des outils à brancher à Claude.

## Mise en scène (les encarts montrent, ils ne recopient pas la phrase)
- Ouverture : couverture en calques — Claude au centre en grand (halo), 6 outils en orbite reliés par des rayons.
- La vague des tutos : le Short le plus vu en grand (miniature, 774 k vues, titre complet), les 4 autres en liste ; curseur qui parcourt le fil ; « Shorts YouTube publics, vues relevées le 11 décembre ».
- Le rêve : terminal Claude Code (reconstitution) où la demande s'écrit et les étapes se cochent, puis l'aperçu de l'outil maison (calendrier de posts, bouton Publier).
- La réalité : notifications « Bug signalé » qui s'empilent (dimanche soir), fenêtre Réglages › Clés API (expirée, à renouveler, invalide), terminal de mise en ligne aux erreurs rouges ; puis « Comptes », « Mises à jour », « Sécurité » qui tombent sur « Toi » ; puis le mois qui se remplit de semaines rouges (Débogage, Réglages, Mise en ligne, Correctifs) pendant que « Ton vrai travail » rétrécit.
- Skills de sources inconnues : page « Skills et plugins » (exemples fictifs, auteur « ? », boutons Installer qui brillent), clic, puis la fenêtre « Ce skill demande : » (lire tes fichiers, accéder à tes mails, exécuter des commandes, auteur inconnu, mise à jour « ? »).
- Des outils éprouvés : Claude au centre en grand (halo, anneau qui tourne), 6 outils en orbite qui se branchent quand la voix les nomme ; des flèches circulent en continu sur chaque lien (violet vers l'outil, vert retour).
- Claude prépare, l'outil exécute : Claude en haut, trois écrans reconstitués (Metricool · Planification, Brevo · Newsletter, Google Sheets) qui se remplissent pendant que des flèches descendent de Claude ; puis le moyeu complet, la roue barrée en rouge sur « roue », les liens passent au vert et les flèches accélèrent sur « chef d'orchestre ».
- Ta valeur : le code grisé et barré, la courbe « Ton résultat » qui monte, l'horloge « Ton temps », la cible « focus ».
- Fin : « outils » se tape dans un commentaire, la carte « La liste des outils à brancher à Claude » arrive.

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
- Écrans du rêve, de la réalité, des skills et de l'orchestration = reconstitutions (étiquettes « Reconstitution » / « Exemples fictifs ») ; contenus d'exemple (notifications, erreurs, posts, objet de newsletter, lignes du tableur) — aucun chiffre réel n'y est affirmé.
- Partie skills : formulation générale, aucun projet réel nommé ; les noms de skills affichés sont inventés et signalés comme fictifs.
- Prix et offres gratuites non vérifiés (pages tarifs bloquées) : aucun prix cité. Aucun branchement direct à Claude affirmé (« Claude prépare, l'outil exécute »). La liste promise par le CTA reste à écrire.
- Metricool en initiale « M » (logo indisponible) ; MailerLite → Brevo, Tally → Google Forms (logos disponibles).
- Instagram et TikTok bloqués par le réseau : seuls des Shorts YouTube servent de preuve de la vague.
- `standard.cjs` signale peu de captures réelles : attendu (écrans reconstitués + logos).

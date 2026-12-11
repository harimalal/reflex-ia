# Reel n°22 — « Notion + Claude, ton second cerveau » (11/12/2026)

Demande de Hari (après le n°21 « vraiment nickel ») : l'outil le plus sous-coté avec Claude, c'est Notion ; tout y gérer ; 6 usages reliés à Claude ; montrer comment le connecter ; encore mieux, le résumé du matin sans ouvrir Notion ; « ton second cerveau, simple, visuel, gratuit ». Réponses de Hari : espace Notion reconstitué exactement dans son univers, pages hyperréalistes, aucun disclaimer, fenêtre la plus grande possible, navigation au clic, main d'homme noir qui clique, la commande toujours montrée en grand dans le champ de Claude puis la page qui se construit en direct.

Sortie : `out/reel-22.mp4` (1080×1920, 30 i/s, 60,1 s), couverture `out/couverture.png` (N°22 ; `couverture-grille.png`, `couverture-carre.png`).
Voix : Sadachbia enjouée, une prise (`style` dans story.json), sans tempo, non ralentie. 2 appels facturés (1re prise trop courte, 53 s → texte allongé de 5 phrases et nouvelle prise).

## Chaîne
`python3 -I tts.py /tmp/v22/work` → `python3 -I plan.py /tmp/v22/work` → `node cover.cjs` → `node layers.cjs .` → `node assemble.cjs` (corps `scenes22-body.js`) → `node events.cjs` → `node qa.cjs` → `node standard.cjs` → `node synth.cjs /tmp/v22/work` → `flock /tmp/render.lock env NODE_PATH=$(npm root -g) node render.cjs --out out/reel-muet.mp4 --frames /tmp/v22/frames` → `python3 -I mix.py /tmp/v22/work out/reel-muet.mp4 out/reel-22.mp4 --sans-nappe --sfx 0.3` (mix.py = `REELS_COMMUN/mix-v8.py`) → `../REELS_COMMUN/controle-reel.sh out/reel-22.mp4`.

## Texte lu
1. L'outil le plus sous-coté avec Claude ? Notion.
2. Tu peux y gérer toute ton activité, au même endroit. Et c'est Claude qui le remplit pour toi.
3. Ton fichier Excel de clients ? Claude en fait ta base clients dans Notion, avec le statut de chaque contact.
4. Ton calendrier éditorial : tes idées de posts, rangées par date et par réseau.
5. Tes projets et tes tâches, en tableau : à faire, en cours, terminé.
6. Le suivi de ton activité : tes ventes, tes devis, tes chiffres du mois.
7. Tes notes de réunion, résumées, avec les actions à faire et qui s'en occupe.
8. Et ta banque d'idées : tout ce qui te passe par la tête, rangé au même endroit.
9. Pour relier Notion à Claude, tu ajoutes le connecteur Notion, et tu autorises l'accès. Quelques clics, c'est tout.
10. Et encore mieux : plus besoin d'ouvrir Notion le matin. Tu demandes à Claude ce que tu as à faire, et il te fait le résumé depuis ton Notion.
11. C'est ton second cerveau. Simple, visuel, et gratuit pour démarrer.
12. Commente « Notion », et je t'envoie le modèle et la marche à suivre.

## Mise en scène
- Ouverture : couverture en calques (Notion + Claude reliés au centre, 6 pages en orbite, « Simple, visuel, gratuit »).
- Tout gérer : Claude en grand en haut, flèches qui descendent vers la page d'accueil Notion ; 6 tuiles (Clients, Contenus, Projets, Chiffres, Réunions, Idées) qui se remplissent sur « Claude qui le remplit ».
- Les 6 usages, dans une seule grande fenêtre Notion (barre latérale, fil d'Ariane, « Partager ») sous le champ de Claude en grand : pour chaque usage la commande s'écrit dans le champ (lueur jaune, léger zoom), la main clique « envoyer », la page apparaît dans la barre latérale avec « Claude écrit… » et se construit en direct :
  - CRM clients (avec la pièce jointe clients.xlsx) : tableau Nom / Statut / Dernier contact / Montant, lignes qui arrivent, étiquettes Notion (Client, À relancer, Prospect, En cours).
  - Calendrier éditorial : semaine du 15 décembre, cartes de posts avec le réseau (LinkedIn, Instagram, TikTok, E-mail).
  - Projets : tableau kanban À faire / En cours / Terminé, une carte passe en Terminé.
  - Suivi d'activité : Ventes 12, Devis envoyés 8, Chiffre du mois 4 800 €, barres « Ventes par semaine ».
  - Réunion d'équipe : résumé en 3 points, actions avec @personne qui se cochent.
  - Banque d'idées : galerie de 6 cartes avec couverture et étiquette.
- Connexion : Claude › Paramètres › Connecteurs (clic), « Connecter » sur Notion (clic), fenêtre « Claude souhaite accéder à ton espace Notion » (lire, créer et modifier, rechercher), « Autoriser l'accès » (clic) → « Connecté ✓ ».
- Le matin : l'icône Notion barrée, puis la question tapée dans Claude, « Lecture de ton Notion… » avec les pages lues (CRM clients, Projets, Calendrier, Réunions), puis la réponse « Bonjour ! Voici ta journée » en 4 points.
- Second cerveau : Notion au centre, Claude branché (flèches qui circulent), les 6 pages en orbite avec flux, puis « Simple », « Visuel », « Gratuit ».
- Fin : « Notion » se tape dans un commentaire, la carte « Le modèle Notion + la marche à suivre » arrive.
- Main-curseur : main d'homme noir (peau brun foncé), ongle de l'index jaune, enfoncement + onde jaune au clic — `makeHand` de `REELS_COMMUN/camera.js` (peau brun foncé par défaut, option `{ skin: 'clair' }`).
- Aucune étiquette « Reconstitution » ni disclaimer à l'écran. Pas de « Reflex IA » dans les scènes.

## Sources (vérifiées le 11/12/2026)
- Offre gratuite : notion.com/pricing — « Free · $0 per seat / month · For individuals to organize personal projects and life » (copie : `sources/np.html`).
- Connexion des apps IA dont Claude : notion.com/help/notion-mcp — « Connect your favorite AI apps, like Claude, ChatGPT, and Cursor, directly to your Notion workspace » ; « connect popular AI apps with just a few clicks » (copie : `sources/nm.html`). D'où « quelques clics » (pas « 3 clics »).
- Logos : paquet npm `simple-icons` 16.40.0 (Notion, Google Drive, Gmail, Google Agenda) ; Claude : logo déjà utilisé dans les reels précédents. Icônes de pages : emojis Noto Color Emoji rendus en images (`assets/emoji/`), comme les icônes de pages Notion.

## Limites
- Espace Notion, écran des connecteurs de Claude et conversation : reconstitués (Notion et claude.ai ne sont pas joignables depuis la session) ; contenus d'exemple neutres (noms d'entreprises, montants, dates inventés), aucun chiffre réel affirmé. Les libellés exacts de l'écran des connecteurs de Claude (Paramètres › Connecteurs, « Connecter », « Autoriser l'accès ») n'ont pas pu être vérifiés sur claude.ai.
- `standard.cjs` signale 0 % de captures réelles (minimum 60 %) : attendu, tout est reconstitué à la demande de Hari.
- La transcription automatique entend parfois « Ses projets » / « Ces notes » au lieu de « Tes projets » / « Tes notes » (accords 0,95–0,99).
- Le modèle Notion et la marche à suivre promis par le CTA restent à écrire.

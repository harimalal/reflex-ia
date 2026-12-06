# Reel n°2 v4 — Trier 511 vidéos YouTube avec Claude in Chrome (6/12/2026)

Même texte, même voix (Gemini TTS, Charon, `gemini-3.8-flash-tts`), même minutage que la version précédente (89,5 s). **Seuls les visuels changent**, au style « enregistrement d'écran accéléré » demandé par Hari (6/12) : voir `CONTENT/REELS_COMMUN/enregistrement.js` pour les briques (fenêtre, caméra, curseur, blocs d'outils).

## Ce que montre chaque scène
| Scène | Voix (début) | Visuel |
|---|---|---|
| intro (0–6,8 s) | « Comment trier 511 vidéos YouTube… » | couverture animée en calques : mur des vraies captures de la liste, titre, logos Chrome et Claude |
| probleme | « Ta liste déborde ? » | six exemplaires de la **vraie liste YouTube** (captures du playbook) qui défilent, floutés par le mouvement |
| hook | « 585 annoncées, 511 chargées » | liste réelle + compteurs 585 et 511 qui montent + blocs « Claude in Chrome » (ouvre, défile, compte) |
| criteres | « Je lui donne mes critères… » | panneau Claude in Chrome où les critères s'écrivent mot à mot (la caméra s'approche), deux listes réelles qui défilent |
| extension | « Pourquoi l'extension Chrome… » | **vraie page claude.com/chrome**, puis comparaison Claude Code / Cowork / Chrome et onglet déjà connecté, sans mot de passe |
| methode | « Il fait défiler… il classe… » | blocs d'activité (défile, relève, classe) pendant que la liste réelle défile, puis « je relis ce qu'il garde » |
| suppression | « Ensuite, il supprime en boucle… » | curseur, menu et « Supprimer de À regarder plus tard » sur la liste réelle, compteur qui descend, puis accéléré (511 → 48) |
| resultat | « de 511 à 48 vidéos » | compteur 511 → 48, barre « ≈ 90 % supprimées », « ≈ 15 min » |
| cta | « Abonne-toi… » | carte du compte Reflex IA, bouton « S'abonner » → « Abonné » |

## Reconstitutions et limites
- **Vrai** : la liste YouTube (captures du playbook, 432 × 276 px, agrandies ×1,5 environ, donc un peu floues, d'où le flou de mouvement), la page claude.com/chrome.
- **Reconstitué** : le menu « Supprimer de À regarder plus tard », le curseur, la barre de défilement, les compteurs, le panneau Claude in Chrome (étiquette « Reconstitution » sur la fenêtre). Les lignes « Moins de 10 min : supprimer », etc. illustrent les critères du playbook, pas des vidéos réelles.
- **Outils** (carte à l'écran) : Claude in Chrome, qui trie la liste dans l'onglet YouTube déjà connecté, sans mot de passe.
- Le CTA reprend la formule de Hari : « terriblement efficaces » est une promesse que le reel ne prouve pas.

## Sources de chaque nombre (page du playbook)
511 (vidéos chargées) · 585 (annoncées) · 74 (non chargées, tableau des pièges) · 48 (conservées) · ≈ 90 % (supprimées automatiquement) · ≈ 15 min · 10 min et 40 min (seuils des critères) · 6 (étapes) · 40 (suppressions par boucle) · 350 à 450 ms (pause entre gestes) · 20 à 25 (titres par lot). Les « ≈ » sont ceux de la source. Statut : tous « mesurés » dans le playbook, sauf les seuils, qui sont des règles choisies.

## Ce que la vidéo montre exactement (et ce qu'elle ne montre pas)
- **« Mes critères »** : les critères du playbook (supprimer : mangas et animés, moins de 10 minutes, hors IA et business, titres putaclic, revues de personnalités, tutos d'outils ; garder : formations, startups, SaaS, plus de 40 minutes sur Claude Code). Le playbook ne contient pas le texte exact du prompt : la carte affiche des **critères**, pas une citation. (« Interviews sur le parcours d'une personne » figure dans le playbook mais pas dans la vidéo.)
- **« Pourquoi l'extension »** : Claude Code et Claude Cowork sont indiqués « pas utilisé pour ce tri » ; seul ce que le playbook établit est dit de l'extension (travaille dans l'onglet YouTube déjà connecté, aucun mot de passe). **Aucune affirmation sur ce que Claude Code ou Cowork savent ou ne savent pas faire.**
- **Suppression accélérée** : le rythme réel est une pause de 350 à 450 ms entre deux gestes ; la vidéo le montre d'abord au rythme réel puis **accéléré**, étiqueté « accéléré » à l'écran et dit à la voix. Les lignes sont **redessinées** (aucun titre de vidéo), pas des captures.
- **Défilé** : vraies captures du playbook (432×276 px, titres de vidéos visibles, choix assumé) ; floutées par le mouvement, jamais en gros plan (trop petites).
- « ≈ 90 % supprimées automatiquement » : la liste à conserver a été relue à la main (dit dans la voix, scène méthode).
- 511 → 48 vaut pour les 511 vidéos chargées ; 74 sur 585 n'ont pas été traitées (scène limites). Retirer de la liste ne supprime pas la vidéo de YouTube.

## Points à connaître
- **CTA** : « sans compétences techniques, rapides, et terriblement efficaces » est la formulation de Hari ; « terriblement efficaces » est une promesse que ce reel ne prouve pas.
- **Logo** : étoile Claude du dépôt, pas le logo officiel de l'extension Claude in Chrome.
- **Durée** : 116 s, plus que les ≈ 80 s annoncés (instruction, pourquoi l'extension et suppression accélérée ajoutées à la demande). Coupes possibles : détail des étapes (m2, m3), pièges (g1, g2).
- Quelques phrases courtes sont ralenties de 10 à 30 % (`tempo` dans `story.json`).

## Vérifications faites / limites
Contrôle `qa.cjs` vert (zones sûres, texte déclaré, nombres autorisés, mots bannis) ; transcription inverse de chaque phrase puis du mixage final ; −14 LUFS, crête ≤ −1,5 dBTP ; H.264 High, yuv420p, faststart. **Non vérifié** : le son à l'oreille, la prononciation (« Claude in Chrome », « SaaS »), le rendu dans l'app Instagram ; zones sûres = valeurs TikTok du dépôt, non officielles pour Reels.

## Rejouer
`python3 -I tts.py <travail>` · `python3 -I plan.py` · `NODE_PATH=$(npm root -g) node qa.cjs` · `node events.cjs` · `node synth.cjs <travail>` · `node render.cjs --out out/reel-muet.mp4 --frames <images>` · `python3 -I mix.py <travail> out/reel-muet.mp4 out/reel.mp4`

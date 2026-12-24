# Reel n°34 : « Tu as perdu combien d'artefacts Claude ? » (cockpit)

Dossier : `CONTENT/2026-12-24_reel-cockpit-claude/` · vidéo `out/reel-34.mp4` (43,6 s, voix Sadachbia, −14,5 LUFS) · faits et sources : `FAITS.md`.
Demande de Hari : une vidéo sur son Cockpit Projets pour ceux qui créent beaucoup d'artefacts et de documents avec Claude et ne retrouvent plus rien. Sujet « tout au même endroit », hook en question directe « tu », données réelles de son cockpit.

## 3 hooks (format question directe « tu »)
1. **Retenu : « Tu as perdu combien d'artefacts Claude ? »** (1,7 s). Chiffre + douleur, écart de curiosité (qui compte ?), relance immédiate « Moi, j'en ai 132. »
2. « Tu sais où est l'artefact que Claude t'a fait hier ? » (rival : douleur concrète et datée, mais 3 s, trop long).
3. « Tu retrouves encore les artefacts de Claude, ou tu les cherches ? » (rival : contraste, mais 3,4 s).
Visuel d'ouverture : la bibliothèque d'artefacts de claude.ai défile à toute vitesse (titres réels), pendant que « perdu » se surligne.

## Structure (S1 problème → solution, 3 pièces)
1. Le cockpit (une page qui range tout par projet). 2. Le skill (qui le remplit tout seul). 3. La commande « mets à jour le cockpit ». Entre les deux : un livrable qui devient un plan d'action. Analogie : le carnet de bord. Fin : CTA « Commente COCKPIT », ressource `RESSOURCE_COCKPIT/`.

## Voix minutée (Sadachbia, une prise, 6 phrases reprises à part : s9 et s16, vérifiées par transcription)
| t (s) | Plan | Voix |
|---|---|---|
| 0,0 | Bibliothèque d'artefacts qui défile | Tu as perdu combien d'artefacts Claude ? |
| 2,3 | Compteur 0 → 132 | Moi, j'en ai cent trente-deux. |
| 4,1 | « tous retrouvés » | Je les retrouve tous. |
| 5,5 | Glissé vers le cockpit | Voici mon cockpit. |
| 6,9 | « Cockpit personnel » surligné, zoom doux | Mon carnet de bord. |
| 8,3 | Les lignes atterrissent (Reflex IA) | Tout ce que Claude me construit atterrit ici. |
| 10,9 | Les 8 projets se balaient, clic sur ArtEasy | Rangé par projet. |
| 12,5 | Clic sur un artefact, tiroir : titre, bouton, explication | Un artefact. Un lien. Une explication. |
| 15,5 | Pastille de liaison | Mais encore. |
| 16,6 | 292 = 132 + 151 + 9 | Deux cent quatre-vingt-douze livrables. |
| 18,7 | Flux Claude → cockpit | Et c'est Claude qui les range. |
| 20,2 | Le fichier SKILL.md | Comment ? Avec un skill. |
| 22,1 | Chat : artefact livré, skill, lien, « pourquoi ça compte » | Dès qu'il livre quelque chose, il le note : le lien, et pourquoi ça compte. |
| 26,7 | Pastille de liaison | Encore mieux. |
| 27,8 | Vue Objectifs d'AppMee, court / moyen / long | Et quand il faut, un plan d'action : court, moyen, long terme. |
| 31,8 | Chat vide, champ de saisie | Pour le lancer, une phrase suffit : |
| 34,0 | La phrase est tapée, envoyée | Mets à jour le cockpit. |
| 35,5 | Les lignes de résultat se cochent | Il compare, et il comble les trous. |
| 38,2 | Dossier cockpit-starter | Tu veux le même ? |
| 39,3 | Commentaire COCKPIT, « envoyé en message » | Commente cockpit, et je t'envoie le skill. |

## Chiffres et sources
- 132 artefacts · 151 documents · 9 articles · 292 livrables : base du cockpit, requêtes SELECT du 24/12/2026 (`FAITS.md`).
- Étapes affichées (AppMee : 2/8 court, 0/2 moyen, 0/1 long) et nombres des onglets projets : même base.
- Ce que fait le skill (déclenchement, titre + lien + explication + plan, « mets à jour le cockpit » compare et comble) : `SKILL.md` du skill cockpit.
- Aucun chiffre ne sort des conversations reconstituées (étiquette « reconstitution »).

## Confidentialité
Projets montrés : Reflex IA, ArtEasy, Dropit, AppMee, Worthit, Déclic, Master AI, AI Factory (onglets) ; listes détaillées : Reflex IA et ArtEasy ; vue plan : AppMee. Jamais montrés : token, identifiants de la base, adresses complètes, EndoReconversion, Les Confits, Turf, BeautyRadar, NOJ NOVOLENS, CosmeticsAI. Polices de remplacement pour la page (Caladea, Inter, JetBrains Mono).

## Rendu
Fond « puce », page cockpit reproduite d'après la vraie (mise en page mobile), glissés entre fenêtres (un seul type de raccord), surlignage marqueur, zoom doux (×1,05 puis ×1,28 sur le tiroir), curseur macOS avec onde, sous-titres karaoké en bas, 93 bruitages sobres, aucune forme inclinée, aucun halo, aucun badge flottant. Couverture : option 1 en première image (fondu 0,30–0,42 s).

## Chaîne
`voix/gen.py` (1 synthèse + coupe de la consigne + transcription de chaque phrase) → `voix/regen.py` (s9 « livrables », s16 « Mets à jour ») → `voix/plan.py /tmp/w34` → `events.cjs` → `voix/synth.cjs` → `render.cjs` (flock /tmp/render.lock) → `voix/mix.py` → overlay de la couverture (alpha=1, eof_action=pass). Source de la page : `build/` (`assemble.py`, `part.css`, `part.js`, `part_end.js`) → `story.html`.

## Appels Google (voix/audio/appels.log)
6 synthèses vocales (1 prise complète + 2 reprises de « livrables » + 3 de « Mets à jour ») et 49 transcriptions de contrôle. Aucune image générée.

## Limites
- Les conversations avec Claude (audit de lancement, « mets à jour le cockpit ») sont des reconstitutions.
- La ressource offerte est une version simple (un fichier texte), pas la page en ligne : voir `RESSOURCE_COCKPIT/cockpit-starter/LISEZMOI.md`.
- La transcription entend « Ranger par projet » pour « Rangé par projet » (homophones) ; le reste ≥ 0,95.

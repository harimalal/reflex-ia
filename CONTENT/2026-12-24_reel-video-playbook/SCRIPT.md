# Reel n°35 : le skill video-playbook (24/12/2026)

Sujet choisi par Hari : le skill video-playbook. Hook : question directe « tu ». Rendu : mixte (vraies captures + 4 plans flat premium).

## Hooks (format question directe « tu »)
1. **Retenu : « Tu prends encore des notes devant YouTube ? »**, dit en 1,31 s, image dès 0 s (vidéo de 1 h 55 qui défile + carnet qui se remplit).
2. « Tu regardes encore des vidéos de 2 heures pour en retenir 3 idées ? » : plus fort sur la douleur, mais environ 3 s à dire.
3. « Tu as combien de masterclass en "à regarder plus tard" ? » : moins concret, pas d'image forte.

## Texte de la voix (Sadachbia, une prise, chaque phrase vérifiée par transcription, similarité ≥ 0,99)
| t (s) | Voix | Écran |
|---|---|---|
| 0,04 | Tu prends encore des notes devant YouTube ? | dessin : vidéo 1:55:14 + carnet |
| 1,65 | Moi, je colle juste le lien. | dessin : lien collé dans Claude, clic, « Skill utilisé : video-playbook » |
| 3,01 | Et Claude me rend ça. | capture : accueil du playbook |
| 4,61 | Un vrai playbook. Une page par thème. | capture : menu « Toutes les pages » |
| 7,28 | Près de deux heures de vidéo, transformées en fiche de révision de pro. | dessin : 1 h 55 → 14 pages · 17 schémas |
| 11,02 | Regarde. La carte de tout ce qu'il y a dedans. | capture : carte interactive |
| 13,96 | La méthode, transposée à ton métier : freelance, e-commerce, SaaS, formation. | capture : tableau des huit éléments par métier |
| 18,86 | Mais encore. | capture : schéma « La boucle » |
| 20,06 | Des schémas. Partout. | captures : pipeline, lead magnet |
| 21,41 | Les outils avec leurs prix, les pièges, les hacks. | captures : tableau d'outils avec prix, calculateur, encadré hack |
| 24,63 | Encore mieux. | capture : accueil |
| 25,83 | Tu passes sur un mot technique : la définition s'affiche. | capture : infobulle « Agent » (zoom) |
| 28,41 | Et à la fin, les pépites : à chaque fois, le geste à faire demain. | capture : page Pépites |
| 32,68 | J'en ai déjà cinq, dans ma bibliothèque. | capture : bibliothèque |
| 34,67 | Tu veux la voir ? | captures : accueils de 4 playbooks |
| 35,97 | Commente playbook, et je t'envoie le lien. | dessin : commentaire PLAYBOOK, Publier, « Lien envoyé en message » |

Durée totale 40,2 s. Couverture option 1 en première image (fondu 0,30 à 0,42 s).

## Chaîne
- `capture/shoot*.cjs` : vraies captures (Playwright, 500 px CSS × 2), playbooks servis en local depuis `worthit/app/playbooks`. Seule retouche : miniatures YouTube masquées.
- `voix/` : `gen.py` (une prise, découpe forcée aux silences mesurés), `plan.py` → `timeline.json`.
- `build_shots.py` → `shots.json`, `build_story.py` → `story.html`, `render.cjs` (sous `/tmp/render.lock`), `assemble_voice.py`, `make_sfx.py`, `mix_captures.py` (−14 LUFS).
- Coût Google : 2 synthèses (la 1re perdue sur un dossier manquant, refaite) et environ 34 transcriptions de contrôle. Aucune image générée.

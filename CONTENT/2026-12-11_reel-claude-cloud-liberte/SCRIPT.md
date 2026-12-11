# SCRIPT — Reel n°24 « Ne reste pas esclave de l'IA : Claude Code sur le cloud » (11/12/2026, ≈ 80 s)

Voix Sadachbia enjouée (gemini-3.8-flash-tts, une prise, consigne de style coupée, aucun tempo), mix-v8, curseur pixel jaune, aucun disclaimer à l'écran, pas de « Reflex IA » dans les scènes. Chaîne : `tts.py` → `plan.py` → `cover-safe.cjs` + `layers.cjs` → `assemble.cjs` (`BODY=scenes24-body.js`) → `events.cjs` → `qa.cjs` → `synth.cjs` → `render.cjs` → `mix.py --sans-nappe --sfx 0.3` → `../REELS_COMMUN/controle-reel.sh`.

## Texte lu (reformulé depuis la dictée de Hari)
1. Claude Code, Claude in Chrome, l'application de bureau : tout ça peut vite te perdre.
2. Alors voici comment, moi, je l'utilise.
3. Au début, je restais collé à mon ordinateur, parce que tout tournait dessus.
4. Résultat : j'étais devenu l'esclave de l'IA, toujours en train de faire des choses.
5. Aujourd'hui, j'utilise Claude Code sur le cloud.
6. Un ordinateur dans le cloud travaille pour moi, même quand je ferme le mien.
7. Je le lance depuis mon navigateur, ou depuis l'application sur mon téléphone.
8. Mon stack : Claude pilote tout. Notion organise mon activité, mes clients, mon calendrier éditorial.
9. GitHub stocke le code et les contenus. Cloudflare publie, avec des prévisualisations avant la mise en ligne.
10. Le site tourne sous Astro, et j'ajoute à Claude mes propres skills : Blog Factory, Carousel Factory, Content Factory.
11. Je dicte ce que je veux, et mes skills font le travail.
12. Moi, je valide les livrables et la qualité. Le reste est presque tout automatique.
13. Alors ne reste plus esclave de l'IA.
14. Tu peux le faire pendant ton sport. Pendant une promenade. Ou dehors, devant un café.
15. Commente « cloud », et je t'envoie mon stack.

## Mise en scène
Couverture (nuage Claude, ordi fermé, téléphone « livrable prêt », sport / promenade / café) → quatre produits qui s'embrouillent puis un seul choix → avant : ordinateur allumé, horloge qui tourne, chaîne qui se tend → nuage Claude, ordinateur qui se ferme pendant que les livrables continuent d'arriver → grande fenêtre navigateur (claude.ai/code, demande tapée) puis téléphone (onglet Code, dictée) → schéma du stack, Claude au centre, flux vers Notion / GitHub / Cloudflare + prévisualisations / Astro / skills → demande dictée puis les trois skills → onglets Modifications / Qualité (coches) / En ligne (bouton Valider cliqué) → chaîne qui se brise, puis trois scènes illustrées (sport, promenade, café) avec « Livrable prêt » → appel « cloud ».

## Faits (vérifiés le 11/12/2026)
- Doc officielle `code.claude.com/docs/en/claude-code-on-the-web` : une session cloud tourne sur l'infrastructure gérée par Anthropic ; « la session continue de tourner après la fermeture de ton ordinateur » ; on peut la suivre ou la piloter depuis n'importe quel appareil ; démarrage depuis le navigateur (claude.ai/code) ou le téléphone (onglet Code de l'app Claude) ; GitHub connecté pour cloner et pousser des branches ; pas de facturation séparée de la VM (compte dans les limites du plan) ; disponible sur Pro, Max, Ultra, Team.
- Claude in Chrome : extension qui agit dans le navigateur (doc `code.claude.com/docs/en/chrome`). « Cowork » et « application de bureau » ne sont que nommés, sans définition (non détaillés ici).
- Stack du dépôt (`.claude/CLAUDE.md`) : Astro, GitHub, Cloudflare Pages, push sur main = déploiement automatique ; skills `SKILL_BLOG_FACTORY.md`, `CONTENT_FACTORY/SKILL_CAROUSEL_FACTORY_V3.md`, `CONTENT_FACTORY/SKILL_CONTENT_FACTORY.md`.
- Prévisualisations Cloudflare : `PLAYBOOK/2026-11-seo-indexation-gsc/PLAYBOOK.md` (étape 9 « test sur la preview Cloudflare », jamais seulement en local). La page de doc Cloudflare n'était pas joignable depuis la session.

## Contenu promis par le CTA (« mon stack », à envoyer à la demande)
1. Claude — sessions Claude Code sur le cloud (claude.ai/code, app mobile) : le chef qui pilote tout.
2. Notion — organisation : activité, clients, calendrier éditorial, idées.
3. GitHub — stockage et code : dépôt, branches, historique.
4. Cloudflare Pages — publication de tout, avec les prévisualisations avant mise en ligne.
5. Astro — le framework du site.
6. Skills personnalisés — Blog Factory, Carousel Factory, Content Factory (fichiers SKILL_*.md).
Flux : je dicte → Claude (cloud) travaille → pousse sur GitHub → prévisualisation Cloudflare → je valide → mise en ligne.

## Limites
- Les illustrations (ordinateur, chaîne, personnage, interface de session, téléphone) sont dessinées ; la dictée vocale sur téléphone est l'usage décrit par Hari (non vérifié dans la doc).
- Les actions « Je valide / En ligne » sont une illustration du flux de Hari, pas une capture.
- « Notion » (usage décrit par Hari) et « prévisualisations » (PLAYBOOK) ne sont pas dans la doc Claude.
- Le mot « cloud » dit à l'anglaise est parfois transcrit « Claude » par la reconnaissance automatique (similarité 0,96).
- Le nuage Claude, le schéma et les scènes de vie n'ont aucune capture réelle : `standard.cjs` donnera 0 % de captures réelles, attendu pour ce format.

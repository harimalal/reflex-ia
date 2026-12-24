# Reel n°35 : faits et sources (24/12/2026)

Chaque fait est vérifié dans les fichiers ou dans la base du cockpit, consultée en lecture seule.

| Fait (voix / écran) | Source |
|---|---|
| Tu colles un lien YouTube, le skill se déclenche | `appmee./.claude/skills/video-playbook/SKILL.md` (« À déclencher dès que l'utilisateur envoie un lien YouTube… ou colle la transcription ») |
| Une page par thème, une carte, la méthode transposée à quatre métiers, des schémas, outils avec prix, hacks avec disclaimer, pièges, pépites, lexique au survol | SKILL.md (Ordre des pages, « Ce que Hari attend ») ; captures réelles des pages |
| Quatre métiers : freelance, e-commerce, startup SaaS, formation en ligne | Tableau « Les huit éléments, par métier », playbook *L'entreprise autonome* (`worthit/app/playbooks/entreprise-autonome/index.html`) |
| « Près de deux heures de vidéo » / « 1 h 55 » | Horodatages du même playbook : le plus tardif est 1:55:14 (la vidéo dure au moins 1 h 55) |
| « 14 pages · 17 schémas » | Même fichier publié : 14 sections `page`, 17 balises `<figure>`. La version artefact du cockpit annonce « 16 pages, 17 schémas » : la version publique a 14 pages |
| « Chaque carte donne le geste à faire demain » | Page « Pépites », texte réel |
| « J'en ai déjà cinq, dans ma bibliothèque » | `worthit/app/playbooks/index.html` : 5 playbooks listés (Premiers clients, SaaS rentable, SEO et GEO, Communauté Apify, Entreprise autonome) ; cockpit : « bibliothèque des 5 playbooks » |
| Ressource du CTA : le lien de la bibliothèque publique | Cockpit, livrable `aif-playbooks-site` (« Playbooks en ligne sur Cloudflare, version publique », 04/12/2026). Adresse jamais affichée à l'image. Non joignable depuis la session (réseau) : à ouvrir avant d'envoyer |

## Limites à garder en tête
- Depuis le cloud Claude Code, YouTube bloque souvent la récupération de la transcription : le skill demande alors de la coller (SKILL.md). « Je colle juste le lien » décrit le déclencheur, pas une garantie dans tous les environnements.
- La durée de fabrication d'un playbook n'est pas mesurée et n'est pas annoncée.
- Les playbooks sont tirés de vidéos de créateurs (Fountain, Trendtrack, ChatSEO, Hexa, Apify) : leurs noms apparaissent dans les captures comme sources. Leurs miniatures YouTube (visages) sont masquées.

# Reel n°32 — Prompt, skill, agent (remix n°2) — 52 s, sans voix

Modèle : `CONTENT/REELS_VEILLE/2026-12-21_remix-2/FICHE.md`. Public : non-tech qui veulent tirer profit de Claude.
Tous les exemples à l'écran sont fictifs (étiquette « exemple fictif » sur chaque fenêtre).

## Hooks (3 variantes notées /10)
| | Hook (≤ 2,5 s) | Note |
|---|---|---|
| **A (retenu)** | « Tu utilises Claude sur la 1re marche. » + escalier, logo sur la marche 1, « ↑ toi, aujourd'hui » | 9 — « tu », image claire, boucle ouverte (quelles sont les 2 autres ?) |
| B | « Prompt, skill, agent : tu confonds ? » | 8 — question nette, mais moins visuelle (gardée pour la couverture) |
| C | « Tu retapes le même prompt chaque semaine ? » | 7,5 — ne parle qu'au skill |

## Texte voix minuté (≈ 3,5 mots/s, prêt quand la clé Google sera rechargée)
| t | Voix | Écran |
|---|---|---|
| 0,0 | Tu utilises Claude sur la première marche. | Escalier, logo marche 1 |
| 2,0 | Il y en a trois. Et chaque marche te fait gagner du temps. | Marches 2 et 3 s'allument |
| 4,4 | Marche un : le prompt. Tout ce que tu tapes. Un client te met deux étoiles ? Tu demandes une réponse calme, en quatre lignes. | Chat claude.ai, frappe, réponse |
| 8,8 | Il répond. Une fois. Mais demain, tu réexpliques tout. | Déclencheur : tu tapes, tu envoies |
| 11,8 | Alors écris-le une fois : dans tes préférences personnelles. Ou dans un style, ou les instructions d'un projet. | Paramètres › Profil |
| 15,7 | Il l'applique à chaque message. Et une tâche que tu refais ? | Déclencheur : aucun, c'est automatique |
| 18,6 | Marche deux : le skill. Un prompt que tu ranges. Chaque vendredi, le même récap des ventes… | Logo saute, 3 vendredis, « 52 fois par an » |
| 22,4 | Tu ranges la recette dans un skill : un nom, quand l'utiliser, les étapes. | recap-ventes/SKILL.md, activation |
| 25,0 | Tu dis juste « fais mon récap ». Il reconnaît le skill et suit les étapes. | Chat, « Skill utilisé », tableau |
| 29,4 | Et s'il trouvait les étapes tout seul ? | Déclencheur : tu nommes la tâche · ou /recap-ventes |
| 30,8 | Marche trois : l'agent. Tu donnes le but : « prépare mon salon pro de jeudi ». | Logo saute, chat |
| 33,6 | Il ouvre ton agenda, retrouve tes clients, rédige les invitations, met ta checklist à jour. | 4 fenêtres, zooms |
| 38,9 | Tu as donné un but. Pas des étapes. | « C'est prêt pour jeudi » |
| 40,8 | Retiens-le avec un GPS. Prompt : il t'indique la route. Skill : ton trajet enregistré. Agent : tu dis « je dois être à Lyon à 9 h », il conduit. | 3 cartes GPS |
| 48,0 | Et toi, tu es sur quelle marche ? Enregistre-le. | Escalier, CTA doré, retour marche 1 (boucle) |

## Sources (vérifiées le 21/12/2026)
- Préférences personnelles, styles, instructions de projet : https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features
- Skills dans claude.ai (Paramètres › Capacités, chargés automatiquement quand ils sont utiles) : https://support.claude.com/en/articles/12512176-what-are-skills
- Skills dans Claude Code (dossier `nom/SKILL.md`, appel direct `/nom`, déclenchement auto via la description) : https://code.claude.com/docs/en/skills
- « Claude Code est un agent » repris du modèle ; l'exemple agent (agenda, Drive, Gmail, Notion via connecteurs) est fictif.
- Aucun chiffre réel inventé : 42/31/12 ventes, 18 clients, stand B12 = données fictives étiquetées. « 52 fois par an » = 52 vendredis.


## v2 voix (23/12/2026, retour de Hari) — GPS d'abord, interfaces hyper-réalistes — `voix/`
Structure : hook → GPS (clé de lecture) → escalier → 3 exemples (badge pictogramme GPS en haut à gauche) → boucle vers le hook → CTA. Voix Sadachbia, une prise (`voix/tts.py`, frontières forcées sur les silences mesurés), durée 50.3 s.
| t (s) | bloc | voix |
|---|---|---|
| 0.1 | hook | Claude a trois niveaux. |
| 1.7 | hook | Et tu restes au premier. |
| 2.8 | gps | Pense à un GPS. |
| 3.8 | gps | Niveau un, le prompt : tu lui donnes chaque virage. |
| 7.2 | gps | Niveau deux, le skill : ton itinéraire enregistré. |
| 10.5 | gps | Niveau trois, l'agent : tu donnes la destination. Il conduit. |
| 15.2 | gps | Maintenant, en vrai. |
| 16.3 | prompt | Le prompt. Un client te met deux étoiles. |
| 19.2 | prompt | Tu demandes une réponse calme. Il écrit. |
| 21.4 | prompt | Mais la semaine prochaine, tu réexpliques tout. |
| 23.6 | skill | Le skill. Tu ranges la recette une fois, dans un dossier. |
| 27.4 | skill | Un nom, quand l'utiliser, les étapes. |
| 30.3 | skill | Ensuite, une commande suffit : slash récap ventes. |
| 33.5 | skill | Et ton récap sort, toujours au même format. |
| 35.9 | agent | L'agent. Tu dis juste : prépare mon salon de jeudi. |
| 39.0 | agent | Il ouvre ton agenda, trouve tes clients, rédige les invitations, coche ta liste. |
| 44.0 | agent | Toi, tu as juste donné la destination. |
| 46.4 | fin | Alors, tu restes au niveau un ? |
| 48.0 | fin | Enregistre-le. |

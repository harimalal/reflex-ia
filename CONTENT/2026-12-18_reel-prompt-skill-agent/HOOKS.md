# Reel n°30 « Prompt / Skill / Agent » : hooks (protocole expert-hook, 18/12/2026)

Source : article « Prompts vs Skills vs Agents IA en 2026 » (document fourni par Hari ; **le même article existe déjà sur le site** : `src/content/blog/blog_2026-08-01_prompts-vs-skills-vs-agents-ia-2026.md`, non modifié).
Public : entrepreneurs francophones non-codeurs (leçon de la simulation du 17/12 : « pas pour moi » = jargon + terminal + code ; question de débutant + bénéfice concret = on reste).

## Leviers (tirés du CADRE de l'article, sans ses chiffres)
- Une erreur que tout le monde fait : tout demander de la même façon (« tout pareil »).
- Trois niveaux : question → méthode en paquet → objectif confié.
- Règle de décision : question rapide → prompt ; tâche qu'on refait toujours → skill ; projet entier → agent.
- « Ne les oppose pas, mélange-les » (idées en prompt, production en agent, vérification en skill).
- Faits vérifiés (docs officielles, 18/12) : un skill = un dossier avec un fichier `SKILL.md`, utilisé quand c'est pertinent ou lancé avec `/nom` ; à créer « quand tu recolles toujours les mêmes consignes ou la même procédure » (code.claude.com/docs/en/skills). Un sous-agent = assistant spécialisé qui travaille dans son propre espace et ne rend que le résultat (code.claude.com/docs/en/sub-agents).

## 10 hooks à 3 couches (verbal ≤ 2,5 s / texte écran / visuel d'ouverture)
| n° | Famille | Verbal | Texte écran | Visuel | « Tu » | Note /10 |
|---|---|---|---|---|---|---|
| 1 | tu aux commandes (H42 miroir) | « Tu demandes tout pareil à Claude ? » (≈ 1,5 s) | « Tu demandes tout pareil à Claude ? » | 3 barres de demande identiques (« Fais-moi ça. ») sous 3 tâches très différentes, tampon TOUT PAREIL | oui | 9 |
| 2 | tu + récurrence (H46) | « Tu refais la même demande tous les lundis ? » | « Tous les lundis ? » | une demande recopiée 4 fois | oui | 8 (ne parle que du skill) |
| 3 | interruption (H48) | « Stop. Tu utilises Claude à moitié. » | « STOP » | image immobile puis 3 jauges à moitié pleines | oui | 6 (« à moitié » non sourcé) |
| 4 | liste (H22) | « Question, routine, projet : trois niveaux. » | « 3 niveaux » | trois cartes 1-2-3 voilées | non | 7 |
| 5 | contraire (H21) | « Ne demande plus tout en prompt. » | « Pas tout en prompt » | mot « prompt » barré | oui | 7 |
| 6 | boucle (H19) | « Pourquoi ta même demande ne marche pas pareil ? » | « ??? » | trois résultats différents pour la même demande | oui | 6 |
| 7 | diagnostic (H40) | « Ton problème n'est pas Claude. C'est ta façon de demander. » | « Ce n'est pas Claude » | demande → mauvais résultat | oui | 7 (ton accusateur) |
| 8 | quiz (H54) | « Prompt, skill ou agent : lequel pour ta tâche ? » | « Lequel pour ta tâche ? » | 3 cartes + « ? » | oui | 8 (jargon « skill / agent » en 1re phrase) |
| 9 | résultat d'abord (H16) | « Un mot, et ta relance client est prête. » | « /relance-client » | la commande puis le mail fini | oui | 8 (ne couvre pas le sujet) |
| 10 | affirmation (H21) | « Mélange prompt, skill et agent. » | « Mélange-les » | 3 chips qui fusionnent | oui | 6 (spoile la fin) |

## 3 ouvertures rivales (une variable à la fois)
- **A (choisie)** : n°1, « Tu demandes tout pareil à Claude ? » — le « tu » dès le 1er mot, aucun jargon, une erreur reconnaissable, lisible sans le son, boucle ouverte résolue en 3 s (« Il y a trois niveaux ») et refermée à la fin (les 3 demandes reçoivent chacune leur niveau).
- **B** : n°2, « Tu refais la même demande tous les lundis ? » (autre ligne dite, même cadre) — plus émotionnel mais n'annonce que le skill.
- **C** : n°9, « Un mot, et ta relance client est prête. » (résultat d'abord) — très concret, mais le sujet (trois niveaux) n'apparaît qu'après 6 s.

## Choix et justification
A : seule ouverture qui annonce le sujet entier sans mot technique, avec la tension la plus forte (on se reconnaît dans l'erreur) et un visuel (3 demandes identiques) qui se comprend sans le son. Dite en ≈ 1,5 s à 0,9 s. Les termes « prompt / skill / agent » ne viennent qu'à partir de 6 s, un par un, chacun expliqué.

## Boucle finale
Dernière image = les 3 mêmes barres « Fais-moi ça. » de l'ouverture, mais chacune porte maintenant son niveau (Prompt / Skill / Agent) + bouton doré. Dernière phrase : « Ta tâche du lundi, c'est quel niveau ? » (renvoie à « Ma routine du lundi » de la 1re image).

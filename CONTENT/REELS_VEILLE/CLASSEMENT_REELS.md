# Classement des reels Reflex IA (simulation 100 viewers IA)

Simulation, pas de vrais viewers : sert à comparer et à repérer les moments faibles, pas à prédire des vues. Mêmes 100 personas fixes, appels isolés, contexte de feed anti-complaisance (`CONTENT/REELS_COMMUN/simulation-viewers/`). Les taux d'engagement simulés sont bien au-dessus du réel ; seul l'ordre compte, à confirmer avec `CONTENT/REELS_VEILLE/simulations/calibration.csv`.

**Score /100 = 50 % durée regardée + 30 % enregistrements + 20 % rétention 3 s** (moyennes sur les 100 viewers). Référence DA : n°28. Contrôle : n°1 (avant les règles de hook).

| Rang | N° | Reel | Score | Score non-tech | Rét. 3 s | Durée vue | Complétion | Enreg. | Comment. | Abonn. | Durée | Verdict vs n°28 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 25 | Pourquoi tes reels sont swipés en 3 s | **75** | 72 | 84 % | 77 % | 75 % | 65 % | 14 % | 30 % | 26 s | au niveau du n°28 (écart non significatif) |
| 2 | 7 | Trois marques, un seul système | **74** | 74 | 85 % | 74 % | 70 % | 66 % | 58 % | 47 % | 25 s | au niveau du n°28 (écart non significatif) |
| 3 | 22-v8 | Ton matin sans Notion | **73** | 77 | 83 % | 72 % | 69 % | 69 % | 53 % | 36 % | 36 s | au niveau du n°28 (écart non significatif) |
| 4 | 28 | Tu utilises Claude… au niveau 1 ? | **72** | 65 | 81 % | 72 % | 68 % | 67 % | 41 % | 49 % | 49 s | référence |
| 5 | 7b | Trois marques (principe) | **63** | 54 | 84 % | 61 % | 54 % | 54 % | 45 % | 38 % | 41 s | en dessous du n°28 |
| 6 | 3 | Carrousel à moins d'1 € | **62** | 43 | 75 % | 62 % | 53 % | 53 % | 52 % | 34 % | 20 s | en dessous du n°28 |
| 7 | 3b | Carrousel à moins d'1 € (principe) | **61** | 41 | 81 % | 58 % | 53 % | 53 % | 46 % | 35 % | 38 s | en dessous du n°28 |
| 8 | 27-noncodeurs | Tu réexpliques tout à ton IA ? | **57** | 36 | 81 % | 53 % | 46 % | 46 % | 8 % | 40 % | 34 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 9 | 21-v8 | Ne réinvente pas la roue | **56** | 46 | 71 % | 58 % | 54 % | 42 % | 34 % | 21 % | 35 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 10 | 26-autonomie | Agents de code : Tu lances, il livre | **51** | 21 | 68 % | 47 % | 44 % | 44 % | 5 % | 15 % | 44 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 11 | 24 | Ne reste pas esclave de l'IA (cloud) | **47** | 30 | 80 % | 43 % | 32 % | 32 % | 30 % | 30 % | 81 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 12 | 26 | Agents de code : 500 $ finit dernier | **46** | 16 | 64 % | 43 % | 40 % | 40 % | 4 % | 11 % | 44 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 13 | 1 | 285 pages non indexées | **41** | 14 | 62 % | 38 % | 35 % | 34 % | 12 % | 28 % | 75 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |
| 14 | 27 | Ordi fermé, tes skills tournent | **37** | 12 | 58 % | 34 % | 29 % | 29 % | 3 % | 27 % | 38 s | EN DESSOUS du n°28 (> 15 pts : corriger le passage de plus grosse chute) |

IC 95 % : environ ± 8 à 10 pts sur chaque pourcentage (100 viewers). Deux reels à moins de ~8 pts de score sont à égalité.

## Segment entrepreneurs non-tech (35 viewers, notre cible)

| N° | Reel | Score non-tech | Rét. 3 s | Durée vue | Enreg. |
|---|---|---|---|---|---|
| 22-v8 | Ton matin sans Notion | 77 | 89 % | 75 % | 71 % |
| 7 | Trois marques, un seul système | 74 | 91 % | 73 % | 63 % |
| 25 | Pourquoi tes reels sont swipés en 3 s | 72 | 86 % | 72 % | 63 % |
| 28 | Tu utilises Claude… au niveau 1 ? | 65 | 77 % | 64 % | 57 % |
| 7b | Trois marques (principe) | 54 | 83 % | 51 % | 40 % |
| 21-v8 | Ne réinvente pas la roue | 46 | 63 % | 45 % | 37 % |
| 3 | Carrousel à moins d'1 € | 43 | 66 % | 43 % | 29 % |
| 3b | Carrousel à moins d'1 € (principe) | 41 | 83 % | 34 % | 23 % |
| 27-noncodeurs | Tu réexpliques tout à ton IA ? | 36 | 83 % | 29 % | 14 % |
| 24 | Ne reste pas esclave de l'IA (cloud) | 30 | 80 % | 24 % | 9 % |
| 26-autonomie | Agents de code : Tu lances, il livre | 21 | 57 % | 15 % | 9 % |
| 26 | Agents de code : 500 $ finit dernier | 16 | 43 % | 11 % | 6 % |
| 1 | 285 pages non indexées | 14 | 46 % | 7 % | 3 % |
| 27 | Ordi fermé, tes skills tournent | 12 | 43 % | 7 % | 0 % |

## Ordre de publication recommandé (10 premiers)

Règle : meilleur score d'abord, une seule version par reel (la mieux classée ; l'autre sert de test A/B plus tard), jamais deux sujets proches d'affilée.

1. **n°25** · Pourquoi tes reels sont swipés en 3 s (score 75, sujet « reels »)
2. **n°7** · Trois marques, un seul système (score 74, sujet « carrousel »)
3. **n°22-v8** · Ton matin sans Notion (score 73, sujet « notion »)
4. **n°28** · Tu utilises Claude… au niveau 1 ? (score 72, sujet « claude-usages »)
5. **n°3** · Carrousel à moins d'1 € (score 62, sujet « carrousel »)
6. **n°27-noncodeurs** · Tu réexpliques tout à ton IA ? (score 57, sujet « claude-systeme »)
7. **n°26-autonomie** · Agents de code : Tu lances, il livre (score 51, sujet « agents-code »)
8. **n°21-v8** · Ne réinvente pas la roue (score 56, sujet « claude-systeme »)
9. **n°24** · Ne reste pas esclave de l'IA (cloud) (score 47, sujet « claude-cloud »)

## À retravailler (durée vue ou enregistrements < n°28 − 15 pts)

| N° | Reel | Écart durée vue | Écart enreg. | Raison n°1 de départ | Plus grosse chute |
|---|---|---|---|---|---|
| 27 | Ordi fermé, tes skills tournent | -37 pts | -38 pts | pas pour moi (70) | 3 s : 25 départs, « C'est beaucoup trop technique avec du code et des dossiers système, ça ne s'adresse pas du tout à mon profil m » |
| 1 | 285 pages non indexées | -34 pts | -33 pts | pas pour moi (65) | 3 s : 30 départs, « C'est beaucoup trop technique et centré sur le développement web, cela ne m'intéresse pas du tout. » |
| 26 | Agents de code : 500 $ finit dernier | -28 pts | -27 pts | pas pour moi (60) | 3 s : 25 départs, « Je ne fais pas de programmation, les agents de code IA ne m'intéressent pas du tout. » |
| 24 | Ne reste pas esclave de l'IA (cloud) | -28 pts | -35 pts | pas pour moi (59) | 3 s : 21 départs, « On me parle de Claude Code, Claude in Chrome, des trucs de développeur qui ne me concernent pas du tout. » |
| 26-autonomie | Agents de code : Tu lances, il livre | -24 pts | -23 pts | pas pour moi (56) | 3 s : 22 départs, « C'est un comparatif d'outils de code informatique, ce n'est pas mon domaine et cela ne m'intéresse pas pendant » |
| 21-v8 | Ne réinvente pas la roue | -14 pts | -25 pts | pas pour moi (46) | 2 s : 17 départs, « Je ne suis pas développeur web et cela me semble trop éloigné de mon quotidien professionnel. » |
| 27-noncodeurs | Tu réexpliques tout à ton IA ? | -18 pts | -21 pts | pas pour moi (54) | 3 s : 20 départs, « Dès qu'on parle de Claude Code et de dossiers de fichiers informatiques, je comprends que c'est un outil pour  » |

## Non simulés (budget)

n°2, n°4, n°5, n°6, n°8, n°9, n°10, n°11, n°12, n°13, n°14, n°15, n°16, n°17, n°18, n°19, n°20, n°23. Pour les ajouter : `CONTENT/REELS_COMMUN/simulation-viewers/simuler-reel.sh CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-N.mp4 n°N` (≈ 0,6 à 1,5 $ par reel selon la durée, prix pire cas).

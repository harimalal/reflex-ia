# Simulation de 100 viewers indépendants : rétention et engagement (17/12/2026)

> **⚠️ Verdict de validité : simulation NON DISCRIMINANTE sur le hook (rétention 3 s).** Le contrôle négatif (reel n°1, fait avant les règles de hook) n'est pas en dessous des nouveaux reels à 3 s (62 % contre 58–68 %, intervalles qui se recouvrent). La simulation ne sait donc pas juger la qualité d'une accroche. Elle est en revanche **stable** (test-retest r = 0,985) et **nette sur une chose : le profil du viewer** décide presque tout. C'est ce qu'il faut retenir, pas les petits écarts entre versions.

Ceci est une simulation par IA (Gemini 3.5 Flash qui « regarde » les vrais MP4). Ce ne sont pas de vrais viewers. Elle sert à comparer et à repérer des moments faibles, pas à prédire des vues.

## 5 conclusions actionnables

1. **Le vrai problème n'est pas le hook, c'est le vocabulaire : nos reels sont lus comme « réservés aux développeurs ».** Sur les 35 entrepreneurs non-tech (le cœur de cible Reflex IA), n°27 ne garde que 43 % des viewers à 3 s et 7 % de durée regardée ; n°26 : 43 % et 11 % ; n°26 autonomie : 57 % et 15 %. Raison quasi unique : « pas pour moi », avec les mêmes mots : « trop technique », « code », « termes en anglais », « lignes de commande », « fichiers .md ». Les développeurs (15) regardent tout (94–100 %).
2. **Le reel GitHub de l'autre créateur garde les entrepreneurs (94 % à 3 s, 58 % regardé) alors qu'il parle aussi de code.** Différence : il part d'une question de débutant (« C'est quoi GitHub ? ») et d'un bénéfice business, avant le moindre écran technique. À tester sur n°27 : une ouverture qui pose la question du non-codeur (« Tu ne codes pas ? Ton IA peut quand même… ») et qui retarde le terminal noir après 3 s.
3. **n°27 perd contre les deux n°26 sur la durée regardée et l'enregistrement**, mais gagne sur l'abonnement. Écarts appariés (IC 95 %) : durée regardée −9 pts vs n°26 [−15 ; −4] et −13 pts vs autonomie [−19 ; −7] ; enregistrement −11 pts [−18 ; −5] et −15 pts [−22 ; −8] ; abonnement **+16 pts vs n°26 [+8 ; +25]**. Lecture : n°27 plaît très fort aux profils techniques (ils s'abonnent), mais ferme la porte aux autres plus tôt (terminal plein écran dès 1 s).
4. **Entre les deux versions n°26, l'ouverture « autonomie » est légèrement devant**, sans être tranchée : durée regardée +4 pts [0 ; +8], enregistrement +4 pts [0 ; +8], 3 s +4 pts [−5 ; +13]. Elle gagne surtout chez les entrepreneurs (57 % à 3 s contre 43 %). À confirmer avec les vraies stats Instagram.
5. **Son coupé : n°27 et n°1 souffrent plus que les n°26** (n°27 : 47 % à 3 s et 25 % regardé sans le son, contre 63 % et 38 % avec ; n°26 « 500 $ » garde 43 % regardé même sans le son grâce au classement lisible). Le texte écran doit porter la promesse seul : sur n°27 le titre est là, mais l'écran est dominé par un terminal illisible pour un non-codeur. Le moment le plus cité de n°27 est vers 13 s (skills rangés en dossiers) : c'est l'image qui « parle » ; à rapprocher du début.

## Résultats par vidéo (100 viewers chacune ; [IC 95 % bootstrap, 1 000 tirages])

| Vidéo | Durée | Rétention 3 s | 6 s | 50 % | Durée regardée | % regardé | Complétion | Like | Enregistrer | Partage | Comment. | Abonnement |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| n°27 « Ordi fermé » | 38,2 s | 58 % [48–68] | 31 % [22–41] | 29 % [20–38] | 13,1 s [10,2–16,1] | 34 % [27–42] | 29 % [20–38] | 29 % [21–37] | 29 % [21–39] | 6 % [2–11] | 3 % [0–7] | 27 % [19–36] |
| n°26 « 500 $ » | 44,2 s | 64 % [54–74] | 40 % [30–50] | 40 % [30–50] | 19,1 s [14,9–23,4] | 43 % [34–53] | 40 % [31–50] | 37 % [28–47] | 40 % [31–50] | 2 % [0–5] | 4 % [1–8] | 11 % [5–17] |
| n°26 autonomie | 44,5 s | 68 % [59–77] | 44 % [34–54] | 44 % [34–53] | 21,1 s [17,0–25,3] | 47 % [38–57] | 44 % [35–54] | 42 % [32–52] | 44 % [35–54] | 2 % [0–5] | 5 % [1–9] | 15 % [9–22] |
| n°1 (contrôle) | 74,9 s | 62 % [53–71] | 42 % [32–51] | 35 % [25–45] | 28,2 s [21,7–35,3] | 38 % [29–47] | 35 % [26–44] | 35 % [26–45] | 34 % [25–44] | 3 % [0–7] | 12 % [6–19] | 28 % [19–37] |
| Réf. externe (GitHub) | 89,1 s | 86 % [79–93] | 75 % [66–84] | 57 % [47–67] | 50,2 s [42,7–57,5] | 56 % [47–65] | 44 % [34–54] | 44 % [34–53] | 46 % [37–56] | 0 % | 8 % [3–14] | 29 % [21–39] |

Revisionnage : 9 % sur n°27 (les autres ≈ 0–1 %) : la boucle finale en miroir est remarquée.

**Graphiques** : `retention.png` (courbes superposées), `retention-15s.png` (zoom 0–15 s), `engagement.png` (barres avec IC).

### Segments (rétention 3 s / % regardé)

| Segment | n°27 | n°26 | n°26 auto | n°1 | Réf. GitHub |
|---|---|---|---|---|---|
| Entrepreneurs non-tech (35) | 43 % / 7 % | 43 % / 11 % | 57 % / 15 % | 46 % / 7 % | 94 % / 58 % |
| Créateurs / freelances (15) | 87 % / 47 % | 100 % / 69 % | 87 % / 81 % | 87 % / 68 % | 100 % / 77 % |
| Développeurs (15) | 100 % / 94 % | 100 % / 100 % | 100 % / 100 % | 100 % / 100 % | 93 % / 41 % |
| Salariés curieux d'IA (15) | 53 % / 32 % | 73 % / 43 % | 73 % / 50 % | 60 % / 36 % | 87 % / 65 % |
| Étudiants (10) | 70 % / 53 % | 80 % / 72 % | 70 % / 71 % | 90 % / 43 % | 100 % / 84 % |
| Hors cible (10) | 0 % / 4 % | 0 % / 3 % | 20 % / 4 % | 0 % / 2 % | 10 % / 2 % |
| Son activé (70) | 63 % / 38 % | 67 % / 43 % | 77 % / 51 % | 74 % / 44 % | 90 % / 59 % |
| Son coupé (30) | 47 % / 25 % | 57 % / 43 % | 47 % / 40 % | 33 % / 23 % | 77 % / 50 % |

(Chiffres exacts arrondis de `resultats.json` ; les petits segments ont des IC très larges.)

### Secondes de départ et raisons
- Les départs se concentrent entre 1 et 3 s sur toutes nos vidéos (n°27 : 22 à 1 s, 18 à 2 s, 25 à 3 s) ; la réf. GitHub ne perd que 22 viewers avant 4 s.
- Catégorie de départ : « pas pour moi » à 98–100 % sur nos reels (n°27 : 70 sur 71) ; « lenteur » n'apparaît que sur la réf. GitHub (6), plus longue.
- Moment fort de n°27 : 1 s (27 citations, profils techniques) et 13 s (14 citations : « les skills rangés en dossiers, chargés à la demande », jugé « concret »).

### Verbatims (tirés au hasard, n°27)
- Assistante de direction, 40 ans : swipe 3,5 s, « C'est beaucoup trop technique avec des lignes de code et des fichiers informatiques. »
- Coach business, 38 ans, son coupé : swipe 3 s, « Trop orienté développeur avec du code source et des lignes de commande. »
- Vendeuse, 32 ans (hors cible) : swipe 1,2 s, « Du jargon informatique qui ne m'intéresse pas. »
- Monteur vidéo freelance, 54 ans : swipe 3,2 s, « Trop technique et axé sur du code pour moi à cette heure-ci. »
- Étudiant en design, 22 ans : jusqu'au bout, retient « On peut structurer toute sa mémoire, ses skills et ses agents IA dans un dossier .claude sur GitHub. »
- Commentaires simulés de n°27 (tous de profils techniques) : « Propre l'organisation du dossier .claude ! Tu utilises l'API directe ou MCP pour faire tourner les agents ordi fermé ? »

D'autres verbatims par vidéo dans `resultats.json` (clé `verbatims`, `comments`).

### Comparaisons appariées (mêmes 100 viewers ; différence en points, [IC 95 %])

| | 3 s | % regardé | Complétion | Enregistrer | Like | Abonnement |
|---|---|---|---|---|---|---|
| n°27 − n°26 | −6 [−15 ; +4] | −9 [−15 ; −4] | −11 [−18 ; −4] | −11 [−18 ; −5] | −8 [−15 ; −1] | **+16 [+8 ; +25]** |
| n°27 − n°26 auto | −10 [−20 ; −1] | −13 [−19 ; −7] | −15 [−23 ; −8] | −15 [−22 ; −8] | −13 [−20 ; −6] | **+12 [+4 ; +20]** |
| n°26 auto − n°26 | +4 [−5 ; +13] | +4 [0 ; +8] | +4 [0 ; +9] | +4 [0 ; +8] | +5 [0 ; +11] | +4 [−3 ; +11] |
| n°27 − n°1 | −4 [−14 ; +5] | −3 [−9 ; +2] | −6 [−12 ; 0] | −5 [−10 ; 0] | −6 [−12 ; 0] | −1 [−8 ; +5] |
| n°26 auto − n°1 | +6 [−3 ; +15] | **+10 [+4 ; +16]** | **+9 [+3 ; +15]** | **+10 [+4 ; +17]** | +7 [0 ; +14] | −13 [−21 ; −6] |

## Méthode (protocole renforcé)
- **Vraie vidéo** : chaque vidéo est téléversée une fois (Files API Gemini) en deux versions, avec et sans son (`ffmpeg -an`) ; le modèle reçoit le MP4 complet (≈ 1 image/s + audio).
- **Indépendance** : 1 appel isolé par viewer × vidéo, sans historique, persona seul, température 1,0, 500 appels dans un ordre mélangé (graine fixe), 10 en parallèle. Le viewer ne connaît ni l'auteur, ni l'existence d'autres viewers, ni le test A/B.
- **Personas** (`personas.json`, graine 20261217) : 35 entrepreneurs non-tech, 15 créateurs/freelances, 15 développeurs, 15 salariés curieux d'IA, 10 étudiants, 10 hors cible ; âge, pays francophone, familiarité Claude, contexte et heure, 30 % son coupé, tendances like/enregistrer/commenter.
- **Anti-complaisance** : rappel que la plupart des reels sont swipés en < 3 s, qu'il n'y a pas de bonne réponse ; la seconde de swipe est demandée avant l'engagement, et tout ce qui suit ne doit porter que sur ce qui a été vu.
- **Sortie** : JSON imposé par schéma, validé, re-demandé une fois si invalide. 500/500 réponses valides, 0 erreur.
- **Contrôles** : contrôle négatif n°1 (v6 du 08/12, avant les règles de hook du 14/12) ; référence externe (reel GitHub d'un autre créateur) ; test-retest sur 20 personas tirés au hasard (n°27, appels neufs, autre graine).
- **Statistiques** : IC 95 % par bootstrap (1 000 tirages) ; comparaisons appariées (même viewer sur deux vidéos). « Rétention à t » = encore là strictement après t.

## Test-retest (20 personas, n°27)
Corrélation de la durée regardée entre les deux passages : **r = 0,985** ; écart moyen 1,1 s ; complétion identique 20/20 ; like et enregistrement identiques 20/20 ; abonnement 19/20 ; rétention 3 s 50 % puis 40 % (swipes autour de 3 s qui basculent de part et d'autre du seuil).

## Limites (à lire avant d'utiliser ces chiffres)
- **Une IA n'est pas un viewer.** Les niveaux absolus (ex. 58 % à 3 s) ne prédisent rien des vraies stats ; Instagram réel est bien plus sévère (nos premiers reels : swipe à 3–5 s, 500–1 000 vues).
- **Non discriminante sur le hook** : le contrôle négatif n'est pas en dessous à 3 s. La décision de rester est dictée surtout par l'adéquation profil/sujet, pas par la qualité de l'accroche.
- **Courbes bimodales** : le modèle part tôt ou reste jusqu'au bout (rétention 6 s ≈ 50 % ≈ complétion). Les vraies courbes décroissent progressivement ; la simulation ne voit pas l'ennui du milieu de vidéo.
- **Stable ≠ juste** : r = 0,985 montre que la réponse dépend surtout du persona (presque déterministe), pas qu'elle est correcte.
- **Le modèle voit toute la vidéo** même s'il « swipe » tôt. Vérifié : aucun des viewers partis avant 5 s ne décrit le CTA de fin, mais une fuite plus subtile reste possible.
- **Biais du modèle** : moins sensible au rythme, au son et aux micro-détails visuels (≈ 1 image/s) ; vocabulaire de raisons répétitif.
- **Personas** : répartition choisie par nous, pas mesurée sur l'audience réelle de Hari.
- **Calibration** : remplir `calibration.csv` avec les vraies stats Instagram de chaque reel (rétention 3 s, durée moyenne, enregistrements…) après publication, puis comparer : si l'ordre des vidéos ne correspond pas, ne plus utiliser cette simulation pour trancher.

## Coût
Estimation avant lancement : ≈ 6 500 jetons d'entrée et ≈ 1 500 de sortie par appel, soit ≈ 3 $ pour 520 appels. Réel : 2,70 M jetons d'entrée et 0,13 M de sortie pour les 500 appels principaux, + ≈ 0,08 M pour le test-retest. Au tarif Flash public (0,30 $/M en entrée, 2,50 $/M en sortie ; **tarif exact de gemini-3.5-flash non vérifié**), soit **≈ 1,2 $**.

## Fichiers
- Scripts : `CONTENT/REELS_COMMUN/simulation-viewers/` : `personas.py`, `sim.py` (upload / count / run), `analyse.py`.
- Résultats : ce dossier : `personas.json`, `files.json`, `raw_main.jsonl` (500 réponses brutes), `raw_retest.jsonl`, `raw_essai.jsonl` (2 appels de test), `resultats.json`, `retention.png`, `retention-15s.png`, `engagement.png`, `calibration.csv`, `run_main.log`.
- Relancer : `python3 sim.py run <dossier> personas.json n27,n26,... --tag main` (reprend là où il s'est arrêté), puis `python3 analyse.py <dossier> personas.json`.

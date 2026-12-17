# Reel n°28 « Tu utilises Claude… au niveau 1 ? » — vidéo + test par simulation (17/12/2026)

Vidéo : `out/reel-28.mp4` (48,9 s, 1080×1920, −14,2 LUFS, `controle-reel.sh` = PASSE) · couverture `out/couverture-28.png` · planche de la vraie vidéo `planche-28-video.png`.
Chaîne : `video/` (story.json, tts.py, tts-new.py, pick.py, plan.py, story.html + `engine-28.js`, events.cjs, synth.cjs, render.cjs, mix.py). Version avant correction : `video/engine-28-v1.js`.
Simulation : `CONTENT/REELS_VEILLE/2026-12-17_simulation-28/` (mêmes 100 personas, mêmes consignes que le 17/12, appels indépendants, Gemini 3.5 Flash ; raw_main.jsonl, raw_fix.jsonl, resultats.json, graphiques copiés ici : `rapport-retention.png`, `rapport-engagement.png`).

## Ce qui a été fait (lisibilité téléphone d'abord)
- À chaque chose dite, la caméra zoome sur l'élément (commande tapée lettre par lettre en 42 px × 1,12–1,16, mail, devis, simulateur, compose Gmail, tableau, notification 08:00, rapport, agents) puis dézoome ; les résultats sont affichés en pleine largeur avec des polices agrandies (devis × 1,42, mail 32 px, rapport 32–52 px, agents 72 px) ; texte important ≈ 34–50 px à l'écran final (quelques libellés secondaires restent à 24–30 px).
- Onglets : nouvelle barre (onglet courant nommé en 34 px, autres = pastille numérotée + cadenas) : plus de libellés tronqués ; marge gauche du hook non coupée ; carte « Demain » séparée de la fenêtre Gmail (plus de superposition).
- Voix Sadachbia, une prise découpée et vérifiée par transcription ; prises séparées pour s0 (hook, 1,72 s après coupe de la salve finale), s2, s4 (« un outil » entendu « un audit » dans la prise d'ensemble), s13 ; s1 : « un » parasite de début coupé. « Huit » de s10 présent (vérifié sur les 0,9 premières secondes ; la transcription complète l'omet).
- 105 bruitages (clavier, clics d'onglet, whoosh, tampons, compteurs, dings, capot).

## Résultats de la simulation (100 viewers IA, IC 95 % bootstrap)
| Vidéo | Retenus à 3 s | Vu (%) | Complétion | Enregistrent | Like | Commentent | S'abonnent |
|---|---|---|---|---|---|---|---|
| **n°28 (v1)** | **77 [69–85]** | **70 [61–78]** | **68 [58–77]** | **68 [59–77]** | 67 [58–76] | **50 [40–60]** | 52 [42–62] |
| n°27 non-codeurs | 81 [73–88] | 53 [46–62] | 46 [36–56] | 46 [37–56] | 46 [36–56] | 8 [3–13] | 40 [30–50] |
| n°27 « Ordi fermé » | 58 [49–68] | 34 [26–43] | 29 [21–38] | 29 [21–38] | 29 [20–38] | 3 [0–7] | 27 [19–36] |
| n°26 « 500 $ » | 64 [54–73] | 43 [34–54] | 40 [31–49] | 40 [31–50] | 37 [27–46] | 4 [1–8] | 11 [6–17] |
| n°26 autonomie | 68 [59–77] | 47 [39–57] | 44 [34–54] | 44 [35–54] | 42 [32–51] | 5 [1–10] | 15 [8–22] |
| n°1 (contrôle) | 62 [51–70] | 38 [29–46] | 35 [27–44] | 34 [25–43] | 35 [26–45] | 12 [6–19] | 28 [19–37] |
| Inspiration « 8 niveaux » (83 s) | 88 [81–94] | 71 [62–79] | 68 [59–77] | 69 [59–78] | 70 [60–79] | 25 [17–34] | 59 [49–68] |

Les lignes n°27, n°26, n°1 viennent de la simulation du 17/12 (même protocole, mêmes personas) ; n°28, n°27 non-codeurs et l'inspiration ont été simulés aujourd'hui.

Comparaisons appariées (n°28 moins l'autre, points) :
- vs n°27 non-codeurs : 3 s −4 [−10 ; +2] · vu +17 [+10 ; +24] · enregistrent +22 [+14 ; +31] · abonnés +12 [+2 ; +22].
- vs n°26 autonomie : 3 s +9 [+1 ; +17] · vu +22 [+14 ; +30] · enregistrent +24 [+15 ; +34].
- vs n°1 (contrôle) : 3 s +15 [+8 ; +23] · vu +32 [+23 ; +41] · enregistrent +34 [+25 ; +43]. **Cette fois le contrôle est nettement battu à 3 s** (le test précédent ne départageait pas les accroches).
- vs inspiration : 3 s −11 [−18 ; −5] ; vu, complétion, enregistrements : à égalité (−2, 0, −1).

Courbe du n°28 : 100 % → 90 % à 2 s → 77 % à 3 s → 69 % à 4 s, puis **plate jusqu'à la fin** (68 % à 48 s). Les 10 « hors cible » partent tous avant 3 s ; parmi les 90 en cible : 86 % à 3 s, 76 % de complétion. Moments forts cités : 27 s (« jusqu'ici, c'est gratuit »), 38 s (Claude Code), 21 s (connecteurs). Raison de départ unique : « pas pour moi ». 49 des 50 commentaires donnent un niveau (« Je suis au niveau 2 pour mon atelier ! »).

## Hypothèses (HYPOTHESES.md), selon la simulation
| # | Hypothèse | Résultat simulé | Verdict |
|---|---|---|---|
| H1 | Rétention 3 s ≥ 65 % chez les non-tech | entrepreneurs non-tech : 74 % | confirmée (simulation) |
| H2 | Chute ≤ 15 pts entre 3 et 10 s | 77 % → 69 % (−8) | confirmée (simulation) |
| H3 | Moment fort vers « gratuit » / « ordi fermé » | 1er : 27 s (« c'est gratuit », 18 citations) | confirmée (simulation) ; « ordi fermé » (≈ 31 s) n'est pas dans le top 5 |
| H4 | Plus d'enregistrements que n°26 / n°27 | 68 % vs 40 % / 29 % (+28 et +39 pts, IC > 0) | confirmée (simulation) |
| H5 | ≥ 1 commentaire avec un chiffre / 100 vues | 49 % des viewers simulés commentent un niveau | confirmée en simulation, **non testable** en vrai avant publication (le taux réel sera bien plus bas) |
| H6 | Écart son / sans son < 10 pts | 3 s : 81 % vs 67 % (−14) ; vu : 77 % vs 53 % | **infirmée** |

## Correction faite (une seule, comme prévu)
Point faible net : **−23 pts entre 1 et 3 s** (100 → 77), raison « pas pour moi » avec « niveaux abstraits », « interface floue », surtout chez les viewers son coupé.
Correction : sous-titre écran concret sous l'accroche, dès la couverture (« Les 8 niveaux de Claude : du simple chat… à ton propre logiciel. »), fenêtre décalée pour le laisser lisible, transition nette (coupe au lieu d'un zoom flou) vers « Il y en a huit ». Re-rendu, `controle-reel.sh` = PASSE, re-simulation sur 30 personas tirés au hasard (`raw_fix.jsonl`) :
- 3 s : 73 % → 77 % (+3 pts, IC [−10 ; +20], non significatif) ; **son coupé : 56 % → 78 %** (9 viewers) ; cible : 88 % → 92 % ; 6 s et durée vue : inchangées (60 %, 62 % → 59 %).
La version finale (`out/reel-28.mp4`) est la version corrigée.

## Limites
- Simulation par IA ≠ vrais viewers : sert à comparer et repérer les moments faibles, pas à prédire des vues ; les taux d'engagement simulés (50 % de commentaires, 68 % d'enregistrements) sont très au-dessus du réel.
- Lors du test précédent, la simulation **ne départageait pas les accroches à 3 s** (le contrôle n°1 faisait jeu égal) ; ici elle le fait, mais le même modèle note les deux runs : à confirmer avec `calibration.csv` après publication.
- Les courbes simulées sont bimodales (on part tôt ou on reste jusqu'au bout) ; le modèle voit toute la vidéo.
- Démonstrations fictives (Atelier Nova, Sophie, Café des Arts…) : la légende Instagram doit le dire. Seule preuve réelle : reflexi-ai.com (build et commit `cdab3f8`).
- Prix « Pro 20 $/mois » affiché tel que lu sur claude.com (page servie en dollars, hors taxes) ; à revérifier la veille de la publication.

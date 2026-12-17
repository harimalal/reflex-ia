# Reel n°28 « Tu utilises Claude… au niveau 1 ? » — SCRIPT (phase 1, 17/12/2026)

Choix délégués par Hari (« fais tout, choisis tout ») : ouverture **A** (voir `HOOKS.md`). Direction artistique **imposée** : `CONTENT/REELS_COMMUN/DA_INTERFACE_ZOOM.md` (interface Claude au centre, zoom sur la commande tapée, onglets, workflow rapide → résultat abouti). La première planche « tour / échelle 3D » est abandonnée (`src/scene-28-v1-echelle.html`, gardée pour mémoire).
Inspiration : `CONTENT/REELS_VEILLE/2026-12-17_inspi-28/analyse/FICHE.md`. Planche : `planche-28.png`. Plans : `PLANS.md`. Hypothèses : `HYPOTHESES.md`.

## Vidéo (phase 2, 17/12/2026)
- Fichier : `out/reel-28.mp4` (48,9 s, PASSE) ; rapport : `RAPPORT-28.md` ; planche de la vraie vidéo : `planche-28-video.png`.
- Texte dit = texte ci-dessous mot pour mot ; ajout ÉCRAN seulement (pas dans la voix) sous l'accroche : « Les 8 niveaux de Claude : du simple chat… à ton propre logiciel. » (correction après simulation, cf. rapport).
- Minutage réel : s0 0,9 s · s1 2,9 · s2 5,2 · s3 8,0 · s4 11,8 · s5 16,3 · s6 20,8 · s7 26,6 · s8 28,8 · s9 33,4 · s10 37,2 · s11 41,0 · s12 43,0 · s13 46,6 s.

## Texte de la voix (Sadachbia, une prise, mot pour mot)
Minutage estimé à 2,6 mots/s + 0,35 s de respiration (≈ 53 s) ; à la vitesse réelle de Sadachbia (≈ 3,4–3,8 mots/s) ≈ 40 s. À recaler avec la vraie voix (plan.py).

| # | Instant estimé | Texte | Rôle |
|---|---|---|---|
| 0 | 0,85 s | Tu utilises Claude… au niveau 1 ? | hook (question-diagnostic, « tu ») |
| 1 | 3,9 s | Il y en a huit. On monte. | boucle ouverte (relance < 5 s) |
| 2 | 6,9 s | Un : tu poses une question, il répond. | niveau 1 |
| 3 | 10,4 s | Deux : les projets. Tu y ranges tes documents et tes consignes. | niveau 2 |
| 4 | 15,3 s | Trois : les artefacts. Tu demandes un outil, il apparaît à côté. | niveau 3 |
| 5 | 20,3 s | Quatre : il se branche à ta messagerie, ton agenda, ton Drive. | niveau 4 |
| 6 | 25,3 s | Cinq : les skills. Ta méthode, expliquée une fois, réutilisée à chaque fois. | niveau 5 |
| 7 | 30,6 s | Et jusqu'ici… c'est gratuit. | **relance choc** (payoff partiel) |
| 8 | 32,5 s | Six : tu lui confies un dossier. Ordi fermé, il continue. | niveau 6 (relance « ordi fermé ») |
| 9 | 37,1 s | Sept : tu choisis l'heure, la tâche tourne toute seule. | niveau 7 |
| 10 | 41,3 s | Huit : Claude Code. Il construit ton logiciel. | niveau 8 (sommet) |
| 11 | 44,7 s | Ce site, je l'ai construit comme ça. | **preuve vécue** (seule preuve réelle) |
| 12 | 47,7 s | Six, sept, huit : avec l'abonnement Pro. | payoff gratuit / payant |
| 13 | 50,8 s | Enregistre… et dis-moi ton niveau. | CTA doré + boucle (question de départ) |

Relances : 3,9 (boucle) · chaque nouveau niveau est un changement d'onglet + une nouvelle commande (≈ toutes les 3,5–5 s réelles) · 30,6 (gratuit) · 32,5 (ordi fermé) · 44,7 (preuve) · 47,7 (Pro). Écart max entre deux relances verbales fortes ≈ 6 s réelles.

## Sources et statut de chaque affirmation
| Affirmation | Statut | Source |
|---|---|---|
| Discuter, mémoire : gratuit | compilé | claude.com/pricing (17/12/2026) |
| Projets : documents + instructions ; gratuits jusqu'à 5 | compilé | support.claude.com/en/articles/9517075 + pricing |
| Artefacts : outil interactif qui s'ouvre à côté ; gratuit | compilé | support.claude.com/en/articles/9487310 + pricing |
| Connecteurs Gmail / Agenda / Drive ; gratuit | compilé | claude.com/connectors + pricing |
| Skills : méthode réutilisée automatiquement ; gratuit | compilé | claude.com/skills + pricing |
| Déléguer un dossier ; « fermez votre ordinateur, Claude continue » ; Pro et plus | compilé | claude.com/product/cowork + pricing |
| Planifier une tâche à la fréquence choisie ; Pro et plus | compilé | claude.com/product/cowork + pricing (« Déléguez et planifiez des tâches ») |
| Claude Code ; Pro et plus | compilé | pricing |
| « Ce site, je l'ai construit comme ça » | **testé** (dépôt harimalal/reflex-ia, build et commit réels) | `npm run build`, commit `cdab3f8` |
| Pro 20 $/mois (à l'écran seulement, en note) | compilé | pricing, page servie en dollars hors taxes |

**Démonstrations fictives** : Atelier Nova, Léa, Sophie, Café des Arts, Studio Lumen, Maison Céleste, montants des devis, factures, trésorerie et rapport sont des **exemples d'illustration** (règle 7 de la DA). Ils ne sont jamais présentés comme des résultats de Reflex IA ni comme des statistiques. Les 3 agents « Designer / Développeur / Testeur » illustrent des sous-agents Claude Code ; ce ne sont pas des agents du dépôt.

**Interdits respectés** : pas de « presque tout le monde », pas de « sans savoir coder », pas de temps gagné, pas de « pendant que tu dors », pas de prix dans la voix, pas de nom « Cowork » dans la voix (le produit vient d'être fondu dans Claude).

## Couverture
Titre « Tu es au niveau 1 ? » (surlignage pastel) + la fenêtre Claude à 8 onglets, seul « Discuter » ouvert, 7 cadenas ; REFLEX·IA uniquement ici. Même image en miroir à la fin (8 onglets ouverts + bouton doré « Enregistre-le »).

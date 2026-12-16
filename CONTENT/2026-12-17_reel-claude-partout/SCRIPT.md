# SCRIPT — Reel n°27 « Ordi fermé. Tes skills tournent encore. » (ouverture A, 17/12/2026)

Statut : **planche complète à valider par Hari** (`planche-27-A.png`). Aucune voix, aucune vidéo.
Voix prévue : Sadachbia (`gemini-3.8-flash-tts`, une prise). Charte C + design des carrousels (`DESIGN.md`). Niveau : `CONTENT/REELS_COMMUN/NIVEAU_EXIGENCE_N26.md`.
Structure : S7 « système IA en pièces » (mémoire → skills → agents) + boucle ouverte (la condition) + boucle finale en miroir.

## Texte complet minuté (estimé à 2,6 mots/s, ≈ 44 s)
| # | Début | Fin | Texte dit | Rôle |
|---|---|---|---|---|
| 0 | 0,85 | 3,2 | Ordi fermé. Tes skills tournent encore. | **Hook A** (mot pour mot) |
| 1 | 3,4 | 6,9 | Parce que tout tient dans un dossier : point claude. | relance < 5 s (boucle ouverte : quel dossier ?) |
| 2 | 7,2 | 11,4 | Un : la mémoire. Ton CLAUDE.md, relu au début de chaque session. | bloc 1 |
| 3 | 11,6 | 13,9 | Tu ne répètes plus tes règles. | **relance choc** |
| 4 | 14,2 | 20,4 | Deux : les skills. Tes méthodes, rangées en dossiers, que Claude charge quand il en a besoin. | bloc 2 |
| 5 | 20,6 | 23,3 | Ici : onze skills, un seul dépôt. | **relance chiffre** |
| 6 | 23,6 | 28,2 | Trois : les agents. Des experts que tu crées, qui s'enchaînent. | bloc 3 |
| 7 | 28,4 | 33,8 | C'est avec ça que j'ai construit ce site, mes carrousels… et cette vidéo. | **relance surprise** (pas que du code) |
| 8 | 34,1 | 41,0 | La condition : tout vit dans ton dépôt GitHub. Ce qui reste sur ton ordi… reste sur ton ordi. | **payoff du piège** |
| 9 | 41,3 | 44,0 | Enregistre… et ton ordi peut rester fermé. | CTA doré ≤ 3 s + **boucle finale** |

Relances : 0,85 · 3,4 · 7,2 · 11,6 · 14,2 · 20,6 · 23,6 · 28,4 · 34,1 · 41,3 s → écart max ≈ 6,4 s.
« Tu » : hook, phrases 2, 3, 4, 6, 8, 9.

## Sources (doc officielle lue le 17/12/2026, fichiers .md de code.claude.com)
- « Cloud sessions persist even if you close your laptop, and you can monitor them from anywhere including the Claude mobile app. » — https://code.claude.com/docs/en/claude-code-on-the-web (hook, phrase 9)
- Sessions cloud depuis le navigateur, le téléphone (onglet **Code** de l'app Claude), l'app desktop ou le terminal ; GitHub doit être connecté pour cloner le dépôt — même page (phrase 8, visuel 27A.4–5, 27A.19)
- Les sous-agents définis dans `.claude/agents/` du dépôt se chargent automatiquement en session cloud — même page (phrase 6)
- CLAUDE.md : « Claude reads them at the start of every session » ; projet `./CLAUDE.md` ou `./.claude/CLAUDE.md` partagé par le dépôt ; `~/.claude/CLAUDE.md` = personnel, sur la machine — https://code.claude.com/docs/en/memory (phrases 2, 8)
- Skills : chargés quand on les invoque ou quand Claude les juge utiles (memory, section rules) ; `~/.claude/skills/` = « All your projects on this machine, but not Cowork or cloud sessions » ; `.claude/skills/` du projet = sessions de ce dépôt ; skills du compte claude.ai = aussi en cloud — https://code.claude.com/docs/en/skills (phrases 4, 8)
- Preuves maison : `reflex-ia/.claude/` = CLAUDE.md (70 lignes), 2 skills (hook-patterns, playbook), 3 agents (expert-hook/script/structure), settings.json ; dépôt appmee = 11 dossiers de skills ; cette planche a été produite dans une session cloud sur le dépôt cloné.

## Nuances (à ne pas trahir au montage)
- « Tes skills tournent encore » n'est vrai qu'en **session cloud** ; la phrase 8 pose la condition (dépôt GitHub). Le `~/.claude` de l'ordi ne suit pas ; alternative officielle non dite : activer le skill sur le compte claude.ai.
- « 11 skills » = dépôt appmee (pas reflex-ia, qui en a 2) : l'écran dit « un seul dépôt », sans le nommer.
- Interdits : « sans savoir coder », temps gagné, « partout » sans condition.
- Recoupement : le reel n°24 (« Ne reste pas esclave de l'IA », 11/12) traitait déjà « session cloud, ordi fermé ». Le n°27 s'en distingue par le `.claude` (mémoire, skills, agents) et la condition du dépôt.

## Plans (expert-structure) — voir `planche-27-A.png`
| Plan | Instant | Mise en scène (une par bloc) | Geste physique | Son |
|---|---|---|---|---|
| 27A.1 | 0 | couverture : titre + MacBook entrouvert + iPhone en session | — | silence |
| 27A.2–3 | 0,9–1,7 | MacBook plein cadre, vrai terminal ; le capot se rabat en 3D | rotation du capot | voix, clac |
| 27A.4–5 | 2,3–3,0 | l'iPhone monte devant l'ordi fermé ; 4 coches se posent | glissé + coches | whoosh, 4 tics |
| 27A.6–7 | 3,9–5,6 | dossier .claude géant qui pop puis s'ouvre ; vraie arborescence | pop + écriture ligne à ligne | pop, tics |
| 27A.8–10 | 7,4–12 | **mémoire** : CLAUDE.md s'écrit ; 3 sessions tamponnées « relu » ; bulles de rappel raturées | frappe, tampons, rature | clavier, tampons |
| 27A.11–13 | 14,4–20,8 | **skills** : cartes jetées dans skills/ ; une seule s'allume ; compteur 0→11 + grille | chute/rebond, allumage, compteur | impacts, ding, tics |
| 27A.14–15 | 23,8–26,4 | **agents** : 3 agents en escalier reliés par des flux ; coches, planche qui sort | chute en escalier, flux animés | pops, dings |
| 27A.16–18 | 28,6–32,8 | **preuve** : vraie page du site → vraies slides → iPhone avec la couverture du n°26 | tampons, empilement | whoosh, tampons |
| 27A.19–20 | 34,6–38,2 | **condition** : dépôt GitHub → 3 appareils ; `~/.claude` grisé « RESTE ICI » sur l'ordi fermé | flux, tampon | 3 flux, verrou |
| 27A.21–22 | 41,5–43,6 | **CTA doré** puis **miroir de la couverture** (ordi fermé + session en cours) | reflet du bouton | ding doré, son d'ouverture |

# Reel n°27 non-codeurs — VIDÉO (17/12/2026, ouverture A choisie par Hari)

Sortie : `out/reel-27-noncodeurs.mp4` (1080×1920, 34,0 s) + `out/couverture-27-noncodeurs.png` (image 0). Planche de la vraie vidéo : `planche-27-noncodeurs-video.png`.
Chaîne : `video-nc/` (story.json, tts.py une prise + tts-new.py + pick.py, plan.py, story.html + nc-tpl.js + engine.js, events.cjs, synth.cjs, render.cjs, mix.py, shot.cjs). Texte : `HOOKS-NONCODEURS.md`, ouverture A, mot pour mot.
Contrôle : `controle-reel.sh` = PASSE (−14,1 LUFS, aucun gel, aucune chute brutale).

**Voix** (Sadachbia, `gemini-3.8-flash-tts`, une prise pour tout le texte, coupée aux silences, vérifiée par transcription)
- Hook « Tu réexpliques tout à ton IA ? » : 1,21 s, dit de 0,90 à 2,11 s, visible dès 0 s (titre de la couverture). 2 prises séparées faites (1,49 s et 1,83 s) : la prise d'ensemble, la plus courte, est gardée.
- s10 (CTA) : 6 prises séparées ; la 23 est la seule où « deux fois » est net (vérifiée 2 fois) ; salve parasite de fin (0,18 s) coupée.
- Frontières forcées : s3 / s4 (« Deux ») et s4 / s5 (« Ici »), relues par transcription.
- Débit réel ≈ 3,8 mots/s (texte estimé à 2,6 mots/s) : 34 s au lieu de ≈ 43 s.

| Instant | Voix | Image / caméra |
|---|---|---|
| 0–0,8 | (couverture) | Titre-question + conversation où la même consigne est recopiée lundi, mardi, mercredi ; REFLEX·IA ici seulement ; push-in lent |
| 0,9 | Tu réexpliques tout à ton IA ? | Dolly-in : les bulles retombent une à une ; tampon « ×3 » |
| 2,4 | Avec Claude Code, tu l'écris une seule fois. | Whip-pan : les bulles filent à gauche, le dossier `.claude` (grand) entre ; plongée : il s'ouvre, 3 pièces en français (Tes règles / Tes méthodes / Tes experts) |
| 5,1 | Un : tes règles, dans un fichier. Il le relit à chaque conversation. | La fiche « Tes règles (CLAUDE.md) » s'écrit ; tilt vers claude.ai/code : 3 conversations « ✓ a relu tes règles » |
| 9,4 | Tu ne répètes plus rien. | Rack focus : la consigne répétée (devant, barrée) → la fiche (derrière) ; « C'EST ÉCRIT » |
| 10,8 | Deux : tes méthodes, rangées en dossiers. Il prend la bonne quand il en a besoin. | Orbite 3D sur l'étagère de méthodes (skills) ; demande en français dans claude.ai/code, une seule méthode allumée |
| 15,4 | Ici : dix méthodes, prêtes à servir. | Compteur 0 → 10, zoom arrière sur les 10 vrais noms (dépôt appmee) |
| 18,1 | Trois : des experts que tu crées, qui travaillent à la chaîne. | Travelling : Trouve l'accroche → Écrit le texte → Découpe les plans (noms d'agents entre parenthèses) |
| 21,3 | C'est comme ça que j'ai fait ce site, mes carrousels… et cette vidéo. | 3 whip-pans de preuves, légende française au-dessus de chaque terminal (« le site vérifié, puis publié », « 11 slides générées », « cette vidéo, enregistrée ») |
| 25,1 | Et ça continue même ordi fermé. | Le capot se ferme ; rack focus ordi → iPhone (app Claude, étapes en français) |
| 27,2 | À une condition : tout vit dans ton dossier en ligne, sur GitHub. | Page GitHub du dépôt, recul (grue) sur « Ton dossier en ligne (dépôt GitHub) » ; `~/.claude` grisé, « RESTE ICI » |
| 30,8 | Enregistre… et tu n'expliques plus rien deux fois. | Bouton doré ; zoom arrière final, miroir de l'ouverture : bulles barrées au fond, une seule demande « ✓ A relu tes règles » |

**Corrections par rapport à la planche** : conversations et fiches en largeur utile (texte 40 px) ; whip-pan à 3 s jamais vide (le dossier, grand, est déjà dans le champ) ; première carte du travelling entière au départ ; pièces du dossier qui « poppent » sur place (aucun chevauchement) ; transitions zoom sans fondu au blanc (opacité ≥ 45 %) ; whips raccourcis (900 px) et flou de bougé plafonné ; fenêtre claude.ai/code ajustée à son contenu.

**Écarts avec la planche** : durée 34 s (voix plus rapide) ; le dossier passe de grand à petit pendant la plongée ; plan « condition » en recul (grue) plutôt qu'en montée ; « RESTE ICI » sur « GitHub ».

**Limites** : « il le relit à chaque conversation » simplifie « au début de chaque session » ; « dix méthodes » = dépôt appmee ; interfaces reconstituées (conversation générique sans marque, claude.ai/code, app Claude, GitHub) avec contenus réels du dépôt ; quelques images de whip (≈ 0,1 s) restent très floues, c'est le mouvement.

---

# Reel n°27 — VIDÉO (17/12/2026, planche v2 validée par Hari)

Sortie : `out/reel-27.mp4` (1080×1920, 38,2 s) + `out/couverture-27.png` (image 0). Planche de la vraie vidéo : `planche-27-video.png`.
Chaîne : `video/` (story.json, tts.py une prise + tts-new.py + pick.py, plan.py, story.html + engine.js, events.cjs, synth.cjs, render.cjs, mix.py).
Contrôle : `controle-reel.sh` = PASSE (−14,1 LUFS, aucun gel, aucune chute brutale).

## Voix (Sadachbia, gemini-3.8-flash-tts)
- Texte v2 mot pour mot (« dix skills »). Une prise pour tout le texte (même ton), découpée aux silences et vérifiée par transcription.
- Reprises séparées (même consigne de style) : **s0 hook** (3 essais, gardé le plus court bien entendu : « Ordi fermé, tes skills tournent encore. », 2,04 s) et **s2** (la prise d'ensemble avalait « Ton »). Salve parasite de fin de synthèse (≈ 0,17 s) coupée sur s0, s2 et s10.
- À l'écrit, « point claude » / « Claude point M D » sont affichés `.claude` / `CLAUDE.md` dans les sous-titres. La transcription automatique entend « point Cloud » : prononciation anglaise de « Claude », à écouter.
- Hook dit à 0,90 s, visible dès 0 s (couverture = titre-hook).

## Caméra (continue, easing doux, flou de bougé calculé sur la vitesse)
dolly-in dans l'écran → capot qui se rabat (clac) → whip-pan qui suit la session (orbe) vers l'iPhone + rack focus → dolly vers la ligne `.claude/` + zoom-through → plongée dans le dossier, pièces qui jaillissent, fly-through vers « la mémoire » → tilt bas sur le vrai CLAUDE.md (marqueur ⋯ entre les lignes 10 et 55) → rack focus avant-plan/arrière-plan → orbite 3D sur l'étagère de skills → zoom arrière sur le compteur 10 → travelling latéral continu sur les 3 agents → 3 whip-pans (site / carrousels / cette vidéo) → grue vers le haut sur GitHub → tilt bas + rack focus sur ~/.claude → zoom arrière final, miroir de la couverture.

## Écarts avec la planche v2
- Durée 38,2 s (planche estimée ≈ 44 s) : la voix réelle est plus rapide.
- Plan 24 : le téléphone affiche l'app Claude en réduction (session en cours) au lieu du seul logo.
- Travelling des agents : démarre dès le début du bloc (carte expert-hook entière dès l'arrivée).

---

# Reel n°27 v2 — « Ordi fermé. Tes skills tournent encore. » (ouverture A, scénario caméra)

Retour de Hari (17/12) sur la planche v1 : scénario et illustrations trop basiques ; interfaces réelles ; mouvements de caméra ; ne pas insérer les slides carrousel, reprendre leur style. Planche : `planche-27-A-v2.png` (27 images, mini-séquences A–F pour voir les mouvements). Sources du rendu : `src/v2/` (`scene-v2.html`, `shot-v2.cjs`, `planche-v2.py` ; `frames-v2/` ignoré par git). Aucune voix, aucune vidéo.

## Texte minuté (≈ 2,6 mots/s, ≈ 44 s)
| # | Instant | Voix | Rôle | Caméra |
|---|---|---|---|---|
| 0 | 0,85 s | Ordi fermé. Tes skills tournent encore. | hook (mot pour mot) | dolly-in dans l'écran du MacBook → capot qui se ferme → whip-pan qui suit la session vers l'iPhone → rack focus |
| 1 | 3,4 s | Parce que tout tient dans un dossier : point claude. | relance < 5 s | dolly-in vers la ligne `.claude/` → plongée dans le dossier → fly-through vers « la mémoire » |
| 2 | 7,2 s | Un : la mémoire. Ton CLAUDE.md, relu au début de chaque session. | bloc 1 | tilt vers le bas sur le vrai CLAUDE.md |
| 3 | 11,7 s | Tu ne répètes plus tes règles. | relance choc | rack focus (rappels flous → règle nette) |
| 4 | 14,2 s | Deux : les skills. Tes méthodes, rangées en dossiers, que Claude charge quand il en a besoin. | bloc 2 | orbite 3D sur l'étagère de skills |
| 5 | 20,6 s | Ici : dix skills, un seul dépôt. | relance chiffre | zoom arrière |
| 6 | 23,4 s | Trois : les agents. Des experts que tu crées, qui s'enchaînent. | bloc 3 | travelling latéral sur la chaîne d'agents |
| 7 | 28,0 s | C'est avec ça que j'ai construit ce site, mes carrousels… et cette vidéo. | relance surprise | 3 whip-pans (site / carrousels / cette vidéo) |
| 8 | 33,6 s | La condition : tout vit dans ton dépôt GitHub. | payoff du piège | grue vers le haut (page GitHub) |
| 9 | 37,0 s | Ce qui reste sur ton ordi… reste sur ton ordi. | nuance | tilt vers le bas + rack focus (~/.claude) |
| 10 | 41,0 s | Enregistre… et ton ordi peut rester fermé. | CTA doré + boucle | zoom arrière final, miroir de la couverture |

Écart maximal entre deux relances ≈ 6,4 s. **Correction v2** : « onze skills » → « **dix** skills » : le dépôt appmee compte 10 dossiers dans `.claude/skills/` (vérifié par `ls` le 17/12 ; la v1 comptait 11 à tort).

## Mouvements de caméra (un type par bloc)
dolly-in · whip-pan · rack focus · plongée/fly-through · tilt · rack focus · orbite 3D · zoom arrière · travelling latéral · whip-pans · grue · tilt + rack focus · zoom arrière. Easing doux, pas de tremblement.

## Contenus réels affichés (tirés du dépôt, pas inventés)
- Arborescence : `.claude/CLAUDE.md` (70 lignes), `.claude/skills/hook-patterns`, `playbook`, `.claude/agents/expert-hook|script|structure`.
- CLAUDE.md : lignes 1–10 et 55–59 réelles (« Jamais de données inventées dans les articles », « npm run build DOIT être vert AVANT tout push »…).
- Skills : les 10 vrais dossiers de `/home/user/appmee./.claude/skills/`.
- Agents : vraies descriptions de `.claude/agents/*.md`, vrais fichiers produits (HOOKS.md, SCRIPT.md, planche).
- Site : sortie réelle de `node scripts/check-internal-links.mjs` (« ✅ Liens internes + frontmatter OK (132 fichiers, 132 permalinks vérifiés) »), commit réel `cdab3f8` « blog: combien coûte OpenClaw, prix réel et alternatives (2026) ».
- Carrousels : `CONTENT_FACTORY/SKILL_CAROUSEL_FACTORY_V3.md`, `scripts/carousel-compose.py`, fichiers `carrousel-instagram-reflexia-5/slide-01…11.png`, `carrousel-linkedin.pdf`, commit « Carrousels : 5 prêts à poster… » (noms réels ; **aucune slide affichée**).
- Cette vidéo : commits réels `142df8f`, `045eceb`, `b4a47a9`.
- GitHub : vrais dossiers racine de harimalal/reflex-ia et derniers messages de commit par dossier (`git log -1 -- <dossier>`).

## Reconstitutions (fidèles, non signalées à l'écran)
Claude Code CLI (bannière, ⏺ Read/Skill/Task/Bash/Write, ⎿, « esc to interrupt », « ? for shortcuts »), claude.ai/code (barre de sessions + chat), app Claude iOS onglet Code, GitHub (page dépôt, commits), fenêtres macOS. La sortie `git push` (« main -> main ») et l'enchaînement exact des appels d'outils sont illustratifs.

## Sources des faits (inchangées, docs officielles lues le 17/12)
- https://code.claude.com/docs/en/claude-code-on-the-web : sessions cloud qui continuent ordi fermé, suivies depuis l'app Claude ; `.claude/` du dépôt chargé.
- https://code.claude.com/docs/en/memory : CLAUDE.md du projet partagé, `~/.claude/CLAUDE.md` local.
- https://code.claude.com/docs/en/skills : `~/.claude/skills/` non disponible en cloud.

---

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

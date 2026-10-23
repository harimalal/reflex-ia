# Content Factory — plan (2026-10-23)

Extension de la Blog Factory : à partir d'un article, d'un comparatif, d'une thématique ou d'un titre, produire des posts TikTok, LinkedIn, Instagram, X et Pinterest. Les visuels, le motion design et le design system arrivent en temps 2.

## Décisions prises (2026-10-23)

| Sujet | Décision |
|---|---|
| Positionnement | Les deux : comparatifs et verdicts chiffrés, et on montre le système Claude Code qui les produit (build in public). La preuve par le système. |
| Incarnation | Voix de Hari, sans visage : voix off sur écran, démos, motion design. |
| Cible | Solopreneurs non techniques et freelances / petites agences, qu'on fait évoluer vers des builders semi-techniques (leurs propres systèmes). |
| Corpus créateurs | Proposé par Claude, validé par Hari avant analyse. |
| Posts | Un fond, des angles natifs : environ 70 % de posts tirés d'un article (preuve, trafic), 30 % de posts natifs (veille, coulisses du système, opinions) qui installent la voix. |

## Positionnement (énoncé de Hari, 2026-10-23)

> « J'ai une approche pragmatique de l'IA, avec la curiosité de trouver des solutions IA qui permettent de développer de nouvelles compétences, sa créativité, ses activités et son business. Solutions prêtes à l'emploi, ou à construire sur mesure, mais avec une approche scientifique dans la charge de preuve. La solution la plus simple et la plus autonome pour délivrer. »

Reformulation de travail : **la solution IA la plus simple qui délivre vraiment, preuves à l'appui.**

Cinq piliers :

1. **Pragmatique** : on part du résultat à livrer, pas de l'outil.
2. **Curieux** : on explore large, du prêt-à-l'emploi au sur-mesure (Claude Code, agents).
3. **Charge de la preuve** : hypothèse, test, mesure, sources, limites dites. On distingue toujours ce qui est *testé* de ce qui est *compilé* de sources.
4. **Simple et autonome** : entre deux solutions qui délivrent, la plus simple et celle qui demande le moins de surveillance gagne.
5. **Montée en compétence** : le lecteur gagne une compétence (créative, métier, business), pas seulement un outil. C'est le pont des cibles 1-2 vers la cible 3.

Règle de décision signature (à tester dans la charte) : *prêt-à-l'emploi d'abord ; automatisation ensuite ; système sur mesure seulement quand la preuve montre qu'il délivre mieux.*

Conséquences pour la recherche voix :

- La grille d'analyse ajoute un critère « charge de la preuve » : le créateur montre-t-il ses mesures, ses échecs, ses sources, la différence entre testé et supposé ?
- Hypothèses de traits à confronter au corpus : registre de labo de terrain (hypothèse → test → résultat → verdict) ; chiffres et sources systématiques ; droit au « pas prouvé » ; « expert chill » conservé pour ne pas devenir froid.
- Mots à bannir probablement : « révolutionnaire », « game changer », « 10x », toute promesse non mesurée.
- Point de cohérence : `SKILL_HUMAN_WRITING.md` impose la posture « je teste pour moi », alors que les comparatifs sont des synthèses de sources. La charte devra trancher le marquage testé / compilé partout.

## Révision du 2026-10-23 : la démo d'abord

Retour de Hari : les posts partent d'une **démo et de sa critique** (positive ou négative), pas d'un chiffre compilé. Exemple fondateur : carrousels en batch avec Manus, très bon résultat en 1 clic, tous formats, mais 4 100 crédits consommés sans confirmation. Sujets de tests en cours : Dust, Qapten, Hermes.

Conséquences : l'entrée principale de la Content Factory devient la **fiche de test** remplie par Hari (`CONTENT/tests/`) ; les articles deviennent une source de contexte. La charte de voix, les fabriques et le contrôle ont été mis à jour le même jour.

## Architecture

```
Source : article / comparatif   ──┐
Source : thématique ou titre ─────┤ (si pas d'article : phases 0-1 de la Blog Factory d'abord, jamais de fait inventé)
                                  ▼
Fiche d'atomes   5 à 10 faits chiffrés, verdict, pièges, pépite, citation, URL de destination
                                  ▼
Fabriques de format   SKILL_POST_LINKEDIN · _X · _INSTAGRAM · _TIKTOK · _PINTEREST
                      (format, longueur, structure, règles d'accroche, CTA, gate QA)
                                  ▼
Couche voix      SKILL_VOIX_REFLEXIA.md (chargée aussi par la Blog Factory)
                                  ▼
Gate QA          chaque fait se retrouve dans la source · ton · longueur · mots interdits
                                  ▼
Sortie           CONTENT/AAAA-MM-JJ_slug/[plateforme].md + ligne dans AUTOMATION/production_log.md
```

Angle par défaut par plateforme (à affiner dans chaque fabrique) :

- **LinkedIn** : le verdict ou le coût réel, et la leçon.
- **X** : fil de chiffres et de pièges.
- **Instagram** : carrousel « 3 pièges » ou « qui doit prendre quoi ».
- **TikTok** : script 30-45 s, accroche + démo écran, voix off.
- **Pinterest** : épingle infographique durable vers l'article (trafic de recherche).

Existant à reprendre : `AGENT/templates/TEMPLATE_POST_LINKEDIN.md`, `TEMPLATE_THREAD_X.md`, `AGENT/knowledge-base/` (HOOKS, CTAS, FORMULATIONS_SIGNATURE, HASHTAGS), `BLOG_FACTORY_SKILLS/SKILL_HUMAN_WRITING.md` (ton actuel « expert chill »). Le template LinkedIn actuel sera revu après la charte de voix.

## Séparer le fond et la forme des articles

Aujourd'hui le style est centralisé dans `src/styles/article-components.css` (prouvé le 2026-10-23 : un seul fichier a changé les 28 comparatifs). Le fond contient encore du HTML (classes + couleurs inline dans les `compare_*`).

Cible : le fond devient des données structurées (outils, scores, prix, verdicts, profils, FAQ) rendues par des composants Astro. Une amélioration en masse = un composant modifié. Ces mêmes données alimentent la fiche d'atomes de la Content Factory, sans parser de HTML.

Ordre : les 28 comparatifs d'abord (balisage identique, migrables par script), puis les articles blog (plus hétérogènes). `npm run build` reste la garde.

## Plan de recherche : ton de voix

1. **Corpus** (ci-dessous) : créateurs IA FR et EN, hommes et femmes, qui construisent et utilisent vraiment des systèmes ; exclusion des comptes qui surfent sur la vague. L'analyse elle-même tranche pour les profils limites.
2. **Grille par créateur** : posture (prof, praticien, builder, contrarien), promesse, registre, structure des accroches, rapport à la preuve (montre-t-il le code, les chiffres, les échecs ?), rapport aux outils et à l'affiliation, format phare, ce qu'il ne fait jamais.
3. **Carte** sur deux axes : hype ↔ preuve, outils ↔ systèmes. Repérer l'espace libre en francophone.
4. **Charte** `SKILL_VOIX_REFLEXIA.md` : 3-4 traits (c'est / ce n'est pas), vocabulaire, mots interdits, formulations signature, un exemple calibré par plateforme.

Limite : LinkedIn, TikTok et Instagram ne sont pas consultables depuis l'environnement cloud. L'analyse passe par les blogs, newsletters, YouTube, GitHub et résumés de recherche ; des liens ou captures fournis par Hari la rendent plus fiable.

## Corpus proposé (à valider)

Statut : **vérifié** = confirmé par une source primaire ou plusieurs sources ; **à vérifier** = cité par une source secondaire seulement.

### Systèmes et Claude Code (vers la cible 3)

| Créateur | Langue | Pourquoi | Statut |
|---|---|---|---|
| Simon Willison | EN | Blog, outils open source, transparence totale (publie ses transcripts Claude Code) | vérifié |
| Wyndo (The AI Maker) | EN | Newsletter opérée à ~80 % par Claude Code avec des skills : le modèle le plus proche de Reflex IA | vérifié (auto-déclaré) |
| Cole Medin | EN | YouTube agents, Archon open source, « dark factory » | vérifié (secondaire) |
| IndyDevDan | EN | YouTube « agentic engineering » | à vérifier |
| Meydeey (Le Labo IA) | FR | Formation Claude Code en français | à vérifier |
| Melvynx | FR | Dev francophone, IA et code | à vérifier |
| Henri (ExplorIA) | FR | Vidéos IA / Claude Code | à vérifier |

### Usage business et stratégie (cibles 1 et 2)

| Créateur | Langue | Pourquoi | Statut |
|---|---|---|---|
| Ethan Mollick (One Useful Thing) | EN | Chercheur, guides « quels outils valent leur prix » | vérifié |
| Nate B. Jones | EN | Stratégie IA quotidienne, ex-produit Amazon | vérifié |
| Allie K. Miller | EN · F | LinkedIn, IA pratique en entreprise, workflows agentiques | vérifié |
| Rachel Woods (The AI Exchange) | EN · F | IA pour petites entreprises, TikTok | vérifié |
| Justine Morin | FR · F | IA générative pour entrepreneurs et créateurs, multi-plateforme | à vérifier |
| Yaëlle David (FormIALab) | FR · F | Formatrice, communauté IAelle | à vérifier |
| Marjolaine Grondin (Le Bootcamp IA) | FR · F | Bootcamp IA (ChatGPT, Claude, NotebookLM) | à vérifier |
| Estherium (Diane Benhamou) | FR · F | Vulgarisation TikTok / Instagram : référence de format court | à vérifier |
| Ludovic Salenne | FR | YouTube et IA | à vérifier |
| Anthony Marandon | FR | Claude Code orienté productivité business | à vérifier |

À ajouter pendant l'analyse : 2-3 comptes **sans visage** (voix off + écran) qui marchent sur TikTok/Instagram, comme référence de format pour l'incarnation choisie.

## Prochaines étapes

1. Hari valide ou modifie le corpus.
2. Analyse du corpus (grille + carte) → proposition de 2-3 directions de voix, avec un même post écrit dans chaque direction.
3. Choix d'une direction → `SKILL_VOIX_REFLEXIA.md`.
4. ~~Fabriques LinkedIn et X + gate QA~~ : faites le 2026-10-23 (`SKILL_CONTENT_FACTORY.md`, `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md`, `scripts/content-qa.mjs`), testées sur l'article OpenClaw. Reste : Instagram, TikTok, Pinterest.
5. Migration fond / forme des comparatifs.
6. Temps 2 : visuels, carrousels, motion, design system.

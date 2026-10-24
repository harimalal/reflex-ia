# SKILL_CONTENT_FACTORY.md — Orchestration de la Content Factory
# Charger pour : produire des posts réseaux à partir d'un article, d'un comparatif, d'une thématique ou d'un titre.
# Charge aussi : SKILL_VOIX_REFLEXIA.md (toujours) + la fabrique de chaque plateforme demandée.

Fabriques disponibles : `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md`, `SKILL_POST_CARROUSEL.md` (Instagram, LinkedIn PDF, Pinterest, TikTok photo, X 16:9, depuis un seul `carrousel.json`). À venir : vidéo TikTok / Reels (motion, temps 2).

## Les cinq experts (ajouté le 2026-10-24)

| # | Expert | Fichier | Quand |
|---|---|---|---|
| 1 | Analyste du corpus | `SKILL_ANALYSTE_CORPUS.md` | Une fois par trimestre : apprend des surperformeurs des créateurs validés, produit `BIBLIOTHEQUE_ACCROCHES.md`. Collecte sur l'ordinateur de Hari (`corpus/PROMPT_COLLECTE_CHROME.md`). |
| 2 | Rédacteurs LinkedIn et X | `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md` | Phase 2, à partir de la fiche de test ; s'appuient sur la bibliothèque d'accroches si elle existe. |
| 3 | Directeur visuel | `SKILL_DIRECTEUR_VISUEL.md` | Phase 2 bis : un visuel par post, au bon format (capture, carrousel, slide seule, mode hybride). |
| 4 | Éditeur | `SKILL_EDITEUR.md` | Phase 2 ter : note sur 10, réécrit, propose 2 accroches alternatives ; publier à 8 ou plus. |
| 5 | Contrôle | `scripts/content-qa.mjs` | Phase 3 : chiffres, mots bannis, longueurs, liens. |

Publication (Phase 4) : manuelle tant qu'aucun outil de programmation n'est branché (aucun connecteur LinkedIn ni X disponible au 2026-10-24).

---

## Entrées (révisé le 2026-10-23 : la démo d'abord)

| Entrée | Priorité | Ce qu'on fait |
|---|---|---|
| **Fiche de test de Hari** (`CONTENT/tests/AAAA-MM-JJ_[outil-sujet]/fiche-test.md`, modèle `CONTENT/tests/_MODELE_FICHE_TEST.md`) | **Principale** | Hari note ce qu'il a testé, en vrac ou en vocal transcrit. On la structure sans rien ajouter, on liste les questions manquantes, puis Phase 2. |
| Réflexion de Hari (une question qu'il se pose, une comparaison en cours) | Principale | Même fiche, section « Réflexion », sans résultat inventé. |
| Article ou comparatif publié | Secondaire | Sert de contexte (prix, alternatives) pour compléter une démo, ou produit des posts « compilés » via la fiche d'atomes (Phase 1). |
| Thématique ou titre sans article ni test | À éviter | Phases 0-1 de `SKILL_BLOG_FACTORY.md` d'abord. Mieux : demander à Hari de tester. |

**Règle absolue :** Claude ne remplit jamais une fiche de test à la place de Hari. Une info manquante (verdict, ressenti, coût, volume) devient une question dans la section « À compléter par Hari », et le post garde un repère `[À VALIDER : …]` que le contrôle refuse tant qu'il n'est pas remplacé.

---

## Phase 1 — Fiche d'atomes (seulement si la source est un article)

Fichier : `CONTENT/AAAA-MM-JJ_[permalink]/atomes.md`.

Extraire de la source **uniquement** des éléments qui y figurent, chacun avec son statut et sa source telle que l'article la cite :

```
## Faits chiffrés
- A1 · [fait avec chiffre] · statut: compilé|testé|supposé · source: [comme dans l'article]
## Verdict
## Pièges
## Pépite
## Règle à retenir
## Citation (si l'article en a une)
## Lien
URL : https://reflexi-ai.com/blog/[permalink]/
```

5 à 10 faits chiffrés. Si l'article signale une contradiction entre sources, l'atome la garde. Un chiffre qui n'est pas dans atomes.md n'apparaîtra dans aucun post : le script de contrôle le refuse.

---

## Phase 2 — Fabriques

Pour chaque plateforme demandée, charger sa fabrique et écrire `CONTENT/AAAA-MM-JJ_[permalink]/[plateforme].md` au format attendu par le script (blocs ```post sous un titre `### ID · type`).

Pour une démo : LinkedIn ×1 (démo critiquée), X ×1 post seul + 1 fil si le test a plusieurs étapes. Pour un article : LinkedIn ×2, X ×1 fil + 2 posts seuls. Au plus 1 post contre-hype sur 4.

---

## Phase 2 bis — Visuel

Charger `SKILL_DIRECTEUR_VISUEL.md`. Un visuel par post (ou aucun, si c'est une réflexion). Carrousel ou slide : `carrousel.json` dans le même dossier, rendu avec `node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json linkedin,instagram,x`.

## Phase 2 ter — Édition

Charger `SKILL_EDITEUR.md`. Bloc ```revue sous chaque post (note, critères perdus, accroches alternatives). En dessous de 8/10 : réécrire avant le contrôle.

## Phase 3 — Contrôle (gate QA)

```bash
node scripts/content-qa.mjs CONTENT/AAAA-MM-JJ_[permalink]
```

Le script vérifie : chaque nombre présent dans fiche-test.md ou atomes.md, aucun repère `[À VALIDER` restant, mots bannis, emoji en tête de ligne, longueurs par plateforme, marquage testé / compilé / supposé, liens à la bonne place. Rouge = corriger et relancer. Ne jamais livrer un dossier rouge.

Puis relecture humaine des points que le script ne voit pas (checklist de `SKILL_VOIX_REFLEXIA.md`) : opinion justifiée, solution la plus simple, compétence transmise, accroche qui tient sur un chiffre.

---

## Phase 4 — Sortie

- Dossier `CONTENT/AAAA-MM-JJ_[permalink]/` commité (texte uniquement, pas de publication automatique sur les réseaux à ce stade).
- Une ligne dans `AUTOMATION/production_log.md` : date, source, plateformes, nombre de posts, résultat du contrôle.
- La publication sur les réseaux reste manuelle (copier-coller) tant qu'aucun outil de programmation n'est branché.

> Point d'entrée et aiguillage : `SKILL_CARROUSEL_REFLEXIA.md` (à charger en premier pour tout carrousel Reflex IA).
# SKILL_CONTENT_FACTORY.md — Orchestration de la Content Factory
# Charger pour : produire des posts réseaux à partir d'un article, d'un comparatif, d'une thématique ou d'un titre.
# Charge aussi : SKILL_VOIX_REFLEXIA.md (toujours) + la fabrique de chaque plateforme demandée.

Fabriques disponibles : `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md`, `SKILL_POST_CARROUSEL.md` (Instagram, LinkedIn PDF, Pinterest, TikTok photo, depuis un seul `carrousel.json`). À venir : vidéo TikTok / Reels (motion, temps 2).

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

## Phase 1a — Fiche de position (avant toute rédaction)

Écrire `CONTENT/AAAA-MM-JJ_[sujet]/positions.md` (modèle `CONTENT_FACTORY/MODELE_FICHE_POSITION.md`) : thèse, verdict par outil (ça vaut la peine ?), vrais cas d'usage, vrais red flags, pépites. **On part de la position, les faits de atomes.md l'étayent** (règle de `SKILL_STYLE_ECRITURE.md` §0). Position issue d'un article = « lecture de sources compilées », à faire valider par Hari ; issue d'une fiche de test = « testé ».

---

## Phase 1b — Brief créatif (pour tout carrousel ou vidéo)

Avant d'écrire un `carrousel.json`, charger `SKILL_DIRECTION_ARTISTIQUE.md` : trouver la tension du sujet, choisir l'archétype, le concept d'accroche, la dominante et le fond, écrire les prompts d'image, en s'écartant des 5 derniers carrousels du registre (`CONTENT_FACTORY/carrousel/registre.json`). Le socle (surtitre, stabilo, CTA, marges, mentions) ne change pas ; tout le reste varie avec le sujet.

---

## Phase 2 — Fabriques

Pour chaque plateforme demandée, charger sa fabrique et écrire `CONTENT/AAAA-MM-JJ_[permalink]/[plateforme].md` au format attendu par le script (blocs ```post sous un titre `### ID · type`).

Pour une démo : LinkedIn ×1 (démo critiquée), X ×1 post seul + 1 fil si le test a plusieurs étapes. Pour un article : LinkedIn ×2, X ×1 fil + 2 posts seuls. Au plus 1 post contre-hype sur 4.

---

## Phase 3 — Contrôle (gate QA)

```bash
node scripts/content-qa.mjs CONTENT/AAAA-MM-JJ_[permalink]
```

Le script vérifie aussi le `brief` du carrousel (champs, enchaînement = types des slides, dominante = `hl`, concept et dominante différents des derniers du registre). Le script vérifie : chaque nombre présent dans fiche-test.md ou atomes.md, aucun repère `[À VALIDER` restant, mots bannis, emoji en tête de ligne, longueurs par plateforme, marquage testé / compilé / supposé, liens à la bonne place. Rouge = corriger et relancer. Ne jamais livrer un dossier rouge.

Puis relecture humaine des points que le script ne voit pas (checklist de `SKILL_VOIX_REFLEXIA.md`) : opinion justifiée, solution la plus simple, compétence transmise, accroche qui tient sur un chiffre.

---

## Phase 4 — Sortie

- Dossier `CONTENT/AAAA-MM-JJ_[permalink]/` commité (texte uniquement, pas de publication automatique sur les réseaux à ce stade).
- Une ligne dans `AUTOMATION/production_log.md` : date, source, plateformes, nombre de posts, résultat du contrôle.
- La publication sur les réseaux reste manuelle (copier-coller) tant qu'aucun outil de programmation n'est branché.

# SKILL_CONTENT_FACTORY.md — Orchestration de la Content Factory
# Charger pour : produire des posts réseaux à partir d'un article, d'un comparatif, d'une thématique ou d'un titre.
# Charge aussi : SKILL_VOIX_REFLEXIA.md (toujours) + la fabrique de chaque plateforme demandée.

Fabriques disponibles : `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md`. À venir : Instagram, TikTok, Pinterest.

---

## Entrées

| Entrée | Ce qu'on fait |
|---|---|
| Article ou comparatif publié (`src/content/blog/*.md`) | Phase 1 directement. |
| Thématique ou titre sans article | Phases 0-1 de `SKILL_BLOG_FACTORY.md` d'abord (questions + recherche web). Aucun post sans faits vérifiés. |

---

## Phase 1 — Fiche d'atomes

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

Par défaut, pour une source : LinkedIn ×2, X ×1 fil + 2 posts seuls. Répartition des couches de voix : au plus 1 post contre-hype sur 4.

---

## Phase 3 — Contrôle (gate QA)

```bash
node scripts/content-qa.mjs CONTENT/AAAA-MM-JJ_[permalink]
```

Le script vérifie : chaque nombre présent dans atomes.md, mots bannis, emoji en tête de ligne, longueurs par plateforme, marquage testé / compilé / supposé, liens à la bonne place. Rouge = corriger et relancer. Ne jamais livrer un dossier rouge.

Puis relecture humaine des points que le script ne voit pas (checklist de `SKILL_VOIX_REFLEXIA.md`) : opinion justifiée, solution la plus simple, compétence transmise, accroche qui tient sur un chiffre.

---

## Phase 4 — Sortie

- Dossier `CONTENT/AAAA-MM-JJ_[permalink]/` commité (texte uniquement, pas de publication automatique sur les réseaux à ce stade).
- Une ligne dans `AUTOMATION/production_log.md` : date, source, plateformes, nombre de posts, résultat du contrôle.
- La publication sur les réseaux reste manuelle (copier-coller) tant qu'aucun outil de programmation n'est branché.

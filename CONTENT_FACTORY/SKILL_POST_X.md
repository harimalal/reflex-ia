# SKILL_POST_X.md — Fabrique X
# Charger avec : SKILL_VOIX_REFLEXIA.md + la fiche de test (ou la fiche d'atomes si la source est un article).

Rôle du réseau pour Reflex IA : la démo en version courte. Le résultat, puis le « mais ». Un fil quand le test a plusieurs étapes.

---

## Ce que disent les sources sur le format (relevé le 2026-10-23)

Guides d'outils et de blogs marketing, pas de donnée officielle X :

- Liens externes : diffusion réduite pour un post contenant une URL (estimations de 30 % à 90 % selon les sources, aucune vérifiable). → **Jamais d'URL dans le premier post** ; le lien va dans la dernière réponse du fil.
- Fils : le premier post reçoit la diffusion normale, les suivants moins ; chaque post doit tenir seul.
- Limite de caractères : la limite actuelle d'un compte non Premium n'est confirmée par aucune des sources trouvées. → On s'impose **280 caractères par post**, valable dans tous les cas.

Sources : socialpilot.co/blog/twitter-algorithm · posteverywhere.ai/blog/how-the-x-twitter-algorithm-works · socialspool.com/blog/x-algorithm-2026-reach-factors.

---

## Deux formats

### Post seul
- ≤ 280 caractères : ce que j'ai testé + le résultat + le « mais » (ou un fait compilé + ce qu'il implique, si la source est un article).
- Marquage du statut obligatoire, même court (« compilé de sources »).
- Pas d'URL.

### Fil (4 à 7 posts)
- **Post 1 (accroche)** : le résultat ou la surprise de la démo. Doit tenir seul. Pas d'URL, pas de « 🧵 ».
- **Posts du milieu** : une étape ou un constat du test par post, numérotés `2/`, `3/`…
- **Avant-dernier** : la règle à retenir.
- **Dernier** : portée du test (+ sources et lien vers l'article s'il y en a un).

---

## Règles

- ≤ 280 caractères par post, espaces compris.
- Aucun emoji en tête de ligne, aucun mot banni.
- Pas de hashtag dans un fil ; 0 à 1 dans un post seul.
- Tout nombre vient de la fiche de test ou de la fiche d'atomes.
- Aucun repère `[À VALIDER : …]` à la publication.

## Visuel

Facultatif, mais une démo gagne à montrer son résultat. Pas de document PDF sur X, 4 images au plus par post. Choix et production : `SKILL_DIRECTEUR_VISUEL.md`. Format : PNG 1600 × 900 rendu par `node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json x` (slides marquées `"x": true`, couverture par défaut). Le texte du post doit tenir seul, sans le visuel.

## Format du fichier `x.md`

````
### X-FIL-1 · labo
```post
[post 1]
```
```post
2/ [post 2]
```
### X-1 · contre-hype
```post
[post seul]
```
````

Le script considère chaque bloc ```post comme un post X distinct et lit le premier bloc d'une section `X-FIL` comme l'accroche du fil.

## Checklist

- [ ] Chaque post ≤ 280 caractères et lisible seul.
- [ ] Premier post du fil sans URL ; lien dans le dernier.
- [ ] Statut des chiffres présent dans chaque fil et chaque post seul.
- [ ] `node scripts/content-qa.mjs` vert.

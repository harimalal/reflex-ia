# QA_BOUCLE — contrôle d'un article avant publication

Même principe que la boucle de vérification d'une production visuelle : un contrôle **mécanique** qui ne se discute pas, puis un contrôle **qualitatif** noté, avec un nombre borné de tours de correction.

## 1. Porte mécanique : `check`

```bash
node scripts/blog-engine.mjs check src/content/blog/<fichier>.md
```

Code de sortie 1 s'il y a au moins une erreur. Les erreurs reprennent les règles qui feraient échouer `npm run build` ou que la fabrique interdit sans exception ; les avertissements sont des écarts à justifier.

| Erreur (bloquant) | Avertissement (à justifier) |
|---|---|
| champ obligatoire absent (`title`, `description`, `sujet`, `permalink`, `date`, `format`, `categorie`, `usage`, `outils`…) | titre 61-70 ou < 40 caractères |
| `usage` ou `categorie` hors liste | description hors 145-155 |
| `Guides` sans `format: "guide"` (et inversement) | composant obligatoire absent (15) |
| `sujet` contenant « top » / « meilleur » | < 2 pullquotes |
| permalink non kebab-case | FAQ + JSON-LD absents |
| titre > 70 caractères | < 3 liens internes, < 3 H2 |
| Jaccard ≥ 0,8 avec un autre article (≥ 4 outils) | aucun H2 à intention d'achat |
| `<header>`, H1 dans le corps | CSS inline (`style=""`), bloc `<style>`, scripts en plus |
| | longueur < 4000 mots (cible 5000) ; transitions ou ouvertures interdites |

Calibrage : sur les 130 articles existants, 0 erreur (le build actuel est vert) ; les avertissements pointent surtout les articles les plus anciens (CSS inline, composants manquants). Le moteur ne les réécrit pas.

## 2. Porte qualitative : audit

`BLOG_FACTORY_SKILLS/SKILL_AUDIT_CONTENU.md` : score sur 100, seuil **80**. Tout critère noté bas devient une correction ciblée.

## 3. Boucle

```
rédiger → check
   erreurs ? → corriger → check            (jusqu'à 0 erreur)
   0 erreur → audit
      < 80 ? → corriger les 3 critères les plus bas → check → audit   (3 tours maximum)
      ≥ 80 → validation utilisateur → npm run build → push
```

Après 3 tours sans atteindre 80, on s'arrête et on remonte la cause à l'utilisateur (recherche trop pauvre, mauvais angle, sujet à fusionner) au lieu de réécrire en boucle.

Règles de la boucle :
- Une correction touche ce que le contrôle a signalé, rien d'autre.
- Les chiffres (prix, plans, limites) ne sont jamais ajustés pour passer un seuil : ils viennent de la recherche de Phase 1, ou l'article les marque comme non vérifiés.
- Le build (`npm run build`) tourne **avant** le `git push`, jamais après.

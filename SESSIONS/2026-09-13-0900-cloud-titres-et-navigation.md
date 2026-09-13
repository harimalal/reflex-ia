# Session 2026-09-13 (cloud) — Titres & navigation

**Durée :** 12/09 22h04 → 13/09 09h01 · **18 commits** · 94 fichiers · +969 / −862

Le compte rendu complet, les livrables et le point d'arrêt sont dans
**`PLAYBOOK/2026-09-titres-et-navigation/`** :

| Fichier | Contenu |
|---|---|
| `SESSION_LOG.md` | Compte rendu détaillé, erreurs commises, règles ancrées, point d'arrêt |
| `SLIDES.html` | Deck de session (12 slides) |
| `artifacts/thermometre-titres.html` | Audit d'intention de recherche des 79 titres |
| `artifacts/anatomie-titres.html` | Structures H1/H2 vs littérature CTR + 5 recommandations |
| `artifacts/titres-avant-apres.html` | Les 43 titres réécrits, avant/après |

## En une ligne

Les deux crons étaient à l'arrêt depuis 27 jours, et les pipelines publiaient en
production **avant** de vérifier le build — cause racine des erreurs d'indexation GSC.
Ordre inversé, 4 garde-fous mécaniques ajoutés, navigation refondue en 3 rubriques
avec recherche plein texte, et 43 titres réécrits.

## Point d'arrêt

**Les crons n'ont produit aucun article le 13/09 au matin** alors que les deux Routines
sont créées et actives. C'est le premier point à vérifier à la reprise.

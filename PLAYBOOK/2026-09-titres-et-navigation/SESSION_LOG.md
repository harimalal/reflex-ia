# SESSION LOG — Titres & navigation

**Projet :** Reflex IA · **Session :** 12/09/2026 22h04 → 13/09/2026 09h01 (cloud)
**Branche :** `claude/daily-summary-next-steps-6hsoff` → fusionnée sur `main` à chaque étape
**Volumétrie :** 18 commits · 94 fichiers · +969 / −862 lignes

---

## Point de départ

Session ouverte sur une question simple : « qu'est-ce qui a été fait aujourd'hui et
les prochaines étapes ». Elle a dérivé — utilement — sur trois chantiers imbriqués :
la fiabilité de la publication automatique, la refonte de la navigation, et
l'optimisation de tous les titres du site.

---

## Ce qui a été fait

### 1. Crons relancés et cadence tranchée

Les deux crons étaient à l'arrêt depuis le 17/08. Remis en place en Routines durables :
- **Blog** — 9h06 Paris, 2 articles/jour
- **Comparatif** — 18h Paris, 1 comparatif/jour

Incohérence corrigée au passage : `comparatif_publish_cron_prompt.md` annonçait
« deux fois par jour (18h et 19h) » alors que le CLAUDE.md disait 1/jour.
Cadence retenue : **3 publications/jour**, volontairement modérée pour un site jeune
(risque de classement en *scaled content abuse* au-delà).

### 2. La cause racine des erreurs d'indexation GSC

**Trouvaille la plus importante de la session.** `SKILL_BLOG_FACTORY.md` et le cron
comparatif faisaient `git push` **puis** `npm run build` « pour vérifier ». Les erreurs
partaient donc en production avant d'être détectées — exactement ce qui s'est passé
avec le header dupliqué et les liens `/comparatifs/xxx/` inexistants.

Ordre inversé dans les deux pipelines : **build vert obligatoire avant tout push.**

### 3. Garde-fous mécaniques ajoutés à `check-internal-links.mjs`

Une consigne écrite ne protège pas d'un cron qui publie sans relecture. Quatre contrôles
font désormais échouer le build :

| Contrôle | Déclenche si |
|---|---|
| Liens internes | lien mort ou route inventée (`/comparatifs/xxx/` n'existe pas) |
| Frontmatter | `usage` ou `outils` manquant |
| Longueur de titre | plus de 60 caractères |
| Anti-doublon | deux articles partagent ≥ 80 % de leurs outils (Jaccard) |

### 4. Navigation refondue en 3 rubriques

| Rubrique | Règle | Volume |
|---|---|---|
| **Guides** *(route créée)* | `format: "guide"` | 17 |
| **Outils IA** | `outils` de 1 ou 2 éléments | 34 |
| **Comparatifs** | tout sauf les guides | 60 |

Nouveau champ `usage` à 8 valeurs orientées lecteur, remplaçant le champ `categorie`
qui mélangeait noms de rubriques et types d'outils (9 valeurs dont 3 à un seul article).
Filtres + recherche plein texte sur les 3 pages. « Nos recommandations » supprimé —
l'ancre `/#recommandations` ne menait vers aucune section existante.

### 5. Recherche plein texte

Index inversé généré au build : **334 Ko (107 Ko gzip)** pour les 77 articles, chargé
en lazy au premier clic dans le champ. Pas de librairie.

### 6. Déduplication

2 comparatifs publiés **deux fois** (en `blog_` puis republiés en `compare_` 8 et 10
jours plus tard depuis la même source HTML) : supprimés, redirigés en 301.
3 autres paires suspectées se sont révélées être deux angles légitimes — canoniser
aurait détruit une page utile.

### 7. Titres — 43 réécritures en trois passes

1. **Intention d'achat** (12/09) — 30 titres froids/tièdes retitrés
2. **Différenciation** (13/09) — 5 titres pour que panorama et article long cohabitent
3. **Longueur et CTR** (13/09) — 32 titres ramenés sous 60 caractères, Top N en impair

**Résultat : 77/77 titres dans la fourchette 40-60, 6/6 "Top N" en chiffre impair.**

---

## Erreurs commises et corrigées en cours de route

Elles valent d'être notées, elles sont instructives :

1. **Index de recherche à 2,6 Mo** — chaque permalink répété des milliers de fois.
   Corrigé par des identifiants numériques : 334 Ko.
2. **Recherche cassée sur les mots courants** — « sous-titres » renvoyait 0 résultat
   parce que « sous » avait été écarté comme mot trop fréquent, donc traité comme
   introuvable. Détecté par le test navigateur, pas par le build.
3. **Diagnostic de doublon erroné** — j'ai relayé le rapport d'un agent qui jugeait sur
   la ressemblance des titres sans ouvrir les fichiers. 3 paires sur 5 n'étaient pas des
   doublons. Rattrapé par l'utilisateur. **Leçon : toujours comparer le champ `outils`
   et les sections, jamais les titres seuls.**
4. **Titres allongés puis raccourcis** — la passe « intention d'achat » du 12/09 a fait
   passer les titres hors-limite de 14 à 32 en ajoutant prix et noms d'outils. La passe
   du 13/09 les a tous ramenés dessous. Bilan net positif, chemin non monotone.
5. **Champ `outils` incomplet** — les outils présentés en bloc « pépite » (Durable,
   Relay.app) n'ont pas de `tool-card`, donc l'extraction les avait ratés. Le classement
   en rubrique et l'anti-doublon travaillaient sur des listes incomplètes.

---

## Règles ancrées pour la suite

Dans `CLAUDE.md`, `SKILL_BLOG_FACTORY.md` et `SKILL_COMPARATIF_FACTORY.md` :

- Build vert **avant** push, jamais après
- `format` + `usage` + `outils` obligatoires dans le frontmatter
- Titre = outil(s) + catégorie + déclencheur commercial, **40-60 caractères**
- **Chiffre impair obligatoire** pour un "Top N" — si le compte réel est pair,
  formule `Top [N-1] … + 1 pépite`, jamais retirer ni inventer un outil
- Parenthèse « proof cue », combo avis + prix + alternatives sur les formats "Avis X"
- Au moins un **H2 à intention d'achat** par article
- Une source de comparatif ne se publie qu'**une fois**, quel que soit le préfixe
- Un article long et un guide sur le même thème ne sont pas un doublon tant que les
  jeux d'outils diffèrent

---

## Livrables

| Fichier | Contenu |
|---|---|
| `artifacts/thermometre-titres.html` | Audit d'intention de recherche des 79 titres (froid/tiède/chaud) |
| `artifacts/anatomie-titres.html` | Structures H1/H2 vs littérature CTR, 5 recommandations |
| `artifacts/titres-avant-apres.html` | Les 43 titres réécrits, avant/après avec longueurs |
| `SLIDES.html` | Deck de session |

---

## Point d'arrêt — où reprendre

**RÉSOLU le 13/09 à 11h — les crons tournaient dans un conteneur vide.** Les deux Routines
(`trig_01Am6d3LYPQ1rrvQhrERQ66N` blog, `trig_01ECzvyZ4cpPyVvgn4BZ5Fek` comparatif) se sont
bien déclenchées à l'heure, mais elles ont été créées par un agent via MCP, ce qui les laisse
avec `sources: []` : **le dépôt n'est pas cloné**. Le run blog du 13/09 a duré 70 secondes et
s'est déclaré `SUCCEEDED` — ce statut ne dit que « la session a démarré », jamais « le travail
a été fait ». Les deux Routines sont désormais désactivées ; elles doivent être **recréées
depuis l'interface claude.ai/code avec le dépôt sélectionné**, `create_trigger` n'ayant aucun
paramètre pour attacher un dépôt.

Diagnostic complet, prompts à recopier et méthode de vérification :
`AUTOMATION/CRONS_ROUTINES.md` et `SESSIONS/2026-09-13-1100-cloud-diagnostic-crons.md`.

Autres chantiers ouverts :
- Google Search Console : aucun connecteur n'existe (ni Claude, ni Zapier). L'API
  officielle demande un compte de service Google Cloud. **Décision utilisateur : géré
  via l'extension Chrome, pas d'automatisation.**
- Le template des guides `compare_*` est figé — « Recommandations par profil » dans
  16/17 fichiers, « Red flags » dans 14/17, formulation identique.

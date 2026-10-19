# BLOG_ENGINE — moteur de contenu par sujet

Un sujet (un outil, une catégorie, une tâche) entre ; le moteur sort la **liste des articles à produire**, sans doublon SEO, chacun avec un brief prêt pour BLOG_FACTORY. Il ne remplace pas la fabrique : il décide *quoi* produire et *dans quel ordre*, puis vérifie le résultat. La rédaction reste dans `SKILL_BLOG_FACTORY.md` (phases 0 à 4, validations humaines).

Le moteur reprend l'architecture du système de pub de Dropit (cadrage → catalogue de variantes → plan chiffré → production → boucle de contrôle) mais n'est branché sur rien d'autre : aucun appel réseau, aucune dépendance, aucun lien avec les pubs.

## Les trois entrées

| Type | Exemple de `--sujet` | Variantes produites |
|---|---|---|
| `outil` | `ElevenLabs` | avis · prix (section) · limites (section) · alternatives · duel · tuto · usecase |
| `categorie` | `outils de voix IA` | top · trio · guide_achat · gratuit · pour_profil · fr (conditionnelle) |
| `tache` | `générer un carrousel LinkedIn` (verbe à l'infinitif) | tuto_tache · workflow · usecase_tache · prompts |

Le détail de chaque variante (intention, format, catégorie, règle sur les outils, modèles de titres, slug, H2 d'achat, longueur, garde-fous) est dans `VARIANTES.md`, **généré** depuis `variantes.json` : on modifie le JSON, jamais le Markdown (`node scripts/blog-engine.mjs doc > BLOG_ENGINE/VARIANTES.md`).

## Utilisation

```bash
# 1. Plan (rien n'est écrit sans --write)
node scripts/blog-engine.mjs plan --sujet "ElevenLabs" --type outil
node scripts/blog-engine.mjs plan --sujet "outils de voix IA" --type categorie \
  --usage "Voix & audio" --leaders "ElevenLabs,Murf AI,Play.ht" \
  --peers "ElevenLabs,Murf AI,Play.ht,Resemble AI,Fish Audio,WellSaid,Speechify" --profil "créateur de podcast"
node scripts/blog-engine.mjs plan --sujet "générer un carrousel LinkedIn" --type tache \
  --usage "Rédaction & SEO" --outil Gamma --etapes 6

# 2. Après validation du plan : écrire les briefs
... --write      # → BLOG_ENGINE/briefs/<sujet>/<variante>.json + _plan.md

# 3. Contrôle d'un article
node scripts/blog-engine.mjs check src/content/blog/<fichier>.md
```

Options : `--usage` (une des 8 valeurs ; sinon déduit des articles existants), `--rivals` (outil), `--peers` / `--leaders` (catégorie), `--profil`, `--tache`, `--outil`, `--complement` (« voix IA » après « un outil de » ; déduit sinon), `--usage-court`, `--n`, `--etapes`, `--date`, `--json`.

## Ce que fait `plan`

1. Repère les articles existants qui couvrent déjà le sujet (outil dans `outils`, ou mots du sujet dans titre/tags) et estime la variante de chacun. Statut `existant (estimé)` : à confirmer en ouvrant l'article.
2. Applique les règles de la fabrique : prix et limites sont des **sections** de l'avis par défaut (pas d'articles séparés qui se cannibalisent) ; « alternatives » exige au moins 2 concurrents réellement évalués ; Top N impair (`Top N-1 … + 1 pépite`) ; jamais deux variantes de même famille d'affilée dans l'ordre de publication.
3. Calcule les titres candidats (cible 40-60, plafond 70, triés du meilleur au pire), le permalink unique, la catégorie (`Comparatifs` pour les panoramas, `Outils IA` pour 1-2 outils, etc.) et le jeu d'outils attendu. Alerte si un jeu d'outils prévu aurait un Jaccard ≥ 0,8 avec un article existant (le build échouerait).
4. Suggère les liens internes vers les articles déjà publiés et liste les dérivés (post LinkedIn, thread X, brief visuel) avec leurs templates dans `AGENT/templates/`.

Les champs `[profil]`, `[tache]`, `[D]`… non renseignés restent entre crochets : c'est volontaire, ils signalent une décision à prendre, pas un oubli du script.

## Pipeline complet

| Phase | Quoi | Qui valide |
|---|---|---|
| −1 | `plan` : variantes à produire, ordre, titres | Utilisateur |
| 0 | Questions mining (SKILL_BLOG_FACTORY) | Utilisateur |
| 1 | Recherche web réelle : prix, limites, concurrents vérifiés sur les pages officielles | Utilisateur |
| 2 | Rédaction à partir du brief JSON | Utilisateur |
| 3 | `check` puis audit (`QA_BOUCLE.md`), score ≥ 80/100 | Utilisateur |
| 4 | `npm run build` vert avant tout `git push` | Automatique |

Aucune phase ne se saute. Le brief JSON ne contient aucun fait de marché : prix, plans et limites viennent de la Phase 1, jamais du plan.

## Garde-fous

- Un titre n'est figé qu'après vérification de l'intention de recherche réelle (autocomplete, PAA) ; ne jamais empiler `OutilA + OutilB`.
- Pas d'article « alternatives » ou « duel » sans concurrents réellement évalués dans le champ `outils`.
- Pas de variante `fr` sans preuve qu'elle se cherche et qu'elle a un contenu distinct.
- Un sujet déjà couvert : compléter ou mettre à jour l'article existant avant d'en créer un second.
- Le moteur ne publie rien : pas de commit d'article, pas de push sur `main`.

## Fichiers

- `variantes.json` — source de vérité (règles, composants obligatoires, variantes, dérivés, pipeline)
- `VARIANTES.md` — généré
- `briefs/` — briefs d'exemple (un jeu d'outil : `elevenlabs/`) ; les briefs réels vivent ici une fois validés
- `QA_BOUCLE.md` — boucle de contrôle
- `../scripts/blog-engine.mjs` — `plan`, `check`, `doc`

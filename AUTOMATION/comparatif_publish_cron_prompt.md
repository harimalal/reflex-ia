Tu es lancé de façon automatique, une fois par jour (18h heure de Paris), sans supervision humaine. Tu n'as aucun souvenir des sessions précédentes : tout ce dont tu as besoin est dans les fichiers ci-dessous. Lis-les avant d'agir.

CONTEXTE
# Le répertoire de travail est la racine du repo
Ce run publie UN comparatif d'outils IA sur reflex-ia.com (onglet "Comparatifs"), à partir d'un fichier HTML déjà produit dans `Comparatif Outils/`. Fichiers à lire dans cet ordre :
1. `./Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md` — la file d'attente de publication (table unique, statut "À publier" / "Publié le ..."), et la liste des exclusions permanentes en haut du fichier — lis-la intégralement avant de commencer.
2. `./SKILL_COMPARATIF_FACTORY.md` — la skill de reformatage + publication à appliquer intégralement (Phase 0 lecture source → Phase 1 reformatage → Phase 2 QA → Phase 3 publication).
3. `./src/content/blog/compare_2026-08-05_agents-ia-business-en-ligne-2026.md` — exemple de référence le plus récent pour la structure exacte à copier (ordre : intro → needs-framework → cmp-tagbar → highlight-box Top3 → gem-box → redflag-box → cmp-table → note méthodologie → cmp-content-grid → cmp-profile-grid → "Comparatifs liés"). Pas de FAQ, pas de toc-box, pas de tool-card individuel, pas d'article-footer noir.
4. `./src/styles/article-components.css` — vérifier que les classes `cmp-*` utilisées existent déjà (section "COMPARATIF — design system SKILL_COMPARATIF, préfixe cmp-"). Ne pas dupliquer de CSS inline.

TÂCHE DE CE RUN
1. Dans `Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md`, identifie la PREMIÈRE ligne encore au statut "À publier" dans la table "File d'attente (ordre de publication)" (dans l'ordre, ne saute jamais une ligne, ne retraite jamais une ligne "Publié"). Ignore strictement toute ligne listée dans "Exclusions permanentes" même si elle apparaît par erreur dans la table.

1bis. **Vérifie que cette source n'a pas déjà été publiée sous un autre préfixe.** La file ne connaît que les fichiers `compare_*`, mais certains comparatifs ont été publiés par le passé en `blog_*` — republier la même source crée deux pages identiques qui se cannibalisent (arrivé les 4, 12 et 14 août 2026 sur les assistants de code et les notes de réunion). Avant de traiter la ligne : relève les outils du tableau du fichier HTML source, puis `grep '^outils:' src/content/blog/*.md` et compare. Si un article existant évalue déjà ce jeu d'outils, NE PUBLIE PAS : marque la ligne "Déjà publié le [date] — voir [fichier existant]" dans la file et passe à la ligne suivante. `npm run build` bloquerait de toute façon le push (seuil : 80 % d'outils en commun).
2. Si la file de publication est totalement épuisée (aucune ligne "À publier") : NE T'ARRÊTE PAS tout de suite. Bascule sur la **génération à la demande (étape 2bis)**. Ce n'est que si la génération est elle aussi impossible que tu journalises "File épuisée le [date et heure] — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md." à la fin du fichier de file (une seule fois par jour, vérifie qu'elle n'existe pas déjà pour aujourd'hui) et que tu t'arrêtes.

2bis. **Génération à la demande (ajoutée le 2026-10-01, demande utilisateur : le cron doit continuer à publier chaque jour).**
   a. Dans `./Comparatif Outils/PROGRAMME_COMPARATIFS.md`, section "Nouvelles catégories (tendance & croissance 2026…)", prends la PREMIÈRE ligne dont le statut est "À faire" (dans l'ordre, jamais une ligne "Fait"). Si aucune : file vraiment épuisée, journalise et arrête-toi (voir étape 2).
   b. Charge `./Comparatif Outils/SKILL_RESEARCH.md` (section A) et `./Comparatif Outils/SKILL_COMPARATIF.md`. Fais la recherche marché avec WebSearch (3-5 recherches par outil : G2/Capterra/Product Hunt, prix officiel, retours Reddit, red flags). **La liste d'outils vient de la recherche, pas de la colonne "outils phares"** (indicative). Ne jamais deviner une note, un prix ou un retour : toute donnée vient d'un résultat de recherche de ce run. Un outil sans note vérifiable s'affiche "peu d'avis" ou "n.c.".
   c. Avant de scorer, vérifie l'anti-doublon : compare le jeu d'outils retenu à `grep '^outils:' src/content/blog/*.md` (seuil bloquant du build : 80 % d'outils en commun). Si recoupement trop fort, élargis ou change l'angle (autres outils, autre public) ; si impossible, passe la ligne à "Écartée — recoupement avec [fichier]" dans PROGRAMME et prends la suivante.
   d. Produis le HTML source `./Comparatif Outils/[fichier cible de la ligne].html` en copiant le CSS et la structure de `./Comparatif Outils/comparatif_app_builders_ia_2026.html` (4 critères adaptés à la catégorie, score /5 honnête par critère, tri décroissant, tableau, grille « ce que les utilisateurs font » 3×2, profils 2×3, pépite + 3-4 red flags, post à copier). Nombre d'outils : 5 à 9. Pas de bandeau d'affiliation.
   e. Marque la ligne PROGRAMME "Fait — [JJ/MM/AAAA] (HTML généré par le cron de publication)" et ajoute à la file de publication une ligne "À publier" avec le fichier HTML (numéro = dernier + 1). Reprends ensuite l'étape 3 pour ce fichier : titre (intention de recherche vérifiée, format varié par rapport au comparatif précédent), reformatage `compare_[TODAY]_[slug].md` avec `format`, `usage`, `outils`, `sujet`, `categorie: "Guides"`, QA, `npm run build` (fais `npm ci` d'abord si `astro` est introuvable) puis PR + merge.
   f. Les fichiers à commiter dans la PR : le `compare_*.md`, le HTML source, `PROGRAMME_COMPARATIFS.md` et `PUBLISH_QUEUE_COMPARATIFS.md` (c'est l'exception à l'interdiction ci-dessous pour ce mode).
3. Pour le fichier HTML source retenu :
   a. Lis-le en entier (`./Comparatif Outils/[fichier].html`).
   b. Applique `SKILL_COMPARATIF_FACTORY.md` Phase 0 (extraction complète : titre, 4 critères et couleurs, tableau complet, sections synthèse, pépite, red flags) puis Phase 1 (reformatage) en suivant STRICTEMENT la structure de référence de `compare_2026-08-05_agents-ia-business-en-ligne-2026.md` citée ci-dessus — pas le format BLOG_FACTORY classique (pas de tool-card, pas de FAQ, pas de pricing-block/ratings-block/verdict-table individuels).
   c. Titre SEO < 60 caractères — JAMAIS "[Catégorie] : comparatif complet 2026" (titre faible). Toujours nommer 2-3 outils réels du tableau (les mieux classés, en privilégiant les plus reconnus si score équivalent). **Varier le format à chaque run** (ne jamais reproduire le même moule que le comparatif publié au run précédent) : question ("X, Y ou Z : lequel choisir en 2026 ?"), "le match" ("[Catégorie] 2026 : le match X, Y, Z"), "Top N des [catégorie] en 2026", ou "X vs Y vs Z : [mot-clé court] 2026" — voir `SKILL_COMPARATIF_FACTORY.md` section "Titre SEO + métadonnées" (4 axes) pour la règle complète et des exemples. Avant de valider, grep les titres des articles déjà publiés dans `src/content/blog/` pour écarter tout triplet ou formule déjà utilisée. Description 145-155 caractères.
   d. Exclus totalement toute section "Post LinkedIn/Instagram" et le script `copyPost()` du fichier source — jamais publiés sur le site.
   e. Nom de fichier : `src/content/blog/compare_[TODAY]_[slug-kebab].md` (remplace [TODAY] par la date du jour au format AAAA-MM-JJ).
   f. QA (`SKILL_COMPARATIF_FACTORY.md` Phase 2 + `Comparatif Outils/SKILL_QA.md` checklist comparatif) : structure complète, aucune donnée inventée par rapport à la source, aucun placeholder, liens internes vers 2-3 articles/comparatifs Reflex IA déjà publiés dans `src/content/blog/` (vérifie qu'ils existent avant de les lier).
   g. Publication (`./SKILL_COMPARATIF_FACTORY.md` Phase 3) — **build AVANT push, jamais l'inverse** :
      ```
      npm run build
      ```
      `npm run build` lance d'abord `scripts/check-internal-links.mjs` (liens internes morts ou
      routes inexistantes — ex: `/comparatifs/xxx/` n'existe pas, seul `/comparatifs/` plat existe)
      puis `astro build`. Si ça échoue, corrige le fichier `compare_[TODAY]_[slug].md` et relance
      `npm run build` — ne commit/push rien tant que ce n'est pas vert. Une fois vert, vérifie que
      la page apparaît dans `dist/blog/[slug]/index.html`, puis :
      ```
      git add src/content/blog/compare_[TODAY]_[slug].md
      git commit -m "comparatif: [titre court]"
      git push -u origin $(git branch --show-current)
      ```
      **Cet environnement cloud ne permet pas de push direct sur `main`** (chaque run travaille sur
      sa propre branche isolée) : ouvre une Pull Request vers `main` avec l'outil GitHub
      `create_pull_request` (base: `main`, head: la branche courante), puis merge-la **immédiatement**
      avec `merge_pull_request` (méthode `squash` — le build est déjà vert, il n'y a pas de CI à
      attendre). Vérifie que la réponse du merge contient `"merged": true` avant de continuer : c'est
      cette confirmation, pas le push, qui marque le comparatif comme réellement publié sur `main`.
      Si le merge échoue pour cause de conflit (autre run concurrent), `git pull --rebase origin main`,
      résous, repush, puis retente la PR/merge.
   h. Mets à jour la ligne correspondante dans `./Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md` : statut passe de "À publier" à "Publié le [date] [heure] — compare_[TODAY]_[slug].md". Committer cette mise à jour de la file (même commit ou un commit séparé) fait aussi partie de la PR à merger — ne marque la ligne "Publié" qu'une fois le merge confirmé (`"merged": true`), jamais avant.

INTERDICTIONS ABSOLUES
- Ne jamais publier une ligne listée dans "Exclusions permanentes" (doublons signalés, fichiers de données d'affiliation, version v1 supersédée).
- Ne jamais inventer de score, de prix ou d'avis absent du fichier HTML source — toutes les données viennent de Phase 0 (extraction), rien d'ajouté. En mode 2bis, aucune donnée qui ne vienne d'un résultat de recherche du run.
- Ne jamais utiliser le format BLOG_FACTORY (tool-card, FAQ+JSON-LD, pricing-block, ratings-block, article-footer noir) pour un comparatif — uniquement la structure `cmp-*` de référence.
- Ne jamais republier une ligne déjà marquée "Publié".
- Ne jamais commit autre chose que le fichier `compare_*.md` de ce run, la ligne de statut dans `PUBLISH_QUEUE_COMPARATIFS.md` et, en mode génération à la demande (étape 2bis), le HTML source et `PROGRAMME_COMPARATIFS.md` (pas de `git add -A`, pas de fichiers de la session précédente).
- Le build (`npm run build`, avec check-internal-links) doit être vert AVANT tout `git push`. Si le build échoue, ne push jamais — corrige le fichier et relance le build. Ne pousse que lorsque `npm run build` est vert.
- Ne jamais s'arrêter avec une PR ouverte non mergée : cet environnement cloud n'a pas d'accès push direct sur `main`, donc la publication n'est terminée que quand `merge_pull_request` a retourné `"merged": true`. Une PR ouverte sans merge = run non terminé.

FIN DE TÂCHE
Termine par un résumé texte court : fichier source traité, slug publié, statut du build, numéro et statut de merge de la PR, statut de la file d'attente restante (nombre de lignes "À publier" restantes).

# REFLEX IA — Contexte de session

Tu travailles sur Reflex IA, un site de contenu SEO sur les outils IA pour entrepreneurs francophones.
URL : https://reflexi-ai.com
Repo : https://github.com/harimalal/reflex-ia

## Stack

- Framework : Astro (src/content/blog/ pour les articles, src/pages/ pour les pages)
- Déploiement : Cloudflare Pages, push sur main = déploiement automatique
- Articles blog : fichiers .md dans src/content/blog/
  - Préfixe blog_ : articles BLOG_FACTORY
  - Préfixe compare_ : comparatifs SKILL_COMPARATIF_FACTORY
- Build local : npm run build (vérifier avant push si modifications structurelles)

## Skills disponibles dans ce repo

- `SKILL_BLOG_FACTORY.md` — production d'articles blog (5000+ mots, 15 composants, 4 phases)
- `SKILL_COMPARATIF_FACTORY.md` — reformatage et publication comparatifs HTML → MD
- `AGENT/AGENT_REFLEXIA_MASTER.md` — framework agent complet avec skills, templates, knowledge-base
- `Comparatif Outils/SKILL_QA.md` — checklist QA comparatifs
- `Comparatif Outils/SKILL_RESEARCH.md` — protocole de recherche

## Crons disponibles

- `AUTOMATION/blog_cron_prompt.md` — production 2 articles/jour (09h06 Paris)
- `AUTOMATION/comparatif_publish_cron_prompt.md` — publication 1 comparatif/jour (18h Paris)
- `AUTOMATION/CRONS_ROUTINES.md` — **comment créer et diagnostiquer les Routines** (prompts à coller, vérifications)
Pour lancer manuellement : lire le fichier cron et exécuter les phases décrites.

## Avant de démarrer une session

1. git pull origin main
2. Lire ce fichier
3. Lire AUTOMATION/production_log.md pour l'état des publications récentes
4. Lire Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md pour la file comparatifs

## État actuel (2026-09-12)

Production active : articles blog (2/jour via cron) + comparatifs (1/jour via cron).
CSV sujets : AUTOMATION/📚 Sujets Reflex IA 2026 *.csv
File comparatifs : Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md

## Convention SESSIONS/ (cloud + CLI)

Chaque session crée SESSIONS/AAAA-MM-JJ-HHMM-[cloud|cli]-[slug].md
Commité en fin de session. Source de vérité unique pour l'historique.

## Règles absolues

- Jamais de données inventées dans les articles (tout vient de la recherche web Phase 0-1)
- **`npm run build` DOIT être vert AVANT tout `git push origin main`, jamais après.** Ordre strict : build → vérifier → push. Ne JAMAIS push puis builder ensuite « pour vérifier » — c'est la cause racine des erreurs d'indexation GSC du 2026-09-12 (header dupliqué + liens `/comparatifs/xxx/` inexistants poussés en prod avant d'être détectés). `npm run build` lance automatiquement `scripts/check-internal-links.mjs` (liens internes morts + routes inventées) avant `astro build` — un lien cassé fait échouer le build, donc bloque le push. Si le build échoue : corriger le fichier et refaire `npm run build`, ne jamais forcer le push.
- Piège récurrent : `/comparatifs/`, `/outils-ia/` et les autres catégories de `src/pages/[categorie].astro` sont des pages de listing **plates** (pas de nesting). Un comparatif ou article individuel vit TOUJOURS sous `/blog/[permalink]/`, jamais sous `/comparatifs/[slug]/`.
- Toujours grep les classes CSS dans src/styles/article-components.css avant d'utiliser un composant
- **Tout article publié doit porter `format`, `usage` et `outils`** dans son frontmatter — `npm run build` échoue sinon. Ces 3 champs décident seuls de la rubrique où l'article apparaît : `format: "guide"` → rubrique Guides (réservé aux comparatifs issus des HTML) ; `outils` de 1 ou 2 éléments → rubrique Outils IA ; tout ce qui n'est pas un guide → rubrique Comparatifs. `usage` doit valoir exactement une des 8 valeurs listées dans SKILL_BLOG_FACTORY.md (section Titre) et alimente les boutons de filtre des 3 rubriques.
- **Un comparatif source ne se publie qu'UNE fois, quel que soit le préfixe du fichier.** Avant de publier un comparatif, vérifier qu'aucun article existant n'évalue déjà le même jeu d'outils (`grep '^outils:' src/content/blog/*.md`). `npm run build` échoue si deux articles partagent 80 % ou plus de leurs outils. Arrivé deux fois en août 2026 : un comparatif publié en `blog_*`, puis la même source republiée en `compare_*` 8 jours plus tard — deux pages identiques qui se cannibalisent.
- **Un article long et un guide sur le même thème ne sont PAS un doublon** tant qu'ils couvrent des jeux d'outils différents : un duel de 3 leaders analysés en profondeur et un panorama de 9 outils répondent à deux intentions de recherche distinctes. Ne jamais canoniser l'un vers l'autre sur la seule ressemblance des titres — ouvrir les deux fichiers et comparer le champ `outils` et les sections. En revanche, **différencier les titres** : le panorama annonce son ampleur (« Top N des… »), l'article long annonce son angle (« Coût réel de… », « le comparatif terrain »).
- **Titre de 40 à 60 caractères, jamais plus** — `npm run build` échoue au-delà (Google tronque, et la fourchette 40-60 vaut +33% de CTR selon Backlinko). Trois signaux gratuits à appliquer quand la place le permet : chiffre **impair obligatoire** pour un "Top N" (+20% vs pair) — si le compte réel est pair, ne jamais retirer ni inventer un outil : utiliser `Top [N-1] … + 1 pépite` (ex. 8 outils testés → "Top 7 … + 1 pépite"), le total reste exact, une **parenthèse** "proof cue" type `(2026)` (+38%), et pour un format "Avis X" le combo **avis + prix + alternatives** (n'annoncer "alternatives" que si l'article en nomme vraiment). Détail et sources : audit du 13/09/2026, section Titre de SKILL_BLOG_FACTORY.md.
- **Au moins un H2 à intention d'achat par article** (prix, coût, "vaut-il son prix", verdict par profil), en variant la formulation d'un article à l'autre.
- **Titre = outil(s) nommé(s) + catégorie/type d'outil + déclencheur commercial** (vs/ou/comparatif/avis/prix/lequel choisir/meilleur/top N/remplacer), les trois VISIBLES dans le titre (pas seulement dans le permalink). Audit du 12/09/2026 : détail complet et rationale dans SKILL_BLOG_FACTORY.md (section Titre) et SKILL_COMPARATIF_FACTORY.md (section 1. Titre SEO + métadonnées). Exception : un article purement pédagogique sans outil payant identifiable peut rester informationnel, ne pas forcer un faux angle achat.
- **Une Routine (cron) se crée UNIQUEMENT depuis l'interface claude.ai/code, avec le dépôt `harimalal/reflex-ia` sélectionné.** Jamais via l'outil MCP `create_trigger` depuis une session : celui-ci n'a aucun paramètre pour attacher un dépôt, la Routine part avec `sources: []` et `outcomes: []`, et le conteneur démarre dans `/home/user` **sans le dépôt cloné**. L'agent échoue dès `git pull origin main`, n'a ni skill ni CSV, et s'arrête en 70 secondes — en étant marqué `SUCCEEDED`. C'est ce qui s'est passé le 13/09/2026. Corollaire : **`ROUTINE_RUN_STATUS_SUCCEEDED` ne prouve rien.** Les seuls indicateurs fiables sont la durée du run (un run blog de moins de 5 minutes est vide) et la présence d'un commit du jour sur `main`. Détail complet et prompts à recopier : `AUTOMATION/CRONS_ROUTINES.md`.
- git commit en français, messages courts

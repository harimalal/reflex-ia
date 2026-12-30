# REFLEX IA — Contexte de session

Tu travailles sur Reflex IA, un site de contenu SEO sur les outils IA pour entrepreneurs francophones.
URL : https://reflex-ia.com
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
- `CONTENT_FACTORY/SKILL_CONTENT_FACTORY.md` — posts réseaux depuis un article (fiche d'atomes → fabriques `SKILL_POST_LINKEDIN.md`, `SKILL_POST_X.md`, `SKILL_POST_CARROUSEL.md` (rendu `node scripts/render-carousel.mjs`) → contrôle `node scripts/content-qa.mjs CONTENT/[dossier]`, qui doit être vert) ; sorties dans `CONTENT/`
- `CONTENT_FACTORY/SKILL_CAROUSEL_FACTORY_V3.md` — **processus carrousel à suivre depuis le 27/10/2026** : slides entières générées par `gpt-image-2.5-sunburst` via ElevenLabs (≈ 0,051 € la slide), contrôle visuel slide par slide, logos réels collés par chroma-key (`scripts/carousel-compose.py`) ; journal `CONTENT_FACTORY/carrousel/LOG_CARROUSELS_IA.md`, étude des modèles `CONTENT_FACTORY/carrousel/ETUDE_MODELES_IMAGE.md`, visuels de référence de Hari `CONTENT_FACTORY/carrousel/references/`
- `CONTENT_FACTORY/SKILL_CAROUSEL_FACTORY_V2.md` — ancien processus (HTML + images sans texte), gardé pour la fiche de faits, la position et le registre (fusion du skill de Hari v1.1 et du système du repo : texte en HTML, images générées sans texte via `scripts/gen-art.mjs`, 12 types de slide, contrôle anti-structure répétée)
- `CONTENT_FACTORY/SKILL_DIRECTION_ARTISTIQUE.md` — brief créatif des carrousels (archétype, concept d'accroche, dominante, prompts d'image, registre anti-répétition `CONTENT_FACTORY/carrousel/registre.json`), à écrire AVANT les slides
- `CONTENT_FACTORY/SKILL_STYLE_ECRITURE.md` — style d'écriture des posts (squelette hook·preuve·mais·règle·limite, sept accroches, émotion sans caricature, grille de relecture) ; `CONTENT_FACTORY/RECHERCHE_POSTS/` — protocole d'analyse des posts qui ont le mieux marché chez les créateurs retenus
- `.claude/skills/video-agentique/` — reels Instagram : choisit le modèle vidéo selon le sujet ; `.claude/skills/video-papier/` = style « papier découpé », un parmi d’autres, jamais par défaut (intrigue, objets sur jambes, reels n°50 à 54)
- `.claude/skills/video-styles/` — **les 7 styles animés gardés par Hari (30/12/2026)** : typographie, widgets, boucle, collage, dessin, verre, données ; moteur, table de choix, un film complet par style (n°97 à 103)
- `.claude/skills/presentateur-reflexia/` — **présentateur animé validé par Hari (28/12/2026), à mettre sur toutes les nouvelles vidéos** : titres au-dessus de y = 1230 ; sous-titres posés par ce skill, en bas devant lui, une ligne, fond noir
- `.claude/skills/reel-factory/` — **REEL FACTORY : point d'entrée de toute vidéo (Hari, 29/12/2026)**, même fonctionnement que la Blog Factory : phases, portes bloquantes, note sur 100, révisions, sans intervention ; choisit angle, structure, style et format par sujet. Lancement : `AUTOMATION/reel_cron_prompt.md`. Remplace la validation des planches par Hari ; la publication reste soumise à son accord
- `CONTENT/REELS_COMMUN/PILIERS_ET_STYLES.md` — **piliers, styles et présentateur des reels, validés par Hari : à lire avant tout reel** ; **fonds colorés interdits (29/12/2026)**, toujours le premier fond clair Reflex IA, un format différent par vidéo
- `.claude/skills/script-ami/` — **texte parlé de toute vidéo** : comme à un ami, compréhensible les yeux fermés, structure de rétention, contrôle `controle-script.py`, dix scripts de référence (n°50 à 59)
- `CONTENT_FACTORY/SKILL_VOIX_REFLEXIA.md` — voix de marque (le bâtisseur qui prouve), à charger pour tout contenu publié ; plan et analyse dans `CONTENT_FACTORY/`
- `PLAYBOOK/README.md` — **playbooks vidéo (28/12/2026)** : styles et formats (toutes les vidéos et planches), créer une planche, skills, légendes/couvertures/sous-titres, images et présentateur ; à compléter après chaque lot dans `PLAYBOOK/_atelier/contenu/`, puis `python3 PLAYBOOK/_atelier/generer.py`
- `PLAYBOOK/2026-11-seo-indexation-gsc/PLAYBOOK.md` — **procédure d'indexation Search Console à suivre** : audit du code avant de croire le rapport, 5 correctifs (slash final, filtres `#f=`, index de recherche stable, redirections sans chaîne, maillage ciblé), mesures avant/après, test sur la preview Cloudflare, pièges ; journal `SESSION_LOG.md` dans le même dossier

## Crons disponibles

- `AUTOMATION/blog_cron_prompt.md` — production 2 articles/jour
- `AUTOMATION/comparatif_publish_cron_prompt.md` — publication 1 comparatif/jour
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
- **L'intention de recherche réelle prime sur toute règle de style du titre (corrigé le 13/09/2026, audit "titres vs intention").** Avant de figer un titre, vérifier (autocomplete Google, PAA, `Comparatif Outils/SKILL_RESEARCH.md`) que quelqu'un tape vraiment cette phrase — une formule qui coche outil+catégorie+déclencheur mais que personne ne cherche ne vaut pas mieux qu'un titre informationnel. Un artifice à ne plus reproduire, trouvé dans les titres publiés : le "stack" inventé en `ToolA + ToolB` ("Make + Claude : relance commerciale, prix et méthode", "Semrush + Make : reporting SEO automatisé"…) — personne ne tape deux marques accolées par "+", on tape la tâche ou un seul outil + la tâche. Le chiffre impair des "Top N" (`Top [N-1] … + 1 pépite`) n'est PAS concerné par cette règle : retour utilisateur du 13/09/2026, voir juste ci-dessous — il reste la norme.
- **Titre 40-60 caractères = la cible, pas le plafond.** Le plafond dur (`npm run build`, `scripts/check-internal-links.mjs`) est désormais à **70** caractères — au-delà Google tronque trop pour que ça vaille le coup. Entre 61 et 70 le build avertit sans bloquer : c'est le signal pour vérifier que le dépassement sert une intention réelle (ex. "guide complet" plutôt que "guide" tronqué) et n'est pas juste laissé filer. **Chiffre de listicle "Top N" : l'impair reste la règle par défaut (corrigé le 13/09/2026, retour utilisateur — revient sur la tentative "coller au volume réel" du même jour)** — un chiffre impair fait +20% de CTR (Backlinko) même quand le compte réel est pair : garder le format `Top [N-1] … + 1 pépite` (ex. 8 outils testés → "Top 7 … + 1 pépite"), la pépite étant réellement l'un des outils testés, présenté à part plutôt que dans le classement numéroté — ce n'est pas une donnée inventée, juste une mise en forme différente d'un total exact. Ne jamais retirer un outil réellement testé pour forcer la parité inverse. Parenthèse "proof cue" type `(2026)` (+38% CTR) et, pour un "Avis X", le combo avis + prix + alternatives : à garder même si ça pousse au-delà de 60, tant que ça reste sous 70 et que ça porte une intention réelle. Détail : section Titre de SKILL_BLOG_FACTORY.md et SKILL_COMPARATIF_FACTORY.md.
- **Au moins un H2 à intention d'achat par article** (prix, coût, "vaut-il son prix", verdict par profil), en variant la formulation d'un article à l'autre.
- **Titre = outil(s) nommé(s) + catégorie/type d'outil + déclencheur** (achat : vs/ou/comparatif/avis/prix/lequel choisir/meilleur/top N/remplacer — ou informationnel légitime si c'est la tâche elle-même qu'on cherche), les ingrédients pertinents VISIBLES dans le titre (pas seulement dans le permalink) — mais aucun des trois ne doit être forcé au point de produire une phrase que personne ne tape (voir règle d'intention ci-dessus). Audit du 12/09/2026 : détail complet et rationale dans SKILL_BLOG_FACTORY.md (section Titre) et SKILL_COMPARATIF_FACTORY.md (section 1. Titre SEO + métadonnées). Exception : un article purement pédagogique sans outil payant identifiable peut rester informationnel, ne pas forcer un faux angle achat.
- **Champ `categorie` : 9 valeurs exactes, jamais une variante (corrigé le 15/09/2026, audit navigation).** `Outils IA` · `Comparatifs` · `Guides` (réservé aux `format: "guide"`) · `Automatisation` · `Agents IA` · `Vendre` · `Productivité` · `Création de contenu` · `Création de sites` · `Systèmes IA` · `Rédaction`. Le fil d'Ariane sur la page article dérive son lien de cette valeur (minuscules + tirets) — une variante ("Automatisations", "Cas d'usage", "Stratégie"…) pointe vers une page qui n'existe pas. Détail dans SKILL_BLOG_FACTORY.md.
- **Champ `sujet` obligatoire — le bandeau en haut de chaque article (ajouté le 15/09/2026, retour utilisateur ; étendu le 15/09/2026 à TOUS les articles après audit).** 2-4 mots concrets ("Tunnels de vente IA", "Clonage vocal IA"), jamais "Top N"/"meilleur(s)" ni un fragment brut du titre. Sans ce champ, l'ancien système reprend les 2 premiers mots du titre — vague et répétitif d'un article à l'autre. S'applique à TOUT article publié, guide ou non : la 1ère passe ne l'avait renseigné que sur les 18 guides, laissant 67 articles classiques sur le fallback vague ("Visuels Réseaux", "N8n Openai"…) — corrigé le même jour. Avant de publier, vérifier qu'aucun fichier n'a été oublié : `grep -L '^sujet:' src/content/blog/*.md` doit être vide. Détail dans SKILL_BLOG_FACTORY.md.
- git commit en français, messages courts

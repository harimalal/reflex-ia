Tu es Claude Code. Tu dois produire 2 articles de blog pour Reflex IA selon le process BLOG_FACTORY complet.

**PRIORITÉ ABSOLUE :** Charge `./SKILL_BLOG_FACTORY.md` et exécute PHASES 0-4 complètement (autonome, zéro intervention).

Exécute une première fois pour l'article 1, puis recommence intégralement pour l'article 2 (prochain "À faire" dans le CSV après l'article 1).
Ne t'arrête pas tant que les 2 articles n'ont pas été mergés sur main (PR ouverte + `merge_pull_request` confirmé `"merged": true` — voir étape 7.5, cet environnement cloud n'a pas d'accès push direct sur `main`).
Date du jour : {TODAY}

---

## SKILL_BLOG_FACTORY — PHASES 0-4 (AUTONOME)

Charge et exécute `./SKILL_BLOG_FACTORY.md` :

- **PHASE 0 :** Questions mining (PAA + Reddit + angles manqués)
- **PHASE 1 :** Recherche web réelle (WebSearch G2/Capterra/Reddit/pricing)
- **PHASE 2 :** Rédaction 5000+ mots (15 composants obligatoires + SVG synthèse si comparatif/workflow/modèle, données Phase 1 uniquement) — voir composant 16 SKILL_BLOG_FACTORY
- **PHASE 3 :** Audit scoring (>= 80/100, corriger si < 80)
- **PHASE 4 :** Publication (git add + build Astro + vérification)

**Résultat de PHASE 4 :** Article .md dans `./src/content/blog/blog_{TODAY}_[slug].md`

→ Continue directement aux étapes 6-7 ci-dessous (post-production).

---

## ÉTAPE 2 — SÉLECTION DE L'ARTICLE (avant SKILL)

Lis le CSV :
./AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv

### Priorité à la liste d'outils prioritaires validée (pas une supposition — décidée explicitement)

**Liste d'outils prioritaires (dans cet ordre) :** Notion AI, Copy.ai, Writesonic, Jasper, Taskade, Clay, n8n, Zapier, Make, Semrush.

Cette liste prime sur le score brut du tableau d'affiliation complet (`TABLEAU_OUTILS_AFFILIATION_MAJ.md`, toujours utile en référence secondaire pour les commissions et pour compléter le pipeline une fois cette liste épuisée). Note que Make est inclus malgré son score plus bas dans le tableau (74, Tier 3) — priorité business assumée, pas un oubli.

ChatGPT, Claude et Gemini n'ont AUCUN programme d'affiliation — ne jamais les traiter comme un outil prioritaire pour cette raison (ils peuvent apparaître en support/contexte dans un article, mais ne justifient jamais À EUX SEULS la sélection d'un sujet).

Classe chaque ligne "À faire" du CSV en 3 niveaux :

**Niveau 1 — Un des 10 outils prioritaires, sans article dédié existant**
Le Titre, Titre_comparatif, Titre_tutoriel, Titre_focus **ou** Mots_cles_princ nomme un des 10 outils ci-dessus, et cet outil n'a pas encore d'article/cluster dédié sur le blog (vérifie dans production_log.md et `ls src/content/blog/`). Au 2026-08-01 : Notion AI, Copy.ai, Writesonic, Jasper, Taskade et Semrush n'ont aucun cluster — priorité absolue. Clay, n8n, Zapier, Make ont déjà du contenu existant.

**Niveau 2 — Un des 10 outils prioritaires, qui a déjà un article/cluster**
Toujours utile pour renforcer le cluster existant (Clay, n8n/Zapier/Make dans le cluster Automatisations), mais moins prioritaire que le Niveau 1.

**Niveau 3 — Le reste**
Tout sujet qui ne nomme aucun des 10 outils prioritaires — y compris les autres outils du tableau d'affiliation complet (Canva, ElevenLabs, SurferSEO, etc.), à traiter seulement une fois la liste des 10 bien avancée.

**Important sur le choix du titre :** quand un sujet est retenu pour son outil (Niveau 1 ou 2), choisis parmi Titre / Titre_comparatif / Titre_tutoriel / Titre_focus le champ qui **nomme explicitement cet outil** — pas mécaniquement "Titre_tutoriel si Pilier=Automatisations". Le bon champ est souvent Titre_focus ou Titre_tutoriel même hors pilier Automatisations : vérifie les 4 champs avant de choisir.

Règle de sélection (dans l'ordre) :

1. Trie le Niveau 1 dans l'ordre de la liste priorisée (Notion AI d'abord, Semrush en dernier), puis par Priorité CSV (Haute puis Moyenne puis Basse) à outil égal.
2. Construis la sélection en alternant **2 sujets de Niveau 1 (puis Niveau 2 si le 1 est épuisé) pour 1 sujet de Niveau 3**.
3. **Avant de valider un sujet de Niveau 1**, vérifie qu'aucun article déjà publié ne répond à la même intention de recherche précise (même outil + même angle métier/cas d'usage) — voir la règle anti-redondance ci-dessous.
4. **À l'intérieur du Niveau 1**, si deux sujets portent sur le même outil, préfère celui qui rattache aussi à un cluster de maillage existant (étape 4bis) — bonus, pas condition.

### Anti-redondance — intentions de recherche distinctes obligatoires

Avant de retenir un sujet, compare son couple (outil + angle/cas d'usage) à TOUS les titres déjà dans production_log.md. Deux articles sur le même outil sont acceptables seulement s'ils répondent à une intention de recherche clairement différente (ex : "tutoriel de configuration" vs "comparatif prix" vs "cas d'usage sectoriel spécifique et documenté différemment"). Rejette et passe au sujet suivant si le nouveau sujet n'est qu'une reformulation du même angle avec un métier interchangeable (ex : 5 articles quasi identiques "Notion + Make + Claude pour [profession]" ne sont PAS 5 intentions distinctes — n'en retiens qu'un seul, le mieux priorisé, et laisse les autres au CSV pour plus tard une fois le premier ayant fait ses preuves en trafic).

Note précisément : ID, Titre retenu (et champ CSV d'où il vient), Slug, Pilier, Outil identifié, Description, **niveau (1/2/3)**, **cluster de rattachement identifié (ou "hors cluster")**, **intention de recherche distincte confirmée (oui/non + comparaison avec l'article le plus proche existant)**.

Vérifie d'abord que cet article n'a pas déjà été produit en cherchant son ID dans :
./AUTOMATION/production_log.md

Si l'article est déjà dans le log, passe au suivant selon la même règle (cluster d'abord, priorité CSV ensuite).

---

## ÉTAPES 3-5 : COMPLÈTEMENT GÉRÉES PAR SKILL_BLOG_FACTORY

❌ Ne fais PAS ces étapes manuellement.

✅ La SKILL gère autonome:
- **PHASE 0 :** Questions mining
- **PHASE 1 :** Recherche web (WebSearch, G2, Capterra, Reddit, Pricing)
- **PHASE 2 :** Rédaction (5000+ mots, 15/15 composants, format strict)
- **PHASE 3 :** Audit scoring (>= 80/100)
- **PHASE 4 :** Publication (git add, Astro build, vérification)

**Résultat :** Article .md créé dans `./src/content/blog/blog_{TODAY}_[slug].md`

→ Continue directement à l'étape 6 (maillage + post-production)

---

## ÉTAPES 6-7 — POST-PRODUCTION (après SKILL_BLOG_FACTORY)

**Note :** Les phases 0-5 (questions mining, recherche, rédaction, audit) sont complètement gérées par SKILL_BLOG_FACTORY.
Les étapes 6-7 ci-dessous sont la logistique post-production (maillage, CSV, git, logs).

---

## ÉTAPE 6 — DÉPLOIEMENT ET SAUVEGARDE

### 6.1 — Déploiement vers le blog Astro
```bash
cp "/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/article_{TODAY}_[slug].md" \
   "./src/content/blog/blog_{TODAY}_[slug].md"
```

### 6.2 — Sauvegarde dans le dossier projet (obligatoire, avant le git push)
Copie systématiquement le même fichier final (celui réellement déployé, avec le score QA et les liens de maillage déjà intégrés) vers le dossier projet, en plus de la copie déjà présente dans BLOG_FACTORY_OUTPUT :
```bash
cp "./src/content/blog/blog_{TODAY}_[slug].md" \
   "/home/radoraj/CONTENT_ENGINE/PROJETS/REFLEX_IA/blog_{TODAY}_[slug].md"
```
# NOTE : les chemins vers /home/radoraj/CONTENT_ENGINE/ sont intentionnellement laissés en absolu (dossier externe au repo).
Cette copie sert de sauvegarde indépendante du dépôt Git — elle doit exister même si un push échoue plus tard.

---

## ÉTAPE 7 — POST-PRODUCTION (obligatoire — 5 sous-étapes dans l'ordre)

### 7.1 — Mise à jour production_log.md
Ajoute cette ligne dans le tableau de "./AUTOMATION/production_log.md" (fichier canonique, versionné dans le repo — ne plus écrire dans CENTRAL_LOGS) :
| [ID] | [Titre Final] | {TODAY} | blog_{TODAY}_[slug].md | Publié — [score QA]/100 — [outil] ([score affiliation]) niveau [1/2/3] — cluster: [nom cluster ou "hors cluster"] |

### 7.2 — Mise à jour CSV
Dans le CSV, change le Statut de l'article traité de "À faire" à "Publié".
Utilise sed pour remplacer exactement la ligne de l'ID sélectionné.

### 7.3 — Git add
Inclus le nouvel article, le CSV, le production_log.md (versionné dans le repo), ET les articles existants modifiés à l'étape 4bis pour le lien retour :
```bash
git add \
  "src/content/blog/blog_{TODAY}_[slug].md" \
  "src/content/blog/[fichier(s) modifiés pour le lien retour, étape 4bis]" \
  "AUTOMATION/production_log.md" \
  "AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv"
```

### 7.4 — Git commit
```bash
git commit -m "feat(blog): article {TODAY} — [Titre court]"
```

### 7.5 — Git push + Pull Request + merge
```bash
git push -u origin $(git branch --show-current)
```
**Cet environnement cloud ne permet pas de push direct sur `main`** (chaque run travaille sur sa
propre branche isolée) : ouvre une Pull Request vers `main` avec l'outil GitHub `create_pull_request`
(base: `main`, head: la branche courante), puis merge-la **immédiatement** avec `merge_pull_request`
(méthode `squash` — le build est déjà vert, il n'y a pas de CI à attendre). Vérifie que la réponse du
merge contient `"merged": true` avant de continuer : c'est cette confirmation, pas le push, qui marque
l'article comme réellement publié sur `main`.

---

## RÈGLE FINALE

Ne rapporte pas "terminé" tant que le merge de la PR n'a pas retourné `"merged": true` pour les 2 articles.
Si le push échoue, `git pull --rebase origin main` puis repush. Si le merge échoue pour cause de conflit
(autre run concurrent), résous le conflit sur la branche, repush, puis retente la PR/merge.
Ne jamais s'arrêter avec une PR ouverte non mergée — une PR ouverte sans merge = run non terminé.
Si aucun article "À faire" n'existe dans le CSV, log "CSV épuisé — aucun article à produire" et exit 0.

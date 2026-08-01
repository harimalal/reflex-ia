Tu es Claude Code. Tu dois produire 2 articles de blog pour Reflex IA selon le process BLOG_FACTORY complet.
Exécute les étapes 1 à 7 une première fois pour l'article 1, puis recommence intégralement pour l'article 2 (prochain "À faire" dans le CSV après l'article 1).
Ne t'arrête pas tant que les 2 articles n'ont pas été git pushés.
Date du jour : {TODAY}

---

## ÉTAPE 1 — CHARGER LES SKILLS

Lis ces 8 fichiers dans l'ordre avant de faire quoi que ce soit d'autre :
1. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_OUTPUT/TABLEAU_OUTILS_AFFILIATION_MAJ.md (utilisé à l'étape 2 — source de vérité des outils prioritaires)
2. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_OUTPUT/STRATEGIE_AFFILIATION_MAXIMALE.md (angles/formats qui convertissent — utilisé à l'étape 4)
3. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_KEYWORD.md
4. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_ARTICLE_LAYOUT.md
5. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_HUMAN_WRITING.md
6. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_SEO_GEO.md
7. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_RESEARCH.md (section C — Tutoriel uniquement)
8. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/BLOG_FACTORY_SKILLS/SKILL_AUDIT_CONTENU.md (utilisé à l'étape 5)

Avant de rédiger, produis le brief mots-clés de SKILL_KEYWORD.md (mot-clé principal, intention, top 5 à placer, questions PAA) — il conditionne le placement SEO dans l'étape 4.

---

## ÉTAPE 2 — SÉLECTION DE L'ARTICLE

Lis le CSV :
/home/radoraj/REFLEX IA/AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv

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
/home/radoraj/REFLEX IA/AUTOMATION/production_log.md

Si l'article est déjà dans le log, passe au suivant selon la même règle (cluster d'abord, priorité CSV ensuite).

---

## ÉTAPE 3 — RECHERCHE WEB

Pour le sujet sélectionné, effectue ces recherches :

A. Recherche officielle : "[sujet] site:make.com OR site:openai.com OR site:zapier.com 2025 2026"
B. Recherche Reddit : "[sujet] reddit honest review 2025"
C. Pricing actuel : "[outil principal] pricing 2026"
D. Retours négatifs : "[sujet] problems limitations reddit"

Extrait :
- 2 citations Reddit authentiques avec pseudo + subreddit (pour les reddit-quotes)
- Prix réels des plans principaux
- 3-4 étapes concrètes de configuration documentées
- 1 exemple fil rouge documenté et vérifiable (pas inventé)

---

## ÉTAPE 4 — RÉDACTION DE L'ARTICLE

Si l'article est de Niveau 1 ou 2 (outil affilié identifié à l'étape 2), utilise l'un des 5 formats qui convertissent le mieux (STRATEGIE_AFFILIATION_MAXIMALE.md) : preuve sociale chiffrée, comparatif décisionnel, stack complet, problem/solution, ou tutoriel A à Z. Place le premier lien vers le site de l'outil tôt dans l'article (dès l'intro ou la définition), pas seulement en conclusion.

Format obligatoire : fichier .md avec charte:rich (seul format supporté par le site)
RÈGLE ABSOLUE : ZÉRO CSS inline — ZÉRO bloc <style> — ZÉRO bloc <script>
Le CSS vient de article-components.css (chargé automatiquement par le layout Astro).

### Frontmatter requis :
```
---
title: "[Titre < 60 chars avec mot-clé principal]"
description: "[145-155 chars — promesse + bénéfice concret]"
permalink: [slug-kebab-case-depuis-le-csv]
date: {TODAY}
categorie: "[Pilier CSV]"
tags: [liste depuis Mots_cles_princ CSV]
readingTime: "X min"
charte: rich
accent: "#[couleur — varier à chaque article]"
kicker: "[PILIER · mois en toutes lettres + année depuis {TODAY}]"
standfirst: "[Question de l'audience ? Réponses : point 1, point 2, point 3. Keywords SEO.]"
keywords: [liste mots-clés]
---
```

### Structure obligatoire dans l'ordre :
1. `<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>`
2. `<header class="article-header">` avec kicker + H1 + standfirst + meta
3. Introduction "Empathie" (1-2 paragraphes storytelling — situation concrète du lecteur)
4. Encart `<div class="highlight-box">` avec : définition courte + problème résolu + profils cibles
5. `<div class="toc-box">` avec ancres vers toutes les sections H2
6. Corps de l'article : alternance texte / composants (jamais 3 paragraphes consécutifs sans composant)
7. Section FAQ avec 3-5 questions + `<script type="application/ld+json">` FAQPage
8. `<footer class="article-footer">`

### Composants obligatoires (tous requis) :
- 1 toc-box
- min. 2 pullquotes (`<div class="pullquote">`)
- min. 2 reddit-quotes avec citations réelles issues de la recherche
- 1 highlight-box
- 1 gem-box (pépite sous-estimée)
- 1 redflag-box (3-4 items avec justification honnête)
- 1 verdict-table finale
- Pour pilier Automatisations : 1 SVG inline de workflow (diagramme étapes Make.com/Zapier)

### SVG workflow (Automatisations uniquement) :
```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 80" width="100%">
  <!-- Représentation visuelle du pipeline : boîtes modules + flèches -->
  <!-- Ex: [Module 1] → [Module 2] → [Router] → [Action A] / [Action B] -->
</svg>
```

### Ton et rédaction (anti-IA) :
- Jamais "De plus", "En outre", "Par ailleurs", "Il convient de noter"
- Jamais d'ouverture "Dans ce guide, nous allons..."
- Première personne directe : "j'ai testé", "voici ce que j'ai mesuré"
- Opinions tranchées non qualifiées : "c'est trop lent. Point."
- Phrases courtes après les longues. Fragments autorisés.
- Zéro adjectif vide non chiffré

Longueur cible : 2000-3000 mots (tutoriel).

### Fichier output à créer :
/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/article_{TODAY}_[slug-du-csv].md

---

## ÉTAPE 4bis — MAILLAGE INTERNE (obligatoire avant la QA)

Le blog est organisé en clusters thématiques. Un nouvel article ne doit JAMAIS être publié isolé — c'est le problème qu'on a corrigé sur les 23 premiers articles (13% maillés → 100%), il ne doit pas revenir.

### Clusters existants (snapshot au 2026-08-01 — vérifie s'ils ont grandi depuis en cherchant les liens internes déjà présents dans src/content/blog/*.md)

1. **Clay & prospection B2B** : apollo-ai-vs-clay-vs-lemlist-prospection-b2b, waterfall-enrichment-clay-match-email-90-pourcent, clay-n8n-pipeline-leads-scoring-routing-automatique, clay-abm-personnalisation-echelle-1000-comptes
2. **Automatisations (Make/Zapier/n8n)** : automatiser-veille-concurrentielle-make-chatgpt, automatiser-avec-make-et-ia-workflow-pas-a-pas, 5-automatisations-ia-liberer-5h-par-semaine-workflows, systeme-de-content-marketing-automatise-avec-ia, poster-automatiquement-linkedin-rss-ia-make-tutoriel, article-emailing-automation-solopreneur-2026, construire-un-assistant-ia-personnel-pour-gerer-vos-emails
3. **Assistants IA (ChatGPT/Claude/Gemini)** : article-alternatives-claude-2026, openrouter-vs-ollama, chatgpt-vs-claude-vs-gemini-redaction-contenu, guide-complet-pour-bien-demarrer-avec-chatgpt-debutant
4. **Productivité** : 10-prompts-puissants-pour-gagner-2h-par-jour-freelance, second-cerveau-avec-ia-systeme-de-gestion-des-connaissances
5. **Comparatifs outils** : article-landing-page-ia-2026, outils-ia-newsletter-2026

### Règle de rattachement

1. Compare le sujet de l'article produit à ces 5 clusters (par outil cité, par pilier CSV, par angle).
2. **Si un cluster correspond** : ajoute 2-3 liens sortants dans le nouvel article vers les articles les plus pertinents de ce cluster (`<a href="https://reflex-ia.com/blog/SLUG">texte naturel</a>`, dans le corps ou dans un encart "Pour aller plus loin" en fin d'article). Ajoute aussi un lien retour dans 1 à 2 articles existants de ce cluster vers le nouvel article — édition ciblée de ces fichiers, ne touche à rien d'autre dedans.
3. **Si aucun cluster ne correspond** : cherche parmi tous les articles déjà publiés (liste dans production_log.md ou `ls src/content/blog/`) les 1-2 les plus proches thématiquement, et lie quand même vers eux. Zéro lien interne sortant n'est jamais acceptable.
4. **Si 3 articles ou plus se regroupent naturellement sur un sujet non couvert par les 5 clusters ci-dessus** (nouveau cluster émergent) : ajoute ce 6e cluster à la liste ci-dessus dans ce fichier, pour que les prochains runs du cron le connaissent aussi.
5. Consigne dans production_log.md le cluster assigné (ou "hors cluster, lié à X et Y" si aucun ne correspond).

### Liens externes vers les outils

Pour chaque outil cité comme sujet principal de l'article (nom dans un H2, un `tool-card` ou un `pricing-block`) — pas les mentions de passage — ajoute un lien vers son site officiel à la première mention en texte libre, jamais dans un titre. Un seul lien par outil.

---

## ÉTAPE 5 — GATE QA (obligatoire avant livraison — bloquant)

### 5.1 — Checklist structurelle (rapide, avant l'audit noté)

□ Titre < 60 chars ET meta description 145-155 chars
□ Tous les composants obligatoires présents (toc, 2 pullquotes, 2 reddit-quotes, highlight, gem, redflag, verdict-table, FAQ)
□ Zéro transition IA dans le corps (grep "De plus\|En outre\|Par ailleurs\|Il convient")
□ Zéro CSS inline, zéro bloc style, zéro bloc script (grep "style=\|<style>\|<script>")
□ Charte rich dans frontmatter, ZÉRO Markdown dans le corps (tout en HTML pur)
□ FAQ JSON-LD présent et syntaxiquement correct
□ Au moins 2 liens internes sortants vers d'autres articles du blog (étape 4bis) et au moins 1 lien retour ajouté sur un article existant

Si un point échoue, corrige avant de passer à l'audit noté.

### 5.2 — Audit noté (obligatoire, SKILL_AUDIT_CONTENU.md)

Applique l'audit complet de SKILL_AUDIT_CONTENU.md (étape 0 mots-clés + 5 critères notés /100 : SEO, Qualité contenu, Lisibilité, Anti-IA, Cohérence structure). Calcule un score global sur 100.

**Règle bloquante : score < 80/100 → l'article NE PART PAS.**
Identifie précisément les critères en échec, corrige l'article, relance l'audit. Maximum 2 passes de correction. Si le score reste < 80 après 2 passes, log l'échec dans production_log.md avec le score obtenu et les critères en échec, n'effectue PAS le déploiement (étape 6) ni le git push pour cet article, et passe au sujet CSV suivant.

Consigne le score final obtenu dans le commentaire HTML de déclaration QA (voir SKILL_QA.md) et dans la ligne ajoutée à production_log.md (étape 7.1).

---

## ÉTAPE 6 — DÉPLOIEMENT ET SAUVEGARDE

### 6.1 — Déploiement vers le blog Astro
```bash
cp "/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/article_{TODAY}_[slug].md" \
   "/home/radoraj/REFLEX IA/src/content/blog/blog_{TODAY}_[slug].md"
```

### 6.2 — Sauvegarde dans le dossier projet (obligatoire, avant le git push)
Copie systématiquement le même fichier final (celui réellement déployé, avec le score QA et les liens de maillage déjà intégrés) vers le dossier projet, en plus de la copie déjà présente dans BLOG_FACTORY_OUTPUT :
```bash
cp "/home/radoraj/REFLEX IA/src/content/blog/blog_{TODAY}_[slug].md" \
   "/home/radoraj/CONTENT_ENGINE/PROJETS/REFLEX_IA/blog_{TODAY}_[slug].md"
```
Cette copie sert de sauvegarde indépendante du dépôt Git — elle doit exister même si un push échoue plus tard.

---

## ÉTAPE 7 — POST-PRODUCTION (obligatoire — 5 sous-étapes dans l'ordre)

### 7.1 — Mise à jour production_log.md
Ajoute cette ligne dans le tableau de "/home/radoraj/REFLEX IA/AUTOMATION/production_log.md" (fichier canonique, versionné dans le repo — ne plus écrire dans CENTRAL_LOGS) :
| [ID] | [Titre Final] | {TODAY} | blog_{TODAY}_[slug].md | Publié — [score QA]/100 — [outil] ([score affiliation]) niveau [1/2/3] — cluster: [nom cluster ou "hors cluster"] |

### 7.2 — Mise à jour CSV
Dans le CSV, change le Statut de l'article traité de "À faire" à "Publié".
Utilise sed pour remplacer exactement la ligne de l'ID sélectionné.

### 7.3 — Git add
Inclus le nouvel article, le CSV, le production_log.md (versionné dans le repo), ET les articles existants modifiés à l'étape 4bis pour le lien retour :
```bash
git -C "/home/radoraj/REFLEX IA" add \
  "src/content/blog/blog_{TODAY}_[slug].md" \
  "src/content/blog/[fichier(s) modifiés pour le lien retour, étape 4bis]" \
  "AUTOMATION/production_log.md" \
  "AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv"
```

### 7.4 — Git commit
```bash
git -C "/home/radoraj/REFLEX IA" commit -m "feat(blog): article {TODAY} — [Titre court]"
```

### 7.5 — Git push
```bash
git -C "/home/radoraj/REFLEX IA" push origin main
```

---

## RÈGLE FINALE

Ne rapporte pas "terminé" tant que git push n'a pas retourné exit 0.
Si git push échoue, log l'erreur et tente git pull --rebase origin main puis repush.
Si aucun article "À faire" n'existe dans le CSV, log "CSV épuisé — aucun article à produire" et exit 0.

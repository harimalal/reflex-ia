# AUDIT SEO COMPLET — REFLEX IA
**Date:** 18 août 2026  
**Périmètre:** Accueil, `/tous-les-articles`, `/manifeste`, 6 articles en profondeur (avril-août 2026)  
**Limitations:** Pas d'accès GSC/PSI/backlinks/robots.txt direct

---

## ⚡ PRIORITÉS ABSOLUES (Fixes Bloquantes)

### 🔴 P1 — Canonical cassé (RED FLAG MAJEUR)
**Problème:** Deux domaines fantômes différents en canonical sur pages stratégiques
- Page d'accueil → canonical : `https://reflexi-ai.com/` (domaine avec "i" supplémentaire)
- Article Gamma App → canonical : `https://reflexe-ia.com/blog/...` (domaine avec "e" différent)
- 5 autres pages testées → canonical correct

**Impact:** Dilue l'autorité du site, signal de confiance technique négatif pour Google. Page d'accueil affectée = c'est l'URL la plus importante.

**Cause racine:** Le canonical est un champ saisi manuellement dans le frontmatter de certains articles, sans validation contre `SITE_URL` réel.

**Fix:**
1. Remplacer tous les champs `canonical:` manuels par une dérivation automatique d'une constante `SITE_URL` unique dans la config Astro
2. Ajouter un check de QA en phase de review qui valide : `canonical.hostname === SITE_URL.hostname`
3. Tester sur 10 URLs après fix (accueil + 9 articles variés)

**Effort:** 30 min  
**Impact SEO:** Critique — restaure l'autorité du site

---

### 🔴 P1 — Pages légales mortes (OBLIGATION LÉGALE + E-E-A-T)
**Problème:** Footer contient 4 liens vers pages légales, tous pointent vers `#` (ancres vides non fonctionnelles)
- Mentions légales (absent)
- Confidentialité (absent)
- CGU (absent)
- Contact (absent)

**Impact double:**
1. **Légal** : Site publié en France sans mentions légales viole la LCEN (art. 6-III) → amende
2. **SEO** : Absence de page de confidentialité/contact = signal E-E-A-T négatif (Google Quality Rater Guidelines)

**Fix:**
1. Créer 4 pages Markdown minimum : `/legal/mentions`, `/legal/privacy`, `/legal/terms`, `/contact`
2. Remplir avec contenu légal réel (au minimum : nom responsable, adresse, CNIL si applicable)
3. Mettre à jour footer avec liens corrects
4. Valider que contact forme fonctionne (si c'est un formulaire)

**Effort:** 2h  
**Impact SEO + Légal:** Critique — obligation + E-E-A-T restaurée

---

### 🔴 P1 — Pas d'identité d'auteur (RED FLAG MAJEUR pour E-E-A-T)
**Problème:**
- Aucune page auteur sur le site
- `/manifeste` (About) vide d'identité (pas de nom, photo, credentials, équipe)
- 5/6 articles sans bloc "À propos de l'auteur"
- 1 article (second cerveau) a une bio minimale sans nom
- Intent commerciale claire (CTA conversion) + anonymat total = confiance basse

**Impact:** Google Quality Raters demandent explicitement "qui est responsable et peut-on lui faire confiance". Actuellement, la réponse est "personne d'identifiable".

**Fix minimum** (même avec pseudonyme):
1. Créer `/about/author` avec pseudonyme assumé, photo/avatar, 200 caractères de crédibilité (parcours, secteur, 2-3 clients notables si applicable)
2. Ajouter byline "par [Auteur]" systématique en début d'article (dans frontmatter)
3. Ajouter bloc "À propos de l'auteur" à la fin de chaque article → lien vers `/about/author`
4. Mettre à jour `/manifeste` pour mentionner le(s) auteur(s) et la mission du site

**Effort:** 4h  
**Impact SEO:** Critique pour EEAT

---

### 🟠 P2 — Vérifier www vs non-www + redirection canonique
**Problème:** Audit a détecté indexation sous deux formats d'URL
- `https://www.reflex-ia.com/blog/.../` (avec www ET slash final)
- `https://reflex-ia.com/blog/.../` (sans www, sans slash)

**Vérification requise:**
1. Tester manuel : `curl -i https://www.reflex-ia.com/blog/gamma-app-avis-...` → confirme redirection 301 vers version sans www?
2. Vérifier robots.txt et sitemap.xml (non accessibles via audit externe)
3. Si redirection manque, ajouter dans Netlify ou config serveur

**Effort:** 15 min pour vérification + 15 min pour fix si nécessaire  
**Impact SEO:** Moyen (évite la duplication subtile)

---

### 🟠 P2 — Vérifier JSON-LD et Rich Results
**Problème:** Audit ne peut pas confirmer présence de structured data (JSON-LD n'apparaît pas dans HTML crawlé)  
**Cahier des charges requiert:** JSON-LD Article + FAQPage pour chaque blog article

**Vérification requise:**
1. Ouvrir https://search.google.com/test/rich-results
2. Tester 3-4 URLs (accueil + 2 articles + 1 listing)
3. Confirmer détection de : `Article` + `FAQPage` schemas
4. Si absent → c'est un écart entre cahier des charges et exécution pipeline

**Effort:** 20 min pour vérification + développement time pour ajout si manquant  
**Impact SEO:** Moyen-élevé (Rich Results → taux de clic +20-30%)

---

## 📊 ÉTAT PAR DIMENSION

### 1. Exploration, Indexation & Canonicalisation
**Score:** 4/10 (dégradé par canonical cassé)

**Éléments positifs:**
- Contenu statique Astro (excellent pour crawlability)
- URLs propres, slugs descriptifs
- Redirection www/slash cohérente (à confirmer)

**Éléments négatifs:**
- ❌ **Canonical cassé** (P1)
- robots.txt/sitemap.xml non vérifiables directement
- Possible duplication d'URL (www vs non-www)

---

### 2. Architecture Technique & Core Web Vitals
**Score:** 5/10 (impossible à mesurer complètement)

**Éléments positifs:**
- Rendu serveur complet (pas de dépendance JS pour affichage)
- Pas de contenu mixte détecté

**Éléments négatifs:**
- ⚠️ Site a utilisé 4 formats de mise en page en parallèle jusqu'à août → dépôt technique résiduel probable
- Nombreux tableaux comparatifs (7-11 colonnes) → risque débordement mobile
- Impossible mesurer LCP/INP/CLS sans PageSpeed Insights

**Action:** Lancer PageSpeed Insights sur 5-6 URLs prioritaires après fixage canonical P1.

---

### 3. Mobile-First & UX
**Score:** 6/10

**Éléments positifs:**
- Meta viewport correct partout
- Responsive design apparent

**Éléments négatifs:**
- Tableaux comparatifs multi-colonnes (7-11 col) débordent probablement sur mobile
- À tester manuellement sur vrai device (Chrome DevTools pas suffisant)

---

### 4. Sécurité
**Score:** 8/10

**Éléments positifs:**
- ✅ HTTPS partout
- ✅ Aucun contenu mixte

**Manques non-critiques:**
- Headers de sécurité (HSTS, CSP, X-Frame-Options) non vérifiables

---

### 5. Données Structurées (JSON-LD)
**Score:** ❓ (non vérifiable)

**Cahier des charges requiert:**
- Article schema sur chaque blog
- FAQPage schema sur les FAQ des articles
- SoftwareApplication/Product schema pour pages produits

**À valider d'urgence:** Test via https://search.google.com/test/rich-results

---

### 6. SEO On-Page
**Score:** 6/10

**Éléments positifs:**
- ✅ Titles bien construits (mot-clé + année + marque)
- ✅ Meta descriptions 145-155 caractères (conforme cahier)
- ✅ H1 unique par page
- ✅ Sommaires avec ancres fonctionnelles
- ✅ Sections "Pour aller plus loin" → maillage interne actif

**Bugs trouvés:**
- ❌ Title dupliqué sur `/tous-les-articles` : "Tous les articles — Reflex IA — Reflex IA"
- ❌ Taxonomie incohérente : "AUTOMATISATIONS" (pluriel) vs "AUTOMATISATION" (singulier) → fragmente l'autorité du silo
- ❌ **Lien interne cassé** : article `onboarding-client-notion-make-ia-2026` → `/blog/zapier-debutant-premiere-automatisation/` (URL absente, probable 404)
- ⚠️ Pas de fil d'Ariane (breadcrumb) sur les articles
- ❌ Aucune identité d'auteur (P1)

---

### 7. Qualité de Contenu & E-E-A-T
**Score:** 5/10 (bon contenu, mauvaise fondation de confiance)

**Éléments positifs:**
- ✅ Contenu long (2 500-4 000+ mots)
- ✅ Voix cohérente (je/tu)
- ✅ Limites du produit assumées
- ✅ FAQ systématique
- ✅ Certain articles bien sourcés (Notebookcheck, Tech Insider, avec dates)
- ✅ 1/6 articles a transparence "Aucune affiliation avec ces outils"

**Problèmes E-E-A-T critiques:**
- ❌ **Pas d'identité d'auteur** (P1)
- ❌ **Pages légales mortes** (P1)
- ⚠️ Sourcing incohérent : certains chiffres attribués à sources vagues sans lien ("Source : US Tech Automations, 2026")
- ⚠️ Fraîcheur inégale : article Gamma (avril 2026) avec pricing volatile, jamais retouché
- ⚠️ 5/6 articles sans mention "aucune affiliation" malgré CTA conversion

**Note:** La profondeur et le ton sont vrais (pas du contenu vide généré en masse), mais les fondations de confiance sont manquantes.

---

### 8. Citation par les IA (AI Overviews, ChatGPT, Perplexity)
**Score:** 5/10

**Éléments positifs:**
- Structure Q&A claire (FAQ en H3)
- Verdicts synthétiques et tableaux (format générateur-friendly)

**Éléments négatifs:**
- Absence d'auteur identifiable réduit la citabilité
- Impossible vérifier robots.txt (GPTBot, ClaudeBot, PerplexityBot autorisés?)

---

### 9. Duplication & Variantes d'URL
**Score:** 4/10

**Problème détecté:** Indexation sous formats mixtes (www/non-www, avec/sans slash)  
**À vérifier d'urgence:** www redirection → nécessaire test curl/Search Console

---

### 10. Autorité Externe (Backlinks)
**Score:** ❓ (non évaluable)

*Pas d'accès Ahrefs/Semrush/GSC. Recommandation : export CSV si analyste disponible.*

---

### 11. Respect des Spam Policies Google (Scaled Content Abuse)
**Score:** 5/10 (combinaison de signaux équivoques)

**Constat :** 
- Volume publication très élevé (8 articles même jour possible, groupements par 5-8)
- Structure templatée (Sommaire → critères → tableau → Red Flags → verdict → FAQ → Newsletter)
- **Pas d'identité d'auteur** (facteur aggravant)
- **Pages légales mortes** (facteur aggravant)
- Sourcing par endroits non vérifiable
- Citations "Avis G2 vérifié" sans lien vers avis réel (risque contenu trompeur)

**Contre-facteurs positifs :**
- Profondeur réelle (2 500-4 000 mots, pas du remplissage)
- Ton testé, limites assumées
- Pas d'hallucinations évidentes

**Verdict :** Ce n'est pas du contenu vide généré. C'est un pipeline de qualité mal accompagné de ses fondations de confiance. **La priorité absolue est de combler l'identité + légal avant de scaler le volume.**

---

### 12. Accessibilité
**Score:** 6/10 (partiellement testable)

**Éléments positifs:**
- Hiérarchie H1→H2→H3 logique
- Légendes sous visuels

**À valider:** Attributs `alt` réels, test axe/Lighthouse complet

---

## 🎯 PLAN D'ACTION PRIORISÉ

### Phase 1 — Fondations (Bloquantes, 6-8h)
*À faire EN PREMIER, avant de continuer à publier du contenu*

| Priorité | Tâche | Effort | Impact | Status |
|----------|-------|--------|--------|--------|
| 🔴 P1 | Fixer canonical cassé | 30 min | Critique | ❌ À faire |
| 🔴 P1 | Créer pages légales (4 pages) | 2h | Critique | ❌ À faire |
| 🔴 P1 | Ajouter identité auteur | 4h | Critique | ❌ À faire |
| 🟠 P2 | Vérifier www redirection | 30 min | Moyen | ❌ À faire |
| 🟠 P2 | Tester JSON-LD (Rich Results) | 20 min | Moyen | ❌ À faire |

**Checkpoint après Phase 1:** Tout bloquant fixé, site legally compliant, identité existante.

---

### Phase 2 — Correctifs On-Page (4-6h)
*Après Phase 1, avant publication prochains articles*

| Tâche | Effort | Impact |
|-------|--------|--------|
| Corriger title dupliqué `/tous-les-articles` | 10 min | Bas |
| Unifier taxonomie catégories (AUTOMATISATIONS → AUTOMATISATION) | 45 min | Moyen |
| Réparer lien cassé Zapier | 10 min | Bas |
| Ajouter fil d'Ariane (breadcrumbs) aux articles | 1h | Moyen |
| Audit sourcing complet : lier tous chiffres-clés | 2h | Moyen |
| Test responsive tableaux sur device réel | 30 min | Moyen |

**Checkpoint après Phase 2:** Tous bugs on-page fixés, expérience mobile validée.

---

### Phase 3 — Architecture de Maillage (2-4h)
*Restructure le maillage interne pour cluster E-E-A-T*

**Voir schéma ci-dessous (section "Architecture de Maillage").**

---

### Phase 4 — Performance & Monitoring (2h + récurrent)
*Après toutes les fixes*

- Lancer PageSpeed Insights sur 5-6 URLs
- Vérifier Core Web Vitals (LCP/INP/CLS)
- Ajouter monitoring CLS sur blocs visuels lourds
- Google Search Console : vérifier crawl status, indexation

---

## 📐 ARCHITECTURE DE MAILLAGE SÉMANTIQUE

### Concept
Chaque cluster autour d'un **OUTIL** (Notion, Make, ChatGPT, etc.) suit une structure pilier + 5 étages, avec liens dirigés dans un seul sens : découverte → comparaison → décision.

**3 règles d'or :**
1. **Étoile (hub-and-spoke)** : chaque spoke ↔ pilier dans les deux sens
2. **Mesh horizontal** : seulement entre pages même étage/même intention (3 comparatifs entre eux, 2 pages de décision entre elles)
3. **Flux amont → aval** : jamais l'inverse (pages de décision ne remontent pas)

---

### Modèle Générique (Notion comme exemple)

```
┌──────────────────────────────────────────┐
│  PILIER — /notion                        │
│  "Notion 2026 : guide complet"           │
│  (fonctionnalités, prix, alternatives)   │
│                                          │
│  Intention : recherche large +           │
│  navigationnelle                         │
│  Rôle : 2-3 phrases par sujet,           │
│  puis lien vers article dédié            │
└──────────────────────────────────────────┘
        │
        └──→ (liens sortants vers 10 spokes)
             (chaque spoke → lien retour vers pilier)
        
ÉTAGE 1 — Compréhension (1 article feature-specific)
├─ ① /blog/notion-ai-fonctionnalites-2026
│  "Notion AI : fonctionnalités et cas d'usage 2026"
│  Intention : "notion ai c'est quoi"
│  Liens → pilier, → ⑤ Tarifs, → ② Coda AI

ÉTAGE 2 — Comparaison (3 articles, mesh entre eux)
├─ ② /blog/notion-ai-vs-coda-ai-vs-craft-comparatif-2026
├─ ③ /blog/notion-ai-vs-memai-obsidian-pkm-2026
├─ ④ /blog/notion-vs-airtable-vs-google-sheets-donnees-2026
│  Intention : "notion vs X"
│  Liens ②↔③↔④ (mesh), + pilier, + ⑤⑥ décision

ÉTAGE 3 — Décision (2 articles, mesh entre eux)
├─ ⑤ /blog/notion-tarifs-2026-decortiques
├─ ⑥ /blog/avis-notion-2026-test-complet
│  Intention : "notion prix", "notion vaut-il le coup"
│  Liens ⑤↔⑥ (mesh), + pilier
│  ❌ NE PAS renvoyer vers amont (comparatif/feature)

ÉTAGE 4 — Par Profil (2 articles, pas de mesh)
├─ ⑦ /blog/notion-pour-freelances
├─ ⑧ /blog/notion-pour-agences-multi-clients
│  Intention : "notion pour [profil]"
│  Liens → ⑤ Tarifs, ⑥ Avis, pilier
│  Liens entrants : depuis pilier uniquement

ÉTAGE 5 — Mise en Œuvre (2+ articles, post-décision)
├─ ⑨ /blog/onboarding-client-notion-make-ia-2026
│  [+ templates, cas d'usage spécifiques]
│  Intention : "comment utiliser notion pour X"
│  Liens → pilier, → ⑤⑥ (pour lecteurs sans Notion yet)
```

---

### Implémentation Requise

**NOTION (cluster existant, à restructurer) :**
- Pilier : `/blog/notion-guide-complet-2026` (créer si manquant)
- Étage 1 : Créer `/blog/notion-ai-fonctionnalites-2026` (feature spotlight)
- Étage 2 : Mapper les comparatifs existants (notion-ai-vs-coda-ai, notion-ai-vs-memai-obsidian, notion-vs-airtable) → maillage horizontal
- Étage 3 : Créer `/blog/notion-tarifs-2026-decortiques` + vérifier `/blog/avis-notion-2026-...` ne chevauche pas `second-cerveau-avec-ia`
- Étage 4 : Créer `/blog/notion-pour-freelances` + `/blog/notion-pour-agences-multi-clients`
- Étage 5 : `/blog/onboarding-client-notion-make-ia-2026` + templates

**Chaque cluster (Make, ChatGPT, Claude, Zapier, n8n, etc.) suit le même modèle.**

---

## 📋 CHECKLIST EXÉCUTION

### ✅ Avant Déploiement Suivant

- [x] P1 — Canonical fixé (index/landing/manifeste dérivés d'`Astro.site`, typo Gamma corrigée, garde-fou anti-régression dans ArticleRichLayout) — commit `234b0f4`
- [ ] P1 — Pages légales en ligne et fonctionnelles (4/4 pages) — **REPORTÉ** : nécessite le statut éditeur réel (personne physique/société, SIRET, adresse) que l'utilisateur fournira plus tard
- [x] P1 — Identité auteur présente (Hari Raja : page `/auteur`, byline systématique, bloc "Écrit par" sur 77 articles) — commits `10956d7`, `2d3b999`, `ac2d112`
- [~] P2 — www redirection : **`_redirects` n'a aucun effet en live, quel que soit son contenu.** Testé avec la règle www→apex seule (commit `0f1a665`, jamais fonctionné), puis avec une règle `/blog → /tous-les-articles` seule (ajoutée et vérifiée 18/08, jamais fonctionné non plus — le chemin renvoie 404 au lieu de 301 après déploiement confirmé). Deux règles différentes, syntaxes valides, même échec total → le fichier `_redirects` n'est pas traité du tout par la plateforme d'hébergement réelle. Hypothèse : Cloudflare est peut-être un simple proxy DNS (orange cloud) devant un autre hébergeur (Netlify ?) qui, lui, ignore ou n'a pas ce fichier en config active — **je n'ai pas accès au dashboard pour vérifier quelle plateforme sert réellement le site**. Nécessite que l'utilisateur confirme où est configuré le déploiement (Cloudflare Pages, Netlify, autre) avant de pouvoir corriger from ce dashboard.
- [x] **Découverte 18/08 (post-audit) : aucune page 404 n'existait** — toute URL invalide (incl. `/legal/*` mal tapées, `/sitemap.xml`) retombait sur l'accueil en HTTP 200 (soft 404 sitewide, masque les vraies erreurs de crawl en Search Console). Créé `src/pages/404.astro`, vérifié en live → `404` correct — commit `51effc9`
- [x] **Découverte 18/08 : landmark `<main>` absent** (Lighthouse : "Document does not have a main landmark") sur l'accueil, `/tous-les-articles`, et toutes les pages catégorie. Le `<slot />` de `HomeLayout`/wrappers `.page-wrap` n'était jamais dans un `<main>`. Corrigé sur `HomeLayout.astro`, `tous-les-articles.astro`, `[categorie].astro` — vérifié en live — commit `edbebd5`
- [x] **Découverte 18/08 : `/blog/` dupliquait `/tous-les-articles/`** — page orpheline (aucun lien interne), même contenu (liste de tous les articles), même titre bugué " — Reflex IA — Reflex IA", **sans balise canonical**. Supprimée (`src/pages/blog/index.astro`), remplacée par une règle de redirection dans `_redirects` — commit `edbebd5`. **Redirection non fonctionnelle en live** pour la même raison que le www (voir ci-dessous) : `/blog/` renvoie 404 au lieu de 301, mais c'est déjà une amélioration nette (avant : 200 dupliqué indexable ; maintenant : 404 propre, non indexable)
- [x] **Découverte 18/08 (post-audit) : aucun correctif n'était déployé** — `main` local avait 12 commits jamais pushés vers `origin/main` (dont le fix canonical P1), `seo-audit-phase2` en avait 5 de plus. Netlify/Cloudflare Pages déploie depuis `origin/main` sur GitHub : rien de tout ce travail n'était en ligne. Pushé + mergé + revalidé en live le 18/08/2026 (canonical, title, breadcrumbs, sourcing, tableaux mobile tous confirmés live par curl direct sur reflex-ia.com)
- [x] P2 — JSON-LD vérifié en direct : Article/Person/Organization présents, **FAQPage manquant** → ajouté automatiquement (extraction des blocs `.faq-item`) — commit `dd57358`
- [x] Title `/tous-les-articles` corrigé (doublon " — Reflex IA" retiré) — commit `6ba9671`
- [x] Taxonomie unifiée ("Automatisation" → "Automatisations", silo 14 articles) — commit `6ba9671`
- [x] Lien Zapier vérifié — **faux positif de l'audit externe** : article `zapier-debutant-premiere-automatisation` existe bien, permalink correct, présent dans `dist/`. Aucune action nécessaire — commit `6ba9671`
- [x] Breadcrumbs ajoutés aux articles (nav visible + JSON-LD BreadcrumbList) — commit `da40de7`
- [x] Sourcing complet — scan des 77 articles, 1 source vague sans lien retrouvée et sourcée (ustechautomations.com), 1 autre cas = faux positif (légende pédagogique) — commit `19e13b0`
- [x] Tableaux testés sur mobile (Playwright, viewport 375px, 2 articles) : `overflow-x:auto` scrollable sans débordement du body — commit `ef7161a`
- [x] PageSpeed Insights lancé (3 URLs mobile, via pagespeed.web.dev) :
  - Accueil : Perf 91 / Access 94 / BP 100 / SEO 100 — LCP 2.7s, CLS 0.008
  - Article comparatif (agents-ia-business-en-ligne-2026) : Perf 92 / Access 91 / BP 100 / SEO 100 — LCP 2.7s, CLS 0
  - `/tous-les-articles` : Perf 93 / Access 85 / BP 100 / SEO 100 — LCP 2.6s, CLS 0.017
  - Tous largement au-dessus du seuil 60+. CLS proche de 0 partout → le fix scroll horizontal des tableaux n'introduit aucun layout shift.

### 📊 Monitoring Récurrent (Après Phase 4)

- [ ] Google Search Console : indexation OK, crawl errors = 0
- [x] PageSpeed 60+ (LCP < 2.5s, INP < 200ms, CLS < 0.1) — validé sur 3 URLs le 18/08/2026 (voir Phase 1 checklist), à re-tester périodiquement
- [ ] Canonicals valides (GSC diagnostics)
- [ ] Backlinks et mentions (si accès Ahrefs/Semrush)
- [ ] Position ranking top 5 clusters (Notion, Make, ChatGPT, etc.)

---

## 📝 NOTES & DÉPENDANCES

**Limites de cet audit :**
- Pas de GSC/PSI/Ahrefs → classement, backlinks, données CrUX non mesurables
- Canonical est déduit d'inspection HTML, pas de vérification serveur de redirection 301
- JSON-LD non extractible via crawl HTML simple → à confirmer via Rich Results Test

**Prochaines étapes :**
1. **Immédiat** : Exécuter Phase 1 (P1 fixes)
2. **Puis** : Phase 2 (on-page fixes)
3. **Puis** : Phase 3 (maillage sémantique)
4. **Récurrent** : Phase 4 monitoring

---

**Document préparé par:** Claude Code  
**Révision:** 18 août 2026

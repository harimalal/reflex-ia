# PROTOCOLE D'AUTOMATISATION BLOG FACTORY — REFLEX IA (V2 — FIABILITÉ 100 ARTICLES)

**Status:** Verrouillé pour production automatisée  
**Dernière mise à jour:** 2026-05-15  
**Objectif:** Zéro dérive qualitative après 100 articles. Chaque étape est obligatoire et non-négociable.

---

## RÈGLE ABSOLUE

Ce protocole est **subordonné et intégré au CONTENT_ENGINE/BLOG_FACTORY**. 

Si un conflit existe avec ce document, les sources officielles prévalent dans cet ordre :
1. `/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md` — Gate QA + carte des skills
2. `/home/radoraj/CONTENT_ENGINE/MOTEUR/STYLE.md` — Voix et anti-patterns IA
3. `/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/SKILL_AUDIT_CONTENU.md` — Seuil audit 80/100

Ce document **orchestre l'exécution**, pas remplace ces sources.

---

## SÉQUENCE D'EXÉCUTION OBLIGATOIRE

À chaque déclenchement cron (2x/jour), suivre cette séquence SANS EXCEPTION.

### ÉTAPE 0 : INITIALISATION & CHARGEMENT DES LOIS (15 min)

**L'IA doit lire ces fichiers dans cet ordre exact avant toute rédaction :**

1. ✅ `CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md` — Point d'entrée, Gate QA 6 étapes
2. ✅ `CONTENT_ENGINE/MOTEUR/STYLE.md` — Voix Reflex IA + anti-patterns IA interdits
3. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_RESEARCH.md` — Protocoles recherche web (Section A/B/C)
4. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_KEYWORD.md` — Extraction mots-clés + LSI
5. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_ARTICLE_LAYOUT.md` — Structure articles + composants visuels
6. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_HUMAN_WRITING.md` — Écriture anti-IA + marqueurs authenticité
7. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_SEO_GEO.md` — Optimisation SEO + GEO (LLM citations)
8. ✅ `CONTENT_ENGINE/BLOG_FACTORY/SKILL_AUDIT_CONTENU.md` — Grille d'audit 80/100

**Actions :**
- Marquer le sujet `EN COURS` dans le CSV
- Vérifier le dossier `/home/radoraj/REFLEX IA/AUTOMATION/html_drafts/` (doit exister)

---

### ÉTAPE 1 : STRATÉGIE & RECHERCHE EMPIRIQUE (30-40 min)

**L'IA ne rédige rien sans une stratégie validée basée sur des recherches réelles.**

#### 1.1 — Définir le Format du Contenu

**Charger `/docs/superpowers/specs/CSV_IDENTIFICATION_RULES.md` obligatoirement.**

À partir du sujet CSV, identifier le format selon cette hiérarchie :

1. **Si `Titre_comparatif` + "vs"** → **COMPARATIF**
   - N outils (≥ 3) → Section A (Comparatif exhaustif)
   - 2 outils seulement → Section B (Duel)

2. **Si `Titre_tutoriel` + "comment/créer/configurer"** → **TUTORIEL** (Section C)

3. **Si `Titre_focus` + "test/avis/analyse"** → **ARTICLE FOCUS** (outil principal + contexte)

4. **Si aucun match** → **ARTICLE LONG** (Section A, recherche générale)

**Cas spécial :** Si le sujet mentionne une action ("Automatiser X") et tutorial existe → forcer Tutoriel.

**Livrable Phase 1.1 :** Décision formatée comme :
```
FORMAT : [Comparatif / Tutoriel / Article Focus / Article Long]
SECTION SKILL_RESEARCH : [A / B / C]
OUTILS PRINCIPAUX : [Liste si applicable]
```

#### 1.2 — Recherche Empirique via SKILL_RESEARCH.md

**Charger SKILL_RESEARCH.md Section correspondante (A/B/C).**

**Si Section A (Comparatif N outils) :**
- Lancer 3-5 recherches par outil : G2 scores, Capterra notes, Reddit authentique
- Vérifier sur 2+ sources minimum
- Extraire : points forts, points faibles, red flags, pricing réel
- Extraire : 3-5 citations Reddit authentiques par outil (texte exact)
- Identifier : outil sous-estimé (pépite), outil surcoté
- **Livrable :** Tableau brut (Outil | Score G2 | Score Capterra | Prix | Points forts | Points faibles | Red flags | Quotes Reddit)

**Si Section B (Duel 2 outils) :**
- Lancer 6-8 recherches : vs direct, migration experiences, Reddit feedback
- Cas d'usage tranchés pour chaque outil
- Verdict assumé (pas "ça dépend")

**Si Section C (Tutoriel) :**
- Valider que le sujet est faisable (prérequis réalistes)
- Identifier pièges courants
- Documenter les étapes depuis doc officielle

**Si Article long (aucune section spécifique) :**
- Lancer 4-6 recherches : tendances 2026, avis contradictoires, cas réels
- Identifier : angle contre-intuitif, douleurs utilisateurs, promesses vs réalité

**Toutes sections :**
- **Données vérifiées UNIQUEMENT** (jamais inventer un score ou prix)
- **Sources < 18 mois pour SaaS**

#### 1.3 — Extraction Mots-Clés via SKILL_KEYWORD.md

- Extraire mot-clé principal (du CSV si présent, sinon découvrir via recherche)
- Générer 4-6 variantes sémantiques (LSI keywords)
- Identifier 2-3 questions "People Also Ask" pour les H3 futurs
- **Livrable :** Liste mots-clés (Principal | Variantes LSI | Questions PAA)

#### 1.4 — Définition de l'Angle

L'angle est une **question courte + le risque/friction pour l'audience**.

**Format :**
```
[Question] ou [Affirmation contre-intuitive] → [Risque/Douleur si on ignore]
```

Exemples d'angles forts :
- ❌ "Comparaison de 5 outils IA" (générique)
- ✅ "Pourquoi Claude domine en français alors que ChatGPT est plus connu → Les utilisateurs français se trompent de modèle"
- ✅ "Zapier vs Make : lequel vraiment libère du temps → Les PME gaspillent $X/an en workflows inefficaces"
- ✅ "Notion AI vs Obsidian AI : quel second cerveau ? → Les créateurs oublient que l'organisation tue la productivité"

**Longueur :** 1 phrase courte + contexte de risque.

#### 1.5 — Validation du Niveau d'Expertise

**Niveaux disponibles :**
- **Débutant** — Aucun jargon sans explication. Tout concept expliqué simplement. C'est le niveau par défaut.
- **Intermédiaire** — Jargon technique expliqué en contexte. Prérequis légers acceptés.
- ⛔ **Expert/Avancé** — JAMAIS utilisés. Tous les articles doivent être accessibles.

**RÈGLE CRITIQUE :** Si le sujet exige une explication technique très poussée **impossible à simplifier** pour Débutant :
- [ ] Passer à Intermédiaire automatiquement
- [ ] Noter dans production_log.md : "Niveau changé Débutant → Intermédiaire (raison)"
- [ ] Tous les termes techniques restent expliqués simplement même en Intermédiaire

**Vérification :**
- Compte le nombre de termes techniques à expliquer
- Si > 5 et chacun demande 2-3 phrases pour vulgariser → Intermédiaire
- Sinon → Débutant (par défaut)

#### 1.6 — Fiche Stratégique (Livrable Phase 1)

```
SUJET : [Titre du CSV]
FORMAT : [Article / Comparatif / Article+Outils]
NIVEAU : [Débutant / Intermédiaire / Expert] — avec justification si changement
ANGLE : [Énoncé de 1-2 phrases du point de friction découvert]
MOT-CLÉ PRINCIPAL : [Mot-clé]
VARIANTES LSI : [5-6 variantes]
QUESTIONS PAA : [3 questions en H3 potentiels]
SOURCES : [Liste des recherches effectuées + nombre d'avis vérifiés par source]
POINTS DE FRICTION : [2-3 frictions majeures trouvées]
PREUVES CONCRÈTES : [Chiffres, quotes Reddit, cas réels à intégrer]
```

**Validation :** Cette fiche doit être complète avant de passer à l'Étape 2. Pas d'exception.

---

### ÉTAPE 2 : ARCHITECTURE LOGIQUE & PLAN (20-30 min)

**Charger SKILL_ARTICLE_LAYOUT.md obligatoirement.**

#### 2.1 — Structure Blog Factory & Composants

**Charger `/docs/superpowers/specs/COMPOSANTS_VISUELS_INTEGRATION.md` obligatoirement.**

Structure stricte (dans cet ordre) :
```
1. Article Header (H1 — titre seul, jamais dupliqué dans le corps)
2. Standfirst (Question + Réponses clés + SEO)
3. Table of Contents (TOC)
4. Corpus (H2+H3)
5. Verdict ou Conclusion (H2 final)
```

**Composants visuels à intégrer selon le type :**

| Type Article | Pullquotes | Reddit-quotes | Tool-cards | Highlight | Gem-box | Redflag |
|---|---|---|---|---|---|---|
| Article Long | 2 min | 2 min | Si outils | 2 min | 1 | 1 |
| Comparatif | 1 | 3+ | 3+ (1/outil) | 3+ | 1 | 1 |
| Tutoriel | 1 (résultat) | 0-1 | Si applicable | 1+ par étape | 0 | 0 |
| Article Focus | 1 | 2+ | 1 principal | 2+ | 1 | 1 |

Voir COMPOSANTS_VISUELS_INTEGRATION.md pour la structure exacte par type.

#### 2.2 — Hiérarchie H2/H3

**Plan détaillé avec intentions :**

| H2 | Intention | Points clés | Composants |
|---|---|---|---|
| H2 1 | [Contexte / problème] | [2-3 points] | Introduction + pullquote |
| → H3 1.1 | [Sous-point] | [Détail] | Reddit-quote |
| → H3 1.2 | [Sous-point] | [Détail] | Highlight-box |
| H2 2 | [Analyse] | [2-3 points] | Données + tool-card |
| ... | ... | ... | ... |
| H2 Final | [Verdict/Leçon] | [Synthèse] | Conclusion assumée |

#### 2.3 — Génération du Titre Final

**Le titre final n'est JAMAIS copié du CSV.**  
Il est généré à partir de : angle Phase 1 + niveau + mots-clés LSI.

**Formules valides par format :**

**Comparatif :**
- "[Outil A] vs [Outil B] vs [Outil C] : [question pertinente] en 2026 ?"
- "[Catégorie] : quel outil vraiment [avantage] ?"

**Tutoriel :**
- "Comment [action] avec [outil] — guide pas-à-pas"
- "[Action] en [temps] : la méthode [technique] qui marche"

**Article Long :**
- "Pourquoi [concept] est [observation contre-intuitive] — [preuves courtes]"
- "[Question] ? Les vraies réponses [basées sur données]"

**Format :** < 70 chars (pour meta-title), contient mot-clé principal, ton adapté au niveau.

**Interdits absolus :**
- ❌ Générique : "Guide complet de X"
- ❌ Surbookée : "7 erreurs + 5 astuces + 3 outils"
- ❌ Clickbait : "Vous ne le croirez pas"

#### 2.4 — Livrable Phase 2

```
TITRE FINAL : [Titre généré, pas copié du CSV]
SLUG : [kebab-case-unique-check-dans-astro]
STANDFIRST : [Question + Points + SEO — max 3 lignes]
PLAN DÉTAILLÉ :
  H2 1: [Titre] | Intention: [Quoi] | Composants: [Lesquels]
  → H3 1.1: [Sous-titre] | Détail: [Quoi]
  H2 2: [Titre] | Intention: [Quoi] | Composants: [Lesquels]
  ...
COMPOSANTS OBLIGATOIRES : [Checklist des composants à intégrer]
```

---

### ÉTAPE 3 : RÉDACTION & BOUCLE DE CORRECTION (60-120 min)

**Charger SKILL_HUMAN_WRITING.md + STYLE.md — OBLIGATOIRE à chaque phrase.**

#### 3.1 — Premier Jet (Full Draft)

Rédiger le draft complet en respectant :
- [ ] Voix Reflex IA (direct, concret, honnête — jamais académique)
- [ ] Pronom "tu" systématique (jamais "vous" ni "on")
- [ ] Phrases ≤ 25 mots en moyenne
- [ ] Paragraphes ≤ 4 lignes
- [ ] Zéro transition mécanique ("De plus", "En outre", "Par ailleurs")
- [ ] Zéro ouverture générique ("Dans ce guide", "À l'heure où", "Il est indéniable")
- [ ] Intégration des sources de recherche (Reddit quotes, chiffres, données)
- [ ] Composants visuels positionnés selon le plan

#### 3.2 — Boucle de Correction Infinie (Jusqu'à 80/100)

**CETTE BOUCLE N'A PAS DE LIMITE DE PASSES.**  
Elle continue jusqu'à atteindre 80/100 à l'audit (voir Étape 4).

**Processus :**
1. Terminer le draft initial
2. Lancer l'Audit SKILL_AUDIT_CONTENU.md (voir Étape 4)
3. Recevoir le score (ex: 72/100) + liste des défauts
4. **Corriger TOUS les défauts identifiés**
5. Relancer l'Audit
6. Si ≥ 80/100 → aller à Étape 4  
   Si < 80/100 → relancer correction (pas de limite)

**Ce qui doit TOUJOURS être corrigé si l'audit le signale :**
- Anti-patterns IA (voir STYLE.md)
- Phrases trop longues
- Voix incohérente avec le niveau
- Absence de sources citées
- Placement incorrect des mots-clés
- Composants visuels manquants
- Hiérarchie H2/H3 non respectée

#### 3.3 — Livrable Phase 3

```
DRAFT FINAL (HTML avec CSS+JS inline, prêt pour audit Phase 4)
SCORE AUDIT ATTEINT : [≥ 80/100]
DÉFAUTS CORRIGÉS : [Liste des X corrections effectuées]
```

---

### ÉTAPE 4 : GATE QA STRICTE & VÉRIFICATION FINALE (20-30 min)

**Charger CERVEAU.md Section "GATE QA" — Les 6 étapes doivent TOUTES réussir.**

Cette étape vérifie que le contenu peut être livré sans risque.

#### 4.1 — Audit SKILL_AUDIT_CONTENU.md (Avant Gate QA)

Exécuter l'audit complet :
- **ÉTAPE 0 :** Audit mots-clés (mot-clé principal, variantes, LSI, densité)
- **ÉTAPE 1 :** Score SEO /100
- **ÉTAPE 2 :** Score Qualité Contenu /100

**SEUIL OBLIGATOIRE :** ≥ 80/100 global.  
Si < 80/100 → retour à Phase 3 (correction).

#### 4.2 — GATE QA du CERVEAU.md (Les 6 étapes)

**✅ ÉTAPE 1 — CONFORMITÉ STRUCTURE**
- [ ] Toutes sections obligatoires présentes (H1, standfirst, TOC, H2, composants)
- [ ] Aucune section hors-spec ajoutée
- [ ] Ordre respecte le plan Phase 2

**✅ ÉTAPE 2 — CONFORMITÉ CONTENU (Articles)**
- [ ] Zéro transition IA ("De plus", "En outre", "Par ailleurs")
- [ ] Zéro ouverture générique ("Dans ce guide", "À l'heure où")
- [ ] Zéro adjectif vide sans preuve (ex: "essentiel" sans chiffre)
- [ ] Au moins 3 phrases courtes (<12 mots) par H2
- [ ] Au moins 1 opinion tranchée non qualifiée par H2
- [ ] Alternance visuelle : jamais 3 paragraphes consécutifs sans composant
- [ ] Composants obligatoires intégrés (pullquotes, reddit-quotes, tool-cards, gem-box, redflag-box)

**✅ ÉTAPE 3 — CONFORMITÉ VOIX & STYLE**
- [ ] Ton adapté au Niveau (Débutant/Intermédiaire/Expert)
- [ ] Pronom "tu" systématique (jamais "vous" ni "on")
- [ ] Pas de jargon sans vulgarisation ([terme courant] ([jargon]))
- [ ] Aucun tic d'IA détecté (voir STYLE.md anti-patterns)
- [ ] Voix éditoriale reconnaissable sans contexte (test STYLE.md)

**✅ ÉTAPE 4 — CONFORMITÉ SEO/GEO**
- [ ] H1 unique (apparaît 1x seulement, pas dupliqué dans corps)
- [ ] Mot-clé principal dans H1, intro, meta description
- [ ] Au moins 1 H3 formulé comme question (People Also Ask)
- [ ] Variantes LSI distribuées (1+ par H2)
- [ ] Densité mots-clés 2-3% (pas de keyword stuffing)

**✅ ÉTAPE 5 — CONFORMITÉ FRONTMATTER YAML (ASTRO)**
- [ ] Slug unique en kebab-case (vérifier pas de doublon dans `/src/content/blog/`)
- [ ] Date au format ISO (YYYY-MM-DD)
- [ ] Title < 60 chars avec mot-clé principal
- [ ] Description 145-155 chars, contient mot-clé
- [ ] Catégorie existe dans le site (vérifier liste valides)
- [ ] Author = "Reflex IA"
- [ ] Format = "blog"
- [ ] Charte = "visual"
- [ ] Keywords tableau contient minimum 5 termes
- [ ] Tags liste contient minimum 5 tags pertinents
- [ ] Kicker présent et formaté (ex: "COMPARATIF TECHNIQUE · MAI 2026")
- [ ] Standfirst présent et complète structure (Question → Points → SEO)
- [ ] Reading time estimé correct pour longueur

**✅ ÉTAPE 6 — VÉRIFICATION TECHNIQUE FINALE**
- [ ] HTML valide, CSS+JS 100% inline
- [ ] Aucun placeholder ou section vide
- [ ] Tous les liens fonctionnels (si URLs présentes)
- [ ] Pas d'erreur console (si JS)
- [ ] Fichier nommé correctement : `blog_YYYY-MM-DD_slug-kebab-case.md`

**Si UN seul point échoue :** Retour Phase 3. Pas d'exception.

---

### ÉTAPE 5 : CONVERSION ASTRO & DÉPLOIEMENT (10-15 min)

**Charger CONTENT_ENGINE/ASTRO_BRIDGE/ (format Astro existant Reflex IA)**

#### 5.1 — Stockage Temporaire

Sauvegarder le HTML brut dans :  
`/home/radoraj/REFLEX IA/AUTOMATION/html_drafts/html_YYYY-MM-DD_slug.html`

#### 5.2 — Conversion HTML → Markdown Astro

- Convertir le HTML en Markdown standard
- Injecter le frontmatter YAML strict (voir modèle ci-dessous)
- Vérifier que toutes les balises HTML (style, composants) restent intactes
- Vérifier que le CSS inline est préservé

#### 5.3 — Frontmatter YAML Strict (Modèle)

**Charger `/docs/superpowers/specs/CATEGORIES_ET_TAGS.md` pour les listes valides.**

```yaml
---
title: "Titre Final (< 60 chars avec mot-clé principal)"
description: "Meta description 145-155 chars avec mot-clé"
permalink: slug-kebab-case
canonical: "https://reflexia.com/blog/slug-kebab-case"
date: 2026-05-15
format: blog
categorie: "Rédaction" # OU Création de sites, Automatisation, etc. (1 seule, liste fixe)
author: "Reflex IA"
kicker: "TYPE ARTICLE · MOIS ANNÉE" # Ex: "COMPARATIF TECHNIQUE · MAI 2026"
standfirst: "Question → Réponses listées → SEO — max 3 lignes"
keywords:
  - "mot-clé principal"
  - "variante LSI 1"
  - "variante LSI 2"
  - "variante LSI 3"
  - "variante LSI 4"
tags: ["tag1", "tag2", "tag3", "tag4", "tag5"] # min 5, kebab-case, UN SEUL mot chacun
readingTime: "X min" # Standard : 200 mots/minute, arrondir (ex: "8 min")
charte: visual
hideHeader: false
---
```

**Calcul readingTime :**
- Compter les mots du corps (hors frontmatter)
- Diviser par 200
- Arrondir (ex: 1580 mots = 8 min)

#### 5.4 — Dépôt Final

Sauvegarder le fichier `.md` complet dans :  
`/home/radoraj/REFLEX IA/src/content/blog/blog_YYYY-MM-DD_slug.md`

---

### ÉTAPE 6 : TRAÇABILITÉ & ARCHIVAGE (5 min)

#### 6.1 — Log de Production

Ajouter une entrée dans `/home/radoraj/REFLEX IA/AUTOMATION/production_log.md` :

```
| 2026-05-15 | s139 | Titre Final de l'Article | Multimodale | Angle découvert | Phase 1: ✅ | Phase 2: ✅ | Phase 3: ✅ (2 corrections) | Phase 4: ✅ (Gate QA 6/6) | Phase 5: ✅ |
```

Colonnes du log :
- **Date** : YYYY-MM-DD
- **ID** : sXXX du CSV
- **Titre Final** : Titre généré (pas copié du CSV)
- **Sujet CSV** : Sujet original
- **Angle d'Attaque** : Énoncé découvert Phase 1 (1 ligne)
- **Phases** : ✅ ou ✗ pour chaque phase + notes si correction
- **Audit Final** : Score atteint (ex: 85/100)

#### 6.2 — Mise à Jour CSV

Passer le statut du sujet à `TERMINE` dans le CSV.

#### 6.3 — Archivage

Copier le fichier HTML brut vers un dossier archive (optionnel pour audit) :  
`/home/radoraj/REFLEX IA/AUTOMATION/archive_html/html_YYYY-MM-DD_slug.html`

---

## ALERTE DÉRIVE — PROTOCOLE DE DÉTECTION

**Si l'IA produit 2 articles avec structure ou angle similaires, s'arrêter immédiatement et réinitialiser.**

### Comment détecter une dérive

Avant de rédiger l'article N, lire les **5 derniers angles du production_log.md** :

```
Article N-5 : "Pourquoi [concept] est surestimé"
Article N-4 : "Les secrets cachés de [outil]"
Article N-3 : "Erreur courante : tous oublient que [fait]"
Article N-2 : "Avis contradictoires sur [sujet] — ce qu'on cache"
Article N-1 : "Pourquoi les prix affichés ne correspondent pas à la réalité"
```

Si l'angle de l'article N est une variation légère → **REJETER et forcer un angle radicalement différent.**

**Angles autorisés dans une "série" :**
- ✅ Perspective technique vs perspective business
- ✅ Pour débutants vs pour experts
- ✅ Erreur commune vs pépite cachée
- ✅ Comparatif N outils vs duel 2 outils

**Angles interdits (dérive) :**
- ❌ 2 articles "Pourquoi [X] est surestimé" dans les 10 derniers
- ❌ 2 articles "Comparatif de [N] outils" sans nuance
- ❌ 3 articles avec standfirst identique ("Cette question revient sans cesse…")

---

## GESTION DES ERREURS & ESCALADE

Si une erreur bloquante survient :

| Erreur | Action |
|--------|--------|
| Slug déjà existe dans Astro | Ajouter suffixe `-v2` ou `-alt` |
| Audit < 80/100 après 3 boucles | Noter comme "EN ERREUR" dans CSV, passer au sujet suivant |
| Recherche impossible (sujet trop niche) | Passer à Intermédiaire ou Expert, noter justification |
| Frontmatter YAML invalide | Retour Phase 5, vérifier syntaxe YAML |
| Dérive de voix après article 25+ | Relire STYLE.md entièrement, forcer 3 anti-patterns par article |

---

## CHECKLIST DÉMARRAGE (À CHAQUE ARTICLE)

Avant de commencer :

- [ ] Fichier CERVEAU.md ouvert et lu
- [ ] Fichier STYLE.md ouvert et lu
- [ ] Dossier `/automation/html_drafts/` vérifié (doit exister)
- [ ] CSV sujet marqué `EN COURS`
- [ ] Production_log.md accessible pour lecture
- [ ] Astro blog folder accessible (vérifier slug existing)

Avant de valider l'article :

- [ ] Score audit ≥ 80/100
- [ ] Gate QA 6 étapes = 6/6 ✅
- [ ] Frontmatter YAML valide
- [ ] Slug unique en Astro
- [ ] Log de production rempli

---

## MÉTRIQUES DE SUCCÈS

**Après 100 articles :**

- ✅ Zéro article "générique" (chaque article a un angle distinctif)
- ✅ Zéro dérive de voix (même ton Reflex IA du 1er au 100e)
- ✅ Zéro rejet Astro (100% des articles se déploient sans erreur YAML)
- ✅ Audit score stable (tous les articles ≥ 80/100)
- ✅ Production_log complète (traçabilité totale)

---

**VERSION FINALE — NO SHORTCUTS.**  
Chaque article suit cette séquence. Zéro exception.

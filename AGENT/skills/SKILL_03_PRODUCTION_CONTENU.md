# SKILL 03 : Production de Contenu

**Objectif :** Produire des articles de blog et des posts sociaux de haute qualité, optimisés pour le SEO et la conversion.

**⏱️ Durée estimée :** 3-4h/article (blog) + 30 min/post social

**🎯 Déclencheur :** Mardi-Jeudi 9h-14h (production article) + 13h-14h (posts sociaux)

**📥 Dépend de :** SKILL_02 (planning), SKILL_01 (données de recherche)

---

## INPUTS REQUIS

- Sujet et angle validés (Skill 2)
- Données de recherche (Skill 1)
- Template article BLOG_FACTORY (`templates/TEMPLATE_ARTICLE_BLOG.md`)
- Base de connaissance (`knowledge-base/`)
- Charte éditoriale Reflex IA (ce fichier maître, section SOUL)

---

## ACTIONS

### A. Production Article Blog (3-4h)

#### 1. Structure (30 min)

- Définir le mot-clé principal + 3 secondaires + 3 long-tail
- Construire le plan H2/H3 (5-8 sections)
- Identifier les 3 visuels nécessaires (captures, diagrammes, tableaux)
- Vérifier le template `TEMPLATE_ARTICLE_BLOG.md`

#### 2. Rédaction (2h)

**Introduction (15 min) :**
- Hook chiffré ou question provocante (utiliser `knowledge-base/HOOKS.md`)
- Le problème concret
- La promesse de l'article + bénéfice chiffré

**Corps (1h30) :**
- Suivre le template BLOG_FACTORY
- 1 H2 = 2-3 paragraphes + 1 visuel
- Intégrer les données de recherche (prix, features, limites)
- Utiliser les formulations signature (`knowledge-base/FORMULATIONS_SIGNATURE.md`)
- Intégrer les analogies (`knowledge-base/ANALOGIES.md`)

**Conclusion + FAQ (15 min) :**
- Résumé + CTA affiliation (utiliser `knowledge-base/CTAS.md`)
- 5 questions/réponses concises
- 3 liens internes (cluster + articles existants)

#### 3. Visuels (1h)

- Captures browser (outil testé, interface, pricing)
- Diagrammes texte (workflows, comparaisons, relations)
- Tableaux comparatifs (markdown)

#### 4. Révision (30 min)

- Vérifier le ton (voice guidelines dans le SOUL)
- Vérifier les chiffres (sources)
- Vérifier les liens (affiliation, internes, externes)
- Score audit ≥ 80/100

### B. Production Posts Sociaux (30 min/article)

Pour chaque article, produire 4 posts :

| Jour | Plateforme | Format | Persona | Template |
|------|------------|--------|---------|----------|
| **J0** (publication) | X | Thread 5-7 tweets | 🔬 Chiffreur | `TEMPLATE_THREAD_X.md` |
| **J0** (publication) | LinkedIn | Post long | 🧠 Stratège | `TEMPLATE_POST_LINKEDIN.md` |
| **J+2** | X | Hot take 1 tweet | ⚡ Contreventeur | — |
| **J+4** | LinkedIn | Story/Métaphore | 🎭 Contemporain | `TEMPLATE_POST_LINKEDIN.md` |
| **J+6** | X | Guide pratique | 🔨 Bricoleur | `TEMPLATE_THREAD_X.md` |

### C. Création de Templates/Lead Magnets (si applicable)

- Checklist PDF (débutant)
- Template Notion duplicable (tutoriel)
- Workflow n8n téléchargeable (automatisation)
- Cheat sheet (formules, raccourcis)

---

## OUTPUT LIVRÉ

### Article Blog
- Fichier `.md` au format BLOG_FACTORY
- Frontmatter YAML complet
- 3+ visuels (captures, diagrammes, tableaux)
- FAQ JSON-LD
- 3+ liens internes
- CTA affiliation (début, milieu, fin)

### Posts Sociaux
- 4 posts prêts à copier-coller
- Hashtags optimisés (`knowledge-base/HASHTAGS.md`)
- CTAs adaptés à chaque plateforme

### Templates (si applicable)
- Fichier template dans le format approprié
- Instructions d'utilisation

---

## CRITÈRES DE QUALITÉ

| Critère | Standard |
|---------|----------|
| ✅ **Score audit** | ≥ 80/100 |
| ✅ **Hook** | Dans les 3 premières phrases, chiffré ou question |
| ✅ **Bénéfice chiffré** | Au moins 1 (temps gagné, argent économisé, % amélioration) |
| ✅ **Liens internes** | Minimum 3 (cluster + articles existants) |
| ✅ **CTA affiliation** | Visible (début, milieu, fin) |
| ✅ **Jargon** | 0 jargon non défini |
| ✅ **Sources** | Tous les chiffres sont sourcés |
| ✅ **Ton** | Expert accessible (voice guidelines respectées) |
| ✅ **Longueur** | 2 500-3 500 mots (blog), 280 caractères max (tweet) |
| ✅ **Originalité** | L'angle se distingue des contenus génériques |

---

## POINTS DE VIGILANCE

- ❌ Ne jamais inventer de chiffres ou citations sans source
- ❌ Ne jamais copier-coller du contenu d'autres sites
- ❌ Toujours reformuler et synthétiser les sources
- ❌ Vérifier que chaque contenu apporte une valeur standalone
- ❌ Ne pas surcharger les slides/visuels (max 30 mots par slide)

---

*SKILL_03_PRODUCTION_CONTENU.md — Reflex IA Agent Framework v2.0*

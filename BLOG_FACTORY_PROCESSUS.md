# BLOG_FACTORY PROCESSUS STRICT
> Checklist pour CHAQUE article blog Reflex IA. À suivre à 100%, phase par phase.

---

## 🎯 AVANT DE COMMENCER

- [ ] Article demandé ? (utilisateur dit "crée un article sur X")
- [ ] CERVEAU.md chargé ? (BLOG_FACTORY skills)
- [ ] SKILL_RESEARCH chargé ?
- [ ] SKILL_ARTICLE_LAYOUT chargé ?
- [ ] SKILL_HUMAN_WRITING chargé ?
- [ ] SKILL_SEO_GEO chargé ?

**Si l'une de ces cases est vide → STOP. Charge d'abord.**

---

## PHASE 0️⃣ : QUESTIONS MINING

**Quoi faire :**
- Chercher PAA Google (People Also Ask)
- Chercher Reddit posts en questions
- Identifier angles manqués
- Lister 10-15 questions authentiques

**Output :**
```
/tmp/.../scratchpad/PHASE0_questions_mining.md
```

**Validation utilisateur :**
- [ ] "OK" → Continue
- [ ] "Améliore" → Refais la phase 0

---

## PHASE 1️⃣ : RECHERCHE WEB RÉELLE

**Quoi faire :**
- WebSearch 4-6 requêtes (SKILL_RESEARCH Section A + D)
- G2, Capterra, Reddit, pricing officielles
- Extraire UNIQUEMENT données vérifiées
- Noter sources

**Output :**
```
/tmp/.../scratchpad/PHASE1_recherche_reelle.md
```

**Contenu requis :**
- [ ] Pricing réel 2026 (tous outils)
- [ ] G2/Capterra ratings
- [ ] 5+ citations Reddit authentiques
- [ ] Limitations documentées
- [ ] Cas d'usage terrain
- [ ] Sources explicitement listées

**Validation utilisateur :**
- [ ] "OK" → Continue
- [ ] "Trop pauvre" → Refais la phase 1

---

## PHASE 2️⃣ : RÉDACTION

**Quoi faire :**
- Rédiger avec UNIQUEMENT données Phase 1
- Respecter SKILL_ARTICLE_LAYOUT
- Respecter SKILL_HUMAN_WRITING
- Respecter SKILL_SEO_GEO

**Composants obligatoires ✅ (15/15) :**
- [ ] Reading-bar
- [ ] Article-header (généré Astro, PAS dans body)
- [ ] Introduction empathie + questions utilisateur
- [ ] Highlight-box (intro-besoin)
- [ ] Toc-box (sommaire avec ancres)
- [ ] Needs-framework (4-5 critères)
- [ ] H2 sections détaillées (3+)
- [ ] 2+ Pullquotes
- [ ] 2+ Reddit-quotes authentiques
- [ ] Gem-box (pépite)
- [ ] Redflag-box (3-4 items)
- [ ] Verdict-table(s)
- [ ] FAQ section + JSON-LD
- [ ] Article-footer
- [ ] Maillage interne (3+ liens)

**Format obligatoire :**
- [ ] Fichier .md avec `charte: rich`
- [ ] Zéro CSS inline
- [ ] Zéro `<style>` blocks
- [ ] Zéro `<script>` (sauf FAQ JSON-LD)
- [ ] Header PAS dans body (Astro génère)
- [ ] HTML pur seulement

**Validation utilisateur :**
- [ ] "OK" → Continue
- [ ] "Manque X" → Ajoute X et re-propose

---

## PHASE 3️⃣ : AUDIT QUALITÉ

**Quoi faire :**
- Vérifier 5 critères SKILL_AUDIT_CONTENU.md
- Calculer score 0-100

**Critères (poids) :**
- [ ] SEO Technique (20%) - title < 60c, meta 145-155c, H1/H2/H3, keyword placement
- [ ] Qualité Contenu (25%) - arguments étayés, données vérifiées, sources citées
- [ ] Facilité Lecture (20%) - phrases courtes, alternance composants, scan rapide
- [ ] Rétention (20%) - accroche choc, storytelling, variété registres, CTA
- [ ] Détection IA (15%) - zéro transitions IA, voix humaine, pas d'adjectifs vides, pas d'anecdotes inventées

**Score requis :** >= 80/100 ✅

**Output :**
```
/tmp/.../scratchpad/PHASE3_audit_scoring.md
```

**Si score < 80 :**
- [ ] Identifier 3 défauts principaux
- [ ] Corriger
- [ ] Re-audit

**Validation utilisateur :**
- [ ] "OK" → Phase 4
- [ ] "Re-score X" → Corrige + re-audit

---

## PHASE 4️⃣ : PUBLICATION

**Quoi faire :**
- [ ] Supprimer ancien article (si existait)
- [ ] Renommer fichier final en `blog_YYYY-MM-DD_[slug].md`
- [ ] Git add + commit (message détaillé)
- [ ] Git push origin main
- [ ] Build Astro (`npm run build`)
- [ ] Vérifier "43 page(s) built" (ou +1 vs avant)
- [ ] Vérifier HTML généré (size, no errors)

**Output :**
```
/dist/blog/[slug]/index.html
```

**Checklist finale :**
- [ ] URL live : `/blog/[slug]/`
- [ ] Build success (43 pages)
- [ ] Git push réussi
- [ ] HTML size > 20K
- [ ] Pas d'erreurs Astro

---

## ❌ ERREURS À NE PAS FAIRE

- ❌ Passer Phase 0 (questions)
- ❌ Passer Phase 1 (recherche web)
- ❌ Générer sans données Phase 1
- ❌ Oublier composants (14/15 = fail)
- ❌ Mettre `<header>` dans body (Astro le génère)
- ❌ Audit < 80/100 = ne pas publier
- ❌ Publier avant test build
- ❌ Oublier maillage interne

---

## 📋 CHECKLIST FINAL (AVANT DE DIRE "FINI")

- [ ] PHASE 0 validée par utilisateur
- [ ] PHASE 1 validée par utilisateur
- [ ] PHASE 2 validée par utilisateur
- [ ] PHASE 3 score >= 80/100
- [ ] PHASE 4 live en production
- [ ] Article accessible via `/blog/[slug]/`
- [ ] Git push réussi
- [ ] Build Astro réussi

**Si toutes les cases sont cochées → Article FINI.**

---

## 🔗 RÉFÉRENCES

- `./BLOG_FACTORY_SKILLS/CERVEAU.md`
- `./BLOG_FACTORY_SKILLS/SKILL_RESEARCH.md`
- `./BLOG_FACTORY_SKILLS/SKILL_ARTICLE_LAYOUT.md`
- `./BLOG_FACTORY_SKILLS/SKILL_HUMAN_WRITING.md`
- `./BLOG_FACTORY_SKILLS/SKILL_SEO_GEO.md`
- `./BLOG_FACTORY_SKILLS/SKILL_AUDIT_CONTENU.md`

---

**Créé :** 2026-08-01
**Version :** 1.0 (strict - pas de déviation)
**Statut :** Obligatoire pour TOUS les articles Reflex IA blog

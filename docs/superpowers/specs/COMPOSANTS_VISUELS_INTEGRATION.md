# COMPOSANTS VISUELS — INTÉGRATION & STRUCTURE

**Guide d'intégration des composants visuels selon le type d'article.**

---

## Composants disponibles (du SKILL_ARTICLE_LAYOUT.md)

```
1. Pullquote — citation importante extraite du corps
2. Reddit-quote — citation authentique Reddit avec icône
3. Highlight-box — note importante, conseil, piège à éviter
4. Tool-card — présentation d'un outil avec logo, features, pricing
5. Gem-box — pépite, insight rare, secret non-évident
6. Redflag-box — avertissement, problème, limitation
7. Table of Contents (TOC) — sommaire clickable
8. FAQ section — Q&A format (optionnel)
```

---

## Intégration par type d'article

### TYPE 1 — ARTICLE LONG (Section A, pas comparatif, pas tuto)

**Composants obligatoires :**
- [ ] TOC (table of contents)
- [ ] Minimum 2 Pullquotes
- [ ] Minimum 2 Reddit-quotes
- [ ] Minimum 1 Gem-box
- [ ] Minimum 1 Redflag-box
- [ ] Minimum 2 Highlight-boxes

**Structure typique :**
```
H1 Titre
Standfirst
TOC

H2 Intro + Pullquote 1
  H3 Sous-point
  → Highlight-box (si conseil/piège)

H2 Analyse
  H3 Données
  → Reddit-quote 1
  → Highlight-box

H2 Cas d'usage
  → Gem-box (insight non-évident)
  → Reddit-quote 2

H2 Limitations/Risques
  → Redflag-box
  → Pullquote 2

H2 Conclusion
```

---

### TYPE 2 — COMPARATIF N OUTILS (Section A)

**Composants obligatoires :**
- [ ] TOC
- [ ] Tableau comparatif (HTML table ou markdown)
- [ ] Tool-cards (1 par outil évalué) — minimum 3
- [ ] Reddit-quotes (1-2 par outil populaire)
- [ ] Highlight-boxes (cas d'usage de chaque outil)
- [ ] Gem-box (outil sous-estimé)
- [ ] Redflag-box (pièges communs)
- [ ] Pullquote (synthèse comparative)

**Structure typique :**
```
H1 Titre
Standfirst
TOC

H2 Vue d'ensemble
  → Tableau comparatif (G2 scores, prix, etc.)

H2 Pour qui chaque outil
  → Highlight-boxes (3 profils)

H2 Outil 1 — [Nom]
  → Tool-card (logo, features, pricing)
  → Reddit-quote
  → Cas d'usage

H2 Outil 2 — [Nom]
  → Tool-card
  → Reddit-quote
  → Cas d'usage

H2 Outil 3 — [Nom]
  → Tool-card
  → Reddit-quote

H2 Pépite (sous-estimé)
  → Gem-box

H2 Pièges courants
  → Redflag-box(s)
  → Pullquote (synthèse)

H2 Verdict
```

---

### TYPE 3 — TUTORIEL (Section C)

**Composants obligatoires :**
- [ ] TOC
- [ ] Étapes numérotées (H3, action concrète)
- [ ] Highlight-boxes (pièges par étape)
- [ ] Minimum 1 Pullquote (résultat final)
- [ ] Screenshots OU descriptions textuelles (si pics disponibles)

**Structure typique :**
```
H1 Titre
Standfirst
TOC

H2 Ce que tu vas accomplir
  → Pullquote (résultat clair)

H2 Prérequis

H2 Durée estimée

H2 Étapes
  H3 Étape 1 — [Action concrète]
    → Texte action + résultat attendu
    → Highlight-box (piège si applicable)
    
  H3 Étape 2
    → ...

H2 Variantes (si applicable)

H2 Résultat final & Prochaine étape
```

---

### TYPE 4 — ARTICLE FOCUS (1 outil + contexte)

**Composants obligatoires :**
- [ ] TOC
- [ ] Tool-card principal (détaillé, large)
- [ ] Minimum 2 Reddit-quotes
- [ ] Tableau comparatif rapide (outil principal vs 2-3 concurrents)
- [ ] Highlight-boxes (cas d'usage, limitations)
- [ ] Gem-box (force cachée)
- [ ] Redflag-box (faiblesse honnête)
- [ ] Pullquote (verdict)

**Structure typique :**
```
H1 Titre
Standfirst
TOC

H2 Présentation [Outil]
  → Tool-card principal
  → Reddit-quote 1

H2 Vs concurrents (tableau rapide)
  → 4x3 tableau simplifié

H2 Cas d'usage réels
  → Highlight-boxes

H2 La force cachée
  → Gem-box

H2 Limitations à connaître
  → Redflag-box
  → Reddit-quote 2

H2 Notre verdict
  → Pullquote (synthèse)
```

---

## Intégration HTML/Markdown

Tous les composants restent en HTML **inline** dans le fichier `.md` Astro :

```markdown
---
title: "..."
---

# Titre

<div class="pullquote">
Citation importante du contexte
</div>

## Sous-section

Texte normal.

<div class="highlight-box">
💡 Conseil : ceci est une boîte mise en évidence
</div>

<div class="reddit-quote">
<div class="reddit-header">
  <span class="reddit-icon">🔗</span>
  <strong>u/username</strong> • Reddit
</div>
Citation authentique Reddit...
</div>

<div class="tool-card">
[HTML structure du tool-card]
</div>
```

---

## Checklist avant Phase 5

- [ ] Tous les composants obligatoires du type présents
- [ ] HTML des composants est valide (balises fermées)
- [ ] CSS des composants est préservé (classes intact)
- [ ] TOC anchor links pointent vers les bonnes sections
- [ ] Aucun placeholder ou section vide
- [ ] Composants au bon endroit logique (pas random)

---

## Ressource visuelle

Consulter les articles existants dans `/REFLEX IA/src/content/blog/` :
- `blog_2026-05-14_openrouter-vs-ollama.md` — exemple Comparatif
- `article_plateformes_ia_native_2026.md` — exemple Article long
- Inspecter le CSS inline + structure HTML pour reproduire

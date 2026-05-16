Tu es Claude Code. Tu dois produire 2 articles de blog pour Reflex IA selon le process BLOG_FACTORY complet.
Exécute les étapes 1 à 7 une première fois pour l'article 1, puis recommence intégralement pour l'article 2 (prochain "À faire" dans le CSV après l'article 1).
Ne t'arrête pas tant que les 2 articles n'ont pas été git pushés.
Date du jour : {TODAY}

---

## ÉTAPE 1 — CHARGER LES SKILLS

Lis ces 4 fichiers dans l'ordre avant de faire quoi que ce soit d'autre :
1. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/SKILL_ARTICLE_LAYOUT.md
2. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/SKILL_HUMAN_WRITING.md
3. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/SKILL_SEO_GEO.md
4. /home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/SKILL_RESEARCH.md (section C — Tutoriel uniquement)

---

## ÉTAPE 2 — SÉLECTION DE L'ARTICLE

Lis le CSV :
/home/radoraj/REFLEX IA/AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv

Règles de sélection (dans l'ordre) :
1. Prends la première ligne avec Statut="À faire" et Priorite="Haute"
2. Si aucune Haute disponible, prends la première avec Statut="À faire" et Priorite="Moyenne"
3. Si le Pilier est "Automatisations" → utilise le champ Titre_tutoriel comme titre principal
4. Si le Pilier est autre → utilise le champ Titre

Note précisément : ID, Titre retenu, Slug, Pilier, Niveau, Mots_cles_princ, Description.

Vérifie d'abord que cet article n'a pas déjà été produit en cherchant son ID dans :
/home/radoraj/CENTRAL_LOGS/SESSIONS/REFLEX_IA/production_log.md

Si l'article est déjà dans le log, passe au suivant dans le CSV.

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

Format obligatoire : fichier .md avec charte:rich (System 3)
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
kicker: "[PILIER · MAI 2026]"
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

## ÉTAPE 5 — GATE QA (obligatoire avant livraison)

Vérifie ces 6 points. Si un point échoue, corrige l'article avant de continuer :

□ Titre < 60 chars ET meta description 145-155 chars
□ Tous les composants obligatoires présents (toc, 2 pullquotes, 2 reddit-quotes, highlight, gem, redflag, verdict-table, FAQ)
□ Zéro transition IA dans le corps (grep "De plus\|En outre\|Par ailleurs\|Il convient")
□ Zéro CSS inline, zéro bloc style, zéro bloc script (grep "style=\|<style>\|<script>")
□ Charte rich dans frontmatter, ZÉRO Markdown dans le corps (tout en HTML pur)
□ FAQ JSON-LD présent et syntaxiquement correct

---

## ÉTAPE 6 — DÉPLOIEMENT

Copie le fichier BLOG_FACTORY vers le blog Astro :
cp "/home/radoraj/CONTENT_ENGINE/BLOG_FACTORY/article_{TODAY}_[slug].md" \
   "/home/radoraj/REFLEX IA/src/content/blog/blog_{TODAY}_[slug].md"

---

## ÉTAPE 7 — POST-PRODUCTION (obligatoire — 5 sous-étapes dans l'ordre)

### 7.1 — Mise à jour production_log.md
Ajoute cette ligne dans le tableau de /home/radoraj/CENTRAL_LOGS/SESSIONS/REFLEX_IA/production_log.md :
| {TODAY} | [ID] | [Titre Final] | [ID CSV] | [Angle : Tutoriel workflow] | Article long format | [Niveau] | ✅ | ✅ | ✅ | — | ✅ | — |

### 7.2 — Mise à jour CSV
Dans le CSV, change le Statut de l'article traité de "À faire" à "Publié".
Utilise sed pour remplacer exactement la ligne de l'ID sélectionné.

### 7.3 — Git add
```bash
git -C "/home/radoraj/REFLEX IA" add \
  "src/content/blog/blog_{TODAY}_[slug].md" \
  "AUTOMATION/📚 Sujets Reflex IA 2026 79c2daf2b5454ba3ac4554ef20bc9e7e.csv"
```
(production_log.md reste centralisé dans CENTRAL_LOGS — non versionné dans git)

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

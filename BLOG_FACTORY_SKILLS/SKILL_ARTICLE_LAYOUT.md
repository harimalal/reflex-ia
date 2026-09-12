# SKILL_ARTICLE_LAYOUT.md — Mise en forme article de blog (System 3 — charte:rich)
# Charger pour : CAS 2 (article) et CAS 3 (article + comparatif)
# Références visuelles : article_landing_page_ia_2026.html · article_plateformes_ia_native_2026.html

---

## Principe fondamental

Un article ne contient jamais plus de 3 paragraphes consécutifs sans un composant visuel intercalé. Le texte brut en vrac est interdit, même bien structuré.

---

## FORMAT DE SORTIE — RÈGLE ABSOLUE (System 3)

Le fichier généré est un `.md` avec `charte: rich`.
**ZÉRO CSS inline. ZÉRO bloc `<style>`. ZÉRO bloc `<script>`.**
Le CSS est global (article-components.css) et chargé automatiquement par ArticleRichLayout.astro.
La barre de lecture est gérée par le layout — ne pas la réécrire.

Le fichier contient dans l'ordre :
1. Frontmatter YAML (avec `charte: rich` et `accent: #couleur`)
2. Reading bar HTML (une seule ligne)
3. Header HTML (article-header)
4. Corps de l'article : HTML pur avec composants (tool-card, gem-box, etc.) et SVG inline
5. Section FAQ HTML + bloc `<script type="application/ld+json">` pour le SEO
6. Footer HTML (article-footer)

Aucun fichier HTML intermédiaire.
Le fichier `.md` est livré directement dans `CONTENT_FACTORY/PROJETS/REFLEX_IA/` puis copié dans `REFLEX IA/src/content/blog/`.

---

## COULEUR ACCENT — choisir une par article

La couleur accent est déclarée dans le **frontmatter** (champ `accent:`), pas dans le CSS.
Elle contrôle : barre de lecture, kicker, bordure TOC, bordure pullquote, liens tool-examples et ratings, bordure plan highlight.

```
Bleu   : accent: "#3B82F6"
Vert   : accent: "#22C55E"
Rouge  : accent: "#EF4444"
Violet : accent: "#6C5CE7"
Orangé : accent: "#FF6B35"
```

Règle de choix : varier d'un article à l'autre. Ne pas utiliser la même couleur deux articles de suite.
Le fond du header reste toujours `#111` (noir) quelle que soit la couleur accent.

---

## RÈGLES ÉDITORIALES OBLIGATOIRES

### 1. Introduction par le besoin et l'empathie — TOUJOURS en premier

L'article doit impérativement commencer par une introduction orientée problématique utilisateur avant tout encart technique :
- **Storytelling court (1-2 paragraphes)** : Décrire une situation concrète, frustrante ou commune que le lecteur a vécue. Utiliser le "Je" et le "Tu" pour créer une connexion immédiate et montrer que tu comprends le point de douleur.
- **L'encart intro-besoin** : Répondre ensuite aux trois questions suivantes :
  - **Qu'est-ce que c'est ?** — définition courte et directe du sujet.
  - **À quoi ça sert ?** — le problème que ça résout, formulé depuis le point de vue du lecteur.
  - **Pour qui ?** — exemples concrets par activité/profil, avec la logique "si tu as [activité], alors tu en as besoin pour [raison précise]".

Format : Storytelling $\rightarrow$ Encart `intro-besoin` (highlight-box ou 3 paragraphes courts). Ne jamais supposer que le lecteur sait déjà de quoi on parle.

### 2. Liens vers des exemples/démos — OBLIGATOIRES pour chaque outil

Chaque outil analysé doit avoir au moins un lien cliquable vers un exemple de résultat (template live, démo publique, galerie officielle).

```html
<p class="tool-examples">
  <strong>Voir des exemples :</strong>
  <a href="[URL]" target="_blank" rel="noopener">[Description]</a> ·
  <a href="[URL]" target="_blank" rel="noopener">[Description 2]</a>
</p>
```

### 3. Composant "À retenir" — fond rouge, message prioritaire

C'est le message le plus important de la fiche outil. Toujours en rouge. Jamais "Mon verdict".

```html
<div class="tool-verdict">
  <strong>À retenir</strong>
  [Message clé, une à deux phrases directes.]
</div>
```

### 4. Phrase d'introduction avant le pricing

Avant chaque pricing-block, une phrase courte en prose qui contextualise le choix du plan.

```html
<p class="pricing-intro">Le plan recommandé pour [profil cible] : le plan [NOM], à [PRIX]/mois. Le plan gratuit existe mais [LIMITE PRINCIPALE].</p>
<div class="pricing-block">...</div>
```

### 5. Phrase d'introduction + lien source avant les ratings

```html
<p class="ratings-intro">Basé sur
  <a href="[URL G2]" target="_blank" rel="noopener">[X]+ avis vérifiés sur G2</a>
  et Capterra (données [mois] [année]).
</p>
<div class="ratings-block">...</div>
<p class="ratings-conclusion">[Synthèse honnête. Recommandation directe.]</p>
```

---

## STRUCTURE DU FICHIER .MD — gabarit complet (System 3)

**INTERDIT : bloc `<style>`, bloc `<script>`, CSS inline de quelque nature que ce soit.**
Le CSS vient de `article-components.css` (global). Le script reading-bar vient du layout.

```markdown
---
title: ""
description: ""
permalink: slug-kebab-case
date: YYYY-MM-DD
categorie: "Outils IA"
tags: []
readingTime: "X min"
charte: rich
accent: "#6C5CE7"
kicker: "CATÉGORIE · MOIS ANNÉE"
standfirst: "Question de l'audience ? Réponses : point 1, point 2, point 3. Keywords SEO."
keywords: ["mot-clé 1", "mot-clé 2"]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<header class="article-header">
<div class="container">
<div class="kicker">Catégorie · Sous-texte court</div>
<h1>Titre de l'article</h1>
<p class="standfirst">Résumé accrocheur en italique. Décrit ce que le lecteur va trouver.</p>
<div class="meta">
<span>Mois Année</span><span class="meta-dot">·</span><span>Lecture : ~X min</span><span class="meta-dot">·</span><span class="meta-tag">Tag 1</span><span class="meta-tag">Tag 2</span>
</div>
</div>
</header>

<div class="article-body">
<div class="container">

[CONTENU HTML PUR — composants + SVG inline — ZÉRO Markdown]

</div>
</div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>
<div class="faq-item">
  <h3>[Question 1 ?]</h3>
  <p>[Réponse directe.]</p>
</div>
</div>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "[Question 1]", "acceptedAnswer": { "@type": "Answer", "text": "[Réponse 1]" } }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<strong>[Titre article]</strong> · [N] outils testés · Sources : G2, Capterra, Reddit · [Date]
</div>
</footer>
```

---

## RÉFÉRENCE CSS — classes disponibles (ne pas réécrire, déjà dans article-components.css)

Le CSS est dans `REFLEX IA/src/styles/article-components.css`. Ne jamais le réécrire inline.
Classes disponibles (utiliser uniquement ces noms) :

```
Layout    : .rich-wrapper · .container
Navigation: .reading-bar · .reading-fill#rFill
Header    : .article-header · .kicker · .standfirst · .meta · .meta-dot · .meta-tag
Body      : .article-body · h2 · h3 · p · ul · ol · .sep
Contenu   : .pullquote · .highlight-box · .reddit-quote · .reddit-header · .reddit-icon · .reddit-meta · .reddit-body
Outil     : .tool-card · .tool-card-header · .tool-logo · .tool-card-meta · .tool-card-name · .tool-card-type
            .tool-score · .tool-score-num · .tool-score-label · .tool-examples · .tool-verdict
            .tool-pros-cons · .tool-pros · .tool-cons · .pro-dot · .con-dot
Pricing   : .pricing-intro · .pricing-block · .pricing-block-title · .pricing-plans · .pricing-plan
            .pricing-plan.highlight · .pricing-plan-name · .pricing-plan-price · .pricing-plan-note · .pricing-plan-badge
Ratings   : .ratings-intro · .ratings-block · .ratings-header · .ratings-source · .ratings-score-big
            .ratings-stars · .ratings-count · .ratings-row · .ratings-bar-label · .ratings-bar-track
            .ratings-bar-fill-pos · .ratings-bar-fill-neg · .ratings-tags · .ratings-tag-pos · .ratings-tag-neg
            .ratings-conclusion
SVG       : .score-snapshot · .snapshot-label
Spéciaux  : .gem-box · .redflag-box · .redflag-item · .verdict-table · .img-slot
FAQ       : .faq-section · .faq-item
Footer    : .article-footer
```

Référence visuelle complète : `REFLEX IA/src/styles/article-components.css`

---

## ANCIEN BLOC CSS (supprimé — archivé pour référence uniquement)

```
SUPPRIMÉ en System 3. Voir article-components.css.
Couleur accent : déclarer dans le frontmatter (accent: "#couleur"), pas en CSS.
```

---

## Composants visuels — templates HTML

### TOC box

```html
<div class="toc-box">
<h3>Sommaire</h3>
<ol>
  <li><a href="#id-1">Titre section 1</a></li>
  <li><a href="#id-2">Titre section 2</a></li>
</ol>
</div>
```

---

### Pull quote

```html
<div class="pullquote">Citation forte ou affirmation tranchée.</div>
```

Usage : 2 minimum par article. Jamais 2 consécutives dans la même section H2.

---

### Highlight box

```html
<div class="highlight-box"><strong>Note :</strong> [Point clé, mise en garde, transparence.]</div>
```

---

### Reddit quote

```html
<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/pseudo</strong> · r/subreddit · Mois Année</div>
  </div>
  <div class="reddit-body">"Citation exacte ou paraphrasée fidèlement."</div>
</div>
```

Usage : 2-3 max par article. Jamais 2 consécutives.

---

### Tool card (fiche outil)

```html
<div class="tool-card">
  <div class="tool-card-header">
    <div class="tool-logo" style="background:#[couleur-marque];">[IN]</div>
    <div class="tool-card-meta">
      <div class="tool-card-name">Nom de l'outil</div>
      <div class="tool-card-type">Type · Catégorie</div>
    </div>
    <div class="tool-score">
      <div class="tool-score-num">8.4</div>
      <span class="tool-score-label">/10</span>
    </div>
  </div>
  <p>[Description narrative 2-3 phrases. Cas d'usage réel. Ton direct.]</p>
  <p class="tool-examples"><strong>Voir des exemples :</strong> <a href="[URL]" target="_blank" rel="noopener">[Description]</a></p>
  <div class="tool-pros-cons">
    <div class="tool-pros">
      <h4>Points forts</h4>
      <ul>
        <li><span class="pro-dot"></span>Point fort 1</li>
        <li><span class="pro-dot"></span>Point fort 2</li>
      </ul>
    </div>
    <div class="tool-cons">
      <h4>Points faibles</h4>
      <ul>
        <li><span class="con-dot"></span>Limite 1</li>
        <li><span class="con-dot"></span>Limite 2</li>
      </ul>
    </div>
  </div>
  <p class="pricing-intro">[Phrase de contextualisation du pricing.]</p>
  <div class="pricing-block">
    <div class="pricing-block-title">Tarifs</div>
    <div class="pricing-plans">
      <div class="pricing-plan">
        <div class="pricing-plan-name">Gratuit</div>
        <div class="pricing-plan-price">0 €</div>
        <div class="pricing-plan-note">[Limites principales]</div>
      </div>
      <div class="pricing-plan highlight">
        <div class="pricing-plan-badge">Recommandé</div>
        <div class="pricing-plan-name">Pro</div>
        <div class="pricing-plan-price">29 € <span>/mois</span></div>
        <div class="pricing-plan-note">[Ce que ça inclut]</div>
      </div>
    </div>
  </div>
  <p class="ratings-intro">Basé sur <a href="[URL G2]" target="_blank" rel="noopener">[N]+ avis G2</a> et Capterra ([mois] [année]).</p>
  <div class="ratings-block">
    <div class="ratings-header">
      <div>
        <div class="ratings-source">G2</div>
        <div class="ratings-score-big">4.6</div>
        <div class="ratings-stars">★★★★★</div>
      </div>
    </div>
    <div class="ratings-row">
      <div>
        <div class="ratings-bar-label"><span>Facilité</span><span>91%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-pos" style="width:91%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Support</span><span>28%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-neg" style="width:28%"></div></div>
      </div>
    </div>
    <div class="ratings-tags">
      <span class="ratings-tag ratings-tag-pos">Rapide à prendre en main</span>
      <span class="ratings-tag ratings-tag-neg">Courbe d'apprentissage</span>
    </div>
  </div>
  <p class="ratings-conclusion">[Synthèse honnête. Recommandation directe pour l'audience cible.]</p>
  <div class="tool-verdict"><strong>À retenir</strong>[Message clé en 1-2 phrases directes.]</div>
</div>
```

---

### Score snapshot (SVG inline — après le 2e paragraphe de tool-card)

```html
<div class="score-snapshot">
  <div class="snapshot-label">Extrait du tableau comparatif</div>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 62" width="100%">
    <rect width="620" height="62" fill="#fffbef" rx="6"/>
    <!-- rang, logo, nom, pips critères, score, barre, badge -->
  </svg>
</div>
```

Fond SVG par rang : rang 1-2 `#fffbef` · rang 3 `#f0faf5` · autres `#f7f7f5`

---

### Gem box (pépite — 1 seule par article)

```html
<div class="gem-box">
  <h3>La pépite</h3>
  <p>[Outil sous-estimé. 2-3 raisons concrètes et terrain.]</p>
</div>
```

---

### Red flag box (3-4 items max)

```html
<div class="redflag-box">
  <h3>Red flags</h3>
  <div class="redflag-item"><strong>[Nom outil]</strong> — [Raison courte et honnête.]</div>
  <div class="redflag-item"><strong>[Nom outil]</strong> — [Raison courte et honnête.]</div>
</div>
```

---

### Verdict table

```html
<table class="verdict-table">
  <thead>
    <tr><th>Profil</th><th>Outil recommandé</th><th>Pourquoi</th></tr>
  </thead>
  <tbody>
    <tr><td>Profil 1</td><td>Outil A</td><td>Raison courte.</td></tr>
    <tr><td>Profil 2</td><td>Outil B</td><td>Raison courte.</td></tr>
  </tbody>
</table>
```

---

### Needs framework (cadre de critères — obligatoire avant le toc-box)

```html
<div class="needs-framework" id="criteres">
  <h3>[N] critères pour bien choisir votre [catégorie d'outil]</h3>
  <ul>
    <li>
      <span class="need-number">1</span>
      <span><strong>[Critère 1]</strong> — [Explication courte : ce que l'outil doit permettre, formulé depuis le besoin utilisateur.]</span>
    </li>
    <li>
      <span class="need-number">2</span>
      <span><strong>[Critère 2]</strong> — [Explication courte.]</span>
    </li>
    <li>
      <span class="need-number">3</span>
      <span><strong>[Critère 3]</strong> — [Explication courte.]</span>
    </li>
    <li>
      <span class="need-number">4</span>
      <span><strong>[Critère 4]</strong> — [Explication courte.]</span>
    </li>
    <li>
      <span class="need-number">5</span>
      <span><strong>[Critère 5]</strong> — [Explication courte.]</span>
    </li>
  </ul>
</div>
```

Placement obligatoire : AVANT le H2 du premier outil — dernière pièce de la section intro catégorie.
Structure attendue : toc-box → paragraphes "qu'est-ce que c'est" → needs-framework → `<h2 id="[premier-outil]">` → tool-card.
INTERDIT : placer le needs-framework après le H2 du premier outil (il apparaîtrait visuellement dans sa section).
Règle contenu : les 4-5 critères définissent la grille d'évaluation utilisée pour toutes les tool-cards. Pas de critère générique — chaque critère doit être spécifique à la catégorie analysée.

---

### Comparison table (tableau comparatif synthétique — obligatoire avant gem-box)

```html
<h2 id="tableau-comparatif">Vue comparative synthétique</h2>
<table class="comparison-table">
<thead>
  <tr>
    <th>Outil</th>
    <th>[Critère 1]</th>
    <th>[Critère 2]</th>
    <th>[Critère 3]</th>
    <th>Prix/mois</th>
    <th>Score</th>
    <th>Pour qui</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>[Outil A]</td>
    <td class="cell-winner">[Valeur]</td>
    <td>[Valeur]</td>
    <td>[Valeur]</td>
    <td>[Prix]</td>
    <td>[X/5]</td>
    <td>[Profil]</td>
  </tr>
  <tr>
    <td>[Outil B]</td>
    <td>[Valeur]</td>
    <td class="cell-winner">[Valeur]</td>
    <td>[Valeur]</td>
    <td>[Prix]</td>
    <td>[X/5]</td>
    <td>[Profil]</td>
  </tr>
  <tr>
    <td>[Outil C]</td>
    <td>[Valeur]</td>
    <td>[Valeur]</td>
    <td class="cell-winner">[Valeur]</td>
    <td>[Prix]</td>
    <td>[X/5]</td>
    <td>[Profil]</td>
  </tr>
</tbody>
</table>
```

Placement obligatoire : APRÈS la gem-box, AVANT la redflag-box (dans la section comparatif final et verdict).
Règle `cell-winner` : 1 seul `cell-winner` par colonne (l'outil qui excelle sur ce critère). Jamais 2 `cell-winner` dans la même colonne.
Colonnes : adapter les 3 critères centraux aux critères définis dans le needs-framework. Les colonnes Prix, Score et Pour qui sont toujours présentes.
TOC : ajouter `<li><a href="#tableau-comparatif">Vue comparative synthétique</a></li>` dans le toc-box.

---

## Règle d'alternance visuelle — OBLIGATOIRE

Jamais plus de 3 paragraphes consécutifs sans composant.

```
H2
p · p
[COMPOSANT A]
p · p
[COMPOSANT B]
p
[COMPOSANT C]
```

Rotation : pullquote → reddit-quote → highlight-box → tool-card → score-snapshot → verdict-table → gem-box → redflag-box

Minimum par article long (>2000 mots) :
- 1 needs-framework (avant le toc-box)
- 1 toc-box (avec ancre #tableau-comparatif ajoutée)
- 2 pullquotes
- 2 reddit-quotes
- 1 highlight-box
- 1 tool-card par outil mis en avant (3 max en détail)
- 1 score-snapshot par tool-card
- 1 comparison-table (après les tool-cards, avant gem-box)
- 1 gem-box
- 1 redflag-box
- 1 verdict-table finale

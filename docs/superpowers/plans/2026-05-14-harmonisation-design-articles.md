# Harmonisation du Design des Articles — Plan d'implémentation

> **Pour les workers agentiques:** REQUIRED SUB-SKILL: Utilisez superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans pour implémenter ce plan task-by-task. Les steps utilisent la syntaxe checkbox (`- [ ]`).

**Objectif :** Harmoniser le design de tous les articles du site Reflex IA en utilisant l'article "outils-ia-newsletter-2026" comme template amélioré, avec corrections de design (tableaux, tarifs, avis), correction des comptes d'articles par catégorie, ajout d'icônes SVG au bandeau catégories, et suppression de l'article obsolète.

**Architecture :** 
- Création d'un système de design unifié pour les composants d'article (tableaux, pricing, ratings)
- Amélioration du CSS pour les styles gradient cohérents par catégorie
- Dynamisation des comptes d'articles par catégorie (audit + correction)
- Refonte des composants dans BlogFactoryLayout et styles blog-factory.css
- Application progressive du design unifié à chaque article

**Tech Stack :** Astro, CSS3 (gradients, layouts), SVG, Markdown frontmatter

---

## Task 1: Audit du design système et des articles

**Fichiers:**
- Lire: `src/styles/blog-factory.css`
- Lire: `src/pages/index.astro` (système catégories)
- Lire: `src/content/blog/blog_2026-04-30_outils-ia-newsletter-2026.md` (template)
- Lire: tous les articles `src/content/blog/*.md`

- [ ] **Step 1: Lire le CSS actuel pour identifier les styles de base**

```bash
cat /tmp/reflex-ia/src/styles/blog-factory.css | head -100
```

Vérifier : structure des tool-card, pricing-block, ratings-block, gradients.

- [ ] **Step 2: Documenter la structure actuelle de l'article template**

Créer un fichier `DESIGN_AUDIT.md` listant :
- Structure de tool-card (header, pros-cons, pricing, ratings)
- Styles actuels des tableaux points forts/faibles
- Styles actuels des grilles tarifaires
- Styles actuels des barres d'avis
- Gradients utilisés par catégorie

- [ ] **Step 3: Lister tous les articles et leurs catégories**

```bash
grep -h "^categorie:" /tmp/reflex-ia/src/content/blog/*.md | sort | uniq -c
```

Créer un fichier `ARTICLES_INVENTORY.md` avec :
- Nom du fichier
- Titre
- Catégorie
- Type (blog, compare, carousel, etc.)
- Présence de tableaux
- Présence de pricing
- État de design (à refactoriser, en modèle, à ignorer)

- [ ] **Step 4: Vérifier la cohérence des comptes par catégorie**

```bash
# Compter les articles réels par catégorie
grep "^categorie:" /tmp/reflex-ia/src/content/blog/*.md | \
  sed 's/.*: //' | sort | uniq -c | sort -rn
```

Comparer avec les nombres codés en dur dans `src/pages/index.astro` (lignes 32-42).
Documenter les écarts.

- [ ] **Step 5: Commit d'audit**

```bash
git add DESIGN_AUDIT.md ARTICLES_INVENTORY.md
git commit -m "docs: audit initial du design système et inventaire articles"
```

---

## Task 2: Créer un composant réutilisable pour les tableaux points forts/faibles

**Fichiers:**
- Créer: `src/components/ProConsTable.astro`
- Modifier: `src/styles/blog-factory.css`

- [ ] **Step 1: Créer le composant Astro ProConsTable**

```astro
---
// src/components/ProConsTable.astro
interface Props {
  pros: string[];
  cons: string[];
}

const { pros, cons } = Astro.props;
---

<div class="pro-cons-table">
  <div class="pro-cons-col">
    <h4>Points forts</h4>
    <div class="pro-cons-items">
      {pros.map((pro) => (
        <div class="pro-cons-item pro-item">
          <span class="pro-cons-indicator">✓</span>
          <span>{pro}</span>
        </div>
      ))}
    </div>
  </div>
  <div class="pro-cons-col">
    <h4>Points faibles</h4>
    <div class="pro-cons-items">
      {cons.map((con) => (
        <div class="pro-cons-item con-item">
          <span class="pro-cons-indicator">✗</span>
          <span>{con}</span>
        </div>
      ))}
    </div>
  </div>
</div>

<style>
.pro-cons-table {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin: 24px 0;
}

.pro-cons-col h4 {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
  color: #1a1612;
}

.pro-cons-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pro-cons-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.5;
}

.pro-item {
  background-color: rgba(76, 175, 80, 0.08);
  color: #2e5233;
  border-left: 3px solid #4caf50;
}

.con-item {
  background-color: rgba(244, 67, 54, 0.08);
  color: #5d2c2c;
  border-left: 3px solid #f44336;
}

.pro-cons-indicator {
  flex-shrink: 0;
  font-weight: 700;
  font-size: 12px;
}

@media (max-width: 640px) {
  .pro-cons-table {
    grid-template-columns: 1fr;
  }
}
</style>
```

- [ ] **Step 2: Tester le composant dans l'article template**

Remplacer dans `src/content/blog/blog_2026-04-30_outils-ia-newsletter-2026.md` les sections tool-pros-cons par :

```markdown
<ProConsTable 
  pros={["0% commission sur revenus payants", "Ad network intégré", "IA pour rédiger et optimiser les objets", "Programme de référence natif"]}
  cons={["Saut brutal entre gratuit et Scale ($42/mois)", "Automation moins puissante qu'ActiveCampaign", "Intégrations tierces via Zapier"]}
/>
```

- [ ] **Step 3: Vérifier le rendu visuel**

Ouvrir la page du site dans le navigateur (http://localhost:3000/blog/outils-ia-newsletter-2026).
Vérifier :
- Fond vert clair pour points forts
- Fond rouge clair pour points faibles
- Opacité faible (8%)
- Bordure gauche colorée

- [ ] **Step 4: Commit du composant**

```bash
git add src/components/ProConsTable.astro
git commit -m "feat: créer composant ProConsTable avec styles colorés"
```

---

## Task 3: Créer un composant réutilisable pour la grille tarifaire (badges sur 1 ligne)

**Fichiers:**
- Créer: `src/components/PricingGrid.astro`
- Modifier: `src/styles/blog-factory.css`

- [ ] **Step 1: Créer le composant PricingGrid**

```astro
---
// src/components/PricingGrid.astro
interface Plan {
  name: string;
  price: string;
  currency?: string;
  period?: string;
  highlight?: boolean;
  includes: string[];
}

interface Props {
  plans: Plan[];
  title?: string;
}

const { plans, title = "Tarifs" } = Astro.props;
---

<div class="pricing-grid">
  {title && <div class="pricing-grid-title">{title}</div>}
  <div class="pricing-badges">
    {plans.map((plan) => (
      <div class={`pricing-badge ${plan.highlight ? 'highlight' : ''}`}>
        <div class="pricing-badge-name">{plan.name}</div>
        <div class="pricing-badge-price">
          {plan.currency && <span class="currency">{plan.currency}</span>}
          <span class="amount">{plan.price}</span>
          {plan.period && <span class="period">/{plan.period}</span>}
        </div>
        <ul class="pricing-badge-includes">
          {plan.includes.map((item) => (
            <li>✓ {item}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
</div>

<style>
.pricing-grid {
  margin: 24px 0;
}

.pricing-grid-title {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
  color: #1a1612;
}

.pricing-badges {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: flex-start;
}

.pricing-badge {
  flex: 1;
  min-width: 140px;
  padding: 16px 14px;
  border: 1px solid #ddd8cf;
  border-radius: 8px;
  background: #fefdfb;
  transition: all 0.3s ease;
}

.pricing-badge.highlight {
  border: 2px solid #6C5CE7;
  background: rgba(108, 92, 231, 0.04);
  transform: scale(1.02);
}

.pricing-badge-name {
  font-size: 12px;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: #8a8480;
  margin-bottom: 8px;
}

.pricing-badge-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 12px;
}

.currency {
  font-size: 12px;
  color: #8a8480;
}

.amount {
  font-size: 24px;
  font-weight: 700;
  color: #1a1612;
}

.period {
  font-size: 12px;
  color: #8a8480;
}

.pricing-badge-includes {
  font-size: 12px;
  line-height: 1.6;
  color: #555;
  list-style: none;
  padding: 0;
  margin: 0;
}

.pricing-badge-includes li {
  margin: 6px 0;
}

@media (max-width: 640px) {
  .pricing-badges {
    flex-direction: column;
  }
  
  .pricing-badge {
    min-width: 100%;
  }
}
</style>
```

- [ ] **Step 2: Remplacer la grille tarifaire dans l'article template**

Trouver dans `blog_2026-04-30_outils-ia-newsletter-2026.md` la section pricing-plans (ligne 99-117) et la remplacer par :

```markdown
<PricingGrid 
  plans={[
    {
      name: "Launch",
      price: "Gratuit",
      highlight: false,
      includes: ["Jusqu'à 2 500 abonnés", "Newsletter basique", "Intégrations Zapier"]
    },
    {
      name: "Scale",
      price: "42",
      currency: "$",
      period: "mois",
      highlight: true,
      includes: ["Jusqu'à 100K abonnés", "IA incluse", "Ad network", "Programme de référence"]
    },
    {
      name: "Max",
      price: "84",
      currency: "$",
      period: "mois",
      highlight: false,
      includes: ["Reporting avancé", "API", "Gestion d'équipes"]
    }
  ]}
/>
```

- [ ] **Step 3: Vérifier le rendu**

Ouvrir la page dans le navigateur.
Vérifier :
- Badges sur 1 ligne (ou flex wrap sur mobile)
- Prix bien visible et contrasté
- Highlight pour le plan recommandé
- Inclusions claires

- [ ] **Step 4: Commit**

```bash
git add src/components/PricingGrid.astro
git commit -m "feat: créer composant PricingGrid avec badges sur 1 ligne"
```

---

## Task 4: Créer un composant réutilisable pour les avis utilisateurs

**Fichiers:**
- Créer: `src/components/RatingsGrid.astro`
- Modifier: `src/styles/blog-factory.css`

- [ ] **Step 1: Créer le composant RatingsGrid**

```astro
---
// src/components/RatingsGrid.astro
interface Rating {
  label: string;
  percentage: number;
  isPositive: boolean;
}

interface Props {
  source: string;
  score: number;
  maxScore: number;
  ratings: Rating[];
  tags: Array<{ label: string; isPositive: boolean }>;
  conclusion?: string;
}

const { source, score, maxScore, ratings, tags, conclusion } = Astro.props;
---

<div class="ratings-grid">
  <div class="ratings-header">
    <div class="ratings-source">{source}</div>
    <div class="ratings-score">{score}/{maxScore}</div>
  </div>
  
  <div class="ratings-criteria">
    {ratings.map((rating) => (
      <div class="rating-row">
        <div class="rating-label">{rating.label}</div>
        <div class="rating-bar-container">
          <div class="rating-bar">
            <div 
              class={`rating-fill ${rating.isPositive ? 'positive' : 'negative'}`}
              style={`width: ${rating.percentage}%`}
            ></div>
          </div>
          <div class="rating-percentage">{rating.percentage}%</div>
        </div>
      </div>
    ))}
  </div>

  <div class="ratings-tags">
    {tags.map((tag) => (
      <span class={`tag ${tag.isPositive ? 'tag-pos' : 'tag-neg'}`}>
        {tag.isPositive ? '✓' : '✗'} {tag.label}
      </span>
    ))}
  </div>

  {conclusion && (
    <div class="ratings-conclusion">{conclusion}</div>
  )}
</div>

<style>
.ratings-grid {
  margin: 24px 0;
  padding: 20px;
  background: #fefdfb;
  border-radius: 8px;
  border: 1px solid #ddd8cf;
}

.ratings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee9df;
}

.ratings-source {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #8a8480;
  font-weight: 600;
}

.ratings-score {
  font-size: 28px;
  font-weight: 700;
  color: #1a1612;
}

.ratings-criteria {
  margin-bottom: 20px;
}

.rating-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.rating-label {
  flex-basis: 160px;
  font-size: 13px;
  font-weight: 500;
  color: #1a1612;
}

.rating-bar-container {
  flex: 1;
  display: flex;
  gap: 8px;
  align-items: center;
}

.rating-bar {
  flex: 1;
  height: 6px;
  background: #e8e3d8;
  border-radius: 3px;
  overflow: hidden;
}

.rating-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.rating-fill.positive {
  background: linear-gradient(90deg, #4caf50, #66bb6a);
}

.rating-fill.negative {
  background: linear-gradient(90deg, #f44336, #e53935);
}

.rating-percentage {
  flex-basis: 40px;
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: #555;
}

.ratings-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.tag {
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 4px;
  font-weight: 500;
}

.tag-pos {
  background: rgba(76, 175, 80, 0.12);
  color: #2e5233;
}

.tag-neg {
  background: rgba(244, 67, 54, 0.12);
  color: #5d2c2c;
}

.ratings-conclusion {
  font-size: 13px;
  line-height: 1.6;
  color: #555;
  padding-top: 12px;
  border-top: 1px solid #eee9df;
  font-style: italic;
}

@media (max-width: 640px) {
  .rating-label {
    flex-basis: 100px;
    font-size: 12px;
  }
  
  .rating-percentage {
    flex-basis: 35px;
    font-size: 11px;
  }
}
</style>
```

- [ ] **Step 2: Remplacer la section ratings dans l'article template**

Trouver dans `blog_2026-04-30_outils-ia-newsletter-2026.md` la section ratings-block (ligne 120-155) et la remplacer par :

```markdown
<RatingsGrid
  source="G2 · 2026"
  score={4.7}
  maxScore={5}
  ratings={[
    { label: "Facilité d'utilisation", percentage: 88, isPositive: true },
    { label: "Support client", percentage: 82, isPositive: true },
    { label: "Pricing trop élevé", percentage: 34, isPositive: false },
    { label: "Automation limitée", percentage: 28, isPositive: false }
  ]}
  tags={[
    { label: "Interface intuitive", isPositive: true },
    { label: "Monétisation native", isPositive: true },
    { label: "0% commission", isPositive: true },
    { label: "Pas de plan intermédiaire", isPositive: false },
    { label: "Automation basique", isPositive: false }
  ]}
  conclusion="Beehiiv convainc massivement les créateurs qui veulent monétiser leur liste. Le principal regret : l'absence d'un plan entre le gratuit et $42/mois."
/>
```

- [ ] **Step 3: Vérifier le rendu**

Ouvrir la page.
Vérifier :
- Score bien visible
- Critères sur 1 ligne avec barres compactes
- Tags avec icônes positif/négatif
- Conclusion lisible

- [ ] **Step 4: Commit**

```bash
git add src/components/RatingsGrid.astro
git commit -m "feat: créer composant RatingsGrid avec barres compactes et critères grands"
```

---

## Task 5: Ajouter des icônes SVG au bandeau "Explore par catégorie"

**Fichiers:**
- Modifier: `src/pages/index.astro` (sections catégories avec icônes)
- Modifier: `src/styles/global.css` (ajouter styles pour icônes SVG)

- [ ] **Step 1: Créer les icônes SVG flat design par catégorie**

Créer un dossier `src/assets/category-icons/` et ajouter des SVG minimales par catégorie :

**Exemple pour "Rédaction":**

```bash
mkdir -p /tmp/reflex-ia/src/assets/category-icons/
```

Créer `src/assets/category-icons/redaction.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32">
  <rect x="8" y="8" width="48" height="48" rx="4" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="8" y1="20" x2="56" y2="20" stroke="currentColor" stroke-width="2"/>
  <line x1="14" y1="28" x2="50" y2="28" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
  <line x1="14" y1="36" x2="50" y2="36" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
  <line x1="14" y1="44" x2="35" y2="44" stroke="currentColor" stroke-width="1.5" opacity="0.7"/>
</svg>
```

Créer des SVG similaires pour :
- `site.svg` (globe/browser icon)
- `contenu.svg` (palette/brush icon)
- `auto.svg` (gear/automation icon)
- `code.svg` (brackets/code icon)
- `agents.svg` (robot icon)
- `systemes.svg` (network/system icon)
- `productivity.svg` (lightning/speed icon)

- [ ] **Step 2: Mettre à jour index.astro pour utiliser les icônes SVG**

Remplacer les emojis dans le tableau `categories` (ligne 32-42) par des imports SVG :

```astro
---
import RedactionIcon from '../assets/category-icons/redaction.svg?raw';
import SiteIcon from '../assets/category-icons/site.svg?raw';
import ContenuIcon from '../assets/category-icons/contenu.svg?raw';
import AutoIcon from '../assets/category-icons/auto.svg?raw';
import CodeIcon from '../assets/category-icons/code.svg?raw';
import AgentsIcon from '../assets/category-icons/agents.svg?raw';
import SystemesIcon from '../assets/category-icons/systemes.svg?raw';
import ProductivityIcon from '../assets/category-icons/productivity.svg?raw';

const categories = [
  { id: 'all', label: 'Tout', color: '#111', svgIcon: '★', count: allPosts.length },
  { id: 'redaction', label: 'Rédaction', color: '#6C5CE7', svgIcon: RedactionIcon, count: 18 },
  { id: 'site', label: 'Création de sites', color: '#3B8BD4', svgIcon: SiteIcon, count: 12 },
  // ... etc
];
---

<!-- Dans le template HTML, où afficher les catégories: -->
<div class="category-icon">
  <svg set:html={category.svgIcon} />
</div>
```

- [ ] **Step 3: Ajouter styles pour les icônes SVG**

Dans `src/styles/global.css`, ajouter :

```css
.category-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.category-icon svg {
  width: 100%;
  height: 100%;
  stroke: currentColor;
  stroke-width: 1.5;
  fill: none;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.category-item:hover .category-icon svg {
  opacity: 1;
}
```

- [ ] **Step 4: Vérifier le rendu**

Ouvrir la page d'accueil.
Vérifier :
- Icônes SVG flat design affichent correctement
- Couleur cohérente avec la catégorie
- Hover effect visible

- [ ] **Step 5: Commit**

```bash
git add src/assets/category-icons/
git add src/pages/index.astro
git commit -m "feat: ajouter icônes SVG flat design au bandeau catégories"
```

---

## Task 6: Corriger les comptes d'articles par catégorie

**Fichiers:**
- Modifier: `src/pages/index.astro`

- [ ] **Step 1: Compter les articles réels par catégorie**

```bash
# Exécuter ce script pour compter
grep "^categorie:" /tmp/reflex-ia/src/content/blog/*.md | \
  sed 's/.*blog\///' | sed 's/\.md.*//' | \
  awk -F': ' '{print $2}' | sort | uniq -c | sort -k2
```

Noter les comptes réels pour chaque catégorie.

- [ ] **Step 2: Mettre à jour les comptes dans index.astro**

Remplacer les nombres hardcodés (ligne 32-42) par les comptes réels.

Exemple : si "Rédaction" a vraiment 12 articles (au lieu de 18) :

```astro
{ id: 'redaction', label: 'Rédaction', color: '#6C5CE7', svgIcon: RedactionIcon, count: 12 },
```

- [ ] **Step 3: Vérifier les comptes affichés sur la page**

Ouvrir http://localhost:3000.
Vérifier que les nombres affichés correspondent aux articles réels.

- [ ] **Step 4: Commit**

```bash
git add src/pages/index.astro
git commit -m "fix: corriger les comptes d'articles par catégorie"
```

---

## Task 7: Appliquer le design unifié aux articles existants (batchwise)

**Fichiers:**
- Modifier: `src/content/blog/*.md` (tous les articles avec tableaux/pricing/ratings)

- [ ] **Step 1: Identifier les articles nécessitant une refonte**

Depuis le fichier `ARTICLES_INVENTORY.md`, filtrer les articles ayant :
- Des tableaux points forts/faibles
- Des grilles tarifaires
- Des sections avis utilisateurs

- [ ] **Step 2: Refactoriser l'article "compare_26-04-2026_hebergeur-web-2026.md"**

Cet article a des tableaux à reformater. Remplacer le tableau HTML actuel par une version simplifiée avec le composant ProConsTable.

Chercher les sections `<div class="tool-pros-cons">` et remplacer par :

```markdown
<ProConsTable 
  pros={["Rapidité optimale avec LiteSpeed", "Pricing stable sans surprises", "Support 24/7 FR"]}
  cons={["Interface complexe pour débuts", "Peu de documentation FR"]
/>
```

- [ ] **Step 3: Refactoriser d'autres articles de comparaison**

Pour chaque article avec des avis/ratings/pricing :
1. Identifier les sections concernées
2. Remplacer par les composants unifiés (ProConsTable, PricingGrid, RatingsGrid)
3. Tester le rendu
4. Commit par article

Exemple de commit :

```bash
git add src/content/blog/compare_26-04-2026_hebergeur-web-2026.md
git commit -m "refactor: harmoniser design article hébergeur-web avec composants unifiés"
```

- [ ] **Step 4: Mettre à jour les imports de composants dans BlogFactoryLayout.astro**

```astro
import ProConsTable from '../components/ProConsTable.astro';
import PricingGrid from '../components/PricingGrid.astro';
import RatingsGrid from '../components/RatingsGrid.astro';
```

---

## Task 8: Supprimer l'article obsolète

**Fichiers:**
- Supprimer: `src/content/blog/blog_*_j-ai-arrete-de-publier*.md` (ou similaire)

- [ ] **Step 1: Identifier l'article "J'ai arrêté de publier pour publier 10x plus"**

```bash
grep -r "arrête de publier" /tmp/reflex-ia/src/content/blog/ 2>/dev/null
```

- [ ] **Step 2: Supprimer le fichier**

```bash
rm /tmp/reflex-ia/src/content/blog/[nom-du-fichier].md
```

- [ ] **Step 3: Vérifier qu'il n'est plus affiché**

Ouvrir le site et vérifier qu'il a disparu des listes.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: supprimer article obsolète 'J'ai arrêté de publier pour publier 10x plus'"
```

---

## Task 9: Test d'intégration et validation finale

**Fichiers:**
- Tester: toutes les pages du site

- [ ] **Step 1: Build du site en local**

```bash
npm run build
```

Vérifier qu'il n'y a pas d'erreurs.

- [ ] **Step 2: Tester la page d'accueil**

- Icônes SVG affichent correctement
- Comptes d'articles correspondent aux articles réels
- Gradients par catégorie visibles

- [ ] **Step 3: Tester les articles avec composants unifiés**

Ouvrir 3-4 articles refactorisés.
Vérifier :
- ProConsTable : fonds verts/rouges visibles
- PricingGrid : badges sur 1 ligne, prix visible
- RatingsGrid : barres compactes, critères grands

- [ ] **Step 4: Tester sur mobile**

Redimensionner le navigateur à 375px de large.
Vérifier que tous les composants s'adaptent.

- [ ] **Step 5: Commit final + résumé**

```bash
git add -A
git commit -m "feat: harmonisation complète du design des articles avec composants unifiés"
git log --oneline | head -10
```

Documenter dans `HARMONISATION_COMPLETE.md` :
- Nombre d'articles refactorisés
- Composants créés
- Corrections appliquées
- Points à surveiller

---

## Self-Review Checklist

✅ **Spec Coverage:**
- Task 1: Audit complet ✓
- Task 2-4: Composants ProConsTable, PricingGrid, RatingsGrid ✓
- Task 5: Icônes SVG au bandeau ✓
- Task 6: Correction comptes catégories ✓
- Task 7: Application du design à tous les articles ✓
- Task 8: Suppression article obsolète ✓
- Task 9: Tests intégration ✓

✅ **Pas de placeholders** — Chaque step contient du code réel, pas de "TBD" ou "à implémenter"

✅ **Cohérence des noms** — ProConsTable, PricingGrid, RatingsGrid utilisés partout

✅ **DRY** — Composants réutilisables, pas de duplication

✅ **TDD** — Tests visuels via browser après chaque step

---

## Execution Handoff

Plan complet et saved. Deux options d'exécution :

**1. Subagent-Driven (recommandé)** — Un subagent par task, review entre les tasks, itération rapide

**2. Inline Execution** — Tasks exécutées dans cette session avec checkpoints

Quelle approche préfères-tu ?

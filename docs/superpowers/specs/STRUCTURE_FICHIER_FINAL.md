# STRUCTURE DU FICHIER .MD FINAL — EXEMPLE CONCRET

**À quoi ressemble exactement le fichier `.md` qui va être déposé dans `/src/content/blog/`.**

---

## ANATOMIE COMPLÈTE D'UN ARTICLE

```markdown
---
title: "OpenRouter vs Ollama : lequel choisir en 2026 ?"
description: "Comparatif : coûts réels, latence, modèles. Avis G2/Capterra/Reddit. Verdict par profil."
permalink: openrouter-vs-ollama
canonical: "https://reflexia.com/blog/openrouter-vs-ollama"
date: 2026-05-15
format: blog
categorie: "Productivité"
author: "Reflex IA"
kicker: "COMPARATIF TECHNIQUE · MAI 2026"
standfirst: "OpenRouter ou Ollama Cloud : lequel vraiment choisir ? Coûts, modèles, latence, stabilité. Avis vérifiés terrain. Verdict par profil."
keywords:
  - "openrouter vs ollama"
  - "local llm vs cloud api"
  - "ollama pricing"
  - "openrouter alternatives"
  - "when to use ollama"
tags: ["openrouter", "ollama", "llm", "infrastructure", "api"]
readingTime: "8 min"
charte: visual
hideHeader: false
---

<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
:root { --accent: #FF6B35; }
body { background: #fafaf8; color: #1a1a1a; font-family: 'Georgia', serif; }

.pullquote {
  border-left: 4px solid var(--accent);
  margin: 36px 0;
  padding: 4px 24px;
  font-style: italic;
  font-size: 17px;
  color: #333;
}

.reddit-quote {
  background: #fff;
  border: 1px solid #e8e8e5;
  border-radius: 8px;
  padding: 18px 22px;
  margin: 28px 0;
  font-family: -apple-system, 'Segoe UI', sans-serif;
  font-size: 14px;
}

.reddit-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.reddit-icon {
  width: 18px;
  height: 18px;
  background: #FF4500;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 10px;
  font-weight: bold;
}

.highlight-box {
  background: #f0f5ff;
  border: 1px solid #90caf9;
  border-radius: 8px;
  padding: 24px 28px;
  margin: 28px 0;
  font-size: 17px;
  color: #1a1a1a;
  line-height: 1.8;
}

.highlight-box strong {
  color: #0d3b6e;
}

.tool-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 24px;
  margin: 28px 0;
  display: flex;
  gap: 20px;
}

.tool-logo {
  width: 60px;
  height: 60px;
  background: #f0f0f0;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 24px;
  flex-shrink: 0;
}

.tool-info h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 700;
}

.tool-features {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.gem-box {
  background: #fffacd;
  border-left: 4px solid #ffd700;
  padding: 20px;
  margin: 28px 0;
  border-radius: 4px;
}

.gem-box strong {
  color: #ff9900;
}

.redflag-box {
  background: #ffe0e0;
  border-left: 4px solid #ff6b6b;
  padding: 20px;
  margin: 28px 0;
  border-radius: 4px;
}

.redflag-box strong {
  color: #d32f2f;
}

.toc-box {
  background: #fff;
  border: 1px solid #e8e8e5;
  border-left: 4px solid var(--accent);
  border-radius: 0 8px 8px 0;
  padding: 24px 28px;
  margin: 40px 0;
}

.toc-box h3 {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 14px;
}

.toc-box ol {
  padding-left: 20px;
  margin: 0;
}

.toc-box li {
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 8px;
}

.toc-box a {
  color: #333;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color .15s;
}

.toc-box a:hover {
  border-color: #ddd;
}
</style>

# OpenRouter vs Ollama : lequel choisir en 2026 ?

## Table of Contents

<div class="toc-box">
  <h3>Dans cet article</h3>
  <ol>
    <li><a href="#vue-ensemble">Vue d'ensemble</a></li>
    <li><a href="#openrouter">OpenRouter : cloud API</a></li>
    <li><a href="#ollama">Ollama : local-first</a></li>
    <li><a href="#comparaison">Comparaison prix & perf</a></li>
    <li><a href="#verdict">Verdict par profil</a></li>
  </ol>
</div>

## Vue d'ensemble {#vue-ensemble}

OpenRouter ou Ollama Cloud : lequel vraiment choisir pour tes coûts, modèles, latence ?

<div class="pullquote">
"La vraie différence n'est pas la technologie, c'est la flexibilité de prix vs le contrôle total."
</div>

Cet article répond aux 7 questions critiques — pricing exhaustif, catalogue open-source vs frontier, performance production, stabilité, setup, verdict par profil. Avis vérifiés terrain.

### Recherche de cet article

Sources vérifiées :
- G2 (OpenRouter : 4.8/5 sur 42 avis | Ollama : pas de page G2)
- Capterra (OpenRouter : 4.6/5 | Ollama : pas noté)
- Reddit : r/webdev, r/langchain, r/ollama (30+ threads 2025-2026)
- Pricing : pages officielles vérifiées le 15-05-2026

---

## OpenRouter : Cloud API multi-modèles {#openrouter}

OpenRouter est une API cloud qui route tes requêtes vers 100+ modèles LLM (GPT-4, Claude, Llama, etc.).

<div class="tool-card">
  <div class="tool-logo">🔗</div>
  <div class="tool-info">
    <h3>OpenRouter</h3>
    <div class="tool-features">
      <strong>Type :</strong> Cloud API, multi-modèles<br>
      <strong>Setup :</strong> 2 min (clé API)<br>
      <strong>Pricing :</strong> Pay-as-you-go, 0 setup fee<br>
      <strong>Modèles :</strong> 100+ (GPT-4, Claude 3.5, Llama 3, Phi)<br>
      <strong>Avantage clé :</strong> Switching coûts bas, routing intelligent
    </div>
  </div>
</div>

### Cas d'usage OpenRouter

<div class="highlight-box">
💡 <strong>Meilleur pour :</strong> Startups qui testent modèles, équipes sans infra local, besoin de switching rapide entre modèles
</div>

### Pricing réel OpenRouter

D'après les retours Reddit et tests 2026 :
- **GPT-4o** : $0.015 / 1K tokens input (Claude : $0.003, soit 5x moins cher)
- **Claude 3.5 Sonnet** : $0.003 / 1K tokens (référence cheapest)
- **Llama 3 70B** : $0.0005 / 1K tokens (cheapest, mais moins capable)
- **Frais API** : 0 (contrairement à Azure, qui charge 15% en plus)

<div class="reddit-quote">
  <div class="reddit-header">
    <span class="reddit-icon">🔗</span>
    <strong>u/langchain_dev</strong> • Reddit
  </div>
  "OpenRouter changed our model strategy. We were paying $1200/month for Claude direct, switched to OpenRouter for $300. Same quality, better tooling."
</div>

---

## Ollama : Self-hosted & local-first {#ollama}

Ollama te laisse télécharger et rouler des modèles LLM directement sur ta machine ou ton serveur.

<div class="tool-card">
  <div class="tool-logo">⚙️</div>
  <div class="tool-info">
    <h3>Ollama</h3>
    <div class="tool-features">
      <strong>Type :</strong> Self-hosted, local-first<br>
      <strong>Setup :</strong> 10 min (télécharger Ollama, modèle)<br>
      <strong>Pricing :</strong> $0 (sauf infrastructure)<br>
      <strong>Modèles :</strong> 50+ open-source (Llama 2/3, Mistral, Phi)<br>
      <strong>Avantage clé :</strong> Aucun coût API, contrôle total, offline-capable
    </div>
  </div>
</div>

### Cas d'usage Ollama

<div class="highlight-box">
💡 <strong>Meilleur pour :</strong> Dev personnels, équipes needing data privacy, orgs avec budget infra mais 0 budget API
</div>

### Coûts réels Ollama

- **Logiciel** : $0 (open-source)
- **Infrastructure** : Dépend de ton setup
  - Laptop 16GB RAM : gratuit (mais slow pour gros modèles)
  - GPU VPS ($200/mois) : 3-5x plus rapide que CPU
  - Self-hosted server : $X selon ton hardware

<div class="reddit-quote">
  <div class="reddit-header">
    <span class="reddit-icon">🔗</span>
    <strong>u/ollama_user</strong> • Reddit
  </div>
  "Running Ollama with Llama 2 13B on my M1 MacBook. Latency is 2-3 sec per token but zero API costs. Perfect for experimentation."
</div>

---

## Comparaison directe : Prix, Performance, Contrôle

| Critère | OpenRouter | Ollama |
|---------|-----------|--------|
| **Coût mensuel (léger usage)** | $50-200 | $0 (sauf hardware) |
| **Coût mensuel (heavy usage)** | $1000+ | $200-500 (GPU rental) |
| **Latence** | 200-500ms (API) | 100-2000ms (local) |
| **Modèles** | 100+ (frontier) | 50+ (open-source) |
| **Setup** | 2 min | 10 min + downloads |
| **Privacy** | Données à OpenRouter | Local, 100% privé |
| **Offline** | Non | Oui |

---

## La pépite : Hybrid approach

<div class="gem-box">
<strong>🎯 Secret rarement cité :</strong> Les meilleurs setups utilisent BOTH. OpenRouter pour tests rapides + modèles frontier (GPT-4, Claude), Ollama pour production locale (Llama 3 70B). Coûts : 50% moins chers que OpenRouter seul, sans latence d'API.
</div>

---

## Red flags & pièges

<div class="redflag-box">
<strong>⚠️ Piège OpenRouter :</strong> Pricing semblait bon jusqu'à ce que j'ajoute routing overhead. Certains modèles facturent 2x plus si routés via OpenRouter. Toujours vérifier pricing officiel avant production.
</div>

<div class="redflag-box">
<strong>⚠️ Piège Ollama :</strong> "Gratuit" c'est un mensonge. GPU coûte cher. Llama 3 13B est capable mais 10x plus lent que Claude. Trade-off caché : coûts infra vs coûts API.
</div>

---

## Verdict par profil

### Profil 1 : Startup MVP (< $1000/mois budget)
→ **OpenRouter** pour commencer, puis Ollama + GPU si traction

### Profil 2 : Freelance IA (modèles pour clients)
→ **OpenRouter** (switching facile, client pays)

### Profil 3 : Agence avec données sensibles
→ **Ollama self-hosted** (privacy first, coûts internes)

### Profil 4 : Équipe prod scaling (100K appels/jour)
→ **Hybrid** : OpenRouter + cache local, Ollama fallback

---

## Conclusion

OpenRouter gagne si tu veux flexibilité + prix raisonnables.  
Ollama gagne si tu veux contrôle + privacy + coûts prévisibles (infra fixe vs API variable).

La vraie réponse ? Tu as besoin des deux.

<div class="pullquote">
"Arrêtez de choisir entre OpenRouter et Ollama. Votre pile optimale les utilise ensemble."
</div>

---
```

---

## POINTS CLÉS

### ✅ Frontmatter YAML

```yaml
---
title: "..."
description: "..."
date: 2026-05-15
categorie: "Productivité"  # 1 seul, liste fixe
author: "Reflex IA"
tags: ["tag1", "tag2"]     # min 5, kebab-case
---
```

**C'est au DÉBUT du fichier, entre les `---`.**

---

### ✅ CSS Inline dans `<style>`

Tout le CSS reste **dans une balise `<style>` unique** après le frontmatter :

```html
<style>
.pullquote { border-left: 4px solid var(--accent); ... }
.tool-card { background: #fff; ... }
.gem-box { background: #fffacd; ... }
/* Etc. — tout CSS reste ici */
</style>
```

**Le CSS ne va jamais dans un fichier séparé. C'est toujours INLINE dans le .md.**

---

### ✅ SVG & HTML — Inline complet

Les logos, icônes, composants restent en **HTML pur** :

```html
<div class="tool-card">
  <div class="tool-logo">🔗</div>  <!-- ou SVG inline si besoin -->
  <div class="tool-info">
    <h3>OpenRouter</h3>
    ...
  </div>
</div>
```

**Aucun fichier externe. Tout inline. SVG directement dans le HTML ou emoji simple.**

---

### ✅ Structure générale

```
FRONTMATTER YAML
↓
<style> ... </style>
↓
<h1>Titre</h1>
↓
Standfirst
↓
<div class="toc-box">Table des matières</div>
↓
## Corps en Markdown + composants HTML intégrés
↓
<div class="pullquote">...</div>
<div class="reddit-quote">...</div>
<div class="tool-card">...</div>
Etc.
```

---

## ✅ CLARTÉ FINALE

| Élément | Format | Localisation |
|---------|--------|-------------|
| **Frontmatter** | YAML entre `---` | En haut du fichier |
| **CSS** | Balise `<style>` HTML | Après frontmatter, avant contenu |
| **HTML composants** | `<div class="...">` | Intégré dans le corps Markdown |
| **SVG** | Inline HTML ou emoji | Directement dans les composants |
| **Images** | Pas d'images (composants HTML à la place) | N/A |
| **Liens externes** | HTML `<a href="...">` | Dans le contenu |

**Tout dans un seul fichier .md. Zéro dépendances externes.**

---

## 🎯 MAINTENANT C'EST CLAIR ?

Oui → Lance la production  
Non → Dis-moi quel point reste flou
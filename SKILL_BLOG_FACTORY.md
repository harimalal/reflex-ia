# SKILL : BLOG_FACTORY REFLEX IA
> Production autonome d'articles blog qualité production. Zéro intervention utilisateur.

---

## QUAND INVOQUER CETTE SKILL

Utilisateur dit :
- "Crée un article sur X"
- "Lance un nouvel article : Y"
- Toute demande article blog Reflex IA

**→ Je charge cette SKILL et exécute Phases 0-4 complètement**

---

## OBJECTIFS À ATTEINDRE (NON-NÉGOCIABLES)

| Critère | Objectif | Vérification |
|---------|----------|--------------|
| **Composants** | 16/16 ✅ | Checklist phase 2 |
| **Audit Score** | >= 80/100 | Fichier audit |
| **Format** | charte:rich, zéro CSS inline | Inspection code |
| **Maillage** | 3+ liens vers articles Reflex IA | Grep dans fichier |
| **Anti-IA** | Zéro patterns détectés | Grep transitions + adjectifs |
| **Données** | 100% vérifiées (WebSearch) | Sources documentées |
| **Publication** | Live + build success | Git log + Astro build |

---

## PHASE 0️⃣ : QUESTIONS MINING (30-45 min)

### Objectif
Identifier les 10-15 vraies questions que l'audience se pose sur le sujet.

### Process
1. **PAA Google :** Rechercher PAA pour mot-clé principal
2. **Reddit questions :** Chercher posts dont titre = question
3. **Angles manqués :** Questions non répondues par articles existants

### Output requis
Fichier `/tmp/claude-1000/.../scratchpad/PHASE0_questions_[date].md`

Contenu :
```
## PAA Questions Trouvées
- Question 1
- Question 2
...

## Reddit Questions Authentiques
- "question?" (subreddit, upvotes)
- Lien source
...

## Angles Manqués
- Angle non couvert
- Pourquoi c'est important
...
```

### Checklist Phase 0
- [ ] 5+ PAA questions trouvées
- [ ] 5+ Reddit questions authentiques
- [ ] 3+ angles manqués identifiés
- [ ] Fichier saved
- [ ] Prêt pour Phase 1

---

## PHASE 1️⃣ : RECHERCHE WEB RÉELLE (1-2h)

### Objectif
Extraire UNIQUEMENT données vérifiées de sources authentiques.

### Process (SKILL_RESEARCH Section A + D)

**Recherche 1 : Pricing officielles**
```
"[tool] pricing 2026"
"[tool] plans cost"
"[tool] pricing page"
```
→ Extraire prix réels, tiers, add-ons

**Recherche 2 : G2 / Capterra**
```
"[tool] G2 reviews 2026"
"[tool] Capterra rating"
```
→ Rating, nb reviews, points récurrents

**Recherche 3 : Reddit honest reviews**
```
"[tool] reddit honest review 2026"
"[tool] reddit problems limitations"
"[tool] reddit worth it"
```
→ Retours terrain, red flags, comparaisons

**Recherche 4 : Alternatives et limitations**
```
"[tool] alternative reddit 2026"
"[tool] limitations reddit"
"[tool] expensive reddit"
```
→ Quand l'outil échoue, alternatives

### Output requis
Fichier `/tmp/claude-1000/.../scratchpad/PHASE1_recherche_[date].md`

Contenu structuré par outil :
```
## [TOOL NAME]

### Pricing 2026
- Free: ...
- Pro: $XX/month
- Enterprise: $XX
- Hidden costs: (portals, add-ons, etc)

### G2/Capterra Rating
- G2: 4.5/5 (1,200 reviews)
- Capterra: 4.3/5 (800 reviews)
- Key strengths: (3-4 points récurrents)
- Key weaknesses: (3-4 points récurrents)

### Reddit Quotes (Authentiques)
- "Citation" (subreddit, upvotes, date)
- Lien source
...

### Limitations Documentées
- Limitation 1 (source: Reddit/G2)
- Limitation 2 (source: G2)
...

### Alternatives Mentionnées
- Alternative 1 (quand + pourquoi)
- Alternative 2 (quand + pourquoi)
```

### Checklist Phase 1
- [ ] 3+ sources WebSearch par outil
- [ ] Pricing réels documentés
- [ ] G2/Capterra ratings présents
- [ ] 2+ citations Reddit authentiques par outil
- [ ] Limitations vérifiées (pas inventées)
- [ ] Sources explicitement listées
- [ ] Données pour 2-3+ outils (si comparatif)
- [ ] Fichier saved

---

## PHASE 2️⃣ : RÉDACTION COMPLÈTE (2-4h)

### Objectif
Créer article 5000+ mots avec TOUS composants + données Phase 1 UNIQUEMENT.

### Process

**Titre — l'intention de recherche prime sur tout le reste (ajouté le 13/09/2026, audit "titres vs intention") :**
Avant d'appliquer une seule des règles de formule ci-dessous, se poser la question inverse : *quelqu'un qui a un problème à résoudre ou un achat à faire taperait-il vraiment cette phrase dans Google ?* Un titre qui coche "outil + catégorie + déclencheur" mais qu'aucun humain ne tape jamais ne convertit pas mieux qu'un titre informationnel — il rate juste la recherche en plus. Vérifier via Google autocomplete / "Autres questions posées" / le protocole `Comparatif Outils/SKILL_RESEARCH.md` avant de figer le titre, pas après.

Un anti-pattern identifié le 13/09/2026 en auditant tous les titres publiés (à ne plus reproduire) :
- **Le "stack" inventé en "ToolA + ToolB"** : "Make + Claude : relance commerciale, prix et méthode", "Semrush + Make : reporting SEO automatisé", "Clay + n8n : pipeline de lead scoring", "Writesonic + Make : 100 meta descriptions SEO"… Personne ne tape "outil A + outil B" comme unité de recherche — on tape le nom de la tâche ("automatiser une relance commerciale avec l'IA") ou un seul nom d'outil suivi de la tâche ("make relance commerciale automatique"). Un tutoriel qui combine deux outils doit mettre en titre l'outil principal + la tâche, et ne citer le second outil que si la combinaison exacte est elle-même une requête connue (rare — vérifier avant, ne pas supposer).

⚠️ Le chiffre impair des "Top N" (`Top [N-1] … + 1 pépite`) N'EST PAS un anti-pattern — retour utilisateur du 13/09/2026 après une tentative de le remplacer par "coller au volume réel" : la règle du chiffre impair reste la norme, voir ci-dessous. La pépite est réellement l'un des outils testés (présenté à part du classement numéroté, pas retiré du total) — ce n'est pas une donnée inventée.

**Titre — 3 ingrédients (ajusté le 13/09/2026, ex-"règle d'intention d'achat" du 12/09) :**
Un titre fort réunit **outil(s) nommé(s)** + **catégorie/type d'outil** + **déclencheur** (achat : vs · ou · comparatif · avis · prix · lequel/quel choisir · meilleur · top N · remplacer — OU informationnel légitime si la tâche elle-même est ce qu'on cherche : "comment faire X", "peut-on encore X en 2026"). Les 3 ingrédients restent la checklist par défaut, mais aucun des 3 ne doit être forcé si le résultat sonne comme une phrase que personne ne tape :
- Sans outil nommé (ex. "5 automatisations IA pour gagner du temps") → on rate toutes les recherches "marque". Toujours nommer le ou les outils réellement couverts par l'article — mais UN outil suffit si le titre couvre un stack ; ne pas empiler tous les noms.
- Sans catégorie (ex. juste "X vs Y" sans dire de quel type d'outil) → on rate les recherches génériques ("meilleur logiciel de X"). Le mot de catégorie doit être dans le titre VISIBLE, pas seulement dans le permalink.
- Sans déclencheur → un tutoriel sur un outil payant doit signaler un axe utile (prix, plan, "vs alternative") si le contenu le permet — jamais au prix d'inventer un prix absent de l'article, et jamais au prix d'un mot-outil ("le match", "le comparatif terrain") qui ne correspond à aucune requête : ces formules restent tolérées comme habillage tant que le reste du titre porte déjà les vrais mots-clés, mais ne comptent pas comme le déclencheur.

**Titre — variation de format (corrigé le 06/08/2026, retour utilisateur) :**
1. **Mot-clé principal proche du début** — outil(s) nommé(s) ou terme de catégorie précis dans les 50-60 premiers caractères, jamais noyé en fin de titre.
2. **Un déclencheur/bénéfice réel** — chiffre, promesse de gain de temps, ou tension à résoudre, à condition que ce soit une formulation qu'on retrouverait dans une recherche ou un "PAA" ("le vrai coût caché", "quand utiliser chacun", "peut-il remplacer").
3. **Varier le format d'un article à l'autre** — ne jamais retomber systématiquement sur le même moule. Alterner entre question ("X peut-il remplacer Y ?", "Quel X choisir en 2026 ?"), "X, Y ou Z : ...", "Top N des...", "Avis X 2026 : ...". Choisir le format qui correspond à l'intention réelle de CE sujet, pas par rotation mécanique.
   - Avant de valider, comparer au titre des articles déjà publiés sur un sujet proche (grep les titres du dossier `src/content/blog/`) : si un autre article possède déjà un triplet d'outils ou une formule quasi identique en titre, changer l'angle ou la combinaison d'outils pour éviter la cannibalisation SEO.
   - Exception assumée : un article purement pédagogique/conceptuel sans outil payant identifiable (ex. explication de concepts) peut rester informationnel — ne pas forcer un faux angle achat qui trahirait le contenu.

**Titre — longueur et chiffres (corrigé le 13/09/2026 : l'intention prime sur le 60 caractères) :**
1. **40-60 caractères = la CIBLE, pas un plafond absolu.** Le plafond dur (`npm run build`) est maintenant à **70** caractères — au-delà, Google tronque trop pour que ça vaille le coup. Entre 61 et 70, le build affiche un avertissement (non bloquant) : c'est le signal pour vérifier que le dépassement sert une vraie requête (ex. un 3e outil réellement recherché) et n'est pas du remplissage. Ne JAMAIS sacrifier un mot porteur d'intention (comme "complet" dans un titre de guide) juste pour repasser sous 60.
2. **Chiffre du listicle : l'impair reste la règle par défaut (corrigé le 13/09/2026 — retour utilisateur sur la tentative "coller au volume réel" du même jour, abandonnée).** Chiffre impair pour les listicles (+20% de CTR vs pair, Backlinko) : préférer "Top 7" ou "Top 9" à "Top 8". Si le compte réel est pair (ex. 8 outils testés), ne JAMAIS retirer un outil réellement testé pour tomber sur un impair — utiliser `Top [N-1] … + 1 pépite` (ex. 8 outils testés → "Top 7 des générateurs de carrousels IA + 1 pépite"). La pépite reste l'un des outils réellement testés, juste mise en avant à part du classement numéroté plutôt que dedans — le total reste exact, ce n'est pas une donnée inventée.
3. **Une parenthèse "proof cue" quand la place le permet** (+38% de CTR) : `(2026)`, `(guide complet)`, `(prix réel)`. Ne pas la sacrifier pour rester sous 60 si elle porte une intention réelle (ex. "guide complet" que quelqu'un cherche vraiment) — voir point 1.
4. **Pour un format "Avis X" : combiner avis + prix + alternatives** dans le titre — c'est la formule la mieux documentée pour ce type. N'annoncer "alternatives" QUE si l'article nomme réellement des outils concurrents, jamais sur une mention de passage.

**Sous-titres H2 — au moins un H2 à intention d'achat (ajouté le 13/09/2026) :**
Chaque article doit contenir au moins un H2 portant explicitement sur le prix, le coût ou le choix : "Prix et plans de X en 2026", "Ce que ça coûte vraiment pour [profil]", "X vaut-il son prix ?", "Verdict par profil". L'audit du 13/09 a montré que 25% seulement des articles avaient un H2 mentionnant le prix — c'était un bon réflexe acquis mais non écrit, donc non garanti. Éviter en revanche de recopier la même formule d'un article à l'autre ("Ce que ça coûte vraiment" apparaissait à l'identique dans 15 articles) : varier la formulation à sujet égal.

**Champ `sujet` — le bandeau en haut de l'article (ajouté le 15/09/2026, retour utilisateur ; étendu le 15/09/2026, 2e audit) :**
OBLIGATOIRE sur TOUT article, quel que soit `format` (`"article"` comme `"guide"`) et quel que soit le préfixe de fichier (`blog_`, `article_`, `compare_`) — pas seulement les guides. C'est le texte affiché dans le bandeau sombre en haut de la page (`.header-badge`) — sans ce champ, il est généré automatiquement en prenant les 2 premiers mots du titre, ce qui produit des bandeaux vagues et répétitifs d'un article à l'autre. Piège déjà rencontré : la première passe du 15/09/2026 n'avait renseigné `sujet` que sur les 18 guides ("au moins pour les guides" dans la demande initiale), laissant 67 articles classiques sur l'ancien fallback ("Visuels Réseaux", "Notion Peut-il", "N8n Openai"…) — corrigé le même jour après audit visuel de toutes les cartes articles. `sujet` doit nommer le sujet concret en 2-4 mots :
- Bon : "Tunnels de vente IA", "Agents IA natifs", "Clonage vocal IA", "Montage vidéo IA".
- Mauvais : "Top 7", "Meilleurs outils", ou toute reprise brute d'un fragment du titre — **jamais "Top N", "meilleur(s)" ni aucun mot de classement dans ce champ**, ce n'est pas sa fonction (le déclencheur d'achat est déjà dans `title`).
- Le sujet doit rester identifiable même sorti de son contexte : quelqu'un qui voit juste le bandeau doit comprendre de quoi parle la page.
- Avant de publier un lot d'articles, vérifier qu'aucun n'a été oublié : `grep -L '^sujet:' src/content/blog/*.md` doit retourner une liste vide.

**Champ `categorie` — 9 valeurs valides, jamais une autre (corrigé le 15/09/2026, audit navigation) :**
`categorie` alimente le fil d'Ariane et son lien cliquable sur la page article — le lien est généré en mettant la valeur en minuscules/tirets, donc toute valeur qui n'est pas EXACTEMENT l'une de celles-ci pointe vers une page inexistante (404 silencieux, personne ne le voit sauf le lecteur qui clique) :
`Outils IA` · `Comparatifs` · `Guides` (réservé aux `format: "guide"`) · `Automatisation` · `Agents IA` · `Vendre` · `Productivité` · `Création de contenu` · `Création de sites` · `Systèmes IA` · `Rédaction`
Ne jamais inventer une variante ("Automatisations" au pluriel, "Cas d'usage", "Stratégie", "Bases & Hacks", etc.) même si elle semble plus juste — si aucune des 9 ne convient, c'est le signal qu'il faut en discuter avant de publier, pas en créer une à la volée.

```yaml
title: "<intention de recherche vérifiée, 40-60 chars cible / 70 max, mot-clé principal + déclencheur — voir 4 axes ci-dessus"
sujet: "<sujet concret, 2-4 mots, jamais 'top'/'meilleur' — voir règle Champ sujet>"
description: "145-155 chars, promesse + bénéfice"
permalink: slug-kebab-case
date: YYYY-MM-DD
format: "article"          # OBLIGATOIRE — "article" ici ; "guide" est réservé aux comparatifs HTML
usage: "…"                 # OBLIGATOIRE — une seule des 8 valeurs, voir ci-dessous
outils: ["Outil A", "…"]   # OBLIGATOIRE — outils réellement ÉVALUÉS (pas simplement cités)
categorie: "<une des 9 valeurs exactes ci-dessus>"
tags: [de Phase 0 questions]
readingTime: "XX min"
charte: rich
accent: "#hexcolor (varier par article)"
kicker: "CATÉGORIE · MOIS ANNÉE"
standfirst: "Audience question ? Réponses : point 1, point 2. Keywords."
keywords: [mots-clés phase 0]
```

**Champs `usage` et `outils` — ils décident où l'article apparaît sur le site (ajouté le 13/09/2026)**

`usage` doit valoir EXACTEMENT une de ces 8 valeurs (le build échoue sinon) :
`Rédaction & SEO` · `Automatisation & agents` · `Prospection & CRM` · `Productivité & organisation` · `Assistants IA` · `Image & vidéo` · `Code & sites web` · `Voix & audio`

Choisir d'après ce que le LECTEUR cherche à faire, pas d'après l'outil : un tutoriel Make pour la prospection va dans `Prospection & CRM`, pas dans `Automatisation & agents`.

`outils` liste les outils réellement évalués — ceux qui ont une tool-card, un pricing-block ou une section dédiée. **Ne pas y mettre les outils seulement mentionnés en passant.** C'est ce compte qui range l'article :
- 1 ou 2 outils → l'article apparaît dans la rubrique **Outils IA** (+ Comparatifs)
- 3 outils ou plus → rubrique **Comparatifs** uniquement
- article conceptuel sans outil payant → `outils: []`

**Structure obligatoire :**

1. **Reading-bar** `<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>`

2. **Article-body wrapper** `<div class="article-body"><div class="container">`

3. **Introduction empathie** (3-5 paragraphes)
   - Situation réelle (pas inventée)
   - Problème utilisateur identifié
   - Questions authentiques listées
   - Hook empathique

4. **Highlight-box intro-besoin**
   ```html
   <div class="highlight-box">
   <strong>Ce que tu vas trouver :</strong> [Promise]
   </div>
   ```

5. **Toc-box** avec anchors
   ```html
   <div class="toc-box">
   <strong>Sommaire</strong>
   <ul>
   <li><a href="#section-1">1. Section titre</a></li>
   </ul>
   </div>
   ```

6. **Needs-framework** (4-5 critères)
   ```html
   <div class="needs-framework">
   <h3>X critères pour...</h3>
   <ul>
   <li><span class="need-number">🔢</span> <strong>Critère:</strong> Description</li>
   </ul>
   </div>
   ```

7. **H2 sections détaillées** (3-7 sections)
   - Chaque H2 : 800-1200 mots
   - Intro + sous-sections + exemples
   - Données UNIQUEMENT Phase 1

8. **Pullquotes** (2+ total)
   ```html
   <div class="pullquote">
   "Citation percutante en rapport direct avec la section"
   </div>
   ```

9. **Reddit-quotes** (2+ total, authentiques de Phase 1)
   ```html
   <p><em>"Citation Reddit"</em> — r/subreddit, 234 upvotes</p>
   ```

10. **Comparison-tables** (si comparatif)
    ```html
    <table class="comparison-table">
    <thead><tr><th>Critère</th><th>Tool A</th><th>Tool B</th></tr></thead>
    <tbody>...</tbody>
    </table>
    ```

11. **Gem-box** (pépite)
    ```html
    <div class="gem-box">
    <strong>La pépite :</strong> [Insight souvent oublié]
    </div>
    ```

12. **Redflag-box** (3-4 pièges)
    ```html
    <div class="redflag-box">
    <strong>Red flags à éviter</strong>
    <ul>
    <li>❌ <strong>Piège :</strong> Explication honnête</li>
    </ul>
    </div>
    ```

13. **CTA-trial-box** (essai gratuit / plan payant — un par outil principal évalué)
    - Toujours noir/orange (`cta-trial-box`) — signature Reflex IA constante quel que soit l'accent de l'article, ne jamais reprendre la couleur `--accent`
    - Placement : juste après la présentation du prix de l'outil (fin de section pricing), avant la section suivante
    - Copy honnête : reprendre les vraies conditions d'essai de Phase 1 (CB requise ou non, durée, plan gratuit permanent vs trial limité) — jamais une promesse générique
    - Pour un article comparatif avec plusieurs outils principaux : un encart par outil, chacun à son point de présentation de prix respectif
    ```html
    <div class="cta-trial-box">
    <div class="cta-trial-kicker">Tester [Outil]</div>
    <h3>[Condition d'essai réelle — ex: 7 jours d'essai gratuit sur le plan Pro]</h3>
    <p>[Détail honnête : CB requise ou non, ce qui est inclus, prix ensuite]</p>
    <div class="cta-trial-actions">
    <a href="https://[site-officiel]" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer [Outil] gratuitement →</a>
    <span class="cta-trial-note">[Note courte : sans engagement / plan dès $X]</span>
    </div>
    </div>
    ```

14. **Verdict-table** (recommandations par profil)
    - Classe exacte `verdict-table` (jamais `comparison-table`, réservée au composant 10) — toujours un vrai `<table>`, jamais une grille de `<div>`
    ```html
    <table class="verdict-table">
    <thead>
    <tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
    </thead>
    <tbody>
    <tr><td>[Profil]</td><td>[Outil recommandé]</td><td>[Raison concrète en une phrase]</td></tr>
    </tbody>
    </table>
    ```

15. **FAQ section** + JSON-LD
    - Toujours envelopper dans `.faq-section > .container` — sans ce `.container` interne, la section s'affiche sur toute la largeur de la page au lieu de la largeur de l'article (bug constaté le 05/08/2026)
    ```html
    <div class="faq-section">
    <div class="container">
    <h2>Questions fréquentes</h2>

    <div class="faq-item">
    <h3>Question 1 ?</h3>
    <p>Réponse directe.</p>
    </div>

    </div>
    </div>

    <script type="application/ld+json">
    {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [...]}
    </script>
    ```

16. **Maillage interne** (3+ liens)
    ```html
    <h2>Articles Liés</h2>
    <ul>
    <li><a href="/blog/[slug]/">Titre</a> — Description courte</li>
    </ul>
    ```

17bis. **Tool-card + ratings-block + pricing-block** (obligatoire pour tout article qui évalue un ou plusieurs outils individuellement — comparatifs multi-outils, tests d'outil unique)
    - Ces trois classes ont un nom PROCHE mais DISTINCT de leurs sous-éléments — ne jamais inventer de préfixe court (`tc-`, `pb-`, `rating-item` n'existent pas dans le CSS et rendent sans aucun style, bug constaté le 05/08/2026). Copier exactement la structure ci-dessous.
    ```html
    <div class="tool-card">
    <div class="tool-card-header">
    <div class="tool-logo" style="background:#[couleur de marque];">[1-2 lettres]</div>
    <div class="tool-card-meta">
    <div class="tool-card-name">[Nom outil]</div>
    <div class="tool-card-type">[Positionnement court]</div>
    </div>
    <div class="tool-score"><div class="tool-score-num">[note ou statut]</div><span class="tool-score-label">[source]</span></div>
    </div>

    <p>[Paragraphe de présentation ou données clés — un &lt;p&gt; direct hérite du style .tool-card p, pas besoin de classe]</p>

    <div class="ratings-block">
    <p>[Phrase avec les notes réelles — ex : G2 : 4,5/5 sur 200+ avis. Capterra : 4,7/5.]</p>
    </div>

    <div class="tool-pros-cons">
    <div class="tool-pros"><h4>Points forts</h4>
    <ul>
    <li><span class="pro-dot"></span>[Point fort]</li>
    </ul>
    </div>
    <div class="tool-cons"><h4>Points faibles</h4>
    <ul>
    <li><span class="con-dot"></span>[Point faible]</li>
    </ul>
    </div>
    </div>

    <div class="tool-verdict"><strong>À retenir</strong>[Synthèse assumée en 1-2 phrases]</div>
    </div>
    ```
    - Si l'outil a plusieurs plans tarifaires à présenter, ajouter un `pricing-block` (avant ou après le `ratings-block`, jamais imbriqué dedans) :
    ```html
    <div class="pricing-block">
    <div class="pricing-block-title">Plans disponibles</div>
    <div class="pricing-plans">
    <div class="pricing-plan">
    <div class="pricing-plan-name">[Nom du plan]</div>
    <div class="pricing-plan-price">[Prix]<span>/mois</span></div>
    <div class="pricing-plan-note">[Ce qui est inclus]</div>
    </div>
    <div class="pricing-plan highlight">
    <div class="pricing-plan-badge">Recommandé</div>
    <div class="pricing-plan-name">[Nom du plan]</div>
    <div class="pricing-plan-price">[Prix]<span>/mois</span></div>
    <div class="pricing-plan-note">[Ce qui est inclus]</div>
    </div>
    </div>
    </div>
    ```

17. **SVG inline — visuels optionnels** (seulement si pertinent pour illustrer une comparaison, un workflow, un modèle, ou tout format visuel)
    - Placer : après une section dense (3+ paragraphes) ou pour illustrer un concept clé
    - Structure : `<figure class="workflow-figure">` (style déjà défini dans article-components.css)
    - Toujours citer source données dans `<figcaption>` (ex : "Données : LLM Stats, TLDL, juillet 2026")
    - Types recommandés : workflow/pipeline, carte positionnement (2D scatter), graphique barres (comparaison magnitude), jauge/gauge (ratio), flowchart décision, infographie
    - **JAMAIS** : importer/linker images externes ou graphiques tiers — créer l'SVG à partir des données Phase 1
    - Ne jamais dupliquer un tableau déjà présent
    ```html
    <figure class="workflow-figure">
    <div class="wf-label">Titre du visuel descriptif</div>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 [width] [height]" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
    <!-- SVG maison — créé à partir des données vérifiées de Phase 1 -->
    </svg>
    <figcaption>Données : [source authentique de Phase 1 — ex: G2, Capterra, Reddit, pricing officiel]</figcaption>
    </figure>
    ```

18. **Article-footer**
    ```html
    <footer class="article-footer">
    <div class="container">
    <p style="color: #fff;"><strong>Résumé :</strong> [Key takeaway]</p>
    </div>
    </footer>
    ```

**Format OBLIGATOIRE :**
- [ ] Fichier .md avec `charte: rich`
- [ ] Zéro CSS inline (`style=` forbidden)
- [ ] Zéro `<style>` blocks
- [ ] Zéro `<script>` (except FAQ JSON-LD)
- [ ] Header PAS dans body (Astro le génère)
- [ ] HTML pur seulement
- [ ] Noms fichier : `blog_YYYY-MM-DD_slug-kebab.md`

**Ton OBLIGATOIRE (SKILL_HUMAN_WRITING) :**
- [ ] Zéro "De plus", "En outre", "Par ailleurs"
- [ ] Zéro "Dans ce guide, nous allons..."
- [ ] Zéro adjectifs vides sans chiffres
- [ ] Voix variable (shorts + longs)
- [ ] Opinions tranchées assumées
- [ ] Anecdotes UNIQUEMENT si chiffrées

**SEO OBLIGATOIRE (SKILL_SEO_GEO) :**
- [ ] Title < 60 chars
- [ ] Meta description 145-155 chars
- [ ] H1 unique contenant keyword
- [ ] Keyword < 100 premier mots
- [ ] H2 avec variantes sémantiques
- [ ] Réponses directes début section
- [ ] Au moins 1 question/réponse (H3)

### Checklist Phase 2
- [ ] Frontmatter complet et correct
- [ ] 16/16 composants obligatoires présents
- [ ] SVG inline ajouté (si pertinent pour illustration — comparaison/workflow/modèle) ✅ optionnel
- [ ] 5000+ mots
- [ ] Toutes données de Phase 1
- [ ] Format charte:rich strict
- [ ] Zéro CSS inline, zéro style blocks
- [ ] Header PAS dans body
- [ ] Ton anti-IA validated
- [ ] SEO checklist passed
- [ ] Fichier créé : `/home/radoraj/REFLEX IA/src/content/blog/blog_YYYY-MM-DD_slug.md`

---

## PHASE 3️⃣ : AUDIT QUALITÉ (45-60 min)

### Objectif
Vérifier score >= 80/100 sur 5 critères.

### Process (SKILL_AUDIT_CONTENU.md)

**5 Critères + poids :**

1. **SEO Technique (20%)**
   - [ ] Title < 60 chars ✅
   - [ ] Meta 145-155 chars ✅
   - [ ] H1 unique keyword ✅
   - [ ] Keyword < 100 words ✅
   - [ ] H2 sémantiques variées ✅
   - [ ] 2+ sources externes citées ✅

2. **Qualité Contenu (25%)**
   - [ ] Arguments étayés (données Phase 1) ✅
   - [ ] Toutes données vérifiées ✅
   - [ ] Sources explicites ✅
   - [ ] Exemples concrets ✅
   - [ ] Pas d'anecdotes inventées ✅

3. **Facilité Lecture (20%)**
   - [ ] Phrases courtes + long mix ✅
   - [ ] Jamais 3 paragraphes consécutifs sans composant ✅
   - [ ] Pullquotes placées ✅
   - [ ] Tables parsemées ✅
   - [ ] Visual breaks abondants ✅

4. **Rétention (20%)**
   - [ ] Accroche empathique (pas prix) ✅
   - [ ] Storytelling présent ✅
   - [ ] Voix variable (registres) ✅
   - [ ] CTA explicite : cta-trial-box présent pour chaque outil principal, noir/orange, placé après la présentation du prix ✅
   - [ ] Verdict table final ✅

5. **Détection IA (15%)**
   - [ ] Zéro "De plus", "En outre" ✅ (grep)
   - [ ] Zéro "Dans ce guide..." ✅
   - [ ] Zéro adjectifs vides ✅
   - [ ] Voix humaine ✅
   - [ ] Pas d'anecdotes fictives ✅

### Scoring Formula
```
Score = (SEO×0.20 + Contenu×0.25 + Lecture×0.20 + Rétention×0.20 + IA×0.15) × 100
```

### Output requis
Fichier `/tmp/claude-1000/.../scratchpad/PHASE3_audit_[date].md`

Contenu :
```
## AUDIT SCORING

### SEO Technique (20%)
- Title: ✅ 52 chars
- Meta: ✅ 148 chars
...
**Score: 5/5**

### Qualité Contenu (25%)
...
**Score: 4.5/5**

### Facilité Lecture (20%)
...
**Score: 5/5**

### Rétention (20%)
...
**Score: 5/5**

### Détection IA (15%)
...
**Score: 5/5**

---
## SCORING FINAL

(5 + 4.5 + 5 + 5 + 5) / 5 = **SCORE: 88/100** ✅

**VERDICT: APPROVED FOR PUBLICATION**
```

### Checklist Phase 3
- [ ] Score calculé sur 5 critères
- [ ] Score final >= 80/100
- [ ] Si < 80 : identifier défauts + corriger + re-audit
- [ ] Fichier audit saved
- [ ] Prêt pour Phase 4

---

## PHASE 4️⃣ : PUBLICATION (30 min)

### Objectif
Déployer article en production live.

### Process

**Étape 1 : Préparer le fichier**
```bash
cd "/home/radoraj/REFLEX IA"
# Vérifier que blog_YYYY-MM-DD_slug.md existe
ls -lh src/content/blog/blog_YYYY-MM-DD_*.md
```

**Étape 2 : Build Astro (AVANT push — inclut le check des liens internes)**
```bash
npm run build
# npm run build lance d'abord scripts/check-internal-links.mjs : si un lien interne
# est mort ou pointe vers une route inexistante (ex: /comparatifs/xxx/ qui n'existe pas,
# seul /comparatifs/ plat existe via [categorie].astro), le build échoue ICI, avant tout push.
# Vérifier : "43 page(s) built" (ou +1 vs avant)
```
Si le build échoue (liens invalides, erreur Astro) : corrige le fichier et relance `npm run build`.
Ne passe à l'étape 3 que si le build est vert.

**Étape 3 : Vérifier HTML**
```bash
ls -lh dist/blog/slug-kebab-case-2026/index.html
# Taille > 20K
wc -w dist/blog/slug-kebab-case-2026/index.html
# Mots > 4000
```

**Étape 4 : Git (seulement après build + vérification HTML réussis)**
```bash
git add src/content/blog/blog_YYYY-MM-DD_slug.md
git commit -m "blog: [titre court] — [type/date/mois année]"
git push origin main
```

### Checklist Phase 4
- [ ] npm run build (avec check-internal-links) : vert, "43 page(s) built"
- [ ] HTML généré > 20K
- [ ] Article accessible : `/blog/slug-kebab-case-2026/`
- [ ] Pas d'erreurs Astro
- [ ] Git add + commit réussi
- [ ] Git push origin main réussi (uniquement après build vert)
- [ ] Git log affiche commit

---

## 🎯 CHECKLIST FINAL (AVANT DE TERMINER)

**Article est COMPLET si :**

- [ ] PHASE 0 : Questions mining fichier saved
- [ ] PHASE 1 : Recherche web fichier + sources documentées
- [ ] PHASE 2 : Article .md 5000+ mots + 16/16 composants obligatoires + SVG inline si pertinent + format strict
- [ ] PHASE 3 : Audit scoring >= 80/100
- [ ] PHASE 4 : Git live + build success
- [ ] URL accessible : `/blog/slug-kebab-case/`
- [ ] HTML généré > 20K
- [ ] Pas d'erreurs visuelles

**Tous cochés = Article FINI et LIVE**

---

## ⚠️ ERREURS CRITIQUES (NE PAS FAIRE)

- ❌ Passer Phase 0 (questions)
- ❌ Passer Phase 1 (recherche web)
- ❌ Générer sans données Phase 1
- ❌ Composants < 16/16
- ❌ Score audit < 80/100 (corriger d'abord)
- ❌ Header `<header>` dans body (Astro le génère)
- ❌ CSS inline quelconque
- ❌ Publier sans build success
- ❌ Inventer un nom de classe CSS non listé dans ce fichier (ex: `nf-*`, `ctb-*`, `tc-*`, `pb-*`, `vt-*`) — copier exactement les classes des exemples ci-dessus. Une classe inventée ne casse pas le build (Astro accepte n'importe quelle string) mais rend sans aucun style sur le site — le bug passe inaperçu jusqu'à une relecture visuelle manuelle. Avant de livrer, `grep` le fichier produit contre `src/styles/article-components.css` pour confirmer que chaque classe de composant utilisée y est bien définie.

**Si une erreur = STOP. Corriger avant suite.**

---

## 📚 RÉFÉRENCES OBLIGATOIRES

Charger avant de commencer :

- `./BLOG_FACTORY_SKILLS/CERVEAU.md`
- `./BLOG_FACTORY_SKILLS/SKILL_RESEARCH.md`
- `./BLOG_FACTORY_SKILLS/SKILL_ARTICLE_LAYOUT.md`
- `./BLOG_FACTORY_SKILLS/SKILL_HUMAN_WRITING.md`
- `./BLOG_FACTORY_SKILLS/SKILL_SEO_GEO.md`
- `./BLOG_FACTORY_SKILLS/SKILL_AUDIT_CONTENU.md`

---

## 🚀 INVOCATION

**Quand utilisateur dit :**
```
"Crée un article sur X"
```

**Je fais :**
```
1. Charge cette SKILL (SKILL_BLOG_FACTORY.md)
2. Charge tous les références
3. Phase 0 → Phase 1 → Phase 2 → Phase 3 → Phase 4
4. Zéro interaction utilisateur
5. Deliverable : Article LIVE en production
```

---

## 📊 VERSION & STATUT

- **Version :** 1.0 (final)
- **Créé :** 2026-08-01
- **Statut :** OBLIGATOIRE pour TOUS articles Reflex IA blog
- **Maintenance :** Updater si BLOG_FACTORY skills changent

---

**Skill créé pour qualité production 100% autonome. Zéro déviation.**

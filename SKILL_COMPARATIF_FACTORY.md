# SKILL : COMPARATIF_FACTORY REFLEX IA
> Reformatage et publication autonome des comparatifs d'outils dans l'onglet "Comparatifs" du site. Zéro intervention utilisateur.

---

## QUAND INVOQUER CETTE SKILL

Utilisateur dit :
- "Publie ce comparatif sur le site"
- "Reformate le comparatif [sujet] pour Reflex IA"
- "Lance un comparatif [sujet]" en visant une publication site (pas un livrable HTML autonome)
- Toute demande de mise en ligne d'un comparatif dans l'onglet Comparatifs

**→ Je charge cette SKILL et exécute Phases 0-3 complètement**

Cette skill ne sert PAS à générer un comparatif HTML autonome (ça, c'est le rôle de `Comparatif Outils/CERVEAU_v2.md` + `SKILL_COMPARATIF.md`, système CAS 1, qui produit des livrables `.html` exportables/partageables hors site). Cette skill prend un comparatif déjà produit (par ce système ou fourni brut) et le transforme en page Astro publiée sur reflex-ia.

---

## SOURCES ET RÉFÉRENCES

Dossier source des comparatifs bruts et du système CAS 1 : `/home/radoraj/REFLEX IA/Comparatif Outils/`
- `CERVEAU_v2.md` — système complet de génération de comparatifs HTML autonomes (CAS 1 à 6)
- `SKILL_COMPARATIF.md` — design system du tableau HTML source (valeurs de référence pour l'extraction des données : scores, couleurs de marque, badges, pépite, red flags)
- `SKILL_QA.md` — checklist qualité technique/design du comparatif source
- `SKILL_RESEARCH.md` Section A — protocole de recherche si le comparatif doit être créé ou enrichi avant reformatage

Si aucun comparatif source n'existe encore pour le sujet demandé : charger `CERVEAU_v2.md` CAS 1 + `SKILL_RESEARCH.md` Section A pour le produire d'abord, PUIS enchaîner sur cette skill pour le publier.

---

## OBJECTIFS À ATTEINDRE (NON-NÉGOCIABLES)

| Critère | Objectif | Vérification |
|---------|----------|--------------|
| **Titre SEO** | Intention de recherche vérifiée d'abord ; 40-60 caractères cible, 70 max | Inspection frontmatter |
| **Intro** | 2-4 paragraphes, présente l'intérêt de la catégorie d'outils, zéro "Dans ce guide..." | Lecture |
| **Encart critères** | 1 `needs-framework` reprenant les 4 critères de scoring, chacun expliqué | Inspection code |
| **Post social** | 100% supprimé (LinkedIn/Twitter/Instagram + bouton copier + script associé) | Grep `copyPost\|post-text\|Post LinkedIn` → 0 résultat |
| **Table comparative** | Classes `cmp-table`, triée par score décroissant, pips + rangs conservés | Inspection code |
| **Pépite / Red flags** | `gem-box` / `redflag-box` réutilisés tels quels | Inspection code |
| **Données** | 100% reprises du comparatif source, aucune invention | Comparaison avec fichier source |
| **Publication** | Live + build success + visible dans `/comparatifs` | Git log + Astro build |

---

## PHASE 0️⃣ : LECTURE DE LA SOURCE

### Process
1. Lire le fichier `.html` source dans `Comparatif Outils/`
2. Extraire :
   - Titre / sous-titre d'origine
   - Les 4 critères de scoring et leurs couleurs
   - Le tableau complet (rang, outil, scores par critère, gratuit/prix, avis, contenu clé, verdict, badge)
   - Section "Ce que créent/font les utilisateurs" (grille)
   - Section "Recommandations par profil" (grille)
   - Pépite (outil + raisons)
   - Red flags (liste outils + justifications)
   - Bandeau intrus retirés (si présent)
3. Repérer et exclure d'office : la section "Post LinkedIn/Instagram" et le `<script>` `copyPost`

### Checklist Phase 0
- [ ] Fichier source lu en entier
- [ ] Toutes les données extraites (aucune perte)
- [ ] Section post social identifiée pour exclusion

---

## PHASE 1️⃣ : REFORMATAGE

### 1. Titre SEO + métadonnées

**Titre — toujours nommer 2-3 outils réels du comparatif, jamais la seule catégorie générique. Varier le format à chaque comparatif (corrigé le 06/08/2026, retour utilisateur).**
`"[Catégorie] : comparatif complet 2026"` est un titre SEO faible — personne ne tape "rédaction copywriting IA comparatif complet 2026" dans Google. Mais répéter mécaniquement "[Outil 1] vs [Outil 2] vs [Outil 3] : [catégorie] [année]" sur CHAQUE comparatif est aussi un défaut (monotonie, moins de couverture de requêtes différentes). 4 axes à combiner, en variant le format d'un comparatif à l'autre :
1. Mot-clé principal (outil(s) ou catégorie précise) dans les 50-60 premiers caractères.
2. Un déclencheur/bénéfice : "lequel choisir", "le vrai coût cachë", "le match".
3. Mots déclencheurs : "2026", "comparatif", "Top N", "avis" — varier lequel est utilisé.
4. Alterner le format : `"X, Y ou Z : lequel choisir en [année] ?"` · `"[Catégorie] [année] : le match X, Y, Z"` · `"Top N des [catégorie] en [année]"` · `"X vs Y vs Z : [mot-clé court] [année]"`. Ne jamais enchaîner deux comparatifs consécutifs de la file avec exactement le même moule.
- Choisir 2-3 outils parmi le TOP du tableau (triés par score), en privilégiant les plus reconnus si plusieurs se valent — jamais un outil halo hors sujet.
- Vérifier par grep qu'aucun autre article publié ne porte déjà ce triplet ou une formule quasi identique — si collision, changer la combinaison d'outils ou l'angle.
- Exemples réels appliqués : `"Writesonic, Jasper ou Copy.ai : rédaction IA 2026"` · `"SEO IA 2026 : le match Surfer SEO, NeuronWriter, Semrush"` · `"IA de code 2026 : Cursor, Windsurf ou Claude Code ?"` · `"Semrush, Ahrefs ou SE Ranking : lequel choisir en 2026 ?"`.
- **L'intention de recherche prime sur la formule (corrigé le 13/09/2026, audit "titres vs intention") :** avant de figer un titre, vérifier via autocomplete Google / PAA / `SKILL_RESEARCH.md` que quelqu'un tape vraiment cette phrase — une formule qui coche toutes les cases stylistiques mais ne correspond à aucune requête réelle ne convertit pas. Un artifice identifié à ne plus reproduire : empiler plusieurs noms de marque en "ToolA + ToolB" quand la vraie requête ne combine pas ces marques. Le chiffre impair d'un Top N (`+ 1 pépite`) N'EST PAS concerné — voir point 2 ci-dessous, il reste la norme (retour utilisateur du 13/09/2026, après une tentative de le remplacer par "volume réel" abandonnée le même jour).
- **4 signaux mesurés (ajoutés le 13/09/2026, le point 2 restauré le même jour après retour utilisateur) :** (1) **40-60 caractères = la cible, pas le plafond.** Le plafond dur (`npm run build`) est à **70** ; entre 61 et 70 le build avertit sans bloquer — c'est l'occasion de vérifier que le dépassement sert une intention réelle (ex. "guide complet" plutôt que "guide") et n'est pas coupé juste pour repasser sous 60 ; (2) **chiffre impair OBLIGATOIRE pour un "Top N"** (+20% de CTR vs pair, Backlinko). Si le comparatif source contient un nombre pair d'outils, ne jamais en retirer ni en inventer un : utiliser la formule **"Top [N-1] … + 1 pépite"**, le guide ayant déjà une section pépite — la pépite reste l'un des outils réellement testés, juste sortie du classement numéroté. Exemple réel : 8 générateurs de carrousels testés → `Top 7 des générateurs de carrousels IA + 1 pépite`. Le total reste exact (7 classés + 1 pépite = 8 testés), ce n'est pas une donnée inventée ; (3) une **parenthèse "proof cue"** quand la place le permet (`(2026)`, `(prix réel)`) — +38% de CTR mesuré, à garder même au-delà de 60 caractères si elle porte une intention réelle (voir point 1) ; (4) pour un format "Avis X", **combiner avis + prix + alternatives**, mais n'annoncer "alternatives" que si le comparatif nomme réellement des concurrents.
- **Anti-doublon (ajouté le 13/09/2026, après 2 republications constatées) :** avant de reformater une source, vérifier qu'aucun article publié n'évalue déjà le même jeu d'outils — `grep '^outils:' src/content/blog/*.md`, quel que soit le préfixe du fichier. Deux pages couvrant les mêmes 8 outils se cannibalisent. En revanche, un panorama de 9 outils et un duel des 3 leaders du même secteur sont deux angles légitimes : ce qui compte est le jeu d'outils, pas la proximité des titres. Le build échoue au-delà de 80 % d'outils en commun.
- **`format: "guide"` est obligatoire** : c'est lui qui place le comparatif dans la rubrique Guides (et l'exclut de Comparatifs). Un comparatif sans ce champ disparaît de la rubrique.
- **`usage` doit valoir exactement une de ces 8 valeurs** (le build échoue sinon) : `Rédaction & SEO` · `Automatisation & agents` · `Prospection & CRM` · `Productivité & organisation` · `Assistants IA` · `Image & vidéo` · `Code & sites web` · `Voix & audio`. Choisir d'après ce que le lecteur cherche à faire. Image et vidéo sont volontairement fusionnés ; la voix reste séparée (personne ne cherche du clonage vocal sous « Image & vidéo »).
- **Le mot de catégorie doit être dans le titre VISIBLE, pas seulement dans le permalink** (audit du 12/09/2026 : `"ElevenLabs, Murf ou Play.ht : lequel choisir en 2026 ?"` a le déclencheur "lequel choisir" mais pas "voix IA"/TTS — mot-clé perdu). Un titre `"X, Y ou Z : lequel choisir en [année] ?"` sans catégorie est incomplet ; préférer `"X, Y ou Z : quel [catégorie] choisir en [année] ?"`.
- **`categorie: "Guides"` — pas `"Comparatifs"` (corrigé le 15/09/2026, audit navigation).** Un comparatif au format guide vit dans la rubrique Guides ; lui laisser `categorie: "Comparatifs"` affiche un fil d'Ariane qui pointe vers la mauvaise rubrique. Les 9 valeurs valides de `categorie` (et pourquoi ça casse sinon) sont documentées dans `SKILL_BLOG_FACTORY.md`.
- **Champ `sujet` obligatoire — le bandeau en haut de la page, sur TOUT comparatif publié, pas seulement les guides (règle étendue le 15/09/2026 après audit : 67 articles non-guides avaient été oubliés lors de la 1ère passe).** 2-4 mots concrets (`"Tunnels de vente IA"`, `"Clonage vocal IA"`, `"Agents IA autonomes"`), **jamais "Top N" ni "meilleur(s)"** — le déclencheur d'achat reste dans `title`, `sujet` ne fait que nommer le sujet. Détail complet dans `SKILL_BLOG_FACTORY.md`.

```yaml
title: "<intention de recherche vérifiée, 40-60 chars cible / 70 max, mot-clé + déclencheur — voir 4 axes ci-dessus>"
sujet: "<sujet concret, 2-4 mots, jamais 'top'/'meilleur'>"
description: "145-155 chars, promesse + nb outils testés"
permalink: slug-kebab-case
date: YYYY-MM-DD
format: "guide"            # OBLIGATOIRE — range le comparatif dans la rubrique Guides
usage: "…"                 # OBLIGATOIRE — une des 8 valeurs, voir ci-dessous
outils: ["Outil A", "…"]   # OBLIGATOIRE — les outils du tableau comparatif
categorie: "Guides"        # PAS "Comparatifs" — le guide vit dans la rubrique Guides
tags: [mots-clés catégorie]
readingTime: "X min"
charte: rich
format: "comparatif"
accent: "#6C5CE7"                     # ou couleur dominante de la catégorie
kicker: "COMPARATIFS · MOIS ANNÉE"
standfirst: "Quel [catégorie] choisir ? Réponses : top outils avec scores, pépite méconnue, red flags à éviter."
keywords: [mot-clé principal, variantes]
```

Nom de fichier obligatoire : `/home/radoraj/REFLEX IA/src/content/blog/compare_YYYY-MM-DD_slug-kebab.md`
(le préfixe `compare_` est déjà routé comme les articles `blog_` — aucune modification de code nécessaire)

### 2. Introduction (remplace le header brut du HTML source)

3-4 paragraphes, ton Reflex IA (première personne assumée, phrases courtes après les longues, zéro transition IA) :
- Paragraphe 1 : la situation/problème qui pousse à chercher ce type d'outil
- Paragraphe 2 : pourquoi le choix est difficile aujourd'hui (trop d'options, specs qui se ressemblent, etc.)
- Paragraphe 3 : ce que l'article apporte concrètement (nb d'outils testés, méthode de scoring)

Zéro "Dans ce guide, nous allons...". Zéro adjectif vide non chiffré.

### 3. Encart critères (nouveau — obligatoire)

Réutilise le composant `needs-framework` existant. Reprend les 4 critères du comparatif source et les EXPLIQUE (pas juste les nommer) :

```html
<div class="needs-framework">
<h3>4 critères pour choisir votre [catégorie d'outil]</h3>
<ul>
<li><span class="need-number">1</span> <strong>[Critère 1]</strong> — explication concrète de ce que ça couvre et pourquoi ça compte.</li>
<li><span class="need-number">2</span> <strong>[Critère 2]</strong> — idem.</li>
<li><span class="need-number">3</span> <strong>[Critère 3]</strong> — idem.</li>
<li><span class="need-number">4</span> <strong>[Critère 4]</strong> — idem.</li>
</ul>
</div>
```

Placement : juste après l'intro, avant le tableau.

### 4. Bandeau intrus (si présent dans la source)

```html
<div class="cmp-intrus-banner"><strong>Outils écartés :</strong> [Nom] — [raison]. [Nom] — [raison].</div>
```

### 5. Tag bar (légende des critères)

```html
<div class="cmp-tagbar">
<div class="cmp-tag"><span class="cmp-tag-dot" style="background:#6C5CE7;"></span>Critère 1</div>
<div class="cmp-tag"><span class="cmp-tag-dot" style="background:#00B388;"></span>Critère 2</div>
<div class="cmp-tag"><span class="cmp-tag-dot" style="background:#FF6B35;"></span>Critère 3</div>
<div class="cmp-tag"><span class="cmp-tag-dot" style="background:#3B8BD4;"></span>Critère 4</div>
</div>
```

### 6. Tableau comparatif principal

Classe `cmp-table`, triée par score décroissant, une `<tr>` par outil avec classe de rang :

```html
<table class="cmp-table">
<thead><tr><th>#</th><th>Outil</th><th>Critère 1</th><th>Critère 2</th><th>Critère 3</th><th>Critère 4</th><th>Score</th><th>Prix</th><th>Avis</th><th>Verdict</th></tr></thead>
<tbody>
<tr class="cmp-rank-1">
<td><span class="cmp-rn cmp-rn-1">1</span></td>
<td><div class="cmp-tool-name"><div class="cmp-logo" style="background:#00C4CC;">Ca</div><div><div class="cmp-tool-name-text">Canva</div><div class="cmp-tool-type">Design tout-en-un + IA</div></div></div></td>
<td><div class="cmp-pip-row"><div class="cmp-pip cmp-pip-c1"></div><div class="cmp-pip cmp-pip-c1"></div><div class="cmp-pip cmp-pip-c1"></div><div class="cmp-pip cmp-pip-c1"></div><div class="cmp-pip cmp-pip-off"></div></div></td>
<!-- répéter pour chaque critère avec cmp-pip-c2/c3/c4 -->
<td><strong>18/20</strong></td>
<td><span class="cmp-price-free">✅ Gratuit</span><span class="cmp-price-paid">Pro ~15€/mois</span></td>
<td><span class="cmp-stars">★★★★★</span> 4.7 (11k+ G2)</td>
<td><span class="cmp-badge cmp-badge-gold">🥇 Indétrônable</span></td>
</tr>
</tbody>
</table>
```

Rangs 1-2 → `cmp-rank-1`/`cmp-rank-2` + `cmp-rn-1`/`cmp-rn-2` (or) · rang 3 → `cmp-rank-3`/`cmp-rn-3` (vert) · rangs 4-5 → `cmp-rank-4`/`cmp-rank-5`/`cmp-rn-4`/`cmp-rn-5` (bleu) · au-delà → `cmp-rn-n` (gris), pas de classe de fond sur la ligne.
Badges : `cmp-badge-gold` / `cmp-badge-silver` / `cmp-badge-blue` / `cmp-badge-ok` / `cmp-badge-warn` / `cmp-badge-red`.

### 7. Section "Ce que créent/font les utilisateurs"

```html
<div class="cmp-section-heading"><span><h3>Ce que créent les utilisateurs avec ces outils</h3></span></div>
<div class="cmp-content-grid">
<div class="cmp-content-card">
<div class="cmp-content-card-top"><h4>Post statique</h4><span class="cmp-content-tag" style="border-color:#6C5CE7;color:#6C5CE7;">Canva</span><span class="cmp-content-tag" style="border-color:#6C5CE7;color:#6C5CE7;">Adobe Express</span></div>
<div class="cmp-content-card-body"><ul><li>Visuel produit pour Instagram/LinkedIn</li><li>Bannière promo saisonnière</li></ul></div>
</div>
<!-- 3x2 cartes -->
</div>
```

### 8. Section "Recommandations par profil"

```html
<div class="cmp-section-heading"><span><h3>Recommandations par profil</h3></span></div>
<div class="cmp-profile-grid">
<div class="cmp-profile-card"><h4>Freelance solo, petit budget</h4><span class="cmp-profile-tool">Canva</span><span class="cmp-profile-tool">Photopea</span></div>
<!-- 2x3 cartes -->
</div>
```

### 9. Pépite & Red flags

Réutiliser tels quels les composants existants (déjà dans article-components.css) :

```html
<div class="gem-box">
<h3>La pépite</h3>
<p>[Outil sous-estimé] — [2-3 raisons concrètes et terrain].</p>
</div>

<div class="redflag-box">
<h3>Red flags à éviter</h3>
<div class="redflag-item"><strong>[Outil]</strong> — [justification honnête].</div>
<!-- 3-4 items -->
</div>
```

### 10. CE QU'ON SUPPRIME — OBLIGATOIRE

- ❌ Toute la section "Post LinkedIn/Instagram" du comparatif source
- ❌ Le bouton "Copier" et le `<script>copyPost()</script>` associé
- ❌ Toute mention "sauvegardez / commentez / taguez" ou hashtags de fin

### Maillage interne (comme les articles)

Ajouter en fin d'article 2-3 liens vers d'autres comparatifs ou articles Reflex IA pertinents :
```html
<h2>Comparatifs liés</h2>
<ul>
<li><a href="/blog/[slug]/">Titre</a> — description courte</li>
</ul>
```

### Checklist Phase 1
- [ ] Frontmatter complet (title SEO, description, permalink, categorie: "Comparatifs", format: "comparatif")
- [ ] Intro 2-4 paragraphes, zéro ouverture générique
- [ ] Encart `needs-framework` avec les 4 critères expliqués, placé avant le tableau
- [ ] Table `cmp-table` triée par score décroissant, tous les outils du comparatif source présents
- [ ] Grilles contenu + profils présentes si la source les contient
- [ ] `gem-box` et `redflag-box` présents avec le contenu de la source
- [ ] Section post social et script `copyPost` totalement absents
- [ ] Fichier créé : `src/content/blog/compare_YYYY-MM-DD_slug.md`

---

## PHASE 2️⃣ : QA

Reprendre `Comparatif Outils/SKILL_QA.md` phases design + structure, adaptées au rendu site (pas de fond blanc forcé — le site utilise `--accent` et `.rich-wrapper` déjà en place).

- [ ] Rendu local vérifié (`npm run dev` ou lecture du HTML généré) sans erreur visuelle
- [ ] Tableau lisible en mobile (scroll horizontal acceptable, pas de casse de mise en page)
- [ ] Aucun placeholder, aucune section vide
- [ ] Liens internes fonctionnels
- [ ] Score sur 2+ sources vérifiées conservé depuis la source (pas de nouvelles données inventées lors du reformatage)

---

## PHASE 3️⃣ : PUBLICATION

```bash
cd "/home/radoraj/REFLEX IA"
git add src/content/blog/compare_YYYY-MM-DD_slug.md src/styles/article-components.css
git commit -m "comparatif: [titre court]"
git push origin main
npm run build
# Vérifier : page générée dans dist/blog/slug-kebab-case/index.html
ls -lh "dist/blog/slug-kebab-case/index.html"
```

### Checklist Phase 3
- [ ] Git add + commit + push réussis
- [ ] `npm run build` sans erreur
- [ ] Page visible dans `dist/blog/[slug]/index.html`
- [ ] Article listé dans l'onglet `/comparatifs`
- [ ] URL accessible : `/blog/[slug]/`

---

## ⚠️ ERREURS CRITIQUES (NE PAS FAIRE)

- ❌ Publier avec la section post social ou le script `copyPost` encore présents
- ❌ Inventer des scores ou des données absentes de la source
- ❌ Utiliser `charte` autre que `rich` (seule valeur acceptée par le schema)
- ❌ Oublier le préfixe `compare_` dans le nom de fichier
- ❌ Dupliquer les classes `.cmp-*` en CSS inline au lieu de réutiliser `article-components.css`
- ❌ Publier sans build success

**Si une erreur = STOP. Corriger avant suite.**

---

## 🚀 INVOCATION

**Quand utilisateur dit :**
```
"Publie le comparatif [sujet] sur le site"
```

**Je fais :**
```
1. Charge cette SKILL (SKILL_COMPARATIF_FACTORY.md)
2. Localise le fichier source dans Comparatif Outils/ (ou le génère via CERVEAU_v2.md CAS 1 si absent)
3. Phase 0 → Phase 1 → Phase 2 → Phase 3
4. Zéro interaction utilisateur
5. Deliverable : comparatif LIVE dans /comparatifs
```

---

## 📊 VERSION & STATUT

- **Version :** 1.0
- **Créé :** 2026-08-02
- **Statut :** OBLIGATOIRE pour toute publication de comparatif sur reflex-ia
- **Dépend de :** `Comparatif Outils/SKILL_COMPARATIF.md` (source des données visuelles), `src/styles/article-components.css` (classes `cmp-*`)

---

**Skill créée pour transformer les comparatifs CAS 1 en pages site publish-ready, zéro déviation.**

# SKILL_AUDIT_CONTENU.md — Audit Contenu Complet
# Basé sur le système ContentOptimizer.AI (PartyRock AWS)
# Charger APRÈS rédaction, AVANT livraison HTML
# Objectif : score global > 80/100 au premier output. Zéro complaisance.

---

## Principe fondamental

Cet audit est **100% indépendant** de la rédaction.
Il évalue comme si c'était un contenu tiers — pas "est-ce que c'est bien pour ce que j'ai fait" mais "est-ce que ça tient face à un audit objectif ?".
Si un critère est insuffisant, le contenu ne part pas. On corrige d'abord.

---

## ÉTAPE 0 — AUDIT MOTS-CLÉS (toujours en premier)

Avant les 5 critères, vérifier le placement des mots-clés issus de SKILL_KEYWORD.md :

```
□ Mot-clé principal dans <title>, H1, 100 premiers mots, meta description
□ Au moins 1 variante sémantique dans chaque H2
□ Au moins 1 H3 formulé comme question (People Also Ask)
□ LSI distribués — aucune section de 300+ mots sans terme LSI
□ Densité totale entre 2% et 3% — ni sous ni sur-optimisée
□ Aucun keyword stuffing (même mot-clé 2x dans une phrase)
□ Alt-text des images contient 1 mot-clé ou variante
```

Si 2+ cases non cochées → corriger avant de passer aux 5 critères.

---

## ÉTAPE 1 — ÉVALUATION INITIALE (5 critères)

### CRITÈRE 1 — SCORE SEO /100

Produire une analyse bullet points avec ✓ et ✗ :

**Points positifs à détecter ✓ :**
- Mots-clés principaux présents dans titre, intro et sous-titres
- Longue traîne naturellement intégrée dans le corps
- Structure avec sommaire ou table des matières
- Densité mots-clés correcte (1.5% à 3%) sans sur-optimisation
- Hiérarchie H1/H2/H3 claire et logique
- Liens internes et/ou externes pertinents présents
- Readability score estimé supérieur à 60/100
- Longueur adaptée à l'intention (>1500 mots pour contenu informatif)
- Alt-text décrit pour les visuels
- Slug URL, title tag ou meta description présents

**Points négatifs à détecter ✗ :**
- Absence de meta description
- Hiérarchie de titres non formalisée ou incohérente
- Pas de liens internes/externes
- Readability score inférieur à 55/100
- Phrases trop longues (>30 mots) récurrentes
- Mots-clés absents des zones stratégiques
- Sur-optimisation ou keyword stuffing détecté
- Schema JSON-LD absent

---

### CRITÈRE 2 — SCORE QUALITÉ CONTENU /100

**Points positifs à détecter ✓ :**
- Angle éditorial original et différenciant
- Introduction "Empathie" : scénario utilisateur concret et émotionnel avant l'encart besoin
- Méthodologie de test ou recherche explicitée
- Données chiffrées vérifiables (stats, études, chiffres)
- Valeur pédagogique réelle — concepts expliqués clairement
- Sections actionnables (conseils, red flags, recommandations)
- Tableau ou matrice de recommandation par profil
- Sources citées et vérifiables (G2, Capterra, Reddit, forums)
- Profondeur technique adaptée à l'audience cible
- Cohérence entre sommaire et contenu développé
- Exemples concrets issus de situations réelles
- Section FAQ obligatoire avec réponses directes et bloc JSON-LD valide
- Rich HTML : utilisation systématique des classes `tool-card`, `gem-box`, `redflag-box` sans Markdown simplifié
- Respect strict de `article_structure_rule` : standfirst complet et zéro duplication du titre H1 dans le corps
- 100% des visuels sont des SVG inline ou des slots d'images proprement légendés

**Points négatifs à détecter ✗ :**
- Scores ou notations sans grille d'explication
- Sections promises dans le sommaire mais absentes
- Citations non sourcées avec URL vérifiable
- Études ou statistiques citées sans référence
- Incohérence de format entre les sections
- Manque de données concrètes sur les coûts réels
- Affirmations non étayées présentées comme faits

---

### CRITÈRE 3 — SCORE FACILITÉ DE LECTURE /100

**Points positifs à détecter ✓ :**
- Paragraphes calibrés (3-4 phrases maximum)
- Vocabulaire accessible malgré la technicité
- Tableaux et listes à puces utilisés efficacement
- Sommaire en début d'article
- Temps de lecture annoncé
- Transitions fluides entre les sections
- Phrases courtes et actives privilégiées
- Mise en gras des informations clés
- Aération visuelle suffisante (composants visuels intercalés)

**Points négatifs à détecter ✗ :**
- Paragraphes d'introduction trop denses
- Ruptures de format abruptes entre sections
- Transitions mécaniques ou maladroites
- Dissonance de format entre sections similaires
- Répétitions lexicales dans un rayon de 3 phrases
- Blocs de texte >6 lignes sans aération
- Plus de 3 paragraphes consécutifs sans composant visuel

---

### CRITÈRE 4 — SCORE RÉTENTION LECTEUR /100

**Points positifs à détecter ✓ :**
- Hook d'introduction fort (anecdote spécifique + chiffre + promesse)
- Métaphores mémorables et pédagogiquement efficaces
- Promesses de l'introduction tenues dans le corps
- Variance de format (narration → concept → liste → citation → verdict)
- Exemples chiffrés récurrents qui ancrent la crédibilité
- Conclusion actionnable avec conseil concret
- CTA explicite (lien, ressource, article connexe)
- Rythme maintenu jusqu'à la fin
- Questions rhétoriques pour maintenir l'attention
- Composants visuels (workflow SVG, pricing, ratings) présents

**Points négatifs à détecter ✗ :**
- Absence de CTA explicite
- Sections promises absentes — frustration lecteur
- Baisse d'intensité dans la seconde moitié
- Absence totale de visuels sur article long (>10 min)
- Introduction trop longue avant la valeur réelle
- Conclusion abrupte sans récapitulatif ni ouverture
- Pas de question rhétorique dans le corps du texte

---

### CRITÈRE 5 — SCORE DÉTECTION IA /100
*(Plus le score est élevé, plus le texte est human-like)*

**Points positifs à détecter ✓ :**
- Anecdotes personnelles spécifiques et non génériques
- Nuances assumées et positions non-binaires
- Voix reconnaissable et cohérente tout au long
- Prises de position courageuses ou contre-intuitives
- Anecdotes d'échec ou de tâtonnement (pas seulement les succès)
- Variations de longueur de phrases (courtes + longues alternées)
- Apartés informels ou parenthèses de voix naturelles
- Opinions tranchées sans qualification excessive
- Digressions naturelles qui reviennent au sujet

**Points négatifs à détecter ✗ :**
- Structure répétée à l'identique sur 3+ sections consécutives
- Formules récurrentes trop propres ("documenté partout", "la communauté X est formelle")
- Citations au format suspicieusement homogène
- Transitions génériques ("Cette différence a des implications concrètes")
- Absence totale de digressions, hésitations ou échecs racontés
- Artefacts de génération non résolus (scores sans explication)
- Registre trop constant — aucune variation de ton
- Listes à puces systématiques sans prose narrative intercalée
- Conclusions de section toutes construites sur le même modèle

---

## ÉTAPE 2 — SCORING ET GRAPHIQUE

### Pondération

```
Score global = SEO × 0.20 + Qualité × 0.25 + Lecture × 0.20 + Rétention × 0.20 + Détection IA × 0.15
```

### Format tableau de sortie

```
| Critère              | Score | Analyse détaillée |
|----------------------|-------|-------------------|
| SEO                  | XX/100| ✓ ... ✗ ...       |
| Qualité Contenu      | XX/100| ✓ ... ✗ ...       |
| Facilité de Lecture  | XX/100| ✓ ... ✗ ...       |
| Rétention Lecteur    | XX/100| ✓ ... ✗ ...       |
| Détection IA         | XX/100| ✓ ... ✗ ...       |
| SCORE GLOBAL         | XX/100|                   |
```

### Graphique visuel obligatoire

```
SEO              [████████████░░░░░░░░]  XX/100
Qualité Contenu  [██████████████░░░░░░]  XX/100
Facilité Lecture [██████████████░░░░░░]  XX/100
Rétention        [███████████████░░░░░]  XX/100
Détection IA     [████████████░░░░░░░░]  XX/100
─────────────────────────────────────────────────
GLOBAL           [█████████████░░░░░░░]  XX/100
```
Règle : 1 bloc █ = 5 points. 20 blocs = 100 points.

---

## ÉTAPE 3 — PLAN DE MODIFICATIONS PRIORISÉ

Si score global < 80/100, produire ce tableau avant de modifier :

```
| # | Priorité | Critère | Texte original (extrait) | Action + Règle | Nouveau texte |
|---|----------|---------|--------------------------|----------------|---------------|
| 1 | 🔴 Haute  | SEO     | "..."                    | R-SEO-02 : ... | "..."         |
| 2 | 🔴 Haute  | Déc. IA | "..."                    | R-IA-01 : ...  | "..."         |
| 3 | 🟡 Moy.   | Qualité | "..."                    | R-QC-03 : ...  | "..."         |
```

Identifier au minimum :
- 3 modifications HAUTE priorité (impact >8 pts sur un critère)
- 3 modifications MOYENNE priorité (impact 4-7 pts)
- 2 modifications BASSE priorité (polish final)

---

## ÉTAPE 4 — RÈGLES D'OPTIMISATION (30 règles nommées)

### Règles SEO (R-SEO)
```
R-SEO-01 : Meta description 150-160 chars · MC + bénéfice concret
R-SEO-02 : Title tag 55-60 chars max · MC en début
R-SEO-03 : Slug URL minuscules, sans accents, tirets
R-SEO-04 : H1/H2/H3 formalisés — niveau indiqué clairement
R-SEO-05 : MC longue traîne dans au moins 2 H2 ou H3 différents
R-SEO-06 : 2-3 liens internes + 1-2 liens externes autorité
R-SEO-07 : Phrases >30 mots raccourcies · Readability >65/100
R-SEO-08 : Schema JSON-LD Article + FAQPage si questions H3
```

### Règles Qualité Contenu (R-QC)
```
R-QC-01 : Scores/notations → encadré "Méthodologie" obligatoire
R-QC-02 : Section promise dans sommaire absente → rédiger ou retirer
R-QC-03 : Stat non sourcée → "selon nos tests" ou source vérifiable
R-QC-04 : Format harmonisé sur toutes les fiches comparatives
R-QC-05 : Tableau pricing comparatif si article compare des outils
R-QC-06 : Ratings bar G2/Capterra avec % positifs/négatifs et tags sourcés
```

### Règles Facilité de Lecture (R-FL)
```
R-FL-01 : Paragraphes max 4 phrases
R-FL-02 : Transition narrative entre chaque H2 (lien logique, pas annonce)
R-FL-03 : 3-5 infos clés en gras par section
R-FL-04 : Répétitions lexicales → synonymes dans rayon 3 phrases
R-FL-05 : Blocs >6 lignes → insérer liste, tableau ou intertitre
R-FL-06 : Jamais 3 paragraphes consécutifs sans composant visuel
```

### Règles Rétention Lecteur (R-RL)
```
R-RL-01 : Hook → anecdote spécifique + chiffre choc + promesse
R-RL-02 : CTA explicite en fin d'article avec lien et bénéfice
R-RL-03 : 1 question rhétorique ou micro-suspense par section H2
R-RL-04 : Article >10 min → 3+ visuels (SVG workflow, pricing, ratings)
R-RL-05 : Conclusion → récapitulatif 3 points + conseil actionnable + CTA
```

### Règles Détection IA (R-IA)
```
R-IA-01 : Structure répétée 3x+ → varier la présentation de la 3e occurrence
R-IA-02 : Transitions génériques → remplacer par transitions contextuelles
          Banni : "Cette différence a des implications concrètes"
          Banni : "Il convient de noter que"
          Banni : "Dans ce contexte"
R-IA-03 : Ajouter 1 anecdote d'échec ou tâtonnement réel
R-IA-04 : Alterner phrases courtes (<10 mots) et longues (20-25 mots)
          Jamais 3 phrases de longueur similaire consécutives
R-IA-05 : 1-2 apartés informels naturels
          Ex : "(spoiler : ce n'est pas le plus cher qui gagne)"
R-IA-06 : Citations → 1 courte directe + 1 longue avec contexte narratif
          Jamais 2 citations de même format et même longueur
```

---

## ÉTAPE 5 — ÉVALUATION FINALE (après modifications)

Reproduire le tableau complet + graphique AVANT/APRÈS :

```
              AVANT              APRÈS
SEO           [████████████░░░░]  [████████████████░░░]
Qualité       [██████████████░░]  [████████████████░░░]
Lecture       [██████████████░░]  [████████████████░░░]
Rétention     [███████████████░]  [█████████████████░░]
Détection IA  [████████████░░░░]  [████████████████░░░]
──────────────────────────────────────────────────────
GLOBAL        [█████████████░░░]  [████████████████░░░]
```

Et le résumé des 3 gains principaux :

```
| Gain | Critère | Ce qui a changé | Impact |
|------|---------|-----------------|--------|
| #1   | ...     | ...             | +X pts |
| #2   | ...     | ...             | +X pts |
| #3   | ...     | ...             | +X pts |
```

---

## MODES D'ACTIVATION

### Mode approbation (défaut recommandé)
1. Audit généré → tableau modifications → tu valides
2. Implémentation str_replace ciblés uniquement sur les zones à modifier
3. Rapport final AVANT/APRÈS livré avec le HTML

### Mode automatique (si explicitement demandé)
1. Audit généré en interne
2. Implémentation directe de toutes les modifications
3. Rapport complet AVANT/APRÈS livré avec le HTML final

---

## Règle absolue

**Si score global < 80/100 après audit : ne pas livrer.**
Corriger d'abord. Livrer ensuite.
Pas de complaisance. Pas d'arrondi vers le haut.
Un 79/100 est un 79/100 — pas un "presque 80".

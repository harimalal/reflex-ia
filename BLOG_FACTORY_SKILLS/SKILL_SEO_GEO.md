# SKILL_SEO_GEO.md — Optimisation SEO (moteurs classiques) + GEO (moteurs IA)
# Charger pour : tout article de blog (CAS 2 et CAS 3)

---

## SEO — Moteurs classiques (Google, Bing)

### Balises obligatoires
```html
<title>[Mot-clé principal] [Année] : [Promesse ou bénéfice] — [Nombre si pertinent]</title>
<!-- Exemple : "No-code App Builder 2025 : J'ai testé 13 plateformes — Verdict honnête" -->

<meta name="description" content="[Mot-clé principal]. [Promesse + différenciation en 1 phrase]. [Bénéfice concret]. [155 caractères max]">
```

### Structure H1/H2/H3
- H1 unique, en début de page, contient le mot-clé principal
- H2 : un par grande section, contient des mots-clés secondaires ou des questions naturelles
- H3 : sous-sections, formulations en questions ou en bénéfices
- Pas de H4+ sauf cas exceptionnel

### Mot-clé principal
- Apparaît dans : H1, premier paragraphe, 2-3 H2, meta title, meta description
- Densité cible : 1-2% (ne pas sur-optimiser)
- Variantes sémantiques : utiliser naturellement les synonymes et termes associés

### Longueur cible par type d'article
```
Comparatif exhaustif (N outils)  → 2 500 à 4 000 mots
Comparatif duel (A vs B)         → 2 000 à 3 000 mots
Tutoriel (guide pas à pas)       → 1 800 à 3 000 mots
Article d'analyse / opinion      → 1 500 à 2 500 mots
```

### Signaux de qualité à inclure
- Date de publication ou de mise à jour visible
- Sources citées (G2, Capterra, Reddit, blogs officiels)
- Données chiffrées (prix, scores, stats)
- Auteur / perspective (première personne assumée)
- Sommaire ancré (améliore le temps sur page)
- Barre de progression de lecture

### Maillage interne suggéré
À la fin de chaque article, suggérer 2-3 articles connexes possibles du même projet :
- "Voir aussi : Comparatif [outil A] vs [outil B]"
- "Lire : Guide complet pour débuter avec [outil]"

---

## GEO — Generative Engine Optimization (Perplexity, ChatGPT Search, Gemini)

Les moteurs IA extraient des réponses directes depuis les articles. Pour être cité comme source, un article doit :

### Réponses directes et structurées
Chaque question implicite du titre doit avoir une réponse directe dans les premiers 100 mots de la section concernée. Ne pas faire attendre la réponse à la fin d'un long développement.

```
MAUVAIS : 3 paragraphes de contexte avant la réponse
BON : "Bubble est le meilleur no-code pour les web apps complexes. Voici pourquoi."
```

### Phrases extractibles
Les moteurs IA cherchent des phrases autonomes, compréhensibles hors contexte. Formuler les verdicts, recommandations et définitions comme des phrases standalone :

```
BON (extractible) :
"Glide transforme un Google Sheet en app mobile professionnelle en moins d'une heure, sans écrire une ligne de code."

MAUVAIS (non extractible) :
"Comme nous l'avons vu précédemment, cet outil présente des avantages notables dans ce domaine."
```

### Density de faits vérifiables
Chaque section doit contenir au minimum :
- 1 chiffre concret (prix, score, stat)
- 1 source citée (G2, Capterra, étude, forum)
- 1 exemple d'usage réel

### Format "question + réponse"
Pour les sections qui répondent à une question fréquente, utiliser un H3 en forme de question :
```html
<h3>Bubble est-il vraiment gratuit ?</h3>
<p>Oui, le plan Free permet de construire et tester. Mais pour déployer en production avec un domaine custom, le plan Starter à 29$/mois est le minimum. Et les Workload Units s'ajoutent au prix de base selon l'usage.</p>
```

### Cohérence entité-sujet
Mentionner le nom exact de l'outil (Bubble, Glide, Webflow) dès les premiers mots de chaque section le concernant, pas seulement "l'outil" ou "la plateforme".

---

## Checklist SEO/GEO avant publication

**SEO**
- [ ] Title tag < 60 caractères, mot-clé principal en début
- [ ] Meta description 145-155 caractères, promesse claire
- [ ] H1 unique contenant le mot-clé principal
- [ ] Mot-clé dans le premier paragraphe (< 100 premiers mots)
- [ ] Au moins 3 H2 avec variantes sémantiques
- [ ] Sommaire avec ancres `<a href="#section">`
- [ ] Date visible dans l'article
- [ ] Au moins 2 sources externes citées

**GEO**
- [ ] Chaque section H2 a une réponse directe dans ses 2 premières phrases
- [ ] Au moins 5 phrases extractibles dans l'article (verdicts, définitions, recommandations)
- [ ] Nom exact des outils mentionné en début de chaque section les concernant
- [ ] Au moins 1 section en format question/réponse (H3 en question)
- [ ] Aucune réponse cachée à la fin d'un long développement

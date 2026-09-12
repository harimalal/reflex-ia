# SKILL_RESEARCH.md — Protocoles de recherche web
# Charger uniquement la section pertinente selon le type de contenu

---

## SECTION A — Comparatif exhaustif (N outils d'une catégorie)

### Objectif
Scorer N outils sur 4 critères à partir de sources vérifiées.
Ne jamais scorer depuis la page marketing de l'outil lui-même.

### Séquence de recherche (dans cet ordre)

**1. Vue d'ensemble de la catégorie**
```
Requêtes :
"[catégorie] tools comparison 2025"
"best [catégorie] software 2025 G2"
"[catégorie] platforms review site:reddit.com"
```

**2. Pour chaque outil : sources primaires**
```
Requêtes :
"[outil] review 2025 G2"               → note et nb d'avis G2
"[outil] review Capterra"              → note et nb d'avis Capterra
"[outil] pricing 2025"                 → prix réels (pas la home page)
"[outil] honest review reddit"         → retours terrain
"[outil] vs [concurrent] reddit"       → comparaisons organiques
```

**3. Red flags et limites**
```
Requêtes :
"[outil] problems issues 2024 2025"
"[outil] expensive worth it reddit"
"[outil] alternative reddit 2025"
"[outil] workload units pricing issue" (si applicable Bubble)
```

**4. Avis utilisateurs réels**
Chercher sur : Reddit (r/nocode, r/SaaS, r/entrepreneur, r/webdev + sous-forums spécifiques), G2 (onglet "Most Recent"), Capterra (filtrer par "Most Recent"), forums officiels de l'outil, Trustpilot (seulement pour compléter, pas comme source principale).

### Ce qu'on extrait de chaque source
- Note chiffrée + nombre d'avis + date
- Points forts récurrents (mentionnés dans >3 avis)
- Points faibles récurrents (mentionnés dans >3 avis)
- Prix réel avec les surcoûts éventuels
- Citations textuelles authentiques (pour les reddit-quotes)

### Règle de scoring
```
5/5 → Excelle sur ce critère, cité comme référence dans sa catégorie
4/5 → Très bon, légèrement en retrait sur 1-2 points
3/5 → Correct, des lacunes notables mais utilisable
2/5 → Limité, réservé à des cas d'usage très spécifiques
1/5 → Insuffisant sur ce critère
```

---

## SECTION B — Comparatif duel (outil A vs outil B)

### Objectif
Analyse approfondie, cas d'usage tranchés, verdict assumé.

### Séquence de recherche

**1. Positionnement officiel des deux outils**
```
Requêtes :
"[A] vs [B] comparison"
"[A] vs [B] 2025 reddit"
"[A] or [B] which one should I use"
```

**2. Cas d'usage typiques**
```
Requêtes :
"when to use [A] vs [B]"
"[A] use cases 2025"
"[B] use cases 2025"
"[A] limitations reddit"
"[B] limitations reddit"
```

**3. Pricing réel comparé**
```
Requêtes :
"[A] pricing 2025 actual cost"
"[B] pricing 2025 actual cost"
"[A] vs [B] cost comparison"
```

**4. Avis migration**
```
Requêtes :
"switched from [A] to [B] reddit"
"migrated from [B] to [A]"
"[A] to [B] migration experience"
```

### Structure de l'article duel
```
1. TL;DR en 3 lignes (verdict immédiat)
2. Tableau comparatif rapide (6-8 critères, 3 colonnes)
3. Pour qui chacun est fait (2 paragraphes distincts)
4. Analyse critère par critère
5. Pricing réel comparé
6. Retours utilisateurs (reddit quotes)
7. Verdict final assumé (pas "ça dépend" sans nuance)
8. Questions fréquentes (format H3 = question)
```

---

## SECTION C — Tutoriel (guide pratique pas à pas)

### Objectif
Guide actionnable, résultats immédiats, ton "je t'apprends quelque chose d'utile".

### Séquence de recherche

**1. Validation du sujet**
```
Requêtes :
"[sujet] tutorial 2025"
"how to [action] [outil] 2025"
"[sujet] guide step by step reddit"
```

**2. Pièges et erreurs communes**
```
Requêtes :
"[outil] common mistakes beginners"
"[outil] tips and tricks reddit 2024 2025"
"[action] [outil] not working reddit"
```

**3. Ressources officielles**
```
Documentation officielle de l'outil
Changelog et nouveautés récentes
Communauté officielle (Discord, forum, YouTube officiel)
```

### Structure du tutoriel
```
1. Ce que tu vas accomplir (résultat concret en 1 phrase)
2. Prérequis (liste courte)
3. Durée estimée
4. Étapes numérotées (H3 par étape = action concrète)
   → Chaque étape : 1 action + 1 résultat attendu + 1 piège à éviter
5. Variantes (si applicable)
6. Résultat final + prochaine étape suggérée
```

### Règles spécifiques tutoriel
- Chaque étape H3 est formulée comme une action : "Configurer la base de données", pas "La base de données"
- Les pièges ("si ça ne fonctionne pas") sont dans un highlight-box sous l'étape concernée
- Aucun paragraphe de plus de 4 lignes dans les étapes
- Screenshots décrits textuellement si pas disponibles

---

## SECTION D — Question Mining & Audience Intent (obligatoire pour tous les articles)

### Objectif
Cartographier toutes les questions réelles que l'audience se pose — avant de choisir, pendant l'évaluation, pendant l'utilisation, en cas de problème. Ces questions deviennent des H3, des encarts, des FAQ et des transitions dans le corps de l'article. Pas uniquement dans la section FAQ finale.

### Séquence de question mining

**1. PAA Google (People Also Ask)**
```
Rechercher le mot-clé principal → noter toutes les questions de la section "Les gens demandent aussi"
Rechercher "[outil A] vs [outil B]" → noter toutes les PAA
Rechercher "comment choisir [catégorie]" → noter toutes les PAA
Objectif : 10-15 questions minimum issues des PAA
```

**2. Reddit : posts en question (pas uniquement les reviews)**
```
"[outil] site:reddit.com ?" → filtrer les posts dont le titre est une question
"[sujet] help reddit" → posts de gens bloqués
"[outil A] ou [outil B] reddit" → posts de gens indécis
"[outil] worth it reddit" → posts de gens qui évaluent le prix
"switched from [A] to [B] reddit" → expériences de migration
Objectif : 6-10 questions authentiques terrain
```

**3. Angles manqués — ce que l'audience cherche mais ne trouve pas**
```
"[outil] pour [profil spécifique]" (ex: freelance, PME, étudiant)
"[outil] sans [contrainte]" (ex: sans abonnement, sans code, sans carte bancaire)
"[outil] limite dès que" → cas limites documentés
"puis-je utiliser [outil] pour [action non évidente]"
"[outil] ne fonctionne pas quand"
"[outil] alternative gratuite"
```

**4. Sources complémentaires**
```
G2 : section "Que souhaiteriez-vous que [outil] améliore ?"
Capterra : section "Points négatifs"
Commentaires des 3 premiers articles concurrents sur le mot-clé
YouTube : commentaires des vidéos de comparatif populaires sur le sujet
Quora : "[sujet] questions"
```

### Output obligatoire : Questions Map par étape audience

Produire ce bloc avant de rédiger, en organisant les questions par étape :

```
═══════════════════════════════════════
QUESTIONS MAP — [SUJET]
═══════════════════════════════════════

AVANT DE CHOISIR (comparaison / décision)
→ [Question 1 : ex. "ChatGPT ou Claude : lequel vaut le prix pour un freelance ?"]
→ [Question 2 : ex. "Est-ce qu'il faut payer pour avoir les vraies fonctionnalités ?"]
→ [Question 3 : ex. "Quel est le meilleur outil si je débute ?"]

PENDANT L'ÉVALUATION (test / essai)
→ [Question 4 : ex. "Comment tester Claude sans carte bancaire ?"]
→ [Question 5 : ex. "Les résultats gratuits sont-ils vraiment limités ?"]

PENDANT L'UTILISATION (workflow / efficacité)
→ [Question 6 : ex. "Comment garder le même ton sur 3 000 mots avec ChatGPT ?"]
→ [Question 7 : ex. "Claude respecte-t-il les consignes de style sur des articles longs ?"]
→ [Question 8 : ex. "Est-ce que Gemini peut écrire en style journalistique ?"]

EN CAS DE PROBLÈME (blocage / déception)
→ [Question 9 : ex. "Pourquoi ChatGPT ne respecte plus mes consignes au bout de 1 000 mots ?"]
→ [Question 10 : ex. "Gemini revient toujours à un ton générique — comment éviter ça ?"]

DÉCISION FINALE (engagement / achat)
→ [Question 11 : ex. "Vaut-il mieux Claude Pro ou ChatGPT Plus pour la rédaction ?"]
→ [Question 12 : ex. "Peut-on combiner deux outils ou faut-il en choisir un seul ?"]
═══════════════════════════════════════
```

### Règle d'utilisation de la Questions Map dans l'article

Chaque question identifiée doit trouver une réponse quelque part dans l'article :
- Les questions "AVANT DE CHOISIR" → dans l'intro ou l'encart intro-besoin
- Les questions "PENDANT L'UTILISATION" → dans les sections outil (H3 en forme de question ou encart highlight-box)
- Les questions "EN CAS DE PROBLÈME" → dans les red flags ou ratings-block
- Les questions "DÉCISION FINALE" → dans la verdict-table et la gem-box
- Les questions "PENDANT L'ÉVALUATION" → dans la FAQ avec réponse directe

Ne pas concentrer toutes les réponses dans la FAQ finale. Répondre aux questions là où elles sont naturellement pertinentes dans le texte.

---



**Sources à privilégier (dans l'ordre)**
1. Reddit (retours authentiques, non sponsorisés)
2. G2 et Capterra (avis vérifiés, notés)
3. Forums officiels de l'outil
4. Blogs d'agences / consultants spécialisés
5. Documentation officielle (pour les faits, pas pour les avis)

**Sources à éviter**
- Pages marketing de l'outil (biais évident)
- Articles d'affiliation non déclarés
- Sites de review trop généralistes sans expertise sectorielle
- Avis Trustpilot seuls (peu de profondeur pour le SaaS B2B)

**Volume de recherche minimum**
- Comparatif N outils : 3-5 recherches par outil
- Comparatif duel : 6-8 recherches au total
- Tutoriel : 3-4 recherches de validation + doc officielle

**Ce qu'on NE fait pas**
- Scorer un outil depuis sa seule home page
- Citer un prix sans vérifier la page pricing officielle
- Utiliser des avis datant de plus de 18 mois pour des outils SaaS
- Prétendre avoir testé personnellement sans l'avoir fait

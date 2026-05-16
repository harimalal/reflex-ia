# RÈGLES D'IDENTIFICATION DU FORMAT — À PARTIR DU CSV

**Pour identifier le type d'article à partir des colonnes CSV.**

---

## Colonnes pertinentes du CSV

```
ID | Titre | Titre_comparatif | Titre_tutoriel | Titre_focus | Mots_cles_princ | ...
```

---

## ARBRE DE DÉCISION — Format de l'article

### ÉTAPE 1 — Vérifier les titres alternatifs

**Si `Titre_comparatif` existe ET contient "vs" ou "comparer" ou "quel" :**
→ **FORMAT = COMPARATIF** (Section A si N outils, Section B si duel 2 outils)

```
Exemple :
Titre: "ChatGPT vs Claude vs Gemini — rédaction contenu"
Titre_comparatif: "ChatGPT vs Claude vs Gemini : quel assistant rédige le mieux en français en 2026 ?"
→ FORMAT = COMPARATIF (3 outils = Section A)
```

---

**Si `Titre_tutoriel` existe ET contient "comment", "créer", "automatiser", "configurer" :**
→ **FORMAT = TUTORIEL** (Section C + Structure pas-à-pas)

```
Exemple :
Titre: "Automatiser la transcription audio en français"
Titre_tutoriel: "Automatiser la transcription de vos appels Zoom en 3 clics (Otter + Zapier)"
→ FORMAT = TUTORIEL (Section C)
```

---

**Si `Titre_focus` existe ET contient "test", "avis", "analyse" :**
→ **FORMAT = ARTICLE FOCUS** (Un outil principal analysé + contexte comparatif)

```
Exemple :
Titre: "Meilleurs outils de transcription audio en français"
Titre_focus: "Fireflies.ai pour freelances : résumés, actions, transcriptions en un seul outil"
→ FORMAT = ARTICLE FOCUS (Fireflies en profondeur + contexte concurrentiel)
```

---

**Si AUCUN des titres alternatifs ne s'applique :**
→ **FORMAT = ARTICLE LONG** (Analyse, tendance, guide, concept)

```
Exemple :
Titre: "Guide complet pour bien démarrer avec ChatGPT (débutant)"
Titre_comparatif: (vide)
Titre_tutoriel: (vide)
Titre_focus: (vide)
→ FORMAT = ARTICLE LONG (Section A — recherche générale)
```

---

## Cas spéciaux

| Cas | Décision |
|-----|----------|
| 2 outils seulement dans le comparatif | Section B (Duel) au lieu de Section A |
| Sujet est une "Question" (ex: "Comment débuter avec ChatGPT") | Article long + FAQ optionnelle |
| Sujet mentionne un outil + "alternatives" | Comparatif (Section A) avec l'outil principal en premier |

---

## Exemple complet — Identification rapide

```
CSV Line : s001
├─ Titre : "ChatGPT vs Claude vs Gemini — rédaction contenu"
├─ Titre_comparatif : "ChatGPT vs Claude vs Gemini : quel assistant rédige le mieux en français en 2026 ?"
├─ Titre_tutoriel : "Écrire un article de blog avec ChatGPT en 10 minutes – tuto débutant"
└─ Titre_focus : "Claude 3.5 Sonnet : l'arme secrète des rédacteurs de long format"

DÉCISION :
→ Titre_comparatif existe + "vs" + 3 outils
→ FORMAT = COMPARATIF (Section A)
→ Outils principaux : ChatGPT, Claude, Gemini
→ Recherche : G2, Capterra, Reddit pour chaque outil

ANGLE potentiel découvert en Phase 1 :
"Pourquoi Claude domine en français alors que ChatGPT est plus populaire : analyse vraie des biases de formation"
```

---

## Résumé — Decision rapide

- **Titre_comparatif "vs"** → Comparatif (Section A/B)
- **Titre_tutoriel "comment"** → Tutoriel (Section C)
- **Titre_focus "test/avis"** → Article focus + contexte
- **Aucun match** → Article long (Section A)

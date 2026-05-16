# INDEX PROTOCOLE — REFLEX IA BLOG FACTORY AUTOMATION

**Tous les fichiers, dans l'ordre d'utilisation.**

---

## DOCUMENTS DE RÉFÉRENCE (À CHARGER À CHAQUE ARTICLE)

### Essentiels — Lire dans cet ordre

1. **blog-factory-automation-protocol.md**
   - Le workflow complet (Étapes 0-6)
   - Les 6 phases d'exécution
   - Gate QA strikte
   - Gestion des erreurs

2. **CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md**
   - Point d'entrée obligatoire
   - Gate QA 6 étapes
   - Carte des skills

3. **CONTENT_ENGINE/MOTEUR/STYLE.md**
   - Voix Reflex IA
   - 50+ anti-patterns IA à bannir
   - 5 tests de validation

### Par Étape de Production

#### ÉTAPE 0 — Chargement des lois

- CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md
- CONTENT_ENGINE/MOTEUR/STYLE.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_RESEARCH.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_KEYWORD.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_ARTICLE_LAYOUT.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_HUMAN_WRITING.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_SEO_GEO.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_AUDIT_CONTENU.md

#### ÉTAPE 1 — Stratégie & Recherche

- **CSV_IDENTIFICATION_RULES.md** ← Identifier le format (comparatif/tutoriel/article focus/article long)
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_RESEARCH.md (Section A/B/C selon format)
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_KEYWORD.md

#### ÉTAPE 2 — Architecture

- **COMPOSANTS_VISUELS_INTEGRATION.md** ← Composants obligatoires par type
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_ARTICLE_LAYOUT.md

#### ÉTAPE 3 — Rédaction

- CONTENT_ENGINE/MOTEUR/STYLE.md
- CONTENT_ENGINE/BLOG_FACTORY/SKILL_HUMAN_WRITING.md

#### ÉTAPE 4 — Audit & Gate QA

- CONTENT_ENGINE/BLOG_FACTORY/SKILL_AUDIT_CONTENU.md
- CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md (sections GATE QA)

#### ÉTAPE 5 — Frontmatter & Deployment

- **CATEGORIES_ET_TAGS.md** ← Catégories fixes (8) + tags valides
- blog-factory-automation-protocol.md (modèle YAML)

---

## FICHIERS CRÉÉS POUR CETTE AUTOMATISATION

```
/REFLEX IA/docs/superpowers/specs/
├── blog-factory-automation-protocol.md (LE PROTOCOLE MAÎTRE)
├── INDEX_PROTOCOLE.md (CE FICHIER)
├── CSV_IDENTIFICATION_RULES.md (Identifier le format à partir du CSV)
├── COMPOSANTS_VISUELS_INTEGRATION.md (Intégrer pullquotes, reddit-quotes, etc.)
└── CATEGORIES_ET_TAGS.md (Catégories Astro fixes + règles tags)

/REFLEX IA/AUTOMATION/
├── 📚 Sujets Reflex IA 2026 [CSV 100 sujets]
├── production_log.md (Log de tous les articles générés)
├── html_drafts/ (Stockage HTML brut avant conversion Astro)
└── archive_html/ (Optionnel — archivage des HTML)
```

---

## CHECKLIST DÉMARRAGE

Avant de générer le 1er article :

- [ ] Lire blog-factory-automation-protocol.md entièrement
- [ ] Lire CONTENT_ENGINE/BLOG_FACTORY/CERVEAU.md
- [ ] Lire CONTENT_ENGINE/MOTEUR/STYLE.md
- [ ] Vérifier que `/REFLEX IA/AUTOMATION/html_drafts/` existe
- [ ] Vérifier que le CSV est accessible
- [ ] Vérifier que `/REFLEX IA/src/content/blog/` est accessible

---

## FLUX ARTICLE — VUE D'ENSEMBLE

```
ÉTAPE 0 : INIT
├─ Charger 8 fichiers CONTENT_ENGINE
├─ Marquer CSV "EN COURS"
└─ Vérifier dossiers

ÉTAPE 1 : STRATÉGIE (30-40 min)
├─ CSV_IDENTIFICATION_RULES.md → Identifier format
├─ SKILL_RESEARCH.md (A/B/C) → Recherche empirique
├─ SKILL_KEYWORD.md → Mots-clés LSI
├─ Définir angle (question + risque)
├─ Valider niveau (Débutant ou Intermédiaire)
└─ Fiche stratégique (interne, non livrée)

ÉTAPE 2 : ARCHITECTURE (20-30 min)
├─ COMPOSANTS_VISUELS_INTEGRATION.md → Identifier composants
├─ SKILL_ARTICLE_LAYOUT.md → Plan détaillé
├─ Générer titre final (pas copié du CSV)
└─ Livrable : Plan avec intentions

ÉTAPE 3 : RÉDACTION (60-120 min)
├─ STYLE.md + SKILL_HUMAN_WRITING.md → Rédiger
├─ Boucle audit-correction (jusqu'à 80/100)
└─ Livrable : Draft final audité

ÉTAPE 4 : GATE QA (20-30 min)
├─ SKILL_AUDIT_CONTENU.md → Score ≥ 80/100
├─ CERVEAU.md GATE QA → 6 étapes (0 fail = 0 pass)
└─ Livrable : Article approuvé

ÉTAPE 5 : CONVERSION ASTRO (10-15 min)
├─ Sauvegarder HTML brut → /automation/html_drafts/
├─ Convertir HTML → Markdown
├─ CATEGORIES_ET_TAGS.md → Catégorie + Tags
├─ Injecter frontmatter YAML strict
└─ Déposer dans /REFLEX IA/src/content/blog/

ÉTAPE 6 : TRAÇABILITÉ (5 min)
├─ Log dans production_log.md
├─ Mise à jour CSV (statut = TERMINE)
└─ Optionnel : copie archive HTML
```

---

## RESSOURCES SUPPLÉMENTAIRES

### Articles existants (Exemples)

Consulter pour la structure HTML + CSS :
- `/REFLEX IA/src/content/blog/blog_2026-05-14_openrouter-vs-ollama.md` — Comparatif
- `/REFLEX IA/src/content/blog/article_plateformes_ia_native_2026.md` — Article long

### Commandes rapides

**Vérifier les catégories utilisées :**
```bash
grep -r "categorie:" /REFLEX IA/src/content/blog/ | cut -d'"' -f2 | sort -u
```

**Vérifier les slugs existants (éviter doublons) :**
```bash
ls /REFLEX IA/src/content/blog/ | grep "^blog_"
```

**Compter les mots d'un article :**
```bash
wc -w /REFLEX IA/src/content/blog/blog_2026-05-14_openrouter-vs-ollama.md
```

---

## TROUBLESHOOTING RAPIDE

| Problème | Solution |
|----------|----------|
| Format pas clair | Lire CSV_IDENTIFICATION_RULES.md |
| Composants obligatoires ? | Lire COMPOSANTS_VISUELS_INTEGRATION.md |
| Catégorie invalide | Lire CATEGORIES_ET_TAGS.md (8 fixes) |
| Audit < 80/100 | Retour ÉTAPE 3 — boucle correction |
| Slug existe | Ajouter `-v2` ou `-alt` |
| Niveau trop technique | Passer Débutant → Intermédiaire |

---

## MÉTRIQUES DE SUCCÈS — APRÈS 100 ARTICLES

✅ **Zéro dérive :**
- Aucun article "générique" (chaque angle distinctif)
- Voix cohérente Reflex IA (du 1er au 100e)
- Zéro rejet Astro (100% déploient)
- Tous articles ≥ 80/100 audit

✅ **Traçabilité complète :**
- Production_log.md = 100 lignes
- CSV statut = 100 TERMINE
- Archive HTML = 100 fichiers

---

**LANCEMENT PRODUCTION :** Tous les fichiers sont en place. **Tu es prêt ? 🚀**

# CLAUDE_LOG — 30 avril 2026
# Session : Intégration BLOG_FACTORY → Reflex IA

---

## Contexte de la session

Mise en place du pipeline complet BLOG_FACTORY → ASTRO_BRIDGE → Reflex IA.
Objectif : tout article de blog généré par BLOG_FACTORY est publié automatiquement sur reflexia.com/blog/ sans intervention manuelle de mise en forme.

---

## Actions réalisées

### 1. Création BLOG_FACTORY
- Copie complète de `NOUVEAU SYSTEM BLOG/` → `BLOG_FACTORY/`
- Contenu : CERVEAU.md + 7 skills + fichiers HTML de référence
- Ancien dossier conservé pendant validation (à supprimer après)

### 2. Création ASTRO_BRIDGE
- `CERVEAU_ASTRO.md` : workflow complet Phase 0 → Phase 5 (deploy)
- `SKILL_ASTRO_CONVERSION.md` : instructions extraction HTML → .md Astro
- `templates/frontmatter.yaml` : template YAML + 2 exemples remplis

### 3. Fichiers Astro créés dans Reflex IA
- `src/styles/blog-factory.css` : CSS complet du BLOG_FACTORY (420 lignes)
- `src/layouts/BlogFactoryLayout.astro` : layout Astro pour charte: visual
- `src/content/config.ts` : ajout de 3 champs (keywords, kicker, standfirst) + fix keywords string→array
- `src/pages/blog/[slug].astro` : routage selon charte (editorial → ArticleLayout, visual → BlogFactoryLayout)

### 4. Mise à jour CONTENT_ENGINE/CLAUDE.md
- Règle de décision documentée (BLOG_FACTORY vs CONTENT_FACTORY)
- Architecture mise à jour
- Conventions de nommage complètes

### 5. Build de validation
- `npm run build` → ✅ 22 pages buildes sans erreur

---

## Décisions prises

| Décision | Raison |
|----------|--------|
| BLOG_FACTORY = seul système articles blog | Qualité design, process standardisé, SEO optimal |
| `charte: visual` = BlogFactoryLayout | Séparation propre des deux chartes dans [slug].astro |
| keywords accepte string ET array | Compatibilité arrière avec articles existants |
| ASTRO_BRIDGE séparé de BLOG_FACTORY | Indépendance des systèmes, réutilisabilité |

---

## Workflow final validé

```
BLOG_FACTORY : Phase 0 (keywords) → Phase 1 (recherche) → Phase 2 (rédaction) → Phase 3 (audit ≥80)
ASTRO_BRIDGE : extraction HTML → .md frontmatter → placement src/content/blog/
Deploy       : npm run build → git push → Cloudflare Pages auto
```

---

## À faire prochaine session

- [ ] Supprimer `~/CONTENT_ENGINE/NOUVEAU SYSTEM BLOG/` (validation OK)
- [ ] Tester avec un vrai article BLOG_FACTORY (end-to-end)
- [ ] Brancher domaine reflexia.com ou reflexi-ai.com sur Cloudflare Pages
- [ ] Mettre à jour canonical dans tous les articles existants
- [ ] Créer page `/manifeste` dans Astro

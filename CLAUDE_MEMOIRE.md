# REFLEX IA — Mémoire Vivante

> Mise à jour par Claude à chaque session. Ne pas éditer manuellement sauf section Priorités.

---

## État actuel
**Dernière session :** 2 mai 2026 (session 5)
**Statut :** En cours — Refonte complète du design appliqué sur tout le site

---

## Priorités (prochaines actions)
- [x] Design homepage final → cartes 3 col, featured horizontal, fond beige, bordures peach
- [x] Responsive mobile → @media 768px complet
- [x] Manifeste → meta description + footer mis à jour
- [x] Tag article → temps de lecture retiré du tag catégorie
- [x] Intégrer BLOG_FACTORY → Astro (BlogFactoryLayout.astro + blog-factory.css)
- [x] Créer ASTRO_BRIDGE (CERVEAU_ASTRO.md + SKILL_ASTRO_CONVERSION.md + templates)
- [x] Supprimer ~/CONTENT_ENGINE/NOUVEAU SYSTEM BLOG/ (remplacé par BLOG_FACTORY/)
- [x] Prendre le domaine `reflexia.com` (ou `reflexi-ai.com`)
- [x] Brancher domaine → Cloudflare Pages
- [x] Mettre à jour `canonical` dans tous les articles
- [x] Page `/manifeste` (texte validé, pas encore créée)
- [x] 5 maquettes landing page → `designs/landing_pages_v1.html`
- [x] Choisir 1 direction parmi les 5 maquettes
- [x] Intégrer la landing page choisie en page Astro → `/landing`

---

## Livrables & Fichiers

| Fichier / Livrable | Lien | Description |
|--------------------|------|-------------|
| Homepage Astro | `src/pages/index.astro` | Grille 3 col, featured horizontal, fond beige, bordures peach |
| Preview homepage | `designs/homepage_v1_preview.html` | Preview statique de la homepage validée |
| **5 maquettes landing** | `designs/landing_pages_v1.html` | 5 designs radicalement différents avec switcher JS |

---

## Commandes & Skills utilisés

| Commande / Skill | Usage |
|-----------------|-------|
| `frontend-design` skill | Activé pour les 5 maquettes landing page |
| `@media (max-width: 768px)` | Responsive homepage, breakpoint unique, pas de JS |
| `:global()` Astro | Override sidebar depuis scoped style homepage |

---

## Learnings (apprentissages cumulés)

| # | Apprentissage | Contexte |
|---|--------------|---------|
| 1 | Sidebar scroll indépendant = retirer max-height + overflow-y:auto du .sidebar | Homepage Astro |
| 2 | Maquettes multi-design → 1 fichier HTML + switcher JS fixe + CSS scopé par préfixe | Landing pages v1 |
| 3 | Bebas Neue seule peut faire l'illustration — pas toujours besoin de SVG | Design D brutalist |
| 4 | Split-screen peach/sage = distinction visuelle 2 audiences sans explications | Design E dual |

---

## Contexte continu (évite de répéter)
- Charte graphique : --sand (#f2ead8), --accent (#c8522a), --ink (#1a1612), --cream (#faf8f5), --white (#fff)
- Fonts du site : Bitter 700/900 (titres) + DM Sans 300/400/600 (corps)
- **Domaine**: reflex-ia.com (acheté et DNS configuré)
- Positionnement validé : "Toi à la conception, l'IA toute l'exécution" — outils + automatisations + apps + agence
- Hook intro : "L'IA va vite. Les opportunités sont énormes. Mais avec elle, le bruit aussi..."
- 2 audiences : indépendants/créateurs + équipes/entreprises
- GitHub : https://github.com/harimalal/reflex-ia.git · branch main

---

## Log des sessions

| Date | Résumé | Décisions | Suite |
|------|--------|-----------|-------|
| 02-05-2026 (s5) | Refonte design complète: BaseLayout nouveau header REFLEX·IA, index.astro = design PDF exact (hero 2 col + carte comparatif + 9 catégories + articles grille), [categorie].astro + blog/index.astro en grille cards colorées | Design PDF comme référence unique | Vérifier articles individuels BlogFactoryLayout + ArticleLayout |
| 02-05-2026 | Landing page colorée : 8 catégories + articles récents + CTA final. Domaine `reflexi-ai.com` corrigé. Canonicals mis à jour (17 articles). Page /manifeste créée. Build ✅ 25 pages. | Landing page = screenshot design (coloré, animations, 8 catégories, articles grid). Domaine live ✅. Navigation header à vérifier. | Vérifier live Cloudflare · Header nav · Article 5 min pipeline |
| 30-04-2026 | Intégration BLOG_FACTORY dans Astro : BlogFactoryLayout.astro + blog-factory.css + ASTRO_BRIDGE complet. Build ✅ 22 pages. | BLOG_FACTORY = seul système pour articles blog. charte: visual = BlogFactoryLayout. CONTENT_FACTORY pour les autres formats. | Supprimer NOUVEAU SYSTEM BLOG/ · Domaine · Brancher Cloudflare |
| 27-04-2026 | Homepage redesign : tagline, à la une, colonne sujet, hook+icône+flèche, scores normal | Design E-bureau retenu comme base | Domaine + canonical + design header |
| 27-04-2026 | Responsive mobile : ajout @media 768px complet dans global.css — layout 2 colonnes → 1, sidebar en bas, header simplifié, padding réduit, score + sujet masqués sur mobile | Breakpoint unique 768px, pas de JS | Domaine + canonical |
| 27-04-2026 | Homepage cartes : tableau → grille 3 col, featured horizontal, fond beige (--sand), bordures peach rgba(200,82,42,.2), titres DM Sans 600, sujets majuscules, sidebar beige sans bordure | Manifeste validé : "Outils IA, automatisations et systèmes IA simples pour des résultats concrets. Toi à la conception, l'IA toute l'exécution." | Domaine + canonical + page /manifeste |
| 27-04-2026 (s2) | 5 maquettes landing page dans `designs/landing_pages_v1.html` : A=éditorial chaud (Bitter), B=manifeste sombre (Playfair+SpaceMono), C=agence B2B (Syne+navy), D=brutalist KPIs (Bebas Neue 140px), E=dual audience split-screen (Fraunces+Jakarta/peach+sage) | Skill frontend-design activé · CSS scopé par préfixe · Switcher JS fixe | Choisir 1 direction · Intégrer en Astro · Domaine + canonical |

# CLAUDE LOG — 27 avril 2026

## Résumé de session

**Mode :** DEV + CONTENU (create-content)  
**Durée estimée :** ~45 min  
**Statut :** ✅ Complété — article déployé

---

## Ce qui a été fait

### Article comparatif produit et déployé

**Fichier source :** `CONTENT_ENGINE/INPUT/Comparatif Google opal verus aws partyrock.md`  
**Fichier produit :** `compare_27-04-2026_google-opal-vs-aws-partyrock.md`  
**Déployé dans :** `REFLEX IA/src/content/blog/`  
**URL live :** `https://reflex-ia.pages.dev/blog/google-opal-vs-aws-partyrock-2026`  
**Commit :** `57499fd` — add: google-opal-vs-aws-partyrock-2026

### Contenu de l'article

- **Format :** COMPARE
- **Longueur :** ~2 100 mots
- **Éléments :** 2 SVG inline (barres comparatives + cards verdict), 1 tableau comparatif, 5 FAQ, 3 CTA, 3 maillages internes
- **Pipeline :** PASSE 1 génération → PASSE 2 audit → PASSE 3 corrections → déploiement

### Scores audit

| Dimension | Score |
|-----------|-------|
| SEO on-page | 9/10 ✅ |
| GEO | 6/6 ✅ |
| Lisibilité | 6/6 ✅ |
| Anti-IA | 2/2 ✅ |

### Sources consultées (web search)

- Google Developers Blog — Introducing Opal
- Google for Developers — Opal
- AWS Blog — Introducing new PartyRock capabilities
- AWS Blog — Build AI apps with PartyRock

---

## Backlog mis à jour

- [ ] Valider le design homepage (E / F / L ou combinaison)
- [ ] Implémenter le design choisi sur `index.astro`
- [ ] Prendre le domaine `reflexe-ia.com`
- [ ] Brancher domaine → Cloudflare Pages
- [ ] Mettre à jour `canonical` dans tous les articles
- [ ] Tester sur mobile
- [x] Article comparatif Google Opal vs AWS PartyRock — déployé 27-04-2026

---

## Session DEV — Homepage redesign

**Mode :** DEV  
**Durée estimée :** ~30 min  
**Statut :** ✅ Déployé · Commit `e7b9d27`

### Ce qui a été fait

**Tagline header**
- `BaseLayout.astro` : `L'IA pour tous, l'IA facile.` → `Outils · Agents · Systèmes IA`

**Section "À la une"**
- `index.astro` : hero générique supprimé, remplacé par section dynamique "À la une"
- Affiche toujours le dernier article publié (`allPosts[0]`, trié par date desc)
- Format : catégorie · date · durée → titre → description → `[Lire l'article →]`

**Table articles — nouvelles colonnes**
- Colonne **Sujet** ajoutée (entre Type et Article) : max 2 mots, spécifique
  - Outils IA → nom de l'outil (ex: Gamma App, OpenClaw)
  - Comparatifs → catégorie (ex: Hébergeur web, CMS blog)
  - Tutoriels → nom du tuto (ex: Blog IA)
  - Build in public → sujet (ex: Pipeline 5 min, Système IA)
- Champ `sujet` ajouté au schéma Astro (`config.ts`) et dans 8 frontmatters

**Enrichissement de chaque ligne**
- Hook 1-2 lignes sous le titre (champ `description`)
- Icône visuelle colorée par catégorie (⚙ ⊞ ◎ ◈)
- Flèche de navigation `→` en fin de row (accent color au hover)

**Scores**
- `.at-score` et `.verdict-score` : `font-weight:900 Bitter` → `font-weight:400 DM Sans`

### Fichiers modifiés

| Fichier | Changement |
|---------|-----------|
| `src/layouts/BaseLayout.astro` | Tagline |
| `src/content/config.ts` | Champ `sujet` |
| `src/pages/index.astro` | Réécriture complète |
| `src/styles/global.css` | Styles `.a-la-une`, `.home-table`, `.at-hook`, `.at-icon`, `.at-arrow` |
| 8 fichiers `.md` | Frontmatter `sujet` |

### Backlog mis à jour

- [x] Tagline header changée
- [x] Section "À la une" dynamique
- [x] Colonne sujet + enrichissement lignes
- [ ] Design homepage final (E / F) → `index.astro` header visuel
- [ ] Domaine `reflexe-ia.com`
- [ ] Canonical tous articles
- [ ] Test mobile

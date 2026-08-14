# Homepage V2 Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reproduce the mockup `Desing site/PAge accueil V2 Reflexia.png` as the new Reflex IA homepage (section for section: structure, copy, icon style, navigation), without touching article pages, article URLs, or the content architecture.

**Architecture:** Introduce a dedicated `HomeLayout.astro` (a copy of `BaseLayout.astro` with a new header/footer matching the mockup) used ONLY by `src/pages/index.astro`. Every other page keeps using the unmodified `BaseLayout.astro`. `index.astro` is rewritten section-by-section as self-contained Astro markup + a scoped `<style>` block (same single-file pattern the current homepage already uses), reusing the existing `getCollection('blog')` logic for the one section that must show real, live articles ("Ce qu'on vient de tester"). All work happens on a feature branch and is previewed via a Cloudflare Pages deploy preview before ever touching `main`.

**Tech Stack:** Astro (content collections), hand-written CSS (no framework), inline SVG icons (no icon library dependency), Cloudflare Pages (git-based auto-deploy).

**Spec:** `Desing site/PAge accueil V2 Reflexia.png`

## Global Constraints

- Do not modify `src/layouts/BaseLayout.astro` — it is shared by every article page and the comparatifs pages; changing it changes their header/footer too.
- Do not modify article content, article frontmatter, article routes/URLs, or `[categorie].astro`.
- Do not remove or rename any existing route.
- Reuse the existing brand accent `#6C5CE7` (already defined in `src/styles/article-components.css`) and the existing Inter / Instrument Serif / JetBrains Mono font stack already loaded in `BaseLayout.astro` — the mockup's palette and type already match what the site uses today.
- Icons are inline SVG, hand-drawn to match the mockup's outline style — no new npm dependency (no lucide-react, no font-awesome).
- The newsletter form has no real backend today (`onsubmit="return false;"` in the current homepage) — reproduce the same visual placeholder, do not invent a fake integration.
- All new nav destinations that don't have a real page yet (Outils IA, Automatisations, Guides, Nos recommandations) point to the closest existing route or an on-page anchor, clearly grep-able (`href="#todo-*"` not used — use real temporary targets) so they're easy to find and swap later.

---

## File Structure

- Create: `src/layouts/HomeLayout.astro` — copy of `BaseLayout.astro`, new header (logo, 5-item nav with 2 dropdowns, search icon, "Newsletter gratuite" CTA button) and new 4-column footer. Only consumer: `index.astro`.
- Modify: `src/pages/index.astro` — full rewrite of the markup and scoped styles (frontmatter data logic mostly kept, see Task 2).
- No changes to: `BaseLayout.astro`, `ArticleRichLayout.astro`, `src/content/**`, `[categorie].astro`, `tous-les-articles.astro`, `manifeste.astro`, any file under `src/pages/blog/`.

---

### Task 1: HomeLayout with mockup header + footer

**Files:**
- Create: `src/layouts/HomeLayout.astro`
- Read: `src/layouts/BaseLayout.astro` (source to copy from)

**Interfaces:**
- Produces: `HomeLayout.astro` accepting the same `Props` as `BaseLayout` (`title`, `description`, `canonical`, `activeNav`), rendering `<slot />` for page content.

Steps:

- [ ] **Step 1:** Copy `src/layouts/BaseLayout.astro` to `src/layouts/HomeLayout.astro` verbatim (keep the `<head>` block, font links, meta tags identical — only the header and footer will differ).
- [ ] **Step 2:** Replace the `<header class="site-header">` block with the mockup header: logo "REFLEX-IA", nav (`Comparatifs ▾`, `Outils IA ▾`, `Automatisations`, `Guides`, `Nos recommandations`), a search icon (inline SVG magnifier, links to `/tous-les-articles`), and a purple "Newsletter gratuite" button (links to `/#newsletter`). Temporary hrefs until real pages exist: `Comparatifs ▾` → `/comparatifs`, `Outils IA ▾` → `/tous-les-articles`, `Automatisations` → `/tous-les-articles`, `Guides` → `/tous-les-articles`, `Nos recommandations` → `/#recommandations` (on-page anchor, Task 2 section 4).
- [ ] **Step 3:** Replace the `<footer class="site-footer">` block with the mockup's 4-column footer (brand+tagline, Explorer, Ressources, Légal) plus social icons row and copyright line, using existing/plausible internal links only (`/comparatifs`, `/tous-les-articles`, `/manifeste`, `#`).
- [ ] **Step 4:** Add scoped `<style>` for the new header/footer markup at the bottom of `HomeLayout.astro` (dropdown hover behavior can be pure CSS `:hover` — no JS needed for two static dropdowns).
- [ ] **Step 5:** Verify no other file imports `HomeLayout.astro` yet: `grep -rn "HomeLayout" src/pages` → expect no matches (it isn't wired up until Task 2).
- [ ] **Step 6: Commit**

```bash
git add src/layouts/HomeLayout.astro
git commit -m "feat: add HomeLayout with V2 mockup header and footer"
```

---

### Task 2: Rewrite index.astro section by section

**Files:**
- Modify: `src/pages/index.astro`
- Read: `Desing site/PAge accueil V2 Reflexia.png` (spec, re-check each section against it)

**Interfaces:**
- Consumes: `HomeLayout` from Task 1 (`import HomeLayout from '../layouts/HomeLayout.astro'`).
- Consumes: `getCollection('blog')`, `categoryGradientMap`, `fmtDate` — kept from the current file's frontmatter (lines 1–70 approx.), only used for the "Ce qu'on vient de tester" section.
- Produces: the `/` route, unchanged path, unchanged `BaseLayout`-independent (now `HomeLayout`-based) page.

Steps:

- [ ] **Step 1:** Swap the layout import: `import HomeLayout from '../layouts/HomeLayout.astro';` and change the wrapping tag from `<BaseLayout ...>` to `<HomeLayout ...>` (keep the same `title`/`description`/`canonical`/`activeNav="accueil"` props).
- [ ] **Step 2 — Hero section:** Replace the current hero markup with the mockup's two-column hero: left column = trust-badge line ("✓ Tests réels. Comparatifs honnêtes. Recommandations claires."), H1 "L'IA évolue trop vite pour tout tester. On le fait pour vous." (second sentence in the purple accent), subtext, 3 inline mini-features with icon+label ("Tests concrets sur des cas réels", "Comparatifs objectifs selon 7 critères", "Verdict clair et recommandations"), 2 CTAs ("Voir les comparatifs les plus utiles" filled purple → `/comparatifs`, "Recevoir la sélection du jeudi" outline → `/#newsletter`), social proof row (avatar stack + "4 200+ lecteurs nous font déjà confiance" + "120+ outils testés" + "85+ comparatifs" + "4,8/5"). Right column = single static "Comparatif à la une" card: ChatGPT vs Claude, 7-criteria comparison table (Rédaction, Analyse & compréhension, Recherche & web, Créativité, Facilité d'utilisation, Rapport qualité/prix, Intégrations), verdict box with trophy icon ("Gagnant : Claude 3.5"). This replaces the current multi-slide carousel with the single static card shown in the mockup — drop the carousel JS/dots for this section.
- [ ] **Step 3 — "Vous cherchez une IA pour..." grid:** 6 cards (Écrire, Créer, Automatiser, Coder, Analyser, Vendre), each: colored icon badge (inline SVG: pen, image, bolt, code brackets, bar-chart, target), title, one-line subtitle, arrow link. Link targets: point each to `/tous-les-articles` filtered by nearest existing category where one exists, else `/tous-les-articles` plain (no fake filter param that doesn't exist — verify against `[categorie].astro`'s accepted slugs before wiring, keep unmatched ones pointing at `/tous-les-articles`).
- [ ] **Step 4 — "Nos recommandations du moment" (`id="recommandations"`):** 5 hand-authored tool cards (Claude 3.5 "MEILLEUR CHOIX" badge, ChatGPT, Make, Midjourney, Notion AI), each: logo-initial badge, name, one-line description, score `/10`, button ("Notre choix" or "Voir le test"). Static data matching the mockup exactly, same hardcoded-data convention already used for the current hero carousel slides (no CMS collection for this exists — confirmed no `tools` content collection in `src/content/config.ts`).
- [ ] **Step 5 — "Comment on choisit nos outils":** 4-step horizontal process (01 On sélectionne, 02 On teste, 03 On compare, 04 On tranche), each with an icon (magnifier, flask, scale, trophy) and connecting arrows between steps, plus "En savoir plus sur notre méthode" button (link to `/manifeste`, the closest existing "about our method" page).
- [ ] **Step 6 — "Les comparatifs les plus utiles":** 4 comparison cards (ChatGPT vs Claude, Make vs Zapier, Midjourney vs Leonardo vs Firefly, Notion AI vs Claude), each: two/three tool logo badges, title, question subtitle, winner badge, "Voir le comparatif" link. Static markup; link each card to `/comparatifs` (or a specific existing comparatif article if one already covers that exact matchup — check `src/content/blog/` slugs before linking, else fall back to `/comparatifs`).
- [ ] **Step 7 — "Ce qu'on vient de tester":** Keep the EXISTING data logic (`allPosts`, `featured`, `grid`, `categoryGradientMap`, `fmtDate`) from the current file's frontmatter — this section must stay wired to real articles, not be hardcoded. Re-skin only the card markup/CSS to match the mockup's 4-card row with colored gradient header, category badge, "À LA UNE" tag on the first card, title, description, "Lire le test →" link, read time + date.
- [ ] **Step 8 — Newsletter banner (`id="newsletter"`):** Purple banner, "Chaque jeudi, une IA qui mérite votre attention.", 3 checkmarked bullet points, email input + button. Keep the existing placeholder `onsubmit="return false;"` behavior (no real ESP integration exists today — not in scope to add one).
- [ ] **Step 9:** Replace the old `<style>` block (currently lines ~548–717) with new scoped CSS for every section above. Delete any now-unused classes from the old carousel/category-pill markup that no longer appear in the new HTML (grep each old class name against the new markup before deleting, to avoid dead CSS silently doing nothing vs. actually breaking something still referenced).
- [ ] **Step 10:** Run `grep -n "BaseLayout" src/pages/index.astro` → expect no matches (fully migrated to `HomeLayout`).
- [ ] **Step 11: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: rebuild homepage to match V2 mockup design"
```

---

### Task 3: Verify zero impact on articles and other routes

**Files:**
- Read only: any file under `src/pages/blog/`, `src/pages/[categorie].astro`, `src/pages/tous-les-articles.astro`, `src/pages/manifeste.astro`

**Interfaces:**
- Consumes: the running dev server (`npm run dev` or `astro dev`).

Steps:

- [ ] **Step 1:** Run `git diff --stat main` (against the feature branch) and confirm the only files listed are `src/layouts/HomeLayout.astro` (new) and `src/pages/index.astro` (modified). Nothing under `src/content/`, `src/pages/blog/`, `src/pages/[categorie].astro`, `src/layouts/BaseLayout.astro` should appear.
- [ ] **Step 2:** Start the dev server and open `/` — visually compare each of the 9 sections against `Desing site/PAge accueil V2 Reflexia.png` side by side.
- [ ] **Step 3:** Open at least 2 existing article URLs and 1 comparatif page in the dev server — confirm header/footer/nav are pixel-identical to before this change (still `BaseLayout`, untouched).
- [ ] **Step 4:** Run `npm run build` (or `astro build`) — confirm it completes with no errors/warnings introduced by the new files.
- [ ] **Step 5:** Check responsive behavior at mobile width (375px) and tablet width (768px) for the new homepage sections — the mockup is a desktop-only reference, so mobile layout is an implementation judgment call, not a pixel spec; keep it consistent with how the rest of the site already handles breakpoints.
- [ ] **Step 6: Commit** (only if Step 5 required CSS fixes)

```bash
git add src/pages/index.astro src/layouts/HomeLayout.astro
git commit -m "fix: responsive adjustments for V2 homepage"
```

---

## Deployment Plan

1. Create a feature branch off `main`: `git checkout -b homepage-v2`. All 3 tasks above happen on this branch, never on `main`.
2. Push the branch: `git push -u origin homepage-v2`. Cloudflare Pages (git-connected) auto-builds a **preview deploy** for every non-`main` branch/PR — this gives a real, shareable URL to review the new homepage in production conditions without affecting the live site at `reflexi-ai.com`.
3. Review the preview URL: check the 9 sections against the mockup, click through nav links (including the temporary ones from Task 1 Step 2), open a handful of article/comparatif pages from the preview to double check they're byte-identical to production.
4. Only after that review, merge `homepage-v2` into `main` (regular PR merge, not a force-push) — Cloudflare Pages then auto-deploys `main` to production as usual, same pipeline as every other change to this repo.
5. Rollback path if something's wrong post-merge: `git revert` the merge commit (not `reset --hard`) and push — Cloudflare redeploys the previous homepage automatically. Because `BaseLayout.astro` and all article files were never touched, a rollback of the homepage cannot affect articles either way.

## Feasibility Summary

Low technical risk. The mockup's palette (`#6C5CE7` purple), fonts (Inter/Instrument Serif), and general card/section idioms already exist in the codebase — this is a re-skin, not a new design system. The one real fork was header/footer being shared site-wide via `BaseLayout.astro`; that's resolved by isolating the new header/footer in a homepage-only `HomeLayout.astro`, which is what keeps this change scoped to "homepage only" as requested. The only soft spots are: nav items pointing at pages that don't exist yet (Outils IA, Automatisations, Guides, Nos recommandations — temporarily redirected to existing routes/anchors) and the newsletter form having no real backend (true today already, not a regression). Both are cosmetic/content gaps, not blockers, and can be closed later without touching this plan's work.

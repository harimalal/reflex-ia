# CLAUDE LOG — REFLEX IA · 27 avril 2026 · Session 2

## Résumé
Session orientée design & organisation. Deux livrables principaux : les 5 maquettes landing page et la mise en place d'un TODO transverses multi-projets.

---

## Ce qui a été fait

### 1. 5 maquettes landing page
**Fichier :** `designs/landing_pages_v1.html`

5 designs radicalement différents dans un seul fichier avec switcher JS :

| Design | Vibe | Fonts | Palette |
|--------|------|-------|---------|
| A — Problème en premier | Éditorial chaud, haute conversion | Bitter 900 + DM Sans | Crème + terracotta |
| B — Manifeste sombre | Dark éditorial, littéraire | Playfair Display italic + Space Mono | Noir #0c0a08 + crème |
| C — Agence B2B premium | Corporate luxe | Syne 800 | Blanc + navy #0f1b2d |
| D — Brutalist résultats | KPIs géants, direct | Bebas Neue 140px + DM Mono | Off-white + noir |
| E — Dual audience split | Split-screen 2 publics | Fraunces italic + Plus Jakarta Sans | Peach / Sage |

Méthode : CSS scopé par préfixe (`.da-`, `.db-`...), `<style>` embarqué dans chaque `<div class="design">`, switcher `show(id, btn)` avec `window.scrollTo(0,0)`.

### 2. TODO transverses multi-projets
**Fichier :** `/home/radoraj/TODO_TRANSVERSES.md`

Sections créées : Reflex IA dev · Digital/Domaines · Juridique/Admin · ArtEasy terrain

### 3. Domaines achetés
- `reflexi-ai.com` → Reflex IA
- `arteaasy.fr` → ArtEasy

### 4. Mémoires sauvegardées
- `project_reflexia_landing_pages.md` — 5 designs + positionnement validé
- `feedback_landing_page_workflow.md` — méthode technique réutilisable
- `project_domaines.md` — domaines réels des deux projets

---

## Tâches ouvertes à la fin de la session

- [ ] Choisir 1 direction parmi les 5 maquettes
- [ ] Intégrer la landing page choisie en Astro
- [ ] Créer page `/manifeste`
- [ ] Brancher `reflexi-ai.com` sur Cloudflare Pages
- [ ] Mettre à jour les `canonical` → `https://reflexi-ai.com`
- [ ] Tester Claude Design
- [ ] Explorer agent Hermès
- [ ] Parcourir sites design pour noms de pages

---

## Contexte à retenir
- Positionnement : "Toi à la conception, l'IA toute l'exécution"
- Hook : "L'IA va vite. Les opportunités sont énormes. Mais avec elle, le bruit aussi..."
- `index.astro` canonical pointe encore sur `reflexe-ia.com` → à corriger

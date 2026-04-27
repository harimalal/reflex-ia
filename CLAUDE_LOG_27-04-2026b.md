# CLAUDE LOG — 27 avril 2026 (session b)

## Contexte
Mode DEV · Projet REFLEX IA

## Problème traité
Site non responsive : sur mobile, seule la sidebar était visible.
Cause : zéro `@media` query dans `global.css`. Le grid `1fr 300px` donnait ~75px au contenu principal sur un écran 375px.

## Ce qui a été fait
- Ajout d'un bloc `@media (max-width: 768px)` complet à la fin de `src/styles/global.css`
- Corrections appliquées :
  - `.content` : `grid-template-columns: 1fr` (contenu en pleine largeur, sidebar en dessous)
  - `.sidebar` : `position: static`, `max-height: none`, bordures ajustées
  - Header : nav masquée, bouton Newsletter masqué, logo réduit
  - Homepage table (4 col) → 2 col (tag + titre), colonne sujet et score masquées
  - Tables catégories (3 col) → 2 col, score masqué
  - `.hero-article` → 1 colonne
  - `.verdict-box` → 1 colonne
  - `.score-block-inline` → direction colonne
  - Padding généralisé : 48px → 20px sur tous les blocs
  - Footer : flex-direction column
- Build vérifié : 22 pages générées sans erreur

## Fichiers modifiés
- `src/styles/global.css` — +65 lignes (bloc @media)
- `CLAUDE_MEMOIRE.md` — priorités mises à jour

## Priorités restantes
1. Prendre le domaine `reflexe-ia.com`
2. Brancher domaine → Cloudflare Pages
3. Mettre à jour les `canonical` dans tous les articles

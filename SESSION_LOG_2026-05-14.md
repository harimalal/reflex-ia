# SESSION LOG — 2026-05-14

## Date
2026-05-14

## Projet
Reflex IA

## Livrables
- Carousel 5 slides (Création contenu, Automatisation IA, Landing Page, Email, LLMs)
- 2 formats visuels intégrés : dots tableau + grille 2×2
- Typographie complète agrandie (respect hiérarchie)
- Hero grid redimensionné + espacements réduits
- CTA newsletter supprimé des slides
- Build Astro validé (27 pages, 0 erreurs)

## Niveau de Complexité
Moyen-Élevé : refonte CSS 80+ lignes, intégration 2 formats visuels, gestion typo multi-niveau, coordination layout/carousel/spacing

## Difficultés
- Slides qui se chevauchent (carousel) → transform: rotate() cassant overflow hidden
- Textes trop petits pour lisibilité sur cartes
- Design screenshots → adaptation layout responsive 2 formats différents
- Carousel trop étroit pour contenu
- Hiérarchie visuelle : dots + scores + couleurs à coordonner
- CTA button cramé dans cartes

## Solutions
- Retirer transform: rotate(), utiliser `.comp-card` sans rotation + flex: 0 0 100%
- Créer classe modificatrice `.hcc-grid2--lg` (grilles 2×2) + augmenter base classes (tableaux dots)
- Adapter CSS scopé pour 2 formats (dots: 5 colonnes, grille: 4 use-cases)
- `.hw` grid: 1.25fr/1fr → 0.8fr/1.5fr
- Dots Unicode avec color system (filled ● in color, empty ● gray), scores avec bars colorisées
- Supprimer tous `.slide-bottom` (5 instances)

## Fichiers Modifiés
- src/pages/index.astro
- src/styles/global.css
- Git commit: 9b69499 (push GitHub ✅)

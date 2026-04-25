---
title: "Thread — Système de blog IA automatisé et gratuit"
description: "Thread X et LinkedIn sur le système de blog IA automatisé et gratuit : GitHub, Cloudflare Pages, zéro maintenance."
permalink: thread-systeme-blog-ia-automatise
date: 2026-04-08
charte: editorial
format: thread
categorie: "Tutoriels"
tags: ["blog", "IA", "GitHub", "Cloudflare", "thread"]
author: "Reflex IA"
---

# THREAD — Mon système de blog IA automatisé

---

## Version X (Twitter) — 10 tweets

---

**[1/10]**
J'ai essayé WordPress, Ghost, Substack pour publier mes articles IA en masse.
Tous les trois m'ont déçu.
Voici l'architecture que j'utilise maintenant — et pourquoi elle coûte moins de 1,50 €/mois.
[252 caractères]

---

**[2/10]**
Le problème avec les CMS classiques : ils mélangent le fond et la forme.
L'IA génère du contenu. Le CMS veut aussi gérer le design, article par article.
Ce qu'il faut : un système où l'IA fait le fond, et le design s'applique seul.
[268 caractères]

---

**[3/10]**
L'architecture tient en 3 briques :
— GitHub : stocke les fichiers Markdown générés par l'IA
— Astro (SSG) : lit les fichiers et construit le site
— Cloudflare Pages : détecte les nouveaux fichiers et publie en 3 secondes
Zéro interface à ouvrir.
[272 caractères]

---

**[4/10]**
Ce que l'IA génère : un simple fichier .md avec un en-tête Frontmatter.
Titre, catégorie, tags, description SEO — tout est dans ce fichier.
Le générateur de site crée automatiquement les pages de catégories et les filtres par tag.
[261 caractères]

---

**[5/10]**
La charte graphique vit dans un seul fichier CSS.
Toute modification se propage instantanément aux 500 articles publiés.
L'IA n'écrit pas une ligne de CSS. Elle se concentre sur le contenu.
C'est ça, la séparation du fond et de la forme.
[258 caractères]

---

**[6/10]**
Les images sans glisser-déposer :
Pour les captures d'écran d'outils, l'IA insère une URL dynamique (thum.io).
Le service photographie le site en temps réel à l'ouverture de l'article.
Si l'interface du produit change : la capture se met à jour seule.
[265 caractères]

---

**[7/10]**
Pour les graphiques et tableaux de bord, l'IA utilise du SVG inline.
Pas une image — des formes mathématiques dessinées dans le HTML.
Résultat : pèse quelques octets, s'affiche parfaitement sur tous les écrans, indexé par Google.
[257 caractères]

---

**[8/10]**
Le coût réel :
— GitHub : 0 €
— Astro / Eleventy / Hugo : 0 € (open source)
— Cloudflare Pages : 0 € (bande passante illimitée)
— Nom de domaine : ~12 €/an
Total : 1 €/mois.
WordPress + plugins coûte 30 à 50 €/mois pour la même chose.
[264 caractères]

---

**[9/10]**
Ce que ce système ne fait pas :
— Newsletter native (il faut lier Brevo ou MailerLite)
— Plugins d'affiliation avancés (Pretty Links reste sur WordPress)
— Design en glisser-déposer
Si l'objectif est uniquement "publier en volume avec un bon SEO" : c'est parfait.
[268 caractères]

---

**[10/10]**
J'ai documenté l'architecture complète : structure GitHub, rôle du SSG, prompt système pour l'IA, gestion des images.
Tout est dans l'article — avec les exemples de code.
→ [LIEN ARTICLE]
Si ce thread vous a aidé, un RT le fait circuler.
[254 caractères]

---

---

## Version LinkedIn — Post long

---

J'ai essayé WordPress, Ghost, et Substack pour publier mes articles IA en masse.

Les trois m'ont déçu pour la même raison : ils mélangent la gestion du contenu et la gestion du design. À chaque article, il faut ouvrir une interface, vérifier la mise en page, corriger ce qui ne s'est pas bien importé.

Ce que j'utilise maintenant, c'est différent.

---

**L'architecture :**

L'IA génère un fichier `.md` avec les métadonnées SEO en en-tête.
Ce fichier atterrit sur GitHub.
Cloudflare Pages détecte le changement et publie l'article en 3 secondes.
Le design s'applique seul, via un fichier CSS centralisé.

Je ne touche à rien.

---

**Ce que ça change concrètement :**

— La charte graphique vit dans un seul fichier. Modifier une couleur met à jour tous les articles publiés instantanément.

— Les captures d'écran d'outils sont générées dynamiquement via URL (thum.io). Aucun fichier à télécharger, aucun glisser-déposer.

— Les graphiques de comparaison sont écrits en SVG inline. Ils pèsent quelques octets et sont indexés par Google comme du texte.

---

**Le coût :**

GitHub : 0 €
Astro (le générateur de site) : 0 €
Cloudflare Pages : 0 € — bande passante illimitée
Nom de domaine : ~12 €/an

Total : moins de 1,50 €/mois.

Un WordPress correctement équipé pour l'affiliation coûte 30 à 50 €/mois.

---

**La limite honnête :**

Ce système ne gère pas nativement la newsletter (il faut connecter Brevo ou MailerLite), ni les plugins d'affiliation avancés. Si la newsletter est le cœur du modèle, Ghost reste plus adapté.

Mais pour publier en volume avec un SEO solide et un coût quasi nul : c'est le meilleur système que j'ai trouvé.

---

J'ai tout documenté dans un article : architecture GitHub, rôle du SSG, prompt exact pour l'IA, et gestion des images.

→ [LIEN ARTICLE]

Vous utilisez quoi pour publier votre blog ? Curieux de savoir si d'autres ont trouvé mieux.

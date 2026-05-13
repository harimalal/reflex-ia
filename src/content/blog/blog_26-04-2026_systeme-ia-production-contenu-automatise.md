---
title: "Mon système IA pour automatiser à 99% ma production de contenu sans jamais sacrifier la qualité"
description: "6 fichiers texte, 10 formats, zéro décision répétée. Les vrais prompts, les vraies règles, l'architecture complète — et deux exemples live publiés ce matin."
permalink: systeme-ia-automatiser-production-contenu-qualite
date: 2026-04-26
charte: editorial
format: blog
categorie: "Build in public"
tags: ["système IA", "production de contenu", "automatisation", "pipeline IA", "build in public", "CONTENT_ENGINE"]
sujet: "Système IA"
readingTime: "15 min"
---

## Sommaire {#sommaire}

1. [Reflex IA : un laboratoire vivant avec un problème de production](#vision)
2. [Ce que ça coûte vraiment de produire sans système](#cout-sans-systeme)
3. [La différence entre un prompt et un système](#prompt-vs-systeme)
4. [Les 6 fichiers — avec leur vrai contenu](#6-fichiers)
5. [La couche anti-IA : les règles exactes](#anti-ia)
6. [La grille d'audit automatique](#grille-audit)
7. [Le pipeline en action : session type pas à pas](#pipeline-action)
8. [Les prompts réels du système](#prompts-reels)
9. [Le calcul complet : heures et énergie mentale](#calcul)
10. [Comment construire ce système toi-même](#comment-construire)
11. [Les deux articles live publiés ce matin](#exemples-live)
12. [FAQ](#faq)

---

La première semaine de Reflex IA, je n'ai rien publié. Pas un article, pas un thread, pas une newsletter. Rien de visible. Pendant que tout le monde s'attendait à voir du contenu, j'étais en coulisses à construire quelque chose que personne ne pouvait encore voir.

C'était la décision la plus contre-intuitive — et la plus rentable — que j'ai prise pour ce projet.

---

## Reflex IA : un laboratoire vivant avec un problème de production {#vision}

**Reflex IA a une mission simple à énoncer, difficile à tenir :** documenter honnêtement tout ce que je teste avec l'IA — les outils, les workflows, les systèmes, les erreurs — pour que tu n'aies pas à refaire le même chemin seul.

Pas de listicles "les 10 meilleurs outils IA de 2026" écrits par quelqu'un qui en a touché aucun. Des comparatifs avec les prix réels, les limites documentées, les friction points que personne ne mentionne parce que leur article est sponsorisé. Des workflows testés pendant des semaines, pas des démonstrations de 20 minutes.

Ce positionnement crée un problème concret que j'ai découvert dès la deuxième semaine : **plus je teste et observe, plus j'ai de matière à documenter — et plus la production de contenu devient elle-même le goulot d'étranglement.**

Si chaque article me coûte 4 heures de travail cognitif intense — choisir l'angle, décider du ton, vérifier le SEO manuellement, tester si ça sonne humain, mettre en forme, déployer — je ne peux pas tenir le rythme de ce que je veux documenter sans sacrifier soit la qualité, soit ma santé mentale. Et probablement les deux.

La solution n'était pas de produire "plus vite". C'était de faire en sorte que les décisions répétées — ton, structure, SEO, style, déploiement — soient prises une seule fois et s'appliquent automatiquement à chaque production. Pour que l'énergie aille entièrement là où elle est irremplaçable : observer, tester, comprendre, décider.

Ce que tu vas lire, c'est l'architecture complète de ce système. Avec les fichiers réels, les vrais prompts, les règles exactes. Pas un résumé — une documentation qui te permet de le reproduire.

> **[Voir le résultat aujourd'hui →](/comparatif-hebergeur-web-2026)**
> Un comparatif de 7 hébergeurs, 2 100 mots, produit avec ce système ce matin.

---

## Ce que ça coûte vraiment de produire sans système {#cout-sans-systeme}

**Avant de construire ce système, voilà exactement comment se passait une session de production.** Avec ChatGPT. Avec des "petites automatisations". Avec de la bonne volonté.

Tu ouvres un document vierge. Tu vas sur ChatGPT. Tu tapes quelque chose comme ça :

> *"Tu es un expert en marketing digital et en IA. Écris-moi un article de blog de 1 500 mots sur [sujet] pour mon audience de professionnels indépendants. Ton professionnel mais accessible. Structure avec des sous-titres clairs."*

Tu reçois quelque chose. Ça commence par : *"Dans un monde où l'intelligence artificielle transforme profondément nos façons de travailler..."*

Tu soupires. Tu retravailles. Tu te demandes si le ton ressemble à ce que tu avais écrit la semaine dernière. Tu n'en es pas sûr parce que tu n'as jamais écrit les règles de ta voix nulle part.

Tu copies dans Notion. Tu cherches les mots-clés manuellement. Tu vérifies la structure à la main. Tu regardes si tu as oublié quelque chose. Tu publies. Tu ne sais pas vraiment si c'est bien.

Trois semaines plus tard, tu recommences — mais ton prompt a changé parce que tu l'as retapé de mémoire, ton humeur a changé, et le résultat est différent du précédent sans que tu saches exactement pourquoi.

**Beaucoup ont essayé de contourner ça avec des "petites automatisations" :**

- Un calendrier éditorial dans Notion → tu remplis quand même chaque case manuellement, tu décides encore chaque angle
- Zapier pour poster automatiquement → ça marche si le contenu est prêt, ça ne t'aide pas à le produire
- Un prompt template sauvegardé dans Notion → mieux, mais tu le ré-interprètes à chaque fois, tu l'adaptes selon ton humeur
- Une checklist SEO dans un doc → tu la consultes parfois, tu l'oublies souvent, elle ne se met pas à jour toute seule

Ce que ces bricolages ne résolvent pas, c'est le vrai problème : **la charge de décision.** Pas la vitesse de frappe — l'énergie mentale consommée à décider qui est ton lecteur ce matin, quel ton adopter, ce qui est interdit dans ta voix, si cet article est assez bon, si tu as oublié quelque chose dans le SEO.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="16" font-weight="700" fill="#1a1612">Ce qui se passe dans ta tête à chaque article sans système</text>

  <!-- Timeline horizontale -->
  <line x1="40" y1="100" x2="760" y2="100" stroke="#ddd8cf" stroke-width="2"/>

  <!-- Point 1 -->
  <circle cx="100" cy="100" r="10" fill="#c8522a"/>
  <text x="100" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">① Sujet</text>
  <text x="100" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">De quoi je parle</text>
  <text x="100" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">aujourd'hui ?</text>

  <!-- Point 2 -->
  <circle cx="210" cy="100" r="10" fill="#c8522a"/>
  <text x="210" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">② Audience</text>
  <text x="210" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Pour qui exactement</text>
  <text x="210" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">je l'écris ?</text>

  <!-- Point 3 -->
  <circle cx="320" cy="100" r="10" fill="#c8522a"/>
  <text x="320" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">③ Ton</text>
  <text x="320" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Formel ? Décontracté ?</text>
  <text x="320" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Comme la semaine dernière ?</text>

  <!-- Point 4 -->
  <circle cx="430" cy="100" r="10" fill="#c8522a"/>
  <text x="430" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">④ Structure</text>
  <text x="430" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Combien de sections ?</text>
  <text x="430" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Quel ordre ?</text>

  <!-- Point 5 -->
  <circle cx="540" cy="100" r="10" fill="#c8522a"/>
  <text x="540" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">⑤ SEO</text>
  <text x="540" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">J'ai bien mis</text>
  <text x="540" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">le mot-clé ?</text>

  <!-- Point 6 -->
  <circle cx="650" cy="100" r="10" fill="#c8522a"/>
  <text x="650" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">⑥ Qualité</text>
  <text x="650" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Est-ce que ça</text>
  <text x="650" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">sonne humain ?</text>

  <!-- Point 7 -->
  <circle cx="760" cy="100" r="10" fill="#c8522a"/>
  <text x="760" y="85" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">⑦ Deploy</text>
  <text x="760" y="125" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Copier-coller</text>
  <text x="760" y="140" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">dans WordPress...</text>

  <!-- Flèche répétition -->
  <path d="M 760 165 Q 400 220 40 165" stroke="#c8522a" stroke-width="1.5" stroke-dasharray="6,4" fill="none"/>
  <polygon points="40,160 32,168 48,168" fill="#c8522a"/>
  <text x="400" y="215" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="600" fill="#c8522a">Et tu recommences exactement pareil la semaine prochaine.</text>

  <!-- Bilan -->
  <rect x="40" y="240" width="720" height="44" fill="#fdf0eb" stroke="#c8522a" stroke-width="1" rx="6"/>
  <text x="400" y="258" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" fill="#c8522a">Chacune de ces 7 décisions te coûte de l'énergie mentale. <tspan font-weight="700">7 décisions × 52 articles/an = 364 fois où tu reprends les mêmes arbitrages.</tspan></text>
  <text x="400" y="276" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">Sans système : chaque article repart de zéro — même si tu utilises ChatGPT.</text>
</svg>
<figcaption>Le problème n'est pas la vitesse de frappe. C'est la charge de décision répétée — 7 arbitrages à chaque article, repris de mémoire, avec un résultat différent à chaque fois.</figcaption>
</figure>

Ce cycle épuise. Et le résultat concret, c'est un blog où le ton change tous les cinq posts, certains articles sont optimisés SEO et d'autres pas, certains sonnent humains et d'autres pas — parce que les règles n'ont jamais été écrites nulle part.

---

## La différence entre un prompt et un système {#prompt-vs-systeme}

**Un prompt, c'est une instruction ponctuelle.** Un système, c'est une mémoire permanente de toutes tes décisions.

Voilà ce que ça veut dire en pratique. À gauche, le prompt que la plupart des gens utilisent. À droite, ce que le système utilise à sa place.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 380" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="16" font-weight="700" fill="#1a1612">Prompt unique vs Système — ce qui se passe réellement</text>

  <!-- Colonne gauche — prompt -->
  <rect x="20" y="45" width="365" height="310" fill="#fdf0eb" stroke="#c8522a" stroke-width="1.5" rx="8"/>
  <rect x="20" y="45" width="365" height="34" fill="#c8522a" rx="8"/>
  <rect x="20" y="68" width="365" height="11" fill="#c8522a"/>
  <text x="202" y="67" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#faf8f5">Ce que tape la plupart des gens</text>

  <rect x="36" y="94" width="333" height="130" fill="#faf8f5" stroke="#ddd8cf" stroke-width="1" rx="5"/>
  <text x="56" y="114" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480" font-style="italic">"Tu es un expert en marketing digital.</text>
  <text x="56" y="130" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480" font-style="italic">Écris un article de 1500 mots sur [sujet]</text>
  <text x="56" y="146" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480" font-style="italic">pour des professionnels indépendants.</text>
  <text x="56" y="162" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480" font-style="italic">Ton professionnel mais accessible.</text>
  <text x="56" y="178" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480" font-style="italic">Structure avec des sous-titres clairs."</text>
  <text x="56" y="210" font-family="'DM Sans', sans-serif" font-size="10" fill="#c8522a">→ Retapé de mémoire à chaque fois</text>

  <text x="36" y="248" font-family="'DM Sans', sans-serif" font-size="12" fill="#c8522a">❌ Qui est "professionnel indépendant" exactement ?</text>
  <text x="36" y="268" font-family="'DM Sans', sans-serif" font-size="12" fill="#c8522a">❌ "Accessible" veut dire quoi en pratique ?</text>
  <text x="36" y="288" font-family="'DM Sans', sans-serif" font-size="12" fill="#c8522a">❌ Aucune règle sur ce qui est interdit</text>
  <text x="36" y="308" font-family="'DM Sans', sans-serif" font-size="12" fill="#c8522a">❌ SEO vérifié à la main ou pas du tout</text>
  <text x="36" y="338" text-anchor="start" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#c8522a">Résultat : variable. Qualité : inégale.</text>

  <!-- Colonne droite — système -->
  <rect x="415" y="45" width="365" height="310" fill="#f0f7f3" stroke="#4a7a5a" stroke-width="1.5" rx="8"/>
  <rect x="415" y="45" width="365" height="34" fill="#4a7a5a" rx="8"/>
  <rect x="415" y="68" width="365" height="11" fill="#4a7a5a"/>
  <text x="597" y="67" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#faf8f5">Ce que le système charge automatiquement</text>

  <text x="431" y="100" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612" font-weight="600">CERVEAU.md lit :</text>
  <text x="431" y="118" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ 3 personas définis avec situations réelles</text>
  <text x="431" y="134" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ Ce qui fait cliquer / ce qui fait fuir chacun</text>
  <text x="431" y="158" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612" font-weight="600">STYLE.md lit :</text>
  <text x="431" y="176" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ Voix exacte, ton, registre, pronom (tu)</text>
  <text x="431" y="192" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ 47 formulations bannies phrase par phrase</text>
  <text x="431" y="208" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ 5 tests de validation obligatoires</text>
  <text x="431" y="232" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612" font-weight="600">AUDIT.md lit :</text>
  <text x="431" y="250" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ Grille SEO 10 points, GEO 6 points</text>
  <text x="431" y="266" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ Lisibilité 6 points, Anti-IA 2 points</text>
  <text x="431" y="282" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">→ Correction automatique de tous les ❌</text>

  <text x="431" y="338" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#4a7a5a">Résultat : identique à chaque fois. Qualité : garantie.</text>
</svg>
<figcaption>La différence n'est pas le modèle IA utilisé — c'est la quantité de règles chargées avant la production. Un prompt ponctuel donne un résultat ponctuel. Un système donne un résultat prévisible.</figcaption>
</figure>

---

## Les 6 fichiers — avec leur vrai contenu {#6-fichiers}

Le système tient dans 6 fichiers. Pas de base de données, pas d'abonnement, pas de logiciel. Des fichiers texte dans un dossier. Voici le contenu réel de chacun.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="16" font-weight="700" fill="#1a1612">Architecture des 6 fichiers — ordre de lecture et rôle réel</text>

  <!-- CLAUDE.md -->
  <rect x="270" y="46" width="260" height="72" fill="#f2ead8" stroke="#c8522a" stroke-width="2.5" rx="8"/>
  <text x="400" y="68" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="14" font-weight="700" fill="#c8522a">① CLAUDE.md</text>
  <text x="400" y="86" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Le chef d'orchestre — point d'entrée obligatoire</text>
  <text x="400" y="103" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Définit l'ordre de lecture + les règles absolues + le déclenchement auto</text>

  <!-- Lignes vers niveau 2 -->
  <line x1="340" y1="118" x2="190" y2="168" stroke="#ddd8cf" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="460" y1="118" x2="610" y2="168" stroke="#ddd8cf" stroke-width="1.5" stroke-dasharray="5,3"/>

  <!-- AUDIENCE.md -->
  <rect x="40" y="168" width="300" height="90" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="8"/>
  <text x="190" y="190" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#5a6a9a">② AUDIENCE.md</text>
  <text x="190" y="208" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">À qui on parle — 3 personas réels</text>
  <text x="190" y="225" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Curieux Submergé · Indépendant Qui Optimise</text>
  <text x="190" y="241" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Builder Sans Code — situation, clics, peurs</text>

  <!-- STYLE.md -->
  <rect x="460" y="168" width="300" height="90" fill="#f2ead8" stroke="#c8522a" stroke-width="1.5" rx="8"/>
  <text x="610" y="190" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#c8522a">③ STYLE.md</text>
  <text x="610" y="208" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Comment on écrit — et ce qu'on interdit</text>
  <text x="610" y="225" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Voix éditoriale · 47 formulations bannies</text>
  <text x="610" y="241" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">5 tests validation · règles GEO + lisibilité</text>

  <!-- Flèches vers SKILL.md -->
  <line x1="190" y1="258" x2="340" y2="322" stroke="#ddd8cf" stroke-width="1.5" stroke-dasharray="5,3"/>
  <line x1="610" y1="258" x2="460" y2="322" stroke="#ddd8cf" stroke-width="1.5" stroke-dasharray="5,3"/>

  <!-- SKILL.md -->
  <rect x="270" y="322" width="260" height="72" fill="#f2ead8" stroke="#4a7a5a" stroke-width="2.5" rx="8"/>
  <text x="400" y="344" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#4a7a5a">④ SKILL.md</text>
  <text x="400" y="362" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Le cerveau opérationnel — orchestre tout</text>
  <text x="400" y="379" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Identifie source · choisit format · pilote pipeline</text>

  <!-- Flèche vers formats -->
  <line x1="400" y1="394" x2="400" y2="424" stroke="#ddd8cf" stroke-width="1.5" stroke-dasharray="5,3"/>
  <polygon points="395,424 400,434 405,424" fill="#ddd8cf"/>

  <!-- 10 formats -->
  <rect x="40" y="434" width="720" height="52" fill="#e8e0cc" stroke="#ddd8cf" stroke-width="1.5" rx="8"/>
  <text x="400" y="454" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#1a1612">⑤⑥ 10 fichiers FORMAT (un par type de contenu)</text>
  <text x="400" y="472" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" fill="#8a8480">BLOG · COMPARE · CAROUSEL · NEWSLETTER · THREAD · VIDEO · CASESTUDY · LANDING · LISTING · ADS</text>
</svg>
<figcaption>Les 6 fichiers se lisent dans un ordre précis : l'audience avant le style, le style avant l'exécution. Si tu changes cet ordre, la voix éditoriale s'applique après les décisions de structure — et le résultat change.</figcaption>
</figure>

**Ce que contient vraiment chaque fichier :**

### CERVEAU.md — la mémoire du projet

Pour Reflex IA, ce fichier contient les trois personas de l'audience avec leurs profils complets. Pas des descriptions génériques — des profils qui permettent de décider, pour chaque phrase, si elle est au bon niveau de détail pour ce lecteur.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="15" font-weight="700" fill="#1a1612">Les 3 personas Reflex IA — contenu réel du CERVEAU.md</text>

  <!-- Persona 1 : Curieux Submergé -->
  <rect x="20" y="46" width="236" height="234" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="8"/>
  <rect x="20" y="46" width="236" height="30" fill="#5a6a9a" rx="8"/>
  <rect x="20" y="65" width="236" height="11" fill="#5a6a9a"/>
  <text x="138" y="65" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">Curieux Submergé</text>
  <text x="138" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Sa situation</text>
  <text x="138" y="112" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Indépendant non-technique,</text>
  <text x="138" y="126" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">submergé par l'offre IA</text>
  <line x1="36" y1="138" x2="240" y2="138" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="138" y="154" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#4a7a5a">Ce qui le fait cliquer</text>
  <text x="138" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Recommandation claire,</text>
  <text x="138" y="184" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">verdict tranché</text>
  <line x1="36" y1="196" x2="240" y2="196" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="138" y="212" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#c8522a">Ce qui le fait fuir</text>
  <text x="138" y="228" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Jargon technique,</text>
  <text x="138" y="242" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">comparatifs sans conclusion</text>
  <text x="138" y="270" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-style="italic" fill="#5a6a9a">"Dis-moi quoi choisir."</text>

  <!-- Persona 2 : Indépendant Qui Optimise -->
  <rect x="282" y="46" width="236" height="234" fill="#f2ead8" stroke="#4a7a5a" stroke-width="1.5" rx="8"/>
  <rect x="282" y="46" width="236" height="30" fill="#4a7a5a" rx="8"/>
  <rect x="282" y="65" width="236" height="11" fill="#4a7a5a"/>
  <text x="400" y="65" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">Indépendant Qui Optimise</text>
  <text x="400" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Sa situation</text>
  <text x="400" y="112" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Freelance, cherche des gains</text>
  <text x="400" y="126" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">concrets et mesurables</text>
  <line x1="298" y1="138" x2="502" y2="138" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="400" y="154" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#4a7a5a">Ce qui le fait cliquer</text>
  <text x="400" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Chiffres réels,</text>
  <text x="400" y="184" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">coût + gain de temps</text>
  <line x1="298" y1="196" x2="502" y2="196" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="400" y="212" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#c8522a">Ce qui le fait fuir</text>
  <text x="400" y="228" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Généralités sans cas</text>
  <text x="400" y="242" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">pratique documenté</text>
  <text x="400" y="270" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-style="italic" fill="#4a7a5a">"Donne-moi les chiffres."</text>

  <!-- Persona 3 : Builder Sans Code -->
  <rect x="544" y="46" width="236" height="234" fill="#f2ead8" stroke="#8a6a42" stroke-width="1.5" rx="8"/>
  <rect x="544" y="46" width="236" height="30" fill="#8a6a42" rx="8"/>
  <rect x="544" y="65" width="236" height="11" fill="#8a6a42"/>
  <text x="662" y="65" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">Builder Sans Code</text>
  <text x="662" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#1a1612">Sa situation</text>
  <text x="662" y="112" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Utilisateur avancé</text>
  <text x="662" y="126" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Make / Notion / Zapier</text>
  <line x1="560" y1="138" x2="764" y2="138" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="662" y="154" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#4a7a5a">Ce qui le fait cliquer</text>
  <text x="662" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Architecture système,</text>
  <text x="662" y="184" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">pipeline, intégrations</text>
  <line x1="560" y1="196" x2="764" y2="196" stroke="#ddd8cf" stroke-width="0.8"/>
  <text x="662" y="212" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="11" font-weight="600" fill="#c8522a">Ce qui le fait fuir</text>
  <text x="662" y="228" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Tutoriels débutants,</text>
  <text x="662" y="242" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">répétitions inutiles</text>
  <text x="662" y="270" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="10" font-style="italic" fill="#8a6a42">"Montre-moi l'architecture."</text>
</svg>
<figcaption>Ces trois profils ne sont pas inventés. Ils déterminent chaque phrase : le niveau de détail, les exemples choisis, ce qu'on explique et ce qu'on suppose acquis. Sans eux, le contenu est écrit pour "tout le monde" — c'est-à-dire pour personne.</figcaption>
</figure>

Le CERVEAU.md contient aussi la palette graphique exacte du site (les couleurs SVG au pixel près), les catégories de l'URL, le template de frontmatter obligatoire, et les règles de nommage des fichiers. Tout ce dont Claude a besoin pour produire un fichier directement déployable.

### STYLE.md — la voix et les interdictions

Ce fichier définit comment Reflex IA s'exprime. Voix directe, ton expert de terrain. "Tu" toujours, jamais "vous". Phrases courtes en moyenne. Verbes actifs, jamais passifs.

Mais la partie la plus importante, c'est la liste de ce qui est **interdit**. Voici pourquoi elle existe et ce qu'elle contient.

---

## La couche anti-IA : les règles exactes {#anti-ia}

**Une IA produit naturellement un certain type de formulations.** Pas parce qu'elle est mauvaise — parce qu'elle a été entraînée sur des millions de textes qui les contiennent. Sans filtre explicite, ces formulations apparaissent systématiquement.

Le `STYLE.md` contient 10 catégories de formulations à bannir, avec les exemples exacts. Voici le contenu réel du fichier.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="15" font-weight="700" fill="#1a1612">Les formulations interdites — contenu réel du STYLE.md</text>
  <text x="400" y="44" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" fill="#8a8480">Ces phrases font sonner un texte comme généré par une machine</text>

  <!-- En-têtes colonnes -->
  <rect x="20" y="56" width="370" height="24" fill="#c8522a" rx="4"/>
  <text x="205" y="72" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="700" fill="#faf8f5">Catégorie et formulations interdites</text>
  <rect x="410" y="56" width="370" height="24" fill="#4a7a5a" rx="4"/>
  <text x="595" y="72" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="12" font-weight="700" fill="#faf8f5">Pourquoi ça trahit une génération IA</text>

  <!-- Ligne 1 -->
  <rect x="20" y="82" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="98" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Ouvertures génériques</text>
  <text x="30" y="113" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"Dans un monde où…" · "À l'heure où…" · "Force est de constater que…"</text>
  <rect x="410" y="82" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="98" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">Aucun humain ne parle comme ça dans une vraie conversation.</text>
  <text x="420" y="113" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Signal immédiat : texte généré, pas vécu.</text>

  <!-- Ligne 2 -->
  <rect x="20" y="124" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="140" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Transitions mécaniques</text>
  <text x="30" y="155" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"Tout d'abord… Ensuite… Enfin…" · "Dans un premier temps…"</text>
  <rect x="410" y="124" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="140" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">Structure de rédac scolaire. Prévisible au mot suivant.</text>
  <text x="420" y="155" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Un lecteur expérimenté décroche immédiatement.</text>

  <!-- Ligne 3 -->
  <rect x="20" y="166" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="182" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Superlatifs creux</text>
  <text x="30" y="197" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"incontournable" · "révolutionnaire" · "game-changer" · "crucial"</text>
  <rect x="410" y="166" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="182" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">Ces mots ne veulent plus rien dire à force d'être utilisés.</text>
  <text x="420" y="197" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Si c'est vrai, prouve-le avec un chiffre — n'affirme pas.</text>

  <!-- Ligne 4 -->
  <rect x="20" y="208" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="224" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Emphase vide</text>
  <text x="30" y="239" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"Il est important de noter que…" · "N'oublions pas que…"</text>
  <rect x="410" y="208" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="224" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">Si c'est important, dis-le directement. Ne l'annonce pas.</text>
  <text x="420" y="239" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Cette formulation ajoute du volume sans ajouter de sens.</text>

  <!-- Ligne 5 -->
  <rect x="20" y="250" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="266" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Conclusions prévisibles</text>
  <text x="30" y="281" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"En conclusion…" · "Pour conclure…" · "En somme…"</text>
  <rect x="410" y="250" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="266" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">On résume ce qu'on vient de lire. Aucune valeur ajoutée.</text>
  <text x="420" y="281" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">La fin d'un article doit ouvrir, pas refermer.</text>

  <!-- Ligne 6 -->
  <rect x="20" y="292" width="370" height="40" fill="#fdf0eb" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="30" y="308" font-family="'DM Sans', sans-serif" font-size="10" font-weight="700" fill="#c8522a">Vocabulaire signal IA</text>
  <text x="30" y="323" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">"naviguer" (figuré) · "façonner" · "tisser" · "orchestrer"</text>
  <rect x="410" y="292" width="370" height="40" fill="#f0f7f3" stroke="#ddd8cf" stroke-width="0.5"/>
  <text x="420" y="308" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">Ces métaphores grandiloquentes n'apparaissent jamais</text>
  <text x="420" y="323" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">dans une conversation naturelle. Elles sonnent écrit.</text>

  <!-- 5 tests -->
  <rect x="20" y="346" width="760" height="100" fill="#f2ead8" stroke="#ddd8cf" stroke-width="1" rx="6"/>
  <text x="400" y="366" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="13" font-weight="700" fill="#1a1612">Les 5 tests de validation — appliqués avant chaque livraison</text>
  <text x="36" y="386" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612">① La première phrase donne-t-elle envie de lire la deuxième ? (sinon → réécrire)</text>
  <text x="36" y="403" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612">② Le texte contient-il au moins un chiffre, exemple ou cas réel précis ?</text>
  <text x="36" y="420" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612">③ Peut-on identifier une personnalité éditoriale si on retire le contexte ?</text>
  <text x="420" y="386" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612">④ Un lecteur averti soupçonnerait-il une génération IA ? (si oui → réécriture totale)</text>
  <text x="420" y="403" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612">⑤ Après lecture : le lecteur ressent, pense, ou veut faire quelque chose ?</text>
</svg>
<figcaption>Ces règles ne sont pas des conseils stylistiques — ce sont des critères binaires. Soit le texte les passe, soit il est réécrit. Sans ce filtre, un article peut être structurellement parfait et sonner faux quand même.</figcaption>
</figure>

---

## La grille d'audit automatique {#grille-audit}

**Chaque article produit passe une grille d'audit sur 4 dimensions avant d'être livré.** Cette grille vient du fichier `AUDIT.md` — et elle s'applique automatiquement, sans que tu aies à le demander.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 380" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="15" font-weight="700" fill="#1a1612">Grille d'audit AUDIT.md — 4 dimensions, appliquées à chaque article</text>

  <!-- Dimension 1 : SEO -->
  <rect x="20" y="46" width="370" height="148" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="8"/>
  <rect x="20" y="46" width="370" height="28" fill="#5a6a9a" rx="8"/>
  <rect x="20" y="63" width="370" height="11" fill="#5a6a9a"/>
  <text x="205" y="64" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">SEO on-page — 10 critères vérifiés</text>
  <text x="30" y="92" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ H1 contient le mot-clé principal</text>
  <text x="30" y="108" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Mot-clé dans les 100 premiers mots</text>
  <text x="30" y="124" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Meta description ≤ 155 caractères</text>
  <text x="30" y="140" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Densité mot-clé entre 1 % et 2 %</text>
  <text x="210" y="92" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Sommaire avec ancres fonctionnelles</text>
  <text x="210" y="108" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ 3 CTA répartis aux tiers</text>
  <text x="210" y="124" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Featured snippet ciblé</text>
  <text x="210" y="140" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ 3 suggestions de maillage interne</text>
  <text x="30" y="180" font-family="'DM Sans', sans-serif" font-size="10" font-weight="600" fill="#5a6a9a">Seuil minimum : 8/10 — Red flag absolu : H1 manquant</text>

  <!-- Dimension 2 : GEO -->
  <rect x="410" y="46" width="370" height="148" fill="#f2ead8" stroke="#8a6a42" stroke-width="1.5" rx="8"/>
  <rect x="410" y="46" width="370" height="28" fill="#8a6a42" rx="8"/>
  <rect x="410" y="63" width="370" height="11" fill="#8a6a42"/>
  <text x="595" y="64" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">GEO — 6 critères pour être cité par les IA</text>
  <text x="420" y="92" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Chaque H2 commence par réponse directe</text>
  <text x="420" y="108" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ 1 entité nommée + 1 chiffre daté / section</text>
  <text x="420" y="124" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Chaque paragraphe autonome</text>
  <text x="420" y="140" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Termes techniques définis inline</text>
  <text x="420" y="156" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Données attribuées (source + année)</text>
  <text x="420" y="172" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Zéro "ici", "dans ce cas", "comme vu plus haut"</text>
  <text x="420" y="184" font-family="'DM Sans', sans-serif" font-size="10" font-weight="600" fill="#8a6a42">GEO = être cité par Perplexity, ChatGPT, Gemini</text>

  <!-- Dimension 3 : Lisibilité -->
  <rect x="20" y="210" width="370" height="148" fill="#f2ead8" stroke="#4a7a5a" stroke-width="1.5" rx="8"/>
  <rect x="20" y="210" width="370" height="28" fill="#4a7a5a" rx="8"/>
  <rect x="20" y="227" width="370" height="11" fill="#4a7a5a"/>
  <text x="205" y="228" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">Lisibilité humaine — 6 critères mesurés</text>
  <text x="30" y="256" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Phrases ≤ 20 mots en moyenne</text>
  <text x="30" y="272" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Voix passive &lt; 10 % des phrases</text>
  <text x="30" y="288" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Pas 3 termes techniques consécutifs</text>
  <text x="210" y="256" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Pas 2 amorces identiques en suite</text>
  <text x="210" y="272" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Concept abstrait → exemple (2 phrases)</text>
  <text x="210" y="288" font-family="'DM Sans', sans-serif" font-size="10" fill="#1a1612">✓ Chaque H2 se clôt par une phrase forte</text>
  <text x="30" y="344" font-family="'DM Sans', sans-serif" font-size="10" font-weight="600" fill="#4a7a5a">Red flag : voix passive &gt; 25 % ou phrases &gt; 35 mots</text>

  <!-- Dimension 4 : Anti-IA -->
  <rect x="410" y="210" width="370" height="148" fill="#f2ead8" stroke="#c8522a" stroke-width="1.5" rx="8"/>
  <rect x="410" y="210" width="370" height="28" fill="#c8522a" rx="8"/>
  <rect x="410" y="227" width="370" height="11" fill="#c8522a"/>
  <text x="595" y="228" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#faf8f5">Anti-patterns IA — 2 critères binaires</text>
  <text x="420" y="264" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612" font-weight="600">① Zéro formulation de la liste interdite</text>
  <text x="420" y="282" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Scan exhaustif sur les 47 catégories du STYLE.md</text>
  <text x="420" y="310" font-family="'DM Sans', sans-serif" font-size="11" fill="#1a1612" font-weight="600">② Test humain passé</text>
  <text x="420" y="328" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Un lecteur averti ne détecte pas la génération IA</text>
  <text x="420" y="344" font-family="'DM Sans', sans-serif" font-size="10" font-weight="600" fill="#c8522a">Red flag absolu : 1 mot de la liste → correction prioritaire</text>
</svg>
<figcaption>La grille se déclenche automatiquement après chaque premier jet. Tous les items ❌ et ⚠️ sont corrigés avant livraison — tu ne vois jamais le brouillon brut.</figcaption>
</figure>

---

## Le pipeline en action : session type pas à pas {#pipeline-action}

**Voici exactement ce qui se passe pendant les 5 minutes entre la source et l'article publié.** Session du 26 avril 2026, article sur les hébergeurs web.

**9h14 — Dépôt du fichier source**
Un fichier `.md` généré par DeepSeek R1 (recherche approfondie sur 7 hébergeurs) est déposé dans le dossier `CONTENT_ENGINE/INPUT/`. Rien d'autre.

**9h14:30 — Deux mots dans le terminal**
```
content
reflex ia
```
C'est tout ce que je tape.

**9h14:30 à 9h15 — Lecture des 5 fichiers de contexte (automatique)**
Claude lit en parallèle : `CERVEAU.md` (personas, palette SVG, frontmatter) + `SKILL.md` (pipeline, logique de format) + `COMPARE.md` (structure comparatif, prompts) + `AUDIT.md` (grille d'audit) + `STYLE.md` (voix, interdictions, 5 tests). ~15 000 tokens de contexte chargés.

**9h15 à 9h17 — Production PASSE 1**
Article de 2 100 mots produit selon les règles du format COMPARE : H1 avec mot-clé, tableau comparatif en tête, 5 critères évalués équitablement pour les 7 hébergeurs, 2 SVG inline avec palette Reflex IA exacte (#1a1612, #c8522a, #4a7a5a…), 3 CTA aux tiers, FAQ avec ancres.

**9h17 — Audit PASSE 2 (automatique)**
Grille sur 4 dimensions : SEO 9/10, GEO 6/6, Lisibilité → 2 voix passives détectées (⚠️), Anti-IA 2/2.

**9h17:30 — Corrections PASSE 3 (automatique)**
Les 2 occurrences de voix passive réécrites. "L'incendie... est encore cité" → "L'incendie... ressort encore". "Est jugée complexe" → "La majorité trouve complexe". Vérification : tous les items au vert.

**9h18 — Email brouillon Gmail (automatique)**
Version HTML mobile-ready envoyée sur reflexia2908@gmail.com via Gmail MCP. Tables formatées, charte de couleur appliquée, lisible sur téléphone.

**9h18:30 — Un mot dans le terminal**
```
deploie
```

**9h19 — Git push → Cloudflare Pages rebuild (~40 sec)**
Fichier copié dans `src/content/blog/`, commit `add: comparatif-hebergeur-web-2026`, push sur `main`. Cloudflare détecte le push, rebuild automatique.

**9h19:40 — Article live**
`https://reflex-ia.pages.dev/blog/comparatif-hebergeur-web-2026`

> **[Lire l'article →](/comparatif-hebergeur-web-2026)**
> 7 hébergeurs · 2 100 mots · 2 SVG · verdict par profil. Produit ce matin.

---

## Les prompts réels du système {#prompts-reels}

**Voici ce que le système envoie réellement à Claude pour produire un comparatif.** Pas un prompt inventé — le contenu exact du fichier `COMPARE.md`.

```
Rédige un article comparatif : [Produit A] vs [Produit B]

SOURCES :
- Produit principal : [fichier ou URL]
- Concurrents : [URLs ou descriptions]

Structure :
- Titre H1 : "[A] vs [B] : lequel choisir en [année] ?"
- Résumé rapide (tableau comparatif en haut)
- Contexte : à qui s'adresse ce comparatif
- 5 à 8 critères de comparaison (fonctionnalités, prix, UX, support…)
- Section "Pour qui choisir A" + "Pour qui choisir B"
- Verdict final
- FAQ (5 questions intent comparatif)

Ton : objectif, factuel, utile pour la décision.
Ne présente pas le produit principal comme supérieur sur tous les critères.
Un comparatif crédible reconnaît les limites.
```

Ce prompt n'est jamais retapé. Il est dans le fichier. Il est utilisé identiquement pour chaque comparatif, depuis n'importe quelle source.

**Pour un article de blog, le système utilise le `BLOG.md` :**

```
Écris un article de blog SEO optimisé pour mettre en avant [SUJET].

SOURCE : [fichier ou URL]

Analyse :
- Thème et utilité principale
- Audience cible et ses problèmes concrets
- Fonctionnalités clés et bénéfices (distingue les deux)
- Avantages vs alternative principale

Structure :
- Titre H1 optimisé + meta description (155 car.)
- Introduction concise qui amène la solution (pas de preamble)
- Sommaire numéroté avec ancres
- 6 à 8 sections H2 avec sous-sections H3
- 3 calls to action répartis aux tiers
- FAQ structurée (5 questions)

Intègre :
- 2 à 4 SVG inline selon le mapping contenu→visuel
- Un tableau comparatif vs [ALTERNATIVE]
```

**Et le système choisit automatiquement quel prompt utiliser** en fonction de la source. Si la source contient des concurrents ou une comparaison, il choisit COMPARE. Si c'est un test d'outil, il choisit BLOG. Si c'est un changement dans un produit, il suggère NEWSLETTER + THREAD.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 280" width="100%">
  <text x="400" y="26" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="15" font-weight="700" fill="#1a1612">Les 10 formats — SKILL.md choisit automatiquement le bon</text>

  <!-- Format 1 -->
  <rect x="20" y="46" width="142" height="60" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="6"/>
  <text x="91" y="66" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#5a6a9a">BLOG</text>
  <text x="91" y="82" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Trafic organique</text>
  <text x="91" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Éduquer · Convertir</text>

  <!-- Format 2 -->
  <rect x="172" y="46" width="142" height="60" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="6"/>
  <text x="243" y="66" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#5a6a9a">COMPARE</text>
  <text x="243" y="82" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">SEO intentionnel</text>
  <text x="243" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Décision d'achat</text>

  <!-- Format 3 -->
  <rect x="324" y="46" width="142" height="60" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="6"/>
  <text x="395" y="66" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#5a6a9a">CAROUSEL</text>
  <text x="395" y="82" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Instagram / LinkedIn</text>
  <text x="395" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Engagement · Notoriété</text>

  <!-- Format 4 -->
  <rect x="476" y="46" width="142" height="60" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="6"/>
  <text x="547" y="66" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#5a6a9a">NEWSLETTER</text>
  <text x="547" y="82" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Email · Rétention</text>
  <text x="547" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Nurturing · Annonce</text>

  <!-- Format 5 -->
  <rect x="628" y="46" width="152" height="60" fill="#f2ead8" stroke="#5a6a9a" stroke-width="1.5" rx="6"/>
  <text x="704" y="66" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#5a6a9a">THREAD</text>
  <text x="704" y="82" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">X / LinkedIn</text>
  <text x="704" y="96" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Reach organique</text>

  <!-- Format 6 -->
  <rect x="20" y="120" width="142" height="60" fill="#e8e0cc" stroke="#8a6a42" stroke-width="1.5" rx="6"/>
  <text x="91" y="140" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#8a6a42">VIDEO</text>
  <text x="91" y="156" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Script YouTube</text>
  <text x="91" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Reel · Court format</text>

  <!-- Format 7 -->
  <rect x="172" y="120" width="142" height="60" fill="#e8e0cc" stroke="#8a6a42" stroke-width="1.5" rx="6"/>
  <text x="243" y="140" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#8a6a42">CASESTUDY</text>
  <text x="243" y="156" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Étude de cas</text>
  <text x="243" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Preuve sociale</text>

  <!-- Format 8 -->
  <rect x="324" y="120" width="142" height="60" fill="#e8e0cc" stroke="#8a6a42" stroke-width="1.5" rx="6"/>
  <text x="395" y="140" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#8a6a42">LANDING</text>
  <text x="395" y="156" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Page de conversion</text>
  <text x="395" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Campagne · Lancement</text>

  <!-- Format 9 -->
  <rect x="476" y="120" width="142" height="60" fill="#e8e0cc" stroke="#8a6a42" stroke-width="1.5" rx="6"/>
  <text x="547" y="140" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#8a6a42">LISTING</text>
  <text x="547" y="156" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Fiche App Store</text>
  <text x="547" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Product Hunt</text>

  <!-- Format 10 -->
  <rect x="628" y="120" width="152" height="60" fill="#e8e0cc" stroke="#8a6a42" stroke-width="1.5" rx="6"/>
  <text x="704" y="140" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#8a6a42">ADS</text>
  <text x="704" y="156" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Copies publicitaires</text>
  <text x="704" y="170" text-anchor="middle" font-family="'DM Sans', sans-serif" font-size="9" fill="#8a8480">Meta · Google</text>

  <!-- Recommandations -->
  <rect x="20" y="196" width="760" height="70" fill="#f2ead8" stroke="#ddd8cf" stroke-width="1" rx="6"/>
  <text x="400" y="214" text-anchor="middle" font-family="'Bitter', Georgia, serif" font-size="12" font-weight="700" fill="#1a1612">SKILL.md choisit automatiquement selon la source</text>
  <text x="36" y="232" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">App web ou URL → BLOG + CAROUSEL</text>
  <text x="36" y="248" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Concurrents mentionnés → COMPARE</text>
  <text x="270" y="232" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Données / analytics → NEWSLETTER + THREAD</text>
  <text x="270" y="248" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Avis clients → CASESTUDY + ADS</text>
  <text x="540" y="232" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Changelog produit → NEWSLETTER + THREAD</text>
  <text x="540" y="248" font-family="'DM Sans', sans-serif" font-size="10" fill="#8a8480">Campagne paid → LANDING + ADS</text>
</svg>
<figcaption>Une source unique peut alimenter plusieurs formats en parallèle : même analyse, productions cohérentes, en une seule session.</figcaption>
</figure>

---

## Le calcul complet : heures et énergie mentale {#calcul}

Les 244 heures économisées sur 100 articles, c'est le calcul visible. Mais il y a un calcul invisible que personne ne mentionne.

**Chaque décision répétée consomme de la bande passante mentale.** Pas de façon dramatique — de façon insidieuse. "Quel ton ce matin ?" coûte 30 secondes. Répété 52 fois dans l'année, c'est 26 minutes. Mais ce n'est pas le temps qui compte — c'est le fait qu'une décision en appelle une autre, et qu'une session de 4 heures laisse aussi une fatigue cognitive qui n'est pas récupérée le soir.

Avec le système, ces décisions n'existent plus. Elles ont été prises une fois, documentées, et sont appliquées automatiquement. Ce n'est pas de la paresse — c'est de l'ingénierie de l'attention.

| | Sans système | Avec système |
|--|--|--|
| Articles / an | 50 | 50 |
| Temps / article | ~4h | ~1h30 |
| Total heures | ~200h | ~81h |
| Décisions répétées / article | 7 | 0 |
| Qualité constante | Non | Oui |
| Amortissement | Jamais | Dès le 4e article |

Le système s'amortit au 4e article. À partir du 5e, chaque article est produit en bénéfice net.

---

## Comment construire ce système toi-même {#comment-construire}

**Tu n'as pas besoin de savoir coder.** Zéro ligne de code à écrire. Voici les étapes concrètes.

**Étape 1 — Crée un dossier `CONTENT_ENGINE/`** sur ton ordinateur. À l'intérieur : `MOTEUR/` et `PROJETS/`.

**Étape 2 — Écris ton `CERVEAU.md`** (1 à 2 heures). Trois questions à te poser :
- *Qui est mon lecteur exact ?* Décris 2 ou 3 profils réels avec leur situation, ce qui les fait cliquer, ce qui les fait fuir.
- *Quelles sont les catégories de mon site ?* Liste les rubriques avec leurs URLs exactes.
- *Quel est mon frontmatter ?* Les champs obligatoires de chaque article.

**Étape 3 — Écris ton `STYLE.md`** (1 heure). Deux questions :
- *Comment est-ce que je veux écrire ?* Ton, registre, pronom, longueur de phrases.
- *Qu'est-ce que je ne veux jamais voir dans mes articles ?* Liste les formulations qui t'agacent quand tu les lis ailleurs.

**Étape 4 — Copie les fichiers `SKILL.md`, `AUDIT.md` et les 10 fichiers de format.** Ce sont des fichiers génériques — tu n'as pas à les réécrire. Tu les adaptes si besoin, mais ils fonctionnent tels quels pour la majorité des projets.

**Étape 5 — Crée un dossier `INPUT/`** à la racine. C'est là que tu déposes tes sources brutes.

**Étape 6 — Commence à produire.** Dépose un fichier dans `INPUT/`. Tape "content" et le nom de ton projet. Dis au système quel format tu veux — ou laisse-le recommander.

La construction complète prend entre 4 et 8 heures. Le retour sur investissement commence au 4e article.

---

## Les deux articles live publiés ce matin {#exemples-live}

Ce système n'est pas une démonstration — c'est ce que j'utilise réellement, avec les résultats mesurables.

**Article 1 — Comparatif hébergeurs web 2026**
Source : fichier de recherche DeepSeek R1 sur 7 hébergeurs. Format COMPARE. 2 100 mots, 2 SVG inline, 7 hébergeurs, 5 critères, verdict par profil. Audit : SEO 9/10 · GEO 6/6 · Lisibilité 6/6 · Anti-IA 2/2. Temps total (hors prompt DeepSeek) : 5 minutes.

> **[Lire →](/comparatif-hebergeur-web-2026)** — OVHcloud vs Hostinger vs o2switch, verdict tranché.

**Article 2 — Pipeline 5 minutes**
Source : cette session de travail. Format BLOG Build in public. Documentation complète du pipeline, SVG avec intervention humaine identifiée, chiffres réels. Déployé dans la même matinée.

> **[Lire →](/pipeline-article-seo-5-minutes-deepseek-claude-code)** — De la source au deploy en 5 min, sans interface.

---

## FAQ {#faq}

### Je n'utilise pas Astro ni Cloudflare — est-ce que ça marche quand même ? {#faq-autres-stacks}

Oui. Le pipeline de production (les 6 fichiers, l'audit, la voix) est indépendant de la destination. Tu peux déposer le fichier `.md` dans WordPress, Ghost, Webflow, ou n'importe quel CMS qui accepte du Markdown. Le déploiement automatique via git est une option, pas une obligation.

### Combien de temps pour construire le CERVEAU.md et le STYLE.md ? {#faq-temps}

Compte 1 à 2 heures pour le CERVEAU.md si tu connais ton audience, 30 à 60 minutes pour le STYLE.md. La partie qui prend le plus de temps n'est pas technique — c'est définir précisément qui est ton lecteur et ce qui caractérise ta voix. Si tu n'as jamais réfléchi à ça, prévois 3 heures et considère que c'est le travail éditorial le plus important que tu puisses faire pour ton site.

### Est-ce que le contenu produit est différent de ce qu'on obtiendrait avec un prompt ChatGPT ? {#faq-difference-chatgpt}

Fondamentalement différent. Un prompt ChatGPT produit du contenu sans mémoire de ta voix, sans règles sur les formulations interdites, sans audit SEO, sans grille de lisibilité. Deux articles produits avec des prompts différents n'ont aucune raison de sonner pareil. Avec le système, 100 articles ont la même voix, le même niveau SEO, et passent le même filtre humain — parce que les règles sont écrites, pas improvisées.

### Et si ma source est mauvaise ? Est-ce que le système la corrige ? {#faq-source-mauvaise}

Non. Le pipeline amplifie la qualité de la source — il ne la remplace pas. Un fichier de recherche superficiel donnera un article superficiel, même avec un système parfait. C'est pourquoi j'utilise DeepSeek R1 Reflection en mode expert pour la recherche : la qualité de l'input conditionne la qualité de l'output. Le système garantit la forme et la cohérence — la substance reste ta responsabilité.

### Je peux l'adapter à un blog dans un autre domaine que l'IA ? {#faq-autres-domaines}

Oui. Le système est agnostique au sujet. Les fichiers MOTEUR (SKILL, AUDIT, BLOG, COMPARE, etc.) sont génériques. La seule partie spécifique à Reflex IA est le CERVEAU.md — qui contient les personas, la palette graphique, et les catégories du site. Tu écris ton CERVEAU.md pour ton projet, et le reste fonctionne sans modification.

<!-- SEO DASHBOARD
Mot-clé principal    : système IA automatiser production de contenu
Mots-clés secondaires: pipeline contenu IA, automatiser blog IA qualité, système fichiers contenu, CONTENT_ENGINE
Intention de recherche: informationnel
Longueur             : ~4 400 mots
Densité mot-clé      : ~1.3%
Title tag v1 (CTR)   : "99% automatisé, 0% sacrifié : mon système IA pour produire du contenu sans friction"
Title tag v2 (exact) : "Système IA pour automatiser sa production de contenu : 6 fichiers, vrais prompts, exemples live"
Meta description     : 6 fichiers texte, 10 formats, zéro décision répétée. Les vrais prompts, les vraies règles, l'architecture complète — et deux exemples live publiés ce matin.
Slug URL             : systeme-ia-automatiser-production-contenu-qualite
Schema markup        : Article + FAQPage
Featured snippets    : "Comment construire un système de contenu IA ?" → liste étapes | "Différence prompt vs système" → tableau | Anti-patterns IA → tableau
Maillage interne     : /comparatif-hebergeur-web-2026 · /pipeline-article-seo-5-minutes-deepseek-claude-code · /build-in-public
Articles complémentaires: Construire son CERVEAU.md · Écrire un STYLE.md · DeepSeek R1 pour la recherche
-->

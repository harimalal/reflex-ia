---
title: "L'architecture invisible d'un blog piloté par IA : 23 articles, 4 formats, 0 lien qui marchait"
description: "Comment j'ai découvert que tous les liens internes de mon blog étaient invisibles, unifié 4 formats en 1, et fait travailler 11 agents IA en parallèle pour tout réparer."
permalink: architecture-invisible-blog-ia-maillage-interne
canonical: "https://reflex-ia.com/blog/architecture-invisible-blog-ia-maillage-interne"
date: 2026-08-01
charte: rich
accent: "#0EA5E9"
categorie: "Build in public"
author: "Reflex IA"
kicker: "BUILD IN PUBLIC · AOÛT 2026"
standfirst: "J'ai demandé un état des lieux de mon blog. J'ai découvert que 87% de mes articles n'avaient aucun lien vers les autres, que tous les liens existants étaient invisibles à l'écran, et que mon site tournait sur 4 formats différents sans que je le sache. Voici comment j'ai tout réparé — avec 11 agents IA en parallèle, et deux pannes en cours de route que je ne vous cache pas."
keywords: ["build in public", "maillage interne seo", "agents ia claude code", "architecture blog astro", "content engine"]
tags: ["build in public", "seo", "claude code", "agents ia", "astro"]
---

<div class="article-body">
<div class="container">

<p>J'ai tapé une phrase toute simple dans mon terminal : "regarde ce qu'on a fait sur Reflex IA". Je voulais juste un résumé pour me repérer. Vingt minutes plus tard, je découvrais que trois articles sur vingt-trois se parlaient entre eux. Les vingt autres vivaient seuls, sans un seul lien vers le reste du site. Et ça, c'était la partie la moins grave de ce que j'allais trouver.</p>

<p>Ce qui suit, c'est le récit complet d'une session de travail où j'ai fini par faire tourner onze agents IA en parallèle, découvrir un bug invisible qui existait depuis des mois, et voir mon disque dur se remplir à 100% en pleine vérification finale. Rien n'a été caché dans ce récit — y compris les cinq agents qui ont planté en même temps.</p>

<div class="toc-box">
<h3>Ce que tu vas trouver ici</h3>
<ol>
<li><a href="#etat-des-lieux">L'état des lieux qui a tout déclenché</a></li>
<li><a href="#bug-invisible">Le bug que personne ne pouvait voir</a></li>
<li><a href="#decision">La décision qui a doublé le chantier</a></li>
<li><a href="#agents-paralleles">Onze agents IA, deux pannes, un chantier fini quand même</a></li>
<li><a href="#chiffres">Ce que ça donne, en chiffres</a></li>
<li><a href="#lecon">Ce que je retiens</a></li>
</ol>
</div>

<h2 id="etat-des-lieux">L'état des lieux qui a tout déclenché</h2>

<p>Reflex IA, c'est vingt-trois articles publiés depuis avril 2026. Comparatifs d'outils, tutoriels d'automatisation, guides sur les assistants IA. Un blog qui tourne, qui publie, qui a son rythme. Je pensais le connaître.</p>

<p>Le premier audit a montré une chose simple : sur ces vingt-trois articles, trois seulement renvoyaient vers un autre article du site. Treize pour cent. Les vingt autres étaient des îles — publiés, indexés, mais isolés de tout le reste de la production. Pour le référencement, c'est une perte sèche : chaque article qui ne pointe vers aucun autre laisse filer du "jus de lien" que Google aurait pu redistribuer à l'intérieur du site.</p>

<div class="highlight-box">
<strong>Le maillage interne, en une phrase :</strong> ce sont les liens qu'un article fait vers d'autres articles du même site. Plus ils sont nombreux et pertinents, plus les moteurs de recherche comprennent la structure du contenu — et plus un lecteur reste sur le site au lieu de repartir après un seul article.
</div>

<p>On a commencé simplement. Un cluster d'articles sur Clay, l'outil de prospection B2B — quatre pièces qui parlaient toutes du même sujet sans jamais se citer. Facile à corriger : chaque article renvoie vers les trois autres. Trente minutes de travail, en apparence.</p>

<h2 id="bug-invisible">Le bug que personne ne pouvait voir</h2>

<p>Sauf qu'après avoir ajouté les liens et vérifié le rendu, quelque chose clochait. Les liens étaient bien dans le code HTML. Le navigateur les affichait. Mais à l'œil nu, sur la page publiée, ils étaient invisibles. Pas cassés — invisibles. Même couleur que le texte autour, aucun soulignement.</p>

<p>La cause tenait en une ligne de CSS, écrite des mois plus tôt et jamais remise en question : <code>a { text-decoration: none; color: inherit; }</code>. Une règle globale qui dit à chaque lien de prendre la couleur du texte qui l'entoure et de ne jamais se souligner. Utile pour les liens de navigation. Catastrophique pour un lien perdu au milieu d'un paragraphe.</p>

<div class="pullquote">C'est comme un immeuble où toutes les portes existent vraiment, sauf qu'elles sont peintes exactement de la couleur du mur. Personne ne les voit, donc personne ne les ouvre — et pourtant elles étaient là depuis le début.</div>

<p>Ce bug touchait treize articles sur les vingt-trois. Pas seulement les nouveaux liens que je venais d'ajouter — tous les liens internes déjà existants sur le site, depuis des mois, invisibles pour n'importe quel visiteur. Je pensais réparer un problème de maillage. Je venais de découvrir un problème d'affichage qui rendait inutile tout maillage, passé ou futur.</p>

<p>Dans la foulée, un deuxième bug est sorti du même tiroir : deux articles affichaient un en-tête en double. Le système génère automatiquement le titre, la date et le temps de lecture depuis les métadonnées de l'article. Mais ces deux fichiers recréaient le même en-tête à la main, avec des données différentes — un article annonçait 12 minutes de lecture en haut de page, et 18 minutes trois lignes plus bas. Le genre d'incohérence qu'un visiteur remarque tout de suite, même sans savoir pourquoi ça cloche.</p>

<h2 id="decision">La décision qui a doublé le chantier</h2>

<p>À ce stade, j'avais deux options. Corriger le CSS, corriger les deux en-têtes, et repartir sur le maillage comme prévu. Ou creuser pourquoi ces bugs existaient — et là, la vraie surprise est arrivée : mon blog tournait sur quatre systèmes de mise en page différents en même temps, sans que je l'aie jamais décidé consciemment.</p>

<p>Treize articles utilisaient le format le plus récent. Quatre autres un format antérieur. Quatre autres encore stockaient leur contenu comme un bloc HTML brut de plusieurs dizaines de milliers de caractères, hérité d'un tout premier système. Et les deux derniers, les tout premiers articles du blog, tournaient sur une troisième mise en page, encore différente. Quatre architectures, quatre façons de générer un en-tête, quatre occasions différentes pour un bug de se cacher.</p>

<p>J'ai failli me contenter d'un patch rapide sur les deux articles cassés. Ça aurait suffi pour cette session. Mais un bug qui existe dans quatre systèmes différents finira par revenir — sous une autre forme, sur un autre article, le jour où j'oublierai qu'il y a quatre façons de faire la même chose. Alors la décision a été de tout ramener à un seul format. Dix articles à migrer, en plus des trois clusters de maillage déjà prévus.</p>

<h2 id="agents-paralleles">Onze agents IA, deux pannes, un chantier fini quand même</h2>

<p>Migrer dix articles à la main — dont quatre stockés comme des blobs HTML de 30 000 à 68 000 caractères chacun — ce n'est pas une tâche qu'on fait ligne par ligne dans la même conversation sans y passer la journée. La solution a été de découper le travail en six agents IA, chacun avec un article ou un petit lot à traiter, une spécification précise du format cible, et un exemple de référence déjà fonctionnel à imiter. Les six ont tourné en parallèle, en arrière-plan, pendant que je continuais à vérifier le reste.</p>

<p>Résultat : dix articles convertis, deux bugs de plus détectés au passage par les agents eux-mêmes — des liens internes qui pointaient vers d'anciens slugs disparus, une ancre de sommaire cassée depuis le début. Trois anciens systèmes de mise en page supprimés du code, avec leurs fichiers CSS associés. Le schéma de données simplifié pour n'accepter plus qu'un seul format possible, techniquement impossible à contourner par erreur la prochaine fois.</p>

<p>Les trois clusters de maillage sont passés ensuite sans accroc : prospection B2B, automatisations no-code, assistants IA. Puis un dernier passage pour rattacher les articles encore isolés à un cluster existant ou à une nouvelle petite paire thématique. Le blog est passé de trois articles maillés à vingt-trois sur vingt-trois.</p>

<p>Restait un chantier annexe, presque une note de bas de page au départ : est-ce que tous les outils logiciels cités dans les articles — Clay, Make, ChatGPT, Notion, une trentaine de noms au total — renvoient bien vers leur site officiel ? Réponse : cent vingt-neuf mentions sans aucun lien. Recentré sur les mentions vraiment centrales à un article plutôt que les citations de passage, ça tombait à quatre-vingt-dix mentions à corriger.</p>

<p>C'est là qu'est arrivé le moment le moins glorieux de la session. J'ai relancé cinq agents en parallèle pour ce chantier, répartis par thématique. Les cinq ont planté au même moment, pour la même raison : une limite de session côté API, atteinte simultanément parce qu'ils tournaient en même temps. Un seul avait terminé un fichier entier avant de s'arrêter. J'ai fini le reste à la main, avec un script qui appliquait exactement la même règle que les agents auraient suivie.</p>

<div class="highlight-box">
<strong>Le moment honnête de cette session :</strong> pendant la vérification finale de ce dernier chantier, mon disque dur s'est retrouvé plein à cent pour cent — un problème totalement indépendant, dû à des sauvegardes d'autres projets qui traînaient. Impossible de lancer le moindre build tant que ce n'était pas réglé. Rien à voir avec le code du blog. Tout à voir avec le fait qu'un chantier technique ne se déroule jamais exactement comme prévu, même quand les agents IA font le plus gros du travail.
</div>

<h2 id="chiffres">Ce que ça donne, en chiffres</h2>

<table class="verdict-table">
<thead><tr><th>Avant</th><th>Après</th></tr></thead>
<tbody>
<tr><td>3 articles maillés sur 23 (13%)</td><td>23 articles maillés sur 23 (100%)</td></tr>
<tr><td>4 formats de mise en page différents</td><td>1 seul format, techniquement impossible à contourner</td></tr>
<tr><td>Liens internes invisibles sur 13 articles</td><td>Corrigé pour l'ensemble du site</td></tr>
<tr><td>2 en-têtes dupliqués en production</td><td>0</td></tr>
<tr><td>129 outils cités sans lien vers leur site</td><td>78 liens ajoutés (12 restants sont des cas où le lien existe déjà ailleurs dans un lien interne)</td></tr>
<tr><td>11 agents IA dispatchés au total</td><td>6 réussis directement, 5 interrompus par une limite de session — terminés manuellement</td></tr>
</tbody>
</table>

<p>Sept commits poussés sur le dépôt, un par étape validée. Chaque étape a été vérifiée par un build complet du site avant d'être considérée comme terminée — pas de "ça devrait marcher", uniquement du "ça marche, vérifié".</p>

<h2 id="lecon">Ce que je retiens</h2>

<p>La leçon la plus utile n'est pas technique. C'est que le premier symptôme qu'on cherche à corriger cache presque toujours quelque chose de plus profond. Je suis parti pour ajouter quatre liens entre quatre articles sur Clay. Je suis reparti avec un CSS corrigé pour tout le site, deux bugs de header éliminés, quatre formats ramenés à un, et soixante-dix-huit liens externes ajoutés vers des outils que je citais sans jamais les nommer proprement.</p>

<p>Si j'avais corrigé uniquement ce qu'on m'avait demandé de corriger — les quatre liens Clay — le bug CSS serait toujours là aujourd'hui, silencieux, rendant invisible chaque nouveau lien que j'ajouterais dans les mois à venir. La bonne question n'est pas toujours "comment je répare ça vite". C'est parfois "pourquoi est-ce que ça s'est cassé, et est-ce que ça va recasser ailleurs".

</p>

<p>Les agents IA en parallèle ont fait le plus gros du travail mécanique — lire un blob de 68 000 caractères, en extraire le contenu, le reconstruire dans un format propre, sans que je passe ma journée dessus. Mais ils ne remplacent pas la vérification. Chaque lot terminé par un agent a été rebuild, testé, comparé — et c'est cette vérification systématique, pas la génération elle-même, qui a trouvé les bugs de header dupliqué et les liens cassés.</p>

</div>
</div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Pourquoi les liens internes étaient-ils invisibles alors qu'ils existaient dans le code ?</h3>
<p>Une règle CSS globale (<code>a { color: inherit; text-decoration: none; }</code>) faisait hériter tous les liens de la couleur du texte environnant, sans jamais les souligner. Techniquement fonctionnels, ils étaient visuellement indissociables du texte autour — donc invisibles pour un lecteur.</p>
</div>

<div class="faq-item">
<h3>Pourquoi migrer tout un blog vers un seul format plutôt que patcher au cas par cas ?</h3>
<p>Un bug qui existe dans plusieurs systèmes différents finit toujours par réapparaître sous une autre forme. Unifier vers un seul format élimine la possibilité même que le bug revienne — et simplifie toute maintenance future.</p>
</div>

<div class="faq-item">
<h3>Que se passe-t-il quand plusieurs agents IA plantent en même temps ?</h3>
<p>Dans ce cas précis, cinq agents dispatchés en parallèle ont tous atteint la même limite de session API au même moment. Le travail inachevé a été terminé manuellement, avec un script appliquant la même logique que les agents auraient suivie — la panne d'un agent ne bloque jamais le résultat final, elle change juste la méthode.</p>
</div>

</div>
</div>


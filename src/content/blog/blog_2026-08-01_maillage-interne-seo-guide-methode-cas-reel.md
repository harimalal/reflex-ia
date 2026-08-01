---
title: "Maillage interne SEO avec l'IA : comment Claude Code a réparé 23 articles (méthode + bilan complet)"
description: "Maillage interne SEO piloté par Claude Code : audit, clusters, réécriture par lots, liens vers les outils. Méthode complète, difficultés réelles, bilan chiffré."
permalink: maillage-interne-seo-guide-methode-cas-reel
canonical: "https://reflex-ia.com/blog/maillage-interne-seo-guide-methode-cas-reel"
date: 2026-08-01
charte: rich
accent: "#059669"
categorie: "Tutoriels"
author: "Reflex IA"
kicker: "TUTORIELS · SEO · CLAUDE CODE · AOÛT 2026"
standfirst: "On a confié tout le chantier de maillage interne à Claude Code : l'audit, le plan de liens, la réécriture des articles par lots, les liens vers les outils, et la vérification à chaque étape. Voici le déroulé complet — méthode, difficultés réelles rencontrées en route, et un bilan qui ne s'arrête pas au temps passé et au coût en tokens."
keywords: ["maillage interne seo", "claude code seo", "audit maillage interne ia", "agents ia seo", "cluster thématique seo", "automatisation seo claude"]
tags: ["seo", "maillage interne", "claude code", "agents ia", "build in public"]
---

<div class="article-body">
<div class="container">

<p>Le maillage interne, c'est le levier SEO le plus sous-exploité d'un blog — pas de budget, pas d'outil payant, juste des liens correctement posés entre des articles qui existent déjà. On a confié ce chantier entier à Claude Code sur les 23 articles du blog Reflex IA : l'audit, le plan de liens, la réécriture par lots, les liens externes vers les outils cités, et une vérification à chaque étape. Voici le déroulé complet, avec les difficultés qu'on ne montre jamais dans ce genre de récit.</p>

<div class="highlight-box">
<strong>Maillage interne, définition rapide :</strong> ce sont les liens hypertextes qu'un article fait vers d'autres pages du même site. Ils aident les moteurs de recherche à comprendre la structure du contenu, redistribuent l'autorité entre les pages, et gardent le lecteur plus longtemps sur le site plutôt que de le renvoyer ailleurs après un seul article.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#depart">Le point de départ : un état des lieux, pas une correction</a></li>
<li><a href="#audit">Étape 1 — L'audit et l'artefact visuel</a></li>
<li><a href="#plan">Étape 2 — Le plan de maillage, cluster par cluster</a></li>
<li><a href="#reecriture">Étape 3 — La réécriture par lots, un cluster à la fois</a></li>
<li><a href="#liens-outils">Étape 4 — Les liens vers les outils cités</a></li>
<li><a href="#check">Étape 5 — Le check systématique après chaque lot</a></li>
<li><a href="#difficultes">Les difficultés qu'on ne montre jamais</a></li>
<li><a href="#bilan">Bilan complet</a></li>
</ol>
</div>

<h2 id="depart">Le point de départ : un état des lieux, pas une correction</h2>

<p>La demande initiale à Claude Code n'était pas "corrige le maillage interne". C'était : "regarde ce qu'on a fait sur Reflex IA". Un état des lieux, sans objectif précis. C'est cette étape qui a fait toute la différence — parce qu'un audit ouvert révèle des problèmes qu'une commande fermée n'aurait jamais fait remonter.</p>

<p>Sur les 23 articles publiés depuis avril, l'audit a montré que 3 seulement renvoyaient vers un autre article du site. Treize pour cent. Les 20 autres étaient publiés, indexés, mais isolés du reste du contenu — sans qu'on l'ait décidé, simplement parce que chaque article avait été écrit sans regarder les précédents.</p>

<h2 id="audit">Étape 1 — L'audit et l'artefact visuel</h2>

<p>Plutôt que de livrer une liste de fichiers dans le terminal, Claude Code a construit un artefact HTML interactif : tableau de bord avec les statistiques globales, liste des articles maillés et non maillés, opportunités de clusters par thématique détectée automatiquement (Clay, automatisations Make/Zapier/n8n, assistants IA). Ce document a servi de base de décision pour prioriser le chantier — commencer par le cluster le plus dense (4 articles sur Clay, déjà proches thématiquement) plutôt que de traiter les 23 articles dans le désordre.</p>

<div class="pullquote">Un audit qu'on ne peut pas regarder ne sert à rien. L'artefact visuel a transformé une liste de 23 lignes de texte en une décision de priorité claire en moins d'une minute.</div>

<p>Cet artefact a été mis à jour à chaque phase du chantier — pas figé une fois pour toutes. Après le cluster Clay, après l'unification de format, après chaque nouveau cluster traité, le même document a été republié avec les chiffres à jour, la timeline des commits, et le statut de chaque cluster.</p>

<h2 id="plan">Étape 2 — Le plan de maillage, cluster par cluster</h2>

<p>Une fois l'audit fait, l'étape suivante n'a pas été d'ajouter des liens au hasard. Claude Code a identifié 5 regroupements thématiques cohérents parmi les 23 articles :</p>

<div class="needs-framework">
<h3>Les 5 clusters identifiés</h3>
<ul>
<li><span class="need-number">1</span><div><strong>Clay & prospection B2B</strong> — 4 articles publiés le même mois, jamais reliés entre eux malgré un sujet quasi identique.</div></li>
<li><span class="need-number">2</span><div><strong>Automatisations Make/Zapier/n8n</strong> — 7 articles, du tutoriel Gmail au pipeline LinkedIn, tous isolés les uns des autres.</div></li>
<li><span class="need-number">3</span><div><strong>Assistants IA (ChatGPT/Claude/Gemini)</strong> — 4 articles comparatifs qui répondaient en réalité aux mêmes questions sous des angles différents.</div></li>
<li><span class="need-number">4</span><div><strong>Productivité</strong> — 2 articles (prompts IA, second cerveau) réunis a posteriori en mini-cluster réciproque.</div></li>
<li><span class="need-number">5</span><div><strong>Comparatifs outils</strong> — 2 articles (landing page, newsletter) qui se citaient déjà à moitié sans réciprocité.</div></li>
</ul>
</div>

<p>Pour chaque cluster, le plan précisait qui lie qui, avec quel texte d'ancrage, et dans quelle section de l'article. Sur les petits clusters (4 articles), un mesh complet — chaque article lie les 3 autres. Sur le cluster à 7 articles, un modèle plus dense mais pas systématique : 2 à 3 liens sortants par article, choisis pour leur pertinence réelle plutôt que pour atteindre un quota.</p>

<h2 id="reecriture">Étape 3 — La réécriture par lots, un cluster à la fois</h2>

<p>En posant les premiers liens sur le cluster Clay, un problème est apparu : les liens ajoutés étaient invisibles à l'écran. Une règle CSS globale du site (<code>a { color: inherit; text-decoration: none; }</code>) faisait hériter tous les liens de la couleur du texte environnant. En creusant pourquoi ce genre de bug avait pu passer inaperçu, Claude Code a découvert que le blog tournait sur 4 formats de mise en page différents — dont un qui stockait le contenu de 4 articles comme des blocs HTML bruts de 30 000 à 68 000 caractères chacun.</p>

<p>La décision a été de ne pas patcher au cas par cas, mais d'unifier les 23 articles vers un seul format avant de continuer le maillage. Concrètement : réécrire 10 articles répartis en lots par similarité de format, chaque lot confié à un agent IA distinct tournant en parallèle, avec une spécification précise du format cible et un exemple déjà fonctionnel à imiter.</p>

<table class="verdict-table">
<thead><tr><th>Lot</th><th>Articles traités</th><th>Difficulté principale</th></tr></thead>
<tbody>
<tr><td>Format html-native → rich</td><td>4 articles (blocs HTML bruts)</td><td>Extraire le contenu utile d'un blob de 30 000 à 68 000 caractères sans en perdre une donnée</td></tr>
<tr><td>Format visual → rich</td><td>4 articles</td><td>Retirer un bloc de ~120 lignes de CSS inline sur l'un d'eux</td></tr>
<tr><td>Format editorial → rich</td><td>2 articles (les tout premiers du blog)</td><td>Replier des champs de score/verdict non supportés par le nouveau format dans le contenu</td></tr>
</tbody>
</table>

<p>Une fois les 10 articles migrés, le chantier de maillage cluster par cluster a repris : Clay, puis Automatisations, puis Assistants IA, puis les deux derniers mini-clusters pour les articles encore isolés. À la fin de cette phase, 23 articles sur 23 avaient au moins un lien interne — contre 3 au départ.</p>

<h2 id="liens-outils">Étape 4 — Les liens vers les outils cités</h2>

<p>Le chantier aurait pu s'arrêter là. Une question annexe a émergé : est-ce que Clay, Make, ChatGPT, Notion et la trentaine d'autres outils cités dans les articles renvoient vers leur site officiel ? Réponse après audit : 129 mentions sans aucun lien. Recentré sur les outils qui sont le vrai sujet d'un article ou d'une section — pas les mentions de passage dans un tableau annexe — le périmètre est tombé à 90 mentions à corriger, réparties sur 22 des 23 articles.</p>

<h2 id="check">Étape 5 — Le check systématique après chaque lot</h2>

<p>Chaque phase — chaque cluster, chaque lot de migration, la passe finale sur les liens externes — a été suivie d'un build complet du site et d'une série de vérifications automatiques : liens internes qui pointent vers une page qui existe vraiment, balance des balises HTML, absence de header ou de barre de lecture dupliqués, absence de style inline résiduel. Rien n'a été considéré comme terminé sur la seule base d'un "ça a l'air bon" — chaque étape a été confirmée par un script avant de passer à la suivante.</p>

<p>C'est ce réflexe de vérification, plus que la génération de contenu elle-même, qui a permis de détecter deux bugs de header dupliqué et deux liens internes cassés vers d'anciens slugs — des problèmes qui n'avaient rien à voir avec la demande initiale, mais qui seraient restés invisibles sans cette discipline de contrôle.</p>

<h2 id="difficultes">Les difficultés qu'on ne montre jamais</h2>

<div class="redflag-box">
<h4>🚩 3 obstacles réels rencontrés pendant le chantier</h4>
<div class="redflag-item"><strong>1. Un bug invisible à l'écran, pas dans le code</strong><br>Le CSS qui rendait les liens invisibles était fonctionnel au clic — aucun outil de test automatique ne l'aurait signalé. Seule une vérification visuelle manuelle l'a révélé.</div>
<div class="redflag-item"><strong>2. Cinq agents en parallèle, cinq pannes simultanées</strong><br>Pour la passe finale sur les liens externes, 5 agents lancés en parallèle par lot thématique ont tous atteint la même limite de session API au même moment — un seul avait fini un fichier complet avant l'arrêt. Le reste du travail a été terminé manuellement, avec un script suivant exactement la même règle que les agents.</div>
<div class="redflag-item"><strong>3. Un disque plein en pleine vérification finale</strong><br>Pendant le dernier build de contrôle, le disque du serveur s'est retrouvé plein à 100% — un problème totalement indépendant du chantier, causé par des sauvegardes d'autres projets. Impossible de builder tant que l'espace n'était pas libéré. Rien de technique dans le code du blog, tout dans la réalité d'un environnement de travail partagé.</div>
</div>

<p>Aucune de ces trois difficultés n'a fait échouer le chantier. Chacune a changé la méthode en cours de route : vérification visuelle systématique après le premier bug, script manuel après la panne des agents, pause de quelques minutes après le disque plein. C'est la différence entre un plan qui tient parce qu'il ne rencontre jamais d'obstacle, et un plan qui tient parce qu'il s'adapte à chaque obstacle réel.</p>

<h2 id="bilan">Bilan complet</h2>

<p>Un bilan qui ne parle que du temps passé et du coût en tokens raconte la moitié de l'histoire. Voici les deux faces.</p>

<h3 id="bilan-resultats">Les résultats</h3>

<table class="verdict-table">
<thead><tr><th>Indicateur</th><th>Avant</th><th>Après</th></tr></thead>
<tbody>
<tr><td>Articles avec au moins 1 lien interne</td><td>3 / 23 (13%)</td><td>23 / 23 (100%)</td></tr>
<tr><td>Clusters thématiques structurés</td><td>0</td><td>5</td></tr>
<tr><td>Formats de mise en page actifs</td><td>4</td><td>1</td></tr>
<tr><td>Liens internes invisibles à l'écran</td><td>13 articles touchés</td><td>0</td></tr>
<tr><td>Outils cités sans lien officiel</td><td>129 mentions</td><td>78 corrigées</td></tr>
<tr><td>Bugs de header/reading-bar dupliqués trouvés et corrigés</td><td>—</td><td>2</td></tr>
<tr><td>Liens internes cassés trouvés et corrigés</td><td>—</td><td>2</td></tr>
</tbody>
</table>

<h3 id="bilan-temps">Le temps</h3>

<p>Les horodatages des commits Git donnent une lecture honnête, sans arrondi favorable. Le cœur du chantier — audit Clay, fix CSS, fix header dupliqué, migration des 10 articles vers le format unique, trois clusters de maillage, rattachement des derniers isolés — tient dans une fenêtre continue d'environ <strong>1 heure 14 minutes</strong>, de 01h11 à 02h25. La dernière étape, les liens externes, a été poussée plus de 10 heures plus tard, après une interruption qui inclut le temps de réponse indisponible sur les agents (limite de session réinitialisée à heure fixe) et le blocage disque plein — pas du temps de traitement actif, mais du temps d'attente réel qu'un bilan honnête ne doit pas effacer.</p>

<h3 id="bilan-cout">Le coût</h3>

<p>Les 6 agents IA qui ont mené la migration de format en parallèle ont consommé, cumulé, environ <strong>924 000 tokens</strong> pour 150 actions (lectures, écritures, vérifications) et un temps de traitement cumulé d'environ 49 minutes — répartis sur des agents qui tournaient simultanément, donc largement absorbés dans la fenêtre d'1h14 ci-dessus plutôt qu'ajoutés bout à bout. Les 5 agents de la dernière phase n'ont pas de données de coût exploitables : ils se sont arrêtés sur erreur avant de reporter leur consommation, et le travail restant a été terminé par un script déterministe plutôt que par des agents supplémentaires — un coût en tokens proche de zéro pour cette portion, mais un coût en temps de résolution du problème qui, lui, ne se mesure pas en tokens.</p>

<div class="tool-verdict">
<strong>Le mot de la fin :</strong> le chiffre le plus honnête de ce bilan n'est ni le nombre de tokens, ni le temps passé. C'est que sur 8 commits poussés dans la fenêtre active, 4 ont corrigé des problèmes qui n'avaient pas été demandés au départ — invisibles jusqu'à ce qu'un audit ouvert les fasse remonter. Le coût d'un audit superficiel n'apparaît jamais dans un bilan de tokens. Il apparaît des mois plus tard, dans le trafic qu'on n'a jamais récupéré.
</div>

</div>
</div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Comment Claude Code a-t-il identifié les clusters thématiques sans intervention manuelle ?</h3>
<p>En croisant les mots-clés, tags et sujets déjà présents dans le frontmatter de chaque article avec le contenu du corps du texte — les articles citant les mêmes outils ou traitant du même angle (Make, Clay, ChatGPT) se regroupent naturellement, sans qu'il soit nécessaire de les classer manuellement au préalable.</p>
</div>

<div class="faq-item">
<h3>Pourquoi migrer le format de tous les articles avant de finir le maillage interne ?</h3>
<p>Parce que le bug qui rendait les liens invisibles était lié à la structure HTML de 3 des 4 formats coexistant sur le site. Ajouter du maillage sans corriger la structure sous-jacente aurait signifié répéter le même problème sur chaque nouveau lien ajouté par la suite.</p>
</div>

<div class="faq-item">
<h3>Que se passe-t-il quand plusieurs agents IA échouent en même temps ?</h3>
<p>Le travail inachevé ne se perd pas : il suffit d'auditer ce qui a réellement été fait avant l'échec, puis de terminer le reste soit avec de nouveaux agents, soit — comme dans ce cas — avec un script appliquant exactement la même règle que les agents auraient suivie. La panne change la méthode, pas le résultat final.</p>
</div>

<div class="faq-item">
<h3>Combien coûte un audit de maillage interne piloté par IA sur un blog de taille équivalente ?</h3>
<p>Sur ce chantier, la phase de réécriture de contenu (10 articles migrés vers un format unique) a représenté environ 924 000 tokens cumulés sur 6 agents en parallèle. Le maillage proprement dit et les liens externes ont coûté beaucoup moins en tokens, l'essentiel du travail restant étant de l'édition ciblée plutôt que de la génération de contenu.</p>
</div>

</div>
</div>

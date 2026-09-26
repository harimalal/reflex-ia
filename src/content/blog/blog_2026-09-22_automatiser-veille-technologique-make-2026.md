---
title: "Automatiser sa veille technologique avec Make (2026)"
sujet: "Veille technologique IA"
description: "Automatiser sa veille technologique avec Make et Perplexity Scheduled Tasks : pipeline complet, pricing 2026, comparatif face à Feedly et aux newsletters."
permalink: automatiser-veille-technologique-make-2026
date: 2026-09-22
format: "article"
usage: "Automatisation & agents"
outils: ["Make", "Perplexity"]
categorie: "Automatisation"
tags: [make, perplexity, veille technologique, scheduled tasks, feedly, infobésité, automatisation veille, tendances ia]
readingTime: "19 min"
charte: rich
accent: "#DB2777"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "Un nouveau modèle sort, un framework change de version majeure, un concurrent lance une fonctionnalité qui casse ton positionnement — et tu l'apprends trois semaines trop tard, noyé sous 40 newsletters non lues. Voici comment Make et Perplexity construisent un pipeline de veille qui trie avant de te déranger, ce que ça coûte réellement en 2026, et où Feedly seul reste suffisant."
keywords: [veille technologique ia, automatiser sa veille, perplexity scheduled tasks, make veille tech, feedly ia, infobésité, curation ia, tendances ia 2026]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Le lundi matin, la boîte mail affiche 23 newsletters non lues. TLDR AI, The Rundown, trois alertes Google sur "nouveau modèle IA", un digest Feedly qui a agrégé 340 articles depuis vendredi. C'est la routine de veille technologique de la plupart des entrepreneurs et consultants IA : ouvrir chacune prend deux minutes, les lire vraiment prendrait la matinée entière. Alors le tri se fait en diagonale, en dix minutes, avec la certitude sourde qu'une annonce importante vient de passer sous le radar — encore.</p>

<p>Ce n'est pas un problème de motivation. Le volume d'information technique double à peu près tous les dix-huit mois selon les études sur la charge informationnelle des métiers IT, et 2026 ajoute son lot de mises à jour hebdomadaires de modèles, de frameworks qui changent de version tous les trois mois et de lancements produits qui redéfinissent une catégorie entière du jour au lendemain. Personne ne peut lire tout ça manuellement — la question n'est plus "comment je lis plus vite" mais "qu'est-ce qui mérite vraiment mon attention cette semaine".</p>

<p>La réponse la plus commune reste humaine : suivre trois ou quatre newsletters de confiance et espérer qu'elles couvrent l'essentiel. Ça fonctionne, avec un décalage de plusieurs jours et un filtre qui reflète les intérêts de leur auteur, pas les tiens. L'autre réponse, moins répandue mais plus taillée sur mesure, consiste à construire un pipeline : Perplexity pour interroger le web en continu sur des sujets précis et vérifier ce qui mérite d'être creusé, Make pour orchestrer la collecte, dédupliquer contre les flux RSS existants, et livrer un digest unique plutôt que quinze notifications éparpillées.</p>

<p>Le reste de cet article détaille comment ce pipeline se construit concrètement, ce que la fonctionnalité Scheduled Tasks de Perplexity change vraiment (et où elle s'arrête), ce que ça coûte en 2026 face à Feedly seul ou à une routine de newsletters, et pour qui ça vaut le coup de le monter plutôt que de rester sur un tri manuel.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le pipeline Make + Perplexity qui transforme une veille technologique éparpillée en un digest hebdomadaire unique et hiérarchisé, ce que la fonction Scheduled Tasks de Perplexity fait réellement (et sa limite structurelle), le rôle complémentaire de Feedly comme couche RSS brute, le pricing réel 2026 de Make et Perplexity, et un verdict par profil entre bricoler son pipeline et rester sur un outil clé en main.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#criteres">5 critères pour juger une veille technologique vraiment tenable</a></li>
<li><a href="#perplexity">Perplexity et les Scheduled Tasks : la recherche qui tourne seule</a></li>
<li><a href="#make">Make comme chef d'orchestre du pipeline</a></li>
<li><a href="#pipeline">Le pipeline complet : de la requête programmée au digest du lundi</a></li>
<li><a href="#construire">Construire ton scénario en 40 minutes</a></li>
<li><a href="#cas-concret">Cas concret : le digest qui aurait signalé la sortie d'un modèle 3 jours plus tôt</a></li>
<li><a href="#limites">Ce que ce pipeline ne résout pas encore</a></li>
<li><a href="#comparatif">Make + Perplexity vs Feedly seul vs Google Alerts vs newsletters humaines</a></li>
<li><a href="#cout-reel">Ce que ça coûte vraiment selon ton rythme de veille</a></li>
<li><a href="#verdict">Verdict : qui a vraiment besoin de ce pipeline ?</a></li>
</ol>
</div>

<div class="needs-framework" id="criteres">
<h3>5 critères pour juger une veille technologique vraiment tenable dans la durée</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Un signal, pas un flux :</strong> la veille doit remonter 5 à 10 informations vraiment pertinentes par semaine, pas 340 articles à trier soi-même — sinon elle recrée le problème qu'elle prétend résoudre.</span></li>
<li><span class="need-number">2</span> <span><strong>Une fréquence qui tient sans intervention :</strong> le système doit tourner seul à date fixe, sans qu'un humain doive se souvenir de relancer une recherche ou de rouvrir un onglet.</span></li>
<li><span class="need-number">3</span> <span><strong>Des sources vérifiables, pas des résumés flous :</strong> chaque information remontée doit pointer vers une source citable — un "il paraît que" généré par une IA sans lien ne vaut rien pour une décision produit.</span></li>
<li><span class="need-number">4</span> <span><strong>Un coût qui reste marginal :</strong> une veille personnelle ne doit pas coûter plus cher qu'un abonnement logiciel classique — au-delà d'un certain prix, l'humain redevient compétitif.</span></li>
<li><span class="need-number">5</span> <span><strong>Une hiérarchie, pas une liste plate :</strong> une sortie de modèle qui change ton produit et un simple changelog mineur ne doivent pas apparaître avec le même poids dans le digest final.</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="perplexity">Perplexity et les Scheduled Tasks : la recherche qui tourne seule</h2>

<p>Perplexity a longtemps été un outil réactif : tu poses une question, il interroge le web en temps réel et répond avec des sources citées. La bascule vers une veille automatisée est arrivée avec les Scheduled Tasks, une fonctionnalité qui permet à un Space Perplexity d'exécuter une recherche de façon récurrente et d'en résumer les résultats automatiquement — "collecte et résume les dernières infos sur le concurrent A chaque lundi" ou "mets à jour un résumé de l'actualité IA chaque jour" sont les cas d'usage documentés par Perplexity lui-même. C'est le changement structurel qui rend cet article possible : avant, "automatiser sa veille avec Perplexity" voulait dire relancer manuellement la même requête chaque semaine.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#20808D;">P</div>
<div class="tool-card-meta">
<div class="tool-card-name">Perplexity</div>
<div class="tool-card-type">Moteur de recherche IA — synthèse citée, Scheduled Tasks pour la recherche récurrente</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,5/5</div><span class="tool-score-label">G2 (239 avis)</span></div>
</div>

<p>Un Space Perplexity peut recevoir une instruction permanente ("privilégie les sources techniques primaires, cite toujours la date de publication") puis une tâche planifiée qui relance la même recherche à intervalle fixe — jusqu'à 15 tâches actives par conversation selon la documentation Perplexity. Chaque exécution renvoie une réponse synthétisée avec citations numérotées, exactement comme une recherche manuelle, mais sans qu'un humain ait besoin de la déclencher. Pour une veille technologique personnelle, ça remplace la relance manuelle hebdomadaire de "quoi de neuf sur les LLM cette semaine" — le point aveugle reste que chaque tâche tourne isolément dans son propre Space, sans lien entre elles.</p>

<div class="tool-examples">Accès : <a href="https://www.perplexity.ai/" target="_blank" rel="noopener">perplexity.ai</a> · <a href="https://www.perplexity.ai/help-center/en/articles/11521526-perplexity-tasks" target="_blank" rel="noopener">Documentation Scheduled Tasks</a></div>

<div class="ratings-block">
<p>G2 : 4,5/5 sur 239 avis, avec des scores particulièrement élevés sur la facilité d'usage (95%) et la facilité de mise en place (97%). Sur la précision perçue, les évaluateurs G2 donnent à Perplexity 8,2/10 contre 8,0/10 pour ChatGPT sur les questions factuelles avec sources. Les critiques les plus fréquentes portent sur le prix jugé élevé au-delà du plan Pro et sur des réponses parfois génériques quand le web ne contient pas assez de sources récentes sur un sujet pointu.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Interroge le web en temps réel — pas de coupure de connaissances comme un LLM sans navigation</li>
<li><span class="pro-dot"></span>Scheduled Tasks transforme une recherche ponctuelle en veille récurrente sans relance manuelle</li>
<li><span class="pro-dot"></span>Citations numérotées cliquables sur chaque affirmation, vérifiables en un clic</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Chaque Scheduled Task reste isolée dans son Space — aucune dédoublonnage natif entre plusieurs tâches ou avec d'autres sources</li>
<li><span class="con-dot"></span>Sur un sujet très pointu ou très récent, le nombre de sources web disponibles reste parfois trop faible pour une synthèse solide</li>
<li><span class="con-dot"></span>L'API (Sonar) facture par requête et par token — un usage automatisé intensif change vite d'ordre de grandeur de coût par rapport à l'abonnement Pro grand public</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Perplexity Scheduled Tasks résout la partie "recherche qui tourne seule" — mais reste un outil de recherche, pas un outil d'agrégation. Sans un chef d'orchestre en aval, chaque tâche planifiée reste un fil isolé de plus à consulter, exactement le problème que la veille cherche à résoudre.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Perplexity disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">Recherches basiques illimitées, environ 5 "Pro Searches" par jour, pas de Scheduled Tasks ni de modèles avancés</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">20$<span>/mois</span></div>
<div class="pricing-plan-note">Scheduled Tasks, Spaces illimités, accès GPT-5 et Claude Opus 4.6, navigateur Comet — le plan qui débloque la veille automatisée</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Max</div>
<div class="pricing-plan-price">200$<span>/mois</span></div>
<div class="pricing-plan-note">Perplexity Computer, orchestration de 19 modèles en sous-agents — surdimensionné pour une simple veille personnelle</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Perplexity</div>
<h3>Plan gratuit permanent, upgrade Pro sans engagement</h3>
<p>Le plan Free suffit pour tester la recherche synthétisée avec citations, mais les Scheduled Tasks qui rendent la veille automatique nécessitent le plan Pro à 20$/mois — sans carte bancaire bloquée sur un engagement long.</p>
<div class="cta-trial-actions">
<a href="https://www.perplexity.ai/" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Perplexity gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade Pro à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="make">Make comme chef d'orchestre du pipeline</h2>

<p>Make n'ajoute rien à la qualité d'une recherche Perplexity — son rôle est de récupérer ce que Perplexity produit, de le confronter à d'autres sources, et de le transformer en un objet unique et priorisé plutôt qu'en un fil de plus à surveiller. Concrètement : interroger l'API Perplexity (Sonar) à date fixe avec un prompt de veille structuré, récupérer en parallèle les items d'un flux RSS agrégé (Feedly ou une sélection de flux directs), dédupliquer les sujets qui se recoupent, faire trancher un modèle IA sur ce qui mérite un signal fort, et livrer le tout dans un seul canal — Notion, Slack ou un email récapitulatif.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — collecte API, dédoublonnage, priorisation IA, diffusion programmée</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2 (270+ avis)</span></div>
</div>

<p>Make se connecte à Perplexity via une app dédiée qui appelle l'API Sonar avec une clé générée depuis le compte Perplexity, ou via un simple module HTTP si un paramètre précis manque à l'app native. Le scénario type appelle Perplexity une fois par sujet suivi (par exemple : "modèles de langage", "outils no-code", "réglementation IA"), récupère la réponse avec ses sources citées, puis la pousse dans un Google Sheets ou une base Notion qui sert de journal de veille daté et consultable.</p>

<div class="tool-examples">Intégration : <a href="https://www.make.com/en/integrations/perplexity-ai" target="_blank" rel="noopener">make.com — Perplexity AI</a> · <a href="https://www.make.com/en/integrations/perplexity-ai/gateway" target="_blank" rel="noopener">make.com — Perplexity AI & Webhooks</a></div>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 270+ avis. Les utilisateurs saluent la souplesse pour brancher n'importe quelle API, y compris des outils IA récents comme Perplexity, sans dépendre d'un connecteur préconstruit limité. Le reproche le plus fréquent reste le système de crédits introduit en 2025 : un utilisateur Trustpilot rapporte avoir été facturé cinq fois le volume de crédits attendu lors d'un ralentissement système, sans réponse du support pendant deux mois — un rappel que les scénarios qui appellent une API IA à chaque exécution méritent un plafond de sécurité (garde-fou de type "stop après erreur" ou limite de crédits mensuelle définie côté compte).</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Se connecte à n'importe quelle API exposant un point d'entrée HTTP, Perplexity Sonar inclus, sans attendre un connecteur officiel</li>
<li><span class="pro-dot"></span>Peut interroger plusieurs sujets de veille en parallèle puis les fusionner en un seul digest via un module d'agrégation</li>
<li><span class="pro-dot"></span>Diffusion flexible : Notion, Slack, email ou les trois en simultané selon la branche du scénario</li>
<li><span class="pro-dot"></span>Coût marginal qui reste faible tant que le nombre de sujets suivis reste raisonnable (5 à 10)</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Aucune intelligence de dédoublonnage native — un module de comparaison de texte ou un second appel IA doit filtrer les doublons entre sources</li>
<li><span class="con-dot"></span>Système de crédits qui rend le coût d'un scénario multi-appels API difficile à anticiper sans test préalable</li>
<li><span class="con-dot"></span>Le module RSS natif ne prend qu'un flux par instance — surveiller 8 sources RSS demande 8 modules ou un routeur, pas une seule configuration</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Make excelle pour orchestrer plusieurs sources IA et RSS en un seul digest — mais il ne remplace ni la qualité de recherche de Perplexity ni la couverture RSS de Feedly. Le pipeline le plus robuste additionne les trois plutôt que de forcer Make à tout faire seul.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits/mois, 2 scénarios actifs, planification minimum 15 min — suffisant pour tester une veille sur 1-2 sujets</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois (facturation mensuelle), planification illimitée — confortable pour 5 à 8 sujets de veille suivis chaque semaine</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">18,82€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois + recherche full-text dans les logs, variables personnalisées, exécution prioritaire</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent, sans carte bancaire requise</h3>
<p>Le plan Free de Make (1 000 crédits/mois, 2 scénarios actifs) suffit pour construire et tester le pipeline de veille décrit ici sur un ou deux sujets, avant de passer au plan Core si la liste de sujets suivis s'allonge.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en/register" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le pipeline complet : de la requête programmée au digest du lundi</h2>

<p>Un pipeline qui se limite à "appeler Perplexity une fois par semaine" ne fait que déplacer le problème : une synthèse de plus à lire, sans hiérarchie ni lien avec ce que Feedly a déjà remonté. Le montage qui tient compte cinq briques.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline veille technologique : les 5 briques qui tiennent en production</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="900" height="260" fill="#FAFAF8"/>
<g font-family="system-ui, sans-serif">
<rect x="20" y="90" width="150" height="80" rx="10" fill="#DB2777" opacity="0.12" stroke="#DB2777" stroke-width="1.5"/>
<text x="95" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#DB2777">Recherche</text>
<text x="95" y="135" text-anchor="middle" font-size="11" fill="#555">Perplexity API</text>
<text x="95" y="150" text-anchor="middle" font-size="11" fill="#555">par sujet suivi</text>

<rect x="195" y="90" width="150" height="80" rx="10" fill="#DB2777" opacity="0.12" stroke="#DB2777" stroke-width="1.5"/>
<text x="270" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#DB2777">Collecte RSS</text>
<text x="270" y="135" text-anchor="middle" font-size="11" fill="#555">Feedly / flux directs</text>
<text x="270" y="150" text-anchor="middle" font-size="11" fill="#555">couche brute parallèle</text>

<rect x="370" y="90" width="150" height="80" rx="10" fill="#DB2777" opacity="0.12" stroke="#DB2777" stroke-width="1.5"/>
<text x="445" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#DB2777">Dédoublonnage</text>
<text x="445" y="135" text-anchor="middle" font-size="11" fill="#555">comparaison titres</text>
<text x="445" y="150" text-anchor="middle" font-size="11" fill="#555">et sujets recoupés</text>

<rect x="545" y="90" width="150" height="80" rx="10" fill="#DB2777" opacity="0.12" stroke="#DB2777" stroke-width="1.5"/>
<text x="620" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#DB2777">Priorisation IA</text>
<text x="620" y="135" text-anchor="middle" font-size="11" fill="#555">score de pertinence</text>
<text x="620" y="150" text-anchor="middle" font-size="11" fill="#555">signal fort vs mineur</text>

<rect x="720" y="90" width="160" height="80" rx="10" fill="#DB2777" opacity="0.12" stroke="#DB2777" stroke-width="1.5"/>
<text x="800" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#DB2777">Digest</text>
<text x="800" y="135" text-anchor="middle" font-size="11" fill="#555">Notion / Slack</text>
<text x="800" y="150" text-anchor="middle" font-size="11" fill="#555">un seul envoi hebdo</text>

<line x1="170" y1="130" x2="195" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="345" y1="130" x2="370" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="520" y1="130" x2="545" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="695" y1="130" x2="720" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
</g>
<defs>
<marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#999"/></marker>
</defs>
</svg>
<figcaption>Données : documentation Perplexity Scheduled Tasks, documentation modules Make (Perplexity AI, RSS, OpenAI), recherche croisée sur les pratiques de veille technologique automatisée, septembre 2026.</figcaption>
</figure>

<h3>Étape 1 — Recherche : Perplexity interrogé une fois par sujet suivi</h3>

<p>Le scénario Make se déclenche à horaire fixe (par exemple chaque lundi à 7h) et appelle l'API Perplexity une fois pour chaque sujet de la liste de veille — "sorties de modèles de langage cette semaine", "mises à jour majeures des outils no-code", "annonces réglementaires IA en France et en Europe". Chaque appel renvoie une synthèse avec ses sources citées, exactement comme une recherche manuelle dans l'interface Perplexity, mais déclenchée automatiquement.</p>

<h3>Étape 2 — Collecte RSS : la couche brute que Perplexity ne remplace pas</h3>

<p>En parallèle, un ou plusieurs modules Watch RSS Feed (ou un export Feedly si l'agrégation est déjà faite côté Feedly) récupèrent les titres et liens publiés depuis la dernière exécution sur une sélection de 5 à 10 sources jugées fiables — blogs officiels d'outils suivis, newsletters à flux RSS, forums techniques. Cette couche capte les annonces trop récentes ou trop nichées pour remonter dans une synthèse Perplexity, qui dépend de ce que le web a déjà indexé au moment de la requête.</p>

<h3>Étape 3 — Dédoublonnage : ne pas répéter deux fois la même annonce</h3>

<p>Un module de comparaison (correspondance de mots-clés ou second appel IA avec un prompt de classification) confronte les sujets remontés par Perplexity à ceux du flux RSS pour repérer les recoupements. Sans cette étape, une même sortie de modèle apparaît deux fois dans le digest final — une fois via la synthèse Perplexity, une fois via le titre RSS brut — ce qui recrée exactement la fatigue informationnelle que le pipeline cherche à éviter.</p>

<div class="pullquote">
"Une veille qui remonte la même information trois fois sous trois formes différentes n'est pas plus fiable qu'une veille manuelle — elle est juste plus bruyante."
</div>

<h3>Étape 4 — Priorisation IA : distinguer le signal fort du bruit de fond</h3>

<p>Un module OpenAI ou Claude reçoit l'ensemble des items dédupliqués et attribue un score de pertinence à partir d'un prompt qui définit explicitement ce qui compte pour l'utilisateur ("un changement qui affecte directement mon activité = signal fort ; un changelog mineur ou une mise à jour cosmétique = signal faible"). C'est cette étape qui transforme une liste plate de 15 items en un digest hiérarchisé de 3 signaux forts et 5 mentions secondaires — la différence entre une veille exploitable en cinq minutes et un fil de plus à parcourir en entier.</p>

<h3>Étape 5 — Digest : un seul envoi, pas quinze notifications</h3>

<p>Le scénario final compile les items priorisés dans un message unique envoyé à date fixe — une page Notion qui archive chaque semaine de veille, un message Slack pour une consultation rapide, ou un email récapitulatif. Chaque item conserve son lien source cliquable, hérité directement des citations Perplexity ou du lien RSS d'origine, pour permettre une vérification en un clic plutôt qu'une confiance aveugle dans le résumé.</p>

<hr class="sep"/>

<h2 id="construire">Construire ton scénario en 40 minutes</h2>

<p>Pas besoin de développeur. Le scénario minimal viable se construit dans cet ordre depuis l'interface Make :</p>

<ol>
<li><strong>Générer une clé API Perplexity</strong> (Sonar) depuis le compte Perplexity Pro, puis créer la connexion dans le module Perplexity AI de Make.</li>
<li><strong>Créer un scénario Make</strong> avec un déclencheur planifié (par exemple "tous les lundis à 7h"), puis un module Perplexity par sujet de veille suivi (3 à 5 sujets pour commencer).</li>
<li><strong>Ajouter un ou deux modules Watch RSS Feed</strong> sur les sources RSS les plus fiables du secteur suivi, ou une exportation Feedly si la curation RSS est déjà faite en amont.</li>
<li><strong>Brancher un module IA de classification</strong> qui reçoit tous les items collectés et retourne un score de pertinence plus une étiquette de doublon si le sujet recoupe une autre source.</li>
<li><strong>Ajouter un module d'écriture Notion</strong> qui archive chaque item scoré dans une base dédiée, avec date, source et niveau de priorité — cette base sert de mémoire de veille consultable, pas seulement d'envoi éphémère.</li>
<li><strong>Ajouter un module Slack ou Gmail</strong> qui compile les items priorisés "signal fort" en un message de synthèse envoyé une fois par semaine.</li>
</ol>

<div class="gem-box">
<strong>La pépite :</strong> ne laisse jamais le module IA de priorisation juger seul de la pertinence sans contexte métier explicite dans le prompt. Un prompt générique ("classe par importance") produit un classement générique qui ressemble à n'importe quelle newsletter du marché. Un prompt qui précise l'activité réelle ("je vends des automatisations Make à des agences, priorise tout ce qui touche la tarification ou les limites des outils no-code") produit un tri qui ressemble vraiment à une veille personnelle plutôt qu'à un résumé d'actualité générique.
</div>

<hr class="sep"/>

<h2 id="cas-concret">Cas concret : le digest qui aurait signalé une sortie de modèle 3 jours plus tôt</h2>

<p>Un exemple concret vaut mieux qu'une description abstraite. Voici ce qui se passe, module par module, pour un consultant en automatisation qui suit 5 sujets un lundi à 7h :</p>

<blockquote>
<p>Déclencheur : planification hebdomadaire, lundi 7h00<br/>
Sujets interrogés : modèles de langage, outils no-code, réglementation IA, agents IA autonomes, outils de veille concurrents<br/>
Durée d'exécution : ~3 minutes pour l'ensemble du lot</p>
</blockquote>

<p>Le scénario interroge Perplexity sur les cinq sujets, récupère en parallèle 60 items RSS bruts publiés depuis le lundi précédent, et transmet le tout au module de classification. Après dédoublonnage, 18 items uniques restent ; le module de priorisation en retient 4 comme "signal fort" — dont l'annonce d'une mise à jour majeure d'un outil no-code concurrent, remontée à la fois par Perplexity (synthèse citant le blog officiel) et par le flux RSS du même blog, donc fusionnée en un seul item plutôt que dupliquée.</p>

<p>Le message Slack envoyé à 7h03 tient en un écran : 4 signaux forts avec lien source, 6 mentions secondaires en une ligne chacune, et un lien vers la base Notion complète pour qui veut creuser. Sans ce pipeline, la même information — la mise à jour de l'outil concurrent — serait probablement arrivée trois jours plus tard via une newsletter hebdomadaire, ou aurait été noyée dans les 60 items RSS bruts jamais triés faute de temps.</p>

<div class="pullquote">
"Le vrai gain n'est pas de lire plus vite — c'est de ne plus dépendre du hasard d'ouvrir la bonne newsletter le bon jour pour apprendre une information qui compte."
</div>

<p>C'est cette combinaison — recherche programmée, couche RSS complémentaire, dédoublonnage, hiérarchie — qui distingue une veille utile d'un simple agrégateur de plus. Automatiser la collecte ne sert à rien si le volume reste identique en sortie : le but est de réduire le nombre d'items à lire, pas de les déplacer d'une boîte mail vers un canal Slack.</p>

<hr class="sep"/>

<h2 id="limites">Ce que ce pipeline ne résout pas encore</h2>

<p>Avant de construire quoi que ce soit, il faut savoir où ce montage montre ses limites — pas après avoir raté une annonce importante en pensant le pipeline infaillible.</p>

<p>Perplexity reste, malgré ses citations, un outil qui peut se tromper : les limitations documentées incluent une variance dans la qualité des citations et un risque de surconfiance quand le web contient peu de sources fraîches sur un sujet pointu — les citations réduisent le risque d'hallucination sans l'éliminer complètement. Sur un sujet très récent ou très spécialisé, la synthèse peut sembler complète alors qu'elle repose sur deux ou trois sources seulement. Côté Make, le module Watch RSS Feed a ses propres angles morts documentés sur le forum Make Community : certains flux renvoient des articles obsolètes plutôt que les plus récents, l'option "depuis maintenant" retourne parfois un résultat vide sans message d'erreur, et un seul flux RSS peut être branché par instance de module — surveiller huit sources demande huit modules ou un routeur, pas une case à cocher.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Laisser une Scheduled Task Perplexity tourner sans jamais relire le prompt :</strong> un prompt de veille qui ne précise pas le contexte métier dérive vers des résultats génériques au bout de quelques semaines — à revoir tous les deux ou trois mois.</li>
<li>❌ <strong>Faire confiance à un résumé sans vérifier la source citée :</strong> une citation qui pointe vers un article qui reformule lui-même une rumeur non confirmée reste une rumeur, quel que soit le nombre de fois où l'IA la reformule.</li>
<li>❌ <strong>Multiplier les modules RSS sans plafond de crédits Make :</strong> un scénario qui interroge Perplexity et plusieurs flux RSS à chaque exécution peut consommer des crédits plus vite que prévu — fixer une alerte de consommation avant de lancer le pipeline en continu.</li>
<li>❌ <strong>Ne jamais purger la base Notion de veille :</strong> une base qui accumule des mois d'items sans archivage ni suppression devient elle-même une nouvelle source d'infobésité, exactement le problème que le pipeline devait résoudre.</li>
</ul>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Fil Make Community — module RSS et articles obsolètes</strong> · identifié en recherche croisée, 2026</div>
</div>
<div class="reddit-body">Sur le forum officiel Make Community, plusieurs utilisateurs signalent que le module "Watch RSS Feed Items" retourne parfois des articles déjà anciens plutôt que les plus récents publiés sur un flux, ou ne remonte tout simplement aucune donnée sans message d'erreur explicite — obligeant à tester manuellement l'ordre de tri et la fenêtre temporelle du flux avant de faire confiance au scénario en production.</div>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Synthèse AI CERTs News — plaintes d'utilisateurs Perplexity sur les quotas</strong> · citant des fils communautaires r/Perplexity, 2026 (accès direct à reddit.com bloqué par le proxy réseau de cet environnement, synthèse croisée via WebSearch)</div>
</div>
<div class="reddit-body">Des utilisateurs rapportent avoir découvert des restrictions d'usage non annoncées par email — un message affichant "jusqu'à 20 par mois" sans avertissement préalable, et de nouvelles bannières de "limite hebdomadaire" apparues sur les envois de fichiers, orientant vers le plan Max. Plusieurs fils ont accumulé des centaines d'upvotes en quelques heures, avec des reproches sur des promesses de plan perçues comme rompues sans préavis.</div>
</div>

<p>Ces deux limites se répondent en miroir : un pipeline Make mal calibré tombe sur des flux RSS silencieusement vides, tandis qu'un usage intensif de Perplexity peut se heurter à des quotas resserrés sans préavis clair — la fiabilité ne s'acquiert dans aucun des deux cas par défaut, elle se construit avec des tests réguliers et une marge de sécurité sur les volumes.</p>

<hr class="sep"/>

<h2 id="comparatif">Make + Perplexity vs Feedly seul vs Google Alerts vs newsletters humaines</h2>

<p>Construire ce pipeline n'est pas la seule route vers une veille technologique tenable. Trois alternatives coexistent, avec un compromis différent entre effort de mise en place et qualité du tri.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Make + Perplexity</th><th>Feedly seul</th><th>Google Alerts</th><th>Newsletters humaines</th></tr></thead>
<tbody>
<tr><td>Rôle</td><td>Pipeline sur-mesure — recherche programmée, dédoublonnage, priorisation IA</td><td>Agrégateur RSS avec IA Feeds pour filtrer par thème</td><td>Alertes mots-clés basées sur l'indexation Google</td><td>Curation humaine, envoyée à fréquence fixe par un tiers</td></tr>
<tr><td>Priorisation par contexte perso</td><td>Oui, via prompt IA personnalisé</td><td>Partielle, via mots-clés et thèmes Leo AI</td><td>Non, filtrage par mot-clé uniquement</td><td>Non, reflète les intérêts de l'auteur de la newsletter</td></tr>
<tr><td>Fraîcheur</td><td>Temps réel via l'API Perplexity + RSS</td><td>Quasi temps réel sur les flux suivis</td><td>Variable, dépend de l'indexation Google</td><td>Décalage de plusieurs jours à une semaine</td></tr>
<tr><td>Note</td><td>Make 4,6/5 G2 (270+ avis) · Perplexity 4,5/5 G2 (239 avis)</td><td>Non communiquée uniformément sur G2</td><td>Service gratuit, pas de note commerciale</td><td>Variable selon la newsletter suivie</td></tr>
<tr><td>Prix d'entrée</td><td>Gratuit en test (Make Free + Perplexity Free), Pro requis pour l'automatisation complète</td><td>Gratuit, Pro dès 6€/mois annuel</td><td>Gratuit</td><td>Gratuit à quelques dizaines d'euros/an selon la newsletter</td></tr>
<tr><td>Effort de mise en place</td><td>Élevé — pipeline à assembler soi-même</td><td>Faible — abonnements de flux en quelques clics</td><td>Très faible — alerte créée en 2 minutes</td><td>Nul — inscription à une liste existante</td></tr>
</tbody>
</table>

<p>Feedly seul couvre déjà l'essentiel pour qui accepte de trier manuellement son flux : abonnement à des sources en quelques clics, IA Feeds qui filtre par thème dès le plan Pro+, et une interface pensée pour la lecture rapide. Sa limite reste l'absence de priorisation contextuelle profonde — Leo AI filtre par mots-clés et thèmes, mais ne connaît pas l'activité précise de l'utilisateur comme un prompt Perplexity ou Make peut l'intégrer. Google Alerts reste la solution la plus rapide à mettre en place, au prix d'un filtrage dépendant de l'indexation Google — des publications légitimes mais mal référencées n'apparaissent simplement jamais. Les newsletters humaines gardent un avantage réel : un vrai jugement éditorial derrière chaque sélection, avec le défaut inverse d'un délai de plusieurs jours et d'un filtre qui reflète les intérêts de leur auteur, pas les tiens.</p>

<div class="tool-examples">Feedly reste la référence pour la collecte RSS brute multi-sources : <a href="https://feedly.com/" target="_blank" rel="noopener">feedly.com</a> — plan Pro+ à partir de 8,25$/mois (facturation annuelle) avec AI Feeds et Leo AI pour le filtrage thématique, une alternative valable au module RSS de Make pour qui suit plus de 10 sources.</div>

<hr class="sep"/>

<h2 id="cout-reel">Ce que ça coûte vraiment selon ton rythme de veille</h2>

<p>Le calcul dépend de deux choses : combien de sujets sont suivis en parallèle, et à quelle fréquence le pipeline tourne.</p>

<table class="comparison-table">
<thead><tr><th>Rythme de veille</th><th>Make + Perplexity</th><th>Feedly Pro+</th><th>Google Alerts</th><th>Newsletter payante</th></tr></thead>
<tbody>
<tr><td>Veille légère (3-5 sujets, hebdo)</td><td>Gratuit (Make Free + Perplexity Free suffisent en partie, Perplexity Pro recommandé)</td><td>8,25$/mois (annuel)</td><td>Gratuit</td><td>0-15€/mois selon la newsletter</td></tr>
<tr><td>Veille active (5-10 sujets, hebdo à quotidien)</td><td>10,59€/mois (Make Core) + 20$/mois (Perplexity Pro)</td><td>8,25$/mois (annuel)</td><td>Gratuit mais tri manuel lourd</td><td>Cumul de plusieurs abonnements souvent nécessaire</td></tr>
<tr><td>Veille intensive (10+ sujets, plusieurs digests/semaine)</td><td>18,82€/mois (Make Pro) + 20$/mois (Perplexity Pro), coût API Sonar additionnel si volume élevé</td><td>1 600$/mois (Feedly Enterprise Standard)</td><td>Gratuit mais devient ingérable manuellement</td><td>Abonnement veille pro spécialisé, souvent 50€+/mois</td></tr>
</tbody>
</table>

<p>Ces estimations partent d'un scénario Make à 5-8 modules par exécution (appels Perplexity multi-sujets, modules RSS, dédoublonnage, priorisation, diffusion) à environ 1-3 crédits chacun selon la complexité. Le coût marginal par sujet de veille supplémentaire reste, côté Make, relativement faible une fois le pipeline construit — la vraie dépense se situe dans le temps de construction initial et dans l'abonnement Perplexity Pro, incontournable pour débloquer les Scheduled Tasks. Côté Feedly, le calcul est inversé : la mise en place est immédiate, mais le passage à l'Enterprise pour une couverture élargie (réseaux sociaux, dark web, jusqu'à 200 AI Feeds) grimpe directement à plusieurs milliers d'euros par mois — un palier pensé pour des équipes, pas pour une veille personnelle.</p>

<p>Le vrai arbitrage n'est donc pas "Make + Perplexity coûte moins cher que Feedly" dans l'absolu — les deux avoisinent 30 à 40€/mois pour une veille active — mais "le temps de construction et de maintenance du pipeline est-il rentabilisé par le niveau de personnalisation obtenu, comparé à un outil clé en main qui demande zéro configuration mais moins de contexte métier dans le tri". Sur un taux horaire de consultant à 60-80€/h, un pipeline qui prend une demi-journée à construire se rentabilise vite dès que la veille manuelle qu'il remplace dépassait 1h30 par semaine.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui a vraiment besoin de ce pipeline ?</h2>

<p>Ce montage n'est pas nécessaire pour tout le monde. Quelqu'un qui suit occasionnellement l'actualité IA sans enjeu business direct n'a aucun intérêt à construire un scénario Make — une ou deux newsletters de qualité et un compte Feedly gratuit couvrent largement le besoin, pour zéro euro et zéro heure de configuration.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Curieux occasionnel, pas d'enjeu business direct</td><td>Feedly gratuit ou 2-3 newsletters ciblées</td><td>Le temps de construction du pipeline dépasse largement la valeur d'une veille sans conséquence directe sur l'activité</td></tr>
<tr><td>Consultant / freelance IA, 3-8 sujets suivis</td><td>Make + Perplexity Pro</td><td>C'est exactement le point où la priorisation contextuelle par prompt dépasse la valeur d'un tri générique de newsletter ou de Feedly seul</td></tr>
<tr><td>Créateur de contenu qui veut une couverture RSS large sans construction technique</td><td>Feedly Pro+ (AI Feeds, Leo AI)</td><td>Filtrage thématique déjà intégré, aucune configuration Make nécessaire</td></tr>
<tr><td>Équipe qui doit surveiller réseaux sociaux et sources non-RSS</td><td>Feedly Enterprise ou un service de veille dédié</td><td>Couverture multi-canal (réseaux sociaux, dark web) que ni Make+Perplexity ni Feedly Pro ne couvrent nativement</td></tr>
<tr><td>Agence qui pilote la veille de plusieurs clients aux besoins distincts</td><td>Make + Perplexity avec un scénario par client</td><td>Le prompt de priorisation se personnalise par client sans multiplier les abonnements newsletter</td></tr>
</tbody>
</table>

<p>La question qui tranche vraiment n'est pas "quel outil est le meilleur" mais "est-ce que le temps gagné à ne plus trier 60 items par semaine compense le temps investi à construire et entretenir le prompt qui fait ce tri à ta place". Sans enjeu business précis derrière la veille, la réponse penche vers un outil clé en main. Avec un contexte métier qui change vite et une activité qui dépend de rester informé avant les autres, le calcul bascule vite en faveur du pipeline sur-mesure.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Les Scheduled Tasks de Perplexity suffisent-elles seules pour une veille technologique ?</h3>
<p>Pour un seul sujet suivi, oui : une tâche planifiée dans un Space envoie une synthèse récurrente sans intervention. La limite apparaît dès que plusieurs sujets sont suivis en parallèle — chaque tâche reste isolée dans son Space, sans dédoublonnage ni hiérarchie commune entre elles, ce qui recrée un fil de plus à consulter plutôt qu'un digest unique.</p>
</div>

<div class="faq-item">
<h3>Make peut-il appeler l'API Perplexity directement ?</h3>
<p>Oui, via l'app Perplexity AI native de Make ou un module HTTP générique pointant vers l'API Sonar avec une clé API générée depuis le compte Perplexity Pro. La connexion se configure comme n'importe quel autre module Make, en collant la clé API dans le champ dédié.</p>
</div>

<div class="faq-item">
<h3>Combien coûte ce pipeline pour une veille active sur 8 sujets ?</h3>
<p>Généralement Make Core (10,59€/mois) plus Perplexity Pro (20$/mois), soit environ 30€/mois hors coût de construction initiale — comparable à un abonnement Feedly Pro+ combiné à quelques newsletters payantes, mais avec un tri personnalisé par prompt plutôt que générique.</p>
</div>

<div class="faq-item">
<h3>Faut-il des compétences techniques pour construire ce pipeline ?</h3>
<p>Aucun code n'est nécessaire, mais comprendre la logique d'une clé API et savoir écrire un prompt de priorisation précis facilite nettement la mise en place. Une personne sans appétence technique gagnera probablement plus de temps avec Feedly Pro+ et ses AI Feeds préconfigurés.</p>
</div>

<div class="faq-item">
<h3>Feedly reste-t-il utile si on construit ce pipeline Make + Perplexity ?</h3>
<p>Oui, en complément plutôt qu'en remplacement : Feedly capte des annonces trop récentes ou trop nichées pour apparaître dans une synthèse Perplexity, qui dépend de ce que le web a déjà indexé. Le pipeline le plus complet fait transiter les deux sources dans la même étape de dédoublonnage plutôt que de choisir l'une contre l'autre.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Les Scheduled Tasks de Perplexity suffisent-elles seules pour une veille technologique ?", "acceptedAnswer": {"@type": "Answer", "text": "Pour un seul sujet suivi, oui. La limite apparaît dès que plusieurs sujets sont suivis en parallèle : chaque tâche reste isolée dans son Space, sans dédoublonnage ni hiérarchie commune entre elles."}},
{"@type": "Question", "name": "Make peut-il appeler l'API Perplexity directement ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, via l'app Perplexity AI native de Make ou un module HTTP générique pointant vers l'API Sonar avec une clé API générée depuis le compte Perplexity Pro."}},
{"@type": "Question", "name": "Combien coûte ce pipeline pour une veille active sur 8 sujets ?", "acceptedAnswer": {"@type": "Answer", "text": "Généralement Make Core à 10,59 euros par mois plus Perplexity Pro à 20 dollars par mois, soit environ 30 euros par mois hors coût de construction initiale."}},
{"@type": "Question", "name": "Faut-il des compétences techniques pour construire ce pipeline ?", "acceptedAnswer": {"@type": "Answer", "text": "Aucun code n'est nécessaire, mais comprendre la logique d'une clé API et savoir écrire un prompt de priorisation précis facilite nettement la mise en place."}},
{"@type": "Question", "name": "Feedly reste-t-il utile si on construit ce pipeline Make + Perplexity ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, en complément : Feedly capte des annonces trop récentes ou trop nichées pour apparaître dans une synthèse Perplexity, qui dépend de ce que le web a déjà indexé."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/perplexity-ai-2026-vs-google-chatgpt-recherche-pro/">Perplexity vs Google et ChatGPT : quel moteur IA (2026) ?</a> — pour approfondir les plans, le Deep Research et les limites de Perplexity au-delà de son usage en veille automatisée.</li>
<li><a href="/blog/automatiser-veille-concurrentielle-make-chatgpt/">Automatiser sa veille concurrentielle avec l'IA (Make, ChatGPT, prix)</a> — le même principe de pipeline Make appliqué à la surveillance de concurrents précis plutôt qu'aux tendances technologiques générales.</li>
<li><a href="/blog/poster-automatiquement-linkedin-rss-ia-make-tutoriel/">Make pour LinkedIn : automatiser ses publications avec l'IA (prix)</a> — la même logique de module RSS dans Make, appliquée à la distribution de contenu plutôt qu'à la collecte de veille.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — pour aller plus loin sur la question de la validation humaine avant qu'un scénario Make ne priorise seul une information.</li>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n (2026) : lequel choisir pour automatiser ?</a> — pour comparer Make à l'alternative auto-hébergée si le volume de sujets suivis et d'appels API devient important.</li>
<li><a href="/blog/analyser-sentiment-avis-clients-make-2026/">Analyser le sentiment de ses avis clients avec Make (2026)</a> — un autre pipeline Make de collecte et priorisation IA, appliqué aux avis clients plutôt qu'à la veille technologique.</li>
<li><a href="/blog/automatiser-newsletter-make-2026/">Automatiser sa newsletter avec Make (2026)</a> — le même principe de collecte multi-source, cette fois pour rédiger le brouillon d'une newsletter destinée à une audience plutôt qu'une veille personnelle.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Perplexity Scheduled Tasks automatise la recherche récurrente sur un sujet, mais chaque tâche reste isolée dans son Space, sans dédoublonnage entre sujets ni avec les flux RSS existants. Make comble ce manque en orchestrant plusieurs appels Perplexity et sources RSS (Feedly ou flux directs) dans un pipeline unique qui priorise avant de diffuser. Comptez environ 30€/mois (Make Core + Perplexity Pro) pour une veille active sur 5 à 10 sujets, contre un abonnement Feedly Pro+ à 8,25$/mois pour une couverture RSS large sans personnalisation contextuelle poussée — le calcul bascule vers le pipeline sur-mesure dès qu'un vrai enjeu business dépend de rester informé avant les autres.</p>
</div>
</footer>

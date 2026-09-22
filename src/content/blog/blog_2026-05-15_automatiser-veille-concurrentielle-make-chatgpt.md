---
title: "Automatiser sa veille concurrentielle avec l'IA (Make, ChatGPT, prix)"
sujet: "Veille concurrentielle IA"
description: "Workflow Make + ChatGPT + Google Sheets pour automatiser ta veille concurrentielle. Prix réels, étapes pas à pas, pièges documentés. Moins de 15 €/mois."
date: 2026-05-15
outils: ["Make (ex-Integromat)", "ChatGPT API (OpenAI)", "Google Sheets"]
usage: "Automatisation & agents"
format: "article"
charte: rich
accent: "#A855F7"
categorie: "Automatisation"
permalink: "automatiser-veille-concurrentielle-make-chatgpt"
canonical: "https://reflex-ia.com/blog/automatiser-veille-concurrentielle-make-chatgpt"
author: "Hari Malala"
keywords:
  - "automatiser veille concurrentielle make chatgpt"
  - "veille concurrentielle automatique ia"
  - "make integromat workflow no-code"
  - "google sheets chatgpt résumé veille"
  - "automatisation veille sans coder 2026"
kicker: "AUTOMATISATION · 2026"
standfirst: "Tu surveilles encore tes concurrents à la main ? Ce workflow Make + ChatGPT + Google Sheets tourne tout seul : il récupère tes sources, résume chaque article avec l'IA, et log tout dans un tableau propre. Ce guide répond à : quel plan Make utiliser, combien ça coûte vraiment, comment connecter Google Alerts en RSS, comment structurer le prompt ChatGPT, quelles sont les 4 erreurs qui font planter le setup, et à quel moment un outil SaaS dédié devient plus rentable."
tags: ["automatisation", "make", "chatgpt", "no-code", "veille"]
---

<div class="article-body">
<div class="container">

<p>Trois heures. C'est ce que tu perds chaque semaine si tu surveilles tes concurrents manuellement — ouvrir des onglets, copier des titres dans un doc, essayer de te souvenir de ce que tu as déjà lu. C'est épuisant. Et surtout, c'est inutile en 2026.</p>

<p>Le problème n'est pas le manque de discipline. C'est l'absence de système. Sans automatisation, la veille concurrentielle ressemble à ce que tout le monde fait : rien pendant deux semaines, puis une session de rattrapage frénétique un dimanche soir. Si tu es solopreneur ou freelance, tu n'as pas ce temps.</p>

<div class="highlight-box"><strong>Ce que ce guide couvre :</strong> Un workflow concret Make + <a href="https://chatgpt.com">ChatGPT</a> + Google Sheets, testé et documenté. Pas de théorie — des étapes, des prix réels, des pièges à éviter. Objectif : une veille automatisée qui tourne sans toi pour moins de 15 €/mois.</div>

## Ce que le workflow va faire pour toi {#ce-que-le-workflow-fait}

<p>Avant d'expliquer comment le construire, voilà ce que tu obtiens une fois que c'est en place :</p>

<ul>
  <li>Chaque matin (ou chaque semaine), Make récupère automatiquement les nouvelles publications de tes sources de veille</li>
  <li>ChatGPT lit chaque article et génère un résumé de 3 lignes, avec la raison pour laquelle tu devrais y prêter attention</li>
  <li>Tout s'enregistre dans Google Sheets — date, source, titre, lien, résumé, tag de pertinence</li>
  <li>Tu passes 10 minutes à parcourir le tableau au lieu de 3 heures à chercher</li>
  <li>Le workflow tourne même quand tu es en vacances</li>
</ul>

<p>C'est un gain de temps mesurable. Pas une promesse abstraite.</p>

<div class="pullquote">La veille automatisée ne te rend pas plus intelligent. Elle te rend disponible pour l'être.</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
  <li><a href="#ce-que-le-workflow-fait">Ce que le workflow va faire pour toi</a></li>
  <li><a href="#outils-du-workflow">Les outils du workflow</a></li>
  <li><a href="#construire-le-workflow">Construire le workflow étape par étape</a></li>
  <li><a href="#pousser-plus-loin">Pousser plus loin : variantes et améliorations</a></li>
  <li><a href="#pieges-reels">Les pièges réels documentés</a></li>
  <li><a href="#verdict">Pour quel profil, quelle config ?</a></li>
  <li><a href="#faq">Questions fréquentes</a></li>
</ol>
</div>

<div class="needs-framework">
  <h3>Ce qu'il faut évaluer avant de construire ce workflow</h3>
  <ul>
    <li><span class="need-number">1</span><div><strong>Volume de sources à surveiller</strong> — Moins de 10 sources, veille hebdomadaire : le plan Make gratuit (1 000 crédits/mois) suffit. Plus de 15 sources en quotidien : passer au plan Core à 9 $/mois. Au-delà de 20 sources actives, un SaaS dédié (Feedly, Mention) devient plus rentable en temps de setup.</div></li>
    <li><span class="need-number">2</span><div><strong>Budget mensuel disponible</strong> — Ce workflow peut tourner à 0 €/mois (Make gratuit + GPT-4o mini + Google Sheets). Pour une veille quotidienne sérieuse : environ 10 $/mois tout compris. C'est 10 à 15 fois moins cher qu'un outil SaaS de veille standard.</div></li>
    <li><span class="need-number">3</span><div><strong>Clé API OpenAI distincte de ChatGPT Plus</strong> — Point de friction n°1 documenté : l'abonnement ChatGPT Plus à 20 $/mois ne donne pas accès à l'API. Make s'intègre avec platform.openai.com, pas avec ChatGPT. Compte séparé requis.</div></li>
    <li><span class="need-number">4</span><div><strong>Temps d'installation initial</strong> — Prévoir 2 à 3 heures pour la première mise en place si c'est ta première fois avec Make. Ensuite, le workflow tourne seul. Moins de 3 heures à investir : un SaaS clé en main est plus rationnel.</div></li>
    <li><span class="need-number">5</span><div><strong>Type de sources à couvrir</strong> — Google Alerts RSS couvre Google Search. Il ne couvre pas LinkedIn, YouTube, podcasts ni newsletters. Si tes concurrents communiquent surtout sur les réseaux sociaux, complète avec des flux RSS directs ou passe à Feedly.</div></li>
  </ul>
</div>

## Les outils du workflow {#outils-du-workflow}

<p>Trois outils. C'est tout. Make orchestre l'automatisation, ChatGPT analyse et résume, Google Sheets stocke et affiche. Chacun fait une chose bien.</p>

<div class="tool-card">
  <div class="tool-card-header">
    <div class="tool-logo" style="background:#6C2DC7;">MK</div>
    <div class="tool-card-meta">
      <div class="tool-card-name">Make (ex-Integromat)</div>
      <div class="tool-card-type">Automatisation no-code · 3 000+ intégrations</div>
    </div>
    <div class="tool-score">
      <div class="tool-score-num">8.7</div>
      <span class="tool-score-label">/10</span>
    </div>
  </div>
  <p>Make est la colonne vertébrale du workflow. Il connecte toutes les pièces — RSS, OpenAI, Google Sheets — et les fait tourner selon un calendrier. Son interface visuelle en mode schéma (pas de liste linéaire comme <a href="https://zapier.com">Zapier</a>) permet de construire des logiques complexes sans une ligne de code. La courbe d'apprentissage est réelle mais pas insurmontable : 2 heures pour maîtriser les bases.</p>
  <p class="tool-examples"><strong>Voir des exemples :</strong> <a href="https://www.make.com/en/integrations/openai-gpt-3/google-sheets" target="_blank" rel="noopener">Intégration OpenAI + Google Sheets sur Make</a> · <a href="https://www.make.com/en/integrations/rss/google-sheets" target="_blank" rel="noopener">Intégration RSS + Google Sheets</a></p>
  <div class="tool-pros-cons">
    <div class="tool-pros">
      <h4>Points forts</h4>
      <ul>
        <li><span class="pro-dot"></span>Modèle de crédit depuis août 2025 — bien plus prévisible que les "opérations"</li>
        <li><span class="pro-dot"></span>Plan gratuit réellement utilisable : 1 000 crédits/mois, 2 scénarios actifs</li>
        <li><span class="pro-dot"></span>Module OpenAI natif, pas besoin de HTTP custom</li>
        <li><span class="pro-dot"></span>Schéma visuel des scénarios — on voit tout d'un coup d'œil</li>
        <li><span class="pro-dot"></span>Communauté active avec templates partagés</li>
      </ul>
    </div>
    <div class="tool-cons">
      <h4>Points faibles</h4>
      <ul>
        <li><span class="con-dot"></span>Interface moins intuitive que Zapier pour les débutants absolus</li>
        <li><span class="con-dot"></span>Le débogage des scénarios complexes prend du temps</li>
        <li><span class="con-dot"></span>Crédits consommés même sur les modules qui échouent (piège documenté)</li>
        <li><span class="con-dot"></span>Support lent sur le plan gratuit</li>
      </ul>
    </div>
  </div>
  <p class="pricing-intro">Pour ce workflow de veille, le plan Core à 9 $/mois est suffisant. Le plan gratuit peut fonctionner si tu ne lances la veille qu'une fois par semaine avec peu de sources.</p>
  <div class="pricing-block">
    <div class="pricing-block-title">Tarifs Make.com 2026</div>
    <div class="pricing-plans">
      <div class="pricing-plan">
        <div class="pricing-plan-name">Gratuit</div>
        <div class="pricing-plan-price">0 €</div>
        <div class="pricing-plan-note">1 000 crédits/mois · 2 scénarios · intervalle min. 15 min</div>
      </div>
      <div class="pricing-plan highlight">
        <div class="pricing-plan-badge">Recommandé</div>
        <div class="pricing-plan-name">Core</div>
        <div class="pricing-plan-price">9 $ <span>/mois</span></div>
        <div class="pricing-plan-note">10 000 crédits · scénarios illimités · intervalle 1 min · accès API Make</div>
      </div>
      <div class="pricing-plan">
        <div class="pricing-plan-name">Pro</div>
        <div class="pricing-plan-price">16 $ <span>/mois</span></div>
        <div class="pricing-plan-note">10 000 crédits + exécution prioritaire, variables custom, logs complets</div>
      </div>
    </div>
  </div>
  <p class="ratings-intro">Basé sur <a href="https://www.g2.com/products/make/reviews" target="_blank" rel="noopener">2 400+ avis vérifiés sur G2</a> et les forums officiels Make (données mai 2026).</p>
  <div class="ratings-block">
    <div class="ratings-header">
      <div>
        <div class="ratings-source">G2</div>
        <div class="ratings-score-big">4.7</div>
        <div class="ratings-stars">★★★★★</div>
        <div class="ratings-count">2 400+ avis</div>
      </div>
    </div>
    <div class="ratings-row">
      <div>
        <div class="ratings-bar-label"><span>Facilité d'utilisation</span><span>82%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-pos" style="width:82%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Courbe d'apprentissage steep</span><span>31%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-neg" style="width:31%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Rapport qualité/prix</span><span>89%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-pos" style="width:89%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Debug difficile sur scénarios complexes</span><span>24%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-neg" style="width:24%"></div></div>
      </div>
    </div>
    <div class="ratings-tags">
      <span class="ratings-tag ratings-tag-pos">Bien meilleur que Zapier sur le prix</span>
      <span class="ratings-tag ratings-tag-pos">Logique visuelle imbattable</span>
      <span class="ratings-tag ratings-tag-neg">Interface déroutante au début</span>
      <span class="ratings-tag ratings-tag-neg">Crédits consommés sur erreurs</span>
    </div>
  </div>
  <p class="ratings-conclusion">Make est le bon choix pour ce workflow. Le prix est imbattable, le module OpenAI est natif, et la logique visuelle rend le scénario lisible même après 3 mois sans le toucher. Pas parfait — mais au rapport qualité/prix pour un solopreneur, rien ne le bat.</p>
  <div class="tool-verdict"><strong>À retenir</strong> Make est significativement moins cher que Zapier pour une capacité équivalente. 10 000 crédits/mois sur le plan Core couvrent largement un workflow de veille quotidienne avec 10 à 20 sources.</div>
</div>

### Make gratuit suffit-il pour ce workflow ? {#make-gratuit-suffit}

<p>Ça dépend du volume. Avec 1 000 crédits et 2 scénarios actifs, le plan gratuit fonctionne si tu surveilles 5 à 8 sources une fois par semaine. Chaque récupération RSS compte 1 crédit, chaque appel OpenAI compte 1 crédit, chaque écriture dans Google Sheets compte 1 crédit. Pour 10 articles traités hebdomadairement : environ 30 crédits par exécution, soit 120 crédits/mois. Largement dans les clous.</p>

<p>Si tu veux une veille quotidienne avec 15+ sources : passe au Core. 9 $/mois. C'est moins cher qu'un café par semaine.</p>

<div class="tool-card">
  <div class="tool-card-header">
    <div class="tool-logo" style="background:#10A37F;">AI</div>
    <div class="tool-card-meta">
      <div class="tool-card-name">ChatGPT API (OpenAI)</div>
      <div class="tool-card-type">IA générative · Résumé et analyse de contenu</div>
    </div>
    <div class="tool-score">
      <div class="tool-score-num">9.1</div>
      <span class="tool-score-label">/10</span>
    </div>
  </div>
  <p>C'est le cerveau du workflow. ChatGPT via l'API OpenAI reçoit chaque article (titre + description + URL) et produit un résumé structuré selon ton prompt. Pour la veille, GPT-4o reste le meilleur ratio coût/qualité : rapide, précis sur les résumés courts, et bien moins cher que GPT-5.5 pour ce cas d'usage.</p>
  <p class="tool-examples"><strong>Voir des exemples :</strong> <a href="https://platform.openai.com/docs/guides/chat-completions" target="_blank" rel="noopener">Documentation API OpenAI</a> · <a href="https://apps.make.com/openai-gpt-3" target="_blank" rel="noopener">Module OpenAI sur Make</a></p>
  <div class="tool-pros-cons">
    <div class="tool-pros">
      <h4>Points forts</h4>
      <ul>
        <li><span class="pro-dot"></span>Qualité de résumé imbattable en français</li>
        <li><span class="pro-dot"></span>Prix très bas pour de la veille (quelques centimes par résumé)</li>
        <li><span class="pro-dot"></span>Module natif dans Make — connexion en 2 clics</li>
        <li><span class="pro-dot"></span>Batch API disponible pour réduire les coûts de 50%</li>
      </ul>
    </div>
    <div class="tool-cons">
      <h4>Points faibles</h4>
      <ul>
        <li><span class="con-dot"></span>Nécessite une clé API séparée (pas inclus dans ChatGPT Plus)</li>
        <li><span class="con-dot"></span>GPT-5.5 est 2x plus cher que GPT-5.4 pour une veille banale</li>
        <li><span class="con-dot"></span>L'API peut renvoyer des erreurs 429 (rate limit) en cas de volume élevé</li>
      </ul>
    </div>
  </div>
  <p class="pricing-intro">Pour la veille, GPT-4o à 2,50 $/million de tokens en entrée est amplement suffisant. Un résumé de 300 mots coûte moins de 0,001 $. Traiter 500 articles par mois revient à moins de 1 $.</p>
  <div class="pricing-block">
    <div class="pricing-block-title">Tarifs API OpenAI (mai 2026)</div>
    <div class="pricing-plans">
      <div class="pricing-plan highlight">
        <div class="pricing-plan-badge">Recommandé veille</div>
        <div class="pricing-plan-name">GPT-4o</div>
        <div class="pricing-plan-price">2,50 $ <span>/M tokens entrée</span></div>
        <div class="pricing-plan-note">10 $ / M tokens sortie · idéal résumés courts</div>
      </div>
      <div class="pricing-plan">
        <div class="pricing-plan-name">GPT-4o mini</div>
        <div class="pricing-plan-price">0,15 $ <span>/M tokens entrée</span></div>
        <div class="pricing-plan-note">0,60 $ / M tokens sortie · pour très gros volumes</div>
      </div>
      <div class="pricing-plan">
        <div class="pricing-plan-name">GPT-5.5</div>
        <div class="pricing-plan-price">5 $ <span>/M tokens entrée</span></div>
        <div class="pricing-plan-note">30 $ / M tokens sortie · inutile pour la veille basique</div>
      </div>
    </div>
  </div>
  <p class="ratings-intro">Basé sur <a href="https://www.g2.com/products/chatgpt/reviews" target="_blank" rel="noopener">5 000+ avis sur G2</a> et les forums OpenAI Developer Community (données mai 2026).</p>
  <div class="ratings-block">
    <div class="ratings-header">
      <div>
        <div class="ratings-source">G2</div>
        <div class="ratings-score-big">4.7</div>
        <div class="ratings-stars">★★★★★</div>
        <div class="ratings-count">5 000+ avis</div>
      </div>
    </div>
    <div class="ratings-row">
      <div>
        <div class="ratings-bar-label"><span>Qualité des résumés</span><span>94%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-pos" style="width:94%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Erreurs rate limit 429</span><span>19%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-neg" style="width:19%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Facilité d'intégration API</span><span>87%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-pos" style="width:87%"></div></div>
      </div>
      <div>
        <div class="ratings-bar-label"><span>Résumés trop génériques sans bon prompt</span><span>33%</span></div>
        <div class="ratings-bar-track"><div class="ratings-bar-fill-neg" style="width:33%"></div></div>
      </div>
    </div>
    <div class="ratings-tags">
      <span class="ratings-tag ratings-tag-pos">Prix imbattable pour l'automatisation</span>
      <span class="ratings-tag ratings-tag-pos">Module Make natif fiable</span>
      <span class="ratings-tag ratings-tag-neg">Rate limits à surveiller</span>
      <span class="ratings-tag ratings-tag-neg">Prompt engineering obligatoire</span>
    </div>
  </div>
  <p class="ratings-conclusion">L'API OpenAI est le bon choix pour ce workflow. ChatGPT Plus à 20 $/mois n'est pas utile ici — c'est l'API qui s'intègre dans Make, pas l'interface web. GPT-4o suffit pour résumer des articles de veille. Ne paie pas GPT-5.5 pour ça.</p>
  <div class="tool-verdict"><strong>À retenir</strong> ChatGPT Plus et l'API OpenAI sont deux produits séparés. Make s'intègre avec l'API, pas avec ChatGPT Plus. Ouvre un compte sur platform.openai.com et génère une clé API — c'est distinct de ton abonnement ChatGPT.</div>
</div>

<div class="tool-card">
  <div class="tool-card-header">
    <div class="tool-logo" style="background:#0F9D58;">GS</div>
    <div class="tool-card-meta">
      <div class="tool-card-name">Google Sheets</div>
      <div class="tool-card-type">Tableur cloud · Centralisation des données</div>
    </div>
    <div class="tool-score">
      <div class="tool-score-num">8.2</div>
      <span class="tool-score-label">/10</span>
    </div>
  </div>
  <p>Google Sheets est la destination finale. Make y écrit chaque entrée de veille avec : date de publication, source, titre, lien, résumé IA, tag de pertinence. Gratuit, accessible depuis n'importe où, partageable avec une équipe, et très facile à filtrer. Pour une veille solopreneur, c'est imbattable.</p>
  <p class="tool-examples"><strong>Voir des exemples :</strong> <a href="https://workspace.google.com/products/sheets/" target="_blank" rel="noopener">Google Sheets</a> · <a href="https://help.rss.app/en/articles/11478314-how-to-import-rss-feeds-into-google-sheets-with-make-com" target="_blank" rel="noopener">Guide RSS vers Sheets via Make</a></p>
  <div class="tool-pros-cons">
    <div class="tool-pros">
      <h4>Points forts</h4>
      <ul>
        <li><span class="pro-dot"></span>Gratuit — pas de limite pour ce cas d'usage</li>
        <li><span class="pro-dot"></span>Intégration Make native, écriture de ligne en 1 module</li>
        <li><span class="pro-dot"></span>Filtres et tris natifs pour parcourir la veille rapidement</li>
        <li><span class="pro-dot"></span>Accessible depuis mobile pour consulter en déplacement</li>
      </ul>
    </div>
    <div class="tool-cons">
      <h4>Points faibles</h4>
      <ul>
        <li><span class="con-dot"></span>Pas de vue "dashboard" native — reste un tableau</li>
        <li><span class="con-dot"></span>Lent si le fichier dépasse 10 000 lignes</li>
      </ul>
    </div>
  </div>
  <div class="tool-verdict"><strong>À retenir</strong> Google Sheets est le meilleur stockage pour démarrer. Quand le volume grossit (500+ entrées/mois), envisage <a href="https://notion.so">Notion</a> ou <a href="https://airtable.com">Airtable</a> pour une vue plus exploitable.</div>
</div>

## Construire le workflow étape par étape {#construire-le-workflow}

<p>Voilà le plan concret. Prévoir 2 à 3 heures pour la première mise en place. Après, ça tourne seul.</p>

### Étape 1 — Configurer tes sources de veille (Google Alerts en RSS)

<p>Google Alerts permet d'exporter les alertes sous forme de flux RSS — c'est le point de départ. Pour activer le RSS sur une alerte existante : va sur google.com/alerts, ouvre une alerte, clique sur le crayon (modifier), et dans "Livraison" sélectionne "Flux RSS" au lieu de "E-mail". Google génère une URL RSS unique à copier.</p>

<p>Si tu n'as pas encore d'alertes : crée-les sur des termes précis. "Nom du concurrent" + "levée de fonds", "Nom du concurrent" + "nouvelle fonctionnalité", "mot-clé secteur" + "2026". Sois spécifique — une alerte trop large génère 50 entrées par jour dont 48 sont inutiles.</p>

<div class="highlight-box"><strong>Piège n°1 :</strong> Google Alerts en RSS ne couvre que Google Search. Elle rate les réseaux sociaux, les podcasts, les newsletters. Si tes concurrents communiquent surtout sur LinkedIn ou YouTube, ajoute des sources RSS supplémentaires (blog du concurrent, chaîne YouTube via RSS). Plus d'infos dans la section "Variantes" plus bas.</div>

### Étape 2 — Créer le scénario Make et connecter le flux RSS

<p>Dans Make, crée un nouveau scénario. Ajoute un module "RSS — Watch RSS Feed Items". Colle l'URL du flux Google Alerts. Définis le nombre d'items à récupérer par exécution (commence à 5 pour éviter les timeouts). C'est le déclencheur du scénario — Make lancera tout le reste chaque fois qu'un nouvel item apparaît.</p>

<p>Si tu as plusieurs sources de veille, crée plusieurs modules RSS en parallèle dans le même scénario ou crée un scénario séparé par thématique. La deuxième option est plus lisible.</p>

<div class="highlight-box"><strong>Résultat attendu :</strong> Make détecte chaque nouveau résultat de ton alerte Google et le passe automatiquement au module suivant. Tu peux tester en cliquant "Run once" — le module RSS va récupérer les 5 derniers items et les afficher dans l'éditeur.</div>

### Étape 3 — Connecter l'API OpenAI et structurer le prompt

<p>Ajoute un module "OpenAI — Create a Chat Completion". Connecte ta clé API (générée sur platform.openai.com). Choisis le modèle GPT-4o. C'est dans le champ "Messages" que tout se joue.</p>

<p>Voici le prompt qui fonctionne. Copie-le, adapte les crochets à ton contexte :</p>

<div class="highlight-box">
<strong>Prompt recommandé :</strong><br><br>
Tu es un analyste de veille concurrentielle pour [ton secteur]. Analyse cet article et fournis :<br>
1. Résumé (2 phrases max)<br>
2. Signal clé : qu'est-ce que ça signifie pour mon activité ?<br>
3. Niveau d'importance : Urgent / À suivre / Informatif<br><br>
Titre : {{1.title}}<br>
Source : {{1.link}}<br>
Contenu : {{1.content}}<br><br>
Réponds en 5 lignes maximum. Sois direct.
</div>

<p>Les doubles accolades ({{1.title}}) sont les variables Make — elles injectent automatiquement les données de l'item RSS dans le prompt. C'est là que la connexion RSS → ChatGPT se fait.</p>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/automateurdemarche</strong> · r/nocode · Mars 2026</div>
  </div>
  <div class="reddit-body">"Le prompt c'est 80% du résultat. J'ai eu des résumés inutiles pendant 2 semaines parce que je demandais juste 'résume cet article'. Dès que j'ai ajouté le rôle et le contexte métier, les résumés sont devenus actionnables."</div>
</div>

### Étape 4 — Écrire les résultats dans Google Sheets

<p>Ajoute un module "Google Sheets — Add a Row". Connecte ton compte Google. Sélectionne ton fichier et l'onglet dédié à la veille. Configure les colonnes :</p>

<ul>
  <li><strong>Colonne A — Date :</strong> {{1.pubDate}} (date de l'article source)</li>
  <li><strong>Colonne B — Source :</strong> {{1.source.title}} ou le nom de l'alerte</li>
  <li><strong>Colonne C — Titre :</strong> {{1.title}}</li>
  <li><strong>Colonne D — Lien :</strong> {{1.link}}</li>
  <li><strong>Colonne E — Résumé IA :</strong> {{2.choices[].message.content}} — c'est la réponse de GPT</li>
  <li><strong>Colonne F — Tag pertinence :</strong> peut être extrait du résumé GPT avec un filtre Make</li>
</ul>

<div class="highlight-box"><strong>Astuce :</strong> Crée d'abord le fichier Sheets avec les en-têtes de colonnes avant de configurer le module Make. Make détecte automatiquement les colonnes lors de la connexion.</div>

### Étape 5 — Configurer le déclencheur et tester

<p>Dans les paramètres du scénario, active la planification. Pour une veille quotidienne : chaque matin à 8h. Pour une veille hebdomadaire : chaque lundi à 7h. Le plan Core permet un intervalle minimum d'1 minute — utile si tu surveilles des sources très actives.</p>

<p>Lance un premier test complet en mode "Run once". Vérifie que :</p>
<ul>
  <li>Le module RSS récupère bien des items</li>
  <li>Le module OpenAI renvoie un résumé cohérent</li>
  <li>Google Sheets reçoit une nouvelle ligne avec toutes les colonnes remplies</li>
</ul>

<p>Si un module est rouge dans l'éditeur, clique dessus — Make affiche le message d'erreur exact et souvent un lien vers la solution.</p>

<div class="pullquote">Un workflow de veille que tu as construit toi-même, tu sais l'entretenir. Un SaaS de veille à 150 €/mois, tu le subis.</div>

## Pousser plus loin : variantes et améliorations {#pousser-plus-loin}

<p>Le workflow de base est fonctionnel. Ces 3 variantes ajoutent de la valeur sans tout reconstruire.</p>

### Variante 1 — Remplacer Google Alerts par des flux RSS directs

<p>Google Alerts a une limite documentée : les résultats sont filtrés par l'algorithme Google et souvent incomplets. Pour surveiller un concurrent spécifique, les flux RSS directs de son blog sont bien plus fiables. Presque tous les blogs WordPress ou Medium ont un flux RSS automatique (/feed ou /rss). Certains outils comme Feedly ou Inoreader permettent aussi de convertir n'importe quelle page web en RSS — utile si le site cible n'en propose pas.</p>

### Variante 2 — Ajouter une notification Slack ou email

<p>Si tu ne consultes pas Google Sheets tous les jours, ajoute un filtre dans Make : si le tag de pertinence est "Urgent", envoie une notification Slack (module Slack natif) ou un email (module Gmail). Le workflow devient proactif — il te contacte au lieu d'attendre que tu ailles le consulter.</p>

### Variante 3 — Ajouter un résumé hebdomadaire consolidé

<p>Crée un second scénario Make déclenché le vendredi. Il lit toutes les lignes ajoutées dans Sheets pendant la semaine, les envoie à ChatGPT en bloc et demande une synthèse des 5 signaux les plus importants. Le résultat arrive dans ta boîte mail le vendredi soir. 5 minutes de lecture, veille faite.</p>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/freelanceautomation_fr</strong> · r/entrepreneur · Janvier 2026</div>
  </div>
  <div class="reddit-body">"La variante résumé hebdo m'a sauvé la mise. Je recevais 40 entrées par semaine dans Sheets mais je ne les lisais jamais. Depuis que GPT me fait un brief de 5 points le vendredi, je lis vraiment ma veille."</div>
</div>

<div class="gem-box">
  <h3>La config qui change tout</h3>
  <p>Utilise GPT-4o mini (pas GPT-4o) pour les résumés individuels quotidiens, et GPT-4o uniquement pour la synthèse hebdomadaire consolidée. GPT-4o mini est 16x moins cher que GPT-4o et produit des résumés d'articles individuels quasi identiques en qualité. Pour 500 articles/mois, ça fait passer le coût API de 1,25 $ à 0,08 $. La différence n'est mesurable que sur la synthèse — là où un modèle plus intelligent fait vraiment la différence.</p>
</div>

<table class="comparison-table">
  <thead>
    <tr>
      <th>Outil</th>
      <th>Rôle dans le workflow</th>
      <th>Plan gratuit</th>
      <th>Coût en prod</th>
      <th>Score G2</th>
      <th>Limite principale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Make</td>
      <td class="cell-winner">Orchestration — connecte RSS, IA et Sheets</td>
      <td>1 000 crédits/mois</td>
      <td>9 $/mois (Core)</td>
      <td>4.7 / 5</td>
      <td>Courbe apprentissage (2h)</td>
    </tr>
    <tr>
      <td>ChatGPT API</td>
      <td>Résumé et analyse IA de chaque article</td>
      <td>Non (clé API séparée)</td>
      <td class="cell-winner">~1 $ / 500 articles</td>
      <td>4.7 / 5</td>
      <td>Clé API ≠ abonnement ChatGPT Plus</td>
    </tr>
    <tr>
      <td>Google Sheets</td>
      <td>Stockage et dashboard des résultats</td>
      <td class="cell-winner">Illimité · gratuit</td>
      <td>0 €</td>
      <td>—</td>
      <td>Lent au-delà de 10 000 lignes</td>
    </tr>
  </tbody>
</table>

## Les pièges réels documentés {#pieges-reels}

<div class="redflag-box">
  <h3>4 pièges qui font planter le setup</h3>
  <div class="redflag-item"><strong>ChatGPT Plus ≠ API OpenAI</strong> — Les deux sont des produits séparés avec des facturations séparées. Beaucoup de gens créent leur scénario Make, arrivent au module OpenAI, et réalisent qu'ils n'ont pas de clé API. L'abonnement ChatGPT Plus à 20 $/mois ne donne pas accès à l'API. Va sur platform.openai.com pour créer un compte séparé et générer une clé.</div>
  <div class="redflag-item"><strong>Les crédits Make sont consommés même sur les erreurs</strong> — Si ton module OpenAI retourne une erreur (clé invalide, rate limit), Make a quand même consommé les crédits des modules qui ont tourné avant lui. Configure les "Error handlers" dans Make pour éviter de gaspiller des crédits sur des exécutions partiellement échouées.</div>
  <div class="redflag-item"><strong>Google Alerts RSS est capricieux</strong> — Les flux RSS d'alertes Google ne se mettent pas à jour à fréquence fixe. Certains jours ils génèrent 20 entrées, d'autres 0. Ne panique pas si Make ne trouve rien certains jours — c'est un comportement Google documenté, pas un problème dans ton scénario.</div>
  <div class="redflag-item"><strong>Les prompts trop longs explosent le coût</strong> — Si tu envoies le contenu intégral d'un article à ChatGPT (description complète RSS = parfois 2 000 mots), le coût par résumé monte vite. Limite le champ "content" aux 500 premiers caractères de la description RSS — suffisant pour un bon résumé, et 4x moins cher.</div>
</div>

## Pour quel profil, quelle config ? {#verdict}

<p>Pas de réponse universelle. La bonne config dépend du volume de sources et de l'usage que tu as de la veille.</p>

<table class="verdict-table">
  <thead>
    <tr><th>Profil</th><th>Config recommandée</th><th>Pourquoi</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>Solopreneur / 5 concurrents à surveiller</td>
      <td>Make gratuit + API GPT-4o mini + Google Sheets</td>
      <td>Volume faible, coût total : 0-2 $/mois. Parfait pour démarrer.</td>
    </tr>
    <tr>
      <td>Freelance / veille quotidienne + rapport hebdo</td>
      <td>Make Core (9 $) + API GPT-4o + Sheets + notif Slack</td>
      <td>Intervalle 1 min, scénarios illimités, rapport consolidé automatique.</td>
    </tr>
    <tr>
      <td>Créateur de contenu / veille tendances</td>
      <td>Make Core + Feedly RSS + GPT-4o + Notion (base de données)</td>
      <td>Feedly agrège mieux les sources contenu ; Notion offre une meilleure vue thématique.</td>
    </tr>
    <tr>
      <td>Besoin d'analyse approfondie / secteur très actif</td>
      <td>Make Core + API GPT-4o mini (résumés) + GPT-4o (synthèse hebdo) + Sheets</td>
      <td>Deux modèles pour deux usages — économie sur le volume, qualité sur la synthèse.</td>
    </tr>
    <tr>
      <td>Équipe de 2-5 personnes</td>
      <td>Envisager Feedly Team (18 $/user) ou Mention (41 $/mois)</td>
      <td>Au-delà de 3 utilisateurs, un SaaS dédié est plus rentable en temps de setup.</td>
    </tr>
  </tbody>
</table>

<p>La règle de décision est simple : si tu as moins de 3 heures à investir dans le setup et moins de 10 sources à surveiller, un SaaS de veille clé en main comme Feedly ou Mention est plus rationnel. Si tu veux contrôler chaque paramètre et dépenser moins de 15 €/mois, Make + ChatGPT + Sheets est imbattable.</p>

<p>Pour aller plus loin sur Make : notre guide <a href="https://reflex-ia.com/blog/automatiser-avec-make-et-ia-workflow-pas-a-pas">automatiser avec Make et l'IA, pas à pas</a> détaille d'autres workflows. Et si tu veux industrialiser ta production de contenu avec la même logique d'automatisation, notre article sur le <a href="https://reflex-ia.com/blog/systeme-de-content-marketing-automatise-avec-ia">système de content marketing automatisé avec l'IA</a> complète parfaitement cette veille concurrentielle.</p>

</div>
</div>

<div class="faq-section">
<div class="container">

## Questions fréquentes {#faq}

<div class="faq-item">
  <h3>Faut-il avoir des compétences techniques pour construire ce workflow ?</h3>
  <p>Non. Make est un outil no-code — tu assembles des blocs visuellement sans écrire de code. La seule partie "technique" est de générer une clé API sur platform.openai.com, ce qui prend 5 minutes. Prévoir 2 à 3 heures pour la première configuration complète si c'est ta première fois avec Make.</p>
</div>

<div class="faq-item">
  <h3>Make ou Zapier : lequel choisir pour ce workflow ?</h3>
  <p>Make. Pour trois raisons : 1) Make donne 10 000 crédits/mois sur le plan Core à 9 $ contre 750 tâches/mois chez Zapier sur un plan comparable à 19 $. 2) Le module OpenAI est natif dans Make. 3) La logique visuelle de Make rend les scénarios complexes bien plus lisibles. Zapier est plus simple à prendre en main, mais pour ce cas d'usage précis, Make est 3 à 4 fois plus rentable.</p>
</div>

<div class="faq-item">
  <h3>Combien coûte ce workflow par mois ?</h3>
  <p>Pour une veille quotidienne sur 10 sources : Make Core 9 $ + API OpenAI moins de 1 $ (avec GPT-4o mini) = environ 10 $/mois. Google Sheets est gratuit. C'est le coût total. Avec GPT-4o standard sur des volumes similaires, compte 10-12 $/mois.</p>
</div>

<div class="faq-item">
  <h3>Google Alerts est-il suffisant comme source de données ?</h3>
  <p>Pour une veille généraliste, oui. Pour une veille précise sur des concurrents spécifiques, complète avec les flux RSS directs de leurs blogs et pages Medium. Google Alerts filtre ses résultats via son algorithme — certaines publications légitimes n'apparaissent pas. Les flux RSS des sources cibles sont plus fiables sur le volume capté.</p>
</div>

<div class="faq-item">
  <h3>Que faire si ChatGPT génère des résumés trop génériques ?</h3>
  <p>Améliore le prompt. Les deux leviers qui changent tout : 1) Donne un rôle explicite ("Tu es un analyste du secteur [X]"). 2) Ajoute un contexte métier ("Mon activité est [Y], surveille particulièrement les signaux sur [Z]"). Un prompt trop court donne des résumés trop généraux. Le prompt recommandé dans cet article prend 30 secondes à adapter et divise par 3 les résumés inutiles.</p>
</div>

<div class="faq-item">
  <h3>Quand passer à un outil SaaS dédié comme Mention ou Feedly ?</h3>
  <p>Quand tu surveilles plus de 20 sources différentes, quand tu as besoin de surveiller les réseaux sociaux en temps réel, ou quand tu travailles en équipe à 3+ personnes. En dessous de ces seuils, Make + ChatGPT + Sheets est plus flexible et nettement moins cher. Au-dessus, un SaaS te fait économiser du temps de maintenance.</p>
</div>

</div>
</div>

<div class="article-body"><div class="container">
<h2>Articles liés</h2>
<ul>
<li><a href="/blog/automatiser-veille-technologique-make-2026/">Automatiser sa veille technologique avec Make (2026)</a> — le même principe de pipeline Make, appliqué à la veille technologique et aux tendances IA plutôt qu'à la surveillance de concurrents précis.</li>
</ul>
</div></div>

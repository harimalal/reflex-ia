---
title: "Lead scoring IA avec HubSpot et Make : prix et tuto (2026)"
sujet: "Lead scoring IA"
description: "Scorer ses leads avec Make et Claude sans payer le scoring natif de HubSpot : scénario, prompt, coût par lead, limites du plan gratuit et vraies alternatives."
permalink: lead-scoring-ia-hubspot-make-claude-2026
date: 2026-09-30
outils: ["HubSpot", "Make"]
usage: "Prospection & CRM"
format: "article"
categorie: "Systèmes IA"
tags: [lead scoring, hubspot, make, claude, scoring IA, CRM PME, qualification leads, prospection B2B, "2026"]
readingTime: "24 min"
charte: rich
accent: "#C2410C"
kicker: "SYSTÈMES IA · SEPTEMBRE 2026"
standfirst: "Le scoring de leads natif de HubSpot est réservé aux plans à plusieurs centaines de dollars par mois. Voici le montage qui écrit un score dans ton CRM avec Make et Claude pour quelques centimes par lead, ce qu'il coûte réellement en 2026, où il casse, et quand payer HubSpot vaut mieux que bricoler."
keywords: [lead scoring IA, hubspot lead scoring prix, make hubspot claude, scorer ses leads automatiquement, scoring leads PME, hubspot plan gratuit limites, qualification leads IA]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Dix-huit formulaires remplis cette semaine. Trois entreprises qui te ressemblent, cinq étudiants qui cherchent un stage, quatre concurrents qui voulaient voir ta grille tarifaire, et six personnes dont tu ne sais rien. Tu as vingt minutes. Tu rappelles qui ?</p>

<p>C'est le problème que le lead scoring prétend résoudre : mettre une note sur chaque contact pour que le commercial commence par les meilleurs. Dans HubSpot, le geste existe, mais il est rangé derrière un plan payant. Beaucoup de petites équipes se retrouvent avec un CRM gratuit rempli et aucun moyen de savoir lesquels de ses contacts méritent un appel.</p>

<p>Les questions qu'on se pose à ce stade sont concrètes. Le scoring HubSpot est-il vraiment inaccessible sans le plan Professional ? Peut-on faire noter les leads par Claude à la place ? Combien coûte l'appel ? Et surtout, cette note vaut-elle quelque chose, ou est-ce un nombre qui rassure sans rien prédire ?</p>

<p>Cet article répond avec des chiffres vérifiés en septembre 2026 : ce que HubSpot facture pour son scoring natif, le plan gratuit qui permet le montage (et sa limite de dix propriétés personnalisées), les tarifs de Make et de l'API Claude, un calcul du coût par lead, et les précautions sans lesquelles un score IA devient un biais supplémentaire. Le scénario est détaillé module par module, avec le prompt et le format de réponse.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le prix du scoring natif HubSpot en 2026, l'architecture Make + Claude qui écrit un score dans le CRM, le prompt et le format JSON à imposer, le coût par lead, les limites du plan gratuit HubSpot, les pièges (biais, hallucinations, données manquantes) et un verdict par taille d'équipe.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#probleme">Ce qu'un score de lead sait faire, et ce qu'il ne sait pas</a></li>
<li><a href="#criteres">5 critères pour un scoring qui sert vraiment</a></li>
<li><a href="#hubspot">HubSpot : ce que coûte le scoring natif en 2026</a></li>
<li><a href="#make">Make : le pont entre le formulaire, Claude et le CRM</a></li>
<li><a href="#pipeline">Le scénario complet, module par module</a></li>
<li><a href="#prompt">Le prompt de scoring et le format de réponse</a></li>
<li><a href="#cout">Coût réel par lead : Claude, Make, HubSpot</a></li>
<li><a href="#preuve">Le score IA est-il meilleur qu'un score manuel ?</a></li>
<li><a href="#pieges">Les pièges : biais, hallucinations, données pauvres</a></li>
<li><a href="#alternatives">Quand payer HubSpot ou un autre outil plutôt que bricoler</a></li>
<li><a href="#verdict">Verdict par taille d'équipe</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="probleme">Ce qu'un score de lead sait faire, et ce qu'il ne sait pas</h2>

<p>Un score de lead est un nombre qui résume deux choses : à quel point le contact ressemble à ton client idéal (le profil), et à quel point il agit comme quelqu'un qui veut acheter (le comportement). Un directeur marketing d'une entreprise de cinquante personnes qui visite ta page tarifs trois fois en une semaine devrait obtenir un score élevé. Un étudiant qui télécharge ton livre blanc devrait en obtenir un bas.</p>

<p>Ce que le score ne fait pas : prédire l'avenir avec certitude. Il trie. Si tu rappelles d'abord les dix meilleurs contacts sur cinquante, tu gagnes du temps quand le tri est bon, et tu en perds quand il est mauvais parce que tu ignores un bon lead noté trop bas. Un score n'a de valeur que si tu le compares, après quelques mois, à ce qui s'est réellement vendu.</p>

<div class="pullquote">"Un score de lead ne prédit rien : il met une hypothèse en ordre. La vérifier contre les ventes réelles est la moitié du travail."</div>

<p>Pour une petite équipe, l'enjeu est simple. Tu n'as pas des milliers de leads, tu en as quelques dizaines par semaine. À ce volume, un modèle statistique n'a pas assez de données pour apprendre. Ce qui marche, c'est une grille explicite : tes critères, écrits, appliqués de façon constante. Et c'est exactement ce qu'un modèle de langage sait faire quand on lui donne une grille et un contact à noter.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères pour un scoring qui sert vraiment</h3>
<ul>
<li><span class="need-number">1</span> <strong>Une grille écrite avant l'outil :</strong> tes critères d'entreprise cible (taille, secteur, poste) noirs sur blanc. Sans grille, le modèle invente la sienne.</li>
<li><span class="need-number">2</span> <strong>Une explication attachée au score :</strong> chaque note vient avec une raison en une phrase. Sans elle, personne ne fait confiance au chiffre.</li>
<li><span class="need-number">3</span> <strong>Un score stocké dans le CRM :</strong> une propriété sur la fiche contact, exploitable dans les vues et les rappels, pas un calcul perdu dans un scénario.</li>
<li><span class="need-number">4</span> <strong>Un humain qui décide de l'action :</strong> le score déclenche une alerte ou un rappel, jamais un rejet automatique d'un contact.</li>
<li><span class="need-number">5</span> <strong>Une vérification périodique :</strong> tous les trimestres, comparer les scores aux ventes conclues et corriger la grille.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="hubspot">HubSpot : ce que coûte le scoring natif en 2026</h2>

<p>HubSpot propose deux mécanismes de scoring. Le scoring manuel permet de définir tes propres critères positifs et négatifs pour calculer un champ « HubSpot Score » sur le contact, utilisable ensuite dans les automatisations. Le scoring prédictif par apprentissage automatique, lui, est réservé aux offres supérieures ; d'après la documentation consultée, on ne peut pas éditer manuellement les propriétés de scoring quand le scoring automatique par IA est activé.</p>

<p>Côté tarifs, les sources consultées en septembre 2026 ne s'accordent pas sur tous les détails, ce qui en soi est une information : la grille de HubSpot est difficile à résumer. Ce qui ressort de façon cohérente :</p>

<ul>
<li><strong>CRM gratuit :</strong> une base de contacts, un suivi de deals basique et quelques déclencheurs d'automatisation, pour deux utilisateurs et jusqu'à 1 000 contacts. Les comptes gratuits sont limités à un pipeline de deals et à dix propriétés personnalisées au total, sur l'ensemble des objets du compte.</li>
<li><strong>Starter :</strong> autour de 20 $ par mois pour deux utilisateurs. Le scoring n'en fait pas partie.</li>
<li><strong>Professional :</strong> à partir d'environ 500 $ par mois pour Sales Hub, avec les séquences, les workflows, les prévisions et le scoring de deals ; certaines sources parlent de 100 $ par utilisateur et par mois, et d'un frais d'intégration ponctuel de 1 500 $ signalé par un test indépendant de juillet 2026.</li>
<li><strong>Enterprise :</strong> le scoring prédictif y figure, cité à environ 3 600 $ par mois pour Marketing Hub jusqu'à 10 000 contacts.</li>
</ul>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FF7A59;color:#fff;">H</div>
<div class="tool-card-meta">
<div class="tool-card-name">HubSpot</div>
<div class="tool-card-type">CRM et plateforme de vente — le lieu où vit le score</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,4/5</div><span class="tool-score-label">G2 (35 912 avis)</span></div>
</div>

<p>HubSpot est la référence CRM des PME, avec une interface soignée et un écosystème d'intégrations très large. Les avis convergent sur deux points : l'outil est agréable à prendre en main, et la facture monte vite dès que tu sors du gratuit, avec des fonctions clés (séquences, workflows, rapports avancés) verrouillées au niveau Professional.</p>

<div class="ratings-block">
<p>G2 : 4,4/5 sur 35 912 avis (tous produits HubSpot confondus). Capterra : 4,5/5 sur plus de 4 400 avis. Trustpilot : 1,7/5, un écart net avec les deux autres plateformes que les sources consultées expliquent par des plaintes sur les contrats à renouvellement automatique, les hausses de prix et un support difficile à joindre après la vente.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Paliers HubSpot pertinents pour le scoring (ordre de grandeur, septembre 2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">CRM gratuit</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">2 utilisateurs, 1 000 contacts, 10 propriétés personnalisées</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Point d'entrée du montage</div>
<div class="pricing-plan-name">Starter</div>
<div class="pricing-plan-price">≈ 20 $<span>/mois</span></div>
<div class="pricing-plan-note">2 utilisateurs ; pas de scoring natif</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Professional</div>
<div class="pricing-plan-price">≥ 500 $<span>/mois</span></div>
<div class="pricing-plan-note">Scoring manuel, workflows, séquences ; frais d'intégration signalé</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester HubSpot</div>
<h3>Un CRM gratuit pour monter et valider le scoring</h3>
<p>Le CRM gratuit suffit pour recevoir des contacts, stocker un score dans une propriété personnalisée et créer des vues triées. Tu ne paies que si tu as besoin des workflows et des séquences natifs.</p>
<div class="cta-trial-actions">
<a href="https://www.hubspot.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer HubSpot gratuitement →</a>
<span class="cta-trial-note">CRM gratuit, plans payants dès environ 20 $/mois</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>CRM gratuit fonctionnel, avec une API accessible depuis Make</li>
<li><span class="pro-dot"></span>Interface claire, vues et rappels faciles à configurer</li>
<li><span class="pro-dot"></span>Scoring natif documenté pour ceux qui passent au niveau Professional</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Scoring natif verrouillé derrière un plan à plusieurs centaines de dollars par mois</li>
<li><span class="con-dot"></span>Plafond de dix propriétés personnalisées sur le plan gratuit</li>
<li><span class="con-dot"></span>Contrats à renouvellement automatique et hausses de prix décriés (Trustpilot 1,7/5)</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>HubSpot gratuit est un excellent réceptacle pour un score, pas une usine à scorer. Le vrai coût apparaît quand tu veux les workflows natifs : compare-le à un montage Make avant de signer un contrat annuel.</div>

<hr class="sep"/>

<h2 id="make">Make : le pont entre le formulaire, Claude et le CRM</h2>

<p>Make relie le formulaire d'entrée, l'appel à Claude et l'écriture dans HubSpot. Le module HubSpot CRM de Make permet de surveiller des événements et de créer, récupérer, mettre à jour ou supprimer des contacts et des enregistrements. L'appel à Claude passe par un module HTTP vers l'API Anthropic.</p>

<p>Côté prix en 2026, l'unité est le crédit. Le plan gratuit donne 1 000 crédits par mois ; Core, Pro et Teams incluent tous 10 000 crédits, à 9 $, 16 $ et 29 $ par mois en facturation annuelle (10,59 $, 18,82 $ et 34,12 $ en mensuel). Selon les comparatifs consultés, les crédits expirent chaque mois, les déclencheurs par interrogation régulière en consomment à vide, et les réexécutions après erreur en consomment aussi.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;color:#fff;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation visuelle — le scénario de scoring</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,8/5</div><span class="tool-score-label">Capterra (406 avis)</span></div>
</div>

<p>Make est apprécié pour son éditeur visuel, ses branchements et sa souplesse sur les webhooks. Deux limites pèsent sur ce cas d'usage : les messages d'erreur parfois cryptiques quand une réponse JSON ne correspond pas à ce que le module attend, et les scénarios qui s'arrêtent net quand le quota mensuel est épuisé.</p>

<div class="ratings-block">
<p>Capterra : 4,8/5 sur 406 avis vérifiés (4,3 pour la facilité d'usage, 4,5 pour le service client). Sur G2, les sources consultées ne donnent pas de note chiffrée exploitable pour Make, nous ne la citons donc pas.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make en 2026 (facturation annuelle)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits par mois</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">9 $<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits par mois</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16 $<span>/mois</span></div>
<div class="pricing-plan-note">Exécution prioritaire, recherche dans les logs</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Un plan gratuit permanent de 1 000 crédits par mois</h3>
<p>Le plan gratuit permet de monter et tester le scénario de scoring sur quelques dizaines de leads par mois. Core (dès 9 $ par mois en annuel) devient utile quand tu dépasses le quota.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan gratuit permanent, plan payant dès 9 $/mois</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Module HubSpot CRM natif et module HTTP pour appeler Claude</li>
<li><span class="pro-dot"></span>Quota gratuit suffisant pour valider le scoring sur un petit volume</li>
<li><span class="pro-dot"></span>Historique d'exécution utile pour comprendre un score inattendu</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Crédits qui expirent et scénarios à l'arrêt en cas de dépassement</li>
<li><span class="con-dot"></span>Erreurs peu explicites quand le JSON de Claude est mal formé</li>
<li><span class="con-dot"></span>Compréhension des tableaux et du JSON nécessaire pour les scénarios avancés</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make est le bon liant tant que le scénario reste court : quatre à six modules par lead. Prévois toujours un chemin d'erreur qui laisse le lead intact dans le CRM plutôt que de le perdre.</div>

<hr class="sep"/>

<h2 id="pipeline">Le scénario complet, module par module</h2>

<p>Le principe : à chaque nouveau contact, Make rassemble ce qu'on sait de lui, demande à Claude de le noter avec la grille que tu as écrite, puis écrit la note et sa raison dans HubSpot. Un rappel part vers le commercial quand la note dépasse un seuil.</p>

<ol>
<li><strong>Déclencheur :</strong> un webhook branché sur ton formulaire, ou le module « Watch Contacts » de HubSpot pour les contacts créés autrement. Le webhook s'exécute à l'instant de l'envoi, sans interrogation en boucle.</li>
<li><strong>Enrichissement léger :</strong> récupération des champs déjà présents (poste, entreprise, taille déclarée, source, message libre) et, si tu en as, des visites de pages. Ne cherche pas d'informations au-delà de ce que la personne t'a donné sans base légale.</li>
<li><strong>HTTP, appel à l'API Claude :</strong> envoi de la grille et des informations du contact avec la consigne de répondre en JSON.</li>
<li><strong>Analyse du JSON :</strong> extraction de trois champs : le score, la catégorie, la raison.</li>
<li><strong>HubSpot, mise à jour du contact :</strong> écriture du score, de la catégorie et de la raison dans les propriétés personnalisées.</li>
<li><strong>Routeur et alerte :</strong> si la catégorie est « prioritaire », une notification part vers le commercial avec le lien de la fiche et la raison en une phrase.</li>
</ol>

<p>Six modules, donc six crédits par lead. Avec le plan gratuit et ses 1 000 crédits, cela représente environ 160 leads par mois ; avec Core et ses 10 000 crédits, environ 1 600. Ces chiffres supposent un crédit par module et ne comptent ni les réexécutions ni le chemin d'erreur.</p>

<h3>Combien de propriétés créer dans HubSpot ?</h3>

<p>Trois suffisent : un nombre (le score de 0 à 100), une liste (la catégorie : prioritaire, à nourrir, hors cible) et un texte court (la raison). C'est important parce que le plan gratuit limite le compte à dix propriétés personnalisées au total, tous objets confondus. Si tu en as déjà sept, il ne te reste pas de marge : fais l'inventaire avant de commencer, et supprime celles que personne n'utilise.</p>

<figure class="workflow-figure">
<div class="wf-label">Scénario de scoring — formulaire, Make, Claude, HubSpot</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 230" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="230" fill="#fafaf8" rx="10"/>
  <rect x="15" y="60" width="130" height="100" rx="8" fill="#C2410C" opacity="0.08"/>
  <rect x="15" y="60" width="130" height="100" rx="8" fill="none" stroke="#C2410C" stroke-width="1.5"/>
  <text x="80" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#C2410C">NOUVEAU LEAD</text>
  <text x="80" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Webhook formulaire</text>
  <text x="80" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Champs déjà fournis</text>
  <text x="80" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">1 crédit</text>
  <line x1="145" y1="110" x2="170" y2="110" stroke="#C2410C" stroke-width="1.5" marker-end="url(#a31)"/>
  <rect x="170" y="60" width="140" height="100" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="170" y="60" width="140" height="100" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="240" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">APPEL CLAUDE</text>
  <text x="240" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Grille + contact</text>
  <text x="240" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Réponse JSON imposée</text>
  <text x="240" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">≈ 0,006 $ par lead (Haiku 4.5)</text>
  <line x1="310" y1="110" x2="335" y2="110" stroke="#C2410C" stroke-width="1.5" marker-end="url(#a31)"/>
  <rect x="335" y="60" width="140" height="100" rx="8" fill="#2563EB" opacity="0.08"/>
  <rect x="335" y="60" width="140" height="100" rx="8" fill="none" stroke="#2563EB" stroke-width="1.5"/>
  <text x="405" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#1D4ED8">CONTRÔLE</text>
  <text x="405" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Analyse du JSON</text>
  <text x="405" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Score entre 0 et 100 ?</text>
  <text x="405" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Sinon : chemin d'erreur</text>
  <line x1="475" y1="110" x2="500" y2="110" stroke="#C2410C" stroke-width="1.5" marker-end="url(#a31)"/>
  <rect x="500" y="60" width="225" height="100" rx="8" fill="#059669" opacity="0.08"/>
  <rect x="500" y="60" width="225" height="100" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>
  <text x="612" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#065f46">HUBSPOT + ALERTE</text>
  <text x="612" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Score, catégorie, raison</text>
  <text x="612" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Alerte au commercial si prioritaire</text>
  <text x="612" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">3 propriétés sur les 10 du plan gratuit</text>
  <defs>
    <marker id="a31" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#C2410C"/>
    </marker>
  </defs>
  <text x="370" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">Six crédits Make par lead : environ 160 leads par mois sur le plan gratuit</text>
</svg>
<figcaption>Données : documentation Make (module HubSpot CRM), tarifs Make et HubSpot consultés en septembre 2026 ; coût Claude calculé à partir des tarifs publics Haiku 4.5</figcaption>
</figure>

<div class="gem-box">
<strong>La pépite :</strong> demande à Claude la raison du score avant le score dans le JSON. Un modèle qui doit écrire pourquoi avant de chiffrer produit des notes plus cohérentes qu'un modèle qui donne un nombre d'abord et le justifie après. Mets « raison » en premier dans le schéma, puis « score », puis « catégorie ». C'est une astuce d'ordonnancement, pas une garantie : contrôle-la sur vingt leads réels avant de la croire.
</div>

<hr class="sep"/>

<h2 id="prompt">Le prompt de scoring et le format de réponse</h2>

<p>Le prompt fait trois choses : il donne la grille, il fournit les données du contact, il impose le format de réponse. Voici la structure, à adapter à tes critères.</p>

<ul>
<li><strong>Rôle et limites :</strong> « Tu notes des contacts commerciaux selon la grille ci-dessous. Tu n'utilises que les informations fournies. Si une information manque, tu le dis dans la raison et tu ne la devines pas. »</li>
<li><strong>La grille :</strong> quatre à six critères pondérés, écrits par toi. Par exemple : taille d'entreprise entre 10 et 200 personnes (30 points), poste décisionnaire dans ton domaine (30 points), demande explicite d'un tarif ou d'une démonstration (25 points), secteur cible (15 points). Une ligne pour les malus : adresse d'un service concurrent, demande de stage ou d'emploi.</li>
<li><strong>Les données du contact :</strong> les champs bruts, sans reformulation.</li>
<li><strong>Le format :</strong> un objet JSON avec exactement trois clés (raison, score, catégorie), sans texte autour, avec des valeurs autorisées pour la catégorie.</li>
</ul>

<p>Un conseil d'ingénierie repris des guides consultés : impose toujours une sortie JSON structurée. Une réponse en texte libre est impossible à écrire proprement dans une propriété HubSpot, alors qu'un JSON valide se branche directement sur les champs du contact. Et ajoute dans le scénario une vérification : si le score n'est pas un nombre entre 0 et 100, le lead part dans un chemin d'erreur, il n'est pas écrit.</p>

<div class="pullquote">"Un score sans raison est un chiffre à croire. Un score avec raison est une hypothèse à vérifier, et c'est la seule forme utile."</div>

<h3>Faut-il ajouter des visites de pages et des ouvertures d'email ?</h3>

<p>Ça améliore le score, mais ça complique le montage. Le comportement (pages tarifs, retours sur le site) est un signal fort, mais il n'est disponible dans HubSpot que si le suivi est installé et que tu as accès aux données d'activité selon ton plan. Commence avec le profil et le message du formulaire seuls. Ajoute le comportement quand le premier montage a fait ses preuves.</p>

<hr class="sep"/>

<h2 id="cout">Coût réel par lead : Claude, Make, HubSpot</h2>

<p>Les tarifs de l'API Claude relevés en septembre 2026 : Haiku 4.5 à 1 $ en entrée et 5 $ en sortie par million de tokens, Sonnet 4.6 à 3 $ et 15 $. Hypothèse de calcul : un prompt de 3 000 tokens (grille, consigne, données du contact) et une réponse JSON de 200 tokens.</p>

<ul>
<li><strong>Haiku 4.5 :</strong> 3 000 tokens en entrée à 1 $ par million, soit 0,003 $, plus 200 tokens en sortie à 5 $ par million, soit 0,001 $ : environ 0,004 $ par lead. Le schéma ci-dessus arrondit à environ 0,006 $ pour garder une marge.</li>
<li><strong>Sonnet 4.6 :</strong> 0,009 $ plus 0,003 $, soit environ 0,012 $ par lead.</li>
</ul>

<p>Pour 500 leads par mois, l'appel Claude coûte environ 2 $ avec Haiku ou 6 $ avec Sonnet. Ce sont des estimations issues de notre calcul, pas des chiffres publiés par Anthropic. Le montage complet revient à :</p>

<table class="comparison-table">
<thead>
<tr><th>Volume mensuel</th><th>HubSpot</th><th>Make</th><th>Claude (Haiku 4.5)</th><th>Total estimé</th></tr>
</thead>
<tbody>
<tr>
<td>50 leads</td>
<td>CRM gratuit</td>
<td>Free (≈ 300 crédits)</td>
<td>≈ 0,20 à 0,30 $</td>
<td>≈ 0 $ par mois</td>
</tr>
<tr>
<td>200 leads</td>
<td>CRM gratuit</td>
<td>Core 9 $ (≈ 1 200 crédits)</td>
<td>≈ 0,80 à 1,20 $</td>
<td>≈ 10 $ par mois</td>
</tr>
<tr>
<td>800 leads</td>
<td>Starter ≈ 20 $</td>
<td>Core 9 $ (≈ 4 800 crédits)</td>
<td>≈ 3,20 à 4,80 $</td>
<td>≈ 35 $ par mois</td>
</tr>
<tr>
<td>Comparaison : scoring natif</td>
<td>Professional ≥ 500 $</td>
<td>—</td>
<td>—</td>
<td>≥ 500 $ par mois, plus frais d'intégration signalé</td>
</tr>
</tbody>
</table>

<p>L'écart est spectaculaire : quelques dizaines de dollars contre plusieurs centaines. Mais compare ce qui est comparable. Le plan Professional de HubSpot ne vend pas que le scoring : il apporte séquences, workflows, prévisions et rapports. Si tu as besoin de tout cela, le calcul change. Si tu n'as besoin que d'un score, tu paies un couteau suisse pour ouvrir une bouteille.</p>

<hr class="sep"/>

<h2 id="preuve">Le score IA est-il meilleur qu'un score manuel ?</h2>

<p>La réponse honnête : on ne sait pas pour ton entreprise, et les chiffres publiés sont à prendre avec prudence. Les études et statistiques citées dans les articles consultés sont surtout des compilations de blogs d'éditeurs. On y lit qu'un scoring prédictif augmenterait les conversions d'environ 30 % selon une recherche attribuée à Aberdeen Group, ou que, selon Forrester, seulement 25 % des leads qualifiés marketing issus d'un scoring manuel deviennent des opportunités acceptées par les ventes. Nous n'avons pas pu vérifier ces chiffres à la source primaire ; ils viennent de sites qui vendent des outils de scoring, et rien n'indique qu'ils s'appliquent à une équipe de trois commerciaux.</p>

<p>Ce qu'on peut dire avec certitude :</p>

<ul>
<li>Les sources consultées s'accordent sur un point : le scoring prédictif de HubSpot fonctionne bien seulement avec un CRM propre et un volume de contacts suffisant ; pour de petits jeux de données ou une vente relationnelle, le scoring manuel fonctionne souvent mieux.</li>
<li>Un modèle de langage qui applique une grille écrite fait du scoring manuel automatisé, pas du scoring prédictif. Il n'apprend pas de tes ventes passées. Il applique tes règles, de façon plus constante qu'un humain fatigué, et sait lire un message libre là où une règle de formulaire ne le lit pas.</li>
</ul>

<p>C'est un positionnement plus modeste que « l'IA prédit qui va acheter », et plus défendable. Ton montage ne remplace pas un modèle statistique entraîné sur des milliers de deals ; il donne à une petite équipe un tri cohérent et explicable.</p>

<div class="pullquote">"Le vrai test d'un score n'est pas qu'il soit plausible, c'est qu'il colle aux ventes conclues trois mois plus tard."</div>

<h3>Comment vérifier que ton score marche</h3>

<ol>
<li>Après un trimestre, exporte les contacts avec leur score et leur issue (vendu, perdu, sans suite).</li>
<li>Regarde le taux de vente par tranche de score : les contacts à plus de 70 devraient se vendre nettement plus souvent que ceux à moins de 30.</li>
<li>Si l'écart est faible, la grille est mauvaise, pas le modèle : révise les critères et pondérations.</li>
<li>Regarde aussi les ventes conclues avec un score bas : ce sont les critères que ta grille rate.</li>
</ol>

<hr class="sep"/>

<h2 id="pieges">Les pièges : biais, hallucinations, données pauvres</h2>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Le modèle qui comble les trous :</strong> face à un formulaire sans taille d'entreprise, un modèle peut supposer une taille plausible. Le prompt doit dire de signaler l'information manquante, et le scénario doit vérifier que la raison ne cite pas de données absentes.</li>
<li>❌ <strong>Le biais de la grille :</strong> si tes clients passés étaient tous d'un certain type, ta grille récompense ce type et pénalise les autres. Relis-la en te demandant qui elle exclut sans raison métier.</li>
<li>❌ <strong>Des données personnelles envoyées sans nécessité :</strong> n'envoie à Claude que les champs utiles au scoring. Retire adresse personnelle, numéro de téléphone et tout champ sensible avant l'appel.</li>
<li>❌ <strong>Le score qui décide seul :</strong> un score sert à ordonner des rappels. Ne l'utilise jamais pour refuser de répondre à un contact ou pour en supprimer un.</li>
<li>❌ <strong>Le JSON non contrôlé :</strong> une réponse mal formée qui plante le scénario perd un lead. Prévois un chemin d'erreur qui laisse le contact intact et t'avertit.</li>
</ul>
</div>

<p>Le cadre légal s'applique aussi à un score commercial : les contacts sont des données personnelles, tu dois informer les personnes du traitement dans ton formulaire et ne pas conserver indéfiniment ce que tu n'utilises pas. Pour les leads B2B, la question de la base légale (intérêt légitime, consentement) est à traiter avec ton délégué à la protection des données ; cet article ne donne pas d'avis juridique.</p>

<p>Les avis sur HubSpot signalent enfin un piège commercial plus que technique : les contrats à renouvellement automatique pour une année complète, sauf résiliation dans une fenêtre donnée. Si tu passes à un plan payant, note la date de fin de fenêtre dans ton agenda le jour de la signature.</p>

<hr class="sep"/>

<h2 id="alternatives">Quand payer HubSpot ou un autre outil plutôt que bricoler</h2>

<p>Ce montage a un domaine de validité. Il est fait pour une petite équipe qui a un CRM gratuit ou d'entrée de gamme, quelques dizaines à quelques centaines de leads par mois, et le goût de vérifier ses propres chiffres. Hors de ce domaine, d'autres options font mieux.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FF7A59;color:#fff;">H</div>
<div class="tool-card-meta">
<div class="tool-card-name">Scoring natif HubSpot (Professional et Enterprise)</div>
<div class="tool-card-type">Scoring intégré au CRM — l'alternative à payer</div>
</div>
<div class="tool-score"><div class="tool-score-num">Payant</div><span class="tool-score-label">Professional ≥ 500 $/mois</span></div>
</div>

<p>Le scoring manuel de HubSpot applique tes critères positifs et négatifs sans appel externe, avec un tableau de suivi et des workflows intégrés. Le scoring prédictif, aux paliers supérieurs, apprend de tes données et demande un CRM propre et un volume suffisant. Les deux sont intégrés : pas de scénario à maintenir, pas de clé d'API à gérer, un support éditeur.</p>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Intégré au CRM, aucune maintenance de scénario</li>
<li><span class="pro-dot"></span>Workflows, séquences et rapports dans la même offre</li>
<li><span class="pro-dot"></span>Scoring prédictif disponible si le volume de données le justifie</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>À partir d'environ 500 $ par mois pour Sales Hub Professional, hors frais d'intégration signalé</li>
<li><span class="con-dot"></span>Contrats à renouvellement automatique et hausses de prix décriés</li>
<li><span class="con-dot"></span>Pas de lecture d'un message libre : la règle ne comprend que des champs</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Paye le scoring natif si tu as besoin de l'ensemble Professional (séquences, workflows, rapports) et de plusieurs commerciaux. Bricole avec Make et Claude si tu n'as besoin que d'un tri, et vérifie-le chaque trimestre.</div>

<p>Pour la même logique appliquée à un autre CRM ou à un autre moteur d'automatisation, les articles liés en bas de page comparent Make à ses concurrents. Si ton besoin est d'enrichir des listes de prospects plutôt que de noter des leads entrants, le pipeline décrit dans <a href="/blog/clay-n8n-pipeline-leads-scoring-routing-automatique/">l'article sur Clay et n8n</a> couvre un autre cas.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict par taille d'équipe</h2>

<p>Pour une équipe qui débute, le montage Make + Claude sur un CRM gratuit est le meilleur rapport qualité-prix du marché : de zéro à quelques dizaines de dollars par mois pour un tri explicable de tes leads. Il n'est pas une prédiction, il est une grille appliquée avec constance. Sa valeur se mesure sur les ventes, et il faut donc accepter de vérifier.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>Solo ou duo, moins de 100 leads par mois</td>
<td>HubSpot gratuit + Make Free + Claude Haiku</td>
<td>Coût quasi nul, mise en place en une demi-journée, grille éditable à volonté</td>
</tr>
<tr>
<td>Petite équipe commerciale, 200 à 800 leads par mois</td>
<td>HubSpot gratuit ou Starter + Make Core + Claude</td>
<td>Environ 10 à 35 $ par mois, contre plusieurs centaines pour le scoring natif</td>
</tr>
<tr>
<td>Équipe de 5 commerciaux ou plus qui veut séquences et rapports</td>
<td>HubSpot Professional</td>
<td>Le scoring natif s'ajoute à des fonctions dont l'équipe a besoin de toute façon</td>
</tr>
<tr>
<td>Plusieurs milliers de leads par mois, données propres</td>
<td>Scoring prédictif natif (Enterprise) ou spécialiste</td>
<td>Le volume permet à un modèle d'apprendre de tes ventes, ce que Claude ne fait pas</td>
</tr>
<tr>
<td>Moins de 20 leads par mois</td>
<td>Aucun scoring : lis-les</td>
<td>À ce volume, rappeler chaque contact prend moins de temps que maintenir un système</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/alimenter-crm-emails-make-2026/">Make pour alimenter son CRM depuis les emails (2026)</a> — Remplir le CRM automatiquement avant de scorer les contacts.</li>
<li><a href="/blog/clay-n8n-pipeline-leads-scoring-routing-automatique/">Clay + n8n : automatiser le lead scoring (guide 2026)</a> — L'approche par enrichissement de listes de prospects.</li>
<li><a href="/blog/relance-commerciale-ia-make-claude-2026/">Relance commerciale : automatiser avec l'IA, Make et Claude (prix)</a> — Que faire des leads prioritaires une fois notés.</li>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n (2026) : lequel choisir pour automatiser ?</a> — Pour vérifier que Make est le bon moteur.</li>
<li><a href="/blog/n8n-vs-zapier-vs-make-guide-complet-2026/">n8n vs Zapier vs Make : le guide pour choisir en 2026</a> — Le panorama complet des plateformes d'automatisation.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Le lead scoring est-il gratuit dans HubSpot ?</h3>
<p>Non. Les sources consultées en septembre 2026 indiquent que le scoring n'est pas disponible dans le CRM gratuit ni dans Starter : il commence au niveau Professional, à partir d'environ 500 $ par mois pour Sales Hub, et le scoring prédictif se trouve au niveau Enterprise. Les tarifs varient selon les hubs et le nombre d'utilisateurs.</p>
</div>

<div class="faq-item">
<h3>Peut-on scorer des leads avec Claude et Make dans HubSpot ?</h3>
<p>Oui. Make récupère le contact, envoie ses informations et ta grille à l'API Claude, reçoit un JSON (score, catégorie, raison) et écrit ces valeurs dans des propriétés personnalisées du contact HubSpot. Une alerte peut ensuite prévenir le commercial pour les leads prioritaires.</p>
</div>

<div class="faq-item">
<h3>Combien coûte l'appel à Claude par lead ?</h3>
<p>Avec Haiku 4.5 (1 $ en entrée, 5 $ en sortie par million de tokens), un prompt de 3 000 tokens et une réponse de 200 tokens coûtent environ 0,004 $. Avec Sonnet 4.6 (3 $ et 15 $), environ 0,012 $. Ce sont des calculs indicatifs à ajuster selon la taille réelle du prompt.</p>
</div>

<div class="faq-item">
<h3>Combien de propriétés personnalisées permet le CRM gratuit de HubSpot ?</h3>
<p>Dix, pour l'ensemble du compte et tous les objets confondus (contacts, entreprises, deals), d'après les sources consultées. Le montage en utilise trois : le score, la catégorie et la raison. Vérifie ton compte avant de commencer.</p>
</div>

<div class="faq-item">
<h3>Un score IA est-il plus fiable qu'un score manuel ?</h3>
<p>Pas forcément. Un modèle de langage qui applique ta grille fait du scoring manuel automatisé : constant et capable de lire un message libre, mais sans apprendre de tes ventes passées. Les statistiques d'amélioration publiées viennent surtout de blogs d'éditeurs et n'ont pas pu être vérifiées à la source. Compare tes scores aux ventes réelles après un trimestre.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Make pour ce scénario ?</h3>
<p>Le plan gratuit donne 1 000 crédits par mois, soit environ 160 leads à six crédits par lead. Le plan Core coûte 9 $ par mois en facturation annuelle pour 10 000 crédits, soit environ 1 600 leads. Ces chiffres ne comptent pas les réexécutions après erreur.</p>
</div>

<div class="faq-item">
<h3>Est-ce conforme au RGPD de scorer des contacts avec une IA ?</h3>
<p>Un score commercial traite des données personnelles : il faut informer les personnes dans ton formulaire, limiter les données envoyées au modèle à ce qui est utile, et ne pas conserver indéfiniment ce que tu n'utilises pas. La base légale (intérêt légitime ou consentement) est à valider avec ton délégué à la protection des données.</p>
</div>
</div>
</div>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Le lead scoring est-il gratuit dans HubSpot ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Les sources consultées en septembre 2026 indiquent que le scoring n'est pas disponible dans le CRM gratuit ni dans Starter : il commence au niveau Professional, à partir d'environ 500 $ par mois pour Sales Hub, et le scoring prédictif se trouve au niveau Enterprise. Les tarifs varient selon les hubs et le nombre d'utilisateurs."
      }
    },
    {
      "@type": "Question",
      "name": "Peut-on scorer des leads avec Claude et Make dans HubSpot ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Make récupère le contact, envoie ses informations et ta grille à l'API Claude, reçoit un JSON (score, catégorie, raison) et écrit ces valeurs dans des propriétés personnalisées du contact HubSpot. Une alerte peut ensuite prévenir le commercial pour les leads prioritaires."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte l'appel à Claude par lead ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Avec Haiku 4.5 (1 $ en entrée, 5 $ en sortie par million de tokens), un prompt de 3 000 tokens et une réponse de 200 tokens coûtent environ 0,004 $. Avec Sonnet 4.6 (3 $ et 15 $), environ 0,012 $. Ce sont des calculs indicatifs à ajuster selon la taille réelle du prompt."
      }
    },
    {
      "@type": "Question",
      "name": "Combien de propriétés personnalisées permet le CRM gratuit de HubSpot ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Dix, pour l'ensemble du compte et tous les objets confondus (contacts, entreprises, deals), d'après les sources consultées. Le montage en utilise trois : le score, la catégorie et la raison. Vérifie ton compte avant de commencer."
      }
    },
    {
      "@type": "Question",
      "name": "Un score IA est-il plus fiable qu'un score manuel ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pas forcément. Un modèle de langage qui applique ta grille fait du scoring manuel automatisé : constant et capable de lire un message libre, mais sans apprendre de tes ventes passées. Les statistiques d'amélioration publiées viennent surtout de blogs d'éditeurs et n'ont pas pu être vérifiées à la source. Compare tes scores aux ventes réelles après un trimestre."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Make pour ce scénario ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Le plan gratuit donne 1 000 crédits par mois, soit environ 160 leads à six crédits par lead. Le plan Core coûte 9 $ par mois en facturation annuelle pour 10 000 crédits, soit environ 1 600 leads. Ces chiffres ne comptent pas les réexécutions après erreur."
      }
    },
    {
      "@type": "Question",
      "name": "Est-ce conforme au RGPD de scorer des contacts avec une IA ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Un score commercial traite des données personnelles : il faut informer les personnes dans ton formulaire, limiter les données envoyées au modèle à ce qui est utile, et ne pas conserver indéfiniment ce que tu n'utilises pas. La base légale (intérêt légitime ou consentement) est à valider avec ton délégué à la protection des données."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make + Claude écrivent un score explicable dans un CRM HubSpot gratuit pour 0 à 35 $ par mois, contre 500 $ et plus pour le scoring natif ; c'est une grille appliquée avec constance, pas une prédiction, à vérifier contre les ventes chaque trimestre.</p>
</div>
</footer>

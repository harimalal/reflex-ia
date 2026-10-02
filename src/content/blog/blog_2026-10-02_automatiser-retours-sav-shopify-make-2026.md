---
title: "Automatiser les retours et le SAV Shopify avec Make (2026)"
sujet: "SAV et retours Shopify"
description: "Make + Shopify pour traiter retours, remboursements et questions de suivi sans y passer ta journée. Prix réels 2026 (Make, Gorgias), pièges webhooks et verdict."
permalink: automatiser-retours-sav-shopify-make-2026
date: 2026-10-02
outils: ["Make", "Gorgias"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: [make, shopify, sav, retours e-commerce, gorgias, remboursement, droit de rétractation, automatisation e-commerce, helpdesk, "2026"]
readingTime: "24 min"
charte: rich
accent: "#9A3412"
kicker: "AUTOMATISATION · OCTOBRE 2026"
standfirst: "Où est mon colis, je veux le retourner, quand serai-je remboursé ? Trois questions qui saturent la boîte mail d'une boutique Shopify. Voici le montage Make qui absorbe les demandes de retour, déclenche les remboursements et alerte avant l'échéance légale de 14 jours, ce qu'il coûte réellement en 2026 (dès 0 $), et à partir de quel volume Gorgias devient plus raisonnable."
keywords: [automatiser retours shopify, sav shopify automatisation, make shopify remboursement, gorgias prix 2026, droit de rétractation e-commerce, shopify flow ou make, automatiser service client e-commerce, webhook shopify refunds]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Tu as lancé ta boutique, les commandes arrivent, et un matin tu ouvres ta messagerie : douze emails, dont neuf posent la même question. « Mon colis est où ? » Deux autres demandent à retourner un article. Le dernier réclame un remboursement promis il y a dix jours, avec un ton qui laisse deviner la suite : un avis à une étoile ou un litige bancaire.</p>

<p>Le service après-vente d'une petite boutique en ligne ne se noie pas sous la complexité. Il se noie sous la répétition. Les mêmes questions, les mêmes vérifications dans le back-office Shopify, les mêmes réponses copiées-collées, et au milieu un cas qui exige vraiment un humain et qui se perd dans le flux.</p>

<p>Les questions qu'on se pose à ce stade sont concrètes. Peut-on automatiser les retours avec Make sans acheter un helpdesk à 360 $ par mois ? Shopify Flow suffit-il, ou faut-il un outil de plus ? Que dit la loi sur les délais de remboursement ? Et à partir de quand un logiciel comme Gorgias vaut-il son prix ?</p>

<p>Cet article répond à ces quatre questions avec des chiffres vérifiés en octobre 2026 : les tarifs de Make et de Gorgias, la part des tickets qui relèvent du suivi de colis et des retours, les limites réelles des webhooks Shopify, et le cadre du droit de rétractation. Il montre aussi le scénario, étape par étape, et là où il casse.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> la répartition type des tickets d'une boutique Shopify, l'architecture d'un montage Make en trois scénarios (demande de retour, remboursement, suivi), le rôle de Shopify Flow, le coût réel de Make et de Gorgias en 2026, les pièges des webhooks de retours, le cadre légal des 14 jours, et un verdict par taille de boutique.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#probleme">Pourquoi le SAV d'une petite boutique sature</a></li>
<li><a href="#criteres">5 critères pour un SAV automatisé fiable</a></li>
<li><a href="#flow">Shopify Flow : ce que l'outil natif fait déjà gratuitement</a></li>
<li><a href="#make">Make : le liant entre Shopify, la messagerie et le helpdesk</a></li>
<li><a href="#scenario">Le montage complet, scénario par scénario</a></li>
<li><a href="#webhooks">Les webhooks de retours : ce qui ne se déclenche pas</a></li>
<li><a href="#ia">Où placer l'IA, et où elle n'a rien à faire</a></li>
<li><a href="#loi">Le cadre légal : 14 jours, pas un de plus</a></li>
<li><a href="#gorgias">Gorgias : quand le helpdesk devient plus raisonnable</a></li>
<li><a href="#prix">Combien ça coûte selon ton volume de tickets</a></li>
<li><a href="#erreurs">Les pièges qui font rater ce montage</a></li>
<li><a href="#verdict">Verdict par taille de boutique</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="probleme">Pourquoi le SAV d'une petite boutique sature</h2>

<p>Les statistiques de service client e-commerce compilées par eDesk et Macha pour 2026 convergent sur une répartition simple. Les demandes de suivi de commande, le fameux « Where Is My Order » ou WISMO, pèsent entre 40 et 60 % des tickets. Les retours en représentent 10 à 20 %. Les changements d'abonnement, 5 à 15 %. La fidélité, 3 à 8 %. Autrement dit, plus de la moitié de ton courrier entrant concerne une information que tu possèdes déjà dans Shopify.</p>

<p>Ce constat change la façon d'aborder le problème. Tu n'as pas besoin d'une intelligence artificielle qui « comprend » le client. Tu as besoin d'une machine qui lit le numéro de commande, regarde le statut d'expédition et renvoie l'information. C'est de la lecture de données, pas de la conversation.</p>

<p>Les retours, eux, sont plus délicats parce qu'ils engagent de l'argent. Un retour accepté par erreur coûte le produit et l'envoi. Un retour refusé à tort coûte un client. C'est la zone où l'automatisation doit suivre des règles écrites noir sur blanc, et où le doute doit remonter à une personne.</p>

<div class="pullquote">"Plus de la moitié des tickets portent sur une information que tu possèdes déjà. Le problème n'est pas de répondre mieux, c'est de ne plus répondre à la main."</div>

<p>Un point de cadrage avant de construire. Ce montage vise les boutiques qui traitent de quelques dizaines à quelques centaines de demandes par mois. Au-delà, ou si ton service client est une équipe, un helpdesk spécialisé fait gagner plus de temps qu'un assemblage de scénarios. La section sur Gorgias donne les seuils chiffrés.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères pour un SAV automatisé fiable</h3>
<ul>
<li><span class="need-number">1</span> <strong>Une source de vérité unique :</strong> le statut d'une commande se lit dans Shopify, jamais dans un tableur parallèle qui finit par diverger.</li>
<li><span class="need-number">2</span> <strong>Des règles d'éligibilité écrites :</strong> délai, état du produit, catégories exclues. Si une règle ne tient pas en une phrase, elle ne s'automatise pas.</li>
<li><span class="need-number">3</span> <strong>Une porte de sortie humaine :</strong> tout cas hors règle crée un ticket assigné à une personne, avec le contexte déjà rempli.</li>
<li><span class="need-number">4</span> <strong>Un compteur d'échéance :</strong> chaque remboursement porte une date limite calculée à l'entrée, et une alerte part avant qu'elle soit dépassée.</li>
<li><span class="need-number">5</span> <strong>Un coût par ticket connu :</strong> crédits Make, abonnement helpdesk, appel IA éventuel. Si tu ne sais pas ce que coûte un ticket traité, tu ne sais pas si le montage est rentable.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="flow">Shopify Flow : ce que l'outil natif fait déjà gratuitement</h2>

<p>Avant d'ajouter un outil, regarde ce que Shopify te donne. Shopify Flow est l'application d'automatisation intégrée. Selon les comparatifs de 2026, elle est disponible sans surcoût sur tous les plans, Basic compris, après avoir été réservée à Shopify Plus jusqu'en 2023. Un des guides consultés fait état d'une information contradictoire sur la disponibilité par plan : vérifie dans ton administration avant de bâtir quoi que ce soit dessus.</p>

<p>Flow excelle pour ce qui se passe à l'intérieur de Shopify : taguer un client, annuler une commande, marquer une commande à risque, notifier l'équipe. Le comparatif Stack Architect résume bien la répartition des rôles : Flow pour les actions internes, un outil externe pour dialoguer avec le reste de ton environnement.</p>

<p>C'est là que Make entre en jeu. Dès que le scénario doit toucher un outil extérieur à Shopify (un formulaire de retour hébergé ailleurs, une messagerie, un helpdesk, un tableur de suivi, un modèle de langage), Flow ne suffit plus. Les deux outils ne s'excluent pas : Flow pose les tags et les alertes internes, Make fait circuler l'information vers l'extérieur.</p>

<div class="gem-box">
<strong>La pépite :</strong> commence par Flow pour tout ce qui reste dans Shopify (tag « retour demandé », alerte sur une commande de plus de 200 €, étiquette « client récurrent »). Ça coûte zéro crédit Make et réduit le nombre de scénarios à maintenir. Réserve Make aux flux qui sortent de la boutique.
</div>

<hr class="sep"/>

<h2 id="make">Make : le liant entre Shopify, la messagerie et le helpdesk</h2>

<p>Make est la plateforme d'automatisation visuelle qui relie des applications par scénarios. Chaque scénario est une chaîne de modules : un déclencheur (une commande modifiée, un formulaire reçu), des lectures de données, des décisions via un routeur, des actions (envoyer un email, créer un ticket, écrire dans un tableur).</p>

<p>Pour une boutique Shopify, son intérêt tient à trois choses. Le module Shopify permet de lire une commande, de la rechercher et de réagir à ses événements. Les webhooks personnalisés reçoivent n'importe quel formulaire. Et le routeur permet d'écrire des règles d'éligibilité lisibles : si la livraison date de moins de quatorze jours, une branche, sinon une autre.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;color:#fff;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation visuelle — le moteur des scénarios SAV</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2, 273 avis</span></div>
</div>

<p>Make facture à la consommation de crédits : une exécution de module consomme en règle générale un crédit. Un scénario de six modules qui s'exécute une fois coûte donc environ six crédits. Ce calcul sert de base à tous les chiffres de cet article.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 273 avis. Capterra : 4,8/5 sur 406 avis. Points récurrents : constructeur visuel, branchements réels, flexibilité des webhooks. Reproches récurrents : facturation à l'opération qui grimpe sur les gros volumes, courbe d'apprentissage plus raide que Zapier, pas de chat en direct pour le support.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make (facturation annuelle, 10 000 crédits au niveau de base)</div>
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
<div class="pricing-plan-note">10 000 crédits, 10,59 $ en facturation mensuelle</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16 $<span>/mois</span></div>
<div class="pricing-plan-note">Exécution prioritaire, variables personnalisées, recherche dans les journaux</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent : 1 000 crédits par mois</h3>
<p>Aucun essai limité dans le temps : le plan Free reste gratuit. 1 000 crédits suffisent pour construire et tester les trois scénarios de cet article sur quelques dizaines de demandes par mois. Core à partir de 9 $ par mois en facturation annuelle.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan gratuit permanent, Core dès 9 $</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Module Shopify natif et webhooks libres pour tout formulaire de retour</li>
<li><span class="pro-dot"></span>Routeur lisible pour écrire les règles d'éligibilité sans code</li>
<li><span class="pro-dot"></span>Plan gratuit suffisant pour valider le montage avant de payer</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Facturation au crédit : un scénario qui tourne toutes les minutes consomme vite</li>
<li><span class="con-dot"></span>Pas de support en chat en direct sur les petits plans</li>
<li><span class="con-dot"></span>Le module Gorgias dans Make est développé par un tiers, pas par Make</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make suffit largement pour automatiser les retours d'une boutique de quelques centaines de commandes par mois. Il ne remplace pas un helpdesk : il fait circuler l'information et applique tes règles, il n'offre pas de boîte de réception partagée pour une équipe.</div>

<hr class="sep"/>

<h2 id="scenario">Le montage complet, scénario par scénario</h2>

<p>Le piège classique consiste à tout mettre dans un seul gros scénario. Quand il casse, tout casse. Le montage recommandé tient en trois scénarios indépendants, chacun avec son déclencheur et son propre journal d'erreurs.</p>

<figure class="workflow-figure">
<div class="wf-label">SAV Shopify — trois scénarios Make indépendants</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 230" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="230" fill="#fafaf8" rx="10"/>
  <rect x="15" y="60" width="205" height="100" rx="8" fill="#9A3412" opacity="0.08"/>
  <rect x="15" y="60" width="205" height="100" rx="8" fill="none" stroke="#9A3412" stroke-width="1.5"/>
  <text x="117" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#9A3412">A. DEMANDE DE RETOUR</text>
  <text x="117" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Webhook du formulaire</text>
  <text x="117" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Lecture commande + éligibilité</text>
  <text x="117" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Étiquette ou ticket humain</text>
  <line x1="220" y1="110" x2="260" y2="110" stroke="#9A3412" stroke-width="1.5" marker-end="url(#a02)"/>
  <rect x="260" y="60" width="205" height="100" rx="8" fill="#0F766E" opacity="0.08"/>
  <rect x="260" y="60" width="205" height="100" rx="8" fill="none" stroke="#0F766E" stroke-width="1.5"/>
  <text x="362" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F766E">B. REMBOURSEMENT</text>
  <text x="362" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Déclencheur : refund créé</text>
  <text x="362" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Email de confirmation au client</text>
  <text x="362" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Date limite des 14 jours notée</text>
  <line x1="465" y1="110" x2="505" y2="110" stroke="#9A3412" stroke-width="1.5" marker-end="url(#a02)"/>
  <rect x="505" y="60" width="220" height="100" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="505" y="60" width="220" height="100" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="615" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">C. SUIVI DE COLIS</text>
  <text x="615" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Question « où est ma commande ? »</text>
  <text x="615" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Lecture du statut d'expédition</text>
  <text x="615" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Réponse automatique avec lien</text>
  <defs>
    <marker id="a02" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#9A3412"/>
    </marker>
  </defs>
  <text x="370" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">Trois scénarios séparés : une panne n'arrête pas les deux autres</text>
</svg>
<figcaption>Données : répartition des tickets e-commerce (eDesk, Macha, 2026), tarifs Make consultés en octobre 2026, documentation des webhooks Shopify</figcaption>
</figure>

<h3>Scénario A : la demande de retour</h3>

<p>Le client remplit un formulaire de retour (numéro de commande, email, produit concerné, motif). Le formulaire peut être celui de ton thème, un outil tiers ou une page dédiée, du moment qu'il envoie ses données vers un webhook Make. Le scénario enchaîne ensuite :</p>

<ul>
<li><strong>Webhook personnalisé :</strong> reçoit les champs du formulaire.</li>
<li><strong>Lecture de la commande Shopify :</strong> retrouve la commande par son numéro et vérifie que l'email correspond. Si l'email ne correspond pas, le scénario s'arrête et crée un ticket humain : on ne divulgue jamais le contenu d'une commande à quelqu'un qui n'a pas prouvé qu'il en est l'auteur.</li>
<li><strong>Routeur d'éligibilité :</strong> une branche « éligible » (livraison confirmée il y a moins de 14 jours, produit hors catégories exclues) et une branche « à examiner » (tout le reste).</li>
<li><strong>Branche éligible :</strong> envoi de l'email avec les instructions de retour, ajout du tag « retour demandé » sur la commande, ligne dans le tableur de suivi.</li>
<li><strong>Branche à examiner :</strong> création d'un ticket assigné à une personne, avec le motif, la commande et le montant déjà remplis.</li>
</ul>

<p>Cette structure consomme environ six à huit crédits par demande. Pour cent demandes de retour par mois, compte entre 600 et 800 crédits : le plan gratuit de 1 000 crédits tient, mais sans marge pour les autres scénarios.</p>

<h3>Scénario B : le remboursement</h3>

<p>Le déclencheur est la création d'un remboursement dans Shopify. Le scénario lit la commande liée (pour retrouver le nom et l'email du client, absents du webhook, voir plus bas), envoie un email de confirmation indiquant le montant et le délai, et écrit dans le suivi la date limite légale calculée à partir de la décision.</p>

<p>Un second déclencheur planifié, exécuté une fois par jour, parcourt le suivi et envoie une alerte interne quand une échéance approche. Un scénario quotidien consomme environ trente crédits par mois pour le déclencheur seul, auxquels s'ajoutent les lectures. C'est négligeable.</p>

<h3>Scénario C : le suivi de colis</h3>

<p>C'est le scénario qui rapporte le plus, puisque le suivi de commande pèse entre 40 et 60 % des tickets. Un email entrant contenant « où est ma commande » est détecté, le numéro de commande est extrait, et le scénario lit le statut d'expédition dans Shopify avant de répondre avec le lien de suivi du transporteur.</p>

<p>La difficulté tient à l'extraction du numéro de commande dans un message libre. Deux options. La plus simple : un formulaire « suivre ma commande » qui évite tout texte libre. La plus souple : un appel à un modèle de langage qui extrait le numéro, détaillé dans la section sur l'IA. Dans les deux cas, si aucun numéro n'est trouvé, le message est transmis à un humain.</p>

<table class="comparison-table">
<thead><tr><th>Scénario</th><th>Déclencheur</th><th>Crédits par exécution (estimation)</th><th>Gain principal</th></tr></thead>
<tbody>
<tr><td>A. Demande de retour</td><td>Webhook du formulaire</td><td>6 à 8</td><td>Tri automatique éligible / à examiner</td></tr>
<tr><td>B. Remboursement</td><td>Remboursement créé + passage quotidien</td><td>4 à 5, plus environ 30 par mois pour le passage quotidien</td><td>Aucune échéance légale oubliée</td></tr>
<tr><td>C. Suivi de colis</td><td>Email ou formulaire de suivi</td><td>4 à 6</td><td>Absorbe la plus grosse catégorie de tickets</td></tr>
</tbody>
</table>

<p>Ces chiffres sont des estimations calculées à partir du principe d'un crédit par module exécuté, pas des mesures. Teste chaque scénario sur le plan gratuit et lis la consommation réelle dans l'historique avant de dimensionner ton plan.</p>

<hr class="sep"/>

<h2 id="webhooks">Les webhooks de retours : ce qui ne se déclenche pas</h2>

<p>C'est ici que les tutoriels grand public se taisent, et que les montages cassent en production. Les discussions du forum développeurs de Shopify et la documentation consultée en octobre 2026 signalent plusieurs limites.</p>

<div class="redflag-box">
<strong>Limites documentées des webhooks Shopify</strong>
<ul>
<li>❌ <strong>Le webhook de création de remboursement ne contient pas les données client :</strong> un participant du forum suggère de tester le webhook de mise à jour de commande, qui, lui, les inclut. Dans Make, la parade consiste à relire la commande après le déclencheur.</li>
<li>❌ <strong>Le webhook de mise à jour de retour se déclenche de façon peu fiable :</strong> à la création d'un retour dans la boutique, le webhook de mise à jour de commande se déclenche, pas celui du retour. Ne construis pas un scénario critique sur l'événement « retour mis à jour » sans l'avoir testé de bout en bout.</li>
<li>❌ <strong>Aucun webhook dédié aux échanges :</strong> Shopify ne propose pas d'événement spécifique pour un échange. Il faut le déduire d'une commande créée en parallèle d'un retour, ce qui est fragile.</li>
<li>❌ <strong>Les webhooks ne sont pas rétroactifs :</strong> un événement qui s'est produit avant la création du scénario n'est jamais rejoué. Branche le déclencheur avant d'ouvrir le formulaire au public.</li>
<li>❌ <strong>Limite de 100 webhooks actifs par boutique :</strong> sans conséquence pour trois scénarios, mais à surveiller si d'autres applications en consomment.</li>
</ul>
</div>

<p>Ces points ont deux conséquences pratiques. D'abord, ne fais jamais confiance à un seul événement : préfère un déclencheur sur la commande, puis une lecture complète de l'état du retour. Ensuite, prévois un passage de contrôle quotidien qui repère les commandes avec un retour ouvert depuis plus de N jours, au cas où un événement n'aurait pas été reçu.</p>

<p>Le principe général est le même que pour tous les montages Make que nous avons décrits dans <a href="/blog/make-ai-agents-autonomie-risques-2026/">l'article sur l'autonomie et les risques des agents Make</a> : un automate qui agit sur de l'argent doit être doublé d'un contrôle indépendant.</p>

<div class="pullquote">"Un événement qui n'arrive pas ne déclenche pas d'erreur. Il ne déclenche rien, et c'est exactement ce qui le rend dangereux."</div>

<hr class="sep"/>

<h2 id="ia">Où placer l'IA, et où elle n'a rien à faire</h2>

<p>L'IA n'est pas indispensable à ce montage. Les scénarios A et B fonctionnent entièrement avec des règles. Elle apporte un vrai gain à deux endroits seulement : extraire un numéro de commande d'un message libre, et classer le motif d'un retour pour les statistiques.</p>

<p>Pour l'extraction et la classification, un petit modèle suffit. Avec Claude Haiku 4.5, aux tarifs publics de 1 $ par million de tokens en entrée et 5 $ en sortie, un message de 300 tokens et une réponse de 50 tokens coûtent environ 0,00055 $. Pour mille messages, cela fait environ 0,55 $. Le coût de l'IA est négligeable devant le prix des crédits Make et de l'abonnement helpdesk. C'est un calcul indicatif à partir des tarifs publics, à ajuster à la taille réelle des messages.</p>

<p>Là où l'IA n'a rien à faire : décider d'un remboursement, rédiger une réponse sur un litige, juger de la mauvaise foi d'un client. Les études de 2026 compilées par Macha montrent que l'IA résout 76 à 92 % des tickets de façon autonome selon les plateformes, mais d'autres données plus prudentes citées dans les mêmes sources indiquent qu'elle traite environ un ticket de chat sur quatre et un ticket d'email sur vingt-six. L'écart entre ces deux chiffres rappelle qu'une promesse commerciale n'est pas une mesure sur ta boutique.</p>

<div class="gem-box">
<strong>La pépite :</strong> les données de 2026 évoquent une réduction de 20 à 35 % du volume de contacts liés aux retours quand l'autorisation de retour est gérée de bout en bout. La part la plus rentable n'est pas la réponse intelligente, c'est l'autorisation automatique : le client reçoit son étiquette sans écrire à personne.
</div>

<p>Si tu veux aller plus loin vers un assistant conversationnel branché sur Make, <a href="/blog/chatbot-ia-service-client-make-chatbase-dante-ai-2026/">l'article sur les chatbots de service client avec Make</a> compare Chatbase et Dante AI. Pour exploiter les retours en amont, <a href="/blog/analyser-sentiment-avis-clients-make-2026/">l'analyse de sentiment des avis clients</a> utilise la même logique de classification.</p>

<hr class="sep"/>

<h2 id="loi">Le cadre légal : 14 jours, pas un de plus</h2>

<p>Si tu vends à des consommateurs en France, le droit de rétractation encadre tout ton dispositif de retour. D'après les guides juridiques consultés (Trusted Shops, Rakuten, cabinets d'avocats spécialisés), le client dispose de 14 jours calendaires après la réception de la commande pour se rétracter, sans avoir à justifier sa demande. Le vendeur doit le rembourser de la totalité des sommes versées, frais de livraison inclus, au plus tard dans les 14 jours suivant la date à laquelle il a été informé de la décision du client.</p>

<p>Deux conséquences pour l'automatisation. La première : ton règlement de retours ne peut pas être plus restrictif que la loi sur le droit de rétractation. Si ton routeur refuse automatiquement un retour demandé au 10e jour au motif que « le produit a été ouvert », tu risques de contredire le droit du client. Les règles de refus doivent être validées par une personne qui connaît ces règles. Les exceptions légales existent (produits personnalisés, certains biens hermétiques), mais elles sont à vérifier pour chaque catégorie de ton catalogue.</p>

<p>La seconde : le compteur de 14 jours doit courir dans ton suivi dès que la demande est reçue, pas quand tu y penses. C'est exactement ce que fait la date limite du scénario B. Une alerte quatre jours avant l'échéance laisse le temps de traiter un dossier bloqué.</p>

<div class="redflag-box">
<strong>Ce que le montage ne fait pas à ta place</strong>
<ul>
<li>❌ <strong>Il ne valide pas tes conditions de retour sur le plan juridique :</strong> les guides cités sont des synthèses, pas un avis. Fais relire tes règles par un professionnel du droit de la consommation.</li>
<li>❌ <strong>Il ne gère pas les retours hors UE :</strong> les délais, les frais et les droits diffèrent selon le pays du client.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="gorgias">Gorgias : quand le helpdesk devient plus raisonnable</h2>

<p>Gorgias est le helpdesk pensé pour Shopify. Il regroupe emails, chats et messages de réseaux sociaux dans une boîte unique, affiche les données de commande à côté de chaque ticket et permet d'agir sur Shopify (rembourser, dupliquer, créer, annuler une commande) depuis la conversation. Pour une équipe de service client, c'est l'outil naturel.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#1F2A44;color:#fff;">G</div>
<div class="tool-card-meta">
<div class="tool-card-name">Gorgias</div>
<div class="tool-card-type">Helpdesk e-commerce — boîte de réception partagée pour Shopify</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2, environ 550 avis</span></div>
</div>

<p>Sa facturation se fait au volume de tickets, pas par agent. C'est un avantage quand tu ajoutes un collaborateur, et un inconvénient les semaines de forte affluence.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur environ 550 avis. Capterra : 4,6/5 sur environ 130 avis. Le sous-score « rapport qualité-prix » est le plus bas du profil, à 4,4. Reproches récurrents : facturation imprévisible en période de pic, tarif par ticket plus un tarif par interaction IA.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Gorgias (facturation mensuelle)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Starter</div>
<div class="pricing-plan-price">10 $<span>/mois</span></div>
<div class="pricing-plan-note">50 tickets, 0,40 $ le ticket supplémentaire</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Basic</div>
<div class="pricing-plan-price">60 $<span>/mois</span></div>
<div class="pricing-plan-note">300 tickets, 0,40 $ le ticket supplémentaire</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">360 $<span>/mois</span></div>
<div class="pricing-plan-note">2 000 tickets, 0,36 $ le ticket supplémentaire</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Gorgias</div>
<h3>Starter dès 10 $ par mois pour 50 tickets</h3>
<p>Les plans Advanced (900 $ par mois pour 5 000 tickets) et Enterprise sont sur devis. Avec la facturation annuelle, deux mois sont offerts. Vérifie sur la page officielle les conditions d'essai en vigueur, qui ne figurent pas dans les sources consultées.</p>
<div class="cta-trial-actions">
<a href="https://www.gorgias.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Voir les offres Gorgias →</a>
<span class="cta-trial-note">Dès 10 $ par mois, ticket au volume</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Actions Shopify directement dans le ticket (remboursement, annulation)</li>
<li><span class="pro-dot"></span>Facturation au ticket : ajouter un agent ne change pas le prix</li>
<li><span class="pro-dot"></span>Boîte partagée pour tous les canaux</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Dépassement facturé 0,36 à 0,40 $ par ticket : un forfait de 300 $ peut dépasser 1 000 $ les semaines de pic</li>
<li><span class="con-dot"></span>Chaque interaction IA est facturée en plus du ticket, jusqu'à 1,50 $ en dépassement</li>
<li><span class="con-dot"></span>Intégration Make non officielle, développée par un tiers</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Gorgias devient rentable quand plusieurs personnes traitent les tickets et que la boîte partagée leur fait gagner plus de temps que ce qu'elle coûte. Pour une boutique gérée par une seule personne, le montage Make seul est plus économique.</div>

<p>Une précision importante sur la liaison avec Make : l'application Gorgias dans Make est développée par une société tierce, Codex Solutions, et Make ne la maintient ni ne la supporte. Elle propose notamment la création de ticket, l'ajout de client et de tag. Si tu t'appuies dessus, prévois un plan B : l'API de Gorgias peut être appelée par un module HTTP de Make si l'application communautaire cesse d'être mise à jour.</p>

<p>Une alternative pour les très petites boutiques, d'après les comparatifs d'alternatives à Gorgias de 2026 : Help Scout pour les micro-boutiques (interface sobre, mais peu d'intégration e-commerce native), Freshdesk dont l'offre gratuite couvre jusqu'à 10 agents et dont les plans payants démarrent à 15 $ par utilisateur et par mois, ou Zendesk, à 55-115 $ par agent et par mois mais décrit comme peu rentable pour les petites boutiques.</p>

<hr class="sep"/>

<h2 id="prix">Combien ça coûte selon ton volume de tickets</h2>

<p>Calculons trois cas réels de boutiques, avec les tarifs de 2026. Les volumes de tickets sont des hypothèses de travail, à remplacer par les tiens.</p>

<table class="comparison-table">
<thead><tr><th>Situation</th><th>Montage</th><th>Coût mensuel estimé</th></tr></thead>
<tbody>
<tr><td>60 demandes par mois, une personne</td><td>Make Free + Shopify Flow + messagerie existante</td><td>0 $</td></tr>
<tr><td>250 demandes par mois, une personne</td><td>Make Core (9 $ en annuel)</td><td>9 à 10,59 $</td></tr>
<tr><td>250 demandes par mois, deux personnes</td><td>Gorgias Basic (60 $) + Make Core</td><td>Environ 70 $</td></tr>
<tr><td>1 800 demandes par mois, équipe</td><td>Gorgias Pro (360 $) + Make Core</td><td>Environ 370 $, plus les dépassements éventuels</td></tr>
</tbody>
</table>

<p>Le premier cas se règle avec zéro dépense : les 1 000 crédits gratuits couvrent les trois scénarios pour une soixantaine de demandes, et Flow est inclus dans ton abonnement Shopify. Le deuxième nécessite Core dès que la consommation dépasse les 1 000 crédits. Les deux derniers basculent vers Gorgias parce que le facteur limitant n'est plus le calcul, c'est le travail partagé.</p>

<p>Le coût par ticket traité donne une autre lecture. Avec Gorgias Basic, 60 $ pour 300 tickets font 0,20 $ par ticket inclus. Avec Make Core, 9 $ pour 10 000 crédits et six crédits par demande, on obtient environ 0,005 $ de crédits par demande traitée par le scénario. Les deux chiffres ne mesurent pas la même chose (le helpdesk fournit l'espace de travail, Make exécute l'automatisation), mais ils montrent pourquoi les deux se complètent plutôt que de s'exclure.</p>

<p>Pour mettre ces montants en regard de ce que l'automatisation évite, rappelle-toi les données de 2026 citées plus haut : un délai de rentabilité moyen de 75 jours pour un service client automatisé selon les compilations consultées, et 74 % des marchands Shopify qui déclarent un retour mesurable sur leurs déploiements d'IA. Ce sont des moyennes déclaratives, pas des garanties.</p>

<hr class="sep"/>

<h2 id="erreurs">Les pièges qui font rater ce montage</h2>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Rembourser automatiquement sans plafond :</strong> un scénario qui valide tous les remboursements ouvre la porte aux abus. Fixe un montant au-delà duquel un humain valide, et garde le déclenchement du remboursement manuel au début.</li>
<li>❌ <strong>Répondre à un email sans vérifier l'identité :</strong> donner le statut d'une commande à quiconque cite un numéro expose des données personnelles. Croise toujours le numéro avec l'email de la commande.</li>
<li>❌ <strong>Un seul scénario géant :</strong> la moindre erreur dans l'étape finale bloque aussi la première. Sépare les flux.</li>
<li>❌ <strong>Ne pas surveiller la consommation de crédits :</strong> un déclencheur planifié trop fréquent peut épuiser le quota du mois en quelques jours. Active les alertes d'usage dans Make.</li>
<li>❌ <strong>Compter sur l'application Gorgias tierce sans plan B :</strong> si elle cesse d'être maintenue, ton flux s'arrête. Garde l'appel direct à l'API en secours.</li>
</ul>
</div>

<p>Un dernier point, plus humain. Un client qui demande un retour est déjà un peu frustré. Une réponse automatique trop mécanique aggrave la situation. Écris tes emails comme si tu les envoyais toi-même : le prénom, la référence de la commande, ce qui va se passer, quand. Quatre lignes suffisent. Relis-les une fois par trimestre.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict par taille de boutique</h2>

<p>Le montage Make + Shopify Flow est un excellent point de départ pour une boutique tenue par une ou deux personnes : zéro à dix dollars par mois, une demi-journée de mise en place, et la fin du copier-coller quotidien. Sa valeur n'est pas l'intelligence, c'est la régularité : chaque demande reçoit une réponse correcte et chaque échéance est suivie. Il demande en échange une vérification soignée des règles de retour et un test de bout en bout des webhooks.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>Boutique naissante, moins de 100 demandes par mois</td>
<td>Make Free + Shopify Flow</td>
<td>Le quota gratuit couvre les trois scénarios ; aucun frais fixe</td>
</tr>
<tr>
<td>Boutique en croissance, 100 à 400 demandes par mois, une personne</td>
<td>Make Core (9 $ en annuel)</td>
<td>10 000 crédits donnent une large marge pour les relances et les tests</td>
</tr>
<tr>
<td>Deux personnes ou plus au service client</td>
<td>Gorgias Basic ou Pro + Make</td>
<td>La boîte partagée et les actions Shopify dans le ticket valent l'abonnement</td>
</tr>
<tr>
<td>Boutique à pics saisonniers très marqués</td>
<td>Helpdesk à tarif fixe par agent (Freshdesk, Zendesk) + Make</td>
<td>Évite les dépassements au ticket qui font exploser la facture</td>
</tr>
<tr>
<td>Boutique qui vend des produits à retour complexe (pièces détachées, sur mesure)</td>
<td>Règles écrites avec un juriste avant toute automatisation</td>
<td>Les exceptions légales au droit de rétractation s'appliquent catégorie par catégorie</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/generer-fiches-produits-shopify-make-2026/">Make pour générer ses fiches produits Shopify (2026)</a> — L'autre moitié de la boutique : le catalogue, avec la même architecture de scénarios.</li>
<li><a href="/blog/chatbot-ia-service-client-make-chatbase-dante-ai-2026/">Chatbot IA service client : Make, Chatbase ou Dante AI ?</a> — Si tu veux un assistant conversationnel en première ligne.</li>
<li><a href="/blog/repondre-avis-google-make-automatique-2026/">Make pour répondre aux avis Google automatiquement (2026)</a> — Traiter les retours publics avec la même discipline que les retours produits.</li>
<li><a href="/blog/analyser-sentiment-avis-clients-make-2026/">Analyser le sentiment de ses avis clients avec Make (2026)</a> — Exploiter les motifs de retour comme signal produit.</li>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n (2026) : lequel choisir pour automatiser ?</a> — Pour vérifier que Make est le bon moteur avant de construire.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Peut-on automatiser les retours Shopify avec Make ?</h3>
<p>Oui. Un scénario Make reçoit la demande de retour par webhook, relit la commande dans Shopify, applique tes règles d'éligibilité via un routeur, puis envoie les instructions au client ou crée un ticket pour un humain. Le plan gratuit (1 000 crédits par mois) suffit pour quelques dizaines de demandes.</p>
</div>

<div class="faq-item">
<h3>Shopify Flow suffit-il pour gérer le SAV ?</h3>
<p>Flow couvre bien les actions internes à Shopify (tags, alertes, annulations) et est disponible sans surcoût sur les plans courants d'après les comparatifs de 2026, mais il ne dialogue pas avec les outils extérieurs. Dès que tu dois écrire à un client, alimenter un helpdesk ou lire un formulaire externe, Make complète Flow.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Make pour un SAV e-commerce en 2026 ?</h3>
<p>Le plan gratuit donne 1 000 crédits par mois. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits, Pro 16 $. Une demande de retour consomme environ six à huit crédits selon la complexité du scénario.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Gorgias en 2026 ?</h3>
<p>Starter 10 $ par mois (50 tickets), Basic 60 $ (300 tickets), Pro 360 $ (2 000 tickets), Advanced 900 $ (5 000 tickets). Un ticket au-delà du forfait coûte 0,32 à 0,40 $, et les interactions IA sont facturées en plus. La facturation annuelle offre environ deux mois.</p>
</div>

<div class="faq-item">
<h3>Dans quel délai faut-il rembourser un client qui se rétracte ?</h3>
<p>D'après les guides juridiques consultés, le vendeur rembourse la totalité des sommes versées, frais de livraison compris, au plus tard 14 jours après avoir été informé de la décision du client. Le client dispose de 14 jours après réception pour se rétracter. Fais valider tes règles par un professionnel.</p>
</div>

<div class="faq-item">
<h3>Pourquoi mon scénario ne se déclenche-t-il pas à la création d'un retour ?</h3>
<p>Les discussions du forum développeurs de Shopify indiquent que le webhook de mise à jour de retour ne se déclenche pas de façon fiable, alors que celui de mise à jour de commande si. Le webhook de remboursement ne contient pas non plus les données client. Déclenche sur la commande puis relis l'état du retour.</p>
</div>

<div class="faq-item">
<h3>Faut-il une IA pour automatiser le SAV d'une boutique ?</h3>
<p>Non. Les règles d'éligibilité et la lecture du statut de commande se font sans IA. Un petit modèle de langage ne sert qu'à extraire un numéro de commande d'un message libre ou à classer un motif, pour un coût de l'ordre de 0,55 $ pour mille messages avec Claude Haiku 4.5 aux tarifs publics.</p>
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
      "name": "Peut-on automatiser les retours Shopify avec Make ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Un scénario Make reçoit la demande de retour par webhook, relit la commande dans Shopify, applique tes règles d'éligibilité via un routeur, puis envoie les instructions au client ou crée un ticket pour un humain. Le plan gratuit (1 000 crédits par mois) suffit pour quelques dizaines de demandes."
      }
    },
    {
      "@type": "Question",
      "name": "Shopify Flow suffit-il pour gérer le SAV ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Flow couvre bien les actions internes à Shopify (tags, alertes, annulations) et est disponible sans surcoût sur les plans courants d'après les comparatifs de 2026, mais il ne dialogue pas avec les outils extérieurs. Dès que tu dois écrire à un client, alimenter un helpdesk ou lire un formulaire externe, Make complète Flow."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Make pour un SAV e-commerce en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Le plan gratuit donne 1 000 crédits par mois. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits, Pro 16 $. Une demande de retour consomme environ six à huit crédits selon la complexité du scénario."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Gorgias en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Starter 10 $ par mois (50 tickets), Basic 60 $ (300 tickets), Pro 360 $ (2 000 tickets), Advanced 900 $ (5 000 tickets). Un ticket au-delà du forfait coûte 0,32 à 0,40 $, et les interactions IA sont facturées en plus. La facturation annuelle offre environ deux mois."
      }
    },
    {
      "@type": "Question",
      "name": "Dans quel délai faut-il rembourser un client qui se rétracte ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "D'après les guides juridiques consultés, le vendeur rembourse la totalité des sommes versées, frais de livraison compris, au plus tard 14 jours après avoir été informé de la décision du client. Le client dispose de 14 jours après réception pour se rétracter. Fais valider tes règles par un professionnel."
      }
    },
    {
      "@type": "Question",
      "name": "Pourquoi mon scénario ne se déclenche-t-il pas à la création d'un retour ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Les discussions du forum développeurs de Shopify indiquent que le webhook de mise à jour de retour ne se déclenche pas de façon fiable, alors que celui de mise à jour de commande si. Le webhook de remboursement ne contient pas non plus les données client. Déclenche sur la commande puis relis l'état du retour."
      }
    },
    {
      "@type": "Question",
      "name": "Faut-il une IA pour automatiser le SAV d'une boutique ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Les règles d'éligibilité et la lecture du statut de commande se font sans IA. Un petit modèle de langage ne sert qu'à extraire un numéro de commande d'un message libre ou à classer un motif, pour un coût de l'ordre de 0,55 $ pour mille messages avec Claude Haiku 4.5 aux tarifs publics."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make et Shopify Flow absorbent suivi de colis, demandes de retour et alertes de remboursement pour 0 à 10 $ par mois ; Gorgias ne se justifie que quand plusieurs personnes traitent les tickets, et les règles de retour doivent respecter le délai légal de 14 jours.</p>
</div>
</footer>

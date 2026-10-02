---
title: "Automatiser sa newsletter hebdomadaire avec Make (2026)"
sujet: "Newsletter automatisée"
description: "Make + Mailchimp + Notion pour sortir ta newsletter chaque semaine sans la rédiger à la main. Prix réels 2026, pièges des modules et validation humaine."
permalink: automatiser-newsletter-hebdomadaire-make-mailchimp-2026
date: 2026-10-02
outils: ["Make", "Mailchimp"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: [make, mailchimp, newsletter, notion, automatisation newsletter, email marketing, rgpd newsletter, campagne hebdomadaire, "2026"]
readingTime: "23 min"
charte: rich
accent: "#0E7490"
kicker: "AUTOMATISATION · OCTOBRE 2026"
standfirst: "Tu as promis une newsletter chaque semaine et le jeudi soir, la page est vide. Voici le montage Make qui rassemble tes contenus dans Notion, assemble le brouillon dans Mailchimp, te l'envoie en test et n'expédie rien sans ton feu vert, ce qu'il coûte réellement en 2026 (dès 0 $ côté Make, 13 $ côté Mailchimp) et les pièges que les tutoriels passent sous silence."
keywords: [automatiser newsletter, make mailchimp, newsletter hebdomadaire automatique, mailchimp prix 2026, make notion newsletter, programmer une newsletter, newsletter rgpd, mailchimp plan gratuit 2026]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Le jeudi à 17 heures, tu ouvres l'éditeur de ta newsletter. Il y a trois liens dans un onglet, une idée dans les notes de ton téléphone, un article que tu voulais commenter et une page blanche. Tu l'as promise pour demain matin. Tu sais exactement comment ça se termine : un envoi bâclé, ou pas d'envoi du tout.</p>

<p>Une newsletter hebdomadaire ne s'effondre presque jamais faute d'idées. Elle s'effondre faute de processus : collecter, trier, assembler, relire, programmer, envoyer, mesurer. Sept tâches de nature différente, dont une seule demande vraiment ton cerveau. Les six autres sont de la logistique, et la logistique s'automatise.</p>

<p>Les questions qu'on se pose vraiment sont simples. Peut-on automatiser une newsletter sans perdre sa voix ? Quel outil d'emailing garder, et combien ça coûte en 2026 ? Faut-il une IA pour rédiger ? Et que dit la réglementation sur les envois ? Cet article répond avec des chiffres vérifiés en octobre 2026 : les tarifs de Make et de Mailchimp, les changements récents du plan gratuit de Mailchimp, les limites documentées du module Make, et les règles de la CNIL.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> l'architecture d'une newsletter hebdomadaire en deux scénarios (collecte et assemblage), la place de Notion et d'un modèle de langage, le coût réel de Make et de Mailchimp en 2026, les pièges du module Mailchimp, le cadre CNIL, un comparatif avec les plateformes concurrentes et un verdict par profil d'éditeur.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#probleme">Pourquoi une newsletter hebdomadaire s'essouffle</a></li>
<li><a href="#criteres">5 critères d'une newsletter automatisée qui reste la tienne</a></li>
<li><a href="#notion">Notion : la salle de rédaction où tout s'accumule</a></li>
<li><a href="#make">Make : le chef d'orchestre du jeudi</a></li>
<li><a href="#mailchimp">Mailchimp : l'envoi, et ce qui a changé en 2026</a></li>
<li><a href="#scenarios">Les deux scénarios, module par module</a></li>
<li><a href="#ia">Où placer l'IA sans perdre ta voix</a></li>
<li><a href="#pieges">Les limites documentées du module Mailchimp dans Make</a></li>
<li><a href="#loi">Cadre CNIL : consentement, désinscription, conservation</a></li>
<li><a href="#prix">Prix et plans : combien coûte ce montage selon ta liste</a></li>
<li><a href="#alternatives">Quand changer de plateforme plutôt que d'ajouter des scénarios</a></li>
<li><a href="#verdict">Verdict par profil d'éditeur</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="probleme">Pourquoi une newsletter hebdomadaire s'essouffle</h2>

<p>Le rythme hebdomadaire est celui qui crée l'habitude chez les lecteurs, et celui qui épuise le plus vite l'éditeur. Chaque numéro suppose quatre étapes de logistique avant même d'écrire une ligne : retrouver les sources de la semaine, les trier, les mettre en forme dans un modèle, vérifier les liens. Puis viennent la programmation, l'envoi et la lecture des statistiques.</p>

<p>Le coût est invisible parce qu'il est éparpillé. Dix minutes à chercher un lien, quinze à recoller un bloc d'image, vingt à rattraper une mise en forme cassée sur mobile. Une heure et demie de plomberie pour vingt minutes d'écriture réelle. L'automatisation vise cette plomberie, pas l'écriture.</p>

<div class="pullquote">"Une newsletter régulière n'est pas une newsletter mieux écrite. C'est une newsletter dont la logistique ne dépend plus de ton humeur du jeudi."</div>

<p>Un point de cadrage honnête. Les benchmarks de 2026 montrent qu'un taux d'ouverture « moyen » de 35 à 42 % pour les newsletters, tel que rapporté par les plateformes d'emailing, est gonflé par la protection de la vie privée d'Apple Mail, qui représente environ 49 % des ouvertures suivies et fabrique des ouvertures automatiques. Les sources consultées estiment que l'ouverture réelle se situe plutôt entre 25 et 40 % selon la liste et la thématique, et que le clic est un meilleur indicateur : 1,69 à 2,09 % en moyenne pour les envois ponctuels. Ne juge donc pas ton montage sur l'ouverture seule.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères d'une newsletter automatisée qui reste la tienne</h3>
<ul>
<li><span class="need-number">1</span> <strong>Une validation humaine avant l'envoi :</strong> le scénario prépare et teste, il n'expédie jamais seul. Une erreur envoyée à toute la liste ne se rattrape pas.</li>
<li><span class="need-number">2</span> <strong>Une collecte continue :</strong> les contenus s'ajoutent à une base tout au long de la semaine, au fil de l'eau, pas le jeudi soir en urgence.</li>
<li><span class="need-number">3</span> <strong>Un modèle HTML figé :</strong> la mise en forme est fixée une fois, et le scénario ne remplit que des emplacements. C'est ce qui évite les casses de présentation.</li>
<li><span class="need-number">4</span> <strong>Un envoi de test systématique :</strong> chaque numéro arrive d'abord dans ta boîte, avec un objet préfixé « TEST ».</li>
<li><span class="need-number">5</span> <strong>Un coût mensuel connu :</strong> crédits Make, abonnement d'emailing, appel IA éventuel. Une newsletter gratuite à produire peut coûter cher à envoyer.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="notion">Notion : la salle de rédaction où tout s'accumule</h2>

<p>Le cœur du montage est une base de données Notion, qu'on peut appeler « Numéros ». Chaque ligne est un contenu candidat : un lien à partager, une idée de paragraphe, une citation, un chiffre de la semaine. Les propriétés restent minimales : titre, type de bloc (lien, analyse, outil de la semaine), texte court, URL, statut (idée, prêt, publié) et semaine cible.</p>

<p>Tu alimentes cette base au fil de l'eau, depuis ton téléphone ou ton navigateur. Le jeudi, tu n'écris pas : tu passes en revue les lignes marquées « prêt » et tu ajustes. Le scénario de collecte lit uniquement celles-là.</p>

<p>La question du déclencheur mérite une précision. Notion ne propose pas, historiquement, d'événement « une ligne a changé » en temps réel : les scénarios Make interrogent donc la base à intervalles réguliers (polling), et chaque interrogation consomme un crédit, même sans nouveauté. Un contrôle toutes les cinq minutes représente 288 crédits par jour. Un article du blog de Make présente aussi des webhooks Notion à brancher dans les scénarios : vérifie dans ton compte s'ils sont disponibles pour ton plan Notion avant de choisir.</p>

<div class="gem-box">
<strong>La pépite :</strong> pour une newsletter hebdomadaire, tu n'as besoin d'aucun déclencheur en temps réel. Un seul passage planifié le jeudi à l'heure de ton choix lit la base et assemble le numéro. Ce passage coûte quelques crédits par semaine, contre des centaines par jour pour un polling permanent.
</div>

<hr class="sep"/>

<h2 id="make">Make : le chef d'orchestre du jeudi</h2>

<p>Make est la plateforme d'automatisation visuelle qui relie Notion, Mailchimp et un éventuel modèle de langage. Chaque scénario est une chaîne de modules. Un module exécuté consomme en règle générale un crédit : un scénario de dix modules, lancé une fois par semaine, représente environ quarante crédits par mois. C'est dérisoire devant les 1 000 crédits gratuits.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;color:#fff;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation visuelle — le chef d'orchestre de la newsletter</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2, 273 avis</span></div>
</div>

<p>Pour un usage hebdomadaire, Make est presque gratuit. Son prix n'entre en jeu que si tu multiplies les newsletters (plusieurs titres, plusieurs langues) ou si tu ajoutes des scénarios de suivi des abonnés.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 273 avis. Capterra : 4,8/5 sur 406 avis. Points récurrents : constructeur visuel, branchements réels, webhooks flexibles. Reproches récurrents : facturation à l'opération qui grimpe sur les gros volumes, courbe d'apprentissage plus raide que Zapier, pas de chat en direct pour le support.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make (facturation annuelle)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits par mois : largement assez pour un numéro hebdomadaire</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">9 $<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits, 10,59 $ en mensuel</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16 $<span>/mois</span></div>
<div class="pricing-plan-note">Exécution prioritaire, variables personnalisées</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent : 1 000 crédits par mois</h3>
<p>Pas de limite de durée sur le plan Free. Un scénario hebdomadaire de dix modules consomme environ quarante crédits par mois : tu peux construire et faire tourner tout le montage sans payer Make. Core dès 9 $ par mois en facturation annuelle.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan gratuit permanent, Core dès 9 $</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Un scénario hebdomadaire reste dans le quota gratuit</li>
<li><span class="pro-dot"></span>Modules Notion et Mailchimp natifs, sans code</li>
<li><span class="pro-dot"></span>Planification précise (jour, heure) et routeur pour les cas particuliers</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Le polling permanent consomme des crédits même sans nouveauté</li>
<li><span class="con-dot"></span>Le mapping de contenu dans Mailchimp demande de la rigueur (voir plus bas)</li>
<li><span class="con-dot"></span>Pas de chat en direct sur les petits plans</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Pour une newsletter hebdomadaire, Make coûte zéro. Le vrai coût du montage est ailleurs : dans l'abonnement de la plateforme d'emailing, et dans le temps de mise en place du modèle HTML.</div>

<hr class="sep"/>

<h2 id="mailchimp">Mailchimp : l'envoi, et ce qui a changé en 2026</h2>

<p>Mailchimp reste la plateforme d'emailing la plus répandue. Son avantage pour ce montage : le module Make couvre la création de campagne en brouillon et l'envoi depuis un brouillon enregistré. Son inconvénient en 2026 : un plan gratuit qui n'en est presque plus un.</p>

<p>D'après les comparatifs tarifaires et les analyses de changements consultés, Mailchimp a ramené son plan gratuit de 500 contacts et 1 000 envois par mois à 250 contacts et 500 envois, avec des changements effectifs à partir du 17 février 2026 selon l'un des relevés, et une limite journalière de 250 envois. Les workflows d'automatisation et les emails programmés n'y sont plus disponibles. Conséquence directe pour toi : si tu veux que ta newsletter parte à une heure précise, le plan gratuit ne convient plus, et tu dois prendre Essentials au minimum. Si tu déclenches l'envoi toi-même depuis Make, la programmation devient moins critique, mais les limites de contacts et d'envois restent.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FFE01B;color:#241C15;">Mc</div>
<div class="tool-card-meta">
<div class="tool-card-name">Mailchimp</div>
<div class="tool-card-type">Plateforme d'emailing — l'envoi et les statistiques</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,3/5</div><span class="tool-score-label">G2, près de 13 000 avis</span></div>
</div>

<div class="ratings-block">
<p>G2 : 4,3/5 sur près de 13 000 avis. Capterra : 4,5/5 sur plus de 17 000 avis. Points récurrents : interface facile, rapidité de création d'une campagne, qualité des modèles, programmation selon le fuseau du destinataire. Reproches récurrents : tarification qui grimpe avec la liste (« Expensive » cité dans 81 avis G2), segmentation avancée limitée, facturation des contacts désabonnés et des doublons.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Mailchimp (tarifs de départ, 500 contacts)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">250 contacts, 500 envois, sans automatisation</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Essentials</div>
<div class="pricing-plan-price">13 $<span>/mois</span></div>
<div class="pricing-plan-note">Sans logo Mailchimp, tests A/B, support email et chat</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Standard</div>
<div class="pricing-plan-price">20 $<span>/mois</span></div>
<div class="pricing-plan-note">Automatisations multi-étapes, contenu dynamique, optimisation de l'heure d'envoi</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Mailchimp</div>
<h3>Plan gratuit limité à 250 contacts et 500 envois</h3>
<p>Le plan Free permet de valider le montage sur une petite liste, mais sans automatisation ni programmation. Vérifie sur la page officielle les conditions d'essai des plans payants, qui ne figurent pas dans les sources consultées. Essentials dès 13 $ par mois pour 500 contacts.</p>
<div class="cta-trial-actions">
<a href="https://mailchimp.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Voir les offres Mailchimp →</a>
<span class="cta-trial-note">Gratuit jusqu'à 250 contacts, payant dès 13 $</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Interface connue, statistiques lisibles, bibliothèque de modèles</li>
<li><span class="pro-dot"></span>Module Make pour créer un brouillon et envoyer depuis un brouillon</li>
<li><span class="pro-dot"></span>Envoi de test intégré avant la diffusion</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Le tarif grimpe vite avec la liste : 75 $ par mois à 5 000 contacts en Essentials</li>
<li><span class="con-dot"></span>Les contacts désabonnés et les doublons sont facturés</li>
<li><span class="con-dot"></span>Dépense réelle souvent 20 à 40 % au-dessus du prix affiché, d'après les sources consultées</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Mailchimp convient jusqu'à quelques milliers d'abonnés si tu acceptes un tarif qui monte avec la liste. Sur une petite liste, le plan gratuit ne suffit plus pour un envoi programmé : compte au moins 13 $ par mois.</div>

<hr class="sep"/>

<h2 id="scenarios">Les deux scénarios, module par module</h2>

<p>Comme dans les autres montages Make que nous avons décrits, la règle est de séparer les flux. Ici : un scénario d'assemblage planifié, et un scénario de suivi après envoi. Le premier prépare, le second observe.</p>

<figure class="workflow-figure">
<div class="wf-label">Newsletter hebdomadaire — assemblage planifié, validation humaine, suivi</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 230" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="230" fill="#fafaf8" rx="10"/>
  <rect x="15" y="60" width="165" height="100" rx="8" fill="#111" opacity="0.06"/>
  <rect x="15" y="60" width="165" height="100" rx="8" fill="none" stroke="#111" stroke-width="1.5"/>
  <text x="97" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111">1. COLLECTE</text>
  <text x="97" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Base Notion « Numéros »</text>
  <text x="97" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Statut « prêt »</text>
  <text x="97" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Alimentée au fil de la semaine</text>
  <line x1="180" y1="110" x2="205" y2="110" stroke="#0E7490" stroke-width="1.5" marker-end="url(#a03)"/>
  <rect x="205" y="60" width="165" height="100" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="205" y="60" width="165" height="100" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="287" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">2. ASSEMBLAGE</text>
  <text x="287" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Make, jeudi à heure fixe</text>
  <text x="287" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">HTML rempli dans le modèle</text>
  <text x="287" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Environ 10 crédits par numéro</text>
  <line x1="370" y1="110" x2="395" y2="110" stroke="#0E7490" stroke-width="1.5" marker-end="url(#a03)"/>
  <rect x="395" y="60" width="165" height="100" rx="8" fill="#B45309" opacity="0.08"/>
  <rect x="395" y="60" width="165" height="100" rx="8" fill="none" stroke="#B45309" stroke-width="1.5"/>
  <text x="477" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#92400e">3. VALIDATION</text>
  <text x="477" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Brouillon + envoi de test</text>
  <text x="477" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Tu relis, tu cliques envoyer</text>
  <text x="477" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Aucun envoi sans toi</text>
  <line x1="560" y1="110" x2="585" y2="110" stroke="#0E7490" stroke-width="1.5" marker-end="url(#a03)"/>
  <rect x="585" y="60" width="140" height="100" rx="8" fill="#0E7490" opacity="0.08"/>
  <rect x="585" y="60" width="140" height="100" rx="8" fill="none" stroke="#0E7490" stroke-width="1.5"/>
  <text x="655" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0E7490">4. SUIVI</text>
  <text x="655" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Statut « publié »</text>
  <text x="655" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Clics notés dans Notion</text>
  <text x="655" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Scénario séparé</text>
  <defs>
    <marker id="a03" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#0E7490"/>
    </marker>
  </defs>
  <text x="370" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">La logistique est automatisée, la décision d'envoyer reste humaine</text>
</svg>
<figcaption>Données : tarifs Make et Mailchimp consultés en octobre 2026, documentation des modules Make, estimations de consommation de crédits</figcaption>
</figure>

<h3>Scénario 1 : l'assemblage du jeudi</h3>

<ul>
<li><strong>Déclencheur planifié :</strong> une exécution hebdomadaire, le jeudi à l'heure de ton choix. Pas de polling.</li>
<li><strong>Lecture de la base Notion :</strong> recherche des lignes au statut « prêt » dont la semaine cible est la semaine en cours.</li>
<li><strong>Agrégation :</strong> regroupe les lignes par type de bloc (lien, analyse, outil de la semaine) pour les placer dans les bonnes zones du modèle.</li>
<li><strong>Assemblage du HTML :</strong> remplit un modèle figé avec les textes et les liens. Le modèle contient la structure, les couleurs et le pied de page légal ; le scénario ne touche qu'aux emplacements.</li>
<li><strong>Création de la campagne Mailchimp :</strong> crée un brouillon avec l'objet, l'expéditeur et la liste de destinataires.</li>
<li><strong>Injection du contenu :</strong> écrit le HTML assemblé dans la campagne.</li>
<li><strong>Envoi de test :</strong> envoie le brouillon à ton adresse, objet préfixé « TEST ».</li>
<li><strong>Notification :</strong> te prévient que le brouillon est prêt, avec le lien direct vers la campagne.</li>
</ul>

<p>Ce scénario compte environ dix modules : dix crédits par numéro, soit une quarantaine par mois. Tu relis, tu corriges, tu cliques sur envoyer dans Mailchimp. L'envoi lui-même reste une décision manuelle, volontairement.</p>

<h3>Scénario 2 : le suivi après envoi</h3>

<p>Un second scénario, exécuté le lendemain, lit les statistiques de la campagne (clics, désabonnements), les écrit dans la ligne Notion correspondante et passe les lignes utilisées au statut « publié ». Il t'évite d'utiliser des tableaux de bord séparés, et fait remonter dans la même base les contenus qui ont fonctionné.</p>

<table class="comparison-table">
<thead><tr><th>Étape</th><th>Modules Make</th><th>Crédits par exécution (estimation)</th><th>Fréquence</th></tr></thead>
<tbody>
<tr><td>Assemblage du jeudi</td><td>Planification, lecture Notion, agrégation, HTML, création campagne, contenu, test, notification</td><td>Environ 10</td><td>1 fois par semaine</td></tr>
<tr><td>Suivi du vendredi</td><td>Lecture des stats, mise à jour Notion, changement de statut</td><td>Environ 5 à 8</td><td>1 fois par semaine</td></tr>
<tr><td>Total mensuel</td><td>—</td><td>Environ 60 à 75</td><td>4 à 5 numéros</td></tr>
</tbody>
</table>

<p>Ces chiffres sont des estimations calculées à partir du principe d'un crédit par module exécuté, pas des mesures. Teste le scénario sur le plan gratuit et lis la consommation réelle dans l'historique avant de dimensionner quoi que ce soit.</p>

<hr class="sep"/>

<h2 id="ia">Où placer l'IA sans perdre ta voix</h2>

<p>L'IA est optionnelle dans ce montage. Trois usages seulement se justifient. Le premier : résumer en deux lignes un article que tu partages, pour le bloc « lien de la semaine ». Le deuxième : proposer trois objets d'email que tu choisis ou rejettes. Le troisième : vérifier l'orthographe et la cohérence du numéro avant le test.</p>

<p>Ce que l'IA ne devrait pas faire : écrire l'édito. C'est le seul passage qui porte ta voix, et c'est lui que les lecteurs reconnaissent. Une newsletter dont l'édito est généré se remarque, et se désabonne.</p>

<p>Côté coût, un petit modèle suffit. Avec Claude Haiku 4.5, aux tarifs publics de 1 $ par million de tokens en entrée et 5 $ en sortie, résumer dix liens de 1 000 tokens chacun en 100 tokens de sortie revient à environ 0,015 $ par numéro. L'IA coûte quelques centimes par mois. C'est un calcul indicatif à partir des tarifs publics, à ajuster selon la longueur réelle des articles résumés.</p>

<div class="gem-box">
<strong>La pépite :</strong> branche la collecte sur ta veille. Si tu as déjà un flux d'articles qui alimente une base, <a href="/blog/automatiser-veille-technologique-make-2026/">le scénario de veille technologique avec Make</a> peut déposer directement les liens candidats dans la base « Numéros ». Tu ne cherches plus, tu choisis.
</div>

<p>Pour les visuels qui accompagnent chaque numéro, <a href="/blog/automatiser-visuels-reseaux-sociaux-make-2026/">l'article sur l'automatisation des visuels de réseaux sociaux</a> décrit une chaîne réutilisable pour générer une image d'en-tête par numéro.</p>

<hr class="sep"/>

<h2 id="pieges">Les limites documentées du module Mailchimp dans Make</h2>

<p>C'est ici que les tutoriels simples cachent des difficultés. Les discussions de la communauté Make recensent des problèmes récurrents autour de la création de campagnes.</p>

<div class="redflag-box">
<strong>Pièges documentés par la communauté Make</strong>
<ul>
<li>❌ <strong>Le modèle indiqué à la création n'est pas toujours appliqué :</strong> des utilisateurs rapportent que, après avoir renseigné un identifiant de modèle dans le module de création de campagne, le modèle n'apparaît pas dans Mailchimp. Vérifie le résultat du premier test avant de t'y fier.</li>
<li>❌ <strong>Pas de module simple pour remplir texte et images :</strong> la modification du contenu d'un modèle passe par un module qui exige que les balises HTML soient déjà posées dans le modèle. Prépare le modèle avec des emplacements balisés avant de construire le scénario.</li>
<li>❌ <strong>Le contenu ne se modifie que sur certains statuts :</strong> l'erreur « Can only set content on campaigns with status save, paused, or scheduled » apparaît quand on tente d'écrire dans une campagne dont le statut ne le permet pas. Écris le contenu juste après la création du brouillon, jamais après l'envoi.</li>
<li>❌ <strong>Un scénario peut s'exécuter sans mettre à jour le contenu :</strong> le module d'édition renvoie parfois un succès sans que le contenu ait changé. D'où l'envoi de test systématique, qui sert de contrôle de bout en bout.</li>
</ul>
</div>

<p>Ces quatre points justifient le critère du départ : un montage qui n'envoie jamais seul. Si un module échoue silencieusement, le test t'arrive vide ou cassé, et tu le vois avant tes lecteurs. Le même principe s'applique à tous les montages que nous avons décrits, jusqu'aux <a href="/blog/make-ai-agents-autonomie-risques-2026/">agents Make plus autonomes</a> : plus l'automate agit seul, plus le contrôle doit être indépendant.</p>

<div class="pullquote">"Un module qui réussit sans rien écrire ne déclenche aucune alerte. Seul l'envoi de test te le dit."</div>

<hr class="sep"/>

<h2 id="loi">Cadre CNIL : consentement, désinscription, conservation</h2>

<p>Une newsletter est de la prospection ou de l'information par voie électronique, et le cadre dépend de ton public. D'après les guides de conformité consultés, qui s'appuient sur la CNIL et le RGPD : en B2C, le consentement explicite préalable est obligatoire, la personne doit avoir clairement accepté de recevoir tes messages. En B2B, l'envoi est possible sans consentement préalable sur la base de l'intérêt légitime, à condition de cibler des professionnels en lien avec ton offre, de les informer dès le premier contact et de leur offrir un droit d'opposition.</p>

<p>Dans les deux cas, chaque email doit contenir un lien de désinscription qui fonctionne en un clic, sans connexion ni formulaire, ainsi qu'une identité d'expéditeur claire. Pour les prospects inactifs, la durée de conservation citée par les sources est de trois ans. Ces points sont des synthèses, pas un avis juridique : fais valider ton dispositif par un professionnel.</p>

<div class="redflag-box">
<strong>Ce que le montage ne fait pas à ta place</strong>
<ul>
<li>❌ <strong>Il ne collecte pas de consentement :</strong> le formulaire d'inscription et la preuve d'opt-in restent ta responsabilité.</li>
<li>❌ <strong>Il ne nettoie pas ta liste :</strong> Mailchimp facture les contacts désabonnés et les doublons, d'après les sources consultées. Prévois un nettoyage périodique, sinon ton tarif grimpe sans raison.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="prix">Prix et plans : combien coûte ce montage selon ta liste</h2>

<p>Le calcul est dominé par l'emailing, pas par l'automatisation. Voici trois cas avec les tarifs de 2026 pour une liste de contacts donnée. Les tailles de liste sont des hypothèses de travail.</p>

<table class="comparison-table">
<thead><tr><th>Liste</th><th>Make</th><th>Mailchimp</th><th>Total mensuel estimé</th></tr></thead>
<tbody>
<tr><td>200 contacts, test du montage</td><td>Free (0 $)</td><td>Free (0 $), sans programmation</td><td>0 $</td></tr>
<tr><td>500 contacts</td><td>Free (0 $)</td><td>Essentials 13 $</td><td>13 $</td></tr>
<tr><td>5 000 contacts</td><td>Free (0 $)</td><td>Essentials 75 $</td><td>75 $</td></tr>
<tr><td>10 000 contacts</td><td>Free (0 $)</td><td>Essentials 110 $</td><td>110 $</td></tr>
</tbody>
</table>

<p>Le constat est net : Make reste gratuit dans tous les cas, parce qu'un scénario hebdomadaire consomme moins de 100 crédits par mois. Le poste de dépense, c'est la plateforme d'emailing. À 5 000 contacts, 75 $ par mois en Essentials, jusqu'à 100 $ en Standard, et probablement 20 à 40 % de plus une fois comptés les désabonnés et les options, d'après les analyses consultées.</p>

<p>Pour mesurer ce que vaut cette dépense, regarde ton taux de clic plutôt que d'ouverture : les relevés de 2026 situent le clic moyen d'un envoi ponctuel entre 1,69 et 2,09 %. Sur 5 000 abonnés, cela représente environ 85 à 105 clics par numéro. À toi de voir si ces clics valent 75 $ par mois ; c'est la bonne question avant d'ajouter des scénarios.</p>

<hr class="sep"/>

<h2 id="alternatives">Quand changer de plateforme plutôt que d'ajouter des scénarios</h2>

<p>Si ta liste grossit et que la facture Mailchimp monte, le montage Make s'adapte à une autre plateforme d'envoi : seul le module d'envoi change. Notre <a href="/blog/activecampaign-klaviyo-mailchimp-email-marketing-ia-2026/">comparatif ActiveCampaign, Klaviyo et Mailchimp</a> détaille les tarifs et les usages de trois des plateformes principales, et notre <a href="/blog/outils-ia-newsletter-2026/">panorama des outils IA pour la newsletter</a> couvre Beehiiv, Brevo et d'autres solutions orientées éditeurs.</p>

<p>Trois signaux doivent t'alerter. Le premier : tu passes plus de temps à contourner les limites du module Mailchimp qu'à écrire. Le deuxième : tu as besoin d'automatisations d'abonné (séquence de bienvenue, segments) que le plan gratuit n'offre plus. Le troisième : ta facture dépasse ce que tes clics justifient.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict par profil d'éditeur</h2>

<p>Le montage Make + Notion + Mailchimp convient très bien à un éditeur seul qui sort un numéro par semaine : Make gratuit, un abonnement d'emailing de 13 à 75 $, et une validation humaine qui protège ta liste. Sa valeur n'est pas la rapidité d'écriture, c'est la régularité : le numéro est prêt à relire le jeudi, qu'il pleuve ou non. Il demande en échange un modèle HTML soigné et des tests de bout en bout.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>Éditeur débutant, moins de 250 abonnés</td>
<td>Make Free + Mailchimp Free</td>
<td>Gratuit pour valider le montage ; envoi manuel faute de programmation</td>
</tr>
<tr>
<td>Éditeur régulier, 500 à 2 000 abonnés</td>
<td>Make Free + Mailchimp Essentials</td>
<td>Programmation et logo retiré pour 13 $ de départ ; Make reste gratuit</td>
</tr>
<tr>
<td>Liste de 5 000 abonnés ou plus</td>
<td>Comparer plusieurs plateformes avant de payer</td>
<td>75 $ à 5 000 contacts en Essentials : la facture justifie un benchmark</td>
</tr>
<tr>
<td>Newsletter payante ou communauté</td>
<td>Plateforme orientée éditeurs (Beehiiv, par exemple)</td>
<td>Les outils d'abonnement payant sont natifs, pas à reconstruire avec Make</td>
</tr>
<tr>
<td>Éditeur qui veut tout déléguer à l'IA</td>
<td>Garder l'édito humain</td>
<td>La voix est ce que le lecteur reconnaît et ce qui retient l'abonné</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/outils-ia-newsletter-2026/">6 outils IA testés pour automatiser sa newsletter (2026)</a> — Les plateformes d'édition de newsletter comparées.</li>
<li><a href="/blog/activecampaign-klaviyo-mailchimp-email-marketing-ia-2026/">Email marketing IA : Klaviyo, ActiveCampaign ou Mailchimp</a> — Pour choisir la plateforme d'envoi avant de brancher Make.</li>
<li><a href="/blog/automatiser-veille-technologique-make-2026/">Automatiser sa veille technologique avec Make (2026)</a> — Alimenter la base de contenus sans chercher à la main.</li>
<li><a href="/blog/automatiser-visuels-reseaux-sociaux-make-2026/">Automatiser ses visuels réseaux sociaux avec Make (2026)</a> — Générer l'image d'en-tête de chaque numéro.</li>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n (2026) : lequel choisir pour automatiser ?</a> — Pour vérifier que Make est le bon moteur avant de construire.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Peut-on automatiser une newsletter avec Make et Mailchimp ?</h3>
<p>Oui. Un scénario Make planifié lit une base de contenus (Notion, par exemple), assemble le HTML, crée un brouillon de campagne dans Mailchimp, y injecte le contenu et t'envoie un test. Il est prudent de garder l'envoi final manuel, car certains modules peuvent réussir sans écrire le contenu.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Make pour une newsletter hebdomadaire ?</h3>
<p>Rien dans la plupart des cas. Le plan gratuit donne 1 000 crédits par mois, et un scénario hebdomadaire de dix modules en consomme environ quarante. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits.</p>
</div>

<div class="faq-item">
<h3>Le plan gratuit de Mailchimp suffit-il en 2026 ?</h3>
<p>Seulement pour tester. D'après les relevés consultés, le plan gratuit est limité à 250 contacts et 500 envois par mois, avec une limite journalière de 250 envois, et il n'inclut plus d'automatisation ni d'emails programmés. Pour programmer un envoi, il faut au minimum Essentials, dès 13 $ par mois.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Mailchimp selon la taille de la liste ?</h3>
<p>D'après les comparatifs de 2026, Essentials coûte 13 $ par mois à 500 contacts, 75 $ à 5 000 contacts et 110 $ à 10 000 contacts. Standard coûte 20 $, 100 $ et 135 $ aux mêmes paliers. La dépense réelle est souvent supérieure de 20 à 40 % à cause des désabonnés et des doublons.</p>
</div>

<div class="faq-item">
<h3>Faut-il une IA pour écrire sa newsletter automatiquement ?</h3>
<p>Non, et l'édito ne devrait pas être généré. Un petit modèle sert utilement à résumer des liens, proposer des objets d'email ou relire le numéro. Avec Claude Haiku 4.5, résumer dix articles revient à environ 0,015 $ par numéro aux tarifs publics.</p>
</div>

<div class="faq-item">
<h3>Quelles règles légales pour envoyer une newsletter en France ?</h3>
<p>D'après les guides consultés, le consentement explicite est requis en B2C, l'intérêt légitime avec droit d'opposition suffit en B2B. Chaque email doit contenir un lien de désinscription en un clic et une identité d'expéditeur claire. Fais valider ton dispositif par un professionnel.</p>
</div>

<div class="faq-item">
<h3>Pourquoi mon scénario Make ne met-il pas à jour le contenu de la campagne ?</h3>
<p>Les discussions de la communauté Make signalent que le contenu ne peut être écrit que sur une campagne au statut enregistré, en pause ou programmé, que le modèle indiqué à la création n'est pas toujours appliqué, et que le module peut réussir sans modifier le contenu. Un envoi de test détecte ces cas.</p>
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
      "name": "Peut-on automatiser une newsletter avec Make et Mailchimp ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Un scénario Make planifié lit une base de contenus (Notion, par exemple), assemble le HTML, crée un brouillon de campagne dans Mailchimp, y injecte le contenu et t'envoie un test. Il est prudent de garder l'envoi final manuel, car certains modules peuvent réussir sans écrire le contenu."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Make pour une newsletter hebdomadaire ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Rien dans la plupart des cas. Le plan gratuit donne 1 000 crédits par mois, et un scénario hebdomadaire de dix modules en consomme environ quarante. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits."
      }
    },
    {
      "@type": "Question",
      "name": "Le plan gratuit de Mailchimp suffit-il en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Seulement pour tester. D'après les relevés consultés, le plan gratuit est limité à 250 contacts et 500 envois par mois, avec une limite journalière de 250 envois, et il n'inclut plus d'automatisation ni d'emails programmés. Pour programmer un envoi, il faut au minimum Essentials, dès 13 $ par mois."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Mailchimp selon la taille de la liste ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "D'après les comparatifs de 2026, Essentials coûte 13 $ par mois à 500 contacts, 75 $ à 5 000 contacts et 110 $ à 10 000 contacts. Standard coûte 20 $, 100 $ et 135 $ aux mêmes paliers. La dépense réelle est souvent supérieure de 20 à 40 % à cause des désabonnés et des doublons."
      }
    },
    {
      "@type": "Question",
      "name": "Faut-il une IA pour écrire sa newsletter automatiquement ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non, et l'édito ne devrait pas être généré. Un petit modèle sert utilement à résumer des liens, proposer des objets d'email ou relire le numéro. Avec Claude Haiku 4.5, résumer dix articles revient à environ 0,015 $ par numéro aux tarifs publics."
      }
    },
    {
      "@type": "Question",
      "name": "Quelles règles légales pour envoyer une newsletter en France ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "D'après les guides consultés, le consentement explicite est requis en B2C, l'intérêt légitime avec droit d'opposition suffit en B2B. Chaque email doit contenir un lien de désinscription en un clic et une identité d'expéditeur claire. Fais valider ton dispositif par un professionnel."
      }
    },
    {
      "@type": "Question",
      "name": "Pourquoi mon scénario Make ne met-il pas à jour le contenu de la campagne ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Les discussions de la communauté Make signalent que le contenu ne peut être écrit que sur une campagne au statut enregistré, en pause ou programmé, que le modèle indiqué à la création n'est pas toujours appliqué, et que le module peut réussir sans modifier le contenu. Un envoi de test détecte ces cas."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Un scénario Make hebdomadaire (gratuit) assemble ta newsletter depuis Notion et prépare le brouillon Mailchimp ; le vrai coût est l'emailing (dès 13 $, 75 $ à 5 000 contacts) et l'envoi final doit rester manuel.</p>
</div>
</footer>

---
title: "Automatiser le suivi des candidatures RH avec Make (2026)"
sujet: "Suivi de candidatures"
description: "Make + Notion pour suivre chaque candidature : accusé de réception, statuts, relances, purge RGPD. Prix réels 2026 (dès 0 $), limites et alternatives ATS."
permalink: automatiser-suivi-candidatures-rh-make-notion-2026
date: 2026-09-30
outils: ["Make", "Notion"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: [make, notion, suivi candidatures, recrutement PME, ATS, RGPD recrutement, relance candidats, automatisation RH, "2026"]
readingTime: "23 min"
charte: rich
accent: "#0F766E"
kicker: "AUTOMATISATION · SEPTEMBRE 2026"
standfirst: "Vingt candidatures reçues, quatre réponses envoyées, et un candidat qui relance sans réponse depuis trois semaines. Voici le pipeline Make + Notion qui accuse réception, fait avancer les statuts, relance les décideurs et purge les données à temps, ce qu'il coûte réellement en 2026 (dès 0 $), et à partir de quel volume un ATS devient plus raisonnable."
keywords: [suivi candidatures automatisé, make notion recrutement, automatiser suivi candidats, ATS pour PME prix, relance candidat automatique, RGPD durée conservation candidats, pipeline recrutement notion]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Tu as publié une offre. Les candidatures arrivent par la page carrière, par email, par un formulaire, par un message LinkedIn. Au bout de dix jours, tu as un dossier de quarante fichiers, deux onglets de tableur qui ne racontent pas la même histoire, et une certitude désagréable : au moins trois personnes n'ont jamais reçu la moindre réponse.</p>

<p>Le problème n'est pas de trier. Trier, c'est un sujet à part, que nous avons traité dans <a href="/blog/automatiser-tri-cv-make-2026/">l'article sur le tri des CV avec Make</a>. Le problème est ce qui vient après : savoir, à tout moment, où en est chaque candidat, qui doit lui répondre, depuis combien de jours il attend, et quand supprimer ses données. C'est du suivi, pas de la sélection, et c'est là que les petites équipes perdent leurs meilleurs profils.</p>

<p>Les questions qu'on se pose vraiment à ce stade tiennent en une ligne chacune. Comment automatiser le suivi des candidatures sans acheter un logiciel à plusieurs milliers d'euros par an ? Est-ce que Notion peut tenir lieu d'ATS ? Combien de temps a-t-on le droit de garder un CV ? Et à quel moment le montage maison devient-il un risque plutôt qu'une économie ?</p>

<p>Cet article répond à ces quatre questions avec des chiffres vérifiés en septembre 2026 : les tarifs de Make et de Notion, le prix d'un appel à Claude par candidature, les durées de conservation recommandées par la CNIL, et les tarifs d'ATS publiquement connus pour te permettre de comparer. Il montre aussi le scénario module par module, et là où il casse.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> l'architecture d'un pipeline de suivi (formulaire, base Notion, accusé de réception, statuts, relances internes, refus courtois, purge), le coût réel de Make et de Notion en 2026, le calcul du prix d'un appel Claude par candidat, le cadre RGPD et AI Act, un comparatif avec les ATS du marché, et un verdict par profil de recruteur.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#probleme">Pourquoi le suivi casse avant le tri</a></li>
<li><a href="#criteres">5 critères pour un pipeline de suivi fiable</a></li>
<li><a href="#notion">Notion comme base candidats : ce qu'il tient, ce qu'il ne tient pas</a></li>
<li><a href="#make">Make : le moteur qui fait avancer chaque candidature</a></li>
<li><a href="#pipeline">Le scénario complet, module par module</a></li>
<li><a href="#claude">Où placer Claude, et ce que ça coûte par candidat</a></li>
<li><a href="#rgpd">RGPD, AI Act et durées de conservation</a></li>
<li><a href="#prix">Prix et plans : ce que ça coûte selon ton volume</a></li>
<li><a href="#ats">Quand passer à un ATS plutôt qu'à Make</a></li>
<li><a href="#erreurs">Les pièges qui font rater ce montage</a></li>
<li><a href="#verdict">Verdict par profil de recruteur</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="probleme">Pourquoi le suivi casse avant le tri</h2>

<p>Une équipe de cinq personnes qui recrute un poste par trimestre n'a pas besoin d'un logiciel de recrutement complet. Elle a besoin d'une seule chose : que personne ne tombe dans un trou. Un candidat qui postule le lundi et n'entend plus rien le vendredi retire sa candidature ou, pire, en parle.</p>

<p>Le suivi manuel échoue pour une raison mécanique, pas par manque de sérieux. Chaque candidature déclenche entre quatre et six actions : enregistrer, accuser réception, transmettre au décideur, noter un retour, répondre positivement ou négativement, supprimer les données. Multiplie par vingt candidats et tu obtiens une centaine d'actions dont personne ne tient le compte. Le tableur qui devait tout centraliser devient le premier endroit où l'information se perd.</p>

<div class="pullquote">"Un pipeline de recrutement qui marche, c'est un pipeline où chaque candidat a un statut et une date. Tout le reste est du confort."</div>

<p>L'automatisation ne remplace pas le jugement de la personne qui recrute. Elle garantit seulement que chaque candidature a un état visible et qu'une échéance dépassée déclenche une alerte. C'est un rôle de comptable, pas de recruteur, et il est parfaitement adapté à un outil comme Make.</p>

<p>Un point de cadrage avant de construire : ce pipeline suit des candidatures, il ne les évalue pas. Dès qu'un modèle de langage note un profil, tu entres dans un régime juridique différent, détaillé plus bas. Le suivi pur, lui, reste dans un cadre simple, à condition de respecter les durées de conservation.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères pour un pipeline de suivi fiable</h3>
<ul>
<li><span class="need-number">1</span> <strong>Un statut unique par candidat :</strong> reçu, en cours d'examen, entretien, décision, clos. Un seul champ, jamais deux colonnes qui se contredisent.</li>
<li><span class="need-number">2</span> <strong>Une date pour chaque changement de statut :</strong> sans elle, impossible de mesurer les délais de réponse ni de déclencher une relance au bon moment.</li>
<li><span class="need-number">3</span> <strong>Une réponse automatique à chaque candidat :</strong> accusé de réception immédiat, refus courtois à la clôture. Pas de silence par défaut.</li>
<li><span class="need-number">4</span> <strong>Des alertes internes pour les décideurs :</strong> le pipeline pousse l'information vers la personne qui bloque, il n'attend pas qu'elle ouvre l'outil.</li>
<li><span class="need-number">5</span> <strong>Une purge programmée :</strong> chaque dossier a une date de suppression calculée à l'entrée, pas décidée un jour de ménage.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="notion">Notion comme base candidats : ce qu'il tient, ce qu'il ne tient pas</h2>

<p>Notion est le choix naturel pour une petite équipe qui l'utilise déjà. La page candidat devient une fiche avec des propriétés : nom, poste visé, statut, source, date de réception, décideur assigné, date de dernière action. Une vue Kanban par statut donne l'image du pipeline en un coup d'œil, une vue tableau par poste sert aux entretiens, une vue calendrier montre les relances à venir.</p>

<p>Le modèle de prix est simple. D'après les comparatifs tarifaires de septembre 2026 : le plan gratuit ne coûte rien et ne limite ni les pages ni les blocs pour un usage individuel, mais plafonne les fichiers à 5 Mo, les invités à 10 et l'historique de page à 7 jours. Le plan Plus coûte 10 $ par membre et par mois en facturation annuelle, environ 12 $ en mensuel ; il lève la limite de fichiers, donne 30 jours d'historique et des invités illimités. Le plan Business coûte 20 $ par membre et par mois en annuel, environ 24 $ en mensuel, et ajoute permissions fines sur les bases de données et 90 jours d'historique.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#000;color:#fff;">N</div>
<div class="tool-card-meta">
<div class="tool-card-name">Notion</div>
<div class="tool-card-type">Espace de travail à bases de données — le tableau de bord du pipeline</div>
</div>
<div class="tool-score"><div class="tool-score-num">Souple</div><span class="tool-score-label">Comparatifs tarifaires 2026</span></div>
</div>

<p>Pour un pipeline de suivi, Notion joue le rôle de la base de données et de l'interface. Il ne fait pas tourner de logique : c'est Make qui écrit dans les propriétés, lit les dates, et pose les alertes. Cette séparation est la clé du montage. Si tu déplaces la logique dans Notion (formules, automatisations internes), tu te retrouves avec une machine impossible à dépanner.</p>

<div class="ratings-block">
<p>Les sources consultées ne fournissent pas de note G2 ou Capterra consolidée pour Notion utilisée comme outil de recrutement ; l'outil est évalué comme espace de travail généraliste, pas comme ATS. Les modèles de suivi de candidatures publiés dans la galerie officielle de Notion sont conçus pour un suivi individuel ou de petite équipe, pas pour un volume de centaines de candidats.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Notion utiles pour ce montage (facturation annuelle)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">Fichiers 5 Mo max, 10 invités, 7 jours d'historique</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Plus</div>
<div class="pricing-plan-price">10 $<span>/membre/mois</span></div>
<div class="pricing-plan-note">Fichiers illimités (CV en PDF), invités illimités, 30 jours d'historique</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Business</div>
<div class="pricing-plan-price">20 $<span>/membre/mois</span></div>
<div class="pricing-plan-note">Permissions fines par base, 90 jours d'historique, SSO</div>
</div>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Vue Kanban par statut immédiatement lisible, sans configuration</li>
<li><span class="pro-dot"></span>Plan gratuit suffisant pour tester le pipeline sur un premier poste</li>
<li><span class="pro-dot"></span>Module natif dans Make : créer et mettre à jour des pages sans code</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Limite de 5 Mo par fichier sur le plan gratuit : un CV scanné la dépasse vite</li>
<li><span class="con-dot"></span>Pas un ATS : aucune publication d'offres ni diffusion multi-sites</li>
<li><span class="con-dot"></span>Permissions grossières hors plan Business, délicat pour des données de candidats</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Notion suffit comme base de suivi tant que tu as quelques dizaines de candidats par mois et une équipe de moins de dix personnes. Passe au plan Plus dès que tu stockes des CV : la limite de 5 Mo du plan gratuit finit par bloquer.</div>

<hr class="sep"/>

<h2 id="make">Make : le moteur qui fait avancer chaque candidature</h2>

<p>Make est la plateforme d'automatisation visuelle qui relie le formulaire, la base Notion, la messagerie et, si tu le souhaites, un modèle de langage. Chaque scénario est une suite de modules qui s'exécutent quand un événement se produit : une candidature arrive, un statut change, une échéance passe.</p>

<p>Le changement structurant de 2026 est le passage de l'« opération » au « crédit » comme unité de facturation. Le plan gratuit donne 1 000 crédits par mois. Les plans Core, Pro et Teams incluent tous 10 000 crédits mensuels : Core coûte 9 $ par mois en annuel (10,59 $ en mensuel), Pro 16 $ (18,82 $), Teams 29 $ (34,12 $). Selon les comparatifs consultés, Pro se justifie pour l'exécution prioritaire aux heures chargées et la recherche plein texte dans les journaux, pas pour la capacité.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;color:#fff;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation visuelle — le moteur du pipeline de candidatures</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,8/5</div><span class="tool-score-label">Capterra (406 avis)</span></div>
</div>

<p>Make est plébiscité pour son éditeur visuel, ses branchements conditionnels et sa souplesse sur les webhooks. Les reproches récurrents portent sur trois points : les crédits expirent chaque mois, les déclencheurs par interrogation régulière consomment des crédits même quand rien de neuf n'arrive, et les tentatives de réexécution en cas d'erreur consomment chacune des crédits.</p>

<div class="ratings-block">
<p>Capterra : 4,8/5 sur 406 avis vérifiés, avec 4,3 pour la facilité d'usage et 4,5 pour le service client. Sur G2, les sources consultées confirment de bons retours mais ne fournissent pas de note chiffrée exploitable, nous ne la citons donc pas.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make en 2026 (facturation annuelle, crédits mensuels)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits par mois, suffisant pour tester</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">9 $<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits par mois, 10,59 $ en facturation mensuelle</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16 $<span>/mois</span></div>
<div class="pricing-plan-note">Exécution prioritaire, recherche plein texte dans les logs</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Un plan gratuit permanent de 1 000 crédits par mois</h3>
<p>Pas de date d'expiration sur le plan gratuit : tu peux monter le pipeline d'accusé de réception et de statuts, le faire tourner sur un vrai poste, et ne passer à Core (dès 9 $ par mois en annuel) que si tu dépasses le quota.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan gratuit permanent, plan payant dès 9 $/mois</span>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Éditeur visuel et branchements conditionnels adaptés aux statuts multiples</li>
<li><span class="pro-dot"></span>Plan gratuit qui couvre un pipeline pour un poste à volume modéré</li>
<li><span class="pro-dot"></span>Modules Notion, messagerie et HTTP pour appeler un modèle de langage</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Crédits qui expirent chaque mois et scénarios à l'arrêt quand le quota est atteint</li>
<li><span class="con-dot"></span>Messages d'erreur parfois cryptiques, support par ticket sur les plans bas</li>
<li><span class="con-dot"></span>Notions de tableaux et de JSON à comprendre pour les scénarios avancés</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make est le bon moteur pour un pipeline de suivi tant que la logique reste linéaire. Le plan gratuit suffit pour valider le montage, Core pour un usage réel. Surveille la consommation de crédits des déclencheurs par interrogation régulière : privilégie un déclencheur instantané (webhook) quand c'est possible.</div>

<hr class="sep"/>

<h2 id="pipeline">Le scénario complet, module par module</h2>

<p>Le pipeline se découpe en trois scénarios Make indépendants. Les séparer est la meilleure décision de conception : un scénario qui plante n'interrompt pas les deux autres, et chacun se dépanne isolément.</p>

<h3>Scénario 1 : l'entrée d'une candidature</h3>

<p>Le déclencheur est un webhook branché sur ton formulaire (Tally, Typeform, Google Forms ou le formulaire de ta page carrière). Un webhook s'exécute à l'instant où le formulaire est envoyé, sans interroger quoi que ce soit en boucle, ce qui évite le piège du crédit consommé à vide signalé par les avis sur Make.</p>

<ol>
<li><strong>Webhook :</strong> réception des champs (nom, email, poste, lien ou fichier du CV, consentement).</li>
<li><strong>Filtre :</strong> si la case de consentement n'est pas cochée, le scénario s'arrête. Sans consentement ou base légale claire, tu ne stockes rien.</li>
<li><strong>Notion, créer une page :</strong> une fiche candidat avec statut « Reçu », date de réception, source, et une date de suppression calculée (voir la section RGPD).</li>
<li><strong>Email, accusé de réception :</strong> message immédiat qui confirme la réception, annonce le délai de réponse réaliste et indique comment les données sont traitées.</li>
<li><strong>Messagerie interne :</strong> une notification au décideur assigné avec le lien vers la fiche.</li>
</ol>

<p>Cinq modules, soit cinq crédits par candidature d'après le décompte d'un crédit par module. À cent candidatures par mois, c'est cinq cents crédits : le plan gratuit suffit.</p>

<h3>Scénario 2 : les changements de statut</h3>

<p>Ici le déclencheur est différent : un changement de propriété dans Notion. Selon la configuration, Make surveille la base à intervalle régulier ou reçoit un webhook depuis Notion. Le déclencheur par intervalle consomme des crédits à chaque interrogation, y compris quand rien n'a changé ; c'est le poste de dépense caché du montage.</p>

<ul>
<li><strong>Statut passe à « Entretien » :</strong> envoi d'un email de convocation avec créneaux, création d'un événement dans l'agenda.</li>
<li><strong>Statut passe à « Décision » :</strong> le décideur reçoit un rappel avec un délai.</li>
<li><strong>Statut passe à « Clos, non retenu » :</strong> envoi d'un refus courtois personnalisé, et mise à jour de la date de suppression.</li>
<li><strong>Statut passe à « Retenu » :</strong> notification à la personne qui gère l'intégration, transfert vers le dossier du personnel.</li>
</ul>

<p>Une règle qui vaut de l'or : n'envoie jamais de refus automatique sans qu'une personne ait explicitement changé le statut. L'automatisation réagit à une décision humaine, elle ne la prend pas.</p>

<h3>Scénario 3 : les relances et la purge</h3>

<p>Un scénario planifié tourne une fois par jour, tôt le matin. Il lit la base et applique deux règles.</p>

<ul>
<li><strong>Relances internes :</strong> tout candidat dont le statut n'a pas changé depuis plus de N jours (sept jours est un bon point de départ) génère une alerte au décideur assigné, avec le nombre de jours d'attente.</li>
<li><strong>Purge :</strong> tout dossier dont la date de suppression est dépassée est archivé puis supprimé, avec une ligne de journal conservée (identifiant anonymisé, date, motif).</li>
</ul>

<p>Le déclencheur planifié consomme un crédit par exécution, puis un crédit par module et par ligne traitée. Une exécution quotidienne avec trois modules de recherche et de notification, sur trente dossiers en attente, reste très en dessous du quota gratuit. Attention : le calcul dépend du nombre de lignes retournées par la recherche, pas seulement du nombre de modules. Filtre dans la recherche Notion plutôt que dans Make pour ne traiter que les lignes concernées.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline de suivi de candidatures — trois scénarios Make + une base Notion</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 230" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="230" fill="#fafaf8" rx="10"/>
  <rect x="15" y="60" width="150" height="100" rx="8" fill="#0F766E" opacity="0.08"/>
  <rect x="15" y="60" width="150" height="100" rx="8" fill="none" stroke="#0F766E" stroke-width="1.5"/>
  <text x="90" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F766E">1. ENTRÉE</text>
  <text x="90" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Webhook formulaire</text>
  <text x="90" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Fiche Notion + accusé</text>
  <text x="90" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">5 crédits par candidature</text>
  <line x1="165" y1="110" x2="195" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a30)"/>
  <rect x="195" y="60" width="150" height="100" rx="8" fill="#000" opacity="0.06"/>
  <rect x="195" y="60" width="150" height="100" rx="8" fill="none" stroke="#111" stroke-width="1.5"/>
  <text x="270" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111">BASE NOTION</text>
  <text x="270" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Un statut par candidat</text>
  <text x="270" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Une date par changement</text>
  <text x="270" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Date de suppression calculée</text>
  <line x1="345" y1="110" x2="375" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a30)"/>
  <rect x="375" y="60" width="160" height="100" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="375" y="60" width="160" height="100" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="455" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">2. STATUTS</text>
  <text x="455" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Convocation, refus courtois</text>
  <text x="455" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Réagit à une décision humaine</text>
  <text x="455" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Déclencheur = crédits à surveiller</text>
  <line x1="535" y1="110" x2="565" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a30)"/>
  <rect x="565" y="60" width="160" height="100" rx="8" fill="#B45309" opacity="0.08"/>
  <rect x="565" y="60" width="160" height="100" rx="8" fill="none" stroke="#B45309" stroke-width="1.5"/>
  <text x="645" y="88" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#92400e">3. RELANCES + PURGE</text>
  <text x="645" y="106" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Exécution quotidienne</text>
  <text x="645" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Alerte après N jours sans action</text>
  <text x="645" y="145" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Suppression à l'échéance</text>
  <defs>
    <marker id="a30" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#0F766E"/>
    </marker>
  </defs>
  <text x="370" y="205" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">Trois scénarios séparés : une panne n'arrête pas les deux autres</text>
</svg>
<figcaption>Données : documentation Make (crédits par module), tarifs Make et Notion consultés en septembre 2026, recommandations CNIL sur les durées de conservation</figcaption>
</figure>

<p>Le décompte de la légende suppose un crédit par module exécuté, comme dans la facturation Make de 2026. Il ne couvre pas les réexécutions après erreur, qui consomment chacune des crédits supplémentaires selon les avis consultés. Prévois une marge de 20 % sur ton estimation.</p>

<div class="gem-box">
<strong>La pépite :</strong> calcule la date de suppression au moment de la création de la fiche, pas à la clôture. Une propriété « À supprimer le » remplie à l'entrée (date de réception + 2 ans) rend la purge triviale : une recherche filtrée, un module de suppression. Sans elle, personne ne sait quels dossiers sont expirés et la purge n'a jamais lieu.
</div>

<hr class="sep"/>

<h2 id="claude">Où placer Claude, et ce que ça coûte par candidat</h2>

<p>Le pipeline ci-dessus fonctionne sans intelligence artificielle. C'est un choix délibéré : chaque module d'IA ajouté crée une obligation juridique et un risque de biais. Deux usages restent raisonnables, parce qu'ils ne décident rien : résumer une candidature pour le décideur, et rédiger un brouillon de refus personnalisé que la personne relit avant envoi.</p>

<p>Côté coût, les tarifs de l'API Claude relevés en septembre 2026 sont de 1 $ en entrée et 5 $ en sortie par million de tokens pour Haiku 4.5, et de 3 $ / 15 $ pour Sonnet 4.6. Un calcul simple, avec des hypothèses à ajuster : un CV et une lettre de 2 000 tokens en entrée, un résumé de 500 tokens en sortie. Avec Haiku 4.5, cela fait 0,002 $ en entrée plus 0,0025 $ en sortie, soit environ 0,0045 $ par candidature. Pour cent candidatures par mois, environ 0,45 $. Avec Sonnet 4.6, on tombe autour de 0,0135 $ par candidature, environ 1,35 $ pour cent dossiers. Ce sont des estimations de notre calcul, pas des chiffres publiés par Anthropic.</p>

<div class="redflag-box">
<strong>Red flags à éviter avec l'IA dans le pipeline</strong>
<ul>
<li>❌ <strong>Le score qui décide :</strong> un modèle qui classe ou écarte des candidats relève d'un régime plus strict (voir la section suivante). Le suivi ne doit pas devenir une sélection déguisée.</li>
<li>❌ <strong>Envoyer des données sensibles :</strong> ne transmets jamais à un modèle des informations de santé, d'origine ou de situation familiale contenues dans un CV. Retire-les avant l'appel.</li>
<li>❌ <strong>Refus généré et envoyé sans relecture :</strong> un refus maladroit se retrouve tel quel sur un site d'avis. Un humain relit, toujours.</li>
<li>❌ <strong>Aucune trace de l'appel :</strong> garde le prompt utilisé et la date. En cas de contestation, tu dois pouvoir expliquer ce que le modèle a produit.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="rgpd">RGPD, AI Act et durées de conservation</h2>

<p>C'est la section que les tutoriels sautent, et celle qui expose le plus l'employeur. Les faits, d'après les sources consultées en septembre 2026 (guides juridiques et pages de la CNIL citées en tête de résultat) :</p>

<ul>
<li><strong>Candidats non retenus :</strong> le CV doit être retiré de la base active au plus tard deux ans après le dernier contact. La CNIL recommande, à titre de preuve en cas d'action en discrimination, une conservation de cinq ans en archivage intermédiaire avec habilitations restreintes.</li>
<li><strong>Candidats retenus :</strong> les informations sont conservées jusqu'à la signature du contrat, puis intégrées au dossier du personnel.</li>
<li><strong>Décision automatisée :</strong> un outil de tri automatisé ne peut pas prendre seul la décision finale de rejet. L'article 22 du RGPD impose une intervention humaine réelle.</li>
<li><strong>AI Act :</strong> l'annexe III, point 4(a), classe par défaut en haut risque les systèmes qui publient des offres ciblées, filtrent des candidatures ou évaluent des candidats.</li>
<li><strong>Contrôles :</strong> les trois points examinés en priorité sont l'information des candidats dès le formulaire, les durées de conservation, et l'usage de décision automatisée (tri, scoring, matching).</li>
</ul>

<div class="pullquote">"Un suivi automatisé sans purge programmée est un stock de données personnelles qui vieillit mal."</div>

<p>Le contexte américain montre où mène l'absence de vigilance. Dans l'affaire Mobley contre Workday, un plaignant affirme avoir postulé à plus de cent emplois par des entreprises utilisant la plateforme et avoir été systématiquement écarté. Le tribunal a accepté la théorie selon laquelle l'éditeur d'un outil de tri peut être traité comme un « agent » des employeurs qui l'utilisent. Le 22 juin 2026, la juge Rita F. Lin a jugé que les griefs centraux pouvaient aller de l'avant ; une audience sur la recevabilité d'une action collective est prévue en mars 2027. C'est du droit américain, pas français, mais le signal est clair : l'algorithme n'est pas un alibi.</p>

<p>Ce que cela change concrètement pour ton pipeline de suivi :</p>

<ol>
<li>Une mention d'information dans le formulaire (finalité, durée, contact) et une case de consentement ou une base légale identifiée.</li>
<li>La date de suppression calculée à l'entrée, comme expliqué plus haut.</li>
<li>Aucune décision de rejet prise par un module. Un humain change le statut, Make envoie le message.</li>
<li>Un accès limité à la base Notion : seuls les décideurs concernés y ont accès.</li>
</ol>

<div class="redflag-box">
<strong>Ce que cet article n'est pas</strong>
<ul>
<li>❌ <strong>Un avis juridique :</strong> les durées ci-dessus viennent de guides et de la CNIL, à vérifier avec ton délégué à la protection des données ou un conseil avant une mise en production.</li>
<li>❌ <strong>Une validation de conformité :</strong> un montage Make + Notion ne remplace pas un registre de traitement ni une analyse d'impact quand elle est requise.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="prix">Prix et plans : ce que ça coûte selon ton volume</h2>

<p>Le coût total du montage est la somme de trois postes : Make, Notion, et éventuellement l'API Claude. Voici trois profils de volume, calculés à partir des tarifs et des décomptes ci-dessus.</p>

<table class="comparison-table">
<thead>
<tr><th>Profil</th><th>Volume</th><th>Make</th><th>Notion</th><th>Claude (Haiku 4.5)</th><th>Total estimé</th></tr>
</thead>
<tbody>
<tr>
<td>Un poste ouvert, TPE</td>
<td>30 candidatures par mois</td>
<td>Free (environ 150 crédits pour l'entrée + quotidien)</td>
<td>Free ou Plus 10 $</td>
<td>environ 0,14 $</td>
<td>0 à 10 $ par mois</td>
</tr>
<tr>
<td>Plusieurs postes, PME</td>
<td>150 candidatures par mois</td>
<td>Free (750 crédits d'entrée) ou Core 9 $</td>
<td>Plus 10 $ par recruteur</td>
<td>environ 0,68 $</td>
<td>10 à 30 $ par mois</td>
</tr>
<tr>
<td>Recrutement continu</td>
<td>500 candidatures par mois</td>
<td>Core 9 $ (2 500 crédits d'entrée + relances)</td>
<td>Plus ou Business, 3 recruteurs</td>
<td>environ 2,25 $</td>
<td>40 à 80 $ par mois</td>
</tr>
</tbody>
</table>

<p>Les chiffres de la colonne Make supposent cinq crédits par candidature d'entrée, sans les scénarios de statut et de relance qui consomment en plus, et sans les réexécutions. Ils servent d'ordre de grandeur, pas de devis. Le vrai coût caché n'est pas le tarif : c'est le temps de mise en place (compte une à deux journées pour un premier pipeline propre) et la maintenance quand le formulaire ou la base changent.</p>

<h3>Ce que ça coûte vraiment face à un ATS</h3>

<p>Pour situer le montage : d'après les comparatifs consultés, un ATS de qualité pour une PME se situe entre 100 et 300 euros par mois. Teamtailor est annoncé entre 6 500 et 9 000 euros par an pour une licence complète avec plusieurs recruteurs, sur devis. Welcome to the Jungle est cité à 6 900 euros par an avec diffusion et page carrière. Flatchr, orienté PME et ETI, propose 14 jours d'essai et un tarif par abonnement annuel selon la taille de l'entreprise, sans grille publique détaillée.</p>

<hr class="sep"/>

<h2 id="ats">Quand passer à un ATS plutôt qu'à Make</h2>

<p>Un ATS (système de suivi des candidatures) fait trois choses qu'un montage Make + Notion ne fera jamais bien : diffuser une offre sur plusieurs sites d'emploi en un clic, centraliser les réponses par canal, et produire les statistiques et les preuves de conformité que réclament les recruteurs à volume. Il porte aussi une part de la responsabilité de conformité, ce qui rassure.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#1D4ED8;color:#fff;">A</div>
<div class="tool-card-meta">
<div class="tool-card-name">ATS du marché (Flatchr, Teamtailor, Welcome to the Jungle)</div>
<div class="tool-card-type">Logiciels de recrutement dédiés — l'alternative au montage maison</div>
</div>
<div class="tool-score"><div class="tool-score-num">Devis</div><span class="tool-score-label">Tarifs sur demande</span></div>
</div>

<p>Les trois solutions citées couvrent des besoins différents. Flatchr cible les PME et ETI dont le recrutement est piloté avec des managers opérationnels. Teamtailor met en avant des offres et des utilisateurs illimités sur devis. Welcome to the Jungle associe l'outil de recrutement à la visibilité de la marque employeur.</p>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Multidiffusion des offres et centralisation des candidatures</li>
<li><span class="pro-dot"></span>Conformité et statistiques intégrées, sans montage à maintenir</li>
<li><span class="pro-dot"></span>Support et formation inclus dans l'abonnement</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Tarifs très supérieurs à un montage Make (plusieurs milliers d'euros par an)</li>
<li><span class="con-dot"></span>Engagement annuel et tarification sur devis, difficile à comparer</li>
<li><span class="con-dot"></span>Surdimensionné pour un ou deux recrutements par an</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Reste sur Make + Notion tant que tu recrutes moins de quelques postes par trimestre. Passe à un ATS dès que la multidiffusion, les statistiques et la conformité pèsent plus que le prix, en général quand le recrutement devient une activité continue pour plusieurs personnes.</div>

<hr class="sep"/>

<h2 id="erreurs">Les pièges qui font rater ce montage</h2>

<p>Quatre erreurs reviennent quand un pipeline de suivi maison est abandonné au bout de deux mois. Elles sont techniques ou organisationnelles, jamais liées à l'outil lui-même.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Deux sources de vérité :</strong> les statuts sont mis à jour à la fois dans Notion et dans une boîte mail ou un tableur. Une seule base fait foi, les autres lui sont subordonnées.</li>
<li>❌ <strong>Le déclencheur qui interroge en boucle :</strong> un scénario qui surveille Notion toutes les minutes consomme des crédits même quand rien ne change. Passe à une exécution quotidienne ou à un webhook quand c'est possible.</li>
<li>❌ <strong>Le refus envoyé trop vite :</strong> un statut changé par erreur déclenche un email irréversible. Ajoute un délai d'une heure ou une confirmation avant tout envoi de refus.</li>
<li>❌ <strong>La purge jamais testée :</strong> teste la suppression sur une fiche fictive avant de la brancher sur la base réelle. Une purge mal filtrée efface le mauvais dossier.</li>
</ul>
</div>

<p>Un dernier point d'organisation : nomme une personne responsable du pipeline. Un montage sans propriétaire finit à l'arrêt quand la personne qui l'a construit change de poste. Documente les trois scénarios en dix lignes chacun, avec le nom des modules et ce que chacun attend en entrée.</p>

<p>Les avis sur Make signalent aussi des messages d'erreur peu explicites et un support par ticket sur les plans d'entrée. Concrètement, garde l'historique d'exécution activé, note la date de chaque modification du scénario, et teste chaque changement sur une fiche fictive avant de le pousser en production.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict par profil de recruteur</h2>

<p>Le pipeline Make + Notion est un excellent compromis pour les petites équipes : moins de 30 dollars par mois pour un volume modéré, contre plusieurs milliers d'euros par an pour un ATS. Sa valeur n'est pas la sophistication, c'est la fiabilité : personne ne tombe dans un trou, et les données ne s'accumulent pas. Il demande en échange une mise en place soignée et un suivi de la conformité.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>TPE, un poste ouvert, moins de 30 candidatures par mois</td>
<td>Make Free + Notion Free ou Plus</td>
<td>Le quota gratuit couvre l'accusé de réception et les statuts ; aucun frais fixe</td>
</tr>
<tr>
<td>PME, plusieurs postes, 100 à 200 candidatures par mois</td>
<td>Make Core (9 $) + Notion Plus</td>
<td>Marge de crédits pour les relances et les réexécutions, CV stockés sans limite de taille</td>
</tr>
<tr>
<td>Équipe qui recrute en continu à plus de 500 candidatures par mois</td>
<td>Un ATS (Flatchr, Teamtailor, Welcome to the Jungle)</td>
<td>Multidiffusion, statistiques et conformité intégrées valent l'abonnement à ce volume</td>
</tr>
<tr>
<td>Recruteur qui veut noter et classer les profils par IA</td>
<td>Un ATS documenté, ou une analyse de conformité préalable</td>
<td>Le scoring automatisé relève du haut risque (AI Act) et de l'article 22 du RGPD</td>
</tr>
<tr>
<td>Un recrutement par an</td>
<td>Un tableur et des modèles d'email</td>
<td>Le temps de mise en place dépasse le gain ; automatise dès le deuxième poste</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/automatiser-tri-cv-make-2026/">Automatiser le tri des CV avec Make (2026)</a> — L'étape d'avant : lire et noter les CV, avec ses limites RGPD et AI Act.</li>
<li><a href="/blog/notion-ai-onboarding-rh-nouveaux-employes-2026/">Notion AI : automatiser l'onboarding RH de vos employés (2026)</a> — Ce qui se passe une fois le candidat retenu.</li>
<li><a href="/blog/alimenter-crm-emails-make-2026/">Make pour alimenter son CRM depuis les emails (2026)</a> — La même logique d'entrée automatique appliquée aux contacts commerciaux.</li>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n (2026) : lequel choisir pour automatiser ?</a> — Pour vérifier que Make est le bon moteur avant de construire.</li>
<li><a href="/blog/n8n-vs-zapier-vs-make-guide-complet-2026/">n8n vs Zapier vs Make : le guide pour choisir en 2026</a> — Le panorama complet des plateformes d'automatisation.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Peut-on automatiser le suivi des candidatures avec Make ?</h3>
<p>Oui. Un scénario Make reçoit la candidature par webhook, crée une fiche dans une base comme Notion, envoie un accusé de réception, notifie le décideur, puis réagit aux changements de statut et déclenche des relances internes. Le plan gratuit (1 000 crédits par mois) suffit pour un volume modéré.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Make pour un pipeline de recrutement en 2026 ?</h3>
<p>Le plan gratuit donne 1 000 crédits par mois. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits, Pro 16 $ et Teams 29 $. Une candidature d'entrée consomme environ cinq crédits, sans compter les scénarios de relance.</p>
</div>

<div class="faq-item">
<h3>Notion peut-il remplacer un ATS ?</h3>
<p>Pour quelques dizaines de candidats par mois et une petite équipe, oui, comme base de suivi. Notion ne diffuse pas les offres, ne centralise pas les réponses par canal et n'offre pas les statistiques d'un ATS. Au-delà d'un recrutement continu, un ATS dédié devient plus adapté.</p>
</div>

<div class="faq-item">
<h3>Combien de temps peut-on conserver le CV d'un candidat non retenu ?</h3>
<p>D'après les guides juridiques et la CNIL, le CV doit sortir de la base active au plus tard deux ans après le dernier contact. La CNIL recommande cinq ans en archivage intermédiaire à accès restreint, à titre de preuve en cas d'action en discrimination. Vérifie avec ton délégué à la protection des données.</p>
</div>

<div class="faq-item">
<h3>Peut-on laisser une IA refuser automatiquement un candidat ?</h3>
<p>Non. L'article 22 du RGPD impose une intervention humaine réelle dans une décision de rejet, et l'AI Act classe par défaut en haut risque les systèmes qui filtrent ou évaluent des candidatures. L'automatisation peut envoyer le message, mais c'est une personne qui décide.</p>
</div>

<div class="faq-item">
<h3>Combien coûte un appel à Claude par candidature ?</h3>
<p>Avec Haiku 4.5 (1 $ en entrée, 5 $ en sortie par million de tokens), un CV de 2 000 tokens et un résumé de 500 tokens coûtent environ 0,0045 $, soit environ 0,45 $ pour cent candidatures. C'est un calcul indicatif à partir des tarifs publics, à ajuster selon la taille réelle des dossiers.</p>
</div>

<div class="faq-item">
<h3>Quelle alternative à Make + Notion pour recruter à volume ?</h3>
<p>Un ATS comme Flatchr, Teamtailor ou Welcome to the Jungle. Les sources consultées situent un ATS de PME entre 100 et 300 euros par mois, avec des licences complètes annoncées entre 6 500 et 9 000 euros par an pour Teamtailor et 6 900 euros par an pour Welcome to the Jungle.</p>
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
      "name": "Peut-on automatiser le suivi des candidatures avec Make ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Un scénario Make reçoit la candidature par webhook, crée une fiche dans une base comme Notion, envoie un accusé de réception, notifie le décideur, puis réagit aux changements de statut et déclenche des relances internes. Le plan gratuit (1 000 crédits par mois) suffit pour un volume modéré."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte Make pour un pipeline de recrutement en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Le plan gratuit donne 1 000 crédits par mois. Core coûte 9 $ par mois en facturation annuelle (10,59 $ en mensuel) pour 10 000 crédits, Pro 16 $ et Teams 29 $. Une candidature d'entrée consomme environ cinq crédits, sans compter les scénarios de relance."
      }
    },
    {
      "@type": "Question",
      "name": "Notion peut-il remplacer un ATS ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pour quelques dizaines de candidats par mois et une petite équipe, oui, comme base de suivi. Notion ne diffuse pas les offres, ne centralise pas les réponses par canal et n'offre pas les statistiques d'un ATS. Au-delà d'un recrutement continu, un ATS dédié devient plus adapté."
      }
    },
    {
      "@type": "Question",
      "name": "Combien de temps peut-on conserver le CV d'un candidat non retenu ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "D'après les guides juridiques et la CNIL, le CV doit sortir de la base active au plus tard deux ans après le dernier contact. La CNIL recommande cinq ans en archivage intermédiaire à accès restreint, à titre de preuve en cas d'action en discrimination. Vérifie avec ton délégué à la protection des données."
      }
    },
    {
      "@type": "Question",
      "name": "Peut-on laisser une IA refuser automatiquement un candidat ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. L'article 22 du RGPD impose une intervention humaine réelle dans une décision de rejet, et l'AI Act classe par défaut en haut risque les systèmes qui filtrent ou évaluent des candidatures. L'automatisation peut envoyer le message, mais c'est une personne qui décide."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte un appel à Claude par candidature ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Avec Haiku 4.5 (1 $ en entrée, 5 $ en sortie par million de tokens), un CV de 2 000 tokens et un résumé de 500 tokens coûtent environ 0,0045 $, soit environ 0,45 $ pour cent candidatures. C'est un calcul indicatif à partir des tarifs publics, à ajuster selon la taille réelle des dossiers."
      }
    },
    {
      "@type": "Question",
      "name": "Quelle alternative à Make + Notion pour recruter à volume ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Un ATS comme Flatchr, Teamtailor ou Welcome to the Jungle. Les sources consultées situent un ATS de PME entre 100 et 300 euros par mois, avec des licences complètes annoncées entre 6 500 et 9 000 euros par an pour Teamtailor et 6 900 euros par an pour Welcome to the Jungle."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make + Notion suivent chaque candidature (accusé, statuts, relances, purge) pour 0 à 30 $ par mois à volume modéré ; un ATS ne se justifie qu'en recrutement continu, et aucune décision de rejet ne doit être automatisée.</p>
</div>
</footer>

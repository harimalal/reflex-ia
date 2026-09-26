---
title: "Automatiser le suivi des candidatures avec Make (2026)"
sujet: "Suivi candidatures RH"
description: "Automatiser le suivi des candidatures avec Make : pipeline de relances, pricing Make/Airtable 2026, durée de conservation CNIL et verdict par volume."
permalink: automatiser-suivi-candidatures-make-2026
date: 2026-09-26
format: "article"
usage: "Automatisation & agents"
outils: ["Make", "Airtable"]
categorie: "Automatisation"
tags: [make, airtable, recrutement, suivi candidatures, ats, rh, automatisation ia, rgpd cnil]
readingTime: "17 min"
charte: rich
accent: "#4F46E5"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "Un candidat sur trois n'a toujours aucune nouvelle six semaines après un entretien — pas parce qu'il est écarté, mais parce que personne n'a mis à jour son statut dans le tableur RH. Voici le pipeline Make qui fait avancer chaque candidature à travers les étapes, relance automatiquement sans réponse, et respecte la durée légale de conservation fixée par la CNIL en avril 2026, plus le piège technique à connaître avant de brancher Airtable en base de suivi."
keywords: [automatiser suivi candidatures, make ats, airtable recrutement, pipeline candidatures ia, relance candidat automatique, cnil duree conservation cv, suivi recrutement pme]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Un candidat qui passe un entretien puis n'a plus aucune nouvelle pendant six semaines ne pense pas "l'entreprise a dû se réorganiser en interne". Il pense "ils m'ont oublié", ou pire, "ils ne savent même pas où j'en suis dans leur propre processus". Et dans une bonne partie des cas, c'est exactement ce qui s'est passé : pas de mauvaise volonté, juste un statut jamais mis à jour dans un tableur partagé entre trois personnes qui n'ont pas le temps de s'en occuper à plein temps.</p>

<p>Dans une PME de 20 à 100 salariés, le recrutement est rarement la tâche principale de qui le gère — un dirigeant, un responsable RH à mi-temps, ou un manager qui doit continuer à faire tourner son équipe en parallèle. Le tri des CV a souvent sa solution (voir notre <a href="/blog/automatiser-tri-cv-make-2026/">tutoriel sur le tri automatisé des CV</a>), mais l'étape suivante — faire vivre chaque candidature à travers ses statuts, relancer sans réponse, informer les candidats non retenus — reste largement manuelle, et c'est elle qui abîme le plus l'expérience candidat au quotidien.</p>

<p>Cet article détaille un pipeline Make qui prend le relais une fois le tri effectué : suivi des statuts, relances automatiques après un délai sans réponse, notification aux candidats à chaque étape franchie. Avec le vrai prix d'Airtable comme base de suivi, un piège technique documenté sur le forum Make Community qui fait manquer des mises à jour de statut, et la durée légale de conservation des données candidats que la CNIL a formalisée dans un référentiel publié en avril 2026 — un point que la quasi-totalité des tutoriels d'automatisation RH passent sous silence.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le pipeline Make complet (accusé de réception, changement de statut, relance sans réponse, notification finale), un tool-card Make et un tool-card Airtable avec pricing réel 2026, le piège du polling Airtable documenté sur le forum Make Community, la durée légale de conservation CNIL (référentiel avril 2026), une comparaison avec des ATS dédiés, et un verdict par volume de candidatures.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#make">Make : l'orchestrateur des statuts et des relances</a></li>
<li><a href="#airtable">Airtable : la base de suivi en mode kanban</a></li>
<li><a href="#pipeline">Le pipeline complet : de la candidature reçue à la décision</a></li>
<li><a href="#cas-concret">Cas concret : une campagne de recrutement saisonnier à 60 candidatures</a></li>
<li><a href="#piege-airtable">Le piège du polling qui fait manquer des changements de statut</a></li>
<li><a href="#rgpd">Ce que la CNIL impose vraiment sur la durée de conservation (avril 2026)</a></li>
<li><a href="#comparatif">Make + Airtable vs Taleez vs Manatal : suivi maison ou ATS dédié</a></li>
<li><a href="#cout-reel">Ce que ça coûte vraiment selon le volume de candidatures</a></li>
<li><a href="#verdict">Verdict : qui a vraiment besoin de ce pipeline ?</a></li>
</ol>
</div>

<div class="needs-framework" id="criteres">
<h3>5 critères pour juger un pipeline de suivi de candidatures vraiment tenable</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Un statut à jour en temps quasi réel, pas une fois par semaine :</strong> un candidat qui relance par email doit obtenir une réponse cohérente avec l'état réel de son dossier.</span></li>
<li><span class="need-number">2</span> <span><strong>Une relance automatique en cas de silence côté recruteur :</strong> alerter un humain quand un candidat attend une réponse depuis plus de X jours, pas seulement suivre passivement.</span></li>
<li><span class="need-number">3</span> <span><strong>Une notification systématique aux candidats non retenus :</strong> le silence total reste l'expérience candidat la plus souvent citée comme dégradante, bien plus qu'un refus explicite.</span></li>
<li><span class="need-number">4</span> <span><strong>Une durée de conservation des données conforme à la CNIL :</strong> suivre des candidatures n'autorise pas à garder les données indéfiniment une fois le processus clos.</span></li>
<li><span class="need-number">5</span> <span><strong>Une robustesse face au volume :</strong> un pipeline qui tient à 15 candidatures par mois doit aussi tenir à 150 lors d'une campagne de recrutement saisonnier, sans exploser en erreurs silencieuses.</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="make">Make : l'orchestrateur des statuts et des relances</h2>

<p>Make ne remplace pas un ATS complet — il n'a pas de diffusion multi-jobboards ni de parsing de CV natif (c'est l'objet du tri en amont). Son rôle ici est plus ciblé : dès qu'une candidature change de statut dans la base de suivi, déclencher automatiquement l'action qui va avec — email d'accusé de réception, notification d'entretien planifié, relance si aucune mise à jour depuis trop longtemps, email de réponse (positive ou négative) une fois la décision prise.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — déclencheurs sur changement de statut, relances, emails candidats</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2 (270+ avis)</span></div>
</div>

<p>Le scénario type surveille la base de suivi (Airtable ou Google Sheets) et se déclenche à deux occasions : un changement de statut (candidature reçue → en cours d'évaluation → entretien planifié → décision), et un contrôle planifié quotidien qui repère les candidatures bloquées sur un même statut depuis plus de X jours ouvrés. Dans le premier cas, un email personnalisé part immédiatement au candidat. Dans le second, une alerte Slack ou email part au recruteur responsable, pas au candidat — la relance vers le candidat reste une décision humaine, jamais automatique sur un simple délai dépassé.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 270+ avis, note cohérente avec l'ensemble des articles Make déjà publiés sur ce blog. Pour ce cas d'usage précis, les retours saluent la simplicité à connecter une base Airtable ou Google Sheets à un envoi d'email conditionnel sans écrire de code. Le point de vigilance documenté plus bas : le déclencheur Airtable fonctionne par vérification périodique (polling), pas par notification instantanée.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Connecteurs natifs vers Airtable, Google Sheets et les principaux clients email/Slack sans code</li>
<li><span class="pro-dot"></span>Logique conditionnelle complète : email différent selon le statut, l'ancienneté de la candidature, ou le poste concerné</li>
<li><span class="pro-dot"></span>Séparation nette entre relance automatique du candidat (email de statut) et alerte au recruteur (jamais un email automatique de refus sans validation)</li>
<li><span class="pro-dot"></span>Coût marginal même à volume de recrutement saisonnier élevé</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Aucune interface de suivi visuel native — le kanban ou la vue pipeline reste à la charge d'Airtable ou d'un outil tiers</li>
<li><span class="con-dot"></span>Déclencheur Airtable en polling, pas en temps réel — un changement de statut peut mettre jusqu'à 15 minutes à être détecté sur le plan gratuit</li>
<li><span class="con-dot"></span>Aucun parsing de CV ni scoring intégré — ce pipeline suit les candidatures, il ne les trie pas (voir l'article dédié pour cette étape en amont)</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Make excelle à transformer un changement de statut en action concrète (email, alerte) sans qu'un humain ait à s'en souvenir — mais le suivi visuel du pipeline et le stockage des candidatures restent la responsabilité d'Airtable ou d'un ATS dédié en amont.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits/mois, 2 scénarios actifs — suffisant pour un volume de recrutement faible (moins de 20 candidatures/mois)</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois, planification à la minute — confortable pour une PME qui recrute en continu sur plusieurs postes</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">18,82€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois + recherche full-text dans les logs, utile pour retracer l'historique d'une candidature après coup</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent, sans carte bancaire requise</h3>
<p>Le plan Free (1 000 crédits/mois) suffit pour construire et tester le pipeline de relances décrit plus bas sur un volume de recrutement faible, avant de passer au plan Core si le nombre de candidatures suivies simultanément grimpe.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en/register" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="airtable">Airtable : la base de suivi en mode kanban</h2>

<p>Airtable sert ici de base de suivi : chaque candidature est une ligne, avec un champ de statut (Select) qui définit l'étape (Reçue, En évaluation, Entretien planifié, Décision), une date de dernier changement, et les coordonnées du candidat. La vue kanban native transforme cette base en tableau visuel où chaque candidat apparaît sous forme de carte dans sa colonne de statut — la même logique qu'un ATS payant, construite sur un outil généraliste.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FFBE0B;">A</div>
<div class="tool-card-meta">
<div class="tool-card-name">Airtable</div>
<div class="tool-card-type">Base de données visuelle — vue kanban, champs personnalisés, déclencheurs Make</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2 (3 220 avis)</span></div>
</div>

<p>Contrairement à Notion, dont la structure en pages et blocs se prête bien à la documentation mais moins au suivi tabulaire à colonnes fixes, Airtable est pensé nativement comme un tableur relationnel — un champ de statut, une vue kanban qui en découle automatiquement, et un historique de modification par champ, sans configuration additionnelle. C'est ce qui en fait une base de suivi candidatures plus directe à mettre en place qu'une base Notion équivalente. À noter, en toile de fond de 2026 : Bending Spoons a annoncé le 4 août 2026 un rachat total d'Airtable ; aucun changement de tarification n'a été communiqué à ce jour, mais la structure actionnaire de l'outil change.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 3 220 avis vérifiés — un échantillon large qui rend la note fiable. Le détail par critère est instructif : customisation notée 4,6/5, intégrations 4,4/5, mais facilité d'usage seulement 3,8/5, avec 104 avis qui mentionnent explicitement une courbe d'apprentissage exigeante. Capterra confirme avec 4,6/5 sur 2 232 avis.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Vue kanban native générée automatiquement à partir d'un simple champ de statut, sans plugin ni configuration lourde</li>
<li><span class="pro-dot"></span>Historique de modification par champ, utile pour retracer quand un statut a réellement changé</li>
<li><span class="pro-dot"></span>Intégration Make mature (module Watch Records + création/mise à jour d'enregistrements)</li>
<li><span class="pro-dot"></span>Plan gratuit fonctionnel pour tester le pipeline à petit volume</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Facilité d'usage notée en retrait (3,8/5 sur G2) — la prise en main pour un non-technicien demande un vrai temps d'adaptation</li>
<li><span class="con-dot"></span>Limite API de 5 requêtes par seconde par base, sur tous les plans — un point de vigilance documenté plus bas</li>
<li><span class="con-dot"></span>Rachat total par Bending Spoons annoncé en août 2026 — aucun changement annoncé à ce jour, mais une incertitude à surveiller sur la trajectoire produit et tarifaire à moyen terme</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Airtable est le compromis le plus direct entre un tableur classique et un ATS dédié pour visualiser un pipeline de candidatures — à condition d'accepter une prise en main plus technique qu'un outil pensé nativement pour le recrutement, et de garder un œil sur l'évolution du produit après son rachat.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Airtable disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">Fonctionnalités de base, largement suffisant pour tester le pipeline de suivi à petit volume</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Team</div>
<div class="pricing-plan-price">20$<span>/utilisateur/mois (annuel)</span></div>
<div class="pricing-plan-note">24$/mois en facturation mensuelle — jusqu'à 50 000 enregistrements par base, largement suffisant pour un historique de candidatures pluriannuel</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Business</div>
<div class="pricing-plan-price">45$<span>/utilisateur/mois (annuel)</span></div>
<div class="pricing-plan-note">54$/mois en facturation mensuelle — 125 000 enregistrements, espaces de travail illimités, utile pour plusieurs entités RH</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Airtable</div>
<h3>Plan gratuit permanent, sans carte bancaire requise</h3>
<p>Le plan Free suffit pour construire et tester la base de suivi kanban décrite ici, avant de passer au plan Team si plusieurs recruteurs doivent y accéder simultanément avec des permissions d'édition.</p>
<div class="cta-trial-actions">
<a href="https://airtable.com/pricing" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Airtable gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le pipeline complet : de la candidature reçue à la décision</h2>

<p>Un pipeline qui se contente d'archiver les candidatures sans jamais rien déclencher n'apporte rien de plus qu'un tableur passif. L'intérêt réel apparaît quand chaque changement de statut déclenche automatiquement la bonne action, humaine ou automatisée.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline suivi candidatures : 4 statuts, chacun avec son action déclenchée</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="900" height="260" fill="#FAFAF8"/>
<g font-family="system-ui, sans-serif">
<rect x="20" y="90" width="190" height="80" rx="10" fill="#4F46E5" opacity="0.12" stroke="#4F46E5" stroke-width="1.5"/>
<text x="115" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#4F46E5">Reçue</text>
<text x="115" y="135" text-anchor="middle" font-size="11" fill="#555">accusé de</text>
<text x="115" y="150" text-anchor="middle" font-size="11" fill="#555">réception auto</text>

<rect x="240" y="90" width="190" height="80" rx="10" fill="#4F46E5" opacity="0.12" stroke="#4F46E5" stroke-width="1.5"/>
<text x="335" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#4F46E5">En évaluation</text>
<text x="335" y="135" text-anchor="middle" font-size="11" fill="#555">alerte si bloqué</text>
<text x="335" y="150" text-anchor="middle" font-size="11" fill="#555">+ de 5 jours</text>

<rect x="460" y="90" width="190" height="80" rx="10" fill="#4F46E5" opacity="0.12" stroke="#4F46E5" stroke-width="1.5"/>
<text x="555" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#4F46E5">Entretien planifié</text>
<text x="555" y="135" text-anchor="middle" font-size="11" fill="#555">confirmation +</text>
<text x="555" y="150" text-anchor="middle" font-size="11" fill="#555">rappel candidat</text>

<rect x="680" y="90" width="190" height="80" rx="10" fill="#4F46E5" opacity="0.12" stroke="#4F46E5" stroke-width="1.5"/>
<text x="775" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#4F46E5">Décision</text>
<text x="775" y="135" text-anchor="middle" font-size="11" fill="#555">email retour +</text>
<text x="775" y="150" text-anchor="middle" font-size="11" fill="#555">minuteur CNIL</text>

<line x1="210" y1="130" x2="240" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="430" y1="130" x2="460" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="650" y1="130" x2="680" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
</g>
<defs>
<marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#999"/></marker>
</defs>
</svg>
<figcaption>Données : documentation modules Make (Airtable, Gmail/Outlook, Slack), référentiel CNIL gestion des ressources humaines (avril 2026), recherche croisée, septembre 2026.</figcaption>
</figure>

<h3>Étape 1 — Candidature reçue : accusé de réception immédiat</h3>

<p>Dès qu'une ligne est créée dans la base Airtable (formulaire de candidature, transfert manuel depuis une boîte mail ou un jobboard), un email d'accusé de réception part automatiquement au candidat, avec une estimation honnête du délai de réponse. C'est la première brique — souvent la seule que les tutoriels rapides couvrent — mais elle ne suffit pas à elle seule à garantir une bonne expérience candidat si rien ne suit derrière.</p>

<h3>Étape 2 — En évaluation : alerte au recruteur si ça traîne</h3>

<p>Un contrôle planifié quotidien repère les candidatures restées sur le statut "En évaluation" depuis plus de 5 jours ouvrés (seuil ajustable) et envoie une alerte Slack ou email au recruteur responsable — pas au candidat. L'objectif n'est pas d'automatiser une relance vers l'extérieur à ce stade, mais d'éviter qu'une candidature ne reste bloquée simplement parce que personne n'a eu le temps de la traiter.</p>

<h3>Étape 3 — Entretien planifié : confirmation et rappel</h3>

<p>Une fois un entretien programmé (déclenché par un changement de statut ou une intégration calendrier), un email de confirmation part immédiatement, suivi d'un rappel automatique 24h avant l'entretien — une automatisation simple qui réduit le taux de no-show, un problème documenté et récurrent côté recrutement.</p>

<h3>Étape 4 — Décision : email de retour systématique, sans exception</h3>

<p>Que la décision soit positive ou négative, un email part au candidat — jamais de silence total, qui reste, d'après les retours croisés sur l'expérience candidat, la source d'insatisfaction la plus citée, davantage qu'un refus explicite mais poli. Le passage au statut "Décision" déclenche aussi le minuteur de conservation des données détaillé plus bas.</p>

<div class="pullquote">
"Le problème n'est presque jamais le refus. C'est le silence. Un candidat qui reçoit un email de refus poli six semaines après son entretien est déçu ; un candidat qui n'a jamais aucune nouvelle en tire une conclusion bien plus dure sur l'entreprise entière."
</div>

<div class="gem-box">
<strong>La pépite :</strong> ajoute un champ "date de dernier contact" mis à jour automatiquement à chaque email envoyé par le pipeline. C'est ce champ, et non la date de création de la candidature, qui doit servir de point de départ au calcul de la durée légale de conservation détaillée plus bas — la CNIL fixe le délai à partir du dernier contact, pas de la réception initiale.
</div>

<hr class="sep"/>

<h2 id="cas-concret">Cas concret : une campagne de recrutement saisonnier à 60 candidatures</h2>

<p>Reprenons, à titre illustratif (scénario construit pour ce calcul, pas un cas client documenté), une PME de la logistique qui ouvre 8 postes de préparateurs de commandes pour la période de fin d'année et reçoit 60 candidatures en trois semaines, gérées par une seule personne RH déjà chargée par ailleurs de la paie et de l'administratif courant.</p>

<blockquote>
<p>Volume : 60 candidatures sur 3 semaines pour 8 postes, soit environ 7,5 candidatures par poste ouvert<br/>
Temps de traitement manuel estimé par candidature (accusé de réception, suivi de statut, email de décision) : environ 12 minutes, soit 12 heures au total<br/>
Personne dédiée disponible : aucune, la RH partage son temps entre paie, administratif et recrutement</p>
</blockquote>

<p>Avec le pipeline décrit plus haut, chaque candidature reçoit son accusé de réception en quelques minutes après sa création dans la base Airtable, sans intervention manuelle. Sur les 60 candidatures, 22 restent bloquées plus de 5 jours ouvrés au statut "En évaluation" — le contrôle planifié quotidien envoie une alerte groupée à la RH plutôt que de laisser ces dossiers stagner silencieusement. Sur les 18 candidats reçus en entretien, chacun reçoit une confirmation immédiate et un rappel automatique la veille, ce qui réduit le nombre de no-show à l'entretien (un problème documenté comme récurrent dans le secteur logistique en période de forte demande). Enfin, les 42 candidats non retenus reçoivent chacun un email de décision — sans ce pipeline, la RH aurait probablement traité en priorité les 8 candidats retenus et laissé les 42 autres sans réponse, faute de temps disponible pour rédiger 42 emails individuels en pleine période de recrutement intensif.</p>

<p>Le temps RH réellement mobilisé sur le suivi administratif tombe ainsi d'environ 12 heures à moins de 2 heures (essentiellement le traitement des 22 alertes de blocage et la rédaction du contenu des emails de décision, une fois pour toutes, avant l'envoi automatisé), le reste étant absorbé par le scénario Make.</p>

<hr class="sep"/>

<h2 id="piege-airtable">Le piège du polling qui fait manquer des changements de statut</h2>

<p>C'est le point technique le plus souvent absent des tutoriels rapides "Make + Airtable pour le recrutement" : le module "Watch Records" de Make ne reçoit pas de notification instantanée quand un enregistrement change dans Airtable — il interroge la base à intervalle régulier (polling), avec un intervalle minimum de 15 minutes sur les plans gratuits et jusqu'à 1 minute sur les plans payants les plus élevés. Concrètement, un changement de statut effectué à 14h02 peut ne déclencher son email qu'à 14h15, voire plus tard selon le plan Make souscrit.</p>

<p>Un second problème, documenté sur plusieurs fils du forum officiel Make Community, est plus gênant : des utilisateurs rapportent que le déclencheur "Watch Records" ne se déclenche pas de façon fiable pour tous les nouveaux enregistrements ou changements, en particulier lorsque plusieurs champs sont modifiés dans la même opération — un enregistrement peut passer inaperçu si la configuration du champ "dernière modification" utilisé comme référence n'est pas strictement isolée aux colonnes qui doivent déclencher le scénario.</p>

<p>À cela s'ajoute la limite API propre à Airtable, indépendante de Make : 5 requêtes par seconde par base, sur tous les plans tarifaires sans exception. Lors d'une campagne de recrutement saisonnier avec plusieurs dizaines de candidatures traitées en même temps, un scénario mal conçu qui déclenche une rafale d'appels API peut heurter cette limite et recevoir des erreurs 429, avec l'obligation d'attendre 30 secondes avant que les requêtes suivantes n'aboutissent.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Compter sur une détection instantanée du changement de statut :</strong> le module Airtable de Make fonctionne en polling, avec un délai de 15 minutes minimum sur le plan gratuit — pas un déclenchement en temps réel.</li>
<li>❌ <strong>Modifier plusieurs champs en même temps sur un enregistrement sans isoler le champ qui doit déclencher le scénario :</strong> plusieurs utilisateurs du forum Make Community rapportent des déclenchements manqués dans ce cas précis.</li>
<li>❌ <strong>Lancer un traitement en masse (import de plusieurs dizaines de candidatures) sans limiter le débit d'appels API :</strong> la limite Airtable de 5 requêtes/seconde par base peut être atteinte lors d'une campagne de recrutement saisonnier.</li>
<li>❌ <strong>Laisser une candidature au statut "Décision" indéfiniment sans déclencher le minuteur de conservation :</strong> voir la section CNIL ci-dessous — la conservation illimitée de données candidats est une non-conformité, pas une simple négligence administrative.</li>
</ul>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Fil Make Community — Watch Records qui ne se déclenche pas</strong> · community.make.com, identifié en recherche croisée, 2026</div>
</div>
<div class="reddit-body">Un fil intitulé "Airtable Watch Records Not running when new record is created in Airtable" documente des cas où le déclencheur ne capte pas un nouvel enregistrement ou un changement de statut — la recommandation qui en ressort : isoler précisément le ou les champs qui doivent servir de référence à la détection, plutôt que de se fier au champ générique "dernière modification" qui peut être touché par des changements sans rapport avec le statut suivi.</div>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Documentation officielle Airtable — limite API</strong> · support.airtable.com, 2026</div>
</div>
<div class="reddit-body">La documentation officielle d'Airtable confirme une limite de 5 requêtes par seconde par base sur tous les plans tarifaires, gratuit comme payant, avec un code d'erreur 429 et une pénalité de 30 secondes avant que les requêtes suivantes n'aboutissent en cas de dépassement.</div>
</div>

<hr class="sep"/>

<h2 id="rgpd">Ce que la CNIL impose vraiment sur la durée de conservation (avril 2026)</h2>

<p>C'est l'angle le plus souvent absent des tutoriels d'automatisation RH consultés pour cet article, alors qu'il est directement documenté dans un référentiel officiel publié par la CNIL en avril 2026 : les données d'un candidat non retenu doivent être détruites de la base active deux ans après le dernier contact avec ce candidat — pas deux ans après la réception de sa candidature, ce qui change concrètement la date de départ du calcul si le processus s'est étalé sur plusieurs mois.</p>

<p>Au-delà de ce délai, une conservation prolongée dans une "candidathèque" (base de profils à recontacter pour de futures opportunités) n'est possible qu'avec le consentement explicite du candidat, recueilli séparément. Passé le délai et sans ce consentement, les données doivent être supprimées ou anonymisées. Un cas particulier existe pour les candidats non retenus qui ont initié une procédure : dans ce contexte précis, une conservation à titre probatoire de cinq ans est admise, mais avec des restrictions d'accès strictes — ce n'est pas un délai à appliquer par défaut à toutes les candidatures.</p>

<p>Pour un pipeline Make + Airtable, cette règle se traduit concrètement par une brique supplémentaire à ajouter au scénario décrit plus haut : au moment où une candidature passe au statut "Décision — non retenu", un scénario planifié (mensuel suffit) calcule si le délai de deux ans depuis le champ "date de dernier contact" est dépassé, et si oui, déclenche soit une demande de consentement pour la candidathèque, soit la suppression ou l'anonymisation de la ligne correspondante.</p>

<div class="tool-examples">Source réglementaire : <a href="https://www.cnil.fr/sites/default/files/2026-04/referentiel_durees_de_conservation_gestion_des_ressources_humaines.pdf" target="_blank" rel="noopener">Référentiel CNIL — durées de conservation, gestion des ressources humaines (avril 2026)</a></div>

<hr class="sep"/>

<h2 id="comparatif">Make + Airtable vs Taleez vs Manatal : suivi maison ou ATS dédié</h2>

<p>Deux ATS français et internationaux reviennent régulièrement en alternative à un pipeline construit soi-même, avec des logiques de coût et de mise en place très différentes.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Make + Airtable</th><th>Taleez</th><th>Manatal</th></tr></thead>
<tbody>
<tr><td>Positionnement</td><td>Pipeline sur mesure, construit et maintenu en interne</td><td>ATS français pensé pour les PME et ETI, diffusion 90+ jobboards</td><td>ATS international, parsing IA et scoring intégrés</td></tr>
<tr><td>Mise en place</td><td>Élevée — scénario, base et emails à configurer soi-même</td><td>Faible — plateforme clé en main, démo commerciale requise</td><td>Faible à moyenne — plateforme clé en main, self-service possible</td></tr>
<tr><td>Personnalisation des statuts</td><td>Entièrement libre, autant d'étapes que nécessaire</td><td>Configurable dans les limites du produit</td><td>Configurable, pipeline visuel inclus</td></tr>
<tr><td>Conformité CNIL intégrée</td><td>À construire soi-même (voir section dédiée)</td><td>Généralement intégrée nativement sur un ATS RH français</td><td>À vérifier selon la localisation des données (hébergement hors UE possible)</td></tr>
<tr><td>Prix d'entrée</td><td>Gratuit en test, 10,59€/mois (Make) + 0-24$/mois (Airtable)</td><td>Sur devis uniquement, pas d'essai self-service, dès ~10 recrutements/an</td><td>Dès 15$/mois par utilisateur (plan de base)</td></tr>
</tbody>
</table>

<p>Taleez séduit par sa proposition clé en main pensée spécifiquement pour le marché français, avec une conformité RGPD déjà intégrée au produit — la contrepartie est l'absence totale de tarif public et d'essai en libre-service, un processus commercial classique de démonstration puis devis. Manatal se positionne sur un terrain plus international avec du scoring et du parsing IA intégrés dès l'entrée de gamme, mais impose de vérifier où les données candidats sont réellement hébergées si la conformité RGPD est une priorité stricte. Le pipeline Make + Airtable reste l'option la moins chère et la plus flexible sur la définition des statuts, au prix d'un effort de configuration initial et d'une conformité CNIL à construire explicitement, comme détaillé plus haut.</p>

<hr class="sep"/>

<h2 id="cout-reel">Ce que ça coûte vraiment selon le volume de candidatures</h2>

<p>Le calcul dépend principalement du nombre de candidatures actives simultanément et du nombre de recruteurs qui doivent accéder à la base.</p>

<table class="comparison-table">
<thead><tr><th>Volume</th><th>Make + Airtable</th><th>Taleez</th><th>Manatal</th></tr></thead>
<tbody>
<tr><td>Faible (moins de 20 candidatures actives)</td><td>Gratuit (Make Free + Airtable Free suffisent)</td><td>Généralement hors cible commerciale (seuil ~10 recrutements/an)</td><td>15-59$/mois selon plan, peut être surdimensionné</td></tr>
<tr><td>Moyen (20 à 100 candidatures actives, 2-3 recruteurs)</td><td>10,59€/mois (Make Core) + 20-24$/mois/utilisateur (Airtable Team)</td><td>Devis à négocier, généralement compétitif à ce volume pour une PME</td><td>Compétitif, plateforme pensée pour ce volume</td></tr>
<tr><td>Élevé (100+ candidatures actives, recrutement saisonnier)</td><td>18,82€/mois (Make Pro) + 45$/mois/utilisateur (Airtable Business) — attention à la limite API 5 req/s en pic</td><td>Devis palier supérieur, généralement le format le plus adapté à ce volume</td><td>Palier supérieur, scoring IA plus rentable à ce volume</td></tr>
</tbody>
</table>

<p>Sur un volume faible à moyen, le pipeline Make + Airtable reste le plus économique, avec un coût qui tient largement sous la barre des 50€/mois tout compris. Taleez et Manatal deviennent des calculs plus défendables à mesure que le volume de recrutement grimpe et que le temps passé à maintenir un pipeline maison dépasse la valeur d'un abonnement à un ATS dédié qui inclut déjà la diffusion multi-jobboards, le parsing et souvent la conformité RGPD prête à l'emploi.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui a vraiment besoin de ce pipeline ?</h2>

<p>Toutes les structures n'ont pas besoin d'un pipeline Make dédié. En dessous de quelques candidatures par mois, un tableur suivi manuellement reste gérable sans automatisation.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Recrutement occasionnel (1-2 postes/an)</td><td>Suivi manuel, pas de pipeline</td><td>Le temps de configuration dépasse le temps gagné à ce volume</td></tr>
<tr><td>PME qui recrute en continu, budget serré</td><td>Make + Airtable</td><td>Coût minimal, statuts entièrement personnalisables, contrôle total sur les emails candidats</td></tr>
<tr><td>PME française, veut une conformité RGPD prête à l'emploi</td><td>Taleez</td><td>ATS pensé pour le marché français, conformité déjà intégrée, pas de pipeline à maintenir</td></tr>
<tr><td>Structure avec volume élevé, veut du scoring IA intégré</td><td>Manatal</td><td>Parsing et scoring dès l'entrée de gamme, mais vérifier l'hébergement des données</td></tr>
<tr><td>Toute structure, quel que soit l'outil choisi</td><td>Un email de retour systématique, même en cas de refus</td><td>Le silence reste, d'après les retours croisés sur l'expérience candidat, la source d'insatisfaction la plus citée</td></tr>
</tbody>
</table>

<p>La vraie question n'est donc pas "quel outil suit le mieux une candidature dans l'absolu", mais "à partir de quel volume de recrutement le temps de configuration d'un pipeline maison devient rentable face à un ATS clé en main qui inclut déjà la conformité RGPD". En dessous du seuil, un suivi manuel rigoureux suffit. Au-dessus, l'arbitrage se joue entre le coût minimal et la flexibilité totale de Make + Airtable, et la simplicité d'un ATS dédié comme Taleez ou Manatal — mais dans tous les cas, la durée légale de conservation fixée par la CNIL en avril 2026 s'applique, que le suivi soit automatisé ou manuel.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Combien de temps peut-on garder les données d'un candidat non retenu ?</h3>
<p>Deux ans à compter du dernier contact avec le candidat, selon le référentiel CNIL publié en avril 2026. Au-delà, une conservation en candidathèque nécessite son consentement explicite ; sans ce consentement, les données doivent être supprimées ou anonymisées.</p>
</div>

<div class="faq-item">
<h3>Pourquoi mon scénario Make ne détecte-t-il pas immédiatement un changement de statut dans Airtable ?</h3>
<p>Parce que le module Airtable de Make fonctionne par vérification périodique (polling), pas par notification instantanée — l'intervalle minimum est de 15 minutes sur le plan gratuit et peut descendre à 1 minute sur les plans payants les plus élevés.</p>
</div>

<div class="faq-item">
<h3>Ce pipeline remplace-t-il le tri des CV ?</h3>
<p>Non, ce sont deux briques complémentaires et distinctes : le <a href="/blog/automatiser-tri-cv-make-2026/">tri des CV</a> présélectionne les candidatures avant tout entretien, tandis que celui-ci suit chaque candidature à travers ses statuts après la présélection et gère les relances.</p>
</div>

<div class="faq-item">
<h3>Airtable ou Notion pour une base de suivi de candidatures ?</h3>
<p>Airtable pour un pipeline à statuts fixes avec vue kanban générée automatiquement — sa structure tabulaire relationnelle s'y prête plus directement. Notion reste pertinent si le suivi candidatures doit cohabiter avec de la documentation ou des notes d'entretien détaillées dans le même espace.</p>
</div>

<div class="faq-item">
<h3>Combien coûte ce pipeline pour une PME qui recrute en continu ?</h3>
<p>Généralement entre 30 et 50€/mois tout compris pour 20 à 100 candidatures actives (Make Core à 10,59€ plus Airtable Team à partir de 20-24$/mois/utilisateur), contre un devis sur mesure pour un ATS dédié comme Taleez.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Combien de temps peut-on garder les données d'un candidat non retenu ?", "acceptedAnswer": {"@type": "Answer", "text": "Deux ans à compter du dernier contact avec le candidat, selon le référentiel CNIL publié en avril 2026. Au-delà, une conservation en candidathèque nécessite son consentement explicite."}},
{"@type": "Question", "name": "Pourquoi mon scénario Make ne détecte-t-il pas immédiatement un changement de statut dans Airtable ?", "acceptedAnswer": {"@type": "Answer", "text": "Le module Airtable de Make fonctionne par vérification périodique (polling), avec un intervalle minimum de 15 minutes sur le plan gratuit et jusqu'à 1 minute sur les plans payants les plus élevés."}},
{"@type": "Question", "name": "Ce pipeline remplace-t-il le tri des CV ?", "acceptedAnswer": {"@type": "Answer", "text": "Non, ce sont deux briques complémentaires : le tri des CV présélectionne avant l'entretien, ce pipeline suit chaque candidature après la présélection et gère les relances."}},
{"@type": "Question", "name": "Airtable ou Notion pour une base de suivi de candidatures ?", "acceptedAnswer": {"@type": "Answer", "text": "Airtable pour un pipeline à statuts fixes avec vue kanban automatique. Notion si le suivi doit cohabiter avec de la documentation ou des notes d'entretien détaillées."}},
{"@type": "Question", "name": "Combien coûte ce pipeline pour une PME qui recrute en continu ?", "acceptedAnswer": {"@type": "Answer", "text": "Généralement entre 30 et 50 euros par mois pour 20 à 100 candidatures actives, contre un devis sur mesure pour un ATS dédié comme Taleez."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/automatiser-tri-cv-make-2026/">Automatiser le tri des CV avec Make (2026)</a> — la brique en amont : présélection et scoring des candidatures avant l'entretien, avant que ce pipeline ne prenne le relais sur le suivi.</li>
<li><a href="/blog/notion-ai-onboarding-rh-nouveaux-employes-2026/">Notion AI : automatiser l'onboarding RH de vos employés (2026)</a> — la suite logique une fois la candidature transformée en embauche : l'intégration du nouvel employé.</li>
<li><a href="/blog/alimenter-crm-emails-make-2026/">Make pour alimenter son CRM depuis les emails (2026)</a> — le même principe de déclenchement Make sur changement de statut, appliqué à la capture de contacts commerciaux plutôt qu'au recrutement.</li>
<li><a href="/blog/automatiser-facturation-freelance-make-2026/">Automatiser sa facturation freelance avec Make (2026)</a> — un autre pipeline Make avec relances automatiques et gestion de statuts, appliqué à la facturation.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — pour approfondir pourquoi les relances vers un candidat externe restent, dans ce pipeline, une action déclenchée sur statut plutôt que décidée de façon autonome par une IA.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make transforme chaque changement de statut d'une candidature en action automatique (accusé de réception, alerte au recruteur si ça traîne, email de décision systématique) pendant qu'Airtable sert de base de suivi visuelle en kanban, pour un coût qui reste sous 50€/mois jusqu'à une centaine de candidatures actives. Deux pièges techniques à connaître avant de construire ce pipeline : le déclencheur Airtable de Make fonctionne en polling (15 minutes de délai minimum sur le plan gratuit) et non en temps réel, et la limite API Airtable de 5 requêtes/seconde par base peut être atteinte lors d'un pic de recrutement saisonnier. Sur le plan légal, le référentiel CNIL publié en avril 2026 fixe la conservation des données d'un candidat non retenu à deux ans à compter du dernier contact — un point que ce pipeline doit intégrer explicitement, pas seulement suivre les statuts sans jamais purger les données.</p>
</div>
</footer>

---
title: "Notion AI : automatiser l'onboarding RH de vos employés (2026)"
sujet: "Onboarding RH automatisé"
description: "Notion AI et Make peuvent-ils intégrer un employé sans y perdre trois jours ? Pipeline, pricing réel 2026, comparatif BambooHR/Personio/Factorial."
permalink: notion-ai-onboarding-rh-nouveaux-employes-2026
date: 2026-09-25
outils: ["Notion AI", "Make"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: [notion ai, onboarding rh, intégration nouveaux employés, make, automatisation rh, gestion des talents]
readingTime: "20 min"
charte: rich
accent: "#2563EB"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "Un nouvel employé arrive lundi. Le compte Google n'est pas prêt, personne ne sait qui lui montre l'imprimante, et le contrat traîne encore dans une boîte mail. Voici comment Notion AI et Make transforment ça en système : pipeline complet, pricing réel 2026, comparatif BambooHR/Personio/Factorial, et la limite technique que personne ne documente."
keywords: [notion ai onboarding rh, automatiser onboarding employés, intégration nouveaux salariés ia, make onboarding rh, onboarding rh 2026, notion make nouveaux employés]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Le nouvel employé arrive un lundi à 9h. Le compte Google Workspace n'est créé que vers midi parce que la personne qui devait s'en charger était en réunion. Personne n'a pensé à l'ajouter au canal Slack de l'équipe avant le déjeuner. Le contrat de travail signé traîne encore en pièce jointe d'un email vieux de dix jours, et la checklist "à faire pour un nouvel arrivant" existe — quelque part, dans un Google Doc que trois personnes ont modifié sans se concerter, avec deux versions différentes qui circulent encore.</p>

<p>Ce n'est pas un problème de mauvaise volonté. C'est un problème de mémoire distribuée entre plusieurs personnes (RH, manager, IT, parfois personne en particulier) sans qu'aucune n'ait une vue d'ensemble de ce qui a été fait et de ce qui reste à faire. Dans une petite structure, l'onboarding d'un nouvel employé se répète rarement assez souvent pour qu'un processus se stabilise tout seul — et c'est précisément pour ça qu'il reste bricolé d'une embauche à l'autre.</p>

<p>Le coût de ce bricolage n'est pas seulement une matinée gênante. 22% du turnover d'une entreprise survient dans les 45 premiers jours d'un employé, et 4% des nouvelles recrues démissionnent dès le premier jour. Près d'un tiers des départs se décident dans les six premiers mois — et la décision mentale de partir se prend souvent dès la première semaine, bien avant la démission formelle. Un recrutement raté coûte entre 100 et 150% de la rémunération annuelle du poste, soit 45 000 à 100 000€ en pertes directes et indirectes selon la taille du poste.</p>

<p>Ce qui a changé en 2026, ce n'est pas qu'il faille enfin un processus d'onboarding — tout le monde le sait depuis longtemps. C'est que Notion AI peut désormais tenir ce processus comme un hub central vivant, et que Make peut agir dessus sans qu'un humain doive se souvenir de créer chaque compte à la main. Ce que ce duo ne fait jamais, et qu'aucun outil ne devrait prétendre faire à ta place : signer un contrat de travail à ta place, ou remplacer le moment où un manager s'assoit dix minutes avec son nouvel employé pour lui dire, simplement, qu'il est content qu'il soit là.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> ce que coûte vraiment un onboarding RH bricolé (chiffres turnover et recrutement raté), l'architecture complète Notion AI + Make pour intégrer un nouvel employé de la signature du contrat à la fin du premier mois, le pricing réel 2026 des deux outils, la limite technique de l'API Notion que la quasi-totalité des tutoriels grand public ignore, un comparatif honnête face à BambooHR, Personio et Factorial, et ce que ce système ne remplacera jamais.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#cout">Ce que coûte vraiment un onboarding RH bricolé</a></li>
<li><a href="#criteres">5 critères pour un onboarding RH qui tient dans le temps</a></li>
<li><a href="#notion-ai">Notion AI comme hub central de l'onboarding</a></li>
<li><a href="#make">Make comme moteur qui provisionne les comptes</a></li>
<li><a href="#pipeline">Le pipeline complet : de la signature à la fin du premier mois</a></li>
<li><a href="#limite">La limite que personne ne documente : le rate limit de l'API Notion</a></li>
<li><a href="#budget">Combien ça coûte selon la taille de ton équipe</a></li>
<li><a href="#comparatif">Notion AI + Make vs BambooHR, Personio, Factorial</a></li>
<li><a href="#limites">Ce que ce système ne remplacera jamais</a></li>
<li><a href="#verdict">Verdict : qui devrait automatiser son onboarding RH ?</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="cout">Ce que coûte vraiment un onboarding RH bricolé</h2>

<p>Avant de construire quoi que ce soit, la question qui compte est simple : est-ce qu'un onboarding structuré change vraiment quelque chose, ou est-ce qu'on se donne juste bonne conscience avec une checklist qu'on ne relit jamais ? Les chiffres disponibles répondent sans détour.</p>

<p>22% du turnover d'une entreprise se joue dans les 45 premiers jours d'un employé. 4% des nouvelles recrues quittent le poste dès le premier jour — souvent parce que la réalité du poste ne correspondait pas à ce qui avait été promis, ou parce que l'accueil a été si chaotique qu'il a semblé annoncer la suite. Près d'un tiers des démissions surviennent dans les six premiers mois, et la décision de partir se prend, dans la majorité des cas, dès la première semaine — bien avant que la lettre de démission ne parte réellement.</p>

<p>Le coût financier suit directement ces chiffres. Un recrutement qui échoue coûte entre 100 et 150% de la rémunération annuelle du poste concerné, et le coût total d'un mauvais recrutement (départ avant 12 mois) se situe entre 45 000€ et 100 000€ en pertes directes et indirectes — recrutement à refaire, formation perdue, désorganisation de l'équipe, image employeur écornée. Côté recrutement lui-même, 17% des candidats refusent finalement une offre d'emploi à cause d'un mauvais onboarding constaté ou anticipé pendant le processus.</p>

<div class="pullquote">"La décision de rester ou de partir ne se prend presque jamais le jour de la démission. Elle se prend dans la première semaine, pendant que personne ne regarde."</div>

<p>À l'inverse, les nouvelles recrues qui bénéficient d'une structure d'intégration claire ont 58% de chances supplémentaires de rester dans l'entreprise après trois ans. Ce n'est pas un effet marginal — c'est la différence entre un poste qui se remplace une fois tous les trois ans et un poste qui se remplace deux ou trois fois sur la même période, avec le coût cumulé que ça implique.</p>

<p>Rien de tout ça ne dit qu'un logiciel remplace un bon management. Ça dit que le facteur qui sépare un onboarding qui retient un employé d'un onboarding qui l'a déjà perdu avant la fin du mois est souvent une question de discipline et de constance — exactement ce que Notion AI et Make peuvent prendre en charge, sans qu'un humain doive s'en souvenir un lundi matin chargé.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères pour un onboarding RH qui tient dans le temps</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Un déclencheur unique et fiable :</strong> la signature du contrat (ou une date de démarrage confirmée) lance tout le reste automatiquement — pas un email qu'on envoie "quand on y pense".</span></li>
<li><span class="need-number">2</span> <span><strong>Tous les comptes prêts avant le jour 1 :</strong> Google Workspace, Slack, outils métier — créés la veille, pas improvisés le matin même pendant que le nouvel employé attend dans le hall.</span></li>
<li><span class="need-number">3</span> <span><strong>Un statut visible pour toute l'équipe :</strong> RH, manager et IT voient au même endroit ce qui est fait et ce qui reste à faire — pas trois versions différentes d'une checklist dans trois boîtes mail.</span></li>
<li><span class="need-number">4</span> <span><strong>Un suivi qui dépasse le jour 1 :</strong> un onboarding qui s'arrête après la visite des locaux rate l'essentiel — le vrai risque de départ se joue sur les 30 à 90 premiers jours, pas la première journée.</span></li>
<li><span class="need-number">5</span> <span><strong>Une validation humaine sur ce qui doit rester humain :</strong> le système prépare, rappelle, provisionne — il ne remplace jamais le moment où un manager accueille réellement son nouvel employé.</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="notion-ai">Notion AI comme hub central de l'onboarding</h2>

<p>Notion n'a jamais été un SIRH (système d'information RH). C'est un espace de travail généraliste — et c'est justement ce qui le rend pertinent pour une petite structure : la base "Nouveaux employés" peut vivre au même endroit que le wiki de l'entreprise, l'organigramme et la documentation des outils internes, sans jongler entre trois logiciels séparés pour une équipe de dix personnes qui recrute deux ou trois fois par an.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#000000;">N</div>
<div class="tool-card-meta">
<div class="tool-card-name">Notion AI</div>
<div class="tool-card-type">Espace de travail + agents IA — pas un SIRH dédié</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (~11 960 avis)</span></div>
</div>

<p>Notion propose dans sa galerie officielle un template "AI Onboarding Hub" pensé pour centraliser les pages employé, la formation, les politiques internes et les ressources — de quoi démarrer une structure d'intégration sans repartir de zéro. Ce qui a changé en 2026, c'est que l'IA qui vit dans cet espace peut désormais agir sur cette base plutôt que seulement l'afficher : les agents introduits avec Notion 3.0 (septembre 2025) lisent et écrivent sur l'ensemble du workspace, et les Custom Agents de février 2026 permettent de faire tourner cette logique sur une planification — un agent qui vérifie chaque matin où en est chaque intégration en cours, sans clic manuel.</p>

<div class="tool-examples">Point de départ officiel : <a href="https://www.notion.com/templates/onboarding-hub" target="_blank" rel="noopener">Notion — AI Onboarding Hub Template</a></div>

<h3>La base "Nouveaux employés" qui rend le statut visible sans effort</h3>

<p>Concrètement : une base de données "Onboarding" avec une propriété <strong>Statut</strong> typée (select) qui prend six valeurs — <strong>Contrat signé</strong>, <strong>Comptes en préparation</strong>, <strong>Jour 1</strong>, <strong>Semaine 1</strong>, <strong>Mois 1</strong>, <strong>Intégré</strong> — une <strong>date de démarrage</strong>, un <strong>manager référent</strong> (relation vers la base Équipe), et un <strong>département</strong> (select) qui détermine quels accès et quelles formations s'appliquent. Rien de tout ça n'existe par défaut dans un Google Doc partagé : c'est une structure à construire une fois, qui sert ensuite à chaque nouvelle embauche.</p>

<p>Le vrai apport de l'agent Notion n'est pas de rédiger le livret d'accueil à ta place — c'est de raisonner sur cette base une fois qu'elle existe, et de repérer ce qui traîne. Un prompt qui fonctionne pour ce cas précis :</p>

<p><em>"Consulte la base 'Onboarding'. Liste tous les employés dont le statut n'a pas changé depuis plus de 3 jours ouvrés par rapport à leur date de démarrage prévue. Pour chacun, indique le manager référent, le département et le statut bloqué. Marque leur ligne comme 'À relancer'."</em></p>

<p>Le résultat n'est pas un compte créé ni un email envoyé — Notion AI ne fait ni l'un ni l'autre nativement, on y revient à l'étape suivante. C'est une liste fiable de ce qui prend du retard, générée sans que le responsable RH doive rouvrir chaque dossier un par un le vendredi pour vérifier où en est chaque intégration.</p>

<div class="pullquote">"Notion is saving new employees days, if not weeks, of their onboarding." — témoignage client cité dans une étude de cas officielle Notion x Remote</div>

<h3>Le piège de pricing qui revient sur tous les cas d'usage Notion AI en 2026</h3>

<p>Jusqu'au 13 mai 2025, l'IA complète de Notion existait en add-on autonome à environ 10$ par membre et par mois, activable sur n'importe quel plan. Depuis cette date, Notion a retiré cet add-on pour les nouveaux comptes et replié l'IA complète — agents compris — exclusivement dans le plan Business, lui-même passé à 20$ par membre et par mois en facturation annuelle (24$ en mensuel).</p>

<p>Pour un onboarding RH, la question n'est pas anecdotique : le plan Plus à 10$/mois suffit largement pour la structure — bases reliées, statuts, vue Kanban par étape — sans un centime d'IA. Ce qui bascule vers Business, c'est uniquement la génération automatique de la liste des intégrations en retard et le suivi sans intervention manuelle.</p>

<div class="pricing-intro">Trois niveaux réellement pertinents pour un onboarding RH :</div>
<div class="pricing-block">
<div class="pricing-block-title">Plans Notion 2026 pour un onboarding RH</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">Bases de données complètes, vues Kanban et calendrier incluses — suffisant pour la structure, sans agent IA</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Plus</div>
<div class="pricing-plan-price">10$<span>/mois</span></div>
<div class="pricing-plan-note">Historique et partage illimités — le hub complet, toujours sans IA depuis mai 2025</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Requis pour l'IA</div>
<div class="pricing-plan-name">Business</div>
<div class="pricing-plan-price">20$<span>/user/mois</span></div>
<div class="pricing-plan-note">Agent capable de repérer les intégrations en retard et de tenir le statut à jour. Facturation annuelle, 24$ en mensuel.</div>
</div>
</div>
</div>

<p>Le poste à surveiller une fois sur Business : les Custom Agents facturent depuis le 4 mai 2026 des "Notion credits" séparés, à 10$ pour 1 000 crédits, mutualisés sur le workspace. Une analyse indépendante publiée sur DEV Community documente l'exemple d'un agent d'onboarding personnalisé ("Onboarding Eddie") consommant environ 200 crédits par intégration complète — soit environ 2$ par nouvelle recrue, un montant négligeable même pour une structure qui recrute chaque mois.</p>

<div class="ratings-block">
<p>G2 : 4.6/5 sur environ 11 960 avis. Capterra : 4.7/5 sur 2 780 avis. Points forts récurrents : l'IA pour les power users, la flexibilité des bases de données, la vitesse de mise en place. Sur Capterra, 84% des avis négatifs récents (échantillon de 170) mentionnent des ralentissements sur les grosses bases — pertinent pour une base "Onboarding" qui accumule des dizaines d'intégrations passées sans être archivée.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts pour ce cas d'usage</h4>
<ul>
<li><span class="pro-dot"></span>Un seul espace pour l'onboarding, le wiki d'entreprise et l'organigramme — zéro ressaisie entre outils</li>
<li><span class="pro-dot"></span>Vue Kanban native pour visualiser où en est chaque intégration en cours</li>
<li><span class="pro-dot"></span>Template dupliquable par employé : chaque nouvelle recrue reçoit sa propre page pré-remplie</li>
<li><span class="pro-dot"></span>Agent capable de repérer les retards à partir de vraies dates, pas d'une estimation</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles pour ce cas d'usage</h4>
<ul>
<li><span class="con-dot"></span>Aucune création de compte externe native — Notion n'ouvre ni Google Workspace ni Slack tout seul</li>
<li><span class="con-dot"></span>IA complète réservée au plan Business (20$/user/mois), coûteux pour une équipe RH de plusieurs personnes</li>
<li><span class="con-dot"></span>Pas de signature électronique légale intégrée — le contrat de travail signe ailleurs</li>
<li><span class="con-dot"></span>Custom Agents facturés en credits séparés depuis mai 2026, en plus de l'abonnement</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Notion AI excelle comme hub central — statut fiable, page dédiée par employé, vue d'ensemble pour toute l'équipe. Il ne crée aucun compte externe et ne signe rien tout seul. Sans un outil d'automatisation à côté, l'agent reste un assistant qu'on interroge, pas un système qui agit sur le monde extérieur.</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Notion</div>
<h3>Plan Free permanent — aucune CB requise</h3>
<p>Le plan gratuit suffit pour construire toute la structure (base Onboarding, statuts, vue Kanban) et valider la méthode sur les premières embauches. L'agent capable de repérer automatiquement les intégrations en retard nécessite ensuite le plan Business à 20$/user/mois — résiliable à tout moment, sans engagement.</p>
<div class="cta-trial-actions">
<a href="https://www.notion.com/pricing" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Notion gratuitement →</a>
<span class="cta-trial-note">Plan Free permanent · Business dès 20$/user/mois</span>
</div>
</div>

<hr class="sep"/>

<h2 id="make">Make comme moteur qui provisionne les comptes</h2>

<p>Notion liste, structure, garde en mémoire. Mais un agent Notion qui tourne "sur planification" reste enfermé dans Notion — il ne peut pas nativement créer un compte Google Workspace, inviter quelqu'un sur Slack ou envoyer l'email de bienvenue avec les accès. C'est là que Make prend le relais : il surveille la base "Onboarding", détecte le changement de statut qui compte, et agit à l'extérieur.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — scénarios visuels, déclencheurs, intégrations multi-outils</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (266+ avis)</span></div>
</div>

<p>Make écoute la base Notion "Onboarding" via l'API et réagit quand une ligne passe au statut "Contrat signé". Le scénario crée alors le compte Google Workspace via l'API Admin, invite le nouvel employé sur les canaux Slack pertinents selon son département, duplique la page Notion individuelle depuis le template, et envoie un email de bienvenue personnalisé — éventuellement affiné par un module IA pour adapter le ton selon le poste et l'équipe.</p>

<div class="tool-examples">Intégration native : <a href="https://www.make.com/en/integrations/notion" target="_blank" rel="noopener">make.com — Notion</a></div>

<h3>Des parcours différents selon le département — pas un seul chemin pour tout le monde</h3>

<p>Le piège le plus courant d'un onboarding automatisé à l'aveugle est de traiter un développeur et une commerciale de la même façon. La logique conditionnelle de Make permet de router le scénario selon le département renseigné sur la fiche : accès GitHub et environnement de développement pour l'ingénierie, accès CRM et formation produit pour les ventes, accès aux outils de design pour le marketing. Chaque branche déclenche sa propre checklist de tâches dans Notion, avec ses propres échéances à J+1, J+7 et J+30.</p>

<div class="ratings-block">
<p>G2 : 4.6/5 sur 266+ avis, 77% de petites entreprises. Avis vérifié : "Make.com is a fantastic platform for building automations and no-code solutions... The number of features it offers is astonishing — significantly more than most competitors." Point faible récurrent : la prévisibilité des scénarios complexes et la migration vers les "credits" en août 2025, qui peut surprendre sur des scénarios IA gourmands en tokens.</p>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Plusieurs fils du forum officiel Make Community</strong> · module "Watch Database Items" (Notion)</div>
</div>
<div class="reddit-body">Plusieurs utilisateurs signalent que le module de surveillance Notion vérifie la base toutes les minutes par défaut, consommant nettement plus d'opérations que prévu sur un plan Free, et qu'un changement multiple sur une même ligne dans la même minute peut ne déclencher qu'un seul des événements attendus.</div>
</div>

<p>Pour un onboarding RH, ce comportement compte : si le manager change le statut deux fois rapidement (par erreur, puis correction), seul le premier changement peut déclencher le scénario. La parade documentée par la communauté : espacer les changements de statut de quelques minutes, ou ajouter une étape de relecture avant validation plutôt que de corriger à la volée.</p>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Intégration Notion bidirectionnelle (lecture + écriture via API)</li>
<li><span class="pro-dot"></span>Connecteurs natifs Google Workspace Admin et Slack pour la création de comptes</li>
<li><span class="pro-dot"></span>Logique conditionnelle avancée pour router un parcours différent par département</li>
<li><span class="pro-dot"></span>Peut notifier Slack ou email si une étape reste bloquée au-delà d'un délai fixé</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Migration operations → credits (août 2025) : les modules IA consomment plus que prévu sur gros volumes</li>
<li><span class="con-dot"></span>Module "Watch Database Items" imparfait sur les changements rapprochés (voir plus haut)</li>
<li><span class="con-dot"></span>Débogage peu intuitif sur les scénarios à plusieurs branches conditionnelles pour un premier automatisme</li>
<li><span class="con-dot"></span>Historique d'exécutions limité à 30 jours sur le plan Core</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make est la brique qui agit réellement — créer des comptes, inviter sur Slack, envoyer l'email de bienvenue — là où Notion AI se limite à observer et lister. Le plan Core à 10,59€/mois couvre largement une activité de quelques embauches par mois avec un parcours en plusieurs étapes chacune.</div>
</div>

<div class="pricing-intro">Make facture par workspace, en credits mensuels. 1 credit = 1 opération standard depuis la migration d'août 2025.</div>
<div class="pricing-block">
<div class="pricing-block-title">Plans Make 2026</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 credits/mois, 2 scénarios actifs — suffisant pour tester le pipeline sur les premières embauches</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 credits/mois, scénarios illimités, exécution toutes les 15 min — couvre plusieurs embauches par mois avec parcours multi-étapes</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">18,82€<span>/mois</span></div>
<div class="pricing-plan-note">Logs d'exécution complets, exécution prioritaire — utile si la création de comptes doit partir sans délai la veille du jour 1</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan Free inclus — aucune CB requise pour commencer</h3>
<p>Le plan gratuit avec 1 000 credits/mois suffit pour tester le scénario de provisionnement sur les deux ou trois premières embauches. Pour un rythme régulier de plusieurs recrutements par mois avec parcours différenciés par département, le plan Core à 10,59€/mois couvre largement le besoin.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan Free permanent · Core dès 10,59€/mois</span>
</div>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le pipeline complet : de la signature à la fin du premier mois</h2>

<p>Voici l'architecture qu'on peut monter en une demi-journée une fois les comptes configurés. Cinq briques, chacune avec un rôle précis.</p>

<h3>Brique 1 — Déclencheur : contrat signé (au moment de la signature)</h3>

<p>Dès que le contrat de travail est signé — via Yousign, DocuSign ou tout outil équivalent connecté en amont — une entrée apparaît dans la base Notion "Onboarding" avec le statut "Contrat signé", la date de démarrage, le département et le manager référent.</p>

<h3>Brique 2 — Provisionnement automatique (déclenché sur événement)</h3>

<p>Make détecte ce changement de statut et crée en une seule exécution : le compte Google Workspace via l'API Admin, l'invitation aux canaux Slack pertinents pour le département, et la duplication de la page Notion individuelle depuis le template d'onboarding.</p>

<h3>Brique 3 — Email de bienvenue et planning (immédiatement après)</h3>

<p>Un email personnalisé part avec les identifiants, le planning de la première semaine et le nom du manager référent. Un module IA peut adapter le ton et le contenu selon le poste, sans partir d'un template générique identique pour un poste technique et un poste commercial.</p>

<h3>Brique 4 — Checklist par palier (J+1, J+7, J+30)</h3>

<p>La page individuelle contient une checklist typée avec des échéances : matériel remis et accès testés à J+1, premier point d'étape avec le manager à J+7, entretien de mi-parcours à J+30. Chaque case cochée en retard déclenche une alerte au manager référent, pas seulement aux RH.</p>

<h3>Brique 5 — Clôture ou alerte (surveillance continue)</h3>

<p>Si toutes les étapes sont cochées à temps, le statut passe à "Intégré" et l'intégration se referme proprement. Si une étape reste bloquée plus de trois jours ouvrés au-delà de son échéance, Make notifie le manager et les RH par Slack — pas pour sanctionner, mais pour que personne ne découvre à J+45 qu'un nouvel employé n'a jamais eu son point d'étape.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline onboarding RH — Notion AI + Make</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 220" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="220" fill="#fafaf8" rx="10"/>
  <rect x="15" y="65" width="140" height="90" rx="8" fill="#000" opacity="0.06"/>
  <rect x="15" y="65" width="140" height="90" rx="8" fill="none" stroke="#222" stroke-width="1.5"/>
  <text x="85" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#111">CONTRAT SIGNÉ</text>
  <text x="85" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Yousign / DocuSign</text>
  <text x="85" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">→ base Notion</text>
  <text x="85" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">J-5 à J-1</text>
  <line x1="155" y1="110" x2="180" y2="110" stroke="#2563EB" stroke-width="1.5" marker-end="url(#a5)"/>
  <rect x="180" y="65" width="150" height="90" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="180" y="65" width="150" height="90" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="255" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">MAKE PROVISIONNE</text>
  <text x="255" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Google Workspace,</text>
  <text x="255" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Slack, page Notion</text>
  <text x="255" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Veille du jour 1</text>
  <line x1="330" y1="110" x2="355" y2="110" stroke="#2563EB" stroke-width="1.5" marker-end="url(#a5)"/>
  <rect x="355" y="65" width="150" height="90" rx="8" fill="#2563EB" opacity="0.10"/>
  <rect x="355" y="65" width="150" height="90" rx="8" fill="none" stroke="#2563EB" stroke-width="1.5"/>
  <text x="430" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#1D4ED8">BIENVENUE + PLANNING</text>
  <text x="430" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Email personnalisé</text>
  <text x="430" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Checklist J+1/J+7/J+30</text>
  <text x="430" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Jour 1</text>
  <line x1="505" y1="110" x2="530" y2="110" stroke="#2563EB" stroke-width="1.5" marker-end="url(#a5)"/>
  <rect x="530" y="65" width="190" height="90" rx="8" fill="#059669" opacity="0.08"/>
  <rect x="530" y="65" width="190" height="90" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>
  <text x="625" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#065f46">SUIVI OU ALERTE</text>
  <text x="625" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Toutes étapes cochées</text>
  <text x="625" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">→ Intégré. Sinon → alerte manager</text>
  <text x="625" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Jusqu'à J+30</text>
  <defs>
    <marker id="a5" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="370" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">Un parcours différent par département, jamais un seul chemin identique pour tout le monde</text>
</svg>
<figcaption>Sources : Notion 3.0/Custom Agents release notes, Make.com bibliothèque de connecteurs Google Workspace/Slack, statistiques onboarding Randstad/Zippia/FirstHR (2026)</figcaption>
</figure>

<p>Un détail volontairement absent de ce schéma : aucune brique ne décide si un nouvel employé s'intègre bien dans l'équipe, ni ne remplace le point d'étape informel qu'un manager fait en marchant vers la machine à café. Le pipeline élimine l'oubli administratif. Il ne remplace jamais le jugement humain sur la personne elle-même.</p>

<hr class="sep"/>

<h2 id="limite">La limite que personne ne documente : le rate limit de l'API Notion</h2>

<p>C'est le point que la quasi-totalité des tutoriels Notion + Make grand public passe sous silence, parce qu'il ne se voit pas sur une seule embauche testée en démo. L'API publique de Notion impose une limite stricte de 3 requêtes par seconde par intégration, doublée d'une limite secondaire de 1 000 requêtes par 5 minutes par workspace — documentée officiellement dans la FAQ développeurs de Notion.</p>

<p>Sur une intégration isolée, testée une par une, cette limite ne se remarque jamais : créer une page, ajouter quelques propriétés, ça reste largement sous le seuil. Le problème apparaît lors d'un recrutement saisonnier ou d'une vague d'embauches groupées — une rentrée de septembre avec cinq nouveaux employés démarrant le même lundi, ou une campagne de stages qui intègre dix personnes en une semaine. Si le scénario Make déclenche cinq provisionnements complets en parallèle au même instant, chacun avec plusieurs appels API (création de page, mise à jour de propriétés, duplication de blocs de template), le seuil de 3 requêtes/seconde se dépasse en quelques secondes, et Notion répond par une erreur 429 accompagnée d'un header "retry-after".</p>

<div class="gem-box">
<strong>La pépite :</strong> la solution documentée par la communauté n'est pas d'augmenter un quota (Notion n'en vend pas) — c'est d'ajouter un itérateur avec un délai fixe entre chaque intégration traitée dans le scénario Make, plutôt que de les lancer toutes en parallèle. Un délai de 500 millisecondes à 1 seconde entre chaque appel API suffit largement à rester sous le seuil, même pour dix embauches groupées le même jour. Ce détail, absent de la quasi-totalité des tutoriels qui testent le scénario sur une seule fiche fictive, est précisément ce qui casse un onboarding en masse au moment où on en a le plus besoin — une rentrée chargée.
</div>

<p>Le module "Watch Database Items" de Make ajoute sa propre nuance : il vérifie la base par défaut toutes les minutes, ce qui suffit largement pour un onboarding qui ne se déclenche pas plus de quelques fois par semaine — mais un changement de statut suivi d'une correction dans la même minute peut ne faire remonter que le premier événement, un comportement documenté sur plusieurs fils du forum officiel Make Community.</p>

<hr class="sep"/>

<h2 id="budget">Combien ça coûte selon la taille de ton équipe</h2>

<p>Le calcul qui compte n'est pas le prix affiché des deux outils, mais ce qu'il rapporte une fois le rythme de recrutement pris en compte. Voici le calcul à trois échelles.</p>

<h3>Petite structure (1-3 recrutements par an)</h3>

<p>Notion Business à 20$/mois (indispensable pour l'agent qui suit les intégrations en retard) + Make Free (1 000 credits couvrent largement 1 à 3 onboardings complets par an). Total : environ 20$/mois, soit 240$/an pour éliminer le risque qu'un compte oublié ou un contrat qui traîne coûte un départ précoce estimé entre 45 000€ et 100 000€.</p>

<h3>PME en croissance (5-15 recrutements par an, équipe RH de 1-2 personnes)</h3>

<p>Notion Business (20$/user × effectif RH) + Make Core à 10,59€/mois (10 000 credits couvrent un rythme mensuel de plusieurs embauches avec provisionnement multi-comptes chacune). Pour 2 personnes RH : environ 50$/mois tout compris — statut à jour en permanence, provisionnement automatique, alerte sur intégrations bloquées.</p>

<h3>Structure avec recrutements groupés (rentrées, campagnes de stages)</h3>

<p>Notion Business + Make Pro à 18,82€/mois (logs complets, exécution prioritaire pour ne jamais faire attendre un provisionnement en file lors d'un pic). C'est le profil qui doit impérativement intégrer l'itérateur avec délai décrit plus haut pour éviter le rate limit de l'API Notion lors d'une vague d'embauches groupées.</p>

<p>Dans les trois cas, le vrai calcul de rentabilité se fait sur la rétention, pas sur l'abonnement. À un coût moyen de 45 000 à 100 000€ par départ précoce évité, même une seule intégration sauvée par un onboarding structuré représente, pour la quasi-totalité des petites structures, un montant largement supérieur au coût annuel du système.</p>

<hr class="sep"/>

<h2 id="comparatif">Notion AI + Make vs BambooHR, Personio, Factorial</h2>

<p>Notion + Make n'est pas la seule route. Une catégorie entière de SIRH (systèmes d'information RH) existe déjà, avec un compromis différent entre fonctionnalités RH prêtes à l'emploi et flexibilité d'un espace de travail détourné.</p>

<table class="comparison-table">
<thead>
<tr><th>Critère</th><th>Notion AI + Make</th><th>BambooHR</th><th>Personio</th><th>Factorial</th></tr>
</thead>
<tbody>
<tr>
<td><strong>Positionnement</strong></td>
<td>Espace de travail généraliste détourné en hub d'onboarding</td>
<td>SIRH complet — dossiers RH, ATS, performance</td>
<td>SIRH européen — paie, temps, conformité multi-pays</td>
<td>SIRH tout-en-un — RH, temps, finance</td>
</tr>
<tr>
<td><strong>Paie et déclarations légales intégrées</strong></td>
<td>Aucune — reste hors du système</td>
<td class="cell-winner">Oui, en add-on selon pays</td>
<td class="cell-winner">Oui, conformité multi-pays</td>
<td class="cell-winner">Oui, en add-on</td>
</tr>
<tr>
<td><strong>Provisionnement automatique de comptes IT</strong></td>
<td class="cell-winner">Oui — via Make, sur mesure</td>
<td>Intégrations tierces requises</td>
<td>Intégrations tierces requises</td>
<td>Intégrations tierces requises</td>
</tr>
<tr>
<td><strong>Plan gratuit permanent</strong></td>
<td class="cell-winner">Oui (structure sans IA)</td>
<td>Aucun — devis uniquement</td>
<td>Aucun — devis uniquement</td>
<td class="cell-winner">Oui, version gratuite limitée</td>
</tr>
<tr>
<td><strong>Coût mensuel type (équipe de 10 employés)</strong></td>
<td class="cell-winner">~31$ (Notion Business × 1 RH + Make Core)</td>
<td>~250$ (plancher PME ≤25 employés)</td>
<td>~76€ (Core Pro, dès 7,60€/employé)</td>
<td>~80$ (Core HR, dès 8$/employé)</td>
</tr>
<tr>
<td><strong>Note G2</strong></td>
<td>4.6/5 (Notion) · 4.6/5 (Make)</td>
<td>4.4/5 (~3 747 avis)</td>
<td>4.4/5 (~772 avis)</td>
<td class="cell-winner">4.8/5 (126 avis)</td>
</tr>
</tbody>
</table>

<p>Le partage se joue sur une question simple : as-tu déjà besoin d'un vrai SIRH avec paie, dossiers RH légaux et conformité multi-pays intégrés, ou seulement d'un système fiable pour ne plus improviser l'intégration d'un nouvel employé ? Dans le premier cas, BambooHR, Personio ou Factorial évitent de jongler avec des outils séparés pour la paie et les obligations légales. Dans le second — le cas de beaucoup de petites structures françaises qui gèrent déjà leur paie via un expert-comptable ou un logiciel dédié — Notion + Make ajoute juste la couche d'onboarding qui manquait, sans dupliquer un SIRH complet dont la majorité des fonctions resteraient inutilisées.</p>

<p>Le plancher tarifaire de BambooHR mérite une mention à part : pour une équipe de 25 employés ou moins, le tarif reste fixe à environ 250$/mois quel que soit le plan choisi — un montant qui peut surprendre une petite structure qui s'attendait à payer au prorata de son effectif réduit.</p>

<div class="redflag-box">
<strong>Red flags à connaître avant de choisir</strong>
<ul>
<li>❌ <strong>Croire que Notion + Make remplace une déclaration légale :</strong> la DPAE (déclaration préalable à l'embauche) et les obligations de paie restent hors de ce système — elles passent par l'URSSAF, un logiciel de paie ou un expert-comptable, quoi qu'il arrive.</li>
<li>❌ <strong>Sous-estimer le plancher tarifaire de BambooHR pour une petite structure :</strong> environ 250$/mois fixe jusqu'à 25 employés, un montant disproportionné pour une équipe de 5 personnes qui recrute rarement.</li>
<li>❌ <strong>Lancer un provisionnement groupé sans itérateur :</strong> une vague d'embauches le même jour sans délai entre chaque appel API Notion déclenche des erreurs 429 en cascade — voir la section limite technique plus haut.</li>
<li>❌ <strong>Stocker des données sensibles (IBAN, pièce d'identité) directement dans Notion sans réflexion :</strong> la résidence de données UE de Notion n'est gratuite que sur le plan Enterprise, pas sur Business — sur les plans inférieurs, la localisation par défaut n'est pas garantie en Europe.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="limites">Ce que ce système ne remplacera jamais</h2>

<p>Un article honnête doit dire ce qui ne marche pas, pas seulement ce qui marche.</p>

<p>Ni Notion ni Make ne signent un contrat de travail à ta place. Aucun des deux n'a de fonction de signature électronique légalement valide intégrée nativement — le contrat doit passer par un outil dédié comme Yousign (plans de 9€/mois à 38€/user/mois selon le volume) ou DocuSign en amont du pipeline décrit ici. De la même façon, la DPAE reste une démarche administrative obligatoire auprès de l'URSSAF, entièrement hors de ce système : Notion et Make orchestrent ce qui vient après la formalité légale, jamais la formalité elle-même.</p>

<p>La question des données sensibles mérite aussi d'être anticipée avant de construire quoi que ce soit. Une base "Onboarding" accumule vite des informations personnelles — coordonnées, parfois IBAN pour la paie, parfois copie de pièce d'identité pour les accès. La résidence de données dans l'Union européenne n'est gratuite chez Notion que sur le plan Enterprise (Francfort), pas sur le plan Business utilisé pour ce cas d'usage — un point qui mérite d'être vérifié avec ta politique de conformité interne avant d'y stocker autre chose que des informations non sensibles (statut, dates, département).</p>

<p>Et une limite plus structurelle : le rate limit de l'API Notion (3 requêtes/seconde, 1 000 requêtes/5 minutes par workspace) ne se voit jamais sur une seule embauche testée en démo — elle apparaît uniquement lors d'un provisionnement groupé, et casse silencieusement le scénario si personne n'a prévu l'itérateur avec délai décrit plus haut.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui devrait automatiser son onboarding RH ?</h2>

<p>Le couple Notion + Make coûte entre 20$ et 90$ par mois selon la taille de l'équipe RH — largement compensé dès qu'un seul départ précoce est évité grâce à un onboarding qui n'aurait jamais été aussi carré manuellement.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>TPE, 1-3 recrutements/an</td>
<td>Notion Business (20$) + Make Free</td>
<td>Volume faible mais coût du départ précoce (45-100k€) largement supérieur au prix de l'automatisation</td>
</tr>
<tr>
<td>PME en croissance, 5-15 recrutements/an</td>
<td>Notion Business × équipe RH + Make Core (10,59€)</td>
<td>Provisionnement automatique et checklist par palier deviennent indispensables au-delà de quelques embauches par an</td>
</tr>
<tr>
<td>Recrutements groupés (rentrées, stages)</td>
<td>Notion Business + Make Pro (18,82€) avec itérateur</td>
<td>Seul profil qui doit gérer explicitement le rate limit API lors d'une vague d'embauches le même jour</td>
</tr>
<tr>
<td>Besoin de paie et conformité multi-pays intégrées</td>
<td>Personio (dès 7,60€/employé) ou Factorial (dès 8$/employé)</td>
<td>SIRH complet avec paie native — évite de gérer un système d'onboarding séparé du reste du RH</td>
</tr>
<tr>
<td>Grande PME, 50+ employés, besoin d'un ATS intégré</td>
<td>BambooHR (dès ~250$/mois)</td>
<td>Fonctionnalités RH matures (ATS, performance, reporting) qui justifient le plancher tarifaire au-delà d'une certaine taille</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/automatiser-tri-cv-make-2026/">Automatiser le tri des CV avec Make (2026)</a> — L'étape juste avant celle-ci : présélectionner les candidats avant même la signature du contrat.</li>
<li><a href="/blog/onboarding-client-notion-make-ia-2026/">Automatiser l'onboarding client : Notion + Make (prix 2026)</a> — La même architecture Notion + Make, appliquée à l'accueil d'un client plutôt qu'à celui d'un employé.</li>
<li><a href="/blog/notion-ai-suivi-relance-devis-automatise-2026/">Notion AI : suivi et relance de devis (2026)</a> — Même logique de statut suivi et relance automatique, appliquée au cycle commercial.</li>
<li><a href="/blog/notion-ai-calendrier-editorial-automatise-2026/">Notion AI : automatiser son calendrier éditorial (2026)</a> — Un autre cas d'usage Notion AI + Make pour structurer un processus récurrent d'équipe.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — Pourquoi garder un point de validation humaine sur un pipeline qui provisionne des comptes automatiquement.</li>
<li><a href="/blog/automatiser-suivi-candidatures-make-2026/">Automatiser le suivi des candidatures avec Make (2026)</a> — L'étape juste avant celle-ci : suivre et relancer chaque candidature avant même la signature du contrat.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Notion AI peut-il créer lui-même les comptes Google Workspace et Slack ?</h3>
<p>Non. Notion AI structure la base d'onboarding et repère les retards, mais ne crée aucun compte externe. La création réelle des comptes passe par Make, connecté en aval via l'API Notion et les API Google Workspace Admin et Slack.</p>
</div>

<div class="faq-item">
<h3>Faut-il le plan Business de Notion pour ce cas d'usage ?</h3>
<p>Seulement pour la partie agent (repérage automatique des intégrations en retard, suivi sans intervention). Une base tenue à la main sur le plan Plus (10$/mois) fonctionne très bien pour qui veut seulement la structure, sans le suivi automatique par IA.</p>
</div>

<div class="faq-item">
<h3>Que se passe-t-il si plusieurs employés démarrent le même jour ?</h3>
<p>Sans précaution, le scénario Make peut dépasser le rate limit de l'API Notion (3 requêtes/seconde, 1 000 requêtes/5 minutes par workspace) en lançant plusieurs provisionnements en parallèle. La solution : un itérateur avec un délai de 500 millisecondes à 1 seconde entre chaque intégration traitée, plutôt que de toutes les lancer au même instant.</p>
</div>

<div class="faq-item">
<h3>Ce système remplace-t-il un SIRH comme BambooHR, Personio ou Factorial ?</h3>
<p>Non, pas complètement. Notion + Make orchestre l'onboarding (statut, provisionnement de comptes, checklist par palier) mais n'intègre ni paie ni déclarations légales. BambooHR, Personio et Factorial couvrent un périmètre RH plus large, au prix d'un abonnement généralement plus élevé pour une petite structure.</p>
</div>

<div class="faq-item">
<h3>Le contrat de travail peut-il être signé directement dans Notion ?</h3>
<p>Non. Notion n'a pas de fonction de signature électronique légalement valide intégrée. Le contrat doit être signé via un outil dédié comme Yousign ou DocuSign en amont — la signature confirmée peut ensuite déclencher automatiquement le pipeline décrit dans cet article.</p>
</div>

<div class="faq-item">
<h3>Peut-on stocker les données sensibles d'un employé (IBAN, pièce d'identité) dans Notion ?</h3>
<p>Avec prudence. La résidence de données dans l'Union européenne n'est gratuite chez Notion que sur le plan Enterprise, pas sur le plan Business utilisé pour ce cas d'usage. Pour des informations vraiment sensibles, mieux vaut les faire transiter par un outil de paie ou de RH dédié plutôt que par la base Notion d'onboarding, qui reste pensée pour le statut et le suivi, pas pour stocker des documents d'identité.</p>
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
      "name": "Notion AI peut-il créer lui-même les comptes Google Workspace et Slack ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Notion AI structure la base d'onboarding et repère les retards, mais ne crée aucun compte externe. La création réelle des comptes passe par Make, connecté en aval via l'API Notion et les API Google Workspace Admin et Slack."
      }
    },
    {
      "@type": "Question",
      "name": "Faut-il le plan Business de Notion pour ce cas d'usage ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Seulement pour la partie agent (repérage automatique des retards, suivi sans intervention). Une base tenue à la main sur le plan Plus (10$/mois) fonctionne très bien sans le suivi automatique par IA."
      }
    },
    {
      "@type": "Question",
      "name": "Que se passe-t-il si plusieurs employés démarrent le même jour ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sans précaution, le scénario peut dépasser le rate limit de l'API Notion (3 requêtes/seconde, 1000 requêtes/5 minutes par workspace). La solution est un itérateur avec un délai entre chaque intégration traitée, plutôt que de toutes les lancer au même instant."
      }
    },
    {
      "@type": "Question",
      "name": "Ce système remplace-t-il un SIRH comme BambooHR, Personio ou Factorial ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non, pas complètement. Notion + Make orchestre l'onboarding mais n'intègre ni paie ni déclarations légales. BambooHR, Personio et Factorial couvrent un périmètre RH plus large, à un coût généralement plus élevé pour une petite structure."
      }
    },
    {
      "@type": "Question",
      "name": "Le contrat de travail peut-il être signé directement dans Notion ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Notion n'a pas de signature électronique légalement valide intégrée. Le contrat doit être signé via un outil dédié comme Yousign ou DocuSign, et la signature confirmée peut ensuite déclencher automatiquement le pipeline."
      }
    },
    {
      "@type": "Question",
      "name": "Peut-on stocker les données sensibles d'un employé dans Notion ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Avec prudence. La résidence de données UE n'est gratuite chez Notion que sur le plan Enterprise, pas sur le plan Business utilisé ici. Mieux vaut faire transiter les données vraiment sensibles par un outil de paie ou de RH dédié."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>En résumé :</strong> Notion AI (Business, 20$/mois) sert de hub central pour l'onboarding RH, Make (Core, 10,59€/mois) provisionne les comptes et suit les checklists — mais aucun des deux ne signe un contrat ni ne remplace le paiement de la paie. Attention au rate limit de l'API Notion lors d'une vague d'embauches groupées : un itérateur avec délai évite les erreurs 429 en cascade.</p>
</div>
</footer>

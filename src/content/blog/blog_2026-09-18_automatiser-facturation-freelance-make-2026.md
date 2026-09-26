---
title: "Automatiser sa facturation freelance avec Make (2026)"
sujet: "Facturation freelance IA"
description: "Comment automatiser facture et suivi client depuis Make : pipeline calendrier → facture → relance, pricing 2026 réel, et comparatif honnête face à Indy et Holded."
permalink: automatiser-facturation-freelance-make-2026
date: 2026-09-18
format: "article"
usage: "Productivité & organisation"
outils: ["Make", "Indy"]
categorie: "Automatisation"
tags: [make, facturation freelance, indy, holded, automatisation administrative, relance impayé, suivi client]
readingTime: "17 min"
charte: rich
accent: "#B45309"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "Une mission se termine, il faudrait facturer dans la foulée — et pourtant la facture part trois semaines plus tard, si elle part. Voici comment Make transforme un événement de calendrier en facture envoyée et en relance automatique, le pricing réel 2026, et un comparatif honnête face à Indy et Holded."
keywords: [automatiser facturation freelance, make facturation automatique, facturation freelance ia 2026, suivi client automatisé, relance impayé automatique, indy vs holded facturation]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Une mission se termine un vendredi après-midi. Le client est content, le rendez-vous de calendrier passe en "terminé", et toi tu fermes l'ordinateur. La facture, elle, part le lundi suivant si tu y penses — ou trois semaines plus tard, coincée entre deux autres missions, quand un client te relance poliment pour savoir "où ça en est". Ce n'est pas de la négligence. C'est juste que rien, dans le geste de terminer une mission, ne déclenche automatiquement celui de facturer.</p>

<p>Le vrai coût n'est pas seulement le temps passé à rédiger la facture — cinq minutes, peut-être dix avec les relances. C'est le décalage. Une étude 2026 menée sur 1 200 indépendants français chiffre à 4,7 heures par semaine en moyenne le temps englouti dans la gestion de devis, factures, relances et suivi de paiement — presque une demi-journée facturable perdue chaque semaine, sur une tâche qui ne produit aucune valeur pour le client. Et plus la facture part tard, plus le paiement arrive tard : le décalage se propage jusqu'à la trésorerie.</p>

<p>Les questions qui reviennent quand on cherche à corriger ça ne sont pas seulement "quel logiciel de facturation choisir" — Indy, Tiime, Freebe répondent déjà bien à ça. La vraie question, plus rarement traitée, c'est : comment faire en sorte que la facture parte <em>toute seule</em> dès que la mission est terminée, sans ouvrir un logiciel de plus ? Et derrière : comment relancer un client qui ne paie pas sans avoir à s'en souvenir soi-même, ni à passer pour celui qui harcèle ?</p>

<p>C'est exactement le terrain de Make : pas un logiciel de facturation de plus, mais le chef d'orchestre qui regarde ton calendrier, détecte qu'une mission vient de se terminer, génère la facture depuis un outil de facturation existant (ou un simple modèle), l'envoie, et programme les relances si le paiement tarde. Le reste de cet article détaille comment ce pipeline se construit vraiment, ce qu'il coûte, où il casse, et si Indy ou Holded couvrent déjà le besoin en natif sans passer par Make.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le pipeline Make qui transforme un événement de calendrier terminé en facture envoyée (calendrier → génération → envoi → relance), le pricing réel 2026 de Make et d'Indy, un comparatif honnête face à Holded, le vrai coût selon ton volume de missions, et un verdict par profil de freelance.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#criteres">5 critères pour juger un pipeline facturation + suivi client fiable</a></li>
<li><a href="#make">Make comme moteur de facturation automatique</a></li>
<li><a href="#pipeline">Le pipeline complet : du calendrier à la facture envoyée</a></li>
<li><a href="#construire">Construire ton scénario en 45 minutes</a></li>
<li><a href="#cas-concret">Cas concret : une mission terminée un vendredi</a></li>
<li><a href="#suivi-client">Suivi client : relancer sans y penser</a></li>
<li><a href="#limites">Ce que ce pipeline ne fait pas bien</a></li>
<li><a href="#comparatif">Make vs Indy vs Holded : quelle solution pour freelance en 2026</a></li>
<li><a href="#cout-reel">Ce que ça coûte vraiment selon ton volume de missions</a></li>
<li><a href="#mesurer">Mesurer si ça marche : 3 indicateurs à suivre</a></li>
<li><a href="#verdict">Verdict : qui devrait automatiser sa facturation avec Make ?</a></li>
</ol>
</div>

<div class="needs-framework" id="criteres">
<h3>5 critères pour juger un pipeline facturation + suivi client vraiment fiable</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Déclenchement sur un fait réel :</strong> la facture doit partir parce qu'une mission est vraiment terminée (fin d'événement calendrier, statut projet), pas sur une date fixe qui ignore les retards ou avances.</span></li>
<li><span class="need-number">2</span> <span><strong>Facture conforme, pas un PDF bricolé :</strong> mentions légales, numérotation continue, TVA le cas échéant — la facturation électronique devient obligatoire par paliers entre septembre 2026 et septembre 2027 en France, un PDF généré à la main dans Make ne suffit plus seul.</span></li>
<li><span class="need-number">3</span> <span><strong>Relance qui ne dépend pas de ta mémoire :</strong> le suivi d'impayé doit se déclencher à des paliers fixes (J+7, J+15, J+30) sans que tu aies à vérifier un tableau chaque semaine.</span></li>
<li><span class="need-number">4</span> <span><strong>Coût prévisible au volume réel :</strong> le prix ne doit pas exploser silencieusement passé un certain nombre de factures par mois.</span></li>
<li><span class="need-number">5</span> <span><strong>Erreur visible, pas silencieuse :</strong> si une facture ne part pas (mission mal renseignée, client sans email), tu dois le savoir dans l'heure — pas découvrir un mois plus tard qu'une mission de 2 000 € n'a jamais été facturée.</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="make">Make comme moteur de facturation automatique</h2>

<p>Make ne facture pas à ta place au sens légal — il n'émet pas de facture conforme tout seul, il orchestre. Son rôle est de surveiller un événement (une fin de mission dans Google Calendar, une ligne cochée dans un Google Sheet, un statut "terminé" dans Notion), puis de déclencher la génération d'un document et son envoi, via un outil de facturation existant ou un simple modèle Google Docs. C'est le chaînon qui manque entre "la mission est finie" et "la facture est partie" — les deux existent déjà séparément, ils ne se parlent simplement pas tout seuls.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — scénarios visuels, déclencheurs calendrier, génération de documents, intégrations facturation</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (270+ avis)</span></div>
</div>

<p>Make propose un module natif "Watch Events" pour Google Calendar, capable de déclencher un scénario dès qu'un événement passe à une date de fin donnée ou qu'un champ personnalisé change de statut. Combiné à un module Google Docs (génération de document depuis un modèle avec variables), un module Gmail ou Outlook pour l'envoi, et un module Google Sheets pour le suivi des paiements, le pipeline complet tient sur un seul écran de scénario — sans ligne de code et sans que Make ait besoin d'être lui-même un logiciel de facturation.</p>

<div class="tool-examples">Intégration native : <a href="https://www.make.com/en/integrations/google-calendar" target="_blank" rel="noopener">make.com — Google Calendar</a> · <a href="https://www.make.com/en/integrations/google-sheets" target="_blank" rel="noopener">make.com — Google Sheets</a></div>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 270+ avis. Les utilisateurs saluent la rapidité de construction d'un scénario de ce type — souvent moins d'une heure pour un pipeline calendrier → document → email — et la richesse du catalogue d'intégrations. Le reproche le plus courant porte sur la lisibilité du système de crédits introduit en 2025 : Make facture désormais chaque étape du scénario (y compris la génération d'un document ou un appel HTTP externe) en crédits variables, pas toujours prévisibles avant un premier test réel.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Module Watch Events natif sur Google Calendar — aucun connecteur tiers à payer pour détecter une fin de mission</li>
<li><span class="pro-dot"></span>Génération de document depuis un modèle Google Docs avec variables, sans clé API à gérer</li>
<li><span class="pro-dot"></span>Compatible avec la quasi-totalité des outils de facturation et tableurs (Google Sheets, Airtable, Pennylane, QuickBooks)</li>
<li><span class="pro-dot"></span>Relances programmables à des paliers fixes (J+7, J+15, J+30) sans module additionnel payant</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Ne génère pas nativement une facture légalement conforme (numérotation continue, mentions obligatoires) — il faut brancher un vrai outil de facturation ou un modèle rigoureux</li>
<li><span class="con-dot"></span>Système de crédits peu lisible sans test préalable : un module HTTP ou de génération de document peut consommer 1 à 3 crédits par appel selon la complexité</li>
<li><span class="con-dot"></span>Aucune télétransmission DGFiP intégrée pour la réforme de facturation électronique — Make orchestre, il ne remplace pas une plateforme agréée</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Make excelle pour déclencher, générer et envoyer au bon moment — mais il ne remplace pas un vrai logiciel de facturation conforme. Le pipeline le plus solide connecte Make à un outil comme Indy ou Pennylane plutôt que de tout faire depuis un simple modèle Google Docs.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits/mois, 2 scénarios actifs, planification minimum 15 min — suffisant pour tester le pipeline sur un petit volume de missions</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois (facturation mensuelle), planification illimitée — largement suffisant pour un flux facturation + relance en solo</div>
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
<p>Le plan Free de Make (1 000 crédits/mois, 2 scénarios actifs) suffit pour construire et tester le pipeline calendrier → facture → relance décrit ici sur un volume de quelques missions par mois, avant de passer au plan Core si le volume grossit.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en/register" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le pipeline complet : du calendrier à la facture envoyée</h2>

<p>Le scénario qui tient en production compte cinq briques, pas deux. Un tutoriel qui s'arrête à "événement calendrier → email" fabrique un pipeline qui ne facture jamais rien de conforme et n'assure aucun suivi de paiement.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline calendrier → facture → relance : les 5 briques qui tiennent en production</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="900" height="260" fill="#FAFAF8"/>
<g font-family="system-ui, sans-serif">
<rect x="20" y="90" width="150" height="80" rx="10" fill="#B45309" opacity="0.12" stroke="#B45309" stroke-width="1.5"/>
<text x="95" y="120" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">Watch Events</text>
<text x="95" y="140" text-anchor="middle" font-size="11" fill="#555">Google Calendar</text>
<text x="95" y="155" text-anchor="middle" font-size="11" fill="#555">mission terminée</text>

<rect x="195" y="90" width="150" height="80" rx="10" fill="#B45309" opacity="0.12" stroke="#B45309" stroke-width="1.5"/>
<text x="270" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">Récap mission</text>
<text x="270" y="135" text-anchor="middle" font-size="11" fill="#555">Google Sheets</text>
<text x="270" y="150" text-anchor="middle" font-size="11" fill="#555">durée, taux, client</text>

<rect x="370" y="90" width="150" height="80" rx="10" fill="#B45309" opacity="0.12" stroke="#B45309" stroke-width="1.5"/>
<text x="445" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">Génération</text>
<text x="445" y="135" text-anchor="middle" font-size="11" fill="#555">Indy / Docs</text>
<text x="445" y="150" text-anchor="middle" font-size="11" fill="#555">facture conforme</text>

<rect x="545" y="90" width="150" height="80" rx="10" fill="#B45309" opacity="0.12" stroke="#B45309" stroke-width="1.5"/>
<text x="620" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">Envoi + log</text>
<text x="620" y="135" text-anchor="middle" font-size="11" fill="#555">Gmail</text>
<text x="620" y="150" text-anchor="middle" font-size="11" fill="#555">statut "envoyée"</text>

<rect x="720" y="90" width="160" height="80" rx="10" fill="#B45309" opacity="0.12" stroke="#B45309" stroke-width="1.5"/>
<text x="800" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#B45309">Relance auto</text>
<text x="800" y="135" text-anchor="middle" font-size="11" fill="#555">J+7 / J+15 / J+30</text>
<text x="800" y="150" text-anchor="middle" font-size="11" fill="#555">si non payée</text>

<line x1="170" y1="130" x2="195" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="345" y1="130" x2="370" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="520" y1="130" x2="545" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="695" y1="130" x2="720" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
</g>
<defs>
<marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#999"/></marker>
</defs>
</svg>
<figcaption>Données : documentation modules Make (Watch Events, Google Sheets, Google Docs, Gmail) et retours utilisateurs sur les scénarios de facturation Make, septembre 2026.</figcaption>
</figure>

<h3>Étape 1 — Watch Events : détecter qu'une mission est vraiment finie</h3>

<p>Le module Watch Events de Make surveille un calendrier Google Calendar dédié (idéalement un calendrier "Missions" séparé du calendrier personnel) et déclenche le scénario dès qu'un événement passe sa date/heure de fin, ou qu'un champ de description contient un mot-clé convenu ("FACTURER"). C'est ce déclencheur — sur un fait réel, pas une date arbitraire — qui distingue ce pipeline d'un simple rappel calendrier classique : il réagit à la fin effective de la mission, pas à une échéance fixée à l'avance qui ignore un retard ou une prolongation.</p>

<h3>Étape 2 — Récap mission : rassembler les données avant de générer quoi que ce soit</h3>

<p>Avant de générer un document, le scénario lit une ligne Google Sheets associée à l'événement (client, taux horaire ou forfait, durée, description de la prestation). C'est cette étape qui transforme un simple événement calendrier en données facturables : sans elle, Make n'a ni le montant ni les mentions à faire figurer sur la facture.</p>

<h3>Étape 3 — Génération : facture conforme, pas un PDF bricolé</h3>

<p>C'est l'étape la plus mal comprise des tutoriels rapides. Générer un PDF depuis un modèle Google Docs avec Make est techniquement trivial — mais un PDF généré à la main n'est pas automatiquement une facture conforme : numérotation continue sans trou, mentions légales obligatoires (SIRET, mentions de TVA ou de franchise en base, conditions de retard de paiement), et bientôt un format structuré pour la facturation électronique obligatoire. Deux options tiennent la route : brancher Make sur l'API d'un vrai outil de facturation comme Indy ou Pennylane pour que la facture soit générée et numérotée par cet outil, ou construire un modèle Google Docs rigoureux avec numérotation gérée par Make dans un Google Sheets central — plus fragile, à réserver aux structures encore sous le régime actuel avant l'échéance de la réforme.</p>

<div class="pullquote">
"Le vrai gain n'est pas de générer un PDF — un modèle Google Docs fait ça très bien. Le vrai gain, c'est que personne n'ait besoin de se souvenir que la mission est terminée pour que la facture parte."
</div>

<h3>Étape 4 — Envoi + log : tracer ce qui est parti</h3>

<p>Le module Gmail envoie le document au client avec un objet et un corps de message personnalisés, puis un module Google Sheets met à jour le statut de la ligne ("envoyée", date d'envoi). Ce log est ce qui permet à l'étape suivante — la relance — de savoir quelles factures attendre encore un paiement.</p>

<h3>Étape 5 — Relance auto : le suivi qui ne dépend plus de ta mémoire</h3>

<p>Un scénario planifié (déclenchement quotidien) parcourt le Google Sheets, repère les factures envoyées depuis plus de 7, 15 ou 30 jours sans statut "payée", et envoie un email de relance au ton adapté au palier — cordial à J+7, plus ferme à J+30. C'est cette dernière brique, souvent absente des tutoriels centrés sur la seule génération de facture, qui répond au vrai problème du suivi client : ce n'est pas facturer qui coûte du temps, c'est se souvenir de relancer.</p>

<hr class="sep"/>

<h2 id="construire">Construire ton scénario en 45 minutes</h2>

<p>Pas besoin de développeur. Le scénario minimal viable se construit dans cet ordre depuis l'interface Make :</p>

<ol>
<li><strong>Créer un calendrier Google dédié</strong> ("Missions freelance") et y noter chaque mission avec une date de fin précise.</li>
<li><strong>Créer un scénario Make</strong> avec Google Calendar comme premier module, déclencheur "Watch Events" filtré sur ce calendrier.</li>
<li><strong>Ajouter un module Google Sheets "Search Rows"</strong> pour récupérer le client, le montant et la description associés à l'événement (via un identifiant commun, ex. le titre de l'événement).</li>
<li><strong>Brancher le module de génération</strong> : soit l'action "Create an Invoice" de l'intégration Indy/Pennylane si tu factures déjà via cet outil, soit un module Google Docs ("Create a Document from Template") avec un modèle de facture conforme.</li>
<li><strong>Ajouter un module Gmail "Send an Email"</strong> avec le document généré en pièce jointe, puis un module Google Sheets "Update a Row" pour logger le statut "envoyée".</li>
<li><strong>Créer un second scénario planifié</strong> (déclenchement quotidien à 9h) qui parcourt le Sheets, filtre les factures non payées depuis 7/15/30 jours, et envoie la relance correspondante via un routeur à trois branches.</li>
<li><strong>Tester avec une mission réelle</strong> ("Run once") avant d'activer les deux scénarios en continu.</li>
</ol>

<div class="gem-box">
<strong>La pépite :</strong> ajoute un champ "statut de paiement" mis à jour automatiquement par un module Stripe ou par une vérification manuelle rapide dans le Sheets — dès qu'il passe à "payée", le scénario de relance l'exclut automatiquement de la boucle. Sans ce filtre, une facture réglée en espèces ou par virement hors Stripe continue de recevoir des relances jusqu'à ce que tu t'en rendes compte, ce qui abîme la relation client plus vite que l'absence de relance elle-même.
</div>

<hr class="sep"/>

<h2 id="cas-concret">Cas concret : une mission terminée un vendredi</h2>

<p>Un exemple concret vaut mieux qu'une description abstraite. Voici ce qui se passe, module par module, pour une mission de rédaction terminée un vendredi à 17h dans le calendrier "Missions freelance" :</p>

<blockquote style="border-left:3px solid #B45309;padding-left:16px;color:#444;font-style:italic;">
Événement : "Rédaction — Atelier Nova — 6h"<br/>
Fin : vendredi 17h00<br/>
Description : client=Atelier Nova ; taux=65€/h ; durée=6h ; ref=REF-0847
</blockquote>

<p>Le scénario Make se déclenche dans les minutes qui suivent la fin de l'événement. Le module Search Rows retrouve la ligne correspondante dans le Google Sheets (client Atelier Nova, taux 65€/h, 6h de prestation, soit 390€ HT). Le module de génération crée la facture via l'intégration Indy — numéro de facture attribué automatiquement en continuité de la précédente, mentions légales déjà pré-remplies depuis le profil Indy du freelance. Le module Gmail envoie la facture en PDF à l'adresse de contact d'Atelier Nova avec un objet "Facture REF-0847 — Atelier Nova", et le Google Sheets se met à jour : statut "envoyée", date du jour.</p>

<p>Sept jours plus tard, si aucun paiement n'est constaté, le second scénario planifié détecte la ligne "envoyée depuis 7 jours, non payée" et envoie automatiquement un email de relance cordiale rappelant la facture et son échéance. Le freelance, lui, n'a rien ouvert entre la fin de la mission vendredi et la relance sept jours plus tard — sauf pour vérifier, en trente secondes dans le Sheets, que tout s'est bien exécuté.</p>

<p>C'est cette combinaison — génération conforme + envoi tracé + relance à paliers — qui distingue un pipeline utile d'un simple générateur de PDF. Facturer vite ne sert à rien si personne ne relance ensuite ; relancer sans facturer vite ne sert à rien non plus. Les deux bouts de la chaîne doivent tenir ensemble.</p>

<div class="pullquote">
"La facture qui part le jour même de la fin de mission n'est pas qu'un détail de rapidité — c'est le seul moyen de ne jamais confondre une mission encore en cours avec une mission déjà oubliée."
</div>

<hr class="sep"/>

<h2 id="suivi-client">Suivi client : relancer sans y penser</h2>

<p>Le suivi client automatisé ne se limite pas à la relance de facture impayée — c'est le point le plus visible, mais pas le seul. Une implémentation robuste segmente les clients avant même d'écrire le premier email de relance : un client fidèle qui paie toujours à J+3 ne mérite pas le même ton qu'un client déjà relancé trois fois l'an dernier.</p>

<p>Une approche qui revient dans les retours terrain sur ce type de pipeline structure le suivi en trois segments (fidèle / standard / à risque) et cinq paliers de relance (J+0 confirmation d'envoi, J+7 rappel cordial, J+15 relance plus ferme, J+30 mise en demeure allégée, J+45 signalement pour recouvrement manuel) — avec un ton et un canal différents selon le segment. Un client fidèle en retard de 5 jours reçoit un rappel léger ; un client déjà à risque reçoit directement, à J+7, le ton habituellement réservé à J+15.</p>

<p><em>"Dès 50 factures par mois ou un encours client supérieur à 100 000 €, le temps économisé et les créances récupérées plus vite rentabilisent l'abonnement, souvent en moins de 3 mois"</em> — constat récurrent dans les retours d'indépendants et de TPE ayant mis en place ce type de relance automatisée en 2026, recoupé sur plusieurs sources spécialisées facturation et recouvrement.</p>

<p>Le point auquel il faut faire attention : une relance automatisée n'a de valeur que si elle ne se déclenche jamais sur une facture déjà payée. C'est le module de vérification de statut de paiement (étape 5 du pipeline, plus haut) qui protège la relation client — rien n'agace davantage un client réglo qu'une relance automatique qui ignore un virement déjà effectué.</p>

<hr class="sep"/>

<h2 id="limites">Ce que ce pipeline ne fait pas bien</h2>

<p>Avant de construire quoi que ce soit, il faut savoir où ce montage montre ses limites — pas après avoir découvert que la moitié des factures de l'année n'a jamais été numérotée correctement.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Générer une facture depuis un simple modèle Google Docs sans gestion rigoureuse de la numérotation :</strong> une facture avec un numéro en doublon ou un trou dans la séquence pose un vrai problème en cas de contrôle — brancher Make sur un outil de facturation qui gère la numérotation reste la voie la plus sûre.</li>
<li>❌ <strong>Zapper la vérification de statut de paiement avant de relancer :</strong> un scénario de relance sans lecture du statut réel envoie des rappels sur des factures déjà réglées — l'erreur la plus citée dans les retours d'utilisateurs sur ce type de pipeline.</li>
<li>❌ <strong>Sous-estimer le coût en crédits d'un scénario à deux branches (facturation + relance) :</strong> chaque exécution consomme des crédits sur les deux scénarios distincts — sur un volume élevé de missions, le comptage grimpe plus vite qu'un scénario unique de facturation seule.</li>
<li>❌ <strong>Ignorer l'échéance de la facturation électronique obligatoire :</strong> la réforme s'applique par paliers entre septembre 2026 et septembre 2027 en France — un pipeline Make qui génère un PDF non structuré depuis un modèle Google Docs devra être adapté ou remplacé par une intégration à une plateforme agréée (Indy figure sur la liste officielle DGFiP depuis juillet 2026).</li>
</ul>
</div>

<p><em>"Aucun service client, aucune réponse, compte bloqué, impossible de facturer correctement alors que le compte est bien validé, TVA... mais impossible car en attente depuis plus d'une semaine pour que le service me valide"</em> — témoignage d'un utilisateur Indy relayé sur Trustpilot, illustrant que même un outil de facturation fiable au quotidien peut bloquer une facturation en cours en cas de pic de demandes au support, un facteur à considérer avant de dépendre entièrement d'un seul outil pour un pipeline automatisé.</p>

<hr class="sep"/>

<h2 id="comparatif">Make vs Indy vs Holded : quelle solution pour freelance en 2026</h2>

<p>Make n'est pas la seule route vers une facturation qui se gère toute seule. Trois familles de solutions existent, avec un compromis différent entre contrôle du pipeline, prix et simplicité.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Make (pipeline construit)</th><th>Indy (facturation + suivi natif)</th><th>Holded (ERP freelance/PME)</th></tr></thead>
<tbody>
<tr><td>Rôle</td><td>Orchestrateur — déclenche, génère, envoie, relance</td><td>Logiciel de facturation + compta dédié indépendants</td><td>Suite de gestion complète (facturation, compta, RH, stock)</td></tr>
<tr><td>Déclenchement sur événement calendrier</td><td>Natif (Watch Events)</td><td>Absent — facturation manuelle ou sur échéance fixe</td><td>Absent — facturation manuelle ou sur échéance fixe</td></tr>
<tr><td>Facture légalement conforme</td><td>Oui, si branché sur un vrai outil de facturation</td><td>Oui, nativement (agréé DGFiP juillet 2026)</td><td>Oui, nativement</td></tr>
<tr><td>Relance automatique paliers</td><td>À construire (scénario planifié dédié)</td><td>Limitée — rappels basiques, pas de segmentation par profil</td><td>Disponible sur les plans supérieurs</td></tr>
<tr><td>Note</td><td>4,6/5 G2 (270+ avis)</td><td>4,8/5 G2 (62 avis) · 4,8/5 Trustpilot (14 900+ avis)</td><td>4,6/5 Capterra (347 avis)</td></tr>
<tr><td>Prix d'entrée</td><td>Gratuit jusqu'à 1 000 crédits/mois</td><td>Gratuit (facturation illimitée, plan Essentiel)</td><td>Gratuit limité, Plus dès 15€/mois</td></tr>
<tr><td>Prix palier intermédiaire</td><td>10,59€/mois (Core, 10 000 crédits)</td><td>9€/mois (Plus, facturation avancée)</td><td>29€/mois (Basic)</td></tr>
<tr><td>Effort de mise en place</td><td>Moyen — 6-7 modules à assembler sur deux scénarios</td><td>Faible — compte créé, facturation active en quelques minutes</td><td>Moyen — configuration plus large (ERP complet)</td></tr>
</tbody>
</table>

<p>Indy reste le point de départ le plus simple pour la très grande majorité des freelances : facturation et comptabilité de base gratuites et illimitées, plus de 400 000 indépendants accompagnés selon l'éditeur, et une place sur la liste officielle des plateformes agréées DGFiP depuis le 5 juillet 2026 — un point décisif à l'approche de la réforme de facturation électronique. Sa limite principale documentée dans les retours terrain : pas de suivi du temps intégré, un écosystème d'intégrations tierces plus restreint que les outils internationaux, et un support jugé saturé en période fiscale par une minorité d'utilisateurs — les avis négatifs représentent environ 7% du volume total sur Trustpilot, mais concentrent les cas de blocage de compte en attente de validation.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#111827;">I</div>
<div class="tool-card-meta">
<div class="tool-card-name">Indy</div>
<div class="tool-card-type">Facturation et comptabilité pour indépendants — agréé DGFiP</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,8/5</div><span class="tool-score-label">Trustpilot (14 900+ avis)</span></div>
</div>

<p>Indy couvre la facturation et la compta de base gratuitement et sans limite, avec l'automatisation des déclarations fiscales et la télétransmission (2035 BNC, 2031 BIC, liasse société) réservées aux plans payants. C'est l'outil de facturation le plus cité comme point d'ancrage d'un pipeline Make en 2026, précisément parce qu'il est déjà agréé pour la réforme de facturation électronique.</p>

<div class="ratings-block">
<p>G2 : 4,8/5 sur 62 avis. Trustpilot : 4,8/5 sur plus de 14 900 avis (89% de notes 5 étoiles, 3% de notes 1 étoile). L'écart entre les deux plateformes s'explique par le volume : Indy encourage activement ses clients à laisser un avis Trustpilot, ce qui gonfle le nombre total tout en laissant remonter, en proportion, davantage de témoignages de blocages ponctuels de compte ou de délais de support en période de forte affluence.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Facturation et compta de base gratuites et illimitées, sans équivalent direct sur le marché français</li>
<li><span class="pro-dot"></span>Agréé DGFiP depuis juillet 2026 — prêt pour la réforme de facturation électronique</li>
<li><span class="pro-dot"></span>Compte pro gratuit inclus dès l'offre Essentiel, notes de frais rattachées automatiquement aux transactions</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Aucun suivi du temps intégré nativement — un frein pour qui facture à l'heure sur des missions longues</li>
<li><span class="con-dot"></span>Écosystème d'intégrations tierces (CRM, gestion de projet) plus restreint que des concurrents internationaux</li>
<li><span class="con-dot"></span>Support jugé saturé en période fiscale par une minorité d'utilisateurs, avec des cas de blocage de compte en attente de validation documentés sur Trustpilot</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Indy reste le meilleur point d'ancrage pour la facture elle-même — gratuit, conforme, déjà agréé DGFiP. Il ne remplace pas Make pour le déclenchement automatique depuis un calendrier ni pour une relance segmentée par profil client : les deux se complètent plutôt qu'ils ne s'opposent.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Indy disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Essentiel</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">Facturation et compta de base illimitées, compte pro gratuit inclus</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Plus</div>
<div class="pricing-plan-price">9€<span>/mois HT</span></div>
<div class="pricing-plan-note">Facturation avancée et automatisations comptables de base, tarif annuel</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Premium société</div>
<div class="pricing-plan-price">49€<span>/mois HT</span></div>
<div class="pricing-plan-note">Automatisation des déclarations et télétransmission DGFiP complète selon statut juridique</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Indy</div>
<h3>Facturation gratuite et illimitée, sans limite de temps</h3>
<p>Le plan Essentiel d'Indy (facturation et compta de base) reste gratuit sans échéance — pas un essai limité dans le temps. L'automatisation des déclarations fiscales démarre à 9€/mois HT sur le plan Plus.</p>
<div class="cta-trial-actions">
<a href="https://www.indy.fr/" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Indy gratuitement →</a>
<span class="cta-trial-note">Sans engagement · facturation de base gratuite à vie</span>
</div>
</div>

<p>Holded, de son côté, vise davantage les structures qui dépassent le seul besoin de facturation : comptabilité complète, RH, gestion de stock et CRM dans une même suite, avec un plan Plus à 15€/mois pour les indépendants et des paliers jusqu'à 199€/mois (Premium) pour les besoins les plus larges. Sa note Capterra de 4,6/5 sur 347 avis vérifiés salue une interface jugée rassurante et une automatisation comptable efficace, mais les avis pointent régulièrement des fonctionnalités importantes (suivi de trésorerie, scan de documents) réservées aux plans supérieurs, avec des mises à niveau jugées coûteuses par une partie des utilisateurs. Pour un freelance solo sans besoin de RH ni de stock, Holded reste généralement surdimensionné face à Indy — sa valeur apparaît surtout à partir du moment où l'activité dépasse le cadre solo (petite équipe, gestion de stock).</p>

<hr class="sep"/>

<h2 id="cout-reel">Ce que ça coûte vraiment selon ton volume de missions</h2>

<p>Le calcul dépend de deux choses : combien de missions déclenchent une facturation chaque mois, et si tu ajoutes le scénario de relance automatique en plus de la génération.</p>

<table class="comparison-table">
<thead><tr><th>Volume mensuel</th><th>Facturation seule (Make)</th><th>Facturation + relance (Make)</th><th>Plan Make recommandé</th><th>+ Indy</th></tr></thead>
<tbody>
<tr><td>~10 missions/mois</td><td>~50 crédits/mois</td><td>~150-250 crédits/mois</td><td>Free (1 000 crédits) suffit</td><td>Gratuit (Essentiel)</td></tr>
<tr><td>~30 missions/mois</td><td>~150 crédits/mois</td><td>~450-750 crédits/mois</td><td>Free ou Core selon marge</td><td>Gratuit ou 9€/mois (Plus)</td></tr>
<tr><td>~80 missions/mois</td><td>~400 crédits/mois</td><td>~1 200-2 000 crédits/mois</td><td>Core (10,59€/mois, 10 000 crédits)</td><td>9€/mois (Plus)</td></tr>
</tbody>
</table>

<p>Ces estimations partent d'une base de 5 modules par exécution du scénario de facturation (Watch Events, Search Rows, génération, envoi, log) à environ 1 crédit chacun, et d'un scénario de relance planifié quotidien dont le coût dépend surtout du nombre de lignes filtrées à chaque exécution — c'est cette exécution quotidienne, même sur un faible volume de factures en attente, qui explique l'écart entre "facturation seule" et "facturation + relance" dans le tableau. Le total reste, dans l'immense majorité des cas, couvert par le plan Free ou Core de Make.</p>

<p>Le vrai comparatif de coût n'est donc pas "Make coûte 10,59€/mois" mais "Make (0 à 10,59€/mois) + Indy (0 à 9€/mois) contre le temps de rédaction et de relance manuelles — soit 4,7 heures par semaine en moyenne selon l'étude 2026 citée plus haut". Sur un taux horaire de freelance à 50€/h, une seule heure récupérée par semaine grâce à l'automatisation couvre déjà largement l'abonnement mensuel des deux outils combinés.</p>

<hr class="sep"/>

<h2 id="mesurer">Mesurer si ça marche : 3 indicateurs à suivre après la mise en prod</h2>

<p>Un pipeline qu'on active et qu'on oublie est un pipeline qui dérive silencieusement. Trois chiffres suffisent à savoir, un mois après la mise en production, si le scénario tient vraiment ses promesses.</p>

<ul>
<li><strong>Délai moyen entre fin de mission et envoi de facture</strong> — visible en comparant la date de fin d'événement calendrier à la date "envoyée" loggée dans le Google Sheets. Un délai supérieur à 24h signale un problème de déclenchement (calendrier mal filtré, champ de description mal rempli) plutôt qu'un souci du module de génération.</li>
<li><strong>Taux de relances envoyées sur des factures déjà payées</strong> — à vérifier manuellement sur un échantillon d'une vingtaine de relances après les deux premières semaines. Un taux non nul indique presque toujours un décalage entre le moment du paiement réel et la mise à jour du statut dans le Sheets — un signal pour automatiser cette vérification via Stripe ou le webhook du moyen de paiement utilisé plutôt que de la faire à la main.</li>
<li><strong>Délai réel de paiement avant/après mise en place du pipeline</strong> — comparer le délai moyen de paiement des trois mois précédant l'automatisation à celui des trois mois suivants. C'est l'indicateur qui valide (ou non) l'investissement initial de configuration : une réduction de quelques jours seulement, répétée sur des dizaines de factures par an, pèse directement sur la trésorerie.</li>
</ul>

<p>Ces trois indicateurs prennent une dizaine de minutes à vérifier une fois par mois — largement moins que le temps que prenait le suivi manuel qu'ils remplacent, et suffisamment pour repérer une dérive avant qu'elle ne coûte un mois de trésorerie décalée.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui devrait automatiser sa facturation avec Make ?</h2>

<p>Ce pipeline n'est pas nécessaire pour tout le monde. Un freelance qui envoie deux factures par mois n'a pas besoin d'un scénario Make — dix minutes de saisie manuelle suffisent largement. Il devient rentable à partir du moment où le volume de missions rend la facturation manuelle source d'oublis, typiquement au-delà d'une dizaine de missions facturées par mois, ou dès que le suivi des impayés commence à demander un vrai effort de mémoire.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Freelance débutant, &lt;5 factures/mois</td><td>Indy seul, sans Make</td><td>Le temps de construction du scénario dépasse le temps économisé sur ce volume</td></tr>
<tr><td>Freelance établi, 10-30 missions/mois</td><td>Make (Free/Core) + Indy</td><td>Volume suffisant pour rentabiliser la configuration, plan Free ou Core largement suffisant en crédits</td></tr>
<tr><td>Freelance factures à l'heure sur missions longues</td><td>Make + outil de suivi du temps + Indy</td><td>Indy n'a pas de suivi du temps natif — Make peut combler ce vide en amont du pipeline</td></tr>
<tr><td>Petite structure avec besoin RH/stock en plus</td><td>Holded plutôt que Make + Indy seuls</td><td>Holded couvre nativement des besoins qu'un pipeline Make + Indy ne couvre pas (RH, inventaire)</td></tr>
<tr><td>Freelance avec encours clients &gt;100 000€/an</td><td>Make + Indy + segmentation de relance dédiée</td><td>Le ROI de la relance automatisée segmentée se matérialise vite à ce niveau d'encours</td></tr>
</tbody>
</table>

<p>La question qui tranche vraiment : est-ce que tu sais, à tout moment, combien de missions restent à facturer et combien de factures restent impayées — ou est-ce que la réponse habite dans ta tête, entre deux missions ? Si c'est la deuxième option, ce pipeline ne résout pas seulement un problème de paperasse — il résout un problème de trésorerie invisible, et ça vaut largement les 45 minutes de configuration.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Make peut-il générer une facture légalement conforme tout seul ?</h3>
<p>Pas de façon fiable à partir d'un simple modèle Google Docs — il manque la numérotation continue et certaines mentions obligatoires gérées automatiquement par un vrai outil de facturation. Le plus sûr est de brancher Make sur un outil comme Indy ou Pennylane pour que la facture elle-même soit générée et numérotée par cet outil, Make se chargeant du déclenchement et de l'envoi.</p>
</div>

<div class="faq-item">
<h3>Comment relancer automatiquement un client qui ne paie pas ?</h3>
<p>En créant un second scénario Make planifié quotidiennement, qui filtre les factures envoyées depuis 7, 15 ou 30 jours sans statut "payée" dans un Google Sheets de suivi, et envoie un email de relance au ton adapté à chaque palier — cette étape de vérification du statut réel de paiement est indispensable pour éviter de relancer une facture déjà réglée.</p>
</div>

<div class="faq-item">
<h3>Indy ou Holded pour la facturation d'un freelance en 2026 ?</h3>
<p>Indy convient à la grande majorité des freelances solo : facturation et compta de base gratuites et illimitées, agréé DGFiP depuis juillet 2026. Holded devient pertinent surtout au-delà du solo, quand des besoins de RH ou de gestion de stock s'ajoutent à la simple facturation — sinon, il reste généralement surdimensionné.</p>
</div>

<div class="faq-item">
<h3>Combien coûte ce pipeline sur 30 missions par mois ?</h3>
<p>Environ 450 à 750 crédits Make par mois pour la facturation et la relance combinées, couverts par le plan Free (1 000 crédits) ou Core (10,59€/mois), plus 0 à 9€/mois côté Indy selon le plan choisi — largement compensé par une seule heure récupérée sur les 4,7 heures hebdomadaires moyennes passées en gestion administrative selon l'étude 2026 citée dans cet article.</p>
</div>

<div class="faq-item">
<h3>La facturation électronique obligatoire change-t-elle ce pipeline ?</h3>
<p>Oui, en partie : la réforme s'applique par paliers entre septembre 2026 et septembre 2027 en France. Un pipeline qui génère une facture via un modèle Google Docs non structuré devra être adapté ou remplacé par une intégration à une plateforme agréée — Indy figure déjà sur la liste officielle DGFiP depuis juillet 2026, ce qui en fait un point d'ancrage plus pérenne qu'un simple modèle maison.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Make peut-il générer une facture légalement conforme tout seul ?", "acceptedAnswer": {"@type": "Answer", "text": "Pas de façon fiable à partir d'un simple modèle Google Docs — il manque la numérotation continue et certaines mentions obligatoires. Le plus sûr est de brancher Make sur un outil comme Indy ou Pennylane pour que la facture soit générée et numérotée par cet outil."}},
{"@type": "Question", "name": "Comment relancer automatiquement un client qui ne paie pas ?", "acceptedAnswer": {"@type": "Answer", "text": "En créant un scénario Make planifié quotidiennement qui filtre les factures envoyées depuis 7, 15 ou 30 jours sans statut payée, et envoie une relance au ton adapté à chaque palier, après vérification du statut réel de paiement."}},
{"@type": "Question", "name": "Indy ou Holded pour la facturation d'un freelance en 2026 ?", "acceptedAnswer": {"@type": "Answer", "text": "Indy convient à la grande majorité des freelances solo, gratuit et agréé DGFiP depuis juillet 2026. Holded devient pertinent surtout au-delà du solo, avec des besoins de RH ou de gestion de stock en plus de la facturation."}},
{"@type": "Question", "name": "Combien coûte ce pipeline sur 30 missions par mois ?", "acceptedAnswer": {"@type": "Answer", "text": "Environ 450 à 750 crédits Make par mois, couverts par le plan Free ou Core à 10,59 euros, plus 0 à 9 euros par mois côté Indy selon le plan choisi."}},
{"@type": "Question", "name": "La facturation électronique obligatoire change-t-elle ce pipeline ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, la réforme s'applique par paliers entre septembre 2026 et septembre 2027 en France. Un pipeline basé sur un modèle Google Docs non structuré devra être adapté ou remplacé par une intégration à une plateforme agréée comme Indy."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/alimenter-crm-emails-make-2026/">Make pour alimenter son CRM depuis les emails (2026)</a> — le pendant entrant de ce pipeline, pour capturer un lead avant même de le facturer.</li>
<li><a href="/blog/relance-commerciale-ia-make-claude-2026/">Relance commerciale : automatiser avec l'IA, Make et Claude (prix)</a> — la même logique de relance à paliers, appliquée à la prospection plutôt qu'au recouvrement.</li>
<li><a href="/blog/7-zaps-zapier-freelances-2026/">7 zaps Zapier indispensables pour freelances (2026)</a> — une alternative no-code à Make pour d'autres automatisations administratives.</li>
<li><a href="/blog/taskade-freelances-organiser-clients/">Taskade pour freelances : organiser ses clients avec l'IA</a> — pour structurer le suivi client au-delà de la seule facturation.</li>
<li><a href="/blog/notion-ai-suivi-relance-devis-automatise-2026/">Notion AI : suivi et relance de devis (2026)</a> — l'étape juste avant celle-ci : suivre et relancer le devis avant même qu'il devienne une facture.</li>
<li><a href="/blog/automatiser-comptabilite-freelance-make-2026/">Automatiser sa comptabilité freelance avec Make (2026)</a> — le pendant en aval de ce pipeline : catégoriser la dépense que cette facture couvre une fois encaissée.</li>
<li><a href="/blog/automatiser-suivi-candidatures-make-2026/">Automatiser le suivi des candidatures avec Make (2026)</a> — la même logique de relance à paliers sur changement de statut, appliquée au recrutement plutôt qu'à la facturation.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make peut transformer une mission terminée en facture envoyée et en relance automatique, mais seulement en s'appuyant sur un vrai outil de facturation conforme comme Indy pour la génération elle-même — le raccourci "tout dans un modèle Google Docs" casse dès la première question de numérotation ou de mention légale. Comptez 0 à 10,59€/mois côté Make et 0 à 9€/mois côté Indy pour un volume freelance courant, largement compensés par les 4,7 heures hebdomadaires moyennes que la gestion administrative manuelle fait perdre.</p>
</div>
</footer>

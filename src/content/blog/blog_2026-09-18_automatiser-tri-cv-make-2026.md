---
title: "Automatiser le tri des CV avec Make (2026)"
sujet: "Tri de CV automatisé"
description: "Make peut lire un CV, le comparer à la fiche de poste et noter le candidat automatiquement : étapes du scénario, prix réel 2026, limites RGPD et AI Act."
permalink: automatiser-tri-cv-make-2026
date: 2026-09-18
outils: ["Make"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: [make, tri de cv, recrutement ia, automatisation rh, préqualification candidats, ats, "2026"]
readingTime: "21 min"
charte: rich
accent: "#0F766E"
kicker: "AUTOMATISATION · SEPTEMBRE 2026"
standfirst: "200 CV pour un poste, un recruteur qui n'a pas trois jours à y consacrer. Réponses : comment monter un scénario Make qui lit, note et classe les candidatures, ce que ça coûte vraiment, et ce que la loi impose depuis l'AI Act."
keywords: [make tri cv, automatiser recrutement ia, présélection candidats ia, scénario make recrutement, rgpd ia recrutement, ai act recrutement 2026]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Une offre d'emploi publiée un lundi matin, 214 candidatures reçues avant le vendredi. Un recruteur seul, ou une petite équipe RH qui gère aussi l'onboarding, la paie et les entretiens en cours. Personne, dans cette configuration, ne lit 214 CV avec la même attention au premier qu'au deux-centième — et c'est précisément là que la présélection humaine commence à ressembler moins à un jugement qu'à une loterie de fatigue.</p>

<p>La réponse la plus commune en 2026 n'est plus "embaucher un assistant RH de plus" mais "faire lire les CV par une IA avant qu'un humain ne les voie", souvent via un scénario Make plutôt qu'un ATS complet. Le problème, ce n'est pas l'idée : c'est que la plupart des recruteurs qui veulent tester ça se retrouvent face à deux options mal calibrées pour leur taille — un ATS complet à plusieurs milliers d'euros par an, ou une IA générique à qui il faut copier-coller un CV à la main, candidat par candidat, ce qui ne fait gagner de temps que sur le jugement, pas sur le tri lui-même.</p>

<p>Make occupe l'espace entre les deux. Ce n'est pas un ATS et ça ne prétend pas l'être : c'est une plateforme d'automatisation qui peut regarder une boîte mail ou un formulaire de candidature, en extraire le CV, l'envoyer à un modèle de langage avec la fiche de poste, récupérer un score et un résumé, et tout ranger dans un tableau — sans qu'un humain touche à un seul CV avant que le classement soit prêt.</p>

<p>Les questions qui reviennent le plus souvent quand un recruteur envisage ce genre de scénario ne sont pas techniques en premier lieu : est-ce que c'est légal de laisser une IA rejeter implicitement des candidats avant un humain ? Est-ce que le score reflète vraiment la compétence ou juste la présence de mots-clés ? Et concrètement, combien de temps et d'argent ça prend à construire, comparé à un ATS avec de l'IA native comme Manatal ou Ashby ? Ce sont les trois questions que cet article traite dans l'ordre, avec les chiffres et les textes de loi qui existent réellement en 2026 — pas une promesse de gain de temps non chiffrée.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le scénario Make complet pour lire, noter et classer des CV automatiquement (étape par étape, avec les modules réels), ce que l'AI Act et la CNIL imposent en 2026 pour ce type de traitement, le prix réel de Make pour ce cas d'usage, un comparatif avec les ATS à IA native Manatal, Recruitee et Ashby, et un verdict par taille d'équipe.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#probleme">Pourquoi trier des CV à la main ne tient plus la route</a></li>
<li><a href="#scenario">Le scénario Make de tri de CV, étape par étape</a></li>
<li><a href="#construire">Construire le scénario : les modules concrets à assembler</a></li>
<li><a href="#biais-rgpd">Biais, RGPD et AI Act : ce que la loi impose en 2026</a></li>
<li><a href="#prix">Ce que coûte réellement Make pour ce cas d'usage</a></li>
<li><a href="#comparatif">Make face aux ATS à IA native : Manatal, Recruitee, Ashby</a></li>
<li><a href="#verdict">Verdict : qui devrait automatiser son tri de CV maintenant</a></li>
</ol>
</div>

<div class="needs-framework" id="criteres">
<h3>5 critères pour juger si un scénario de tri de CV est prêt à passer en production</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Traçabilité du score :</strong> peux-tu expliquer à un candidat pourquoi il a obtenu telle note, ou le calcul reste-t-il une boîte noire que même toi ne sais pas justifier ?</span></li>
<li><span class="need-number">2</span> <span><strong>Validation humaine avant rejet :</strong> le scénario se contente-t-il de classer, ou rejette-t-il automatiquement les candidats sous un certain score sans qu'un humain n'ait rien vu ?</span></li>
<li><span class="need-number">3</span> <span><strong>Cohérence des critères :</strong> le prompt envoyé à l'IA reprend-il exactement les critères écrits de la fiche de poste, ou improvise-t-il des critères que personne n'a validés ?</span></li>
<li><span class="need-number">4</span> <span><strong>Conservation des données :</strong> sais-tu où sont stockés les CV traités et pendant combien de temps, ou s'accumulent-ils sans limite dans un Google Sheet oublié ?</span></li>
<li><span class="need-number">5</span> <span><strong>Coût prévisible au volume réel :</strong> as-tu testé le scénario sur un vrai batch de candidatures pour connaître le coût par CV traité, ou raisonnes-tu encore sur le prix affiché du plan ?</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="probleme">Pourquoi trier des CV à la main ne tient plus la route</h2>

<p>Le chiffre qui résume le problème vient d'une étude de la Harvard Business School, régulièrement republiée depuis 2021 et dont les ordres de grandeur restent citées comme référence en 2026 : les systèmes de tri automatisé — même les plus rudimentaires, à base de mots-clés — rejettent entre 70 et 88% des candidatures avant qu'un humain ne les examine. Le tri existe déjà, dans l'immense majorité des recrutements. La vraie question n'est jamais "faut-il trier automatiquement ?" mais "avec quel outil, et sous quelle supervision ?"</p>

<p>Le tri manuel pur, lui, a un coût caché que peu de recruteurs chiffrent explicitement : le temps de lecture d'un CV correctement évalué (expérience, compétences, cohérence de parcours) tourne autour de 3 à 5 minutes pour un lecteur attentif. Sur 200 candidatures, ça représente 10 à 16 heures de travail continu — soit deux jours pleins rien que pour arriver à une liste de candidats à contacter, avant même le premier entretien.</p>

<p>Un scénario de présélection automatisé, qu'il tourne sur Make ou sur un ATS à IA native, ramène cette masse à un sous-ensemble gérable. La pratique documentée dans plusieurs guides de recrutement 2026 consultés pour cet article converge vers le même ordre de grandeur : sur 200 CV reçus, une présélection automatisée correctement calibrée ne fait remonter que 15 à 20% des profils comme réellement pertinents — soit 30 à 40 candidatures que le recruteur lit vraiment, avec le temps que ça mérite, plutôt que 200 qu'il survole.</p>

<div class="pullquote">
"Le tri de CV n'a jamais été binaire entre 'tout lire à la main' et 'laisser une IA décider' — la vraie option, c'est une IA qui classe et un humain qui décide sur la short-list."
</div>

<p>Ce déplacement change la nature du travail du recruteur plus qu'il ne le supprime. Le temps gagné sur le tri ne disparaît pas : il se réinvestit, dans la quasi-totalité des cas documentés, sur les entretiens eux-mêmes — plus longs, mieux préparés, avec des questions ciblées sur les zones d'ombre que le résumé généré par l'IA a identifiées plutôt que sur un simple contrôle de présence des mots-clés attendus.</p>

<p>Ce que la présélection automatisée ne fait pas, en revanche, mérite d'être dit avant la partie technique : elle ne remplace jamais le jugement sur l'adéquation culturelle, la motivation réelle ou la trajectoire de carrière — des dimensions qu'aucun modèle de langage ne lit correctement sur un simple document PDF. Un scénario bien construit le sait et se limite à un rôle de filtre grossier, pas de décision finale. C'est cette limite, précisément, que la loi européenne a commencé à graver dans le droit en 2026 — développée dans la section sur l'AI Act plus bas.</p>

<hr class="sep"/>

<h2 id="scenario">Le scénario Make de tri de CV, étape par étape</h2>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Plateforme d'automatisation no-code — scénario de lecture, notation et classement de CV via IA</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (270+ avis)</span></div>
</div>

<p>Make ne propose pas de module "recrutement" tout fait : le scénario de tri de CV s'assemble à partir de modules génériques (email ou formulaire en déclencheur, extraction de texte, appel à un modèle IA, écriture dans un tableur ou un CRM) — ce qui demande un peu plus de configuration qu'un bouton "activer l'IA" d'un ATS, mais laisse un contrôle total sur les critères de notation et le format de sortie.</p>

<div class="tool-examples">Documentation officielle : <a href="https://www.make.com/en/integrations/openai-gpt-3/google-sheets" target="_blank" rel="noopener">make.com — intégration OpenAI + Google Sheets</a></div>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 270+ avis pour Make dans son ensemble. Les avis positifs citent régulièrement la flexibilité du canvas visuel pour des cas d'usage sur mesure comme le tri de candidatures, là où un ATS impose son propre modèle de scoring figé.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Critères de notation entièrement personnalisables — le prompt envoyé au modèle IA reprend exactement les mots de la fiche de poste, pas un algorithme propriétaire figé</li>
<li><span class="pro-dot"></span>Compatible avec n'importe quelle source d'entrée : boîte mail dédiée, formulaire Tally/Typeform, Google Drive, ou export d'un job board</li>
<li><span class="pro-dot"></span>Sortie flexible — Google Sheet partagé, ligne Airtable, message Slack ou carte Notion, selon l'outil déjà utilisé par l'équipe</li>
<li><span class="pro-dot"></span>Aucun engagement ni minimum de candidatures — contrairement à un ATS facturé par utilisateur ou par contrat annuel</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Aucune interface candidat, aucune page carrière, aucun suivi de pipeline visuel — Make traite les données, il ne remplace pas un ATS pour la gestion de bout en bout</li>
<li><span class="con-dot"></span>La qualité de l'extraction dépend du format du CV : un PDF scanné ou très graphique (colonnes multiples, icônes) parse nettement moins bien qu'un CV texte structuré</li>
<li><span class="con-dot"></span>Configuration initiale plus longue qu'un ATS avec IA native déjà entraînée — compter une demi-journée pour un premier scénario fiable, pas dix minutes</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Make convient à qui recrute par intermittence ou en petit volume et veut garder la main sur les critères de notation, pas à qui gère un pipeline de recrutement continu avec plusieurs postes ouverts simultanément — c'est le rôle d'un ATS dédié, comparé plus bas.</div>
</div>

<p>Le principe général tient en quatre étapes, indépendamment des modules exacts choisis : réception de la candidature (email ou formulaire), extraction du texte du CV, envoi de ce texte accompagné de la fiche de poste à un modèle de langage avec des instructions de notation précises, puis écriture du résultat — score, résumé, points forts et réserves — dans un endroit que le recruteur consulte déjà.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline de tri de CV automatisé avec Make</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 260" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="940" height="260" fill="#FAFAF8"/>
<g font-family="system-ui, sans-serif">
<rect x="20" y="90" width="165" height="80" rx="10" fill="#0F766E" opacity="0.12" stroke="#0F766E" stroke-width="1.5"/>
<text x="102" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#0F766E">Réception</text>
<text x="102" y="135" text-anchor="middle" font-size="11" fill="#555">email ou</text>
<text x="102" y="150" text-anchor="middle" font-size="11" fill="#555">formulaire</text>

<rect x="205" y="90" width="165" height="80" rx="10" fill="#0F766E" opacity="0.12" stroke="#0F766E" stroke-width="1.5"/>
<text x="287" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#0F766E">Extraction</text>
<text x="287" y="135" text-anchor="middle" font-size="11" fill="#555">texte du CV</text>
<text x="287" y="150" text-anchor="middle" font-size="11" fill="#555">(PDF → texte)</text>

<rect x="390" y="90" width="165" height="80" rx="10" fill="#0F766E" opacity="0.12" stroke="#0F766E" stroke-width="1.5"/>
<text x="472" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#0F766E">Scoring IA</text>
<text x="472" y="135" text-anchor="middle" font-size="11" fill="#555">CV + fiche</text>
<text x="472" y="150" text-anchor="middle" font-size="11" fill="#555">de poste</text>

<rect x="575" y="90" width="165" height="80" rx="10" fill="#0F766E" opacity="0.12" stroke="#0F766E" stroke-width="1.5"/>
<text x="657" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#0F766E">Classement</text>
<text x="657" y="135" text-anchor="middle" font-size="11" fill="#555">note + résumé</text>
<text x="657" y="150" text-anchor="middle" font-size="11" fill="#555">+ 3 questions</text>

<rect x="760" y="90" width="165" height="80" rx="10" fill="#0F766E" opacity="0.12" stroke="#0F766E" stroke-width="1.5"/>
<text x="842" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#0F766E">Décision</text>
<text x="842" y="135" text-anchor="middle" font-size="11" fill="#555">humaine sur</text>
<text x="842" y="150" text-anchor="middle" font-size="11" fill="#555">la short-list</text>

<line x1="185" y1="130" x2="205" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrowcv)"/>
<line x1="370" y1="130" x2="390" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrowcv)"/>
<line x1="555" y1="130" x2="575" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrowcv)"/>
<line x1="740" y1="130" x2="760" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrowcv)"/>
</g>
<defs>
<marker id="arrowcv" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#999"/></marker>
</defs>
</svg>
<figcaption>Données : documentation officielle Make (intégrations OpenAI/Google Sheets/Airtable), help.make.com, consulté septembre 2026.</figcaption>
</figure>

<p>Le point de bascule le plus fréquemment mal négocié se situe entre l'étape 2 et l'étape 3 : un CV mal extrait (mise en page à deux colonnes, tableau de compétences en image plutôt qu'en texte) produit un texte tronqué ou désordonné, et le modèle IA note alors un profil sur une base incomplète — sans le signaler comme tel si le prompt ne l'y invite pas explicitement. C'est le premier réglage à tester avec de vrais CV avant tout déploiement, pas un détail technique secondaire.</p>

<hr class="sep"/>

<h2 id="construire">Construire le scénario : les modules concrets à assembler</h2>

<p>Voici la structure concrète, module par module, pour un premier scénario fonctionnel — sans prétendre remplacer la documentation Make, mais avec assez de détail pour partir d'une page blanche.</p>

<ol>
<li><strong>Déclencheur — "Watch emails" ou module formulaire.</strong> La plupart des recruteurs dédient une adresse email à la candidature (candidature@monentreprise.com) et branchent le module Email de Make en mode "surveiller les nouveaux messages" ; une alternative plus propre consiste à passer par un formulaire (Tally, Typeform) qui impose un champ de dépôt de fichier CV et un champ "poste visé", évitant les emails mal formatés.</li>
<li><strong>Extraction du fichier.</strong> Le module Email ou Formulaire renvoie une pièce jointe PDF ; un module de conversion (PDF.co, ou l'extraction texte native selon le module d'entrée) transforme ce PDF en texte brut exploitable par l'étape suivante — c'est l'étape la plus fragile du scénario, à tester en priorité avec des CV réels et variés.</li>
<li><strong>Appel au modèle IA avec un prompt structuré.</strong> Le module OpenAI (ou Claude, Gemini selon la connexion choisie) reçoit le texte du CV et la fiche de poste, avec des instructions précises : noter de 0 à 10 la correspondance avec les critères listés, lister trois points forts, trois réserves, et trois questions à poser en entretien — jamais une notation ouverte du type "donne ton avis", qui produit des sorties incohérentes d'un CV à l'autre.</li>
<li><strong>Structuration de la réponse.</strong> Demander explicitement au modèle une sortie au format JSON (score, résumé, forces, réserves, questions) plutôt qu'un texte libre évite l'étape fastidieuse de reparsing manuel et permet d'écrire chaque champ dans une colonne distincte à l'étape suivante.</li>
<li><strong>Écriture dans le tableau de suivi.</strong> Un module Google Sheets, Airtable ou Notion ajoute une ligne par candidature, avec le score en colonne triable — c'est ce tableau, pas la boîte mail, qui devient le vrai tableau de bord du recrutement pour ce poste.</li>
<li><strong>Notification et point d'arrêt humain.</strong> Un module Slack ou email envoie un résumé groupé (par exemple une fois par jour) au recruteur, plutôt qu'une alerte par candidature — et surtout, aucune étape du scénario n'envoie de refus automatique au candidat sans qu'un humain n'ait validé la liste, pour les raisons légales détaillées dans la section suivante.</li>
</ol>

<div class="gem-box">
<strong>La pépite :</strong> demander au modèle IA de générer trois questions d'entretien personnalisées par candidat, en plus du score, change la nature du gain de temps. Le tri fait gagner des heures de lecture ; les questions ciblées font gagner de la qualité d'entretien, parce que le recruteur arrive avec une question sur la zone d'ombre précise du CV plutôt qu'avec une trame générique identique pour tout le monde.
</div>

<div class="redflag-box">
<strong>Red flags à éviter en construisant ce scénario</strong>
<ul>
<li>❌ <strong>Laisser le modèle IA rejeter automatiquement sous un seuil de score :</strong> même à 2/10, la décision de ne pas contacter un candidat doit rester un clic humain sur la liste triée, jamais une action automatique du scénario.</li>
<li>❌ <strong>Copier un prompt de notation trouvé en ligne sans l'adapter à la fiche de poste réelle :</strong> un prompt générique note sur des critères que personne n'a validés pour CE poste précis — les critères doivent venir mot pour mot de l'offre d'emploi publiée.</li>
<li>❌ <strong>Stocker les CV et les scores indéfiniment dans un Google Sheet partagé sans durée de conservation :</strong> la CNIL a fait du recrutement sa priorité de contrôle 2026, et la durée de conservation des données candidat fait explicitement partie des points vérifiés.</li>
<li>❌ <strong>Ne jamais tester le scénario sur des CV volontairement atypiques :</strong> reconversion professionnelle, trou dans le parcours, expérience internationale — un scénario qui n'a été testé que sur des profils "standards" reproduit plus facilement les biais historiques détaillés ci-dessous.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="biais-rgpd">Biais, RGPD et AI Act : ce que la loi impose en 2026</h2>

<p>C'est la question que la plupart des tutoriels d'automatisation du recrutement laissent de côté, et c'est pourtant celle qui détermine si un scénario Make de tri de CV est utilisable légalement en France en 2026, pas seulement techniquement fonctionnel.</p>

<p>Le cadre a bougé deux fois cette année. L'AI Act européen, entré en vigueur en août 2024, classe explicitement les systèmes d'IA utilisés pour le recrutement, la présélection et l'évaluation des candidats dans la catégorie "haut risque", à l'annexe III du règlement — au même titre que les systèmes utilisés en santé ou en justice. Cette classification impose, entre autres, une supervision humaine obligatoire, une documentation technique du système et une traçabilité des critères de décision.</p>

<p>Le calendrier précis mérite d'être cité sans arrondir : les obligations de transparence et le droit à l'explication pour les candidats s'appliquent depuis août 2026, tandis que le régime complet de conformité pour l'IA de recrutement — audits de biais renforcés, évaluation de conformité avant mise sur le marché pour les éditeurs de logiciels RH — a été reporté au 2 décembre 2027 par le Digital Omnibus adopté en mai 2026. Concrètement, un recruteur qui monte un scénario Make aujourd'hui est déjà soumis à l'obligation de transparence, pas encore au régime de conformité complet.</p>

<div class="pullquote">
"L'article 22 du RGPD et l'article 14 de l'AI Act convergent sur un seul point non négociable : aucune décision produisant un effet sur la vie professionnelle d'une personne ne peut être prise par un algorithme seul, sans intervention humaine réelle."
</div>

<p>Deux obligations concrètes en découlent pour n'importe quel scénario Make de tri de CV. La première : informer les candidats, dans l'offre d'emploi ou l'accusé de réception de candidature, qu'un système automatisé intervient dans la présélection — une simple ligne ("votre candidature peut être présélectionnée avec l'aide d'un outil d'analyse automatisée avant l'examen par notre équipe RH") suffit à couvrir cette obligation de transparence. La seconde, plus structurante : garder une trace de pourquoi chaque candidat a obtenu son score, pour pouvoir répondre si un candidat demande une explication — ce que la sortie structurée du modèle IA (score + justification textuelle) couverte dans la section précédente fournit nativement, à condition de la conserver.</p>

<p>Sur les biais, les données existantes ne concernent pas Make spécifiquement — c'est un problème du modèle IA sous-jacent et des données sur lesquelles il a été entraîné, pas de la plateforme d'automatisation. Une étude de référence menée par des chercheurs de l'Université de Chicago et de l'UC Berkeley, publiée en 2023 et toujours citée en 2026 comme base de comparaison, a montré que des CV identiques recevaient 9,5% de réponses en moins lorsqu'ils portaient des prénoms à consonance afro-américaine — y compris lorsqu'ils étaient traités par des systèmes automatisés cherchant, sur le papier, à être neutres. Le mécanisme documenté : les systèmes IA héritent des biais présents dans les données d'entraînement, qui reflètent des décennies de pratiques d'embauche elles-mêmes biaisées.</p>

<p>Ce que ça change concrètement pour un scénario Make : ne jamais inclure le nom, la date de naissance, la nationalité, l'adresse ou la photo dans le texte envoyé au modèle IA pour le scoring — seulement l'expérience, les compétences et le parcours. Cette anonymisation partielle avant l'appel au modèle IA, techniquement triviale à ajouter dans le scénario (un module de nettoyage de texte avant l'étape de scoring), réduit une bonne partie du risque documenté sans complexité additionnelle réelle.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Discussion anonyme relevée sur Blind (réseau professionnel)</strong> · fil identifié en recherche, septembre 2026</div>
</div>
<div class="reddit-body">« Why the hell do they need AI to screen applications? »</div>
</div>

<p>Ce genre de réaction, qui revient sous des formulations diverses dans les communautés professionnelles anglophones consultées pour cet article, pointe une méfiance de fond plus qu'un rejet technique précis — et elle rejoint directement l'esprit du texte européen : ce n'est pas l'usage de l'IA dans le tri qui pose un problème légal en soi, c'est l'absence de transparence sur son usage et l'absence de supervision humaine sur la décision finale.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Discussion anonyme relevée sur Blind (réseau professionnel)</strong> · fil identifié en recherche, septembre 2026</div>
</div>
<div class="reddit-body">« ATS systems suck, what are good alternatives to a fair hiring process? »</div>
</div>

<p>La CNIL a confirmé le 3 avril 2026 que le recrutement figure parmi ses priorités de contrôle pour l'année, avec trois angles précis annoncés : l'information réellement délivrée aux candidats sur l'usage d'outils automatisés, les durées de conservation des CV et données associées, et l'usage effectif de systèmes de décision automatisée dans le processus. Un scénario Make qui coche les trois — mention de transparence dans l'offre, purge programmée des données au-delà d'une durée définie, validation humaine avant tout rejet — traverse ce contrôle sans souci particulier ; un scénario qui accumule silencieusement des CV dans un tableur depuis deux ans, beaucoup moins.</p>

<hr class="sep"/>

<h2 id="prix">Ce que coûte réellement Make pour ce cas d'usage</h2>

<p>Make facture par crédits, et le calcul pour un scénario de tri de CV dépend de trois éléments qui varient d'un recruteur à l'autre : le nombre de modules dans le scénario, le volume de candidatures traitées par mois, et la longueur du texte envoyé et reçu par le modèle IA à chaque appel.</p>

<p>Chaque exécution du module IA consomme 1 crédit d'opération, auquel s'ajoute un coût en tokens qui dépend du modèle choisi et de la longueur du CV — un CV de deux pages avec une sortie structurée courte (score, trois lignes de résumé) coûte nettement moins en tokens qu'une sortie longue avec un résumé détaillé par candidat. Les modules d'extraction de fichier et d'écriture dans un tableur ajoutent chacun 1 crédit d'opération supplémentaire par exécution — un scénario complet à 5 modules consomme donc autour de 5 crédits d'opération par candidature traitée, plus le coût variable des tokens IA.</p>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits/mois en permanence — couvre environ 150 à 200 candidatures traitées selon la complexité du scénario, suffisant pour un recrutement ponctuel</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">9$<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois, facturation annuelle — scénarios illimités et accès à l'API Make, le point d'entrée réaliste pour un recrutement récurrent</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16$<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois + exécution prioritaire + recherche full-text des logs, utile pour auditer pourquoi un candidat a reçu tel score</div>
</div>
</div>
</div>

<p>Pour situer ces volumes concrètement : un cabinet de recrutement ou une PME qui traite 300 candidatures par mois sur un scénario à 5 modules consomme environ 1 500 crédits d'opération, plus les tokens IA — ce qui dépasse le plan Free et justifie le passage au plan Core, pour un coût mensuel qui reste, dans la quasi-totalité des configurations testées par la communauté Make sur des cas d'usage comparables, inférieur à 20$ par mois pour ce seul scénario.</p>

<p>Comparé au coût d'un ATS payant à IA native (développé dans la section suivante), l'écart est net sur le prix d'entrée — mais Make ne remplace pas les fonctions annexes d'un ATS (page carrière publique, suivi de pipeline visuel, planification d'entretiens intégrée), qui pèsent dans le choix final autant que le prix du tri seul.</p>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make pour le tri de CV</div>
<h3>Plan gratuit permanent, sans carte bancaire requise</h3>
<p>Le plan Free de Make (1 000 crédits/mois, renouvelés chaque mois sans limite de durée) suffit pour construire et tester un premier scénario de tri de CV sur un recrutement en cours, avant de passer au plan Core si le volume de candidatures dépasse la capacité gratuite.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en/register" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="comparatif">Make face aux ATS à IA native : Manatal, Recruitee, Ashby</h2>

<p>Make n'est pas la seule route vers un tri de CV assisté par IA. Trois ATS avec scoring IA intégré dominent la conversation en 2026 pour les tailles d'équipe qui envisagent aussi Make, chacun avec un positionnement et un prix différents.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Make (scénario custom)</th><th>Manatal</th><th>Recruitee</th><th>Ashby</th></tr></thead>
<tbody>
<tr><td>Positionnement</td><td>Automatisation sur mesure, aucune interface candidat</td><td>ATS IA pensé pour PME et cabinets de recrutement</td><td>ATS collaboratif pour équipes en croissance</td><td>ATS analytics-first pour équipes recrutement structurées</td></tr>
<tr><td>Scoring IA candidats</td><td>Entièrement personnalisable via prompt</td><td>Score de correspondance automatique, pré-entraîné</td><td>Fonctions IA en add-on selon plan</td><td>Scoring et automatisations avancées, orienté data</td></tr>
<tr><td>Note G2</td><td>4,6/5 (270+ avis, produit global)</td><td>4,8/5 (147 avis)</td><td>4,5/5 (450 avis)</td><td>4,7/5 (114 avis)</td></tr>
<tr><td>Prix d'entrée</td><td>Gratuit (1 000 crédits/mois)</td><td>15$/utilisateur/mois (annuel)</td><td>Dès 199€/mois</td><td>Dès 400$/mois (jusqu'à 100 salariés)</td></tr>
<tr><td>Interface candidat / page carrière</td><td>Aucune — Make traite les données, pas la vitrine</td><td>Incluse</td><td>Incluse</td><td>Incluse</td></tr>
<tr><td>Point faible documenté</td><td>Configuration initiale plus longue qu'un ATS prêt à l'emploi</td><td>Score de correspondance parfois surévalué selon des avis G2 (match élevé malgré expérience non alignée)</td><td>Hausses de prix annuelles jugées agressives par des utilisateurs</td><td>Coût d'entrée élevé pour une petite équipe — environ le double de Greenhouse ou Lever à taille comparable</td></tr>
</tbody>
</table>

<p>Manatal se positionne clairement sur le segment PME et cabinets de recrutement indépendants, avec un prix d'entrée à 15$ par utilisateur et par mois en facturation annuelle qui inclut nativement le scoring IA, le parsing de CV et l'intégration LinkedIn. Sa note G2 (4,8/5 sur 147 avis) est la plus haute des trois ATS comparés ici, mais plusieurs avis pointent un défaut précis et documenté : le pourcentage de correspondance affiché par l'IA ne reflète pas toujours l'adéquation réelle, avec des profils marqués comme fortement compatibles alors que leur expérience ne correspond pas aux exigences du poste — le même type de faux positif qu'un scénario Make mal calibré peut produire s'il n'est pas testé sur des cas réels avant mise en production.</p>

<p>Recruitee, qui opère désormais sous la marque Tellent Recruitee après un rachat par PSG Equity, cible les équipes en croissance qui ont besoin de structure collaborative plutôt que de la sophistication technique d'Ashby. Sa note G2 (4,5/5 sur 450 avis, le volume d'avis le plus élevé des trois) reste solide, mais des retours récents signalent des hausses de prix annuelles perçues comme agressives — un point à vérifier avant engagement contractuel, dans un secteur où le coût par utilisateur grimpe vite dès que l'équipe RH s'agrandit.</p>

<div class="pullquote">
"Choisir entre Make et un ATS n'est jamais une question de qualité de l'IA — c'est une question de savoir si on recrute assez souvent pour justifier une interface candidat dédiée, ou si un tableau bien organisé suffit."
</div>

<p>Ashby occupe le haut du panier avec un positionnement analytics-first : reporting avancé, personnalisation poussée des pipelines, scoring IA intégré à une plateforme pensée pour des équipes de recrutement déjà structurées. Son prix d'entrée (400$/mois pour une entreprise jusqu'à 100 salariés) en fait l'option la plus chère des trois pour une petite structure — approximativement le double de ce que facturent des ATS comparables comme Greenhouse ou Lever à taille équivalente, un écart que seule une équipe recrutement avec un volume soutenu de postes ouverts justifie réellement.</p>

<p>Le choix entre ces quatre options dépend moins de la qualité brute du scoring IA — les quatre utilisent des mécanismes proches (extraction, comparaison sémantique, notation) — que du volume de recrutement et du besoin ou non d'une vitrine candidat. Une entreprise qui recrute deux à trois postes par an n'a probablement pas besoin d'un ATS à 400$/mois : un scénario Make gratuit ou à moins de 20$/mois couvre le besoin réel. Une équipe qui recrute en continu sur plusieurs postes simultanés, avec plusieurs recruteurs qui doivent collaborer sur le même pipeline, gagne du temps avec un ATS dédié — le coût de Make grimpe alors moins vite en argent qu'en temps de maintenance du scénario.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui devrait automatiser son tri de CV maintenant</h2>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Recrutement ponctuel (1 à 3 postes/an), déjà utilisateur Make ou familier de l'automatisation</td><td>Scénario Make sur mesure</td><td>Coût d'entrée nul (plan Free), critères de notation totalement personnalisables, aucun engagement contractuel</td></tr>
<tr><td>Cabinet de recrutement ou PME avec un flux régulier de candidatures</td><td>Manatal</td><td>Scoring IA natif à 15$/utilisateur/mois, interface candidat incluse, pas de configuration technique à maintenir</td></tr>
<tr><td>Équipe en croissance, besoin de collaboration structurée sur plusieurs postes</td><td>Recruitee, en négociant le renouvellement annuel</td><td>Le plus haut volume d'avis G2 du comparatif, mais vérifier les clauses de hausse de prix avant signature</td></tr>
<tr><td>Équipe recrutement mature, volume soutenu, besoin de reporting avancé</td><td>Ashby</td><td>Analytics et personnalisation les plus poussés du comparatif, justifiant le prix d'entrée élevé à ce volume</td></tr>
<tr><td>Tout profil, quel que soit l'outil choisi</td><td>Jamais de rejet automatique sans validation humaine, information des candidats obligatoire</td><td>Obligations directes de l'AI Act (haut risque) et du RGPD, contrôlées par la CNIL en priorité depuis avril 2026</td></tr>
</tbody>
</table>

<p>Le vrai critère de décision n'est pas "quel outil a le meilleur score IA" — les mécanismes sous-jacents sont proches d'un outil à l'autre. C'est "est-ce que je recrute assez souvent pour amortir le coût et la maintenance d'un ATS dédié, ou est-ce qu'un scénario Make gratuit ou presque suffit à mon volume réel ?" Un recruteur qui publie deux offres par an n'a structurellement pas besoin d'Ashby à 400$/mois ; une équipe RH qui gère dix postes ouverts en permanence perd plus de temps à maintenir un scénario Make artisanal qu'elle n'en gagnerait à payer un ATS pensé pour ce volume.</p>

<p>Ce qui ne dépend d'aucun de ces choix, en revanche, c'est l'obligation légale : depuis août 2026, informer les candidats qu'un système automatisé intervient dans leur présélection n'est plus une option de bonne pratique, c'est une exigence de l'AI Act et du RGPD, vérifiée activement par la CNIL. Automatiser le tri, oui — le faire sans en informer personne ni garder un humain dans la boucle de décision finale, non, quel que soit l'outil derrière l'automatisation.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Make peut-il vraiment lire et noter des CV automatiquement ?</h3>
<p>Oui, via un scénario qui combine un déclencheur (email ou formulaire), un module d'extraction de texte, un appel à un modèle IA (OpenAI, Claude) avec la fiche de poste, et un module d'écriture dans un tableur. Make n'a pas de module "tri de CV" prêt à l'emploi : le scénario s'assemble à partir de modules génériques.</p>
</div>

<div class="faq-item">
<h3>Est-ce légal de faire trier des CV par une IA en 2026 ?</h3>
<p>Oui, à condition de respecter deux obligations : informer les candidats qu'un système automatisé intervient dans la présélection (obligation de transparence de l'AI Act, en vigueur depuis août 2026), et ne jamais laisser l'IA rejeter automatiquement une candidature sans validation humaine (article 22 du RGPD, article 14 de l'AI Act).</p>
</div>

<div class="faq-item">
<h3>Combien coûte un scénario Make de tri de CV ?</h3>
<p>Le plan Free (1 000 crédits/mois) couvre environ 150 à 200 candidatures selon la complexité du scénario. Un recrutement récurrent à 300 candidatures/mois consomme généralement moins de 20$/mois sur le plan Core (9$/mois, 10 000 crédits), tokens IA inclus.</p>
</div>

<div class="faq-item">
<h3>Make ou un ATS comme Manatal : lequel choisir pour trier des CV ?</h3>
<p>Make convient à un recrutement ponctuel où le coût et la flexibilité des critères priment. Un ATS comme Manatal (dès 15$/utilisateur/mois) convient mieux à un flux de candidatures régulier, car il inclut nativement une interface candidat et un suivi de pipeline que Make ne fournit pas.</p>
</div>

<div class="faq-item">
<h3>Le tri de CV par IA reproduit-il des biais discriminatoires ?</h3>
<p>Le risque est documenté : une étude de l'Université de Chicago et de l'UC Berkeley (2023, toujours citée en 2026) a montré 9,5% de réponses en moins pour des CV identiques portant des prénoms à consonance afro-américaine. Retirer nom, âge, nationalité et photo du texte envoyé au modèle IA avant le scoring réduit une partie de ce risque.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Make peut-il vraiment lire et noter des CV automatiquement ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, via un scenario qui combine un declencheur (email ou formulaire), un module d'extraction de texte, un appel a un modele IA avec la fiche de poste, et un module d'ecriture dans un tableur. Make n'a pas de module tri de CV pret a l'emploi."}},
{"@type": "Question", "name": "Est-ce legal de faire trier des CV par une IA en 2026 ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, a condition d'informer les candidats qu'un systeme automatise intervient dans la preselection et de ne jamais laisser l'IA rejeter automatiquement une candidature sans validation humaine."}},
{"@type": "Question", "name": "Combien coute un scenario Make de tri de CV ?", "acceptedAnswer": {"@type": "Answer", "text": "Le plan Free (1000 credits par mois) couvre environ 150 a 200 candidatures. Un recrutement recurrent a 300 candidatures par mois consomme generalement moins de 20 dollars par mois sur le plan Core."}},
{"@type": "Question", "name": "Make ou un ATS comme Manatal : lequel choisir pour trier des CV ?", "acceptedAnswer": {"@type": "Answer", "text": "Make convient a un recrutement ponctuel ou le cout et la flexibilite priment. Un ATS comme Manatal convient mieux a un flux de candidatures regulier car il inclut nativement une interface candidat."}},
{"@type": "Question", "name": "Le tri de CV par IA reproduit-il des biais discriminatoires ?", "acceptedAnswer": {"@type": "Answer", "text": "Le risque est documente : une etude de l'universite de Chicago et de l'UC Berkeley a montre 9,5% de reponses en moins pour des CV identiques portant des prenoms a consonance afro-americaine. Retirer les donnees identitaires avant scoring reduit ce risque."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — pour aller plus loin sur les garde-fous à poser avant de laisser un scénario Make agir de façon plus autonome que le tri de CV.</li>
<li><a href="/blog/alimenter-crm-emails-make-2026/">Make pour alimenter son CRM depuis les emails (2026)</a> — un pipeline Make proche dans sa structure (email en entrée, IA, tableur en sortie), appliqué à la prospection plutôt qu'au recrutement.</li>
<li><a href="/blog/n8n-vs-zapier-vs-make-guide-complet-2026/">n8n vs Zapier vs Make : quel outil d'automatisation choisir (2026) ?</a> — utile si le volume de recrutement grandit au point d'envisager une alternative technique à Make.</li>
<li><a href="/blog/automatiser-la-prospection-linkedin-avec-l-ia-et-sales-navigator/">Clay vs Sales Navigator : quelle prospection LinkedIn (2026) ?</a> — même logique d'enrichissement de profils via IA, appliquée au sourcing de candidats sur LinkedIn plutôt qu'à la présélection de CV entrants.</li>
<li><a href="/blog/onboarding-client-notion-make-ia-2026/">Automatiser l'onboarding client avec Notion, Make et l'IA (2026)</a> — pour la suite du parcours une fois un candidat recruté et transformé en collaborateur à intégrer.</li>
<li><a href="/blog/notion-ai-onboarding-rh-nouveaux-employes-2026/">Notion AI : automatiser l'onboarding RH de vos employés (2026)</a> — l'étape juste après ce tri de CV : intégrer le candidat retenu une fois le contrat signé.</li>
<li><a href="/blog/automatiser-suivi-candidatures-make-2026/">Automatiser le suivi des candidatures avec Make (2026)</a> — la brique juste après ce tri : faire vivre chaque candidature à travers ses statuts et relancer sans réponse.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make peut automatiser la lecture, la notation et le classement des CV via un scénario combinant email/formulaire, extraction de texte et modèle IA — gratuit jusqu'à environ 150-200 candidatures/mois, puis autour de 20$/mois en usage soutenu. L'AI Act (haut risque, transparence obligatoire depuis août 2026) et le RGPD imposent une validation humaine avant tout rejet et une information claire des candidats. Pour un flux de candidatures régulier, un ATS à IA native (Manatal dès 15$/mois, Recruitee dès 199€/mois, Ashby dès 400$/mois) reste souvent plus adapté que Make seul.</p>
</div>
</footer>

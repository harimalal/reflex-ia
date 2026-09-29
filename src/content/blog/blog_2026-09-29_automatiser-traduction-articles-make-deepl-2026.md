---
title: "Automatiser la traduction d'articles avec Make (2026)"
sujet: "Traduction automatisée"
description: "Make peut traduire un article WordPress en 3 langues avec DeepL ou Claude. Scénario complet, prix réel 2026, piège du glossaire et limites SEO."
permalink: automatiser-traduction-articles-make-deepl-2026
date: 2026-09-29
outils: ["Make", "DeepL"]
usage: "Rédaction & SEO"
format: "article"
categorie: "Automatisation"
tags: [make, deepl, traduction automatique, contenu multilingue, wordpress, polylang, seo international, "2026"]
readingTime: "22 min"
charte: rich
accent: "#0F766E"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "Tu as 40 articles en français et une audience qui pourrait lire l'anglais, l'espagnol ou l'allemand. Traduire à la main coûte des semaines. Voici le scénario Make + DeepL qui le fait tout seul, ce qu'il coûte vraiment en 2026 (la grille DeepL a changé en juillet), le piège du glossaire, et la limite SEO que personne ne mentionne."
keywords: [automatiser traduction articles, make deepl, traduction automatique wordpress, deepl api prix 2026, contenu multilingue automatisé, make traduction, polylang make]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Tu publies en français depuis un an. Quarante articles, parfois cinquante. Les statistiques montrent quelques visites venues de Belgique, du Canada, de Suisse, et une poignée de lecteurs qui arrivent d'ailleurs et repartent aussitôt, faute de comprendre la langue. Chaque fois que tu vois ce chiffre, la même idée revient : "si je traduisais ce contenu, l'audience potentielle serait dix fois plus grande".</p>

<p>Puis tu fais le calcul. Un article de 2 000 mots, c'est environ deux heures de relecture même avec un outil de traduction ouvert dans l'autre onglet. Quarante articles dans trois langues, c'est 240 heures. Personne ne dégage ce temps sur un projet solo ou une petite équipe, alors le projet reste dans un tiroir, mois après mois.</p>

<p>Ce que tu cherches vraiment quand tu tapes "traduction automatique article WordPress" ou "make deepl", ce sont des réponses à quatre questions précises : est-ce que ça peut vraiment tourner sans moi, combien ça coûte chaque mois, est-ce que Google va pénaliser ces pages, et à partir de quel moment la qualité devient un problème de réputation. Cet article répond aux quatre, chiffres de 2026 à l'appui.</p>

<p>Le principe est simple à énoncer. Quand tu publies un article en français, Make détecte la publication, envoie le texte à un moteur de traduction (DeepL ou Claude), crée l'article traduit en brouillon, le relie à l'original, et te prévient. Tu relis, tu publies. Le tout coûte quelques dizaines de centimes par article, mais seulement si tu contournes deux ou trois pièges que les tutoriels de démonstration passent sous silence.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> ce que coûte vraiment une traduction manuelle à l'échelle d'un blog, l'architecture complète du scénario Make (déclencheur WordPress, traduction, création du brouillon, liaison des versions), la grille tarifaire DeepL qui a changé en juillet 2026, DeepL contre Claude contre Google Translate sur les chiffres de benchmark disponibles, le piège du glossaire qui casse les noms de marques, et la position de Google sur les contenus traduits automatiquement.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#cout">Ce que coûte vraiment une traduction manuelle à l'échelle d'un blog</a></li>
<li><a href="#criteres">5 critères pour un système de traduction automatique qui tient</a></li>
<li><a href="#make">Make comme chef d'orchestre du scénario</a></li>
<li><a href="#moteurs">DeepL, Claude ou Google Translate : quel moteur brancher</a></li>
<li><a href="#pipeline">Le scénario complet, module par module</a></li>
<li><a href="#glossaire">Le piège du glossaire et des noms de marques</a></li>
<li><a href="#budget">Combien ça coûte selon ton volume d'articles</a></li>
<li><a href="#seo">Google pénalise-t-il les articles traduits par une machine ?</a></li>
<li><a href="#limites">Ce que ce système ne fera jamais à ta place</a></li>
<li><a href="#verdict">Verdict : qui devrait automatiser sa traduction ?</a></li>
</ol>
</div>

<hr class="sep"/>

<h2 id="cout">Ce que coûte vraiment une traduction manuelle à l'échelle d'un blog</h2>

<p>La question du coût se pose d'abord en temps, ensuite en argent. En temps, la conversion est brutale : un article de 2 000 mots pèse environ 12 000 à 13 000 caractères espaces compris (calcul de base : 6 à 6,5 caractères par mot en français). Le coller dans un outil de traduction prend une minute. Le relire, corriger les faux amis, rétablir la mise en forme HTML, retrouver les liens internes et republier dans le bon CMS prend le reste de la session.</p>

<p>En argent, la traduction professionnelle sert de référence mentale, mais elle ne s'applique pas à un blog qui publie chaque semaine. Le vrai comparatif est plutôt entre trois options : ne pas traduire (coût nul, audience plafonnée par la langue), traduire à la main avec un outil ouvert dans un onglet (coût en heures), ou déléguer la mécanique à un scénario et ne garder que la relecture humaine.</p>

<div class="pullquote">"Le coût d'une traduction n'est presque jamais le moteur de traduction. C'est tout ce qui se passe autour : copier, coller, recréer l'article, rebrancher les liens, retrouver quelle version correspond à quelle langue."</div>

<p>C'est ce "autour" que Make automatise. Le moteur, lui, coûte peu. Un ordre de grandeur pour fixer les idées, calculé à partir des tarifs publics de septembre 2026 : traduire un article de 12 500 caractères avec un modèle de type Claude Haiku (1 $ le million de tokens en entrée, 5 $ en sortie) revient à environ 2 centimes de dollar, en comptant environ 3 100 tokens en entrée et 3 500 en sortie. Ce calcul est une estimation de ma part à partir de la règle usuelle d'environ 4 caractères par token, pas une mesure officielle, mais l'ordre de grandeur est robuste : c'est le temps humain qui coûte, pas l'API.</p>

<p>Reste la question qui fâche, celle de la qualité. Une traduction automatique brute d'un article technique produit très souvent 90 % de texte correct et 10 % de phrases qui sonnent faux ou changent le sens d'un terme métier. Le scénario que tu vas construire ne supprime pas ces 10 %. Il te les présente en brouillon, à relire en vingt minutes plutôt qu'en deux heures.</p>

<hr class="sep"/>

<div class="needs-framework" id="criteres">
<h3>5 critères pour un système de traduction automatique qui tient</h3>
<ul>
<li><span class="need-number">1</span> <strong>Le brouillon avant la publication :</strong> aucune traduction ne doit partir en ligne sans passer par un statut brouillon. Un article traduit publié directement est le premier motif de perte de crédibilité auprès d'un lecteur natif.</li>
<li><span class="need-number">2</span> <strong>La liaison entre versions :</strong> chaque article traduit doit rester relié à son original (même identifiant de traduction, balises hreflang côté site). Sans cette liaison, tu crées des doublons que Google peine à rattacher.</li>
<li><span class="need-number">3</span> <strong>Le glossaire de marque :</strong> les noms d'outils, de produits et d'expressions à ne pas traduire doivent être protégés par une liste, sinon le moteur traduit "Make" ou "Notion AI" comme des mots communs.</li>
<li><span class="need-number">4</span> <strong>Le coût par article prévisible :</strong> le volume de caractères ou de tokens consommé doit être calculable avant de lancer le scénario, pas découvert sur la facture.</li>
<li><span class="need-number">5</span> <strong>La sortie de secours :</strong> si le moteur de traduction est en panne ou renvoie une erreur, le scénario doit s'arrêter proprement et te prévenir, pas publier un texte vide.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="make">Make comme chef d'orchestre du scénario</h2>

<p>Make ne traduit rien lui-même. Son rôle est de relier les briques : détecter une nouvelle publication, extraire le texte, appeler le moteur de traduction, recréer l'article dans la bonne langue, et prévenir. C'est exactement le type de tâche répétitive où un scénario visuel se rentabilise en une semaine.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — scénarios visuels, déclencheurs, intégrations WordPress et DeepL</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (271 avis)</span></div>
</div>

<p>Make dispose d'un module DeepL qui traduit un texte vers une langue cible, et d'un modèle de scénario public qui traduit des articles WordPress dans n'importe quelle langue. Pour Claude, il faut passer par un module HTTP ou par le connecteur Anthropic quand il est disponible sur ton compte. Le scénario reste le même, seule la brique de traduction change.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 271 avis. Capterra : 4,8/5 sur 409 avis (relevés de septembre 2026). Sur Capterra, dont l'audience penche vers les petites structures, Make est mieux noté que sur G2, orienté B2B et grands comptes.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Module DeepL natif et modèle WordPress public à cloner</li>
<li><span class="pro-dot"></span>Éditeur visuel : chaque étape du scénario est inspectable après exécution</li>
<li><span class="pro-dot"></span>Plan gratuit à 1 000 credits par mois pour tester sur quelques articles</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Les articles longs demandent de découper le texte : un seul appel de 12 000 caractères passe, un texte de 60 000 caractères non</li>
<li><span class="con-dot"></span>Chaque module exécuté consomme un credit : un scénario bavard coûte vite</li>
<li><span class="con-dot"></span>La liaison des traductions Polylang passe par un appel HTTP à configurer à la main</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make ne traduit pas, il orchestre. La valeur du scénario est dans tout ce qui entoure le moteur : déclencheur, brouillon, liaison des versions, notification. Le plan Core suffit pour un blog qui publie deux à trois articles par semaine.</div>
</div>

<div class="pricing-intro">Make facture en credits mensuels. Un module exécuté consomme 1 credit. Les grilles relevées divergent selon que la facturation est mensuelle ou annuelle : les prix ci-dessous sont ceux de la facturation annuelle.</div>
<div class="pricing-block">
<div class="pricing-block-title">Plans Make 2026 (10 000 credits)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">1 000 credits par mois, éditeur complet, intégrations incluses. Assez pour tester la chaîne sur 30 à 40 articles-langues.</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">9$<span>/mois</span></div>
<div class="pricing-plan-note">10 000 credits par mois en facturation annuelle. Environ 16 $ en facturation mensuelle selon un des relevés consultés.</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">16$<span>/mois</span></div>
<div class="pricing-plan-note">Exécution prioritaire, recherche plein texte dans l'historique des logs. Environ 28 $ en facturation mensuelle.</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent : 1 000 credits par mois</h3>
<p>Pas de carte bancaire demandée pour créer le compte. Suffisant pour construire le scénario et traduire quelques articles avant de payer quoi que ce soit.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement</span>
</div>
</div>

<hr class="sep"/>

<h2 id="moteurs">DeepL, Claude ou Google Translate : quel moteur brancher</h2>

<p>Le choix du moteur détermine la qualité du brouillon et une partie de la facture. Trois candidats réalistes en 2026, avec des profils très différents.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#0F2B46;">D</div>
<div class="tool-card-meta">
<div class="tool-card-name">DeepL</div>
<div class="tool-card-type">Traduction neuronale spécialisée — meilleure fluidité sur les langues européennes</div>
</div>
<div class="tool-score"><div class="tool-score-num">4.6/5</div><span class="tool-score-label">G2 (185 avis)</span></div>
</div>

<p>Sur un test de 500 phrases anglais vers français, DeepL obtient un score BLEU de 63,1, contre 60,8 pour ChatGPT et 51,7 pour Google Translate. Un benchmark Intento cité par plusieurs comparatifs place DeepL premier sur 65 % des paires de langues testées, avec une force marquée sur les combinaisons européennes. Ces chiffres viennent de comparatifs tiers, pas d'un protocole que j'ai reproduit, mais ils vont tous dans le même sens sur le français.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 185 avis. Capterra : 4,7/5 sur 154 avis pour DeepL Pro. Les avis positifs citent la précision et le rendu naturel. Les avis négatifs citent des intégrations payantes hors de l'application et des lenteurs quand la plateforme est saturée.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Meilleure fluidité sur les paires européennes dans les benchmarks cités</li>
<li><span class="pro-dot"></span>Glossaires (jusqu'à 5 par requête) et paramètre de formalité (tu/vous) sur certaines langues</li>
<li><span class="pro-dot"></span>Module natif dans Make</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Les anciennes offres API Free et Pro ne s'achètent plus depuis juillet 2026</li>
<li><span class="con-dot"></span>Moins bon qu'un modèle de langage pour adapter le ton marketing ou reformuler une accroche</li>
<li><span class="con-dot"></span>Un glossaire exige de préciser la langue source, ce qui interdit la détection automatique</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>DeepL reste le choix par défaut pour un blog en français vers une autre langue européenne : rapide, fluide, prévisible en coût. Il perd du terrain dès que le texte demande de reformuler plutôt que de traduire.</div>
</div>

<div class="pricing-intro">La grille DeepL API a changé : depuis juillet 2026, les offres API Free et API Pro ne peuvent plus être achetées par de nouveaux clients, qui sont dirigés vers Developer ou Growth.</div>
<div class="pricing-block">
<div class="pricing-block-title">Plans API DeepL pour un nouveau compte (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Developer</div>
<div class="pricing-plan-price">1 M<span> caractères</span></div>
<div class="pricing-plan-note">Enveloppe unique de 1 million de caractères pour tester, pas un forfait mensuel renouvelé.</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Pour un blog régulier</div>
<div class="pricing-plan-name">Growth</div>
<div class="pricing-plan-price">26$<span>/mois</span></div>
<div class="pricing-plan-note">12 millions de caractères par an (environ 1 M par mois), 27,50 $ le million en dépassement, jusqu'à 2 000 glossaires.</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Ancien API Pro</div>
<div class="pricing-plan-price">5,49$<span>/mois</span></div>
<div class="pricing-plan-note">Plus 25 $ le million de caractères. Plus vendu depuis juillet 2026, encore actif pour les comptes existants.</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester DeepL</div>
<h3>1 million de caractères d'essai sur le plan Developer</h3>
<p>Assez pour traduire environ 80 articles de 12 500 caractères, une fois, avant de choisir entre le forfait Growth et un autre moteur. Les conditions exactes (carte demandée ou non) sont à vérifier à l'inscription.</p>
<div class="cta-trial-actions">
<a href="https://www.deepl.com/pro-api" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer l'API DeepL →</a>
<span class="cta-trial-note">Enveloppe unique, non renouvelée</span>
</div>
</div>

<p>Face à DeepL, un modèle de langage comme Claude change la nature du travail. Il ne se contente pas de traduire : il peut adapter une accroche, garder un ton tutoyant, respecter une consigne de style, et laisser intacts les blocs de code et les balises HTML si tu le lui demandes dans le prompt. La contrepartie : il faut soigner le prompt, et un modèle peut reformuler là où tu voulais une traduction fidèle.</p>

<p>Côté coût, les grilles de septembre 2026 relevées donnent 1 $ le million de tokens en entrée et 5 $ en sortie pour Claude Haiku 4.5, et 2 $ / 10 $ pour Sonnet 5, avec une remise de moitié via l'API Batch si le résultat n'est pas attendu en direct. Pour de la traduction en brouillon, l'API Batch est une vraie option : tu n'as pas besoin de la réponse dans la seconde.</p>

<table class="comparison-table">
<thead>
<tr><th>Critère</th><th>DeepL (Growth)</th><th>Claude Haiku 4.5</th><th>Google Translate</th></tr>
</thead>
<tbody>
<tr>
<td><strong>Score BLEU EN→FR (test 500 phrases)</strong></td>
<td class="cell-winner">63,1</td>
<td>60,8 (mesuré sur ChatGPT, pas Claude)</td>
<td>51,7</td>
</tr>
<tr>
<td><strong>Coût pour un article de 12 500 caractères</strong></td>
<td>Environ 0,34 $ au tarif de dépassement (12 500 × 27,50 $ / million), inclus dans le forfait</td>
<td class="cell-winner">Environ 0,02 $ (estimation)</td>
<td>Non relevé dans les sources consultées</td>
</tr>
<tr>
<td><strong>Contrôle des noms de marques</strong></td>
<td class="cell-winner">Glossaires natifs</td>
<td>Par le prompt (liste à ne pas traduire)</td>
<td>Faible</td>
</tr>
<tr>
<td><strong>Adaptation du ton marketing</strong></td>
<td>Limitée</td>
<td class="cell-winner">Bonne, sur consigne</td>
<td>Limitée</td>
</tr>
<tr>
<td><strong>Prévisibilité du coût</strong></td>
<td class="cell-winner">Forfait mensuel fixe</td>
<td>Variable selon la longueur de la sortie</td>
<td>Variable</td>
</tr>
</tbody>
</table>

<p>Une remarque de méthode sur ce tableau : le score de 60,8 est celui de ChatGPT dans le test cité, faute de mesure équivalente publiée pour Claude sur la même paire. Ne le lis pas comme un score Claude. La ligne "coût pour un article" met côte à côte un tarif au caractère et un tarif au token : la comparaison est indicative, jamais exacte à la troisième décimale.</p>

<div class="redflag-box">
<strong>Red flags à connaître avant de choisir un moteur</strong>
<ul>
<li>❌ <strong>Acheter un vieux plan DeepL API Pro d'après un tutoriel de 2025 :</strong> l'offre n'est plus vendue aux nouveaux clients depuis juillet 2026. Un tutoriel qui cite 5,49 $ par mois décrit une grille que tu ne pourras pas souscrire.</li>
<li>❌ <strong>Faire confiance au score BLEU comme à une garantie :</strong> il mesure une proximité avec une traduction de référence, pas la justesse d'un terme métier.</li>
<li>❌ <strong>Laisser un modèle de langage "améliorer" le texte :</strong> sans consigne stricte, il reformule, ajoute ou supprime des phrases. Une traduction doit rester une traduction.</li>
</ul>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le scénario complet, module par module</h2>

<p>Voici l'architecture en cinq briques, pensée pour WordPress avec l'extension Polylang. Le principe reste valable avec un autre CMS, seuls les modules d'entrée et de sortie changent.</p>

<h3>Brique 1 — Déclencheur : un article français vient d'être publié</h3>

<p>Le module de surveillance WordPress détecte un nouvel article publié. Pour éviter de traduire chaque brouillon sauvegardé, filtre sur le statut "publié" et sur la langue française. Un filtre à ce stade évite de consommer des credits pour rien.</p>

<h3>Brique 2 — Extraction et découpage du texte</h3>

<p>Récupère le titre, l'extrait, le contenu HTML et les balises SEO. Si le contenu dépasse la limite de taille de la requête du moteur, découpe-le par blocs de paragraphes, jamais au milieu d'une phrase. La règle pratique : des blocs de 4 000 à 5 000 caractères, coupés à la fin d'un paragraphe.</p>

<h3>Brique 3 — Traduction, une langue à la fois</h3>

<p>Un itérateur parcourt la liste de tes langues cibles. Pour chaque langue, le module DeepL traduit les blocs. Deux paramètres comptent : la formalité (formel ou informel, disponible pour certaines langues seulement) et le glossaire, dont l'usage impose de préciser la langue source plutôt que de la laisser détecter.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Documentation officielle DeepL</strong> · paramètres de la fonction "Translate text"</div>
</div>
<div class="reddit-body">La documentation indique que, lorsque la traduction inclut un glossaire, la langue source doit être précisée en plus de la langue cible, et qu'il est possible de passer jusqu'à 5 glossaires dans une même requête. Le paramètre de formalité n'existe que pour certaines langues cibles, et par défaut le moteur détecte le niveau de formalité du texte source.</div>
</div>

<p>Ce que cela implique pour ton scénario : si tu veux le glossaire (et tu le veux), fixe la langue source à "FR" en dur dans le module. Tu perds la détection automatique, ce qui est sans conséquence puisque ton blog est en français.</p>

<h3>Brique 4 — Création du brouillon dans la bonne langue</h3>

<p>Le module de création d'article WordPress reçoit le titre traduit, le contenu traduit et le statut "brouillon". Ajoute la langue via le paramètre prévu par Polylang. Conserve le slug de l'original avec un suffixe de langue, ou laisse le moteur générer un slug traduit selon ta politique SEO.</p>

<h3>Brique 5 — Liaison des versions et notification</h3>

<p>C'est l'étape que les démonstrations sautent. L'API REST de Polylang permet d'associer une traduction à son original : un appel de la forme <code>POST /wp/v2/posts/3376?lang=fr&amp;translations[en]=3374</code> attribue le français à l'article 3376 et le relie à l'article anglais 3374. Sans cet appel, WordPress affiche deux articles indépendants et le sélecteur de langue ne sait pas basculer d'une version à l'autre. Termine par un message Slack ou un email avec le lien du brouillon à relire.</p>

<figure class="workflow-figure">
<div class="wf-label">Scénario de traduction automatique — Make + DeepL</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 220" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
  <rect width="740" height="220" fill="#fafaf8" rx="10"/>
  <rect x="15" y="65" width="135" height="90" rx="8" fill="#0F766E" opacity="0.08"/>
  <rect x="15" y="65" width="135" height="90" rx="8" fill="none" stroke="#0F766E" stroke-width="1.5"/>
  <text x="82" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F766E">ARTICLE FR PUBLIÉ</text>
  <text x="82" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Déclencheur WordPress</text>
  <text x="82" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Filtre statut + langue</text>
  <text x="82" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">1 credit</text>
  <line x1="150" y1="110" x2="175" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a9)"/>
  <rect x="175" y="65" width="135" height="90" rx="8" fill="#6D00CC" opacity="0.08"/>
  <rect x="175" y="65" width="135" height="90" rx="8" fill="none" stroke="#6D00CC" stroke-width="1.5"/>
  <text x="242" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#6D00CC">DÉCOUPAGE</text>
  <text x="242" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Blocs de 4-5 000 car.</text>
  <text x="242" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">coupés par paragraphe</text>
  <text x="242" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Itérateur</text>
  <line x1="310" y1="110" x2="335" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a9)"/>
  <rect x="335" y="65" width="135" height="90" rx="8" fill="#0F2B46" opacity="0.10"/>
  <rect x="335" y="65" width="135" height="90" rx="8" fill="none" stroke="#0F2B46" stroke-width="1.5"/>
  <text x="402" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F2B46">TRADUCTION</text>
  <text x="402" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">DeepL, source FR fixe</text>
  <text x="402" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">+ glossaire de marque</text>
  <text x="402" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Une langue à la fois</text>
  <line x1="470" y1="110" x2="495" y2="110" stroke="#0F766E" stroke-width="1.5" marker-end="url(#a9)"/>
  <rect x="495" y="65" width="230" height="90" rx="8" fill="#059669" opacity="0.08"/>
  <rect x="495" y="65" width="230" height="90" rx="8" fill="none" stroke="#059669" stroke-width="1.5"/>
  <text x="610" y="96" text-anchor="middle" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#065f46">BROUILLON + LIAISON + ALERTE</text>
  <text x="610" y="114" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Article créé en brouillon (Polylang)</text>
  <text x="610" y="130" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#555">Relié à l'original, lien envoyé sur Slack</text>
  <text x="610" y="147" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#888">Relecture humaine avant publication</text>
  <defs>
    <marker id="a9" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L0,6 L6,3 z" fill="#0F766E"/>
    </marker>
  </defs>
  <text x="370" y="192" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#aaa">Aucune traduction ne part en ligne sans passer par un brouillon relu</text>
</svg>
<figcaption>Données : documentation DeepL API (paramètres glossaire et formalité), documentation Polylang REST API, bibliothèque de modules Make, septembre 2026</figcaption>
</figure>

<p>Combien de credits Make consomme ce scénario ? Une hypothèse de conception, à ajuster selon ton propre montage : environ 7 modules exécutés par langue (lecture de l'article, découpage, traduction, création, liaison, notification, plus le déclencheur partagé). Pour un article traduit en 3 langues, cela donne une vingtaine de credits. Avec 10 000 credits par mois sur le plan Core, tu couvres théoriquement plus de 400 articles traduits en trois langues. Le goulot n'est donc jamais Make, mais le quota de caractères du moteur et ton temps de relecture.</p>

<hr class="sep"/>

<h2 id="glossaire">Le piège du glossaire et des noms de marques</h2>

<p>Le défaut le plus visible d'une traduction automatique brute sur un blog d'outils, c'est le traitement des noms propres. "Make" devient "Faire" dans une phrase comme "Make peut se connecter à WordPress". "Notion" est traduit comme un concept. "Zap" perd sa majuscule et son sens. Le lecteur natif repère l'erreur au premier paragraphe, et il ne reviendra pas.</p>

<div class="gem-box">
<strong>La pépite :</strong> crée un glossaire DeepL unique avec tous les noms d'outils, de plans tarifaires et d'expressions maison, en mappant chaque terme sur lui-même (Make → Make, Notion AI → Notion AI, "Growth" → "Growth"). Un glossaire qui associe un mot à lui-même est la façon la plus simple de dire au moteur "ne touche pas à ceci". Le forfait Growth autorise jusqu'à 2 000 glossaires, largement de quoi séparer un glossaire par thématique. Comme le glossaire impose de fixer la langue source, tu dois de toute façon coder "FR" en dur dans ton module : cet inconvénient devient sans importance.
</div>

<p>Avec un modèle comme Claude, l'équivalent passe par le prompt : "Ne traduis pas les noms suivants : Make, Notion AI, Zapier. Conserve tel quel tout ce qui se trouve entre balises de code. Ne modifie aucune balise HTML." Ce type de consigne fonctionne bien, mais teste-le sur trois articles avant de lancer le scénario en production : un modèle de langage peut respecter la règle 99 fois et l'oublier la centième.</p>

<p>Un test simple avant de déployer : traduis un article contenant volontairement une dizaine de noms d'outils, puis cherche-les un par un dans le résultat. Si un seul est altéré, complète ton glossaire ou ton prompt avant d'aller plus loin. Ce test prend dix minutes et évite une correction à l'échelle de quarante articles.</p>

<hr class="sep"/>

<h2 id="budget">Combien ça coûte selon ton volume d'articles</h2>

<p>Le calcul qui compte est le coût mensuel total, moteur compris. Trois profils types, chiffrés à partir des tarifs de septembre 2026.</p>

<h3>Blog qui démarre (4 articles par mois, 2 langues)</h3>

<p>4 articles × 12 500 caractères × 2 langues = 100 000 caractères par mois. Make Free (1 000 credits) suffit largement : environ 60 credits par mois. Côté moteur, l'enveloppe unique d'un million de caractères du plan Developer couvre dix mois de ce rythme. Coût mensuel : zéro, pendant un bon moment. Le vrai coût est ton temps de relecture, autour de vingt minutes par article et par langue.</p>

<h3>Blog régulier (12 articles par mois, 3 langues)</h3>

<p>12 × 12 500 × 3 = 450 000 caractères par mois. Make Core à 9 $ par mois (facturation annuelle) et le forfait DeepL Growth à 26 $ par mois, dont 12 millions de caractères annuels, soit environ 1 million par mois, ce qui laisse de la marge. Total : environ 35 $ par mois, soit une douzaine de fois moins que ce que coûterait le temps d'un traducteur, et sans dépasser le quota.</p>

<h3>Média qui publie beaucoup (30 articles par mois, 4 langues)</h3>

<p>30 × 12 500 × 4 = 1,5 million de caractères par mois. Ici, le forfait Growth est dépassé d'environ 0,5 million par mois, soit environ 14 $ de dépassement au tarif de 27,50 $ le million. La question se pose alors de passer sur un modèle de langage en mode Batch : à 2 centimes l'article-langue, 120 traductions coûteraient environ 2,40 $ (estimation), mais avec le risque de reformulation évoqué plus haut. C'est le profil où mixer les deux moteurs a du sens : DeepL pour les langues européennes, Claude pour les contenus à fort enjeu de ton.</p>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Estimer ton volume</div>
<h3>Compte tes caractères avant de choisir un plan</h3>
<p>Multiplie le nombre d'articles par mois par 12 500 caractères (article de 2 000 mots) puis par le nombre de langues. Si le résultat dépasse 1 million, prévois un moteur alternatif pour l'excédent.</p>
<div class="cta-trial-actions">
<a href="https://www.deepl.com/pro-api" class="cta-trial-button" target="_blank" rel="noopener sponsored">Voir les plans API DeepL →</a>
<span class="cta-trial-note">Tarifs à vérifier sur le site officiel</span>
</div>
</div>

<p>Une remarque sur les sources de ces tarifs. Les pages de comparaison consultées donnent des chiffres qui ne concordent pas toujours entre elles, en particulier sur la structure exacte de l'ancienne offre API Pro (un prix par million de caractères d'un côté, un abonnement plus un tarif au million de l'autre). J'ai retenu les chiffres qui recoupent le plus de sources, et je te conseille de vérifier la page officielle avant de souscrire.</p>

<hr class="sep"/>

<h2 id="seo">Google pénalise-t-il les articles traduits par une machine ?</h2>

<p>C'est la question qui bloque la plupart des projets. La réponse a bougé : la traduction automatique n'est plus considérée comme du spam par principe. Plusieurs analyses françaises constatent que Google a retiré d'anciennes consignes qui bloquaient les traductions automatiques et mis à jour ses guides multilingues. Le critère n'est plus de savoir si une machine a produit la page, mais si la page est utile, pertinente et adaptée à son public.</p>

<div class="pullquote">"La vraie question n'est plus : cette page a-t-elle été traduite par une machine ? Mais : cette page est-elle réellement utile et adaptée à son public ?"</div>

<p>Cette évolution ne donne pas un permis de tout traduire. Google continue de sanctionner les pratiques dont le but principal est de manipuler les résultats, quelle que soit la méthode de production. Traduire en masse des centaines de pages sans relecture pour occuper du terrain relève de cette catégorie. Traduire tes vingt articles les plus lus, les relire, les relier à leurs originaux avec les balises hreflang et les publier en brouillon d'abord, c'est le contraire.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Synthèse de plusieurs analyses SEO francophones</strong> · traduction automatique et référencement</div>
</div>
<div class="reddit-body">Les analyses consultées convergent : la traduction par IA n'est pas automatiquement du spam, mais le contenu généré à grande échelle sans valeur ajoutée reste sanctionné. L'intention compte : une traduction qui enrichit l'expérience de l'utilisateur est tolérée, une traduction produite en masse pour manipuler le classement ne l'est pas.</div>
</div>

<p>Trois règles pratiques découlent de ce cadre. Premièrement, ne traduis pas tout : commence par les articles qui génèrent déjà du trafic ou des conversions. Deuxièmement, relis toujours le titre, la description et l'introduction, qui pèsent le plus dans la perception d'un lecteur natif et dans les extraits de résultats. Troisièmement, vérifie que chaque version pointe vers ses équivalents avec des balises hreflang, faute de quoi Google peut prendre ta version anglaise pour un doublon de la française.</p>

<p>Ce point n'a pas été vérifié dans les sources consultées pour cet article : le détail technique de la configuration hreflang selon ton CMS. Polylang et les extensions similaires ajoutent normalement ces balises automatiquement dès que les traductions sont liées, mais teste-le en inspectant le code source d'une page traduite avant de compter dessus.</p>

<hr class="sep"/>

<h2 id="limites">Ce que ce système ne fera jamais à ta place</h2>

<p>Un article honnête doit dire ce qui ne marche pas, pas seulement ce qui marche.</p>

<p>Le scénario ne relit pas. Un moteur de traduction produit un texte grammaticalement correct qui peut, sur un terme métier ou une tournure idiomatique, dire autre chose que l'original. Pour du contenu juridique, médical ou financier, les comparatifs consultés recommandent de ne jamais s'en remettre à la traduction automatique seule. Pour un blog d'outils, le risque est moins grave, mais un contresens sur un prix ou une fonctionnalité reste un contresens.</p>

<p>Il ne localise pas. Traduire "en France" par "in France" est facile. Adapter les exemples, les devises, les références culturelles ou les réglementations au marché visé est un travail éditorial. Un article qui parle de TVA française ou de statut d'auto-entrepreneur, traduit tel quel pour un lecteur allemand, sera exact mot pour mot et inutile dans le fond.</p>

<p>Il ne gère pas les médias. Les images qui contiennent du texte, les captures d'écran d'interfaces en français, les vidéos sous-titrées restent en français. Le scénario traduit le texte du corps de l'article, pas ce que ton lecteur voit à l'écran.</p>

<p>Il ne décide pas quoi traduire. Aucun outil ne sait quels articles méritent l'effort. Ce choix se fait avec tes statistiques de trafic, tes pages qui convertissent et tes marchés cibles.</p>

<div class="redflag-box">
<strong>Red flags avant de lancer en production</strong>
<ul>
<li>❌ <strong>Publier sans passer par un brouillon :</strong> une seule phrase absurde en tête d'article suffit à discréditer tout le site auprès d'un lecteur natif.</li>
<li>❌ <strong>Oublier la liaison des versions :</strong> sans l'appel qui relie les traductions, chaque langue devient un article orphelin et le sélecteur de langue ne fonctionne pas.</li>
<li>❌ <strong>Traduire des chiffres et des prix sans les vérifier :</strong> un prix en euros laissé tel quel dans une version destinée au marché américain trompe le lecteur.</li>
<li>❌ <strong>Lancer le scénario sur tout l'historique d'un coup :</strong> teste sur trois articles, mesure les credits consommés, puis élargis.</li>
</ul>
</div>

<p>Pour garder un point de contrôle humain sur ce type de pipeline, la logique décrite dans <a href="/blog/make-ai-agents-autonomie-risques-2026/">l'article sur l'autonomie et les risques des agents Make</a> s'applique telle quelle : plus tu confies d'étapes à une automatisation, plus le point de validation final doit rester explicite.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui devrait automatiser sa traduction ?</h2>

<p>Le duo Make + DeepL coûte entre zéro et une trentaine de dollars par mois selon ton volume, contre plusieurs heures de travail humain par article traduit. La condition : accepter de relire chaque brouillon, et de ne jamais publier en direct.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr>
<td>Blog qui démarre, 4 articles par mois</td>
<td>Make Free + enveloppe d'essai DeepL Developer</td>
<td>Environ 60 credits par mois et dix mois de couverture avec 1 million de caractères, pour un coût nul</td>
</tr>
<tr>
<td>Blog régulier, 12 articles par mois en 3 langues</td>
<td>Make Core (9 $) + DeepL Growth (26 $)</td>
<td>Environ 450 000 caractères par mois, dans le quota du forfait, coût mensuel fixe et prévisible</td>
</tr>
<tr>
<td>Média à fort volume, 30 articles en 4 langues</td>
<td>Make Core ou Pro + DeepL Growth + Claude en Batch pour l'excédent</td>
<td>Le volume dépasse le forfait DeepL ; un second moteur à 2 centimes l'article absorbe le surplus</td>
</tr>
<tr>
<td>Contenu à fort enjeu de ton (pages de vente, accroches)</td>
<td>Claude avec consignes strictes et relecture humaine</td>
<td>Un modèle de langage adapte le ton mieux qu'un moteur de traduction pur</td>
</tr>
<tr>
<td>Contenu juridique, médical ou financier</td>
<td>Traducteur humain, moteur automatique en simple pré-traduction</td>
<td>Une erreur de terme a des conséquences réelles ; la relecture seule ne suffit pas toujours</td>
</tr>
</tbody>
</table>

<hr class="sep"/>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/automatiser-meta-descriptions-writesonic-make/">Automatiser les meta descriptions avec Writesonic et Make</a> — Un autre scénario Make qui traite un lot de pages SEO d'un seul coup.</li>
<li><a href="/blog/automatiser-livre-blanc-b2b-make-2026/">Automatiser la création d'un livre blanc B2B avec Make (2026)</a> — Même logique de chaîne de production éditoriale pilotée par Make.</li>
<li><a href="/blog/n8n-vs-zapier-vs-make-guide-complet-2026/">n8n vs Zapier vs Make : le guide pour choisir en 2026</a> — Si tu hésites encore sur la plateforme d'automatisation.</li>
<li><a href="/blog/automatiser-community-management-make-2026/">Automatiser son community management avec Make (2026)</a> — Diffuser ensuite tes versions traduites sur les réseaux de chaque marché.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — Pourquoi garder une validation humaine sur les pipelines automatisés.</li>
</ul>

</div></div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Make peut-il traduire un article WordPress automatiquement ?</h3>
<p>Oui. Make propose un module DeepL qui traduit un texte vers une langue cible et un modèle de scénario public qui traduit des articles WordPress. Le scénario détecte la publication, traduit, crée le brouillon dans la langue cible et peut te notifier.</p>
</div>

<div class="faq-item">
<h3>DeepL est-il encore gratuit via l'API en 2026 ?</h3>
<p>Plus pour les nouveaux comptes. Depuis juillet 2026, les offres API Free (500 000 caractères par mois) et API Pro ne peuvent plus être achetées ; les nouveaux clients sont dirigés vers Developer (1 million de caractères en enveloppe unique) ou Growth (26 $ par mois, 12 millions de caractères par an).</p>
</div>

<div class="faq-item">
<h3>Combien coûte la traduction d'un article de 2 000 mots ?</h3>
<p>Environ 12 500 caractères. Avec un modèle de type Claude Haiku, l'ordre de grandeur est de 2 centimes de dollar par langue (estimation à partir des tarifs de septembre 2026). Avec DeepL, l'article est inclus dans le forfait mensuel, ou coûte environ 0,34 $ au tarif de dépassement.</p>
</div>

<div class="faq-item">
<h3>DeepL ou Claude pour traduire du français vers l'anglais ?</h3>
<p>DeepL est plus fluide et plus prévisible sur les langues européennes d'après les benchmarks tiers cités. Un modèle de langage comme Claude est plus souple pour adapter un ton marketing, mais peut reformuler si la consigne n'est pas stricte. Beaucoup de projets utilisent DeepL par défaut et Claude pour les pages à fort enjeu.</p>
</div>

<div class="faq-item">
<h3>Google pénalise-t-il un article traduit automatiquement ?</h3>
<p>Pas par principe. Les analyses consultées indiquent que la traduction automatique n'est plus traitée comme du spam si le contenu est utile et adapté à son public. La production en masse sans valeur ajoutée reste risquée. Relis, relie les versions avec hreflang et commence par tes articles les plus lus.</p>
</div>

<div class="faq-item">
<h3>Comment éviter que les noms d'outils soient traduits ?</h3>
<p>Avec DeepL, crée un glossaire où chaque nom est associé à lui-même et précise la langue source dans le module Make. Avec Claude, ajoute au prompt la liste des termes à ne pas traduire et la consigne de laisser intacts le code et les balises HTML, puis teste sur quelques articles.</p>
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
      "name": "Make peut-il traduire un article WordPress automatiquement ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Make propose un module DeepL qui traduit un texte vers une langue cible et un modèle de scénario public qui traduit des articles WordPress. Le scénario détecte la publication, traduit, crée le brouillon dans la langue cible et peut te notifier."
      }
    },
    {
      "@type": "Question",
      "name": "DeepL est-il encore gratuit via l'API en 2026 ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Plus pour les nouveaux comptes. Depuis juillet 2026, les offres API Free (500 000 caractères par mois) et API Pro ne peuvent plus être achetées ; les nouveaux clients sont dirigés vers Developer (1 million de caractères en enveloppe unique) ou Growth (26 $ par mois, 12 millions de caractères par an)."
      }
    },
    {
      "@type": "Question",
      "name": "Combien coûte la traduction d'un article de 2 000 mots ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Environ 12 500 caractères. Avec un modèle de type Claude Haiku, l'ordre de grandeur est de 2 centimes de dollar par langue (estimation à partir des tarifs de septembre 2026). Avec DeepL, l'article est inclus dans le forfait mensuel, ou coûte environ 0,34 $ au tarif de dépassement."
      }
    },
    {
      "@type": "Question",
      "name": "DeepL ou Claude pour traduire du français vers l'anglais ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "DeepL est plus fluide et plus prévisible sur les langues européennes d'après les benchmarks tiers cités. Un modèle de langage comme Claude est plus souple pour adapter un ton marketing, mais peut reformuler si la consigne n'est pas stricte. Beaucoup de projets utilisent DeepL par défaut et Claude pour les pages à fort enjeu."
      }
    },
    {
      "@type": "Question",
      "name": "Google pénalise-t-il un article traduit automatiquement ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Pas par principe. Les analyses consultées indiquent que la traduction automatique n'est plus traitée comme du spam si le contenu est utile et adapté à son public. La production en masse sans valeur ajoutée reste risquée. Relis, relie les versions avec hreflang et commence par tes articles les plus lus."
      }
    },
    {
      "@type": "Question",
      "name": "Comment éviter que les noms d'outils soient traduits ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Avec DeepL, crée un glossaire où chaque nom est associé à lui-même et précise la langue source dans le module Make. Avec Claude, ajoute au prompt la liste des termes à ne pas traduire et la consigne de laisser intacts le code et les balises HTML, puis teste sur quelques articles."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make orchestre la traduction (détection, brouillon, liaison, alerte) et DeepL ou Claude la produisent, pour 0 à 35 $ par mois selon le volume. Relis chaque brouillon, protège les noms de marques avec un glossaire, relie les versions et commence par tes articles les plus lus.</p>
</div>
</footer>

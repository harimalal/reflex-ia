---
title: "Automatiser sa newsletter avec Make (2026)"
sujet: "Newsletter automatisée IA"
description: "Automatiser sa newsletter avec Make : pipeline complet, pricing réel Make/Beehiiv/Mailchimp 2026, piège crédits RSS et verdict par profil."
permalink: automatiser-newsletter-make-2026
date: 2026-09-26
format: "article"
usage: "Automatisation & agents"
outils: ["Make", "Beehiiv"]
categorie: "Automatisation"
tags: [make, beehiiv, newsletter, automatisation ia, rss, mailchimp, kit convertkit, email marketing]
readingTime: "17 min"
charte: rich
accent: "#EA580C"
kicker: "AUTOMATISATIONS · SEPTEMBRE 2026"
standfirst: "8 heures par mois pour rédiger, mettre en forme et envoyer une newsletter hebdo — et la première chose sacrifiée quand la semaine déborde. Voici le pipeline Make qui automatise la collecte et le brouillon sans jamais envoyer sans relecture humaine, ce que ça coûte vraiment sur Beehiiv, Mailchimp ou Kit selon la taille de la liste, et le piège RSS qui fait exploser la conso de crédits en silence."
keywords: [automatiser newsletter make, make.com newsletter ia, beehiiv make integration, pipeline newsletter ia 2026, automatiser rédaction newsletter, rss make credits, mailchimp automation 2026]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Huit heures par mois. C'est le temps qu'un créateur solo ou une petite équipe marketing passe en moyenne à produire une newsletter hebdomadaire : trier les liens de la semaine, écrire l'accroche, mettre en forme dans l'éditeur, relire, programmer l'envoi. Et c'est précisément la tâche qui saute en premier quand l'agenda déborde — parce que contrairement à une deadline client, personne ne réclame la newsletter du mardi si elle sort le jeudi, ou pas du tout.</p>

<p>Le résultat est prévisible : des newsletters qui sortent une semaine sur deux au lieu d'une par semaine, une audience qui se désengage faute de régularité, et un cercle vicieux où moins on envoie, moins on a envie de s'y remettre. La solution la plus citée en 2026 — brancher ChatGPT ou Claude sur Make pour automatiser la rédaction — fonctionne, mais la plupart des tutoriels rapides s'arrêtent à "l'IA écrit, Make envoie" sans jamais aborder la question qui décide si le pipeline tient sur la durée : où atterrit cette newsletter, et à quel prix, une fois la liste passée de 500 à 5 000 abonnés.</p>

<p>C'est tout l'objet de cet article : un pipeline Make qui collecte, rédige un brouillon avec l'IA, le fait relire par un humain avant tout envoi, puis pousse la version validée vers Beehiiv ou Mailchimp. Avec le vrai prix de chaque plateforme selon la taille de liste (les paliers cachés de Beehiiv, l'automatisation verrouillée derrière le plan Standard chez Mailchimp), un piège technique documenté sur le module RSS de Make qui fait grimper la consommation de crédits sans prévenir, et un verdict clair selon le volume et le budget.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> le pipeline Make complet (collecte RSS/liens → brouillon IA → relecture humaine → envoi), un tool-card Make et un tool-card Beehiiv avec pricing réel 2026, une comparaison Beehiiv vs Mailchimp vs Kit sur l'automatisation et les coûts cachés, le piège RSS documenté sur le forum Make Community, une règle de sécurité anti-hallucination avant tout envoi automatique, et un verdict par profil et par taille de liste.
</div>

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
<li><a href="#make">Make : l'orchestrateur qui collecte et rédige le brouillon</a></li>
<li><a href="#beehiiv">Beehiiv : la plateforme d'envoi qui garde son propre module Make</a></li>
<li><a href="#pipeline">Le pipeline complet : de la collecte à l'envoi validé</a></li>
<li><a href="#piege-rss">Le piège RSS qui fait grimper les crédits sans prévenir</a></li>
<li><a href="#garde-fous">Pourquoi ne jamais envoyer une newsletter IA sans relecture</a></li>
<li><a href="#comparatif">Beehiiv vs Mailchimp vs Kit : l'automatisation vraiment comparée</a></li>
<li><a href="#cout-reel">Ce que ça coûte vraiment selon la taille de la liste</a></li>
<li><a href="#verdict">Verdict : qui a vraiment besoin de ce pipeline ?</a></li>
</ol>
</div>

<div class="needs-framework" id="criteres">
<h3>5 critères pour juger un pipeline de newsletter automatisée vraiment tenable</h3>
<ul>
<li><span class="need-number">1</span> <span><strong>Un point de validation humaine avant l'envoi :</strong> l'IA rédige un brouillon, jamais l'email final envoyé sans relecture — le risque d'hallucination sur un lien ou un chiffre cité reste réel en 2026.</span></li>
<li><span class="need-number">2</span> <span><strong>Un coût qui suit la taille réelle de la liste, pas un forfait qui explose au premier palier d'abonnés :</strong> 800 et 8 000 abonnés n'ont pas le même budget optimal, ni la même plateforme recommandée.</span></li>
<li><span class="need-number">3</span> <span><strong>Une automatisation qui va au-delà du simple envoi programmé :</strong> segmentation par comportement, séquences de bienvenue, déclencheurs sur l'engagement — pas seulement "publier un brouillon à heure fixe".</span></li>
<li><span class="need-number">4</span> <span><strong>Une consommation de crédits Make sous contrôle :</strong> un scénario mal conçu sur un flux RSS peut multiplier les opérations facturées sans que ça saute aux yeux avant la facture.</span></li>
<li><span class="need-number">5</span> <span><strong>Une plateforme d'arrivée qui correspond au modèle économique visé :</strong> monétiser une liste (abonnements payants) et informer une liste existante gratuitement n'appellent pas le même outil.</span></li>
</ul>
</div>

<hr class="sep"/>

<h2 id="make">Make : l'orchestrateur qui collecte et rédige le brouillon</h2>

<p>Make n'envoie pas de newsletter — ce n'est pas sa fonction. Son rôle est en amont : collecter automatiquement la matière première (articles de blog publiés dans la semaine, liens partagés dans un canal Slack, posts RSS d'une liste de sources suivies), les transmettre à un modèle IA généraliste avec une consigne de rédaction précise, produire un brouillon structuré, puis le déposer quelque part pour validation avant tout envoi. C'est l'assemblage le plus flexible et le moins cher du marché pour ce cas d'usage — à condition de comprendre où il peut dérailler, notamment sur la consommation de crédits d'un module RSS mal calibré (voir plus bas).</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6D00CC;">M</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make</div>
<div class="tool-card-type">Automatisation no-code — collecte multi-source, rédaction IA, dépôt pour relecture</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2 (270+ avis)</span></div>
</div>

<p>Le scénario type surveille une ou plusieurs sources (module RSS sur les flux suivis, Watch Messages sur un canal Slack de veille, ou simplement les nouveaux articles publiés sur le blog de l'entreprise), agrège le tout sur une fenêtre de 7 jours, puis envoie l'ensemble à un module OpenAI ou Claude avec un prompt qui définit le ton, la structure (accroche, 3 à 5 liens commentés, un appel à l'action) et la longueur cible. Le brouillon généré est écrit dans un document Google Docs ou une page Notion partagée — jamais envoyé directement — pour qu'un humain le relise, corrige et valide avant de déclencher la suite du scénario vers la plateforme d'envoi.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 270+ avis, note cohérente avec l'ensemble des articles Make déjà publiés sur ce blog. Le point récurrent salué pour ce cas d'usage précis : la richesse du module RSS natif et la facilité à agréger plusieurs sources dans un seul scénario. Le reproche qui revient le plus souvent, documenté plus bas : la consommation de crédits liée aux flux RSS très actifs, moins prévisible qu'un déclencheur simple.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Module RSS natif capable d'agréger plusieurs flux dans un seul scénario, sans code</li>
<li><span class="pro-dot"></span>Choix libre du modèle IA (OpenAI, Claude ou un modèle open source via API) selon le budget et la langue</li>
<li><span class="pro-dot"></span>Connecteurs officiels vers les principales plateformes d'envoi (Beehiiv, Mailchimp, Kit) sans passer par un webhook générique</li>
<li><span class="pro-dot"></span>Dépôt du brouillon dans Google Docs ou Notion pour une relecture humaine avant tout envoi</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Aucune rédaction de qualité prête à l'emploi — le prompt et la structure éditoriale sont à écrire et affiner soi-même</li>
<li><span class="con-dot"></span>Consommation de crédits proportionnelle au nombre d'éléments RSS traités, pas seulement au nombre d'exécutions du scénario</li>
<li><span class="con-dot"></span>Aucune fonction de test A/B ou de segmentation d'audience native — cette partie reste à la charge de la plateforme d'envoi</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Make ne remplace pas une plateforme d'envoi de newsletter — il remplace les 4 à 6 heures de collecte et de premier jet en amont, et laisse la relecture, l'envoi et la monétisation à un outil dédié comme Beehiiv ou Mailchimp.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Make disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0€<span>/mois</span></div>
<div class="pricing-plan-note">1 000 crédits/mois, 2 scénarios actifs — suffisant pour tester le pipeline sur une newsletter hebdo à faible volume de sources</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois, scénarios illimités, planification à la minute près — confortable pour une newsletter hebdo avec 5 à 10 sources RSS suivies</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">18,82€<span>/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois + exécution prioritaire et recherche full-text dans les logs, utile pour déboguer un scénario RSS qui consomme plus que prévu</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent, sans carte bancaire requise</h3>
<p>Le plan Free (1 000 crédits/mois, 2 scénarios actifs) suffit pour construire et tester le pipeline de collecte et de brouillon décrit plus bas, avant de passer au plan Core si le nombre de sources RSS suivies grimpe.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com/en/register" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="beehiiv">Beehiiv : la plateforme d'envoi qui garde son propre module Make</h2>

<p>Détail rare et qui vaut d'être signalé : l'intégration Make de Beehiiv n'est pas un connecteur générique construit par un tiers via webhook, elle est développée et maintenue directement par l'équipe Beehiiv elle-même. Ce choix — peu d'éditeurs SaaS investissent dans le maintien de leur propre app Make plutôt que de renvoyer vers Zapier — se traduit par une couverture plus complète : gestion des abonnés, publications, posts, segments, automatisations, champs personnalisés, tags, envois ponctuels ("email blasts") et programme de parrainage, le tout accessible en modules natifs Make.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FFCE00;">B</div>
<div class="tool-card-meta">
<div class="tool-card-name">Beehiiv</div>
<div class="tool-card-type">Plateforme newsletter — envoi, monétisation, growth tools, intégration Make maintenue par l'éditeur</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,5/5</div><span class="tool-score-label">G2 (40 avis)</span></div>
</div>

<p>Contrairement à Mailchimp qui traite chaque envoi comme une "campagne" email isolée, Beehiiv traite chaque numéro de newsletter comme un "post" : publié sur une page web dédiée en plus d'être envoyé par email, avec référencement propre et partage social natif. Ce détail change la façon de construire le scénario Make : le module ne se contente pas de déclencher un envoi, il crée d'abord un post (brouillon), avant une étape de publication/programmation distincte — un mécanisme documenté dans le guide officiel de connexion Make publié par l'équipe Beehiiv elle-même.</p>

<div class="tool-examples">Documentation : <a href="https://blog.beehiiv.com/p/connecting-make-beehiiv-guide" target="_blank" rel="noopener">guide officiel Beehiiv × Make</a> · <a href="https://developers.beehiiv.com/welcome/no-code-integrations" target="_blank" rel="noopener">intégrations no-code Beehiiv</a></div>

<div class="ratings-block">
<p>G2 : 4,5/5, mais sur un échantillon réduit de 40 avis — à interpréter avec prudence plutôt que comme une note aussi représentative qu'un outil avec des milliers de retours. Une moyenne combinée G2/TrustRadius/Product Hunt situe plutôt Beehiiv autour de 4,3/5. Les avis saluent de façon récurrente l'interface et les outils de monétisation (0% de commission sur les abonnements payants, hors frais Stripe), avec une réserve qui revient : le prix grimpe vite une fois passés certains paliers d'abonnés.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Intégration Make maintenue directement par l'éditeur, plus complète qu'un connecteur générique</li>
<li><span class="pro-dot"></span>0% de commission sur les revenus d'abonnements payants et de produits digitaux (hors frais Stripe)</li>
<li><span class="pro-dot"></span>Plan gratuit permanent jusqu'à 2 500 abonnés, envois illimités, sans limite de temps</li>
<li><span class="pro-dot"></span>Chaque numéro publié aussi comme page web — un bénéfice SEO que Mailchimp n'offre pas nativement</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Tarification par palier d'abonnés (2 500 / 5 000 / 10 000 / 25 000 / 50 000 / 75 000 / 100 000) : une liste de 50 000 abonnés paie environ 5 fois le prix affiché de base</li>
<li><span class="con-dot"></span>Automatisations avancées et analytics poussés réservés au plan Scale (à partir de 43$/mois), pas au plan gratuit</li>
<li><span class="con-dot"></span>Échantillon d'avis G2 encore modeste comparé aux poids lourds du secteur (Mailchimp cumule 12 900+ avis G2)</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong> Beehiiv reste le choix le plus cohérent pour qui veut un jour monétiser sa liste (abonnements payants, sponsoring) — l'intégration Make native et soignée par l'éditeur en fait aussi la plateforme la plus simple à connecter au pipeline décrit ici, à condition d'anticiper le saut de prix au palier d'abonnés suivant.</div>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Beehiiv disponibles (2026)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Launch</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">Jusqu'à 2 500 abonnés, envois illimités, outils newsletter/site/podcast de base inclus</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Recommandé</div>
<div class="pricing-plan-name">Scale</div>
<div class="pricing-plan-price">43$<span>/mois (annuel)</span></div>
<div class="pricing-plan-note">49$/mois en facturation mensuelle — automatisations avancées et analytics poussés, prix qui grimpe par palier d'abonnés au-delà de 2 500</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Max</div>
<div class="pricing-plan-price">96$<span>/mois (annuel)</span></div>
<div class="pricing-plan-note">109$/mois en facturation mensuelle — retrait du branding Beehiiv, support prioritaire, formation NewsletterXP incluse</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Beehiiv</div>
<h3>Plan gratuit permanent jusqu'à 2 500 abonnés</h3>
<p>Aucune carte bancaire requise pour démarrer sur le plan Launch : envois illimités, site de publication inclus, largement suffisant pour tester le pipeline Make avant de basculer sur Scale si la liste dépasse 2 500 abonnés ou si les automatisations avancées deviennent nécessaires.</p>
<div class="cta-trial-actions">
<a href="https://www.beehiiv.com/pricing" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Beehiiv gratuitement →</a>
<span class="cta-trial-note">Sans engagement · upgrade possible à tout moment</span>
</div>
</div>

<hr class="sep"/>

<h2 id="pipeline">Le pipeline complet : de la collecte à l'envoi validé</h2>

<p>Un scénario qui se contente de "coller un résumé RSS dans un email" produit une newsletter fade, sans voix propre ni tri éditorial. Le montage qui tient en production sur la durée compte quatre briques, avec un point de passage humain obligatoire avant l'envoi.</p>

<figure class="workflow-figure">
<div class="wf-label">Pipeline newsletter automatisée : les 4 briques, avec validation humaine avant envoi</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="900" height="260" fill="#FAFAF8"/>
<g font-family="system-ui, sans-serif">
<rect x="20" y="90" width="190" height="80" rx="10" fill="#EA580C" opacity="0.12" stroke="#EA580C" stroke-width="1.5"/>
<text x="115" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#EA580C">Collecte</text>
<text x="115" y="135" text-anchor="middle" font-size="11" fill="#555">RSS, blog,</text>
<text x="115" y="150" text-anchor="middle" font-size="11" fill="#555">Slack veille</text>

<rect x="240" y="90" width="190" height="80" rx="10" fill="#EA580C" opacity="0.12" stroke="#EA580C" stroke-width="1.5"/>
<text x="335" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#EA580C">Brouillon IA</text>
<text x="335" y="135" text-anchor="middle" font-size="11" fill="#555">tri + rédaction</text>
<text x="335" y="150" text-anchor="middle" font-size="11" fill="#555">via OpenAI/Claude</text>

<rect x="460" y="90" width="190" height="80" rx="10" fill="#EA580C" opacity="0.12" stroke="#EA580C" stroke-width="1.5"/>
<text x="555" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#EA580C">Relecture humaine</text>
<text x="555" y="135" text-anchor="middle" font-size="11" fill="#555">Google Docs</text>
<text x="555" y="150" text-anchor="middle" font-size="11" fill="#555">ou Notion</text>

<rect x="680" y="90" width="190" height="80" rx="10" fill="#EA580C" opacity="0.12" stroke="#EA580C" stroke-width="1.5"/>
<text x="775" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="#EA580C">Envoi validé</text>
<text x="775" y="135" text-anchor="middle" font-size="11" fill="#555">Beehiiv ou</text>
<text x="775" y="150" text-anchor="middle" font-size="11" fill="#555">Mailchimp</text>

<line x1="210" y1="130" x2="240" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="430" y1="130" x2="460" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
<line x1="650" y1="130" x2="680" y2="130" stroke="#999" stroke-width="2" marker-end="url(#arrow)"/>
</g>
<defs>
<marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#999"/></marker>
</defs>
</svg>
<figcaption>Données : documentation modules Make (RSS, OpenAI/Claude, Google Docs, Beehiiv/Mailchimp), guide officiel Beehiiv × Make, recherche croisée, septembre 2026.</figcaption>
</figure>

<h3>Étape 1 — Collecte : agréger les sources sur une fenêtre de 7 jours</h3>

<p>Le module "Watch RSS Feed Items" de Make surveille une liste de flux (le blog de l'entreprise, une sélection de sources sectorielles, un flux Product Hunt filtré) et écrit chaque nouvel item dans une feuille Google Sheets temporaire, avec titre, lien et résumé. Un second déclencheur peut ajouter les liens partagés manuellement dans un canal Slack dédié à la veille, pour ne pas dépendre uniquement du RSS.</p>

<h3>Étape 2 — Brouillon IA : trier, hiérarchiser et rédiger en un seul appel</h3>

<p>Une fois la semaine écoulée, un scénario planifié récupère l'ensemble des lignes collectées et les envoie à un module OpenAI ou Claude avec un prompt qui définit trois choses : le nombre de liens à retenir (3 à 5, pas plus, pour éviter la newsletter fourre-tout), le ton éditorial (défini une fois avec 2-3 exemples de newsletters passées en few-shot), et la structure de sortie (accroche, liens commentés, un appel à l'action final). Le résultat est écrit directement dans un document Google Docs partagé, jamais envoyé à ce stade.</p>

<h3>Étape 3 — Relecture humaine : le point de passage qui ne saute jamais</h3>

<p>Un email ou une notification Slack prévient la personne responsable qu'un brouillon est prêt à relire. Cette étape n'est pas un vestige de prudence excessive : plusieurs guides indépendants sur l'automatisation de newsletters avec l'IA convergent sur la même recommandation — ne jamais envoyer un contenu généré automatiquement sans relecture, demander explicitement au modèle de citer ses sources et de signaler ce qui reste incertain, et prévoir une relecture rapide avant chaque envoi. Le risque documenté n'est pas seulement stylistique : un lien mal attribué ou un chiffre halluciné dans une newsletter envoyée à plusieurs milliers d'abonnés est nettement plus coûteux à corriger qu'un brouillon interne.</p>

<h3>Étape 4 — Envoi validé : de Google Docs vers la plateforme choisie</h3>

<p>Une fois le brouillon validé (avec ou sans modifications), un déclencheur manuel dans le document ou un simple message Slack ("go") relance le scénario Make, qui pousse le contenu final vers Beehiiv (création d'un post brouillon, puis programmation) ou vers Mailchimp (création d'une campagne). La bascule reste pilotée par un humain à chaque envoi — jamais automatique de bout en bout.</p>

<div class="pullquote">
"Le brouillon IA fait gagner 4 à 6 heures par semaine. La relecture de 10 à 15 minutes qui reste n'est pas un vestige de prudence excessive — c'est la seule chose qui empêche un lien mal attribué ou un chiffre halluciné de partir à plusieurs milliers d'abonnés."
</div>

<div class="gem-box">
<strong>La pépite :</strong> demande systématiquement au modèle un encart "sources et niveau de confiance" en fin de brouillon (quelles affirmations viennent d'un lien vérifié, lesquelles sont une reformulation à vérifier). Cet encart ne part jamais dans l'email final — il sert uniquement à accélérer la relecture humaine en pointant les 2-3 phrases qui méritent une vérification avant envoi.
</div>

<hr class="sep"/>

<h2 id="piege-rss">Le piège RSS qui fait grimper les crédits sans prévenir</h2>

<p>C'est le point technique le plus souvent absent des tutoriels rapides "ChatGPT + Make pour newsletter", et pourtant documenté noir sur blanc sur le forum officiel Make Community : le module RSS ne facture pas une opération par exécution de scénario, mais une opération par élément récupéré dans le flux. Un flux RSS très actif (plusieurs dizaines d'articles publiés dans la journée sur un site d'actualité, par exemple) peut donc multiplier silencieusement le nombre d'opérations consommées à chaque cycle de vérification, sans que rien dans l'interface n'alerte avant la notification de seuil de crédits à 75% puis 90% du forfait mensuel.</p>

<p>Un second problème documenté sur le même forum, cette fois côté fiabilité : plusieurs utilisateurs rapportent des erreurs "403 Forbidden" lors de la récupération de certains flux RSS avec le module Make, alors que le même flux fonctionne sans problème avec Zapier — signe que le comportement du module RSS de Make n'est pas strictement identique face à toutes les configurations de serveur, et qu'il vaut mieux tester chaque flux individuellement avant de bâtir un pipeline dessus plutôt que de supposer qu'un flux qui marche ailleurs marchera aussi ici.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Ajouter un flux RSS à très haut volume sans limiter le nombre d'éléments récupérés par cycle :</strong> chaque item compte comme une opération facturée — un filtre sur la date ou un plafond explicite évite la surprise en fin de mois.</li>
<li>❌ <strong>Ignorer les notifications de seuil de crédits à 75% et 90% :</strong> elles signalent souvent un flux RSS mal calibré avant que le scénario ne s'arrête net faute de crédits.</li>
<li>❌ <strong>Supposer qu'un flux RSS qui fonctionne sur un autre outil fonctionnera identiquement sur Make :</strong> l'erreur 403 documentée sur le forum Make Community montre que ce n'est pas toujours le cas — tester chaque flux avant de construire le scénario complet dessus.</li>
<li>❌ <strong>Laisser le scénario envoyer directement sans étape de relecture :</strong> le gain de temps de l'automatisation ne vaut rien si une newsletter part avec une erreur factuelle vers toute la liste.</li>
</ul>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Fil Make Community — opérations RSS qui se multiplient</strong> · community.make.com, identifié en recherche croisée, 2026</div>
</div>
<div class="reddit-body">Sur le forum officiel Make Community, un fil intitulé "RSS Feeds - Operations are multiplying" documente le comportement à l'origine de ce piège : chaque élément retourné par un flux RSS consomme sa propre opération, ce qui peut faire grimper très vite la consommation de crédits sur un flux actif — un détail que la documentation générale du module ne met pas suffisamment en avant.</div>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Fil Make Community — erreur 403 sur certains flux RSS</strong> · community.make.com, identifié en recherche croisée, 2026</div>
</div>
<div class="reddit-body">Un autre fil, "RSS Module – 403 Forbidden Error When Retrieving Feed (Works Fine in Zapier)", rapporte qu'un flux RSS parfaitement fonctionnel sur Zapier peut renvoyer une erreur d'accès refusé sur le module équivalent de Make — recommandation de la communauté : tester systématiquement chaque flux avant de construire un scénario complet dessus, plutôt que de supposer une compatibilité universelle.</div>
</div>

<hr class="sep"/>

<h2 id="garde-fous">Pourquoi ne jamais envoyer une newsletter IA sans relecture</h2>

<p>Ce n'est pas une précaution théorique. Plusieurs guides indépendants publiés en 2026 sur l'automatisation de newsletters avec l'IA insistent sur le même point, avec la même formulation en substance : ne jamais laisser un scénario envoyer automatiquement le contenu généré, toujours demander au modèle de citer ses sources et de signaler explicitement ce qui reste incertain, et prévoir une relecture rapide avant chaque envoi — pas occasionnellement, systématiquement.</p>

<p>La raison tient à la nature même des modèles de langage généralistes utilisés dans ce pipeline (OpenAI, Claude) : ils excellent à résumer et reformuler un contenu qu'on leur fournit, mais restent capables d'inventer un détail plausible quand une information manque dans les sources collectées — un lien mal attribué à la mauvaise source, un chiffre approximatif présenté comme précis, une citation reformulée qui déforme légèrement le propos d'origine. Sur un brouillon interne relu par son auteur, l'erreur se corrige en quelques secondes. Envoyée telle quelle à une liste de plusieurs milliers d'abonnés, elle devient un problème de crédibilité qui dépasse largement le temps gagné par l'automatisation.</p>

<p>Ce H2 rejoint directement l'étape 3 du pipeline décrit plus haut : la relecture humaine n'est pas une case à cocher, c'est la brique qui rend le reste du pipeline défendable. Sans elle, "automatiser sa newsletter avec l'IA" devient un pari sur la fiabilité totale d'un modèle de langage — un pari qu'aucun guide sérieux consulté pour cet article ne recommande de prendre.</p>

<hr class="sep"/>

<h2 id="comparatif">Beehiiv vs Mailchimp vs Kit : l'automatisation vraiment comparée</h2>

<p>Trois plateformes reviennent systématiquement dans le choix de destination d'un pipeline Make pour newsletter, avec des logiques d'automatisation et de coût très différentes une fois qu'on dépasse le plan gratuit.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Beehiiv</th><th>Mailchimp</th><th>Kit (ex-ConvertKit)</th></tr></thead>
<tbody>
<tr><td>Modèle d'envoi</td><td>Chaque numéro = un "post" (email + page web publiée)</td><td>Chaque envoi = une "campagne" email classique</td><td>Séquences et diffusions orientées vente de produits digitaux</td></tr>
<tr><td>Automatisations avancées</td><td>Réservées au plan Scale (43$/mois+)</td><td>Multi-étapes réservées au plan Standard, plan gratuit très limité depuis février 2026</td><td>Automatisations puissantes dès le plan payant, pensées pour les tunnels de vente</td></tr>
<tr><td>Monétisation intégrée</td><td>Abonnements payants à 0% de commission (hors Stripe), ad network</td><td>Aucune monétisation d'audience native, orienté e-commerce classique</td><td>0,6% sur le commerce, 23,5% sur les recommandations payantes</td></tr>
<tr><td>Intégration Make</td><td>App maintenue par l'éditeur, couverture large (abonnés, posts, segments, parrainage)</td><td>App mature et complète, modules campagnes/listes/segments</td><td>Intégration Make disponible, moins riche que Beehiiv sur le volet contenu</td></tr>
<tr><td>Plan gratuit</td><td>2 500 abonnés, envois illimités, sans limite de durée</td><td>250 contacts / 500 envois seulement depuis le 17/02/2026</td><td>Jusqu'à 10 000 abonnés sur le plan Newsletter gratuit, fonctions limitées</td></tr>
</tbody>
</table>

<p>Mailchimp reste la plateforme la plus reconnue, avec de loin le plus grand volume d'avis (12 900+ sur G2), mais son plan gratuit a été réduit à presque rien début 2026 et l'automatisation multi-étapes — indispensable pour ce pipeline si on veut par exemple relancer différemment les lecteurs inactifs — nécessite le plan Standard, sensiblement plus cher que l'entrée de gamme Beehiiv à volume d'abonnés équivalent. Kit se distingue sur un terrain différent : les créateurs qui vendent des produits numériques (formations, ebooks) en tirent le meilleur parti grâce à des automatisations de vente plus poussées, au prix d'une commission sur le commerce que Beehiiv n'applique pas.</p>

<div class="tool-examples">Sources pricing comparées : <a href="https://www.beehiiv.com/pricing" target="_blank" rel="noopener">beehiiv.com/pricing</a> · <a href="https://mailchimp.com/pricing/marketing/" target="_blank" rel="noopener">mailchimp.com/pricing</a></div>

<hr class="sep"/>

<h2 id="cout-reel">Ce que ça coûte vraiment selon la taille de la liste</h2>

<p>Le calcul dépend presque entièrement de deux variables : le nombre d'abonnés de la liste, et le volume de sources RSS suivies par le pipeline Make.</p>

<table class="comparison-table">
<thead><tr><th>Taille de liste</th><th>Make</th><th>Beehiiv</th><th>Mailchimp</th></tr></thead>
<tbody>
<tr><td>Faible (moins de 2 500 abonnés)</td><td>Gratuit (Free suffit pour un pipeline hebdo simple)</td><td>Gratuit (plan Launch, envois illimités)</td><td>Quasi inutilisable en gratuit depuis 2026 (250 contacts/500 envois) — Essentials autour de 45$/mois</td></tr>
<tr><td>Moyenne (2 500 à 10 000 abonnés)</td><td>10,59€/mois (Core) + quelques euros de tokens IA</td><td>43-49$/mois (Scale), prix qui grimpe au palier 5 000 puis 10 000</td><td>Standard, environ 60-100$/mois selon la taille exacte + automatisation multi-étapes</td></tr>
<tr><td>Élevée (25 000+ abonnés)</td><td>18,82€/mois (Pro) + coût tokens proportionnel au volume de contenu traité</td><td>Palier supérieur automatique, jusqu'à ~5× le prix affiché à 50 000 abonnés</td><td>Premium, tarif nettement plus élevé, pensé pour les grandes listes multi-utilisateurs</td></tr>
</tbody>
</table>

<p>Le coût du pipeline Make lui-même reste marginal quel que soit le volume — l'essentiel de la facture se joue sur la plateforme d'envoi choisie et son mode de tarification par palier d'abonnés (Beehiiv, Mailchimp) plutôt que par volume d'envois. C'est la raison pour laquelle le choix de la plateforme mérite d'être fait en fonction de la trajectoire de croissance visée sur 12 à 18 mois, pas seulement du prix affiché au lancement : migrer une liste de plusieurs milliers d'abonnés d'une plateforme à une autre en cours de route coûte largement plus de temps que l'écart de prix initial entre les deux options.</p>

<hr class="sep"/>

<h2 id="verdict">Verdict : qui a vraiment besoin de ce pipeline ?</h2>

<p>Toutes les newsletters ne justifient pas un pipeline Make. En dessous d'un envoi mensuel avec peu de sources à trier, la rédaction manuelle reste plus rapide que le temps de configuration du scénario.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Newsletter mensuelle, peu de sources à trier</td><td>Rédaction manuelle, pas de pipeline</td><td>Le temps de configuration dépasse le temps gagné à ce rythme d'envoi</td></tr>
<tr><td>Newsletter hebdo, moins de 2 500 abonnés, veut un jour monétiser</td><td>Make + Beehiiv</td><td>Plan gratuit permanent, intégration Make native soignée par l'éditeur, 0% de commission sur les abonnements futurs</td></tr>
<tr><td>Newsletter hebdo, liste existante déjà sur Mailchimp</td><td>Make + Mailchimp Standard</td><td>Pas de migration nécessaire, mais anticiper le coût de l'automatisation multi-étapes</td></tr>
<tr><td>Créateur qui vend des formations ou ebooks via la liste</td><td>Make + Kit</td><td>Automatisations de vente plus poussées, au prix d'une commission sur le commerce</td></tr>
<tr><td>Toute structure, quelle que soit la plateforme choisie</td><td>Relecture humaine systématique avant chaque envoi</td><td>Le risque d'un lien mal attribué ou d'un chiffre halluciné envoyé à toute la liste dépasse largement le temps gagné à sauter cette étape</td></tr>
</tbody>
</table>

<p>La vraie question n'est donc pas "quel outil rédige le mieux dans l'absolu", mais "quelle plateforme d'envoi correspond à la trajectoire de la liste sur les 12 prochains mois, et quel budget de crédits Make le volume de sources RSS suivies va-t-il réellement consommer". En dessous du seuil, une rédaction manuelle occasionnelle suffit. Au-dessus, l'arbitrage se joue entre le plan gratuit généreux et l'intégration native de Beehiiv, la notoriété et l'écosystème mature de Mailchimp, ou les automatisations de vente de Kit — mais dans tous les cas, aucun pipeline sérieux en 2026 ne dispense d'une relecture humaine avant l'envoi.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Peut-on vraiment automatiser une newsletter de bout en bout, sans aucune relecture ?</h3>
<p>Techniquement oui, mais ce n'est recommandé par aucun guide sérieux consulté pour cet article : les modèles IA généralistes restent capables d'inventer un détail plausible (lien, chiffre, citation) quand l'information manque. La relecture de 10 à 15 minutes avant envoi reste le point de passage qui rend le pipeline défendable.</p>
</div>

<div class="faq-item">
<h3>Pourquoi mon flux RSS consomme-t-il plus de crédits Make que prévu ?</h3>
<p>Parce que le module RSS de Make facture une opération par élément récupéré dans le flux, pas une opération par exécution du scénario — un flux très actif peut donc multiplier silencieusement la consommation, comme documenté sur un fil du forum Make Community. Limiter le nombre d'éléments récupérés par cycle ou filtrer par date évite la surprise en fin de mois.</p>
</div>

<div class="faq-item">
<h3>Beehiiv ou Mailchimp pour démarrer une newsletter en 2026 ?</h3>
<p>Beehiiv si l'objectif est de monétiser un jour la liste (abonnements payants à 0% de commission) et de profiter d'une intégration Make native maintenue par l'éditeur. Mailchimp si une liste existe déjà dessus ou si l'écosystème d'intégrations tierces plus large pèse davantage que le coût, sachant que son plan gratuit a été fortement réduit début 2026.</p>
</div>

<div class="faq-item">
<h3>Faut-il utiliser OpenAI ou Claude pour rédiger le brouillon dans Make ?</h3>
<p>Les deux fonctionnent pour ce cas d'usage ; le choix dépend surtout du coût par token déjà connu sur d'autres scénarios de l'entreprise. Le point qui compte plus que le modèle choisi : toujours lui demander de citer ses sources et de signaler ce qui reste incertain, pour accélérer la relecture humaine.</p>
</div>

<div class="faq-item">
<h3>Combien coûte ce pipeline pour une petite liste de moins de 2 500 abonnés ?</h3>
<p>Gratuit ou presque : Make Free (1 000 crédits/mois) suffit pour un pipeline hebdo simple, et Beehiiv Launch (0$, jusqu'à 2 500 abonnés, envois illimités) couvre l'envoi. Le seul coût réel à ce stade est celui des tokens IA consommés pour la rédaction du brouillon, généralement quelques euros par mois.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Peut-on vraiment automatiser une newsletter de bout en bout, sans aucune relecture ?", "acceptedAnswer": {"@type": "Answer", "text": "Techniquement oui, mais ce n'est recommandé par aucun guide sérieux : les modèles IA généralistes restent capables d'inventer un détail plausible quand l'information manque. Une relecture de 10-15 minutes avant envoi reste indispensable."}},
{"@type": "Question", "name": "Pourquoi mon flux RSS consomme-t-il plus de crédits Make que prévu ?", "acceptedAnswer": {"@type": "Answer", "text": "Le module RSS de Make facture une opération par élément récupéré, pas par exécution du scénario. Un flux très actif peut multiplier la consommation, comme documenté sur le forum Make Community."}},
{"@type": "Question", "name": "Beehiiv ou Mailchimp pour démarrer une newsletter en 2026 ?", "acceptedAnswer": {"@type": "Answer", "text": "Beehiiv pour monétiser un jour la liste avec une intégration Make native maintenue par l'éditeur. Mailchimp si une liste existe déjà dessus, sachant que son plan gratuit a été fortement réduit début 2026."}},
{"@type": "Question", "name": "Faut-il utiliser OpenAI ou Claude pour rédiger le brouillon dans Make ?", "acceptedAnswer": {"@type": "Answer", "text": "Les deux fonctionnent ; le point clé est de toujours demander au modèle de citer ses sources et de signaler ce qui reste incertain."}},
{"@type": "Question", "name": "Combien coûte ce pipeline pour une petite liste de moins de 2500 abonnés ?", "acceptedAnswer": {"@type": "Answer", "text": "Gratuit ou presque : Make Free suffit pour un pipeline hebdo simple, et Beehiiv Launch couvre l'envoi jusqu'à 2500 abonnés."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/outils-ia-newsletter-2026/">6 outils IA testés pour automatiser sa newsletter (2026)</a> — le panorama complet des plateformes d'envoi (Beehiiv, Mailchimp, Systeme.io...) si le pipeline Make décrit ici n'est qu'une des briques de ta stack.</li>
<li><a href="/blog/poster-automatiquement-linkedin-rss-ia-make-tutoriel/">Make pour LinkedIn : automatiser ses publications avec l'IA (prix)</a> — le même module RSS de Make, utilisé ici pour la collecte de contenu newsletter plutôt que pour la distribution LinkedIn.</li>
<li><a href="/blog/systeme-de-content-marketing-automatise-avec-ia/">Content marketing IA : Jasper, Narrato ou pipeline custom ?</a> — pour resituer ce pipeline newsletter dans un système de production de contenu plus large.</li>
<li><a href="/blog/notion-ai-calendrier-editorial-automatise-2026/">Notion AI : automatiser son calendrier éditorial (2026)</a> — la brique planification en amont, complémentaire à la collecte et à la rédaction décrites ici.</li>
<li><a href="/blog/automatiser-veille-technologique-make-2026/">Automatiser sa veille technologique avec Make (2026)</a> — le même principe de pipeline Make (collecte + priorisation IA), appliqué à la veille perso plutôt qu'à une newsletter destinée à une audience.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make automatise la collecte multi-source et la rédaction du brouillon d'une newsletter, jamais l'envoi final sans relecture humaine — un lien mal attribué ou un chiffre halluciné envoyé à toute la liste coûte plus cher que le temps gagné en le sautant. Beehiiv (gratuit jusqu'à 2 500 abonnés, intégration Make maintenue par l'éditeur, 0% de commission sur les abonnements) convient au lancement et à la monétisation future ; Mailchimp reste pertinent pour une liste déjà en place malgré un plan gratuit fortement réduit depuis 2026 ; Kit se distingue pour la vente de produits digitaux. Attention enfin au module RSS de Make, qui facture une opération par élément récupéré et peut faire grimper la consommation de crédits sans prévenir sur un flux très actif.</p>
</div>
</footer>

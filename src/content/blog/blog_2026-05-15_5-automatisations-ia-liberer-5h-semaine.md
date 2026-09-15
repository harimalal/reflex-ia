---
title: "Make, Zapier ou n8n : 5 automatisations IA (gagner 5h/sem)"
sujet: "Gagner 5h par semaine"
description: "5 workflows Make + IA configurables en moins d'1h chacun : Gmail, réunions, RSS, CRM, veille. Modules exacts, prompts testés, résultats mesurables pour freelances."
permalink: 5-automatisations-ia-liberer-5h-par-semaine-workflows
date: 2026-05-15
outils: ["Make", "Zapier", "n8n"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: ["automatisation", "ia", "make", "gmail", "productivité", "workflow", "solopreneur"]
readingTime: "15 min"
charte: rich
accent: "#22C55E"
kicker: "AUTOMATISATIONS · MAI 2026"
standfirst: "Quelles automatisations IA configurent vraiment du temps ? 5 workflows Make complets, étape par étape. Modules exacts, prompts testés, coût réel — pour freelances et solopreneurs."
keywords: ["automatisation ia freelance", "make workflow productivité", "5h semaine automatisation ia", "make openai workflow"]
---


<div class="article-body">
<div class="container">

<div class="toc-box">
<h3>Les 5 automatisations</h3>
<ol>
  <li><a href="#auto-1">Résumé Gmail → Slack chaque matin</a></li>
  <li><a href="#auto-2">Réunion Zoom → compte-rendu Notion automatique</a></li>
  <li><a href="#auto-3">Veille RSS → digest email hebdomadaire</a></li>
  <li><a href="#auto-4">Email client → fiche CRM Notion automatique</a></li>
  <li><a href="#auto-5">Alerte veille concurrentielle → Slack</a></li>
</ol>
</div>

<p>5h perdues par semaine sur des tâches répétitives, c'est 20h par mois. Un article de blog. Trois rendez-vous clients. Une fonctionnalité produit. Ce temps existe — il est juste absorbé par du tri d'emails, des comptes-rendus manuels et de la veille à la main.</p>

<p>Ces 5 automatisations ne remplacent pas le travail à forte valeur. Elles absorbent ce qui ne mérite pas ton attention.</p>

<div class="highlight-box"><strong>Ce que tu vas configurer :</strong> 5 scénarios <a href="https://make.com">Make</a> indépendants, chacun connectant Gmail, <a href="https://notion.so">Notion</a>, <a href="https://slack.com">Slack</a> ou LinkedIn à un modèle IA via l'API OpenAI. Aucun code. Chaque automatisation prend 30 à 60 minutes à mettre en place. Coût total estimé : 15 à 25 €/mois (Make Core 9€ + OpenAI ~5-15€ selon volume).</div>

<h2>Prérequis communs aux 5 automatisations</h2>

<ul>
  <li><strong>Make.com</strong> — Plan Core à 9€/mois (10 000 opérations). Le Free (1 000 ops) suffira pour tester chaque workflow.</li>
  <li><strong>Clé API OpenAI</strong> — Compte sur platform.openai.com, section API Keys. Utiliser gpt-4o-mini pour toutes les tâches de traitement texte (classification, résumé) : 15 à 20 fois moins cher que GPT-4o pour un résultat équivalent sur ces usages.</li>
  <li><strong>Comptes connectés selon l'automatisation</strong> : Gmail, Notion, Slack, Zoom ou Fireflies.</li>
</ul>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan Free pour démarrer, Core à 9€/mois pour les 5 automatisations</h3>
<p>Le Free (1 000 opérations) suffit pour tester chaque scénario avant de s'engager. Le plan Core à 9€/mois (10 000 opérations) couvre confortablement les 5 automatisations de ce guide.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan Core dès 9€/mois</span>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Notion</div>
<h3>Plan gratuit pour le CRM et la base de veille</h3>
<p>Notion sert de base de données dans 3 des 5 automatisations (comptes-rendus, veille RSS, CRM prospects). Le plan gratuit suffit largement pour ce volume d'usage personnel.</p>
<div class="cta-trial-actions">
<a href="https://www.notion.so" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Notion gratuitement →</a>
<span class="cta-trial-note">Gratuit pour un usage personnel</span>
</div>
</div>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 190" width="100%" style="max-width:880px;display:block;margin:2rem auto;">
  <rect width="880" height="190" rx="10" fill="#f0fdf4"/>
  <text x="440" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d" font-family="sans-serif">VUE D'ENSEMBLE — 5 automatisations</text>

  <rect x="20" y="45" width="155" height="130" rx="8" fill="#fff" stroke="#22C55E" stroke-width="2"/>
  <text x="97" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#22C55E" font-family="sans-serif">#1 GMAIL → SLACK</text>
  <text x="97" y="90" text-anchor="middle" font-size="10" fill="#555" font-family="sans-serif">Résumé matinal</text>
  <text x="97" y="108" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">⏱ 30 min setup</text>
  <text x="97" y="126" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">💰 ~1€/mois</text>
  <text x="97" y="152" text-anchor="middle" font-size="10" fill="#15803d" font-family="sans-serif">⏳ Gain : 20 min/j</text>

  <rect x="193" y="45" width="155" height="130" rx="8" fill="#fff" stroke="#22C55E" stroke-width="2"/>
  <text x="270" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#22C55E" font-family="sans-serif">#2 ZOOM → NOTION</text>
  <text x="270" y="90" text-anchor="middle" font-size="10" fill="#555" font-family="sans-serif">Compte-rendu auto</text>
  <text x="270" y="108" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">⏱ 45 min setup</text>
  <text x="270" y="126" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">💰 ~3€/mois</text>
  <text x="270" y="152" text-anchor="middle" font-size="10" fill="#15803d" font-family="sans-serif">⏳ Gain : 45 min/réunion</text>

  <rect x="366" y="45" width="155" height="130" rx="8" fill="#fff" stroke="#22C55E" stroke-width="2"/>
  <text x="443" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#22C55E" font-family="sans-serif">#3 RSS → EMAIL</text>
  <text x="443" y="90" text-anchor="middle" font-size="10" fill="#555" font-family="sans-serif">Digest hebdomadaire</text>
  <text x="443" y="108" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">⏱ 45 min setup</text>
  <text x="443" y="126" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">💰 ~1€/mois</text>
  <text x="443" y="152" text-anchor="middle" font-size="10" fill="#15803d" font-family="sans-serif">⏳ Gain : 1h/semaine</text>

  <rect x="539" y="45" width="155" height="130" rx="8" fill="#fff" stroke="#22C55E" stroke-width="2"/>
  <text x="616" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#22C55E" font-family="sans-serif">#4 EMAIL → CRM</text>
  <text x="616" y="90" text-anchor="middle" font-size="10" fill="#555" font-family="sans-serif">Fiche Notion auto</text>
  <text x="616" y="108" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">⏱ 60 min setup</text>
  <text x="616" y="126" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">💰 ~2€/mois</text>
  <text x="616" y="152" text-anchor="middle" font-size="10" fill="#15803d" font-family="sans-serif">⏳ Gain : 15 min/contact</text>

  <rect x="712" y="45" width="148" height="130" rx="8" fill="#fff" stroke="#22C55E" stroke-width="2"/>
  <text x="786" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#22C55E" font-family="sans-serif">#5 VEILLE → SLACK</text>
  <text x="786" y="90" text-anchor="middle" font-size="10" fill="#555" font-family="sans-serif">Alertes concurrents</text>
  <text x="786" y="108" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">⏱ 30 min setup</text>
  <text x="786" y="126" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">💰 ~1€/mois</text>
  <text x="786" y="152" text-anchor="middle" font-size="10" fill="#15803d" font-family="sans-serif">⏳ Gain : 30 min/j</text>
</svg>

<div class="pullquote">Ces 5 automatisations ne remplacent pas le travail à valeur. Elles absorbent ce qui ne mérite pas ton attention.</div>

<h2 id="auto-1">Automatisation #1 — Résumé Gmail → Slack chaque matin</h2>

<p>Tu ouvres Slack à 8h. Un message t'attend avec un résumé de tes emails non lus de la nuit : expéditeur, sujet, priorité estimée, action suggérée. Tu sais ce qui t'attend avant d'ouvrir Gmail.</p>

<h3>Étape 1 : Configurer le déclencheur Make (Schedule)</h3>

<p>Crée un nouveau scénario Make. Le déclencheur n'est pas un email entrant — c'est un horaire. Clique sur le cercle central, sélectionne <strong>Schedule</strong> (dans l'onglet Flow Control). Configure : tous les jours à 07h45 (ou l'heure qui te convient).</p>

<h3>Étape 2 : Récupérer les emails non lus avec Gmail > Search Emails</h3>

<p>Ajoute le module <strong>Gmail > Search Emails</strong> (pas "Watch Emails" — ici on fait une recherche à la demande, pas une surveillance en continu).</p>

<p>Dans le champ <strong>Query</strong>, utilise la syntaxe Gmail : <code>is:unread newer_than:1d</code> — emails non lus des dernières 24 heures. Limite à <strong>20 résultats maximum</strong> pour éviter des prompts trop longs.</p>

<h3>Étape 3 : Agréger les emails avec Array Aggregator</h3>

<p>Ajoute le module <strong>Tools > Array Aggregator</strong>. Ce module regroupe tous les emails en un seul bloc de texte que tu passeras à OpenAI. Dans le champ Text, formate chaque email : <code>De: {{sender}} | Sujet: {{subject}} | Extrait: {{snippet}}</code>.</p>

<h3>Étape 4 : OpenAI > Create a Chat Completion</h3>

<p>Ajoute le module <strong>OpenAI > Create a Chat Completion</strong>. Modèle : gpt-4o-mini. System message :</p>

<div class="highlight-box"><strong>Prompt System :</strong><br>
Tu es un assistant de productivité. On te donne une liste d'emails non lus. Pour chaque email, donne en une ligne : [PRIORITÉ: Urgent/Normal/Info] Expéditeur — Sujet — Action suggérée en 5 mots max.<br><br>
Trier par priorité décroissante. Format de sortie : liste à puces simple, lisible sur mobile. Pas de markdown complexe.</div>

<p>Dans le User message, insère la variable de l'Array Aggregator : <code>{{aggregated_emails}}</code>.</p>

<h3>Étape 5 : Slack > Create a Message</h3>

<p>Connecte ton compte Slack. Module <strong>Slack > Create a Message</strong>. Canal : #daily-brief (ou ton canal de choix). Message : <code>📬 *Brief email du {{formatDate(now; "DD/MM")}}*\n\n{{openai_response}}</code>.</p>

<div class="highlight-box"><strong>Piège à éviter :</strong> Si tu as plus de 50 emails non lus, le prompt devient trop long et OpenAI renvoie une erreur de limite de tokens. Ajouter un filtre Make avant l'Array Aggregator pour ne garder que les 15 emails les plus récents, ou utiliser <code>newer_than:12h</code> dans la query Gmail.</div>

<h2 id="auto-2">Automatisation #2 — Réunion Zoom → compte-rendu Notion automatique</h2>

<p>Tu termines une réunion Zoom. 5 minutes plus tard, une page Notion s'est créée avec la transcription nettoyée, un résumé en 5 points, et les actions à suivre identifiées par l'IA. Tu n'as rien fait.</p>

<h3>Option A : Via Fireflies.ai (recommandé, no-code pur)</h3>

<p>Fireflies.ai est un bot qui rejoint automatiquement tes réunions Zoom ou Google Meet, transcrit, et expose le résultat via webhook. Le plan Free couvre 800 minutes de transcription par mois.</p>

<h3>Étape 1 : Activer Fireflies et connecter Zoom</h3>

<p>Crée un compte sur <a href="https://fireflies.ai" target="_blank" rel="noopener">fireflies.ai</a>. Dans Settings > Integrations, connecte ton compte Zoom. Active l'option "Auto-join meetings" — Fireflies rejoint automatiquement toutes tes réunions Zoom planifiées dans ton calendrier Google.</p>

<h3>Étape 2 : Configurer le webhook Fireflies dans Make</h3>

<p>Dans Make, crée un nouveau scénario. Déclencheur : <strong>Webhooks > Custom Webhook</strong>. Copie l'URL du webhook générée. Dans Fireflies (Settings > Integrations > Webhooks), colle cette URL et active l'événement "Transcript Ready".</p>

<p>Chaque fois qu'une transcription est prête, Fireflies envoie automatiquement le JSON complet à Make — avec le titre de la réunion, les participants, la durée et la transcription complète.</p>

<h3>Étape 3 : OpenAI > Create a Chat Completion</h3>

<p>Dans Make, après le webhook, ajoute le module OpenAI. System message :</p>

<div class="highlight-box"><strong>Prompt System :</strong><br>
Tu reçois la transcription d'une réunion professionnelle. Génère un compte-rendu structuré avec :<br>
1. RÉSUMÉ (5 points max, format bullet)<br>
2. DÉCISIONS PRISES (liste numérotée)<br>
3. ACTIONS À SUIVRE (format : [Responsable] — Action — Délai si mentionné)<br>
4. POINTS EN SUSPENS (questions non résolues)<br><br>
Si une information n'est pas dans la transcription, ne l'invente pas. Écrire "Non mentionné".</div>

<p>User message : <code>Titre : {{webhook.title}}\nParticipants : {{webhook.participants}}\nTranscription : {{webhook.transcript}}</code>.</p>

<h3>Étape 4 : Notion > Create a Page</h3>

<p>Connecte ton compte Notion. Module <strong>Notion > Create a Page</strong>. Sélectionne ta base de données "Comptes-rendus". Mappe les champs :</p>
<ul>
  <li><strong>Titre</strong> : <code>{{webhook.title}} — {{formatDate(webhook.date; "DD/MM/YYYY")}}</code></li>
  <li><strong>Contenu</strong> : réponse OpenAI formatée</li>
  <li><strong>Participants</strong> : <code>{{webhook.participants}}</code></li>
  <li><strong>Date</strong> : <code>{{webhook.date}}</code></li>
</ul>

<div class="highlight-box"><strong>Piège à éviter :</strong> Les transcriptions longues (réunions de plus de 90 minutes) peuvent dépasser la limite de tokens de gpt-4o-mini (128k tokens en contexte). Pour les réunions longues, tronquer la transcription à 60 000 caractères ou utiliser GPT-4o qui gère jusqu'à 128k tokens de façon plus robuste.</div>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/automation_solopreneur</strong> · r/nocode · Février 2025</div>
  </div>
  <div class="reddit-body">"J'ai configuré Fireflies + Make + Notion en une heure un mardi soir. Mercredi matin j'avais mon premier compte-rendu automatique après un appel client. Le truc qui m'a le plus surpris : l'identification des action items est meilleure que ce que je faisais à la main."</div>
</div>

<h2 id="auto-3">Automatisation #3 — Veille RSS → digest email hebdomadaire</h2>

<p>Tu lis 10 blogs et newsletters dans ton secteur. Chaque semaine, un email te résume les 5 articles les plus pertinents, avec un extrait de 3 lignes et pourquoi c'est important pour toi. Tu lis en 5 minutes ce qui t'aurait pris 45.</p>

<h3>Étape 1 : Configurer RSS > Watch RSS Feed Items</h3>

<p>Dans Make, déclencheur : <strong>RSS > Watch RSS Feed Items</strong>. Entre l'URL du premier flux RSS que tu veux surveiller. Dans Make, un scénario ne peut surveiller qu'un seul flux RSS à la fois — pour plusieurs sources, utilise plusieurs modules RSS en parallèle avec un Router, ou crée des scénarios séparés qui alimentent une même base Notion.</p>

<div class="highlight-box"><strong>Astuce :</strong> Utilise <a href="https://feedburner.google.com" target="_blank" rel="noopener">RSS Bridge</a> ou <a href="https://rsshub.app" target="_blank" rel="noopener">RSSHub</a> pour créer des flux RSS depuis des sites qui n'en ont pas nativement (Twitter/X, LinkedIn, etc.).</div>

<h3>Étape 2 : Stocker les articles dans Notion</h3>

<p>Ajoute le module <strong>Notion > Create a Page</strong> dans une base "Articles veille". Pour chaque nouvel article RSS, crée une fiche avec : titre, URL, date, extrait. Ce scénario tourne toutes les heures.</p>

<h3>Étape 3 : Le scénario hebdo — Notion > Search Objects</h3>

<p>Crée un deuxième scénario Make avec un déclencheur <strong>Schedule</strong> tous les vendredis à 8h. Module <strong>Notion > Search Objects</strong> sur ta base "Articles veille" — filtre sur les articles de la semaine écoulée (<code>date_added > 7 jours</code>).</p>

<h3>Étape 4 : OpenAI > Create a Chat Completion</h3>

<div class="highlight-box"><strong>Prompt System :</strong><br>
Tu es un éditeur de veille sectorielle. On te donne une liste d'articles collectés cette semaine. Sélectionne les 5 plus pertinents pour un profil [décris ton profil : freelance IA, créateur de contenu, consultant marketing, etc.]. Pour chaque article, écris : titre, lien, résumé en 2 phrases, pourquoi c'est important cette semaine. Format : email prêt à lire, ton direct et sans jargon.</div>

<h3>Étape 5 : Gmail > Send an Email</h3>

<p>Module <strong>Gmail > Send an Email</strong>. Destinataire : ton propre email. Objet : <code>📰 Veille de la semaine — {{formatDate(now; "DD/MM")}}</code>. Corps : réponse OpenAI.</p>

<div class="pullquote">Une veille qui arrive dans ta boîte sans que tu l'aies cherchée, c'est la seule veille que tu lis vraiment.</div>

<h2 id="auto-4">Automatisation #4 — Email client → fiche CRM Notion automatique</h2>

<p>Un prospect t'envoie un email. 2 minutes après, une fiche Notion existe dans ta base CRM avec : son nom, son entreprise, son besoin extrait par l'IA, et le premier email archivé. Tu n'as rien saisi.</p>

<h3>Étape 1 : Gmail > Watch Emails avec filtre</h3>

<p>Déclencheur <strong>Gmail > Watch Emails</strong>. Dans le champ Query, ajoute un filtre pour cibler les prospects : <code>is:unread -from:me label:prospects</code> — ou simplement <code>is:unread</code> si tu veux traiter tous les entrants (l'IA filtrera ensuite).</p>

<h3>Étape 2 : OpenAI > Create a Chat Completion — extraction d'informations</h3>

<div class="highlight-box"><strong>Prompt System :</strong><br>
Tu es un assistant CRM. Analyse cet email et extrait en JSON :<br>
- "nom" : prénom et nom de l'expéditeur<br>
- "entreprise" : nom de l'entreprise si mentionné (sinon "Inconnu")<br>
- "besoin" : le besoin ou la demande en une phrase<br>
- "urgence" : "Urgent" / "Normal" / "Faible"<br>
- "type_contact" : "Prospect" / "Client existant" / "Partenaire" / "Autre"<br>
Retourner UNIQUEMENT le JSON brut, sans markdown.</div>

<h3>Étape 3 : Tools > Parse JSON</h3>

<p>Module <strong>Tools > Parse JSON</strong> pour décomposer la réponse OpenAI en variables Make utilisables.</p>

<h3>Étape 4 : Router — créer ou mettre à jour</h3>

<p>Ajoute un <strong>Router</strong>. Chemin 1 : si <code>type_contact</code> equals "Prospect" → <strong>Notion > Create a Page</strong> dans ta base CRM. Chemin 2 : si "Client existant" → <strong>Notion > Update a Page</strong> sur la fiche existante.</p>

<h3>Étape 5 : Notion > Create a Page (CRM)</h3>

<p>Mappe les champs Notion :</p>
<ul>
  <li><strong>Nom</strong> : <code>{{parsed.nom}}</code></li>
  <li><strong>Entreprise</strong> : <code>{{parsed.entreprise}}</code></li>
  <li><strong>Besoin</strong> : <code>{{parsed.besoin}}</code></li>
  <li><strong>Statut</strong> : "Nouveau prospect"</li>
  <li><strong>Email</strong> : <code>{{1.from[].value}}</code></li>
  <li><strong>Premier contact</strong> : <code>{{formatDate(1.date; "DD/MM/YYYY")}}</code></li>
</ul>

<div class="highlight-box"><strong>Piège à éviter :</strong> Notion ne permet pas de chercher une page existante par email pour la mettre à jour facilement via Make. La solution : utiliser une propriété "Email" comme identifiant unique, et faire une <strong>Notion > Search Objects</strong> avant le router pour vérifier si la fiche existe déjà.</div>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/freelance_dev_tools</strong> · r/Notion · Décembre 2024</div>
  </div>
  <div class="reddit-body">"Le CRM automatique Make + Notion m'a sauvé la mise deux fois : des prospects qui avaient envoyé un email et que j'avais oublié de relancer. Maintenant tout est dans Notion dès l'envoi du premier message."</div>
</div>

<h2 id="auto-5">Automatisation #5 — Alerte veille concurrentielle → Slack</h2>

<p>Chaque matin à 8h, Slack affiche les nouveautés de tes concurrents directs et des sujets clés de ton secteur : nouvelles publications, mentions dans la presse, nouveaux articles de blog. 30 secondes de lecture au lieu de 30 minutes de recherche.</p>

<h3>Étape 1 : Déclencheur Schedule + flux RSS concurrents</h3>

<p>Crée un scénario avec déclencheur <strong>Schedule</strong> tous les jours à 7h30. Ajoute autant de modules <strong>RSS > Watch RSS Feed Items</strong> que tu as de sources à surveiller (blogs concurrents, Google Alerts RSS, médias sectoriels).</p>

<div class="highlight-box"><strong>Astuce Google Alerts RSS :</strong> Dans <a href="https://www.google.com/alerts" target="_blank" rel="noopener">Google Alerts</a>, crée des alertes sur le nom de tes concurrents ou tes mots-clés cibles. Dans les options d'alerte, sélectionne "Flux RSS" comme mode de livraison. Copie l'URL du flux RSS généré dans Make.</div>

<h3>Étape 2 : Filtrer les résultats récents</h3>

<p>Ajoute un module <strong>Tools > Filter</strong> après chaque RSS pour ne garder que les articles des dernières 24 heures : condition <code>{{item.pubDate}} > {{addDays(now; -1)}}</code>.</p>

<h3>Étape 3 : Array Aggregator</h3>

<p>Regroupe tous les articles filtrés en un seul texte avec <strong>Tools > Array Aggregator</strong>. Format : <code>SOURCE: {{item.source}} | TITRE: {{item.title}} | LIEN: {{item.url}} | DATE: {{item.pubDate}}</code>.</p>

<h3>Étape 4 : OpenAI > Create a Chat Completion</h3>

<div class="highlight-box"><strong>Prompt System :</strong><br>
Tu es un analyste de veille concurrentielle. On te donne une liste de nouvelles publications de la dernière journée. Rédige un briefing Slack de 5 à 8 lignes maximum : quoi de neuf, ce qui mérite attention, ce qu'on peut en retenir. Ton direct, aucun jargon. Si la liste est vide, répondre : "Rien de significatif aujourd'hui."</div>

<h3>Étape 5 : Slack > Create a Message</h3>

<p>Module Slack. Canal : #veille-secteur. Message : <code>🔍 *Veille du {{formatDate(now; "DD/MM")}}*\n\n{{openai_response}}</code>.</p>

<div class="highlight-box"><strong>Piège à éviter :</strong> Si aucun article n'est trouvé (jour férié, week-end calme), l'Array Aggregator renvoie une chaîne vide. OpenAI génère alors un message inutile. Ajouter un module <strong>Router</strong> avant OpenAI : si <code>aggregated_text</code> is empty → ne pas appeler OpenAI, envoyer directement "Rien de nouveau aujourd'hui" sur Slack.</div>

<div class="gem-box">
<h3>La pépite</h3>
<p>Combiner les automatisations #3 et #5 en un seul scénario "Intelligence hebdomadaire" : chaque vendredi matin, Make agrège la veille RSS de la semaine ET les nouvelles des concurrents, puis demande à OpenAI de rédiger une synthèse stratégique de 10 lignes avec 3 opportunités à saisir. Une seule lecture par semaine pour avoir la vue d'ensemble complète de son secteur.</p>
</div>

<div class="redflag-box">
<h3>Red flags</h3>
<div class="redflag-item"><strong>Limite de 1 000 opérations Make Free</strong> — Ces 5 automatisations actives simultanément consomment 200 à 400 opérations par jour. Le plan Free est épuisé en 3 à 5 jours. Passer au Core (9€/mois, 10 000 ops) avant de tout activer en production.</div>
<div class="redflag-item"><strong>Réponse JSON mal formée par OpenAI</strong> — Sur les automatisations #1 et #4, si le prompt System n'est pas assez strict, OpenAI peut retourner du texte avec le JSON noyé dedans. Toujours spécifier "Retourner UNIQUEMENT le JSON brut, sans balises markdown" et tester avec Run Once.</div>
<div class="redflag-item"><strong>Permissions Notion insuffisantes</strong> — Make ne peut accéder qu'aux pages Notion auxquelles l'intégration a été explicitement invitée. Si un scénario échoue silencieusement côté Notion, vérifier que la base de données cible est bien partagée avec l'intégration Make dans les paramètres Notion.</div>
<div class="redflag-item"><strong>Webhooks Fireflies manqués</strong> — Fireflies n'envoie le webhook que si la réunion Zoom a duré au minimum 2 minutes et si Fireflies a pu rejoindre. Les réunions sans lien de calendrier Google/Outlook ne sont pas détectées automatiquement.</div>
</div>

<table class="verdict-table">
  <thead>
    <tr><th>Profil</th><th>Commencer par</th><th>Gain estimé</th></tr>
  </thead>
  <tbody>
    <tr><td>Freelance avec beaucoup d'emails</td><td>#1 Gmail → Slack + #4 Email → CRM</td><td>~1h30/semaine</td></tr>
    <tr><td>Consultant avec réunions fréquentes</td><td>#2 Zoom → Notion</td><td>~3h/semaine</td></tr>
    <tr><td>Créateur de contenu / veilleur</td><td>#3 RSS → digest + #5 Veille → Slack</td><td>~1h30/semaine</td></tr>
    <tr><td>Solopreneur complet</td><td>Les 5 en 2 semaines d'installation</td><td>~5h/semaine</td></tr>
  </tbody>
</table>

<p>Tu veux aller plus loin sur l'une de ces 5 automatisations ? Les workflows #3 et #5 (veille) sont détaillés en profondeur dans notre <a href="https://reflex-ia.com/blog/automatiser-veille-concurrentielle-make-chatgpt">guide complet sur l'automatisation de la veille concurrentielle avec Make + ChatGPT</a>. Si tu pars de zéro avec Make, <a href="https://reflex-ia.com/blog/automatiser-avec-make-et-ia-workflow-pas-a-pas">notre tutoriel pas à pas du premier workflow Gmail</a> pose les bases. Et pour le tri d'emails clients (automatisation #4), <a href="https://reflex-ia.com/blog/construire-un-assistant-ia-personnel-pour-gerer-vos-emails">construire un assistant IA personnel pour gérer ses emails</a> va plus loin que le simple archivage CRM. Et si tu préfères commencer avec Zapier plutôt que Make — notamment pour sa prise en main plus immédiate et ses 9 000 intégrations — <a href="/blog/zapier-debutant-premiere-automatisation/">ce guide Zapier débutant</a> te montre comment créer ton premier Zap en 15 minutes.</p>

</div>
</div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>
<div class="faq-item">
  <h3>Faut-il connaître le code pour configurer ces automatisations ?</h3>
  <p>Non. Toutes les automatisations utilisent uniquement l'interface visuelle de Make.com. Les seules "choses techniques" sont : copier une clé API, coller une URL de webhook, et mapper des variables dans l'éditeur Make — tout est guidé par des listes déroulantes.</p>
</div>
<div class="faq-item">
  <h3>Quel est le vrai coût mensuel pour les 5 automatisations ?</h3>
  <p>Make Core : 9€. OpenAI gpt-4o-mini pour 5 automatisations actives sur un volume de freelance standard : 3 à 8€ selon le volume d'emails et de réunions. Fireflies Free (800 min/mois) suffit pour 15 à 20 réunions. Total réaliste : 12 à 20€/mois.</p>
</div>
<div class="faq-item">
  <h3>Ces automatisations fonctionnent-elles avec Outlook au lieu de Gmail ?</h3>
  <p>Oui. Make propose des modules Microsoft 365 (Outlook) qui remplacent les modules Gmail avec la même logique de configuration. Les modules OpenAI, Notion et Slack restent identiques.</p>
</div>
<div class="faq-item">
  <h3>Par quelle automatisation commencer ?</h3>
  <p>L'automatisation #1 (résumé Gmail → Slack) est la plus rapide à configurer (30 minutes) et la plus immédiatement visible au quotidien. C'est le meilleur point de départ pour se familiariser avec Make et OpenAI avant de passer aux scénarios plus complexes.</p>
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
      "name": "Faut-il connaître le code pour configurer ces automatisations Make ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Non. Toutes les automatisations utilisent uniquement l'interface visuelle de Make.com. Les seules actions techniques sont : copier une clé API, coller une URL de webhook, et mapper des variables dans l'éditeur Make — tout est guidé par des listes déroulantes."
      }
    },
    {
      "@type": "Question",
      "name": "Quel est le vrai coût mensuel pour les 5 automatisations ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Make Core : 9€. OpenAI gpt-4o-mini pour 5 automatisations actives : 3 à 8€ selon le volume. Fireflies Free suffit pour 15 à 20 réunions par mois. Total réaliste : 12 à 20€ par mois."
      }
    },
    {
      "@type": "Question",
      "name": "Par quelle automatisation commencer ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "L'automatisation #1 (résumé Gmail → Slack) est la plus rapide à configurer (30 minutes) et la plus immédiatement visible au quotidien. C'est le meilleur point de départ pour se familiariser avec Make et OpenAI."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<strong>5 automatisations IA pour libérer 5h par semaine</strong> · Make.com + OpenAI + Notion + Slack · Sources : Make Templates, Fireflies.ai, Make Community, platform.openai.com · Mai 2026
</div>
</footer>

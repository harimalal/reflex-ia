---
title: "Make pour Gmail : automatiser ses emails (prix 2026)"
sujet: "Automatisation email Gmail"
description: "Configurer Make.com avec ChatGPT en 2026 : modules exacts, paramètres, prompt de classification. Tutoriel complet — de zéro à un scénario actif en 45 minutes."
permalink: automatiser-avec-make-et-ia-workflow-pas-a-pas
date: 2026-05-15
outils: ["Make"]
usage: "Automatisation & agents"
format: "article"
categorie: "Automatisation"
tags: ["make", "automatisation", "ia", "no-code", "workflow", "gmail", "chatgpt"]
readingTime: "12 min"
charte: rich
accent: "#FF6B35"
kicker: "AUTOMATISATIONS · MAI 2026"
standfirst: "Comment configurer Make.com avec ChatGPT ? Modules exacts, prompt testé, résultat mesurable. Workflow Gmail → Make → OpenAI → Labels, de zéro à actif en 45 minutes."
keywords: ["make automatisation ia", "make chatgpt workflow", "make openai module configuration", "automatiser gmail ia"]
---


<div class="article-body">
<div class="container">

<div class="toc-box">
<h3>Sommaire</h3>
<ol>
  <li><a href="#ce-que-tu-vas-construire">Ce que tu vas construire</a></li>
  <li><a href="#prerequis">Prérequis (5 minutes)</a></li>
  <li><a href="#etape-1">Étape 1 — Créer le scénario dans Make</a></li>
  <li><a href="#etape-2">Étape 2 — Configurer le déclencheur Gmail</a></li>
  <li><a href="#etape-3">Étape 3 — Connecter le module OpenAI</a></li>
  <li><a href="#etape-4">Étape 4 — Écrire le prompt de classification</a></li>
  <li><a href="#etape-5">Étape 5 — Ajouter le filtre et le label automatique</a></li>
  <li><a href="#etape-6">Étape 6 — Tester et programmer</a></li>
  <li><a href="#resultats">Le workflow en action</a></li>
  <li><a href="#pieges">Pièges courants</a></li>
</ol>
</div>

<p>Ouvrir sa boîte Gmail le matin et voir 80 emails non lus. La moitié inutile, un quart urgent, le reste à traiter. Trier ça à la main prend 20 à 40 minutes. Chaque jour.</p>

<p>Ce tutoriel construit un scénario Make qui lit chaque email entrant, demande à <a href="https://chatgpt.com">ChatGPT</a> de le classifier, puis applique automatiquement le bon label Gmail. Zéro code. Zéro tri manuel.</p>

<div class="highlight-box"><strong>Ce que tu vas construire :</strong> Un scénario Make qui classe automatiquement tes emails Gmail en catégories (Client, Facture, Support, Commercial, Autre) avec un niveau de priorité (Urgent, Normal, Faible) — via le module OpenAI Create a Chat Completion. Template de référence : <a href="https://www.make.com/en/templates/12155-ai-tools-101-ai-email-classification-with-gmail-chatgpt-and-freshdesk" target="_blank" rel="noopener">Make Template #12155</a>.</div>

<h2 id="ce-que-tu-vas-construire">Ce que tu vas construire</h2>

<p>Le scénario se déroule en 4 étapes automatiques, déclenchées à chaque nouvel email.</p>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 130" width="100%" style="max-width:880px;display:block;margin:2rem auto;">
  <rect width="880" height="130" rx="10" fill="#fff8f5"/>

  <rect x="20" y="30" width="160" height="70" rx="8" fill="#fff" stroke="#FF6B35" stroke-width="2"/>
  <text x="100" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#FF6B35" font-family="sans-serif">GMAIL</text>
  <text x="100" y="76" text-anchor="middle" font-size="11" fill="#555" font-family="sans-serif">Watch Emails</text>
  <text x="100" y="92" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">Déclencheur</text>

  <line x1="180" y1="65" x2="218" y2="65" stroke="#FF6B35" stroke-width="2"/>
  <polygon points="218,60 230,65 218,70" fill="#FF6B35"/>

  <rect x="230" y="30" width="160" height="70" rx="8" fill="#fff" stroke="#FF6B35" stroke-width="2"/>
  <text x="310" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#FF6B35" font-family="sans-serif">OPENAI</text>
  <text x="310" y="76" text-anchor="middle" font-size="11" fill="#555" font-family="sans-serif">Chat Completion</text>
  <text x="310" y="92" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">Classification IA</text>

  <line x1="390" y1="65" x2="428" y2="65" stroke="#FF6B35" stroke-width="2"/>
  <polygon points="428,60 440,65 428,70" fill="#FF6B35"/>

  <rect x="440" y="30" width="160" height="70" rx="8" fill="#fff" stroke="#FF6B35" stroke-width="2"/>
  <text x="520" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#FF6B35" font-family="sans-serif">MAKE FILTER</text>
  <text x="520" y="76" text-anchor="middle" font-size="11" fill="#555" font-family="sans-serif">Router / Condition</text>
  <text x="520" y="92" text-anchor="middle" font-size="10" fill="#888" font-family="sans-serif">Tri par catégorie</text>

  <line x1="600" y1="65" x2="638" y2="65" stroke="#FF6B35" stroke-width="2"/>
  <polygon points="638,60 650,65 638,70" fill="#FF6B35"/>

  <rect x="650" y="30" width="210" height="70" rx="8" fill="#FF6B35" stroke="#FF6B35" stroke-width="2"/>
  <text x="755" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="sans-serif">GMAIL</text>
  <text x="755" y="76" text-anchor="middle" font-size="11" fill="#ffe0cc" font-family="sans-serif">Add Label to Email</text>
  <text x="755" y="92" text-anchor="middle" font-size="10" fill="#ffe0cc" font-family="sans-serif">Label automatique</text>
</svg>

<p>Chaque module correspond à une action concrète dans Make. Les 4 étapes prennent environ 45 minutes à configurer la première fois.</p>

<div class="pullquote">Un scénario Make actif, c'est du temps récupéré chaque matin sans rien toucher.</div>

<h2 id="prerequis">Prérequis (5 minutes)</h2>

<ul>
  <li><strong>Compte Make.com</strong> — le plan Free suffit pour tester (1 000 opérations/mois incluses). Pour un usage quotidien, le plan Core à 9 €/mois donne 10 000 opérations.</li>
  <li><strong>Clé API OpenAI</strong> — créer un compte sur <a href="https://platform.openai.com" target="_blank" rel="noopener">platform.openai.com</a>, section API Keys. Budget estimé : 1 à 3 € par mois pour 100 emails/jour avec gpt-4o-mini.</li>
  <li><strong>Compte Gmail</strong> — avec les labels déjà créés (Client, Facture, Support, Commercial, Autre).</li>
  <li><strong>Durée</strong> : 45 à 60 minutes pour la configuration initiale.</li>
</ul>

<div class="highlight-box"><strong>À propos du coût OpenAI :</strong> gpt-4o-mini coûte 0,15 $ pour 1M tokens en entrée. Classifier un email de 300 mots consomme environ 500 tokens. 100 emails/jour = 1 500 000 tokens/mois = ~0,23 $ par mois. Rester sur gpt-4o-mini pour ce type de tâche.</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan Free pour tester, Core à 9€/mois pour un usage quotidien</h3>
<p>Le Free (1 000 opérations/mois) suffit pour construire et tester ce scénario. Passe au plan Core à 9€/mois (10 000 opérations) dès que le workflow tourne en production sur ta boîte réelle.</p>
<div class="cta-trial-actions">
<a href="https://www.make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Plan Core dès 9€/mois</span>
</div>
</div>

<h2 id="etape-1">Étape 1 — Créer le scénario dans Make</h2>

<h3>Ouvrir un nouveau scénario</h3>

<p>Connecte-toi sur <a href="https://make.com" target="_blank" rel="noopener">make.com</a>. Dans le menu gauche, clique sur <strong>Scenarios</strong> puis sur le bouton <strong>+ Create a new scenario</strong> en haut à droite.</p>

<p>Un éditeur visuel s'ouvre avec un cercle central vide. C'est là que tu vas construire le workflow module par module.</p>

<div class="highlight-box"><strong>Piège à éviter :</strong> Ne pas utiliser le bouton "Use a template". Pour comprendre chaque paramètre, construire le scénario depuis zéro. Les templates cachent les configurations et rendent le débogage difficile.</div>

<h3>Nommer le scénario</h3>

<p>Clique sur le nom par défaut en haut ("New scenario") et renomme-le : "Classification emails Gmail — IA". Ça paraît anodin. C'est essentiel quand tu en auras 20.</p>

<h2 id="etape-2">Étape 2 — Configurer le déclencheur Gmail</h2>

<h3>Ajouter le module Gmail > Watch Emails</h3>

<p>Clique sur le cercle central dans l'éditeur. Une bibliothèque d'applications s'ouvre. Cherche "Gmail" et sélectionne l'app. Dans la liste des modules, choisis <strong>Watch Emails</strong>.</p>

<p>Make te demande de te connecter à ton compte Gmail via OAuth. Clique <strong>Add</strong>, suis le flux d'autorisation Google, puis reviens sur Make.</p>

<h3>Paramétrer Watch Emails</h3>

<p>Une fois connecté, le module affiche un formulaire de configuration :</p>

<ul>
  <li><strong>Folder</strong> : INBOX (ou un label spécifique si tu veux filtrer en amont)</li>
  <li><strong>Criteria</strong> : All email (pour tout classer) ou Unread email (recommandé)</li>
  <li><strong>Mark email as read when fetched</strong> : Yes</li>
  <li><strong>Maximum number of emails</strong> : 10 (valeur sécurisée pour les premiers tests)</li>
</ul>

<div class="highlight-box"><strong>Piège à éviter :</strong> Mettre "Maximum number of emails" à une valeur trop haute au départ. Si tu as 200 emails non lus, le premier run va consommer 200 opérations Make et générer 200 appels API OpenAI. Commence à 10, augmente après validation.</div>

<h2 id="etape-3">Étape 3 — Connecter le module OpenAI</h2>

<h3>Ajouter OpenAI > Create a Chat Completion</h3>

<p>Clique sur le <strong>+</strong> à droite du module Gmail dans l'éditeur. Cherche "OpenAI" dans la bibliothèque. Sélectionne l'application <strong>OpenAI (ChatGPT, Whisper, DALL-E)</strong>.</p>

<p>Dans la liste des modules disponibles, choisis <strong>Create a Chat Completion</strong>. C'est le module actuel — ne pas utiliser "Create a Completion" qui correspond à l'ancienne API et est en voie de dépréciation.</p>

<h3>Connecter ta clé API</h3>

<p>Clique <strong>Add</strong> dans le champ Connection. Make te demande un nom de connexion et ta clé API OpenAI. Colle la clé depuis <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">platform.openai.com/api-keys</a>. Clique <strong>Save</strong>.</p>

<h3>Choisir le modèle</h3>

<p>Dans le champ <strong>Model</strong>, sélectionne <strong>gpt-4o-mini</strong>. Pour une classification d'emails, c'est le bon équilibre coût/qualité. GPT-4o coûte 15 à 20 fois plus cher pour un résultat quasi identique sur des tâches de classification simple.</p>

<div class="pullquote">gpt-4o-mini pour la classification. GPT-4o pour la rédaction. Ne pas confondre les deux.</div>

<h2 id="etape-4">Étape 4 — Écrire le prompt de classification</h2>

<h3>Configurer le System Message</h3>

<p>Dans le module OpenAI, tu as deux champs de message. Le <strong>System</strong> définit le comportement de l'IA. Le <strong>User</strong> contient le contenu à analyser.</p>

<p>Dans <strong>Messages > Role : System</strong>, colle ce prompt :</p>

<div class="highlight-box"><strong>Prompt System (à copier) :</strong><br><br>
Tu es un assistant de classification d'emails professionnels. Quand tu reçois un email, tu dois retourner UNIQUEMENT un JSON valide avec deux champs :<br>
- "categorie" : une valeur parmi [Client, Facture, Support, Commercial, Autre]<br>
- "priorite" : une valeur parmi [Urgent, Normal, Faible]<br><br>
Règles : Urgent = délai explicite ou problème bloquant. Client = email d'un client connu ou prospect qualifié. Facture = document financier ou relance paiement. Support = demande d'aide technique. Commercial = prospection ou newsletter. Autre = tout le reste.<br><br>
Ne retourne rien d'autre que le JSON. Pas d'explication, pas de texte supplémentaire.</div>

<h3>Configurer le User Message</h3>

<p>Dans <strong>Messages > Role : User</strong>, tu vas mapper les données de l'email. Clique sur le champ et utilise le panneau de mapping Make (la liste de variables à gauche) pour insérer :</p>

<ul>
  <li><strong>Sujet :</strong> <code>{{1.subject}}</code> (sujet de l'email depuis Gmail)</li>
  <li><strong>Expéditeur :</strong> <code>{{1.from[].name}}</code></li>
  <li><strong>Corps :</strong> <code>{{1.snippet}}</code> (ou <code>{{1.body.text}}</code> pour le corps complet)</li>
</ul>

<p>Le message User ressemble à :</p>

<div class="highlight-box"><strong>Message User (structure) :</strong><br>
Sujet : {{1.subject}}<br>
De : {{1.from[].name}} &lt;{{1.from[].value}}&gt;<br>
Corps : {{1.snippet}}</div>

<div class="highlight-box"><strong>Piège à éviter :</strong> Utiliser <code>{{1.body.html}}</code> au lieu de <code>{{1.snippet}}</code>. Le HTML brut d'un email contient des centaines de balises inutiles qui consomment des tokens pour rien. Utiliser <code>snippet</code> (extrait de 200 mots) ou <code>body.text</code> (texte brut).</div>

<h2 id="etape-5">Étape 5 — Ajouter le filtre et le label automatique</h2>

<h3>Parser la réponse JSON</h3>

<p>La réponse d'OpenAI est du texte brut. Make ne comprend pas automatiquement le JSON dedans. Ajoute un module intermédiaire : <strong>Tools > Parse JSON</strong>.</p>

<p>Dans le champ <strong>JSON string</strong>, insère la variable de réponse OpenAI : <code>{{2.choices[].message.content}}</code>. Make va décomposer le JSON en variables utilisables : <code>categorie</code> et <code>priorite</code>.</p>

<h3>Ajouter le Router</h3>

<p>Clique sur le + après le module Parse JSON et ajoute un <strong>Router</strong> (Flow Control > Router). Il crée plusieurs chemins parallèles selon la valeur de <code>categorie</code>.</p>

<p>Pour chaque catégorie, configure un chemin avec une condition :</p>
<ul>
  <li>Chemin 1 — Condition : <code>categorie</code> equals <code>Client</code> → module Gmail "Add Label" avec le label "Client"</li>
  <li>Chemin 2 — Condition : <code>categorie</code> equals <code>Facture</code> → label "Facture"</li>
  <li>Chemin 3 — etc.</li>
</ul>

<h3>Configurer Gmail > Add a Label to an Email</h3>

<p>Dans chaque chemin du Router, ajoute le module <strong>Gmail > Add a Label to an Email</strong>.</p>
<ul>
  <li><strong>Email ID</strong> : <code>{{1.id}}</code> (l'ID de l'email depuis le premier module)</li>
  <li><strong>Label</strong> : sélectionne le label Gmail correspondant dans la liste déroulante</li>
</ul>

<div class="highlight-box"><strong>Piège à éviter :</strong> Les labels Gmail doivent exister AVANT de configurer le module Make. Make ne crée pas de labels à la volée. Crée tous tes labels dans Gmail Settings d'abord.</div>

<h2 id="etape-6">Étape 6 — Tester et programmer le scénario</h2>

<h3>Run Once pour valider</h3>

<p>Avant d'activer le scénario en continu, clique sur <strong>Run once</strong> (bouton en bas à gauche de l'éditeur). Make exécute le scénario une fois sur les emails les plus récents.</p>

<p>Vérifie dans le panneau d'exécution :</p>
<ul>
  <li>Gmail a bien récupéré des emails (nombre d'éléments traités)</li>
  <li>OpenAI a retourné un JSON valide pour chaque email</li>
  <li>Parse JSON a bien extrait <code>categorie</code> et <code>priorite</code></li>
  <li>Le bon label a été appliqué dans Gmail</li>
</ul>

<div class="highlight-box"><strong>Piège à éviter :</strong> OpenAI peut retourner du texte avec le JSON entouré de balises markdown (```json ... ```). Dans ce cas, le Parse JSON va échouer. Solution : ajouter dans le System prompt "Ne pas utiliser de blocs de code markdown. Retourner uniquement le JSON brut."</div>

<h3>Programmer le scénario</h3>

<p>Clique sur <strong>Scheduling</strong> en bas de l'éditeur. Configure l'intervalle : toutes les 15 minutes suffit pour la plupart des usages. Le plan Free Make tourne jusqu'à toutes les 15 minutes. Le plan Core permet des intervalles de 1 minute.</p>

<p>Active le scénario avec le toggle <strong>ON/OFF</strong> en haut à droite. C'est actif.</p>

<h2 id="resultats">Le workflow en action</h2>

<p>Avec ce scénario actif, chaque email entrant dans Gmail est lu par Make dans les 15 minutes, analysé par ChatGPT, et classé avec le bon label — sans intervention. Ce qui prenait 20 à 40 minutes de tri manuel se fait en arrière-plan pendant que tu travailles sur autre chose.</p>

<p>Le coût réel du scénario sur un mois avec 50 emails/jour :</p>
<ul>
  <li><strong>Make Core</strong> : 9 € (10 000 opérations/mois — largement suffisant)</li>
  <li><strong>OpenAI gpt-4o-mini</strong> : environ 0,10 à 0,20 € pour 1 500 emails/mois</li>
  <li><strong>Total</strong> : ~9,20 € par mois pour une boîte mail triée automatiquement</li>
</ul>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/automation_nerd_mk</strong> · r/nocode · Janvier 2025</div>
  </div>
  <div class="reddit-body">"Le truc qui m'a le plus surpris avec Make + OpenAI, c'est la fiabilité. J'attendais 70% de précision, j'ai eu 92% dès la première semaine sans affiner le prompt. Les 8% restants sont des emails ambigus même pour moi."</div>
</div>

<h2 id="pieges">Aller plus loin avec ce scénario</h2>

<p>Le scénario de base classe les emails. On peut l'étendre facilement :</p>
<ul>
  <li><strong>Ajouter une étoile</strong> sur les emails "Urgent" → Gmail > Modify an Email Thread</li>
  <li><strong>Créer une tâche <a href="https://notion.so">Notion</a></strong> pour chaque email "Client" → module Notion > Create a Page</li>
  <li><strong>Envoyer un résumé <a href="https://slack.com">Slack</a></strong> des emails urgents chaque matin à 8h</li>
</ul>

<div class="reddit-quote">
  <div class="reddit-header">
    <div class="reddit-icon"></div>
    <div class="reddit-meta"><strong>u/solopreneur_tools</strong> · r/automation · Mars 2025</div>
  </div>
  <div class="reddit-body">"J'ai ajouté une étape Notion après le label Gmail. Chaque email client déclenche automatiquement une fiche dans ma base CRM Notion. En trois semaines je n'ai plus rien perdu."</div>
</div>

<div class="gem-box">
<h3>La pépite</h3>
<p>Ajouter un champ <code>resume</code> dans le JSON retourné par OpenAI — un résumé en une phrase de l'email. Puis créer un deuxième scénario Make qui compile ces résumés chaque matin et te les envoie par email ou Slack. Tu sais ce qui t'attend avant d'ouvrir ta boîte. Zéro configuration supplémentaire côté Gmail.</p>
</div>

<div class="redflag-box">
<h3>Red flags</h3>
<div class="redflag-item"><strong>Emails HTML complexes</strong> — Les newsletters avec beaucoup de code HTML saturent le prompt. Utiliser <code>snippet</code> ou <code>body.text</code>, jamais <code>body.html</code>.</div>
<div class="redflag-item"><strong>Réponse non-JSON</strong> — OpenAI peut retourner du texte libre si le prompt est mal formulé. Tester avec Run Once avant d'activer. Ajouter "Retourner UNIQUEMENT le JSON brut" dans le System prompt.</div>
<div class="redflag-item"><strong>Limite d'opérations Make</strong> — Le plan Free limite à 1 000 opérations par mois. Avec 5 modules par email et 50 emails/jour, on dépasse en une semaine. Calculer avant de lancer en production.</div>
<div class="redflag-item"><strong>Erreur de mapping</strong> — Les champs Gmail changent selon le type d'email (Gmail normal vs alias). Toujours vérifier les variables dans le panneau d'exécution après Run Once.</div>
</div>

<table class="verdict-table">
  <thead>
    <tr><th>Profil</th><th>Configuration recommandée</th><th>Pourquoi</th></tr>
  </thead>
  <tbody>
    <tr><td>Freelance / solopreneur</td><td>Make Core (9€) + gpt-4o-mini</td><td>Volume faible, coût minimal, résultat immédiat.</td></tr>
    <tr><td>PME avec volume moyen</td><td>Make Pro (16€) + gpt-4o-mini</td><td>Plus d'opérations, intervalles plus courts (1 min).</td></tr>
    <tr><td>Équipe support client</td><td>Make Teams + GPT-4o</td><td>Précision maximale, gestion multi-comptes Gmail.</td></tr>
    <tr><td>Débutant make.com</td><td>Commencer par le template #12155</td><td>Structure prête, personnaliser le prompt seulement.</td></tr>
  </tbody>
</table>

<p>Une fois ce premier workflow Gmail maîtrisé, la logique se transpose facilement ailleurs : notre guide sur <a href="https://reflex-ia.com/blog/5-automatisations-ia-liberer-5h-par-semaine-workflows">5 automatisations IA pour libérer 5h par semaine</a> couvre 5 autres cas d'usage complets avec Make, et <a href="https://reflex-ia.com/blog/poster-automatiquement-linkedin-rss-ia-make-tutoriel">le pipeline RSS + IA pour poster automatiquement sur LinkedIn</a> réutilise exactement la même architecture Make + prompt. Si ta veille concurrentielle te prend encore du temps manuellement, <a href="https://reflex-ia.com/blog/automatiser-veille-concurrentielle-make-chatgpt">ce guide sur l'automatisation de la veille avec Make + ChatGPT</a> t'évite de repartir de zéro. Et si tu te demandes si Make ou n8n est le bon choix pour tes automatisations, <a href="/blog/make-vs-n8n-automatisation-2026/">ce comparatif Make vs n8n 2026</a> compare les prix réels, les agents IA et la souveraineté des données des deux outils.</p>

</div>
</div>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>
<div class="faq-item">
  <h3>Le plan gratuit Make suffit-il pour tester ce scénario ?</h3>
  <p>Oui, pour les tests. Le plan Free inclut 1 000 opérations par mois. Un email traité consomme 4 à 5 opérations (Gmail + OpenAI + Parse JSON + Router + Gmail Label). Soit 200 emails environ avant de dépasser la limite. Idéal pour valider le workflow sur 2 à 3 jours avant de passer au Core.</p>
</div>
<div class="faq-item">
  <h3>Quelle précision atteindre avec ce prompt ?</h3>
  <p>Sur des emails professionnels classiques, le taux de classification correcte dépasse généralement 85 à 90% dès la première semaine. Les cas ambigus (emails multiobjet, langues mixtes) peuvent nécessiter un affinage du prompt avec des exemples explicites dans le System message.</p>
</div>
<div class="faq-item">
  <h3>Ce scénario fonctionne-t-il avec Outlook ?</h3>
  <p>Oui. Make propose un module Microsoft 365 Email > Watch Emails qui fonctionne de la même façon. La configuration OpenAI et le Router restent identiques. Seul le module déclencheur et le module d'ajout de catégorie changent.</p>
</div>
<div class="faq-item">
  <h3>Comment éviter de classer les emails déjà lus ?</h3>
  <p>Dans les paramètres du module Watch Emails, sélectionner "Criteria : Unread email" au lieu de "All email". Make ne traitera que les emails non lus, ce qui évite de reclassifier des emails déjà triés manuellement.</p>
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
      "name": "Le plan gratuit Make suffit-il pour tester ce scénario ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui, pour les tests. Le plan Free inclut 1 000 opérations par mois. Un email traité consomme 4 à 5 opérations. Soit environ 200 emails avant de dépasser la limite — idéal pour valider le workflow sur 2 à 3 jours."
      }
    },
    {
      "@type": "Question",
      "name": "Quelle précision atteindre avec ce prompt de classification ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sur des emails professionnels classiques, le taux de classification correcte dépasse généralement 85 à 90% dès la première semaine. Les cas ambigus nécessitent un affinage du prompt avec des exemples explicites."
      }
    },
    {
      "@type": "Question",
      "name": "Ce scénario fonctionne-t-il avec Outlook ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Oui. Make propose un module Microsoft 365 Email > Watch Emails qui fonctionne de la même façon. Seul le module déclencheur et le module d'ajout de catégorie changent."
      }
    }
  ]
}
</script>

<footer class="article-footer">
<div class="container">
<strong>Automatiser avec Make et l'IA — workflow Gmail</strong> · Make.com + OpenAI gpt-4o-mini · Sources : Make Community, platform.openai.com, Make Templates · Mai 2026
</div>
</footer>

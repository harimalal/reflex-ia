---
title: "Combien coûte OpenClaw ? Prix réel et alternatives (2026)"
sujet: "Agents IA auto-hébergés"
description: "Combien coûte OpenClaw ? Gratuit, mais hébergement, API et heartbeat font grimper la facture de 6 à plus de 500 $ par mois. Prix réel et alternatives."
permalink: combien-coute-openclaw-prix-reel-alternatives-2026
date: 2026-10-23
format: "article"
usage: "Automatisation & agents"
outils: ["OpenClaw", "Hermes Agent"]
categorie: "Agents IA"
tags: ["openclaw", "openclaw prix", "openclaw gratuit", "hermes agent", "agent ia auto-hébergé", "heartbeat", "coût api", "2026"]
readingTime: "23 min"
charte: rich
accent: "#C2410C"
kicker: "AGENTS IA · OCTOBRE 2026"
standfirst: "OpenClaw est gratuit, alors pourquoi des factures de 200 $ par mois ? Réponses : le budget réel ligne par ligne, le piège du heartbeat, le coût de la sécurité et ce que change Hermes Agent."
keywords: ["combien coûte openclaw", "openclaw prix", "openclaw gratuit", "openclaw coût mensuel", "openclaw heartbeat coût", "openclaw vs hermes agent", "openclaw sécurité", "openclaw vps", "openclaw mac mini", "agent ia auto-hébergé coût"]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>OpenClaw est gratuit. Licence MIT, aucun abonnement, environ 392 900 étoiles sur GitHub : c'est le projet open source le plus suivi de sa catégorie. Alors pourquoi trouve-t-on, dans les guides et les fils de discussion, des factures de 200 à 260 $ par mois ?</p>

<p>Parce que « gratuit » ne désigne ici que le logiciel. Il faut aussi une machine qui reste allumée, un modèle d'IA branché dessus, et du temps pour le sécuriser. Selon un guide d'hébergeur, le modèle représente à lui seul plus de 90 % de la dépense dans la plupart des configurations. Les fourchettes publiées vont de 6 $ par mois en usage léger à plus de 500 $ en usage lourd.</p>

<p>Cet article démonte le budget d'OpenClaw ligne par ligne : hébergement, modèle, heartbeat (le battement qui réveille l'agent même quand vous ne lui parlez pas), sécurité. Il compare ensuite avec Hermes Agent, l'alternative open source la plus citée, et indique le moment où un agent cloud comme Manus ou Perplexity Computer devient plus raisonnable.</p>

<p>Un cadrage avant de commencer. Je n'ai pas fait tourner OpenClaw pendant un mois pour mesurer ma propre facture. J'ai recoupé le dépôt GitHub, des guides de coût publiés par des hébergeurs, des rapports de cabinets de sécurité, les bases de vulnérabilités et le tracker d'issues, consultés le 23 octobre 2026. Les chiffres viennent de ces sources, et je signale chaque fois qu'elles se contredisent. Ça arrive souvent.</p>

<div class="highlight-box">
<strong>Ce que vous allez trouver :</strong> le budget réel d'OpenClaw poste par poste (de 6 à plus de 500 $ par mois selon les sources), le calcul en tokens du heartbeat, le coût caché de la sécurité, six réglages pour réduire la facture, et la comparaison avec Hermes Agent et les agents cloud.
</div>

<div class="toc-box">
<strong>Sommaire</strong>
<ul>
<li><a href="#openclaw-definition">1. OpenClaw en deux minutes : ce qu'on installe vraiment</a></li>
<li><a href="#licence-mit">2. Le logiciel est gratuit : ce que la licence MIT change</a></li>
<li><a href="#hebergement">3. Hébergement : vieux laptop, Mac mini, VPS ou service managé</a></li>
<li><a href="#modele">4. Le modèle : là où part 90 % du budget</a></li>
<li><a href="#heartbeat">5. Le heartbeat : le coût que personne ne voit</a></li>
<li><a href="#budgets">6. Combien coûte OpenClaw par mois : quatre budgets types</a></li>
<li><a href="#reduire">7. Réduire la facture : six réglages qui comptent</a></li>
<li><a href="#securite">8. La sécurité est un poste de coût</a></li>
<li><a href="#hermes">9. Hermes Agent : l'alternative qui change la facture ?</a></li>
<li><a href="#cloud">10. Quand l'auto-hébergement n'a plus de sens</a></li>
<li><a href="#verdict">11. Le verdict par profil</a></li>
</ul>
</div>

<div class="needs-framework">
<h3>5 postes pour estimer le coût d'un agent auto-hébergé</h3>
<ul>
<li><span class="need-number">1</span> <strong>Hébergement</strong> — où tourne l'agent : un ordinateur déjà possédé, un VPS à quelques dollars ou un service managé facturé au mois.</li>
<li><span class="need-number">2</span> <strong>Modèle</strong> — une API cloud facturée à l'usage ou un modèle local. C'est le poste qui varie de 1 à 100.</li>
<li><span class="need-number">3</span> <strong>Fréquence</strong> — heartbeats et tâches planifiées : l'agent consomme des tokens même quand vous dormez.</li>
<li><span class="need-number">4</span> <strong>Sécurité</strong> — le temps (et parfois l'argent) pour isoler la machine, mettre à jour et vérifier les skills installées.</li>
<li><span class="need-number">5</span> <strong>Votre temps</strong> — de 15 à 30 minutes d'installation pour un profil à l'aise avec un terminal, puis de la maintenance.</li>
</ul>
</div>

<h2 id="openclaw-definition">OpenClaw en deux minutes : ce qu'on installe vraiment</h2>

<p>OpenClaw est un assistant IA open source, sous licence MIT, qui tourne sur votre propre machine et se pilote depuis les messageries que vous utilisez déjà. C'est la définition du dépôt officiel, et elle explique l'essentiel du budget : un programme qui reste actif, relié à un modèle d'IA.</p>

<p>Au centre, un Gateway local. Il sert de plan de contrôle pour les sessions, les outils, les événements et les connexions aux canaux. Les canaux listés sur le dépôt : Discord, iMessage, Slack, Teams, Telegram et WhatsApp, plus une vingtaine d'autres, dont Google Chat et Signal. Des applications natives existent pour macOS, iOS, Android, Windows et Linux, et elles ajoutent la voix, un canevas, la caméra ou l'écran sur les plateformes qui les gèrent.</p>

<p>Côté modèles, OpenClaw accepte des fournisseurs hébergés et des modèles locaux, échangeables comme des plugins. Claude, Codex et les modèles locaux sont cités en exemple. ClawHub sert de place d'échange pour de nouvelles capacités, le plus souvent des plugins construits avec le SDK du projet.</p>

<p>L'installation tient en une commande. Un script à lancer dans un terminal sur macOS, Linux ou WSL2, un script PowerShell sous Windows, ou <code>npm install -g openclaw@latest --allow-scripts=openclaw</code> si Node.js est déjà là (Node 24.16 ou plus, ou 26.1 et plus). Ensuite, <code>openclaw onboard --install-daemon</code> déclare un service qui reste actif en arrière-plan. Un tutoriel francophone estime l'opération à 15 à 30 minutes pour quelqu'un d'à l'aise avec un terminal.</p>

<div class="pullquote">
Gratuit désigne le logiciel. La facture, elle, dépend de trois choix : où l'agent tourne, quel modèle le pilote, à quelle fréquence il se réveille.
</div>

<p>Que fait-il concrètement ? Les guides francophones le résument ainsi : envoyer des e-mails, gérer un agenda, exécuter des commandes shell, lire et écrire des fichiers, le tout depuis une conversation WhatsApp ou Telegram. C'est précisément ce qui le rend utile, et ce qui impose de réfléchir à la sécurité avant de parler de budget.</p>

<p>Un mot sur l'historique, parce qu'il explique les noms qui traînent dans les anciens tutoriels. Le projet est apparu en novembre 2025 sous le nom Warelay, puis Clawdbot, puis Moltbot, avant de devenir OpenClaw le 30 janvier 2026. Plusieurs sources relient le premier changement à une objection d'Anthropic, le nom Clawdbot ressemblant trop à Claude. Son créateur, Peter Steinberger, a ensuite rejoint OpenAI en février 2026, selon des sources secondaires : un guide précise qu'OpenAI l'a recruté sans racheter OpenClaw. Le dépôt indique que le projet est supervisé par l'OpenClaw Foundation, une organisation indépendante à but non lucratif (501(c)(3)).</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#E5484D;">Oc</div>
<div class="tool-card-meta">
<div class="tool-card-name">OpenClaw</div>
<div class="tool-card-type">Assistant IA open source auto-hébergé</div>
</div>
<div class="tool-score"><div class="tool-score-num">392,9 k</div><span class="tool-score-label">étoiles GitHub, 23 oct. 2026</span></div>
</div>

<p>Licence MIT, Gateway local, plus de vingt canaux de messagerie, applications natives sur cinq systèmes, modèles hébergés ou locaux interchangeables. Le dépôt compte environ 82 600 forks.</p>

<div class="ratings-block">
<p>G2 et Capterra : aucune fiche trouvée pour OpenClaw. Signal de popularité : environ 392 900 étoiles et 82 600 forks sur GitHub. Signal de sécurité : CVE-2026-25253 (exécution de code en un clic) corrigée dans la version 2026.1.29, selon Kaspersky.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Licence MIT, aucun abonnement logiciel</li>
<li><span class="pro-dot"></span>20+ canaux de messagerie et apps natives</li>
<li><span class="pro-dot"></span>Modèles cloud ou locaux interchangeables</li>
<li><span class="pro-dot"></span>Écosystème de skills et de plugins très large</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Outils exécutés sur la machine hôte sans bac à sable configuré</li>
<li><span class="con-dot"></span>Skills malveillantes recensées sur ClawHub</li>
<li><span class="con-dot"></span>Coût d'API très variable, heartbeat compris</li>
<li><span class="con-dot"></span>Mémoire entre sessions à configurer soi-même</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>OpenClaw est le plus large des agents open source, et le plus exposé. Il récompense ceux qui acceptent de le configurer, pas ceux qui veulent l'allumer et l'oublier.</div>
<div class="tool-examples">Dépôt officiel : <a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener">github.com/openclaw/openclaw</a></div>
</div>

<h2 id="licence-mit">Le logiciel est gratuit : ce que la licence MIT change</h2>

<p>Oui, OpenClaw est gratuit à télécharger, à modifier et à redistribuer. Tous les guides de coût consultés s'accordent sur ce point, et la licence MIT ne laisse aucune ambiguïté : pas d'abonnement, pas de paiement par siège, pas de fonction réservée à une offre payante.</p>

<div class="pullquote">
Une licence MIT donne le code, pas un service : personne ne vous garantit une mise à jour de sécurité à une date précise.
</div>

<p>Ce que la licence ne donne pas, en revanche, c'est un service. Personne ne vous garantit une disponibilité, des mises à jour de sécurité livrées à une date précise ou un interlocuteur au téléphone. Vous installez, vous mettez à jour, vous surveillez. Pour une personne à l'aise avec un terminal, c'est un compromis acceptable. Pour une équipe qui veut déléguer la maintenance, c'est un coût de plus à chiffrer.</p>

<p>Un détail de confidentialité mérite une ligne, parce qu'il concerne ce « gratuit » : par défaut, OpenClaw envoie une vérification de version quotidienne. Les statistiques d'usage anonymes sont, elles, désactivées sauf accord explicite. Le réglage <code>update.checkOnStart: false</code> coupe les deux, d'après le dépôt officiel.</p>

<p>Dernier point : comme aucune entreprise ne vend OpenClaw lui-même, le marché s'est organisé autour. Des hébergeurs proposent des instances managées, de 29 à 239 $ par mois chez un vendeur, 55 $ chez KiloClaw. Ces prix rémunèrent l'hébergement et le confort, pas le logiciel. Ils expliquent aussi pourquoi les guides de coût les plus détaillés sont écrits par des vendeurs d'hébergement : leurs chiffres sont utiles, mais jamais neutres.</p>

<h2 id="hebergement">Hébergement : vieux laptop, Mac mini, VPS ou service managé</h2>

<p>L'hébergement d'OpenClaw coûte de 0 à 25 $ par mois dans la plupart des cas, et nettement plus pour un service managé. Les estimations convergent autour de 4 à 25 $ par mois pour un serveur qu'on administre soi-même, et à 0 $ si on réutilise un vieux laptop ou un Mac mini.</p>

<p>Le VPS générique tourne autour de 4 à 10 $ par mois. Contabo publie des paliers de 4,50 $ par mois pour un usage personnel jusqu'à 25 $ pour une équipe. Attention aux renouvellements : un guide d'hébergeur prévient qu'un plan à 4 $ peut passer à 10 ou 12 $ à l'échéance du premier terme.</p>

<p>Le Mac mini est devenu le symbole de cette catégorie, et ses limites sont documentées. Une machine à 16 Go suffit pour une installation neuve. Importer un historique de conversations ou faire tourner de longues sessions avec des plugins de mémoire pousse vers 64 Go, d'après un guide de mai 2026. Un autre rappelle que la mémoire unifiée est soudée et qu'elle ne pourra pas être augmentée plus tard. La principale raison d'acheter plus de mémoire, c'est de faire tourner des modèles locaux : OpenClaw lui-même consomme des modèles cloud par défaut.</p>

<table class="comparison-table">
<thead><tr><th>Option</th><th>Coût mensuel relevé</th><th>Ce qu'il faut savoir</th></tr></thead>
<tbody>
<tr><td>Vieux laptop ou Mac mini déjà possédé</td><td>0 $ (hors électricité)</td><td>Pas de frais d'hébergement ; la machine doit rester allumée et connectée</td></tr>
<tr><td>VPS générique administré soi-même</td><td>4 à 10 $</td><td>Renouvellement parfois plus cher (4 $ à 10-12 $ cité par un hébergeur)</td></tr>
<tr><td>VPS Contabo (paliers publiés)</td><td>4,50 à 25 $</td><td>Du palier personnel au palier équipe</td></tr>
<tr><td>Mac mini neuf (16 à 64 Go)</td><td>Achat unique</td><td>Mémoire soudée, non extensible ; utile surtout pour les modèles locaux</td></tr>
<tr><td>Hébergement managé</td><td>29 à 239 $ (un vendeur) ; 55 $ chez KiloClaw</td><td>Les tokens du modèle se paient en plus</td></tr>
</tbody>
</table>

<div class="pricing-block">
<div class="pricing-block-title">Hébergement d'OpenClaw : paliers relevés</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Matériel existant</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">Vieux laptop ou Mac mini déjà là</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Le plus courant</div>
<div class="pricing-plan-name">VPS auto-administré</div>
<div class="pricing-plan-price">4 à 25 $<span>/mois</span></div>
<div class="pricing-plan-note">De 4,50 $ (personnel) à 25 $ (équipe) chez Contabo</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Managé</div>
<div class="pricing-plan-price">29 à 239 $<span>/mois</span></div>
<div class="pricing-plan-note">55 $ chez KiloClaw, tokens en plus</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester OpenClaw</div>
<h3>Gratuit, sans carte bancaire : le logiciel se télécharge depuis GitHub</h3>
<p>Licence MIT, aucun abonnement. Comptez l'hébergement et l'API du modèle en plus, et 15 à 30 minutes d'installation si vous êtes à l'aise avec un terminal.</p>
<div class="cta-trial-actions">
<a href="https://github.com/openclaw/openclaw" class="cta-trial-button" target="_blank" rel="noopener">Voir OpenClaw sur GitHub →</a>
<span class="cta-trial-note">Logiciel gratuit, hébergement et API en sus</span>
</div>
</div>

<h2 id="modele">Le modèle : là où part 90 % du budget</h2>

<p>La facture d'OpenClaw dépend d'abord du modèle d'IA qu'on lui branche. Un guide de coût affirme que le modèle représente plus de 90 % du total pour la plupart des configurations : l'hébergement à 5 $ pèse peu face à une API facturée à l'usage.</p>

<p>Les fourchettes publiées dessinent trois zones. En usage léger, de 6 à 13 $ par mois selon CometAPI, environ 7 $ selon Fast.io. Pour une petite entreprise ou une équipe, de 25 à 100 $. En automatisation lourde ou avec un modèle haut de gamme, de 100 à 500 $ et plus, avec une valeur extrême à 3 600 $ relevée chez ClawdHost, que je range parmi les exceptions.</p>

<p>Un cas précis circule : le même agent branché sur Claude Opus ou GPT-5.4, avec les réglages de heartbeat par défaut, atteindrait « tranquillement » 200 à 260 $ par mois selon une source. À l'autre bout, un modèle économique comme Gemini 2.5 Flash Lite est annoncé à 1 à 3 $ par mois. L'écart de 1 à 100 entre ces deux lignes est le vrai sujet de cet article.</p>

<p>Y a-t-il une sortie par le haut ? Oui : les modèles locaux, via Ollama par exemple, ramènent le coût d'API à zéro. Mais ils déplacent le problème vers le matériel, et vers la qualité des réponses. Un modèle local sur un portable de cinq ans ne tient pas la comparaison avec un modèle de pointe pour des tâches de plusieurs étapes.</p>

<figure class="workflow-figure">
<div class="wf-label">Budget mensuel d'OpenClaw : les fourchettes relevées (en dollars)</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 330" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;" role="img" aria-label="Fourchettes de coût mensuel d'OpenClaw : usage léger de 6 à 13 dollars, Hermes Agent de 5 à 80 dollars, petite entreprise de 25 à 100 dollars, hébergement managé de 29 à 239 dollars, usage lourd de 100 à 500 dollars et plus.">
<rect x="0" y="0" width="800" height="330" fill="#ffffff"/>
<g stroke="#e8e8e5" stroke-width="1">
<line x1="260" y1="36" x2="260" y2="268"/>
<line x1="364" y1="36" x2="364" y2="268"/>
<line x1="468" y1="36" x2="468" y2="268"/>
<line x1="572" y1="36" x2="572" y2="268"/>
<line x1="676" y1="36" x2="676" y2="268"/>
<line x1="780" y1="36" x2="780" y2="268"/>
</g>
<g font-family="Arial, sans-serif" font-size="11" fill="#666666" text-anchor="middle">
<text x="260" y="286">0 $</text>
<text x="364" y="286">100 $</text>
<text x="468" y="286">200 $</text>
<text x="572" y="286">300 $</text>
<text x="676" y="286">400 $</text>
</g>
<g font-family="Arial, sans-serif" font-size="12" fill="#222222">
<text x="16" y="66">OpenClaw, usage léger</text>
<text x="16" y="116">Hermes Agent (estimation)</text>
<text x="16" y="166">OpenClaw, PME ou équipe</text>
<text x="16" y="216">Hébergement managé seul</text>
<text x="16" y="266">OpenClaw, usage lourd</text>
</g>
<rect x="266" y="50" width="10" height="22" rx="4" fill="#00B388"/>
<rect x="265" y="100" width="78" height="22" rx="4" fill="#0F766E"/>
<rect x="286" y="150" width="78" height="22" rx="4" fill="#3B8BD4"/>
<rect x="290" y="200" width="219" height="22" rx="4" fill="#8D6E63"/>
<rect x="364" y="250" width="416" height="22" rx="4" fill="#E5484D"/>
<g font-family="Arial, sans-serif" font-size="11" fill="#222222">
<text x="284" y="66">6 à 13 $</text>
<text x="350" y="116">5 à 80 $</text>
<text x="372" y="166">25 à 100 $</text>
<text x="516" y="216">29 à 239 $ (tokens en plus)</text>
<text x="486" y="266" fill="#ffffff">100 à 500 $ et plus</text>
</g>
</svg>
<figcaption>Données : CometAPI, Fast.io et ClawdHost pour OpenClaw ; guide Hostinger pour Hermes Agent ; vendeurs d'hébergement managé. Fourchettes d'éditeurs d'hébergement, pas des mesures indépendantes.</figcaption>
</figure>

<div class="gem-box">
<strong>La pépite :</strong> le réglage qui pèse le plus sur la facture n'est pas le choix du modèle, c'est la taille du contexte envoyé à chaque réveil de l'agent. D'après un guide de mai 2026, passer le heartbeat en <code>isolatedSession</code> et <code>lightContext</code> ramène chaque exécution de l'ordre de 100 000 tokens à quelques milliers. Presque aucun comparatif n'en parle.
</div>

<h2 id="heartbeat">Le heartbeat : le coût que personne ne voit</h2>

<p>Le heartbeat est le mécanisme qui réveille OpenClaw à intervalle régulier pour vérifier s'il a quelque chose à faire, même quand vous ne lui avez rien demandé. Chaque réveil envoie du contexte au modèle, donc consomme des tokens, donc coûte de l'argent. C'est le poste de dépense le plus facile à oublier.</p>

<p>L'intervalle par défaut dépend de la source. Un guide parle de 10 minutes avec le modèle principal. Un guide plus récent de mai 2026 donne 30 minutes, ou une heure si l'authentification passe par OAuth Anthropic. Un troisième document reprend les 30 et 60 minutes. Les sources se contredisent et les réglages ont pu évoluer entre leurs dates : vérifiez votre configuration plutôt que de croire un chiffre.</p>

<p>Un utilisateur a rapporté environ 6 $ sur deux jours alors qu'il ne s'adressait pas à l'agent, qu'il attribue aux heartbeats nocturnes. Ce n'est pas une mesure contrôlée, mais le mécanisme est réel : un agent inactif consomme quand même.</p>

<table class="comparison-table">
<thead><tr><th>Intervalle du heartbeat</th><th>Réveils par jour</th><th>Tokens par jour à 100 000 par réveil</th><th>Tokens par jour à 3 000 par réveil</th></tr></thead>
<tbody>
<tr><td>10 minutes</td><td>144</td><td>14,4 millions</td><td>432 000</td></tr>
<tr><td>30 minutes</td><td>48</td><td>4,8 millions</td><td>144 000</td></tr>
<tr><td>1 heure</td><td>24</td><td>2,4 millions</td><td>72 000</td></tr>
</tbody>
</table>

<p>Ce tableau est de l'arithmétique, pas une mesure : 100 000 tokens est l'ordre de grandeur cité par un guide pour un réveil avec le contexte complet, et 3 000 tokens est mon hypothèse pour « quelques milliers » une fois <code>lightContext</code> activé. Le facteur de réduction, lui, est solide : de 14,4 millions à 432 000 tokens par jour, soit un rapport de 33. Ce que chaque token coûte dépend ensuite du modèle choisi et du cache de prompt du fournisseur.</p>

<p>Le tracker du projet montre que le sujet est ouvert. Trois entrées parlent d'elles-mêmes.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Issue #159329</strong> · GitHub, openclaw/openclaw · clôturée le 27 septembre 2026</div>
</div>
<div class="reddit-body">« Heartbeat runaway: agent loops exec("NO_REPLY") ~900 times across repeated heartbeat runs… »</div>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Issue #161208</strong> · GitHub, openclaw/openclaw · ouverte le 29 septembre 2026, 5 commentaires</div>
</div>
<div class="reddit-body">« Main-session heartbeats never reuse the Anthropic prompt cache… »</div>
</div>

<p>La première décrit une boucle d'environ 900 appels sur des réveils répétés, aujourd'hui clôturée. La seconde signale que les heartbeats de la session principale ne profitent jamais du cache de prompt d'Anthropic, ce qui veut dire qu'aucune remise de cache ne s'applique sur ces réveils tant que le problème reste ouvert. Une troisième, clôturée le 4 octobre 2026, signalait que les compteurs de coût omettaient certains tours sans livraison : la télémétrie sous-estimait alors la dépense.</p>

<p>Retenez la conséquence pratique : ne vous fiez pas uniquement aux tableaux de bord d'OpenClaw pour mesurer votre facture. Regardez la page de consommation de votre fournisseur d'API, et fixez-y une limite mensuelle. Une demande ouverte le 21 octobre 2026 réclame d'ailleurs un « contrat de budget » optionnel avec attribution des coûts par surface (agent, canal, tâche planifiée, sous-agent), ce qui suggère que ce garde-fou n'existe pas encore sous cette forme.</p>

<h2 id="budgets">Combien coûte OpenClaw par mois : quatre budgets types</h2>

<p>OpenClaw coûte entre 0 et 13 $ par mois pour un usage personnel soigné, entre 25 et 100 $ pour un petit commerce ou une équipe, et plus de 100 $ dès qu'on branche un modèle haut de gamme sans réglage. Voici les quatre profils qui ressortent des guides, avec leur source.</p>

<table class="comparison-table">
<thead><tr><th>Profil</th><th>Hébergement</th><th>Modèle</th><th>Total mensuel relevé</th></tr></thead>
<tbody>
<tr><td>Curieux, matériel existant</td><td>0 $</td><td>Modèle local (Ollama)</td><td>0 $, hors matériel et électricité</td></tr>
<tr><td>Usage personnel léger</td><td>0 à 10 $</td><td>Modèle économique (1 à 3 $ pour Gemini 2.5 Flash Lite)</td><td>6 à 13 $ (CometAPI) ; environ 7 $ (Fast.io)</td></tr>
<tr><td>Indépendant ou PME</td><td>4,50 à 25 $</td><td>Variable selon la fréquence</td><td>25 à 100 $ (CometAPI)</td></tr>
<tr><td>Usage intensif, modèle premium</td><td>25 $ et plus</td><td>Claude Opus, GPT-5.4</td><td>100 à 500 $ et plus ; 200 à 260 $ avec heartbeat par défaut (une source)</td></tr>
</tbody>
</table>

<p>Sur l'année, la différence se lit mieux. À 7 $ par mois, on reste autour de 84 $ par an. À 100 $, on atteint 1 200 $. À 500 $, 6 000 $. Un agent qui vous fait gagner une heure par semaine ne justifie pas la même dépense qu'un agent qui remplace une tâche quotidienne, et c'est la question à se poser avant d'installer quoi que ce soit.</p>

<p>Un conseil de lecteur méfiant : la majorité des guides de coût sont publiés par des vendeurs d'hébergement ou d'API (CometAPI, Kilo, Agent37, ClawdHost, gradually.ai). Leurs fourchettes peuvent pencher dans le sens de leur offre. Je n'ai trouvé aucune donnée indépendante et auditée sur les dépenses réelles des utilisateurs. Prenez ces budgets comme des ordres de grandeur, pas comme des promesses.</p>

<h2 id="reduire">Réduire la facture : six réglages qui comptent</h2>

<p>On réduit la facture d'OpenClaw en agissant sur trois leviers : le modèle utilisé pour les tâches de fond, la taille du contexte envoyé à chaque réveil et le plafond de dépense chez le fournisseur. Les six réglages ci-dessous viennent des guides les plus détaillés, plus deux précautions de bon sens.</p>

<p><strong>1. Un modèle économique pour le heartbeat.</strong> Les guides s'accordent : faire tourner les réveils sur un petit modèle (Haiku est cité) et garder le modèle puissant pour les vraies tâches. L'agent n'a pas besoin d'un modèle de pointe pour constater qu'il n'y a rien à faire.</p>

<p><strong>2. <code>isolatedSession</code> et <code>lightContext</code>.</strong> Ces deux options font passer chaque réveil de l'ordre de 100 000 tokens à quelques milliers, d'après le guide de mai 2026. Une estimation du même ordre place le coût quotidien autour de 0,015 $ avec Haiku et <code>lightContext</code> : c'est une projection, pas une mesure.</p>

<p><strong>3. Un intervalle plus long.</strong> Passer de 10 minutes à une heure divise le nombre de réveils par six (144 contre 24 par jour). Si l'agent n'a pas besoin de réagir à l'instant, c'est le réglage le plus simple.</p>

<p><strong>4. Un modèle local pour les tâches répétitives.</strong> Ollama ramène l'API à zéro, au prix d'un matériel adapté. Sur une machine avec peu de mémoire, c'est déconseillé.</p>

<p><strong>5. Une limite mensuelle chez le fournisseur d'API.</strong> Ce n'est pas un réglage OpenClaw, c'est une protection placée en amont. Une boucle comme celle de l'issue #159329 se paie en vrais dollars ; une limite de dépense la transforme en simple interruption.</p>

<p><strong>6. Écrire l'important dans des fichiers.</strong> Plusieurs guides avertissent que la compaction du contexte peut faire perdre des détails de conversation. Ce qui compte (préférences, consignes permanentes) doit vivre dans des fichiers que l'agent relit, pas dans l'historique de chat. C'est aussi un moyen d'éviter de renvoyer le même long contexte à chaque appel.</p>

<div class="redflag-box">
<strong>Red flags à éviter</strong>
<ul>
<li>❌ <strong>Modèle premium + réglages par défaut :</strong> une source chiffre l'addition à 200-260 $ par mois avec Claude Opus ou GPT-5.4 et un heartbeat non réglé.</li>
<li>❌ <strong>Aucun plafond chez le fournisseur d'API :</strong> les boucles et les réveils répétés se facturent. Fixez une limite avant de brancher l'agent sur vos messageries.</li>
<li>❌ <strong>Hébergement bon marché sans regarder le renouvellement :</strong> un plan à 4 $ peut passer à 10-12 $ après le premier terme, d'après un hébergeur.</li>
<li>❌ <strong>Navigateur et onglets laissés ouverts :</strong> un auteur rapporte une forte consommation de mémoire par des onglets non fermés, ce qui pèse sur un petit serveur.</li>
</ul>
</div>

<h2 id="securite">La sécurité est un poste de coût</h2>

<p>OpenClaw demande du temps de sécurisation, et ce temps est un coût réel : l'agent lit vos fichiers, vos e-mails et lance des commandes, donc une faille se paie plus cher qu'une facture d'API. Les rapports de 2026 sont nets sur ce point.</p>

<p>Première famille : les vulnérabilités du logiciel. CVE-2026-25253, une exécution de code en un clic, est notée 8,8 selon la plupart des sources (9,1 chez l'une d'elles). Kaspersky indique qu'elle a été corrigée dans la version 2026.1.29. Les descriptions du mécanisme divergent : un lien piégé qui vole un jeton d'authentification dans un cas, une skill empaquetée qui s'échappe du bac à sable à l'installation dans l'autre. Plusieurs autres CVE sont citées par un blog (injection de commande, SSRF, traversée de répertoire, exécution de code par injection de prompt), mais ce tableau n'est corroboré que par une source.</p>

<p>Seconde famille : la chaîne d'approvisionnement. Koi Security a audité les 2 857 skills de ClawHub à l'époque de son enquête et en a identifié 341 malveillantes, dont 335 liées à une même opération baptisée ClawHavoc, qui diffusait surtout le voleur de mots de passe macOS Atomic Stealer. Bitdefender place le chiffre plus haut, autour de 900 paquets, soit environ 20 % de l'écosystème. Pour publier, il suffisait d'un compte GitHub vieux d'une semaine. Un scan VirusTotal a été ajouté depuis, mais il ne détecte pas les skills qui reposent sur de l'injection de prompt.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Dépôt officiel openclaw/openclaw</strong> · section sécurité du README (paraphrase)</div>
</div>
<div class="reddit-body">Les messages entrants sont à traiter comme une entrée non fiable, et les outils s'exécutent sur la machine hôte pour la session principale tant que le bac à sable n'est pas configuré.</div>
</div>

<p>Le README lui-même recommande de traiter les messages entrants comme non fiables, d'appairer les expéditeurs inconnus (<code>openclaw pairing approve</code>) et de lire le guide de sécurité, le guide d'exposition distante et celui du bac à sable avant de connecter d'autres personnes. Un tutoriel francophone ajoute un réglage concret : passer l'hôte du canevas de 0.0.0.0 à 127.0.0.1 pour ne pas exposer l'interface sur Internet, et activer le mode de consentement.</p>

<p>Le point d'honnêteté : l'ancienneté joue. Un cabinet décrit OpenClaw comme un projet qui a hérité d'un modèle permissif au départ, corrigé après des incidents publics. Un test de Firecrawl a aussi constaté que, en mode <code>--local</code> à un seul tour, il exécutait des commandes shell sans demander, ce qui montre que la barrière d'approbation dépend de la configuration. À l'inverse, certains font remarquer qu'un projet très utilisé est aussi un projet très audité : le volume de CVE reflète en partie le nombre de chercheurs qui le regardent.</p>

<div class="pullquote">
Le temps passé à sécuriser une machine ne figure sur aucune facture, mais il fait partie du prix d'OpenClaw.
</div>

<p>Que faire concrètement ? Isoler la machine (un serveur dédié ou une machine qu'on peut réinitialiser), configurer le bac à sable, n'installer que des skills dont on a lu le code, mettre à jour dès qu'une correction sort, et ne jamais exposer le Gateway à Internet sans avoir lu le guide d'exposition. À mon avis, il faut compter une demi-journée la première fois et quelques minutes par mois ensuite. Ce temps n'apparaît sur aucune facture, mais il fait partie du prix.</p>

<h2 id="hermes">Hermes Agent : l'alternative qui change la facture ?</h2>

<p>Hermes Agent est l'alternative open source la plus citée à OpenClaw : même licence MIT, même logique d'agent auto-hébergé, mais avec une mémoire qui apprend. Il est développé par Nous Research et se présente comme « l'agent IA qui s'améliore tout seul ».</p>

<p>Sur GitHub, il affiche environ 256 500 étoiles et 56 100 forks, contre 392 900 étoiles pour OpenClaw. Des sources divergent sur l'adoption réelle : l'une affirme qu'Hermes aurait dépassé OpenClaw sur les classements d'usage d'OpenRouter, une autre rappelle que les étoiles favorisent toujours OpenClaw. Aucune de ces mesures n'est un classement de qualité.</p>

<p>Ce qui le distingue tient en quelques fonctions documentées sur son dépôt. Une mémoire que l'agent entretient lui-même, avec des rappels réguliers pour retenir ce qui compte. Des skills qu'il crée après les tâches complexes puis améliore à l'usage, compatibles avec le standard agentskills.io. Une recherche plein texte entre les sessions, avec résumé par le modèle. Un planificateur intégré où l'on décrit les tâches en langage naturel. Des sous-agents isolés. Six backends d'exécution : local, Docker, SSH, Modal, Daytona et Vercel Sandbox.</p>

<p>Les canaux sont moins nombreux : Telegram, Discord, Slack, WhatsApp, Signal et la ligne de commande, via un seul processus Gateway, plus l'e-mail et Home Assistant. Pour les modèles, le dépôt cite Nous Portal (plus de 300 modèles), OpenRouter, OpenAI et des points d'accès personnalisés.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#0F766E;">He</div>
<div class="tool-card-meta">
<div class="tool-card-name">Hermes Agent</div>
<div class="tool-card-type">Agent IA open source à mémoire persistante</div>
</div>
<div class="tool-score"><div class="tool-score-num">256,5 k</div><span class="tool-score-label">étoiles GitHub, 23 oct. 2026</span></div>
</div>

<p>Développé par Nous Research, sous licence MIT. Mémoire curatée par l'agent, skills créées et affinées à l'usage, planificateur intégré, six backends d'exécution, installation par script ou par <code>hermes setup --portal</code>.</p>

<div class="ratings-block">
<p>G2 et Capterra : aucune fiche trouvée. GitHub : environ 256 500 étoiles et 56 100 forks. Sécurité : CVE-2026-9353 dans le scanner de skills (versions jusqu'à 2026.4.23), publiée le 24 mai 2026, notée entre 5,5 et 7,3 selon les bases.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Mémoire et skills qui s'améliorent avec l'usage</li>
<li><span class="pro-dot"></span>Import depuis OpenClaw en une commande</li>
<li><span class="pro-dot"></span>Planificateur intégré en langage naturel</li>
<li><span class="pro-dot"></span>Six backends, dont Docker et Modal</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Moins de canaux que OpenClaw</li>
<li><span class="con-dot"></span>Plus jeune : lancé début 2026</li>
<li><span class="con-dot"></span>Coût d'API toujours variable, cache de prompt à surveiller</li>
<li><span class="con-dot"></span>Une CVE publiée sur le scanner de skills</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Hermes Agent ne supprime pas le coût d'API, il le rend plus lisible si vos tâches se répètent sur des mois. Choisissez-le pour la mémoire, pas pour économiser.</div>
<div class="tool-examples">Dépôt officiel : <a href="https://github.com/NousResearch/hermes-agent" target="_blank" rel="noopener">github.com/NousResearch/hermes-agent</a></div>
</div>

<p>Combien coûte-t-il ? Un guide Hostinger estime le total entre 5 et 80 $ par mois : de 4 à 25 $ pour le VPS, de 2 à 60 $ pour les appels d'API, et un abonnement Nous Portal optionnel à 0 $ (palier gratuit) ou 20 $ (palier Plus avec outils intégrés). Un guide Fast.io le place de 0 $ (matériel local avec Ollama) à plus de 80 $ (VPS et modèle de pointe). Ces chiffres viennent encore d'hébergeurs, et je n'ai pas trouvé de grille officielle de Nous Research pour le Portal.</p>

<div class="pricing-block">
<div class="pricing-block-title">Budget mensuel de Hermes Agent selon les guides</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Local</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">Matériel existant et modèle Ollama</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Estimation Hostinger</div>
<div class="pricing-plan-name">VPS + API</div>
<div class="pricing-plan-price">5 à 80 $<span>/mois</span></div>
<div class="pricing-plan-note">VPS 4-25 $, API 2-60 $, Portal Plus 20 $ en option</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Cloud + modèle de pointe</div>
<div class="pricing-plan-price">80 $ et plus<span>/mois</span></div>
<div class="pricing-plan-note">Selon Fast.io</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Hermes Agent</div>
<h3>Gratuit sous licence MIT : installation par script ou <code>hermes setup --portal</code></h3>
<p>Le logiciel ne coûte rien. Vous payez l'hébergement et le modèle ; le Nous Portal propose un palier gratuit et un palier Plus d'après un guide d'hébergeur, à vérifier chez Nous Research.</p>
<div class="cta-trial-actions">
<a href="https://github.com/NousResearch/hermes-agent" class="cta-trial-button" target="_blank" rel="noopener">Voir Hermes Agent sur GitHub →</a>
<span class="cta-trial-note">Logiciel gratuit, hébergement et API en sus</span>
</div>
</div>

<p>Pour un utilisateur d'OpenClaw, la bonne nouvelle est la migration. Le dépôt documente <code>hermes import-agent openclaw</code> (l'ancienne commande <code>hermes claw migrate</code> fonctionne encore), à lancer après <code>hermes plugins install agent-importers</code>. L'option <code>--dry-run</code> montre ce qui serait repris avant d'y toucher, et <code>--migrate-secrets</code> importe en plus les clés d'API autorisées. Ce qui passe : le fichier de persona SOUL.md, les mémoires MEMORY.md et USER.md, les skills créées par l'utilisateur, la liste des commandes autorisées, les réglages de messagerie, certaines clés d'API et les instructions AGENTS.md.</p>

<p>Côté sécurité, plusieurs comparatifs présentent Hermes comme plus prudent par défaut : un cabinet évoque sept couches documentées, une étude académique note un scanner de plus de 65 règles qui bloque des motifs de commandes shell à l'installation d'une skill. Mais Hostinger conclut qu'aucun des deux n'a un historique de sécurité nettement meilleur, et la CVE-2026-9353 touche précisément ce scanner, avec un correctif référencé dans la version 0.15.0 selon une base. Quant au coût, le tracker de Hermes contient lui aussi des entrées sur le cache : l'issue #140758, ouverte le 17 octobre 2026, décrit une perte d'environ 400 000 tokens de cache chaud sur Nous.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Issue #140758</strong> · GitHub, NousResearch/hermes-agent · ouverte le 17 octobre 2026, 2 commentaires</div>
</div>
<div class="reddit-body">« Same-model background review and next foreground turn lose ~400k warm cache tokens on Nous (98% → 4% → 4%) »</div>
</div>

<p>Faut-il donc choisir l'un ou l'autre ? Les discussions relayées par des blogs décrivent plutôt deux outils complémentaires : OpenClaw pour la largeur des canaux et de l'écosystème, Hermes pour la mémoire qui s'accumule. Un guide résume le critère : si votre travail s'étale sur des mois, Hermes est le pari le plus sûr ; si chaque tâche est autonome, la mémoire d'OpenClaw suffit.</p>

<h2 id="cloud">Quand l'auto-hébergement n'a plus de sens</h2>

<p>L'auto-hébergement n'a pas de sens si vous ne voulez ni administrer un serveur ni exposer vos fichiers à un agent qui exécute des commandes. Dans ce cas, trois familles d'outils existent, avec des coûts et des risques très différents.</p>

<p>Manus est un agent cloud généraliste. Le plan gratuit donne 300 crédits par jour. Le plan Pro démarre à 20 $ par mois pour 4 000 crédits, avec des paliers à 40 $ (8 000 crédits) et 200 $ (40 000 crédits), et les crédits expirent chaque mois. Il obtient 4,3/5 sur G2 (55+ avis) mais 1,2/5 sur Trustpilot (209+ avis), avec des plaintes récurrentes sur les crédits consommés par des tâches échouées et sur la facturation. Autre inconnue : le rachat par Meta annoncé le 29 décembre 2025 aurait été bloqué par la Chine en 2026 selon la plupart des sources.</p>

<p>Perplexity Computer est un agent cloud qui orchestre 19 modèles dans un bac à sable isolé. Il demande le plan Max à 200 $ par mois (167 $ en annuel) pour 10 000 crédits mensuels, ce qui représente, avec 100 à 300 crédits par tâche complexe selon une source, de 33 à 100 tâches par mois. Il n'a pas d'accès au système local de l'ordinateur, ce qui est un avantage de sécurité et une limite fonctionnelle.</p>

<p>Dust vise les équipes. Son plan Pro est annoncé à 30 $ par siège et par mois (24 $ en annuel) avec 8 000 crédits, le plan Max à 150 $, et l'offre Enterprise sur devis, d'après des agrégateurs. L'éditeur met en avant SOC 2 Type II, la conformité RGPD et le choix d'une résidence des données UE ou US : des affirmations de l'éditeur, à vérifier dans sa documentation de confiance. L'ancien forfait à 29 € par utilisateur avec messages illimités a été remplacé par des crédits mi-2026.</p>

<p>Enfin, si vous faites déjà tourner un ou plusieurs agents et que la facture vous inquiète, Paperclip ajoute une couche de pilotage : budgets par agent, alertes et pauses automatiques, points de validation, pour OpenClaw, Hermes Agent, Claude Code, Codex ou Gemini CLI. Son README précise qu'un budget peut être dépassé avant que l'arrêt prenne effet. Le détail de ces outils, avec scores et red flags, se trouve dans notre <a href="/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/">comparatif OpenClaw, Hermes Agent ou Manus</a>.</p>

<h2 id="verdict">Le verdict par profil</h2>

<p>OpenClaw vaut le coup pour qui accepte de le configurer, et il ne vaut jamais le coup si on l'installe sans réglage sur une machine qui contient tout. Voici la recommandation selon votre situation.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Curieux qui veut essayer sans payer</td><td>OpenClaw ou Hermes Agent sur une machine dédiée, avec un modèle local</td><td>Coût d'API nul ; isolez la machine, aucune donnée sensible dessus</td></tr>
<tr><td>Indépendant à l'aise avec un terminal</td><td>OpenClaw sur un VPS à 4-10 $ avec un modèle économique</td><td>Budget visé de 6 à 13 $ par mois, heartbeat réglé dès le départ</td></tr>
<tr><td>Entrepreneur qui veut zéro serveur</td><td>Manus (plan gratuit), puis Perplexity Computer si le besoin est régulier</td><td>Aucune installation ; surveillez la consommation de crédits</td></tr>
<tr><td>Équipe avec des données internes</td><td>Dust</td><td>Droits d'accès, SSO, résidence UE ou US annoncée par l'éditeur</td></tr>
<tr><td>Déjà sur OpenClaw, facture qui monte</td><td>Régler le heartbeat d'abord, puis tester Hermes avec <code>--dry-run</code></td><td>Le contexte du heartbeat pèse plus que le choix de l'outil</td></tr>
<tr><td>Plusieurs agents à superviser</td><td>Paperclip</td><td>Budgets par agent, pauses automatiques, validations</td></tr>
</tbody>
</table>

<p>Si je devais retenir une seule règle : fixez la limite de dépense chez le fournisseur d'API avant de brancher quoi que ce soit sur vos messageries. Tout le reste (hébergement, Mac mini, choix du modèle) se corrige. Une boucle de 900 appels, non.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>OpenClaw est-il vraiment gratuit ?</h3>
<p>Le logiciel, oui : licence MIT, pas d'abonnement ni de paiement par siège. Ce qui se paie, c'est l'hébergement (0 à 25 $ par mois, plus pour un service managé), l'API du modèle (le poste principal) et le temps de sécurisation.</p>
</div>

<div class="faq-item">
<h3>Combien coûte OpenClaw par mois ?</h3>
<p>De 6 à 13 $ en usage personnel léger, de 25 à 100 $ pour une petite entreprise, et de 100 à 500 $ et plus avec un modèle haut de gamme et des heartbeats non réglés. Ce sont des fourchettes publiées par des hébergeurs, pas des mesures indépendantes.</p>
</div>

<div class="faq-item">
<h3>Faut-il un Mac mini pour faire tourner OpenClaw ?</h3>
<p>Non. Un VPS à 4-10 $ par mois ou un vieux laptop suffisent tant que le modèle tourne dans le cloud. Un Mac mini 16 Go convient pour une installation neuve ; plus de mémoire n'a de sens que pour des modèles locaux.</p>
</div>

<div class="faq-item">
<h3>Qu'est-ce que le heartbeat d'OpenClaw et pourquoi coûte-t-il ?</h3>
<p>C'est le réveil régulier de l'agent pour vérifier s'il doit agir. Chaque réveil envoie du contexte au modèle, donc consomme des tokens. À 100 000 tokens par réveil et un réveil toutes les 30 minutes, on atteint 4,8 millions de tokens par jour ; <code>lightContext</code> réduit fortement ce volume.</p>
</div>

<div class="faq-item">
<h3>OpenClaw est-il sûr ?</h3>
<p>Il l'est si on le configure : bac à sable, appairage des expéditeurs inconnus, skills vérifiées, mises à jour. Les rapports de 2026 recensent des CVE (dont CVE-2026-25253, corrigée dans la version 2026.1.29) et plusieurs centaines de skills malveillantes sur ClawHub.</p>
</div>

<div class="faq-item">
<h3>OpenClaw ou Hermes Agent : lequel est le moins cher ?</h3>
<p>Aucun des deux n'est structurellement moins cher : le coût dépend du modèle et de la fréquence. Les estimations de Hermes (5 à 80 $ par mois) sont plus resserrées que celles d'OpenClaw, mais elles viennent d'un seul hébergeur.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "OpenClaw est-il vraiment gratuit ?", "acceptedAnswer": {"@type": "Answer", "text": "Le logiciel oui : licence MIT, pas d'abonnement ni de paiement par siege. Ce qui se paie, c'est l'hebergement (0 a 25 dollars par mois, plus pour un service manage), l'API du modele et le temps de securisation."}},
{"@type": "Question", "name": "Combien coûte OpenClaw par mois ?", "acceptedAnswer": {"@type": "Answer", "text": "De 6 a 13 dollars en usage personnel leger, de 25 a 100 dollars pour une petite entreprise, et de 100 a 500 dollars et plus avec un modele haut de gamme et des heartbeats non regles. Fourchettes publiees par des hebergeurs."}},
{"@type": "Question", "name": "Faut-il un Mac mini pour faire tourner OpenClaw ?", "acceptedAnswer": {"@type": "Answer", "text": "Non. Un VPS a 4-10 dollars par mois ou un vieux laptop suffisent tant que le modele tourne dans le cloud. Plus de memoire n'a de sens que pour des modeles locaux."}},
{"@type": "Question", "name": "Qu'est-ce que le heartbeat d'OpenClaw et pourquoi coûte-t-il ?", "acceptedAnswer": {"@type": "Answer", "text": "C'est le reveil regulier de l'agent pour verifier s'il doit agir. Chaque reveil envoie du contexte au modele, donc consomme des tokens. Le mode lightContext reduit fortement ce volume."}},
{"@type": "Question", "name": "OpenClaw est-il sûr ?", "acceptedAnswer": {"@type": "Answer", "text": "Il l'est si on le configure : bac a sable, appairage des expediteurs inconnus, skills verifiees, mises a jour. Les rapports de 2026 recensent des CVE et plusieurs centaines de skills malveillantes sur ClawHub."}},
{"@type": "Question", "name": "OpenClaw ou Hermes Agent : lequel est le moins cher ?", "acceptedAnswer": {"@type": "Answer", "text": "Aucun des deux n'est structurellement moins cher : le cout depend du modele et de la frequence. Les estimations de Hermes (5 a 80 dollars par mois) sont plus resserrees, mais viennent d'un seul hebergeur."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/">OpenClaw, Hermes Agent ou Manus : quel agent IA choisir (2026) ?</a> — le comparatif de 6 agents (Perplexity Computer, Dust, Manus, Hermes Agent, OpenClaw, Paperclip) avec scores, pépite et red flags.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — la même question de garde-fous, appliquée à un agent no-code plutôt qu'à un agent auto-hébergé.</li>
<li><a href="/blog/agents-ia-business-en-ligne-2026/">Sintra AI vs Lindy AI vs GoHighLevel : quel agent IA choisir (2026) ?</a> — les « employés IA » prêts à l'emploi, sans serveur à administrer.</li>
<li><a href="/blog/dify-n8n-flowise-agents-ia-autonomes-2026/">Dify, n8n ou Flowise : quelle plateforme d'agents IA choisir (2026) ?</a> — pour les équipes techniques qui veulent construire leurs propres agents.</li>
<li><a href="/blog/agents-code-ia-autonomes-claude-code-codex-devin-2026/">Top 5 des agents de code IA autonomes + 1 pépite : OpenHands</a> — l'autonomie des agents appliquée au code, avec les mêmes questions de coût et de contrôle.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> OpenClaw est gratuit sous licence MIT, mais le budget réel va de 6 à plus de 500 $ par mois selon le modèle branché, l'hébergement et le heartbeat, avec un risque de sécurité à traiter comme un coût. Réglez le heartbeat (<code>isolatedSession</code>, <code>lightContext</code>), fixez une limite chez le fournisseur d'API, isolez la machine, puis comparez avec Hermes Agent si votre travail s'étale sur des mois.</p>
</div>
</footer>

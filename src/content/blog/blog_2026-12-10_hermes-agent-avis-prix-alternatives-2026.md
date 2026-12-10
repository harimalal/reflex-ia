---
title: "Hermes Agent : avis, prix réel et alternatives (2026)"
sujet: "Hermes Agent"
description: "Hermes Agent est gratuit sous licence MIT, mais l'hébergement et l'API coûtent de 6 à 85 $ par mois. Avis, sécurité, polémique et alternatives, sources à l'appui."
permalink: hermes-agent-avis-prix-alternatives-2026
date: 2026-12-10
format: "article"
usage: "Automatisation & agents"
outils: ["Hermes Agent"]
categorie: "Agents IA"
tags: ["hermes agent", "hermes agent avis", "hermes agent prix", "nous research", "agent ia auto-hébergé", "mémoire persistante", "openclaw alternative", "2026"]
readingTime: "24 min"
charte: rich
accent: "#0F766E"
kicker: "AGENTS IA · DÉCEMBRE 2026"
standfirst: "Hermes Agent mérite-t-il son statut d'agent qui apprend ? Réponses : ce qu'il fait vraiment, son coût mensuel, ses failles de sécurité, la polémique EvoMap et les alternatives."
keywords: ["hermes agent avis", "hermes agent prix", "hermes agent gratuit", "hermes agent nous research", "hermes agent installation", "hermes agent vs openclaw", "hermes agent sécurité", "agent ia auto-hébergé", "hermes agent telegram", "hermes agent alternative"]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body"><div class="container">

<p>Vous installez un agent IA sur un serveur à 5 $ par mois, vous le branchez sur Telegram, et le lendemain il se souvient de votre manière de rédiger vos devis. C'est la promesse de Hermes Agent, publié par Nous Research : un agent qui crée ses propres skills, retient ce qui compte d'une session à l'autre et s'améliore à l'usage. Le dépôt GitHub affiche environ 270 000 étoiles, un chiffre qui place le projet parmi les plus suivis de sa catégorie.</p>

<p>Les questions qui reviennent sont plus terre à terre. Est-ce vraiment gratuit ? Combien de dollars par mois une fois le modèle branché ? Faut-il savoir coder pour l'installer ? Est-il plus sûr qu'OpenClaw ? Et que penser de l'accusation de plagiat lancée par une équipe chinoise en avril 2026, qui a fait du bruit sur Hacker News ? Aucun des guides que j'ai croisés ne répond aux cinq à la fois.</p>

<p>Cet article le fait, avec un cadrage honnête. Je n'ai pas fait tourner Hermes Agent pendant un mois pour mesurer ma propre facture. J'ai recoupé le dépôt officiel, la documentation relayée par les moteurs de recherche, des guides de coût publiés par des hébergeurs, des comparatifs et les discussions de développeurs. Le site officiel de Nous Research et les pages G2 n'étaient pas consultables lors de la rédaction, donc plusieurs chiffres viennent de pages tierces : je le signale à chaque fois. Quand deux sources se contredisent, je donne les deux.</p>

<div class="highlight-box">
<strong>Ce que vous allez trouver :</strong> ce que fait Hermes Agent concrètement (mémoire, skills, planificateur, sous-agents), son budget mensuel réel de 6 à 85 $ et plus, le surcoût en tokens à connaître avant de brancher Telegram, les failles de sécurité documentées, la polémique EvoMap, ce que disent les utilisateurs, les alternatives et le verdict par profil.
</div>

<div class="toc-box">
<strong>Sommaire</strong>
<ul>
<li><a href="#definition">1. Hermes Agent en deux minutes : ce qu'on installe vraiment</a></li>
<li><a href="#apprentissage">2. La boucle d'apprentissage : mémoire, skills et Curator</a></li>
<li><a href="#installation">3. Installation et premiers réglages</a></li>
<li><a href="#canaux">4. Canaux, outils et backends d'exécution</a></li>
<li><a href="#prix">5. Prix de Hermes Agent : gratuit, mais à quel coût réel ?</a></li>
<li><a href="#tokens">6. Le surcoût en tokens que personne ne mentionne</a></li>
<li><a href="#securite">7. Sécurité : ce qui est documenté, ce qui a cassé</a></li>
<li><a href="#evomap">8. La polémique EvoMap : copie ou convergence ?</a></li>
<li><a href="#avis">9. Ce que disent les utilisateurs</a></li>
<li><a href="#alternatives">10. Les alternatives à Hermes Agent</a></li>
<li><a href="#verdict">11. Hermes Agent vaut-il son prix ? Le verdict par profil</a></li>
</ul>
</div>

<div class="needs-framework">
<h3>5 critères pour juger un agent auto-hébergé</h3>
<ul>
<li><span class="need-number">1</span> <strong>Coût total :</strong> logiciel, hébergement, modèle et temps de mise en place, pas seulement l'étiquette « gratuit ».</li>
<li><span class="need-number">2</span> <strong>Mémoire utile :</strong> l'agent retient-il ce qui compte, ou refait-il la même erreur lundi et mardi ?</li>
<li><span class="need-number">3</span> <strong>Sécurité par défaut :</strong> qu'est-ce qui est isolé, qu'est-ce qui demande une validation, et quelles failles ont déjà été publiées ?</li>
<li><span class="need-number">4</span> <strong>Effort d'installation :</strong> un script suffit-il, ou faut-il administrer un serveur ?</li>
<li><span class="need-number">5</span> <strong>Fiabilité du résultat :</strong> quand l'agent dit « c'est fait », est-ce vrai ?</li>
</ul>
</div>

<h2 id="definition">Hermes Agent en deux minutes : ce qu'on installe vraiment</h2>

<p>Hermes Agent est un agent IA open source développé par Nous Research, un laboratoire connu pour ses modèles de langage ouverts. Le dépôt le décrit comme « l'agent IA qui s'améliore tout seul ». Concrètement, c'est un programme qui tourne sur votre ordinateur ou sur un serveur, qui reçoit vos consignes en ligne de commande ou par une messagerie, et qui agit : lire des fichiers, lancer des commandes, chercher sur le web, écrire du code, planifier des tâches.</p>

<p>La licence est MIT. Vous pouvez l'utiliser, le modifier et le redistribuer sans payer. Le dépôt indique en revanche que les forks et redistributions doivent utiliser leur propre client OAuth Google et ne pas réutiliser celui de Nous Research. Au 10 décembre 2026, la page GitHub affiche environ 270 200 étoiles, 61 700 forks et plus de 5 000 tickets ouverts, avec plus de 86 000 commits sur la branche principale. Lors de notre <a href="/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/">comparatif d'octobre</a>, le compteur était à 256 500 étoiles : le projet a gagné environ 14 000 étoiles en sept semaines.</p>

<div class="pullquote">
"Gratuit" désigne le logiciel. La machine qui reste allumée, le modèle d'IA branché dessus et votre temps de réglage, eux, se paient.
</div>

<p>Il faut le dire d'emblée, parce que c'est ce qui distingue Hermes Agent d'un assistant comme ChatGPT : ce n'est pas un site où l'on se connecte. Vous installez un programme, vous lui donnez une clé d'accès à un modèle (Claude, GPT, un modèle ouvert via OpenRouter, ou le portail de Nous Research), et vous décidez ce qu'il a le droit de toucher. La puissance vient de cette ouverture. Le risque aussi.</p>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#0F766E;">He</div>
<div class="tool-card-meta">
<div class="tool-card-name">Hermes Agent</div>
<div class="tool-card-type">Agent IA open source à mémoire persistante</div>
</div>
<div class="tool-score"><div class="tool-score-num">270,2 k</div><span class="tool-score-label">étoiles GitHub, 10 déc. 2026</span></div>
</div>

<p>Développé par Nous Research, licence MIT. Interface en ligne de commande et application Desktop, passerelle de messagerie unique (Telegram, Discord, Slack, WhatsApp, Signal), mémoire entretenue par l'agent, skills auto-créées, planificateur en langage naturel, sous-agents, plus de 40 outils et compatibilité MCP.</p>

<div class="ratings-block">
<p>G2 : aucune fiche trouvée pour Hermes Agent. GitHub : environ 270 200 étoiles et 61 700 forks. Scores d'agrégateurs : 9/10 sur un site, 4,2/5 sur un autre, deux petits sites de type affiliation dont je ne tiens pas compte comme mesure indépendante.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Mémoire persistante et skills qui s'affinent avec l'usage</li>
<li><span class="pro-dot"></span>Licence MIT, aucun abonnement obligatoire</li>
<li><span class="pro-dot"></span>Fonctionne avec Nous Portal, OpenRouter, OpenAI ou un point d'accès personnalisé</li>
<li><span class="pro-dot"></span>Import depuis OpenClaw, Claude Code, Codex et Cursor en une commande</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Surface fonctionnelle énorme, donc courbe d'apprentissage réelle</li>
<li><span class="con-dot"></span>Coût d'API variable, avec un surcoût fixe par requête</li>
<li><span class="con-dot"></span>CVE publiée sur le scanner de skills (versions jusqu'à 2026.4.23)</li>
<li><span class="con-dot"></span>Polémique de réputation non tranchée (EvoMap, avril 2026)</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Hermes Agent est l'agent auto-hébergé à choisir si votre travail se répète sur des semaines et que vous acceptez d'administrer un serveur. Pour une tâche isolée, ou sans appétit technique, un agent cloud coûte plus cher mais vous épargne l'administration.</div>
<div class="tool-examples">Dépôt officiel : <a href="https://github.com/NousResearch/hermes-agent" target="_blank" rel="noopener">github.com/NousResearch/hermes-agent</a></div>
</div>

<h2 id="apprentissage">La boucle d'apprentissage : mémoire, skills et Curator</h2>

<p>Tout le discours autour de Hermes Agent tient dans une idée : il apprend. Voici ce que cela recouvre, d'après le dépôt et la documentation relayée par les moteurs de recherche.</p>

<h3>Trois couches de mémoire</h3>

<p>La première est la mémoire de session : ce qui s'est dit dans la conversation en cours. La deuxième est la mémoire persistante, écrite par l'agent lui-même dans deux fichiers texte, MEMORY.md pour ses notes sur le travail en cours et USER.md pour ce qu'il sait de vous. Le dépôt parle d'une « mémoire curatée par l'agent, avec des rappels réguliers » : à intervalles, l'agent est invité à décider ce qui mérite d'être retenu. La troisième est une recherche plein texte (FTS5) sur toutes les sessions passées, avec un résumé produit par le modèle pour retrouver un échange d'il y a trois semaines. Le dépôt cite aussi Honcho, un système de modélisation de l'utilisateur, pour affiner le profil.</p>

<p>Pour comparer, OpenClaw garde tout dans des fichiers markdown sur le disque. Un comparatif le résume bien : sa mémoire est plus simple, lisible et versionnable, ce qui convient au partage en équipe. Celle de Hermes est plus riche, mais moins transparente.</p>

<h3>Des skills qui se créent seules</h3>

<p>Après une tâche complexe, Hermes peut écrire une skill : une procédure réutilisable, par exemple « publier un article sur le CMS avec ces étapes ». À l'usage, il la corrige quand elle échoue. Le format suit le standard ouvert agentskills.io, ce qui permet d'échanger des skills avec d'autres outils. D'après la documentation, un composant en arrière-plan appelé Curator suit l'usage des skills, repère celles qui ne servent plus, les archive et relit celles que l'agent a créées.</p>

<div class="pullquote">
Le Curator est le genre de composant qui paraît indispensable le premier mois et dont on oublie l'existence le troisième, jusqu'au jour où une skill obsolète fait une bêtise.
</div>

<p>La limite apparaît dans un article de blog sur l'usage avancé : le Curator peut être biaisé lorsqu'il relit avec le même modèle que l'agent principal. Il note les skills avec la même grille que celle qui les a produites. Si votre agent a pris une mauvaise habitude, le relecteur risque de la valider. La parade est simple en théorie, brancher un modèle différent pour la relecture, mais elle ajoute une ligne à la facture.</p>

<h3>Planificateur et sous-agents</h3>

<p>Un planificateur intégré accepte des tâches décrites en langage naturel : un rapport quotidien, une sauvegarde nocturne, un audit hebdomadaire, avec livraison sur n'importe quelle plateforme connectée. L'agent peut aussi lancer des sous-agents isolés pour traiter plusieurs chantiers en parallèle, chacun avec son profil et sa mémoire. Un avis décrit un tableau de tâches durable, adossé à SQLite, où chaque travailleur est un processus système à part entière.</p>

<div class="gem-box">
<strong>La pépite :</strong> la commande <code>hermes import-agent openclaw</code> reprend votre persona (SOUL.md), vos mémoires, vos skills et la liste des commandes autorisées, avec <code>--dry-run</code> pour voir ce qui sera migré avant de toucher à quoi que ce soit. Le dépôt propose aussi des imports depuis Claude Code, Codex CLI et Cursor. Si vous hésitez, c'est le moyen le moins risqué de tester : vous ne repartez pas de zéro.
</div>

<h2 id="installation">Installation et premiers réglages</h2>

<p>Le dépôt documente trois voies. Sur Linux, macOS et WSL2, un script en une ligne : <code>curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash</code>. Sous Windows natif, une commande PowerShell : <code>iex (irm https://hermes-agent.nousresearch.com/install.ps1)</code>. Le projet précise que la ligne de commande, la passerelle, l'interface texte et les outils fonctionnent sans WSL. Sur Android, un dépôt APT signé pour Termux (aarch64) propose des canaux « stable » et « canary ». La documentation officielle mentionne aussi Docker et Nix.</p>

<p>Ensuite, le parcours tient en quelques commandes : <code>hermes</code> pour lancer l'agent, <code>hermes setup</code> (ou <code>hermes setup --portal</code> pour le portail de Nous Research) pour l'assistant de configuration, <code>hermes model</code> pour choisir le modèle, <code>hermes tools</code> pour activer les outils, <code>hermes gateway setup</code> puis <code>hermes gateway start</code> pour la messagerie, <code>hermes update</code> pour les mises à jour et <code>hermes doctor</code> pour diagnostiquer. Un tutoriel tiers promet « de zéro à un bot Telegram en 5 minutes ». Je le cite comme une promesse, pas comme une mesure : ce chiffre ne vient pas de Nous Research.</p>

<div class="redflag-box">
<strong>Red flags à l'installation</strong>
<ul>
<li>❌ <strong>Le script piped dans bash :</strong> exécuter <code>curl | bash</code> donne tous les droits à un script que vous n'avez pas lu. Téléchargez-le d'abord, lisez-le, puis lancez-le, surtout sur une machine qui contient autre chose que l'agent.</li>
<li>❌ <strong>Une clé d'API sans plafond :</strong> fixez la limite de dépense chez Anthropic, OpenAI ou OpenRouter avant de brancher la messagerie. Une boucle d'agent peut brûler un budget en une nuit.</li>
<li>❌ <strong>Les secrets migrés sans relecture :</strong> l'option <code>--migrate-secrets</code> importe aussi des clés d'API. Lancez d'abord <code>--dry-run</code> et relisez la liste.</li>
<li>❌ <strong>La machine perso comme terrain de jeu :</strong> un agent qui exécute des commandes shell n'a rien à faire sur l'ordinateur où vous gardez vos factures. Un petit serveur dédié ou un conteneur isole le problème.</li>
</ul>
</div>

<h2 id="canaux">Canaux, outils et backends d'exécution</h2>

<h3>Où parler à l'agent</h3>

<p>Une seule passerelle (le « gateway ») gère Telegram, Discord, Slack, WhatsApp, Signal et le courrier électronique, plus Home Assistant d'après la documentation. Les messages vocaux peuvent être transcrits. C'est moins large qu'OpenClaw, qui annonce plus de vingt canaux, mais cela couvre les usages d'un indépendant ou d'une petite équipe. Côté sécurité, la passerelle prévoit un appairage des messages privés et des listes d'expéditeurs autorisés : un inconnu qui écrit à votre bot ne le pilote pas.</p>

<h3>Les outils</h3>

<p>La documentation compte plus de 40 outils, regroupés en jeux d'outils que l'on active ou non avec <code>hermes tools</code>. L'intégration MCP permet de connecter n'importe quel serveur MCP. Via la passerelle d'outils de Nous Portal, l'agent accède à la recherche web, à la génération d'images (FAL), à la synthèse vocale (OpenAI) et à un navigateur cloud (Browser Use). Ces services se facturent à l'appel, en plus des tokens, comme le rappelle le guide de coût de DreamHost.</p>

<h3>Où l'agent s'exécute</h3>

<p>Six backends d'exécution sont intégrés : local, Docker, SSH, Modal, Daytona et Vercel Sandbox. Des plugins ajoutent Singularity et Apptainer. Daytona et Modal sont des environnements serverless qui s'endorment quand l'agent est inactif : la documentation évoque un coût proche de zéro à l'arrêt. L'option Docker est celle que je recommanderais à un débutant : elle limite ce que l'agent peut abîmer.</p>

<table class="comparison-table">
<thead><tr><th>Backend</th><th>Où ça tourne</th><th>Pour qui</th><th>Point d'attention</th></tr></thead>
<tbody>
<tr><td>Local</td><td>Votre machine</td><td>Tests rapides</td><td>L'agent a accès à vos fichiers</td></tr>
<tr><td>Docker</td><td>Conteneur local ou serveur</td><td>Usage quotidien prudent</td><td>Réglage des volumes partagés</td></tr>
<tr><td>SSH</td><td>Serveur distant</td><td>Équipe technique</td><td>Gestion des clés et des accès</td></tr>
<tr><td>Modal / Daytona</td><td>Serverless</td><td>Usage ponctuel, coût d'inactivité nul</td><td>Démarrage à froid</td></tr>
<tr><td>Vercel Sandbox</td><td>Bac à sable cloud</td><td>Code généré à isoler</td><td>Dépendance à un fournisseur</td></tr>
</tbody>
</table>

<h2 id="prix">Prix de Hermes Agent : gratuit, mais à quel coût réel ?</h2>

<p>La réponse courte : le logiciel coûte 0 $, le budget mensuel tourne entre 6 et 85 $ et plus selon le modèle. Voici d'où viennent ces chiffres, poste par poste.</p>

<h3>Le logiciel</h3>

<p>Licence MIT, aucun siège à payer. Nous Portal, le service de Nous Research qui regroupe plus de 300 modèles et des outils intégrés, a un palier gratuit et, d'après un guide d'hébergeur, un palier Plus à 20 $ par mois. Je n'ai pas pu confirmer cette grille sur le site officiel : vérifiez-la avant d'y compter.</p>

<h3>L'hébergement</h3>

<p>La documentation officielle évoque un VPS à 5 $ par mois comme exemple. Un guide Hostinger donne une fourchette de 4 à 25 $ selon la puissance. Il n'y a pas besoin de GPU tant que le modèle tourne chez un fournisseur. Si vous faites tourner un modèle local avec Ollama sur du matériel que vous possédez déjà, ce poste tombe à zéro, mais le modèle sera en général moins capable.</p>

<h3>Le modèle, là où se joue le budget</h3>

<p>Le guide de DreamHost est le plus concret. Il calcule le coût en tokens de Claude Sonnet 5.5 via OpenRouter : 3,14 $ pour 10 sessions par mois, 7,82 $ pour 30, 14,84 $ pour 60 et 22,22 $ pour 90. Sa conclusion est utile : à usage quotidien, 6,00 $ des 7,02 $ de tokens sont de la sortie, donc la longueur des réponses pèse plus que la longueur de la conversation. Avec Claude Haiku 5.5, le même guide estime l'usage quotidien à environ 0,36 $ de tokens par jour. OpenRouter ajoute des frais de 5,5 % (minimum 0,80 $) à chaque achat de crédits, et la recherche web, la génération d'images et le navigateur se facturent à l'appel, hors de ces chiffres.</p>

<figure class="workflow-figure">
<div class="wf-label">Coût mensuel en tokens de Claude Sonnet 5.5 via OpenRouter, selon le nombre de sessions (en dollars)</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 270" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;" role="img" aria-label="Coût mensuel en tokens avec Sonnet 5.5 : 3,14 dollars pour 10 sessions, 7,82 pour 30, 14,84 pour 60 et 22,22 pour 90">
<rect x="0" y="0" width="800" height="270" fill="#ffffff"/>
<g stroke="#e8e8e5" stroke-width="1">
<line x1="200" y1="30" x2="200" y2="226"/>
<line x1="312" y1="30" x2="312" y2="226"/>
<line x1="424" y1="30" x2="424" y2="226"/>
<line x1="536" y1="30" x2="536" y2="226"/>
<line x1="648" y1="30" x2="648" y2="226"/>
<line x1="760" y1="30" x2="760" y2="226"/>
</g>
<g font-family="Arial, sans-serif" font-size="11" fill="#666666" text-anchor="middle">
<text x="200" y="246">0 $</text>
<text x="312" y="246">5 $</text>
<text x="424" y="246">10 $</text>
<text x="536" y="246">15 $</text>
<text x="648" y="246">20 $</text>
<text x="760" y="246">25 $</text>
</g>
<g font-family="Arial, sans-serif" font-size="12" fill="#222222">
<text x="16" y="62">10 sessions par mois</text>
<text x="16" y="112">30 sessions par mois</text>
<text x="16" y="162">60 sessions par mois</text>
<text x="16" y="212">90 sessions par mois</text>
</g>
<rect x="200" y="46" width="70" height="24" rx="4" fill="#5EEAD4"/>
<rect x="200" y="96" width="175" height="24" rx="4" fill="#2DD4BF"/>
<rect x="200" y="146" width="332" height="24" rx="4" fill="#0F766E"/>
<rect x="200" y="196" width="498" height="24" rx="4" fill="#115E59"/>
<g font-family="Arial, sans-serif" font-size="11" fill="#222222">
<text x="278" y="62">3,14 $</text>
<text x="383" y="112">7,82 $</text>
<text x="540" y="162">14,84 $</text>
<text x="706" y="212">22,22 $</text>
</g>
</svg>
<figcaption>Données : guide de coût DreamHost, tarifs OpenRouter d'octobre 2026, tokens uniquement, hors frais de crédits (5,5 %) et hors outils facturés à l'appel. Estimation d'un hébergeur, pas une mesure indépendante.</figcaption>
</figure>

<table class="comparison-table">
<thead><tr><th>Poste</th><th>Fourchette mensuelle</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Logiciel Hermes Agent</td><td>0 $</td><td>Licence MIT, dépôt GitHub</td></tr>
<tr><td>VPS ou serveur</td><td>0 à 25 $</td><td>Documentation officielle (5 $), guide Hostinger</td></tr>
<tr><td>API du modèle</td><td>2 à 60 $</td><td>Guide Hostinger ; DreamHost : 3 à 22 $ avec Sonnet 5.5</td></tr>
<tr><td>Nous Portal Plus (optionnel)</td><td>0 ou 20 $</td><td>Guide d'hébergeur, à vérifier</td></tr>
<tr><td>Total annoncé</td><td>6 à 85 $ et plus</td><td>Guides d'hébergeurs</td></tr>
</tbody>
</table>

<div class="pricing-block">
<div class="pricing-block-title">Budget mensuel de Hermes Agent selon le profil</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Local, modèle Ollama</div>
<div class="pricing-plan-price">0 $<span>/mois</span></div>
<div class="pricing-plan-note">Matériel déjà possédé, modèle moins capable</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Cas courant</div>
<div class="pricing-plan-name">VPS + modèle cloud</div>
<div class="pricing-plan-price">8 à 47 $<span>/mois</span></div>
<div class="pricing-plan-note">VPS 5 à 25 $ plus API 3 à 22 $ (DreamHost) : addition de l'auteur</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Usage intensif</div>
<div class="pricing-plan-price">85 $ et plus<span>/mois</span></div>
<div class="pricing-plan-note">Modèle de pointe, passerelle de messagerie très active</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Hermes Agent</div>
<h3>Gratuit sous licence MIT : un script d'installation, aucune carte bancaire côté logiciel</h3>
<p>Le logiciel ne coûte rien. Vous payez l'hébergement et le modèle ; Nous Portal a un palier gratuit et un palier Plus d'après un guide d'hébergeur, à vérifier chez Nous Research. Commencez par un conteneur Docker et une limite de dépense chez votre fournisseur d'API.</p>
<div class="cta-trial-actions">
<a href="https://github.com/NousResearch/hermes-agent" class="cta-trial-button" target="_blank" rel="noopener">Voir Hermes Agent sur GitHub →</a>
<span class="cta-trial-note">Logiciel gratuit, hébergement et API en sus</span>
</div>
</div>

<p>Un dernier repère. Si l'on additionne un VPS de 5 à 25 $ et les 3 à 22 $ de tokens calculés par DreamHost pour Sonnet 5.5, on obtient de 8 à 47 $ par mois pour un usage régulier. Ce total est une addition de ma part, pas une mesure publiée. Il reste très en dessous des 200 $ par mois de Perplexity Computer relevés dans notre comparatif, mais il faut y ajouter le coût en temps de l'administration.</p>

<h2 id="tokens">Le surcoût en tokens que personne ne mentionne</h2>

<p>Voici la partie qui change vraiment la facture, et que les pages de présentation passent sous silence. Selon Hostinger, chaque requête de Hermes embarque une charge fixe : de 6 000 à 8 000 tokens de définitions d'outils en ligne de commande, et de 15 000 à 20 000 tokens quand la requête passe par une messagerie comme Telegram ou Discord. Ce volume part à chaque message, avant que vous ayez écrit un mot.</p>

<p>Faisons le calcul avec ces chiffres. Si vous envoyez 40 messages par jour par Telegram, et que chacun embarque 17 500 tokens de définitions (le milieu de la fourchette), cela fait 700 000 tokens d'entrée par jour avant même le contenu de vos échanges. Les boucles d'agent aggravent la chose : pour une tâche, Hermes peut appeler plusieurs fois le modèle, pour planifier, utiliser un outil, traiter le résultat et rédiger la réponse. Chaque appel retransmet le contexte.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Issue #140758</strong> · GitHub, NousResearch/hermes-agent · ouverte le 17 octobre 2026, 2 commentaires</div>
</div>
<div class="reddit-body">« Same-model background review and next foreground turn lose ~400k warm cache tokens on Nous (98% → 4% → 4%) »</div>
</div>

<p>Ce ticket montre la mécanique : quand la relecture en arrière-plan utilise le même modèle que l'agent au premier plan, le cache de prompt chaud, celui qui rend les tokens d'entrée bien moins chers, tombe de 98 % à 4 %. Environ 400 000 tokens sont alors refacturés plein tarif. Pour un utilisateur, cela se traduit par une facture plus haute que le calcul simple « sessions × prix du token ».</p>

<div class="gem-box">
<strong>La pépite :</strong> trois réglages font l'essentiel du travail. Désactivez les jeux d'outils dont vous ne vous servez pas avec <code>hermes tools</code> (moins de définitions envoyées à chaque requête), choisissez un modèle économique comme Haiku pour les tâches routinières, et posez un plafond mensuel chez le fournisseur d'API. Je n'ai pas chiffré le gain moi-même et aucune des sources lues ne le mesure : relevez votre consommation sur une semaine avant et après, chez votre fournisseur d'API, pour savoir ce que ces réglages vous rapportent.
</div>

<h2 id="securite">Sécurité : ce qui est documenté, ce qui a cassé</h2>

<p>Un agent qui exécute des commandes est une surface d'attaque. La question n'est pas « est-il sûr ? » mais « qu'a-t-il en place, et qu'est-ce qui a déjà cassé ? ».</p>

<h3>Ce que la documentation prévoit</h3>

<p>La page sécurité de la documentation liste l'approbation des commandes, l'appairage des messages privés et l'isolation par conteneur. Des comparatifs tiers décrivent un durcissement des conteneurs (système de fichiers racine en lecture seule, capacités système retirées, isolation par espaces de noms), des points de contrôle du système de fichiers avec retour en arrière, et un scanner de commandes terminal avant exécution. Ces éléments viennent de documentation et de blogs, pas d'un audit indépendant que j'aurais pu lire.</p>

<h3>Ce qui a été publié comme faille</h3>

<p>La CVE-2026-9353 touche le scanner de skills de Hermes Agent, dans les versions jusqu'à 2026.4.23. Elle a été publiée le 24 mai 2026 et notée entre 5,5 et 7,3 selon les bases de vulnérabilités. Une base référence un correctif dans la version 0.15.0. Autrement dit, la défense censée bloquer les skills malveillantes à l'installation a elle-même eu une faille. Ce n'est pas un scandale : c'est ce qui arrive aux projets qui grandissent vite. Mais cela rappelle de mettre à jour avec <code>hermes update</code>.</p>

<p>Pour situer le risque, comparons avec OpenClaw. Un cabinet d'audit y a relevé 341 skills malveillantes sur 2 857 auditées sur ClawHub, et la CVE-2026-25253 (exécution de code en un clic, notée de 8,8 à 9,1) a été corrigée dans la version 2026.1.29. Un guide d'hébergeur conclut qu'aucun des deux projets n'a un historique de sécurité nettement meilleur. Mon avis : Hermes a l'air plus prudent par défaut, mais la différence tient davantage à la jeunesse de son écosystème de skills (moins de cibles) qu'à une supériorité démontrée.</p>

<div class="pullquote">
Un scanner de skills bloque les attaques connues. Il ne remplace ni l'isolation par conteneur ni la lecture de ce qu'on installe.
</div>

<h3>Le piège du « succès » silencieux</h3>

<p>Un billet publié sur le Substack de Nous Research décrit « le bug le plus dangereux », celui qui ressemble à un succès : l'agent annonce qu'une tâche est faite alors qu'elle a échoué. Il cite une discussion Reddit autour d'une installation sous Arch Linux avec des modèles locaux. Plusieurs avis de développeurs signalent aussi des échecs silencieux, comme un jeton GitHub invalide qui ne remonte aucune erreur. C'est le critère n°5 de notre grille : quand l'agent dit « c'est fait », vérifiez. Sur une tâche qui touche au courrier ou à la facturation, relisez la sortie avant de vous y fier.</p>

<div class="redflag-box">
<strong>Red flags de sécurité</strong>
<ul>
<li>❌ <strong>Skills de sources inconnues :</strong> installez uniquement des skills dont vous avez lu le contenu, scanner ou pas.</li>
<li>❌ <strong>Version non mise à jour :</strong> les versions jusqu'à 2026.4.23 sont concernées par la CVE-2026-9353. Lancez <code>hermes update</code> puis <code>hermes doctor</code>.</li>
<li>❌ <strong>Passerelle ouverte :</strong> sans appairage ni liste d'expéditeurs, n'importe quel contact du bot peut lui donner des ordres. Activez l'appairage dès le premier jour.</li>
<li>❌ <strong>Confiance aveugle dans « terminé » :</strong> exigez une preuve (lien, fichier, sortie de commande) pour toute action à effet réel.</li>
</ul>
</div>

<h2 id="evomap">La polémique EvoMap : copie ou convergence ?</h2>

<p>Cette partie peut sembler hors sujet pour un article d'achat. Elle ne l'est pas : on confie un agent à ses fichiers, on regarde donc aussi l'équipe qui le maintient et la manière dont elle réagit aux critiques.</p>

<p>Le 14 avril 2026, l'équipe EvoMap, derrière un moteur d'auto-évolution nommé Evolver, a publié une comparaison technique accusant Hermes Agent d'avoir reproduit son architecture sans la citer. D'après la presse qui a relayé l'affaire, la réaction de Nous Research a été sèche : son cofondateur Teknium a répondu sur X, « I've never heard of this person or this project » (« je n'ai jamais entendu parler de cette personne ni de ce projet »), et un message du compte officiel, supprimé ensuite, a eu le même ton.</p>

<p>Les éléments qui jouent en faveur de Hermes sont dans la comparaison elle-même. Le dépôt Hermes Agent a été créé en juillet 2025, six mois avant Evolver, mais est resté privé jusqu'à fin février. Son module d'auto-évolution s'appuie sur GEPA, une méthode issue de Stanford et Berkeley, sans lien avec le protocole GEP d'EvoMap. Plusieurs fonctions partagées, comme la mémoire en trois couches ou la réflexion, sont répandues dans le domaine et peuvent résulter d'une convergence indépendante.</p>

<p>Le fil Hacker News rapporte en revanche qu'un ticket GitHub soulevant la question de l'attribution a été renommé puis vidé, et que des commentaires ont été supprimés, avec blocage de leurs auteurs. Un site secondaire parle d'une modification du ticket n°10232 en mai 2026. Ces deux éléments viennent de pages que je n'ai pas pu recouper : traitez-les comme des allégations. EvoMap a, de son côté, fait passer la licence d'Evolver de MIT à GPLv3 après la polémique.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Teknium</strong> · cofondateur de Nous Research, sur X · avril 2026, rapporté par la presse</div>
</div>
<div class="reddit-body">« I've never heard of this person or this project. »</div>
</div>

<p>Mon avis : la question « copie ou convergence ? » n'est pas tranchée publiquement, et je ne vais pas la trancher à la place des intéressés. Ce qui compte pour votre décision, c'est le style de gouvernance. Un projet qui supprime des commentaires critiques traitera de la même façon un rapport de faille. Surveillez les notes de version et le rythme de correction des CVE plutôt que les déclarations.</p>

<h2 id="avis">Ce que disent les utilisateurs</h2>

<p>Les avis sur Hermes Agent sont majoritairement positifs, avec des réserves récurrentes sur la complexité. Un point de méthode d'abord : je n'ai trouvé aucun fil Reddit directement lisible. Les retours ci-dessous passent par des analyses de discussions et des billets de développeurs, donc de seconde main.</p>

<h3>L'analyse de Kilo sur 1 300 commentaires</h3>

<p>Kilo a analysé environ 1 300 commentaires, surtout issus du subreddit r/openclaw. Conclusion : pas de vainqueur net entre OpenClaw et Hermes Agent. Les deux ont de vrais atouts et de vrais problèmes, la communauté se répartit en quatre camps, et la plus grosse douleur n'est pas le choix de l'agent mais le fait de l'héberger soi-même. Un commentateur se plaint que les mises à jour ajoutent des bugs : c'est une citation isolée, pas un fait général.</p>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Analyse Kilo</strong> · environ 1 300 commentaires, surtout r/openclaw · relayé par kilo.ai</div>
</div>
<div class="reddit-body">Pas de vainqueur net entre OpenClaw et Hermes Agent : la plus grosse douleur, c'est de faire tourner soi-même l'un ou l'autre.</div>
</div>

<h3>Les points qui reviennent</h3>

<ul>
<li><strong>Surface trop large.</strong> Un test dit que la plus grande faiblesse de Hermes est sa « surface », c'est-à-dire la quantité de fonctions à comprendre.</li>
<li><strong>Interface rugueuse.</strong> Des testeurs relèvent un démarrage lent et une ligne de commande qui gêne.</li>
<li><strong>Raisonnement parfois superficiel.</strong> Plusieurs billets de développeurs jugent la revue de code et le raisonnement métier trop légers.</li>
<li><strong>Idées solides.</strong> Les critiques reconnaissent que la mémoire persistante et les points de contrôle avec retour en arrière sont de vraies idées.</li>
</ul>

<p>Un biais à garder en tête : l'auteur d'un site d'avis signale des cas crédibles de faux enthousiasme sur Reddit (astroturfing). Certains commentaires positifs pourraient être orchestrés. Les scores en ligne, 9 sur 10 d'un côté et 4,2 sur 5 de l'autre, viennent de petits sites de type affiliation. Je ne leur donne pas de poids.</p>

<div class="pullquote">
Les notes sont un bruit. Le seul signal fiable, ce sont les gens qui ont essayé de faire tourner l'agent un mois sur leur propre serveur.
</div>

<h2 id="alternatives">Les alternatives à Hermes Agent</h2>

<p>Cinq options reviennent selon ce que vous cherchez. Les chiffres de ce tableau viennent de notre <a href="/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/">comparatif d'octobre</a>, à vérifier avant d'acheter.</p>

<table class="comparison-table">
<thead><tr><th>Outil</th><th>Type</th><th>Atout</th><th>Limite</th><th>Choisir si</th></tr></thead>
<tbody>
<tr><td>Hermes Agent</td><td>Auto-hébergé, MIT</td><td>Mémoire et skills qui s'améliorent</td><td>Administration, coût d'API variable</td><td>Travail répété sur des mois</td></tr>
<tr><td>OpenClaw</td><td>Auto-hébergé, MIT</td><td>Plus de 20 canaux, large écosystème</td><td>Sécurité (CVE, skills malveillantes)</td><td>Vous voulez la largeur des canaux</td></tr>
<tr><td>Manus</td><td>Cloud</td><td>Livrables rapides, rien à installer</td><td>Crédits consommés même sur tâches ratées ; 1,2/5 sur Trustpilot</td><td>Tâches ponctuelles sans serveur</td></tr>
<tr><td>Perplexity Computer</td><td>Cloud</td><td>Plus simple à lancer</td><td>200 $ par mois pour un usage régulier</td><td>Vous voulez zéro réglage</td></tr>
<tr><td>Paperclip</td><td>Orchestrateur open source</td><td>Dirige plusieurs agents, dont Hermes</td><td>Ne remplace pas un agent</td><td>Vous gérez une équipe d'agents</td></tr>
</tbody>
</table>

<h3>OpenClaw : le rival le plus direct</h3>

<p>Même licence, même logique auto-hébergée, plus de canaux, mais un historique de sécurité plus chargé. Notre <a href="/blog/combien-coute-openclaw-prix-reel-alternatives-2026/">analyse du coût d'OpenClaw</a> détaille son heartbeat, ce réveil régulier qui consomme des tokens même quand vous ne parlez pas à l'agent. Si vous partez de là, l'import vers Hermes se fait en une commande.</p>

<h3>Manus et Perplexity Computer : les agents cloud</h3>

<p>Ils retirent l'administration, mais vous payez au crédit ou à l'abonnement. Pour un usage ponctuel, le calcul est souvent favorable. Pour un usage quotidien, la facture dépasse vite celle d'un VPS plus un modèle. La contrepartie est que vous ne gérez ni sécurité ni mises à jour.</p>

<h3>Dust et les plateformes d'équipe</h3>

<p>Si votre besoin est d'équiper une équipe de 5 à 100 personnes avec des agents branchés sur Slack, Notion ou Drive, une plateforme comme Dust répond à une autre question que Hermes. Voir notre <a href="/blog/dust-ai-avis-prix-credits-alternatives-2026/">avis détaillé sur Dust</a>.</p>

<h3>Construire ses propres agents</h3>

<p>Pour les profils techniques qui préfèrent assembler eux-mêmes, <a href="/blog/dify-n8n-flowise-agents-ia-autonomes-2026/">Dify, n8n ou Flowise</a> offrent des plateformes de construction d'agents. Vous gagnez en contrôle, vous perdez la mémoire et les skills auto-entretenues de Hermes.</p>

<h2 id="verdict">Hermes Agent vaut-il son prix ? Le verdict par profil</h2>

<p>Le logiciel est gratuit, donc la vraie question est : vaut-il le temps et les 6 à 85 $ mensuels ? Ma règle : oui si votre travail se répète sur des semaines et que vous acceptez d'administrer un petit serveur ; non si vous voulez un résultat sans toucher à rien.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>Développeur ou profil technique</td><td>Hermes Agent</td><td>Mémoire qui s'accumule, six backends, import depuis OpenClaw, Claude Code, Codex et Cursor.</td></tr>
<tr><td>Indépendant sans compétence serveur</td><td>Un agent cloud (Manus, Perplexity Computer)</td><td>Pas d'administration ; comparez le coût au crédit avec 8 à 47 $ de VPS et API (addition de l'auteur).</td></tr>
<tr><td>Utilisateur d'OpenClaw gêné par la sécurité ou le bruit</td><td>Hermes Agent, après <code>--dry-run</code></td><td>L'import reprend persona, mémoires et skills sans repartir de zéro.</td></tr>
<tr><td>Budget zéro, prêt à bricoler</td><td>Hermes Agent + modèle local</td><td>Logiciel gratuit, coût d'API nul avec Ollama ; il reste le matériel et le temps.</td></tr>
<tr><td>Équipe de 5 à 100 personnes</td><td>Une plateforme d'équipe comme Dust</td><td>Droits d'accès, connecteurs et administration centralisée plutôt qu'un agent par personne.</td></tr>
<tr><td>Tâche unique et ponctuelle</td><td>ChatGPT, Claude ou un agent cloud</td><td>La mémoire de Hermes ne rapporte rien sur une tâche qu'on ne refera pas.</td></tr>
</tbody>
</table>

<p>Si je devais retenir une seule règle : fixez la limite de dépense chez votre fournisseur d'API avant de brancher quoi que ce soit sur vos messageries, puis lancez Hermes dans un conteneur Docker. Le reste, hébergement, modèle, skills, se corrige. Une nuit de boucle d'agent sans plafond, non.</p>

<div class="faq-section">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Hermes Agent est-il vraiment gratuit ?</h3>
<p>Le logiciel, oui : licence MIT, pas d'abonnement ni de siège à payer. Vous payez l'hébergement (0 à 25 $ par mois), l'API du modèle (2 à 60 $ selon les guides) et votre temps. Le palier Plus de Nous Portal serait à 20 $ par mois, à vérifier chez l'éditeur.</p>
</div>

<div class="faq-item">
<h3>Combien coûte Hermes Agent par mois ?</h3>
<p>De 6 à 85 $ et plus selon les guides d'hébergeurs, un usage régulier revenant à 8 à 47 $ si l'on additionne un VPS et les tokens de Sonnet 5.5 (addition de l'auteur). Avec Claude Sonnet 5.5 via OpenRouter, DreamHost calcule de 3,14 $ pour 10 sessions à 22,22 $ pour 90 sessions, tokens uniquement.</p>
</div>

<div class="faq-item">
<h3>Hermes Agent ou OpenClaw : lequel choisir ?</h3>
<p>OpenClaw pour la largeur des canaux et de l'écosystème, Hermes Agent pour la mémoire qui s'accumule. Aucun des deux n'a un historique de sécurité nettement meilleur selon un guide d'hébergeur. La commande <code>hermes import-agent openclaw</code> permet de tester Hermes sans repartir de zéro.</p>
</div>

<div class="faq-item">
<h3>Faut-il savoir coder pour installer Hermes Agent ?</h3>
<p>Un script d'installation en une ligne existe pour Linux, macOS et Windows, et un assistant guide la configuration. En revanche, administrer un serveur, sécuriser la passerelle et surveiller les coûts demande des compétences techniques. Le consensus des avis : la plus grosse difficulté est l'hébergement.</p>
</div>

<div class="faq-item">
<h3>Hermes Agent est-il sûr ?</h3>
<p>Il est prévu pour : approbation des commandes, appairage des messages privés, isolation par conteneur. Une CVE (CVE-2026-9353, notée de 5,5 à 7,3) a touché le scanner de skills jusqu'à la version 2026.4.23. Mettez à jour, utilisez Docker et relisez les skills que vous installez.</p>
</div>

<div class="faq-item">
<h3>Que s'est-il passé avec EvoMap et Hermes Agent ?</h3>
<p>Le 14 avril 2026, EvoMap a accusé Nous Research d'avoir copié l'architecture de son moteur Evolver. Nous Research a démenti, notamment sur le fait de ne pas connaître le projet. Rien n'a été tranché publiquement : l'accusation de copie n'est pas prouvée, et les convergences d'idées sont fréquentes dans le domaine.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Hermes Agent est-il vraiment gratuit ?", "acceptedAnswer": {"@type": "Answer", "text": "Le logiciel oui : licence MIT, pas d'abonnement ni de siege a payer. Vous payez l'hebergement (0 a 25 dollars par mois), l'API du modele (2 a 60 dollars selon les guides) et votre temps. Le palier Plus de Nous Portal serait a 20 dollars par mois, a verifier chez l'editeur."}},
{"@type": "Question", "name": "Combien coûte Hermes Agent par mois ?", "acceptedAnswer": {"@type": "Answer", "text": "De 6 a 85 dollars et plus selon les guides d'hebergeurs, un usage regulier revenant a 8 a 47 dollars si l'on additionne un VPS et les tokens (addition de l'auteur). Avec Claude Sonnet 5.5 via OpenRouter, DreamHost calcule de 3,14 dollars pour 10 sessions a 22,22 dollars pour 90 sessions, tokens uniquement."}},
{"@type": "Question", "name": "Hermes Agent ou OpenClaw : lequel choisir ?", "acceptedAnswer": {"@type": "Answer", "text": "OpenClaw pour la largeur des canaux et de l'ecosysteme, Hermes Agent pour la memoire qui s'accumule. Aucun des deux n'a un historique de securite nettement meilleur selon un guide d'hebergeur. La commande hermes import-agent openclaw permet de tester Hermes sans repartir de zero."}},
{"@type": "Question", "name": "Faut-il savoir coder pour installer Hermes Agent ?", "acceptedAnswer": {"@type": "Answer", "text": "Un script d'installation en une ligne existe pour Linux, macOS et Windows, et un assistant guide la configuration. En revanche, administrer un serveur, securiser la passerelle et surveiller les couts demande des competences techniques."}},
{"@type": "Question", "name": "Hermes Agent est-il sûr ?", "acceptedAnswer": {"@type": "Answer", "text": "Il est prevu pour : approbation des commandes, appairage des messages prives, isolation par conteneur. Une CVE (CVE-2026-9353, notee de 5,5 a 7,3) a touche le scanner de skills jusqu'a la version 2026.4.23. Mettez a jour, utilisez Docker et relisez les skills installees."}},
{"@type": "Question", "name": "Que s'est-il passé avec EvoMap et Hermes Agent ?", "acceptedAnswer": {"@type": "Answer", "text": "Le 14 avril 2026, EvoMap a accuse Nous Research d'avoir copie l'architecture de son moteur Evolver. Nous Research a dementi. Rien n'a ete tranche publiquement : l'accusation de copie n'est pas prouvee."}}
]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/">OpenClaw, Hermes Agent ou Manus : quel agent IA choisir (2026) ?</a> — le comparatif de 6 agents avec scores, pépite et red flags.</li>
<li><a href="/blog/combien-coute-openclaw-prix-reel-alternatives-2026/">Combien coûte OpenClaw ? Prix réel et alternatives (2026)</a> — le budget ligne par ligne de l'agent auto-hébergé le plus suivi, heartbeat compris.</li>
<li><a href="/blog/dust-ai-avis-prix-credits-alternatives-2026/">Dust AI : avis, prix en crédits et alternatives (2026)</a> — la plateforme d'agents pour équipes, quand un agent par personne ne suffit plus.</li>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — la même question de garde-fous appliquée à un agent no-code.</li>
<li><a href="/blog/dify-n8n-flowise-agents-ia-autonomes-2026/">Dify, n8n ou Flowise : quelle plateforme d'agents IA choisir (2026) ?</a> — pour les équipes techniques qui construisent leurs propres agents.</li>
</ul>

</div></div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Hermes Agent est gratuit sous licence MIT, mais son budget réel va de 6 à 85 $ par mois selon le modèle, avec un surcoût fixe de 6 000 à 20 000 tokens par requête. Il convient à qui répète le même travail sur des mois et sait administrer un serveur. Fixez un plafond chez le fournisseur d'API, lancez-le dans Docker, mettez-le à jour (CVE-2026-9353) et vérifiez ses « terminé ».</p>
</div>
</footer>

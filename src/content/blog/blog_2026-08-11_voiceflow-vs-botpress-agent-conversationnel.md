---
title: "Voiceflow vs Botpress : quel chatbot IA choisir (2026) ?"
sujet: "Agents conversationnels"
description: "Voiceflow vs Botpress pour un agent conversationnel : architecture, NLU, self-hosting réel, pricing vérifié à la source. Le comparatif dev, pas marketing."
permalink: voiceflow-vs-botpress-agent-conversationnel
date: 2026-08-11
outils: ["Voiceflow", "Botpress"]
usage: "Automatisation & agents"
format: "article"
categorie: "Outils IA"
tags: ["voiceflow", "botpress", "agent conversationnel", "nlu", "self-hosting", "chatbot builder", "framework ia"]
readingTime: "19 min"
charte: rich
accent: "#4F46E5"
kicker: "OUTILS IA · AOÛT 2026"
standfirst: "Voiceflow ou Botpress pour construire un agent conversationnel en 2026 ? Réponses : comment chaque moteur NLU comprend une phrase, ce qu'il reste vraiment du self-hosting Botpress après le sunset de v12, le vrai coût par éditeur et par conversation, et les limites d'intégration que la doc marketing ne montre jamais."
keywords: ["voiceflow vs botpress", "botpress self-hosting", "voiceflow nlu", "framework agent conversationnel 2026", "botpress vs voiceflow developpeur"]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body">
<div class="container">

<p>Tu as un ticket Jira ouvert depuis trois jours : "évaluer un framework pour l'agent conversationnel V2". Tu as ouvert douze onglets, lu six comparatifs qui se copient les uns les autres, et tu es toujours au même point — Voiceflow et Botpress reviennent systématiquement en tête, mais personne ne répond à la question que tu poses vraiment. Pas "lequel est le plus joli" ou "lequel a le meilleur marketing". La question, c'est : qui contrôle quoi une fois que le canvas marketing est fermé et que tu es face au code, à l'API, aux limites de ton moteur NLU et à la question de savoir si tes données peuvent rester chez toi.</p>

<p>Les comparatifs génériques traitent Voiceflow et Botpress comme deux chatbot builders interchangeables qui se distinguent par le prix ou le nombre d'intégrations. C'est une erreur de cadrage pour qui code. Les deux outils répondent à une question d'architecture avant de répondre à une question de fonctionnalités : Voiceflow est un canvas propriétaire hébergé en cloud, pensé pour que designers et devs itèrent ensemble vite ; Botpress est un moteur pensé code-first, avec un historique open-source réel mais désormais compliqué. Confondre les deux, c'est le genre d'erreur qui coûte une migration six mois après le lancement.</p>

<p>Ce texte ne reprend pas le comparatif marché à 6 outils déjà publié sur Reflex IA (Voiceflow et Botpress y figurent en position 1 et 3). Il creuse un seul axe : l'angle développeur. Architecture du moteur NLU, ce que "self-hosting" veut vraiment dire chez Botpress en 2026 après le sunset de la v12, les limites d'intégration réelles (webhooks, API, canaux), et le pricing ramené à ce qu'il coûte vraiment de faire tourner un agent en production — pas en démo.</p>

<p>Les données viennent des pages officielles voiceflow.com et botpress.com (revérifiées en août 2026), de G2 (Voiceflow 4,6/5 sur 109 avis vérifiés, Botpress 4,5/5 sur 486 avis), de la documentation technique publique des deux plateformes (docs.voiceflow.com, botpress.com/docs), et de retours communautaires (r/AiAutomations, Discord Botpress). Quand une donnée n'a pas pu être vérifiée à la source officielle, elle est signalée comme telle plutôt que lissée.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver ici :</strong> comment le moteur NLU de chacun traite une phrase (intents, entités, slots), l'état réel du self-hosting Botpress après le sunset de v12 en 2026, les limites d'intégration natives de Voiceflow (pas de webhook natif, pas de CRM out-of-box), le pricing recalculé par éditeur et par conversation réelle, et un verdict par profil de builder — MVP solo, équipe produit, agence, contrainte de résidence des données.
</div>

<div class="toc-box">
<strong>Sommaire</strong>
<ul>
<li><a href="#voiceflow">1. Voiceflow : canvas visuel, moteur NLU hybride, prix par éditeur</a></li>
<li><a href="#botpress">2. Botpress : moteur code-first, prix par conversation + AI Spend</a></li>
<li><a href="#nlu-architecture">3. Comment chaque moteur NLU comprend une phrase</a></li>
<li><a href="#integrations">4. Intégrations, API et ce qu'aucun des deux ne fait nativement</a></li>
<li><a href="#self-hosting">5. Le vrai statut du self-hosting Botpress en 2026</a></li>
<li><a href="#comparatif">6. Face à face : les deux frameworks sur les critères qui comptent pour un dev</a></li>
<li><a href="#verdict">7. Quel framework pour quel profil de builder</a></li>
<li><a href="#faq">8. Questions fréquentes</a></li>
</ul>
</div>

<div class="needs-framework">
<h3>5 critères pour choisir entre Voiceflow et Botpress côté technique</h3>
<ul>
<li><span class="need-number">1</span> <strong>Contrôle de l'architecture :</strong> tu veux un canvas managé qui accélère l'itération, ou un moteur dans lequel tu peux descendre au code à tout moment ?</li>
<li><span class="need-number">2</span> <strong>Résidence des données :</strong> ton projet a une contrainte réglementaire (santé, finance, secteur public) qui impose un hébergement propre, pas un cloud partagé ?</li>
<li><span class="need-number">3</span> <strong>Canal cible :</strong> tu construis un agent vocal téléphonique, ou un agent texte multicanal avec beaucoup d'intégrations métier ?</li>
<li><span class="need-number">4</span> <strong>Modèle de coût à l'échelle :</strong> ton usage se mesure en éditeurs (taille d'équipe) ou en volume de conversations (taille d'audience) ?</li>
<li><span class="need-number">5</span> <strong>Maturité de l'équipe :</strong> l'agent sera piloté par des devs qui veulent écrire du code, ou par une équipe produit/CX qui a besoin d'un canvas lisible sans ouvrir un terminal ?</li>
</ul>
</div>

<h2 id="voiceflow">Voiceflow : canvas visuel, moteur NLU hybride, prix par éditeur</h2>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#6C3BF4;">VF</div>
<div class="tool-card-meta">
<div class="tool-card-name">Voiceflow</div>
<div class="tool-card-type">Canvas cloud pour agents conversationnels texte + voix</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2, 109 avis vérifiés</span></div>
</div>

<p>Voiceflow part d'un choix de design assumé : un canvas visuel où chaque étape de conversation est un bloc que tu relies aux autres — condition, appel API, réponse générative, capture d'entité. Le produit vise explicitement le travail à deux vitesses : un designer ou un CX manager construit le squelette de la conversation, un développeur branche la logique métier via des fonctions custom et des appels API. C'est une architecture "design-first" au sens propre : le canvas n'est pas une surcouche décorative posée sur un moteur code, c'est la structure de données elle-même.</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur 109 avis vérifiés (relevé mai 2026). La distribution est resserrée sur le haut : 79 des 109 avis sont 5 étoiles, 28 à 4 étoiles, seulement 2 avis en dessous de 3 étoiles cumulés. Le point le plus cité par les utilisateurs (80+ mentions) : la facilité de prise en main du canvas drag-and-drop.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts côté technique</h4>
<ul>
<li><span class="pro-dot"></span>Canvas visuel qui reste lisible même sur des flows à 50+ étapes — atout réel pour le debug en équipe</li>
<li><span class="pro-dot"></span>Téléphonie native (Twilio, Vonage) directement dans le même flow que le chat — Botpress ne le propose pas hors plan Enterprise</li>
<li><span class="pro-dot"></span>Classification d'intent hybride (NLU classique + LLM) documentée publiquement, avec export .vf compatible Git pour le versioning</li>
<li><span class="pro-dot"></span>Multi-modèle (GPT-4, Claude) accessible dès le plan Pro</li>
<li><span class="pro-dot"></span>Knowledge Base RAG intégrée comme fallback générique, sans avoir à designer chaque intent</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles côté technique</h4>
<ul>
<li><span class="con-dot"></span>Aucune option self-hosted ou on-premise — cloud uniquement, blocage dur pour les secteurs réglementés</li>
<li><span class="con-dot"></span>Pas de webhooks natifs, pas de connecteur CRM ou live chat out-of-box — il faut écrire du code de liaison</li>
<li><span class="con-dot"></span>Système de crédits jugé difficile à prévoir à l'échelle par plusieurs retours utilisateurs, surtout sur la voix</li>
<li><span class="con-dot"></span>Pas de top-up de crédits en cours de cycle : à quota épuisé, l'agent s'arrête jusqu'au renouvellement ou jusqu'à l'upgrade de palier</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir :</strong> Voiceflow est le canvas le plus rapide à prototyper pour une équipe mixte design/dev, avec un vrai avantage sur la voix. Mais c'est un choix d'architecture cloud-only assumé — si ta contrainte est la résidence des données ou l'intégration profonde à un stack interne sans glue code, ce n'est pas construit pour ça.</div>
</div>

<p>Le point technique le plus sous-estimé dans les comparatifs génériques : Voiceflow ne propose <strong>aucune</strong> option d'hébergement privé ou on-premise. Toute la donnée conversationnelle — logs, transcripts, contexte utilisateur — transite et reste sur l'infrastructure cloud de Voiceflow. Pour un MVP ou une agence qui déploie du support client grand public, ce n'est généralement pas un problème. Pour une équipe santé, finance ou secteur public avec une obligation de résidence des données, c'est un blocage dur dès le premier jour de l'évaluation technique — pas un détail de configuration à régler plus tard.</p>

<p><em>"Voiceflow reste utile pour du prototypage rapide ou pour montrer une démo à un client. Mais dès que le besoin devient un peu sérieux, ça commence à se sentir limité."</em> — retour communautaire, r/AiAutomations, 2026</p>

<p>Ce retour résume bien la tension du canvas propriétaire : rapide à démarrer, mais chaque sortie du chemin balisé (webhook natif, connecteur CRM, logique conditionnelle complexe) demande du code de liaison écrit à la main. Voiceflow assume ce choix — le produit documente lui-même qu'il n'y a "pas de webhooks natifs, pas d'intégration CRM ou live chat native" et que les cas avancés nécessitent du glue code ou un déploiement custom via l'API.</p>

<h3 id="voiceflow-pricing">Le prix Voiceflow, recalculé par éditeur</h3>

<p>Le pricing Voiceflow se structure autour de deux axes qui se multiplient : le palier (volume de crédits, fonctionnalités) et le nombre d'éditeurs (sièges avec accès au canvas). C'est ce deuxième axe que la home page pricing met le moins en avant.</p>

<div class="pricing-block">
<div class="pricing-block-title">Voiceflow — Plans vérifiés août 2026</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free (Sandbox)</div>
<div class="pricing-plan-price">$0<span>/mois</span></div>
<div class="pricing-plan-note">1 éditeur · 2 agents · ~1 000 crédits/mois · modèles de base · historique 7 jours</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Le plus courant</div>
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">$60<span>/éditeur/mois</span></div>
<div class="pricing-plan-note">10 000 crédits/mois · 20 agents · GPT-4 + Claude · historique 30 jours · +$50/éditeur suppl.</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Business</div>
<div class="pricing-plan-price">$150<span>/éditeur/mois</span></div>
<div class="pricing-plan-note">30 000 crédits/mois · agents illimités · historique illimité · +$50/éditeur suppl. · 15 appels voix simultanés</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Enterprise</div>
<div class="pricing-plan-price">Sur devis</div>
<div class="pricing-plan-note">Crédits/agents illimités · SSO/SCIM · hosting privé sur demande · SLA dédié</div>
</div>
</div>
</div>

<p>Le mécanisme à comprendre avant de chiffrer un projet : chaque éditeur supplémentaire ajoute $50/mois, quel que soit le palier Pro ou Business. Une équipe de 3 développeurs qui collaborent sur le même agent en Pro paie donc $60 + $50 + $50 = $160/mois, pas $60. Sur un palier Business à $150 de base, la même équipe de 3 monte à $250/mois. C'est un modèle qui se comporte comme un abonnement par siège logiciel, pas comme un prix produit — logique à intégrer dès le chiffrage, pas à découvrir sur la première facture.</p>

<p>Le deuxième point de vigilance concerne la voix : les appels téléphoniques consomment les crédits 10 à 17 fois plus vite que le texte selon la documentation officielle des crédits. Un appel de 10 minutes peut consommer l'équivalent d'environ 170 messages texte. Sur un plan Pro à 10 000 crédits/mois, un agent vocal actif épuise son quota nettement plus vite qu'un agent texte au même palier — un point de dimensionnement à anticiper avant de signer, pas après le premier pic de trafic.</p>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Voiceflow</div>
<h3>Plan Sandbox gratuit, sans carte bancaire requise</h3>
<p>Le plan Free (Sandbox) permet de prototyper un agent avec 2 agents actifs et environ 1 000 crédits/mois, sans CB. Pour débloquer GPT-4/Claude, l'historique 30 jours et la production réelle, il faut passer au plan Pro à $60/éditeur/mois — chaque éditeur additionnel ajoutant $50/mois.</p>
<div class="cta-trial-actions">
<a href="https://www.voiceflow.com/" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Voiceflow gratuitement →</a>
<span class="cta-trial-note">Sandbox gratuit et permanent · upgrade sans engagement mensuel</span>
</div>
</div>

<h2 id="botpress">Botpress : moteur code-first, prix par conversation + AI Spend</h2>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FF6B35;">BP</div>
<div class="tool-card-meta">
<div class="tool-card-name">Botpress</div>
<div class="tool-card-type">Moteur développeur pour agents IA, historique open-source</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,5/5</div><span class="tool-score-label">G2, 486 avis</span></div>
</div>

<p>Botpress inverse la priorité de Voiceflow : le canvas visuel existe, mais la plateforme est construite pour que descendre au code soit la norme, pas l'exception. Nodes JavaScript custom, plugins communautaires, appels API en logique conditionnelle avancée — l'interface visuelle sert de couche d'orchestration au-dessus d'un moteur que tu peux étendre sans attendre une fonctionnalité produit. C'est cette philosophie qui explique la note G2 détaillée : 8,4/10 en Ease of Use, 8,5/10 en Ease of Setup, mais avec des retours qui pointent régulièrement une documentation correcte sur les cas simples et plus faible sur les cas avancés.</p>

<div class="ratings-block">
<p>G2 : 4,5/5 sur 486 avis — le plus large échantillon des deux outils comparés ici. Les avis positifs citent la puissance de personnalisation et l'intégration GPT native ; les avis négatifs pointent une documentation qui force à "reverse-engineer" des projets d'exemple pour les cas avancés, et des analytics plus limitées que sur des plateformes concurrentes (pas d'analyse d'entonnoir, pas d'A/B testing natif).</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts côté technique</h4>
<ul>
<li><span class="pro-dot"></span>Moteur pensé code-first : nodes JS custom, plugins communautaires, logique conditionnelle avancée sans sortir de la plateforme</li>
<li><span class="pro-dot"></span>50+ intégrations directes documentées, live chat et Zendesk natifs — plus de canaux gérés nativement que Voiceflow (hors téléphonie)</li>
<li><span class="pro-dot"></span>AI Spend facturé au coût fournisseur sans marge — transparence réelle sur le poste le plus variable du budget</li>
<li><span class="pro-dot"></span>Communauté Discord active (9 000+ membres) qui compense en partie les lacunes de la doc officielle sur les cas avancés</li>
<li><span class="pro-dot"></span>Historique open-source réel (moteur v12 publié sous licence MIT sur GitHub, 14,8k stars)</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles côté technique</h4>
<ul>
<li><span class="con-dot"></span>La branche open-source v12 est officiellement <strong>sunset</strong> depuis 2023 — plus de mises à jour de sécurité, plus de nouveaux déploiements possibles (détail complet plus bas)</li>
<li><span class="con-dot"></span>Pas de canal voix/téléphonie en dehors du plan Enterprise sur devis</li>
<li><span class="con-dot"></span>Analytics moins avancées que Voiceflow : pas d'analyse d'entonnoir, pas d'A/B testing natif, segmentation limitée</li>
<li><span class="con-dot"></span>Documentation jugée correcte sur les scénarios standards mais insuffisante sur les cas avancés selon plusieurs avis vérifiés</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir :</strong> Botpress reste le choix le plus cohérent pour une équipe qui veut écrire du code plutôt que contourner un canvas fermé, avec un vrai historique open-source. Mais l'étiquette "open-source self-hosted" qui circule encore dans beaucoup de comparatifs ne reflète plus la réalité 2026 du produit principal — c'est le point que la section suivante détaille.</div>
</div>

<div class="pullquote">
"Botpress vend toujours l'image d'un outil open-source self-hostable. Le produit que la majorité des nouveaux utilisateurs découvrent aujourd'hui, c'est Botpress Cloud — propriétaire sur ses composants clés."
</div>

<h3 id="botpress-pricing">Le prix Botpress, recalculé par conversation + AI Spend</h3>

<p>Botpress facture sur un modèle en deux couches : un abonnement de base par palier, plus un poste "AI Spend" séparé qui reflète la consommation réelle du LLM branché derrière l'agent. C'est structurellement différent du modèle par éditeur de Voiceflow — ici, le coût suit le volume d'usage, pas la taille de l'équipe qui construit.</p>

<div class="pricing-block">
<div class="pricing-block-title">Botpress — Plans vérifiés août 2026</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Pay-as-you-go</div>
<div class="pricing-plan-price">$0<span>+ AI Spend</span></div>
<div class="pricing-plan-note">500 messages entrants/mois · 1 siège · $5 de crédit IA/mois inclus</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Entrée production</div>
<div class="pricing-plan-name">Plus</div>
<div class="pricing-plan-price">$89<span>/mois + AI Spend</span></div>
<div class="pricing-plan-note">1 Go de stockage Vector DB · handoff humain · insights de conversation · retrait du branding</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Team</div>
<div class="pricing-plan-price">$750<span>/mois + AI Spend</span></div>
<div class="pricing-plan-note">Sièges illimités · 1 500 conversations/mois · RBAC · analytics équipe</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Enterprise</div>
<div class="pricing-plan-price">Sur devis</div>
<div class="pricing-plan-note">Canal voix · support dédié · SLA · résidence des données personnalisée</div>
</div>
</div>
</div>

<p>La bascule de facturation à surveiller de près : le poste AI Spend n'est pas plafonné par défaut. Botpress facture la consommation LLM "au prix fournisseur, sans marge" — ce qui est honnête sur le principe, mais laisse la variabilité budgétaire entièrement du côté du volume de conversations et de la complexité des prompts. Sur le plan Plus à $89/mois, une équipe qui sous-estime son AI Spend peut voir sa facture totale dépasser largement le prix affiché du palier — le plafond de dépense IA doit être configuré manuellement pour éviter la surprise.</p>

<p>Le saut de palier Plus → Team ($89 à $750/mois) est net et mérite d'être chiffré avant de s'engager : il correspond moins à une progression de fonctionnalités graduelle qu'à un changement de destinataire — Plus vise un opérateur solo ou une petite équipe, Team vise une organisation support déjà structurée avec RBAC et analytics d'équipe. Il n'existe pas de palier intermédiaire officiel entre les deux en 2026.</p>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Botpress</div>
<h3>Pay-as-you-go gratuit avec $5 de crédit IA inclus</h3>
<p>Le plan Pay-as-you-go ne demande pas d'abonnement de base : 500 messages entrants par mois, 1 siège, $5 de crédit IA mensuel inclus, puis facturation à l'usage au-delà. Pour la production réelle (retrait du branding, handoff humain, stockage vectoriel), il faut passer au plan Plus à $89/mois + AI Spend.</p>
<div class="cta-trial-actions">
<a href="https://botpress.com/" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Botpress gratuitement →</a>
<span class="cta-trial-note">Pas de CB requise pour démarrer · plafond de dépense IA à configurer manuellement</span>
</div>
</div>

<h2 id="nlu-architecture">Comment chaque moteur NLU comprend une phrase</h2>

<p>C'est le cœur technique de la comparaison, et c'est le point que la majorité des comparatifs marketing survolent en une phrase ("les deux ont une IA avancée"). Les deux plateformes reposent sur une architecture voisine dans les grandes lignes — intents, utterances, entités — mais avec des choix de mise en œuvre qui changent concrètement l'expérience de builder un flow complexe.</p>

<p>Chez <strong>Voiceflow</strong>, le pipeline NLU accepte deux modes : la classification classique par intent/utterance entraînée sur tes exemples, et un mode hybride qui délègue une partie de la classification à un LLM quand la confiance du modèle NLU natif est trop basse. Le moteur retourne l'intent le plus probable accompagné de ses entités, plus une liste des 9 intents alternatifs les mieux classés avec leur score de confiance — utile pour débugger un flow qui hésite entre deux intentions proches. Les entités servent aussi à valider des données saisies (un email mal formé, par exemple) directement dans le flow, sans code de validation séparé.</p>

<p>Chez <strong>Botpress</strong>, l'architecture s'organise autour d'un triptyque intent/entité/slot. Chaque intent doit être créé manuellement avec ses phrases d'exemple. Les slots représentent les paramètres nécessaires pour compléter l'action associée à un intent — le moteur NLU natif tague chaque token du message utilisateur, et si un token correspond à un slot attendu, il est automatiquement rattaché à l'objet `event.nlu.slots`, accessible en code dans les nodes suivants. Le remplissage de slot peut être configuré avec un nombre de tentatives de relance si l'information manque — le moteur redemande automatiquement l'information avant d'abandonner.</p>

<figure class="workflow-figure">
<div class="wf-label">Voiceflow vs Botpress — où vit le contrôle du flow</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 380" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;">
<rect width="700" height="380" fill="#FAFAF9" rx="10"/>
<text x="175" y="34" font-size="13" font-weight="700" fill="#6C3BF4" text-anchor="middle">VOICEFLOW</text>
<text x="525" y="34" font-size="13" font-weight="700" fill="#FF6B35" text-anchor="middle">BOTPRESS</text>
<line x1="350" y1="20" x2="350" y2="360" stroke="#e8e8e5" stroke-width="1.5" stroke-dasharray="4 3"/>

<rect x="50" y="54" width="250" height="56" rx="8" fill="#6C3BF4" fill-opacity="0.10" stroke="#6C3BF4" stroke-width="1.5"/>
<text x="175" y="78" font-size="11.5" font-weight="700" fill="#5b21b6" text-anchor="middle">Canvas visuel = structure</text>
<text x="175" y="95" font-size="10" fill="#5b21b6" text-anchor="middle">le flow EST la donnée du bot</text>

<rect x="400" y="54" width="250" height="56" rx="8" fill="#FF6B35" fill-opacity="0.10" stroke="#FF6B35" stroke-width="1.5"/>
<text x="525" y="78" font-size="11.5" font-weight="700" fill="#a34115" text-anchor="middle">Canvas = orchestration</text>
<text x="525" y="95" font-size="10" fill="#a34115" text-anchor="middle">code JS pilote la logique réelle</text>

<rect x="50" y="128" width="250" height="70" rx="8" fill="#fff" stroke="#e8e8e5" stroke-width="1.5"/>
<text x="175" y="150" font-size="11" font-weight="700" fill="#111" text-anchor="middle">NLU hybride</text>
<text x="175" y="167" font-size="9.5" fill="#666" text-anchor="middle">intents + entités + fallback LLM</text>
<text x="175" y="182" font-size="9.5" fill="#666" text-anchor="middle">9 intents alternatifs scorés</text>

<rect x="400" y="128" width="250" height="70" rx="8" fill="#fff" stroke="#e8e8e5" stroke-width="1.5"/>
<text x="525" y="150" font-size="11" font-weight="700" fill="#111" text-anchor="middle">NLU + slots</text>
<text x="525" y="167" font-size="9.5" fill="#666" text-anchor="middle">tagging token par token</text>
<text x="525" y="182" font-size="9.5" fill="#666" text-anchor="middle">event.nlu.slots exploitable en code</text>

<rect x="50" y="216" width="250" height="70" rx="8" fill="#fff" stroke="#e8e8e5" stroke-width="1.5"/>
<text x="175" y="238" font-size="11" font-weight="700" fill="#111" text-anchor="middle">Extension</text>
<text x="175" y="255" font-size="9.5" fill="#666" text-anchor="middle">fonctions custom + appels API</text>
<text x="175" y="270" font-size="9.5" fill="#666" text-anchor="middle">pas de webhook natif</text>

<rect x="400" y="216" width="250" height="70" rx="8" fill="#fff" stroke="#e8e8e5" stroke-width="1.5"/>
<text x="525" y="238" font-size="11" font-weight="700" fill="#111" text-anchor="middle">Extension</text>
<text x="525" y="255" font-size="9.5" fill="#666" text-anchor="middle">nodes JS + plugins communautaires</text>
<text x="525" y="270" font-size="9.5" fill="#666" text-anchor="middle">50+ intégrations directes</text>

<rect x="50" y="304" width="250" height="56" rx="8" fill="#f0f5ff" stroke="#90CAF9" stroke-width="1.5"/>
<text x="175" y="326" font-size="11" font-weight="700" fill="#0d3b6e" text-anchor="middle">Hébergement</text>
<text x="175" y="343" font-size="9.5" fill="#0d3b6e" text-anchor="middle">100% cloud Voiceflow, aucune option privée</text>

<rect x="400" y="304" width="250" height="56" rx="8" fill="#fff8f0" stroke="#f5c98a" stroke-width="1.5"/>
<text x="525" y="326" font-size="11" font-weight="700" fill="#7a5000" text-anchor="middle">Hébergement</text>
<text x="525" y="343" font-size="9.5" fill="#7a5000" text-anchor="middle">Cloud par défaut, v12 self-host sunset</text>
</svg>
<figcaption>Données : documentation officielle Voiceflow (docs.voiceflow.com) et Botpress (botpress.com/docs), vérifiées août 2026. Schéma éditorial Reflex IA.</figcaption>
</figure>

<p>La différence pratique se sent surtout au moment de déboguer un flow qui se comporte mal. Sur Voiceflow, tu inspectes le canvas et la liste des intents alternatifs scorés — le diagnostic reste largement visuel. Sur Botpress, tu inspectes l'objet `event.nlu` en code, ce qui demande de savoir lire une structure JSON mais donne un accès plus fin à ce que le moteur a réellement extrait, slot par slot. Aucun des deux n'est strictement "meilleur" en NLU brut — les deux s'appuient sur des architectures de classification d'intent comparables dans leur principe. La vraie différence est où vit le contrôle : dans le canvas (Voiceflow) ou dans le code qui consomme la sortie du canvas (Botpress).</p>

<h2 id="integrations">Intégrations, API et ce qu'aucun des deux ne fait nativement</h2>

<p>Sur le papier, les deux plateformes affichent des catalogues d'intégrations généreux. Dans les faits, chacune a des angles morts précis qu'un builder découvre généralement au moment où il en a besoin, pas en lisant la page marketing.</p>

<p><strong>Voiceflow</strong> ne propose ni webhooks entrants natifs, ni connecteur CRM prêt à l'emploi, ni intégration live chat native pour transférer une conversation vers un agent humain via un outil tiers (Zendesk, Intercom) sans code de liaison. Le contournement documenté passe par l'API Voiceflow et des fonctions custom — techniquement faisable, mais ça retire une partie de la promesse "no-code accéléré" dès que le projet sort du strict canvas conversationnel. À l'inverse, l'export .vf des projets, compatible avec un système de contrôle de version comme Git, est un vrai plus pour une équipe qui veut suivre l'évolution d'un flow comme du code — un détail rarement mis en avant mais concrètement utile en revue d'équipe.</p>

<p><strong>Botpress</strong> inverse la donne côté intégrations directes : plus de 50 connecteurs documentés, un live chat intégré, une intégration Zendesk native, ce qui réduit le besoin de glue code pour des cas de support client standards. Le point faible se situe ailleurs : les analytics. Pas d'analyse d'entonnoir de conversation native, pas d'A/B testing intégré pour comparer deux versions d'un flow, segmentation utilisateur limitée, et plusieurs retours signalent qu'il n'est pas trivial de retrouver les variables d'un utilisateur donné (nom, email capturés en cours de conversation) sans requêter soi-même la donnée stockée. Pour un produit qui vise les équipes support, c'est une lacune qui pèse davantage que pour un simple bot de démonstration.</p>

<p><em>"La doc couvre bien les scénarios de base, mais dès qu'on sort du chemin standard, il faut aller lire le code des projets d'exemple ou passer par le Discord pour trouver la réponse."</em> — synthèse de retours utilisateurs Botpress, G2 et communauté, 2026</p>

<p>Ce contraste documentation/communauté est structurant pour estimer le vrai coût d'onboarding. Botpress compense une doc officielle inégale par une communauté Discord de plus de 9 000 membres, activement utilisée pour du support par les pairs. Voiceflow, avec une doc plus complète sur le cœur produit, laisse moins de zones d'ombre sur l'usage standard mais documente peu ses propres limites d'intégration — elles se découvrent en pratique, pas en lisant la doc en amont.</p>

<div class="gem-box">
<strong>La pépite :</strong> le point que la majorité des comparatifs marketing ne creusent jamais — Botpress facture l'AI Spend "au prix fournisseur, sans marge". Ce détail, documenté noir sur blanc dans le pricing officiel, change le calcul de rentabilité à volume : sur un projet qui consomme beaucoup de tokens (agent avec long contexte, RAG dense), l'écart de coût entre Botpress (base + AI Spend au prix coûtant) et un concurrent qui marge sur les tokens consommés peut représenter plusieurs centaines de dollars par mois à volume égal. À vérifier au cas par cas, mais c'est une variable de calcul trop souvent absente des tableaux comparatifs qui ne listent que le prix du palier de base.
</div>

<table class="comparison-table">
<thead>
<tr><th>Critère technique</th><th>Voiceflow</th><th>Botpress</th></tr>
</thead>
<tbody>
<tr><td>Philosophie d'architecture</td><td>Canvas visuel = structure du bot (design-first)</td><td class="cell-winner">Canvas = orchestration, code JS pilote la logique (code-first)</td></tr>
<tr><td>Moteur NLU</td><td class="cell-winner">Hybride natif + LLM, 9 intents alternatifs scorés</td><td>Intent + entité + slot, tagging token par token</td></tr>
<tr><td>Self-hosting réel en 2026</td><td>Aucune option, jamais proposée</td><td>v12 open-source sunset depuis 2023, Cloud partiellement propriétaire</td></tr>
<tr><td>Téléphonie / canal voix natif</td><td class="cell-winner">Oui, Twilio/Vonage inclus dès Pro</td><td>Non hors plan Enterprise sur devis</td></tr>
<tr><td>Intégrations directes documentées</td><td>Limitées, pas de webhook natif</td><td class="cell-winner">50+ connecteurs, live chat et Zendesk natifs</td></tr>
<tr><td>Modèle de pricing</td><td>Par éditeur (+$50/siège suppl.)</td><td class="cell-winner">Base + AI Spend au coût fournisseur</td></tr>
<tr><td>Export / versioning</td><td class="cell-winner">.vf compatible Git</td><td>Code source des nodes custom versionnable</td></tr>
<tr><td>Analytics natives</td><td class="cell-winner">Plus avancées (analytics prioritaires dès Business)</td><td>Limitées : pas d'entonnoir, pas d'A/B testing natif</td></tr>
<tr><td>G2 (vérifié 2026)</td><td>4,6/5 sur 109 avis</td><td>4,5/5 sur 486 avis</td></tr>
</tbody>
</table>

<h2 id="self-hosting">Le vrai statut du self-hosting Botpress en 2026</h2>

<p>C'est le point le plus mal documenté dans les comparatifs marché, et c'est celui qui fait le plus de dégâts s'il est découvert après le choix technique plutôt qu'avant. Beaucoup de contenus encore en ligne en 2026 présentent Botpress comme "la plateforme open-source self-hostée" par opposition au cloud propriétaire de Voiceflow. C'était vrai. Ce ne l'est plus de la même façon.</p>

<div class="redflag-box">
<strong>Red flags à connaître avant de miser sur le self-hosting Botpress</strong>
<ul>
<li>❌ <strong>Botpress v12 est officiellement sunset :</strong> la branche open-source historique (licence MIT, dépôt GitHub à 14,8k stars) n'a plus reçu de release depuis le 22 juin 2023 (v12.30.9). Elle n'est plus disponible à l'achat ni au déploiement neuf, et ne reçoit plus aucun correctif de sécurité.</li>
<li>❌ <strong>Botpress Cloud, le produit actuel, n'est pas intégralement open-source :</strong> les équipes techniques peuvent inspecter une partie du code du moteur, mais les composants clés du produit cloud restent propriétaires. Ce n'est pas l'équivalent self-hostable de ce que le v12 proposait.</li>
<li>❌ <strong>Aucune roadmap publique de retour à un self-hosting officiellement supporté</strong> n'a été communiquée par Botpress à date d'août 2026 — les nouvelles fonctionnalités, intégrations IA et améliorations sortent exclusivement sur le Cloud.</li>
<li>❌ <strong>Le déploiement manuel de v12 reste techniquement possible</strong> (le code existe toujours sur GitHub, des guides communautaires documentent le déploiement sur Railway ou un VPS avec PostgreSQL), mais tourner en production une version non maintenue depuis 2023 est un risque de sécurité assumé, pas une stratégie recommandée par l'éditeur lui-même.</li>
</ul>
</div>

<p>Concrètement, si ton critère n°1 dans la grille de décision est "je veux héberger l'agent conversationnel sur mon infra pour garder mes données chez moi", la réponse honnête en 2026 n'est ni "Voiceflow" (zéro option, jamais proposée) ni "Botpress, il est open-source" (le produit actif ne l'est plus au sens où l'entend la question). La vraie réponse se trouve ailleurs : soit tu acceptes le cloud managé de l'un des deux (avec, pour Botpress Enterprise, une option de "résidence des données personnalisée" sur devis — à négocier explicitement, pas un acquis du plan standard), soit tu regardes des frameworks conçus self-host dès le départ (Rasa, ou une stack maison sur un LLM open-weight), qui sortent du périmètre de cet article mais qui sont la réponse honnête à une contrainte de résidence stricte.</p>

<div class="pullquote">
"Open-source" et "self-hostable en production" ont divergé chez Botpress en 2026. Choisir l'un pour son historique ne garantit plus l'autre.
</div>

<p>Ce point mérite d'être creusé parce qu'il inverse une partie de la logique de choix "développeur = Botpress" qui circule par défaut. Botpress reste objectivement plus proche du code et plus extensible que Voiceflow — ça, la comparaison NLU et intégrations le confirme. Mais "développeur-friendly" et "self-hostable" sont deux qualités différentes, et 2026 est l'année où elles ont clairement divergé chez Botpress. Un builder qui choisit Botpress pour son ouverture au code doit savoir qu'il choisit un produit cloud avec un historique open-source, pas un produit self-hostable avec une option cloud en plus.</p>

<h2 id="comparatif">Face à face : les deux frameworks sur les critères qui comptent pour un dev</h2>

<p>Une fois l'architecture, le NLU, le self-hosting et les intégrations posés, la question qui reste pour un builder qui code : dans quel scénario concret chaque outil gagne vraiment, indépendamment du marketing des deux entreprises.</p>

<p><strong>Voiceflow gagne</strong> quand le projet a une composante voix/téléphonie réelle (support client par téléphone, IVR intelligent), quand l'équipe mélange profils techniques et non-techniques qui doivent lire le même flow sans traduction, et quand la vitesse de prototypage prime sur le contrôle fin de chaque intégration. Le canvas visuel, lisible même à 50+ étapes selon les retours utilisateurs, reste un vrai avantage collaboratif qu'un outil code-first ne réplique pas facilement.</p>

<p><strong>Botpress gagne</strong> quand l'équipe est majoritairement développeur et préfère écrire une fonction plutôt que chercher le bon bloc dans un canvas, quand le projet a besoin d'intégrations métier profondes (CRM, live chat, Zendesk) sans multiplier le glue code, et quand la prévisibilité du coût par token compte plus que la prévisibilité du coût par siège. Le revers : accepter que "open-source" ne veut plus dire "self-hostable en production" pour la version activement maintenue.</p>

<p>Aucun des deux ne gagne sur la contrainte de résidence stricte des données — c'est le point aveugle commun aux deux plateformes une fois qu'on sort du narratif marketing. Un builder confronté à cette contrainte précise doit élargir sa recherche au-delà de ce duel, vers des frameworks pensés self-host dès l'origine.</p>

<table class="verdict-table" id="verdict-table">
<thead>
<tr><th>Profil de builder</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>MVP solo ou petite équipe produit, besoin de vitesse</td><td>Voiceflow (Pro)</td><td>Canvas rapide à prototyper, pas besoin de code pour un premier flow fonctionnel, coût prévisible par siège</td></tr>
<tr><td>Agent avec canal vocal/téléphonique</td><td>Voiceflow</td><td>Seul des deux à intégrer nativement Twilio/Vonage dans le même flow que le chat ; Botpress réserve la voix à l'Enterprise sur devis</td></tr>
<tr><td>Équipe développeurs qui veut du contrôle code et des intégrations métier profondes</td><td>Botpress (Plus ou Team)</td><td>Nodes JS custom, 50+ intégrations directes, AI Spend facturé au coût réel sans marge</td></tr>
<tr><td>Contrainte réglementaire stricte de résidence des données</td><td>Ni l'un ni l'autre en standard</td><td>Voiceflow : aucune option privée. Botpress : v12 self-host sunset, Cloud partiellement propriétaire. Négocier l'Enterprise ou regarder un framework self-host dès l'origine</td></tr>
<tr><td>Support client multicanal avec beaucoup d'intégrations tierces (CRM, live chat)</td><td>Botpress</td><td>Live chat et Zendesk natifs, catalogue d'intégrations plus large ; limite : analytics d'entonnoir moins avancées</td></tr>
<tr><td>Agence qui gère plusieurs agents pour plusieurs clients</td><td>Voiceflow si volume de sièges maîtrisé, Botpress si volume de conversations maîtrisé</td><td>Le modèle par éditeur de Voiceflow favorise les petites équipes ; le modèle par conversation + AI Spend de Botpress favorise les gros volumes avec peu de mainteneurs</td></tr>
</tbody>
</table>

<div class="faq-section">
<div class="container">
<h2 id="faq">Questions fréquentes</h2>

<div class="faq-item">
<h3>Botpress est-il vraiment open-source en 2026 ?</h3>
<p>Historiquement oui, et le code v12 reste publié sous licence MIT sur GitHub (14,8k stars). Mais cette branche est officiellement sunset depuis 2023 (dernière release le 22 juin 2023, v12.30.9) : plus de mises à jour de sécurité, plus de nouveaux déploiements recommandés. Le produit actif, Botpress Cloud, n'expose que partiellement son code — les composants clés restent propriétaires. "Open-source" décrit l'historique du projet plus que son état de production actuel.</p>
</div>

<div class="faq-item">
<h3>Peut-on self-hoster Botpress en production aujourd'hui ?</h3>
<p>Techniquement, le code v12 est toujours déployable (des guides communautaires documentent un déploiement sur Railway ou un VPS avec PostgreSQL), mais faire tourner une version sans correctif de sécurité depuis 2023 en production est un risque assumé, pas une pratique recommandée par l'éditeur. Il n'existe pas d'équivalent self-hostable activement maintenu du produit Cloud actuel.</p>
</div>

<div class="faq-item">
<h3>Voiceflow propose-t-il une option d'hébergement privé ?</h3>
<p>Non, à aucun palier standard. Voiceflow fonctionne exclusivement en cloud géré par l'éditeur. La documentation Enterprise mentionne un "private cloud hosting sur demande", mais c'est une option commerciale négociée cas par cas au niveau Enterprise, pas une fonctionnalité disponible sur les plans Pro ou Business.</p>
</div>

<div class="faq-item">
<h3>Quel outil a le meilleur moteur NLU pour un cas d'usage complexe ?</h3>
<p>Aucun des deux ne surclasse l'autre en NLU brut — les deux reposent sur des architectures de classification d'intent comparables (intents, utterances, entités). La différence est où vit le contrôle : dans le canvas visuel scoré (Voiceflow, avec fallback LLM et 9 intents alternatifs) ou dans l'objet de code exploitable en aval (Botpress, avec slots accessibles via `event.nlu.slots`). Le choix dépend de si ton équipe préfère déboguer visuellement ou en code.</p>
</div>

<div class="faq-item">
<h3>Quel outil coûte le moins cher pour une équipe de 3 développeurs ?</h3>
<p>Ça dépend du volume de conversations. Sur Voiceflow Pro, 3 éditeurs coûtent $160/mois ($60 + 2×$50) quel que soit le trafic. Sur Botpress Plus, 3 devs restent à $89/mois + AI Spend variable — moins cher à faible trafic, potentiellement plus cher à fort volume de conversations ou de tokens consommés. Chiffrer l'AI Spend estimé avant de comparer les deux prix affichés.</p>
</div>

<div class="faq-item">
<h3>Botpress ou Voiceflow pour un agent vocal téléphonique ?</h3>
<p>Voiceflow, sans ambiguïté sur les plans standards : intégration native Twilio/Vonage dès le plan Pro, dans le même flow que le chat. Botpress ne propose le canal voix qu'en Enterprise sur devis — un choix de positionnement produit, pas une limitation technique temporaire.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Botpress est-il vraiment open-source en 2026 ?", "acceptedAnswer": {"@type": "Answer", "text": "Historiquement oui, et le code v12 reste publié sous licence MIT sur GitHub. Mais cette branche est officiellement sunset depuis 2023 (dernière release juin 2023) : plus de mises à jour de sécurité, plus de nouveaux déploiements recommandés. Le produit actif, Botpress Cloud, n'expose que partiellement son code."}}, {"@type": "Question", "name": "Peut-on self-hoster Botpress en production aujourd'hui ?", "acceptedAnswer": {"@type": "Answer", "text": "Techniquement le code v12 reste déployable via des guides communautaires, mais faire tourner une version sans correctif de sécurité depuis 2023 en production est un risque assumé, pas une pratique recommandée par l'éditeur. Il n'existe pas d'équivalent self-hostable activement maintenu du produit Cloud actuel."}}, {"@type": "Question", "name": "Voiceflow propose-t-il une option d'hébergement privé ?", "acceptedAnswer": {"@type": "Answer", "text": "Non à aucun palier standard. Voiceflow fonctionne exclusivement en cloud géré par l'éditeur. Un private cloud hosting existe uniquement en option commerciale négociée au niveau Enterprise."}}, {"@type": "Question", "name": "Quel outil a le meilleur moteur NLU pour un cas d'usage complexe ?", "acceptedAnswer": {"@type": "Answer", "text": "Aucun des deux ne surclasse l'autre en NLU brut, les architectures sont comparables. La différence est où vit le contrôle : canvas visuel scoré avec fallback LLM chez Voiceflow, objet de code exploitable avec slots chez Botpress."}}, {"@type": "Question", "name": "Quel outil coûte le moins cher pour une équipe de 3 développeurs ?", "acceptedAnswer": {"@type": "Answer", "text": "Sur Voiceflow Pro, 3 éditeurs coûtent 160 dollars par mois quel que soit le trafic. Sur Botpress Plus, 3 devs restent à 89 dollars par mois plus AI Spend variable, moins cher à faible trafic mais potentiellement plus cher à fort volume."}}, {"@type": "Question", "name": "Botpress ou Voiceflow pour un agent vocal téléphonique ?", "acceptedAnswer": {"@type": "Answer", "text": "Voiceflow, sans ambiguïté : intégration native Twilio et Vonage dès le plan Pro. Botpress ne propose le canal voix qu'en Enterprise sur devis."}}]}
</script>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/make-vs-n8n-automatisation-2026/">Make vs n8n 2026 : lequel choisir pour automatiser ?</a> — même logique de choix technique low-code vs code-first, appliquée à l'automatisation</li>
<li><a href="/blog/taskade-vs-notion-workspace-ia-2026/">Taskade vs Notion : quel workspace IA choisir en 2026</a> — un autre comparatif structuré autour de l'architecture produit plutôt que du seul feature-check</li>
<li><a href="/blog/agents-ia-business-en-ligne-2026/">Sintra AI vs Lindy AI vs GoHighLevel : agents IA 2026</a> — pour comparer des agents IA orientés business plutôt que framework de construction</li>
<li><a href="/blog/copy-ai-vs-jasper-publicites-2026/">Copy.ai vs Jasper : le match publicités 2026</a> — même méthode de comparatif direct à deux outils, appliquée au copywriting IA</li>
<li><a href="/blog/automatiser-community-management-make-2026/">Automatiser son community management avec Make (2026)</a> — pour la modération et l'animation d'une communauté Discord plutôt que le support client, avec Make et MEE6 en alternative aux plateformes d'agent conversationnel.</li>
</ul>

</div>
</div>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Voiceflow et Botpress ne se départagent pas sur le prix ou le nombre de fonctionnalités, mais sur une question d'architecture. Voiceflow est un canvas cloud design-first avec téléphonie native, facturé par éditeur — rapide à prototyper, zéro option d'hébergement privé. Botpress est un moteur code-first avec un historique open-source réel mais sunset depuis 2023 sur sa branche self-hostable, facturé par conversation et AI Spend au coût fournisseur. Aucun des deux ne répond à une contrainte stricte de résidence des données en standard — c'est l'angle mort commun que le marketing des deux plateformes n'affiche jamais.</p>
</div>
</footer>
</output>

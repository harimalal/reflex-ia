---
title: "Créer un agent IA RAG avec Make pour sa PME (2026)"
sujet: "Agent IA RAG PME"
description: "Architecture RAG avec Make pour connecter un agent IA aux données internes d'une PME : coût réel (Pinecone vs Dust), pièges de chunking et RGPD des embeddings."
permalink: agent-ia-rag-make-pme-2026
date: 2026-09-28
format: "article"
usage: "Automatisation & agents"
outils: ["Make", "Dust"]
categorie: "Systèmes IA"
tags: [make, rag, agent ia, pme, pinecone, dust, architecture, vector database, "2026"]
readingTime: "16 min"
charte: rich
accent: "#7C3AED"
kicker: "SYSTÈMES IA · SEPTEMBRE 2026"
standfirst: "Un assistant IA branché sur vos propres documents plutôt que sur des connaissances génériques : voici comment monter cette architecture avec Make, ce qu'elle coûte réellement face à une solution clé en main comme Dust, et pourquoi 8 projets RAG sur 10 échouent avant la mise en production."
keywords: [rag pme, make rag, architecture rag entreprise, agent ia données internes, make ai agents pinecone, dust vs make, rag entreprise 2026]
---

<div class="reading-bar"><div class="reading-fill" id="rFill"></div></div>

<div class="article-body">
<div class="container">

<p>Vous avez demandé à ChatGPT ou à Claude quelle est votre politique de remboursement, votre grille tarifaire 2026 ou la procédure pour résilier un contrat client — et l'IA a répondu avec assurance, de façon plausible, et complètement à côté. Elle ne connaît pas vos documents internes. Elle ne peut pas les connaître : elle a été entraînée sur le web public, pas sur le PDF de vos CGV mis à jour en mars dernier ni sur le wiki Notion de votre équipe support.</p>

<p>La réponse technique à ce problème porte un nom depuis quelques années et un statut différent depuis 2026 : le RAG, Retrieval-Augmented Generation. Le principe est simple à énoncer — brancher un modèle de langage sur une recherche dans vos propres documents avant qu'il ne rédige sa réponse — et brutalement plus difficile à exécuter correctement que ne le laissent croire les tutoriels qui s'arrêtent au schéma de principe. Une donnée devrait pourtant faire réfléchir avant de se lancer tête baissée : 80% des projets RAG en entreprise connaissent un échec critique, et 73% de ces échecs viennent de l'étape de récupération de l'information elle-même, pas du modèle de langage.</p>

<p>Cet article documente l'architecture concrète que Make permet de monter — agent IA, recherche sémantique sur une base vectorielle, distribution de la réponse sourcée — ce qu'elle coûte réellement face à une solution clé en main comme Dust, les pièges techniques qui expliquent la majorité des échecs, et ce que le RGPD impose dès que ces documents contiennent des données personnelles.</p>

<div class="highlight-box">
<strong>Ce que tu vas trouver :</strong> l'architecture à 4 briques (documents → base vectorielle → agent Make → distribution), le calcul de coût réel Make + Pinecone face à Dust en solution clé en main, les 4 pièges techniques qui expliquent la majorité des échecs RAG documentés en 2026, et ce que le RGPD dit des embeddings qui encodent des données personnelles.
</div>

<div class="toc-box">
<strong>Sommaire</strong>
<ol>
<li><a href="#pourquoi">Pourquoi un agent générique ne suffit pas pour une PME</a></li>
<li><a href="#architecture">L'architecture à 4 briques : documents, base vectorielle, agent Make, distribution</a></li>
<li><a href="#prix">Combien ça coûte : Make + Pinecone maison vs Dust clé en main</a></li>
<li><a href="#pieges">Les 4 pièges qui expliquent la majorité des échecs RAG</a></li>
<li><a href="#rgpd">RGPD : ce qu'il faut verrouiller avant de brancher Make sur vos données</a></li>
<li><a href="#verdict">Verdict : construire ou externaliser ?</a></li>
</ol>
</div>

<div class="needs-framework">
<h3>4 critères pour évaluer une architecture RAG en PME</h3>
<ul>
<li><span class="need-number">1</span> <strong>Gouvernance des sources :</strong> qui alimente la base documentaire, à quelle fréquence, et comment détecter un document devenu obsolète avant qu'il ne pollue les réponses.</li>
<li><span class="need-number">2</span> <strong>Qualité du découpage (chunking) :</strong> un tableau de prix ou une procédure à étapes coupée au milieu produit une réponse fausse avec la même assurance qu'une réponse juste.</li>
<li><span class="need-number">3</span> <strong>Coût réel à l'usage :</strong> stockage vectoriel, requêtes de recherche, tokens du modèle de langage — trois lignes de facturation distinctes, souvent confondues en une seule estimation optimiste.</li>
<li><span class="need-number">4</span> <strong>Traitement des données personnelles :</strong> si vos documents contiennent des noms, emails ou informations RH, les embeddings qui en découlent sont eux-mêmes une donnée personnelle au sens du RGPD.</li>
</ul>
</div>

<h2 id="pourquoi">Pourquoi un agent générique ne suffit pas pour une PME</h2>

<p>Ce scénario n'a rien d'hypothétique : c'est la situation par défaut de tout assistant IA branché sur ChatGPT, Claude ou Gemini sans configuration supplémentaire, et c'est exactement ce qui pousse de plus en plus de PME à se poser la question de l'architecture plutôt que de se contenter d'un abonnement grand public. Un grand modèle de langage généraliste répond avec les connaissances qu'il a apprises pendant son entraînement — des connaissances figées à une date donnée, et qui ne contiennent, par construction, rien de spécifique à votre entreprise. Demandez-lui votre politique de remboursement et il improvise une réponse plausible en s'appuyant sur ce que font généralement les entreprises de votre secteur. Le résultat a l'air compétent. Il est faux, et personne ne le voit tant que le client ne pointe pas la contradiction avec les vraies CGV.</p>

<p>Le RAG résout ce problème par un détour : au lieu de demander au modèle de « savoir », on lui donne le bon extrait de document au moment de répondre. Concrètement, chaque document interne est découpé en fragments, chaque fragment est transformé en vecteur numérique (l'embedding) qui capture son sens, et ces vecteurs sont stockés dans une base spécialisée. Quand une question arrive, le système cherche les fragments les plus proches sémantiquement, les insère dans le prompt envoyé au modèle, et seulement à ce moment le modèle rédige une réponse — ancrée dans vos documents, pas dans ses souvenirs d'entraînement.</p>

<p>L'intérêt documenté en 2026 est chiffré : une architecture RAG bien gouvernée réduit les erreurs factuelles de 60 à 80% par rapport à une génération non ancrée, et l'écart de précision de récupération entre des données bien gouvernées et des données mal gouvernées atteint 85-92% contre 45-60%. Le RAG n'est donc pas un gadget technique de plus — c'est ce qui sépare un assistant IA utilisable en production d'un générateur de réponses plausibles mais dangereuses à suivre.</p>

<p>Le contexte 2026 ajoute une deuxième raison de s'y intéresser maintenant plutôt que d'attendre : GraphRAG, popularisé par Microsoft Research en 2024, s'est imposé entre-temps comme l'architecture la plus recherchée pour les agents IA en entreprise — mais les praticiens sont unanimes sur un point qui concerne directement une PME : GraphRAG est le plus souvent surdimensionné pour une TPE ou une PME. Le RAG vectoriel classique, plus simple à monter et moins coûteux à faire tourner, couvre à lui seul environ 80% des cas d'usage réels d'une petite structure. Il n'y a donc pas de retard à rattraper sur une architecture plus complexe : le bon niveau de sophistication pour une PME en 2026 reste, dans l'immense majorité des cas, le RAG vectoriel simple décrit dans cet article.</p>

<h2 id="architecture">L'architecture à 4 briques : documents, base vectorielle, agent Make, distribution</h2>

<p>Il existe deux façons de construire cette architecture : la solution clé en main (Dust, Glean et consorts, qui embarquent tout le pipeline) et la solution assemblée soi-même avec un orchestrateur no-code. Make appartient à la deuxième catégorie, et sa capacité à effectuer une recherche sémantique directement contre une base vectorielle comme Pinecone — confirmée dans la documentation produit de Make AI Agents — en fait une option crédible pour une PME qui veut garder la main sur chaque brique plutôt que de tout confier à une plateforme fermée.</p>

<figure class="workflow-figure">
<div class="wf-label">Architecture RAG à 4 briques : de vos documents à la réponse sourcée</div>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 240" width="100%" style="border-radius:10px;border:1px solid #e8e8e5;background:#fff;">
<rect x="15" y="80" width="150" height="90" rx="10" fill="#f7f7f5" stroke="#e8e8e5"/>
<text x="90" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#111">Documents</text>
<text x="90" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">PDF, Notion, Drive</text>
<text x="90" y="144" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">découpés en fragments</text>

<line x1="165" y1="125" x2="205" y2="125" stroke="#ccc" stroke-width="2" marker-end="url(#arrow2)"/>

<rect x="205" y="70" width="150" height="110" rx="10" fill="#f5f0ff" stroke="#7C3AED"/>
<text x="280" y="100" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#111">Base vectorielle</text>
<text x="280" y="118" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">Pinecone</text>
<text x="280" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">Embeddings stockés</text>
<text x="280" y="150" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">et indexés</text>

<line x1="355" y1="125" x2="395" y2="125" stroke="#ccc" stroke-width="2" marker-end="url(#arrow2)"/>

<rect x="395" y="70" width="160" height="110" rx="10" fill="#fff8f0" stroke="#FF4A00"/>
<text x="475" y="100" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#111">Agent Make</text>
<text x="475" y="118" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">Recherche sémantique</text>
<text x="475" y="132" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">+ appel LLM avec</text>
<text x="475" y="146" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">contexte récupéré</text>

<line x1="555" y1="125" x2="595" y2="125" stroke="#ccc" stroke-width="2" marker-end="url(#arrow2)"/>

<rect x="595" y="80" width="150" height="90" rx="10" fill="#f7f7f5" stroke="#e8e8e5"/>
<text x="670" y="112" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="12" font-weight="700" fill="#111">Distribution</text>
<text x="670" y="130" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">Slack, email,</text>
<text x="670" y="144" text-anchor="middle" font-family="-apple-system,Segoe UI,sans-serif" font-size="10" fill="#666">chat interne, sourcée</text>

<defs>
<marker id="arrow2" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#ccc"/></marker>
</defs>
</svg>
<figcaption>Données : documentation Make AI Agents et Pinecone, septembre 2026.</figcaption>
</figure>

<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#FF4A00;">Ma</div>
<div class="tool-card-meta">
<div class="tool-card-name">Make (AI Agents)</div>
<div class="tool-card-type">Orchestrateur no-code avec capacité de recherche sémantique</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,6/5</div><span class="tool-score-label">G2, ~270 avis</span></div>
</div>

<p>La fonctionnalité AI Agents de Make (nouvelle génération depuis le 2 février 2026, avec panneau de raisonnement) peut effectuer une recherche sémantique contre une base vectorielle comme Pinecone, récupérer les fragments pertinents et les injecter dans le prompt avant de générer la réponse. C'est le module qui remplace la boucle de code qu'un développeur écrirait à la main (embedding de la question, requête vectorielle, construction du prompt, appel au modèle).</p>

<div class="ratings-block">
<p>G2 : 4,6/5 sur environ 270 avis. Le rapport G2 « State of AI Agent Builders 2026 » (770 avis vérifiés) situe la moyenne du secteur à 4,5/5 — Make se positionne légèrement au-dessus.</p>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Recherche sémantique native contre Pinecone, sans code à écrire pour la boucle de récupération</li>
<li><span class="pro-dot"></span>Chaque brique (ingestion, recherche, génération, distribution) reste visible et modifiable séparément</li>
<li><span class="pro-dot"></span>Panneau de raisonnement (depuis février 2026) qui montre pourquoi l'agent a choisi tel fragment plutôt qu'un autre</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>N'ingère ni n'héberge la base vectorielle elle-même — Pinecone (ou équivalent) reste un abonnement séparé à gérer</li>
<li><span class="con-dot"></span>Coût des tokens facturé séparément en entrée et sortie depuis le 25/08/2026, à surveiller sur un usage à fort volume</li>
<li><span class="con-dot"></span>Le chunking (découpage des documents) doit être configuré manuellement — aucun réglage par défaut n'est fiable sur un corpus hétérogène</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Make fournit l'orchestrateur et la recherche sémantique, pas la base vectorielle ni la stratégie de découpage — les deux points qui déterminent 73% des échecs RAG documentés doivent être traités à part, avec la même rigueur qu'un projet de données classique.</div>
</div>

<p>Concrètement, la chaîne se déroule ainsi : un déclencheur Make surveille un dossier Google Drive ou une base Notion, découpe chaque nouveau document en fragments de taille contrôlée (idéalement en respectant les frontières naturelles — un tableau ou une liste ne se coupe jamais au milieu), envoie ces fragments à un modèle d'embedding, stocke le résultat dans Pinecone. Côté requête, l'agent Make reçoit la question d'un utilisateur, la transforme elle aussi en vecteur, interroge Pinecone pour les fragments les plus proches, construit un prompt avec ce contexte et l'envoie au modèle de langage — qui répond en citant la source du fragment utilisé, pas seulement une réponse nue.</p>

<h3>Configuration concrète, dans l'ordre</h3>

<ul>
<li><strong>1. Créer l'index Pinecone</strong> — un index serverless sur le plan Starter gratuit suffit pour démarrer : 100K vecteurs et 2GB de stockage couvrent un corpus de plusieurs centaines de documents PME sans dépenser un centime.</li>
<li><strong>2. Construire le scénario d'ingestion dans Make</strong> — déclencheur sur le dossier source (Drive, Notion, SharePoint), module de découpage en fragments, module d'embedding, module d'écriture vers Pinecone. Ce scénario tourne en tâche de fond, déclenché à chaque nouveau document ou modification.</li>
<li><strong>3. Définir la taille des fragments avant tout test</strong> — viser des fragments de 300 à 500 tokens qui respectent les frontières naturelles du document (un paragraphe, un tableau entier, une section) plutôt qu'une coupe mécanique à intervalle fixe.</li>
<li><strong>4. Construire l'agent de requête</strong> — module Make AI Agent avec l'action de recherche sémantique Pinecone configurée, suivie de l'appel au modèle de langage avec le contexte récupéré injecté dans le prompt.</li>
<li><strong>5. Tester sur un jeu de questions réelles avant la mise en production</strong> — reprendre les 10-15 questions les plus posées au support ou à l'équipe interne, vérifier que chaque réponse cite bien la bonne source, pas seulement une réponse plausible.</li>
</ul>

<h3>Cas d'usage concret : l'agent support qui répond avec les vraies conditions</h3>

<p>Prenons un scénario représentatif : une PME de service qui reçoit chaque semaine des dizaines de questions similaires sur ses conditions de remboursement, ses délais de livraison et sa grille tarifaire — des informations qui changent 2 à 3 fois par an et qui vivent dans un Google Doc partagé, pas dans une base de données structurée. Sans RAG, un chatbot générique invente une réponse plausible basée sur ce que font « généralement » les entreprises du secteur. Avec l'architecture décrite ici, la question du client est vectorisée, comparée aux fragments du Google Doc réellement à jour, et la réponse cite la section exacte des CGV utilisée — avec la date de dernière modification du document source, ce qui permet à l'équipe de repérer immédiatement si la réponse s'appuie sur une version obsolète.</p>

<p>Ce détail — afficher la source et sa date plutôt qu'une réponse nue — n'est pas un raffinement optionnel. C'est ce qui transforme un agent RAG d'un générateur de texte convaincant en un outil que l'équipe support peut réellement vérifier avant de le laisser répondre sans supervision.</p>

<h3>Toutes les PME n'ont pas besoin d'un RAG complet</h3>

<p>Avant de se lancer dans cette architecture, une question mérite d'être posée honnêtement : votre corpus documentaire tient-il vraiment sur plusieurs centaines de pages qui évoluent régulièrement, ou s'agit-il en réalité d'une vingtaine de questions récurrentes qu'une FAQ bien rédigée et un moteur de recherche plein texte classique (Notion, Algolia, ou même un simple Ctrl+F structuré) suffiraient à couvrir ? Le RAG apporte une vraie valeur à partir du moment où le corpus est trop volumineux ou trop dispersé pour qu'un humain le parcoure rapidement, et où les questions posées varient suffisamment pour qu'une liste de questions-réponses figée ne suffise plus. En dessous de ce seuil, monter une architecture RAG revient à consommer plusieurs jours de configuration pour un gain marginal sur un problème qu'une FAQ bien tenue résolvait déjà à moindre coût.</p>

<h2 id="prix">Combien ça coûte : Make + Pinecone maison vs Dust clé en main</h2>

<p>Deux philosophies s'affrontent ici, et le choix dépend moins du budget brut que de ce que vous voulez contrôler. La version « maison » avec Make et Pinecone coûte moins cher à l'usage mais demande du temps de configuration et de maintenance. La version clé en main avec Dust coûte plus cher au siège mais élimine la configuration de la base vectorielle et du chunking.</p>

<div class="pricing-intro">Make + Pinecone — l'option la moins chère, la plus exigeante en configuration.</div>
<div class="pricing-block">
<div class="pricing-block-title">Coût réel 2026 (Make + Pinecone)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Make Core</div>
<div class="pricing-plan-price">10,59€<span>/mois</span></div>
<div class="pricing-plan-note">1000 crédits inclus (Free), palier Core au-delà + coût tokens entrée/sortie séparés</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Base vectorielle</div>
<div class="pricing-plan-name">Pinecone Starter</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">Gratuit jusqu'à 100K vecteurs, 2GB stockage — suffisant pour un corpus PME de taille moyenne</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Pinecone Standard</div>
<div class="pricing-plan-price">~0,33$<span>/GB/mois</span></div>
<div class="pricing-plan-note">+ 8,25$/1M unités de lecture, 2$/1M unités d'écriture au-delà du tier gratuit</div>
</div>
</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Make</div>
<h3>Plan gratuit permanent, 1000 crédits/mois</h3>
<p>Suffisant pour prototyper l'architecture complète (ingestion + recherche + génération) sur un petit corpus avant de dimensionner le vrai volume de production.</p>
<div class="cta-trial-actions">
<a href="https://make.com" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Make gratuitement →</a>
<span class="cta-trial-note">Sans engagement / Core dès 10,59€/mois</span>
</div>
</div>

<div class="pricing-intro">Dust — la solution clé en main, avec unification native de plusieurs sources.</div>
<div class="tool-card">
<div class="tool-card-header">
<div class="tool-logo" style="background:#111827;">Du</div>
<div class="tool-card-meta">
<div class="tool-card-name">Dust</div>
<div class="tool-card-type">Plateforme d'agents IA connectés aux données d'entreprise, RAG intégré</div>
</div>
<div class="tool-score"><div class="tool-score-num">4,9/5</div><span class="tool-score-label">G2, ~20 avis</span></div>
</div>

<p>Dust connecte nativement Notion, Google Drive, Slack, Gong ou Salesforce et gère tout le pipeline RAG (ingestion, embeddings, recherche, génération) sans configuration de base vectorielle séparée. Une entreprise citée dans les avis vérifiés décrit l'outil comme « aussi indispensable à nos équipes que la recherche web », grâce à sa recherche unifiée qui interroge plusieurs sources en une seule requête.</p>

<div class="ratings-block">
<p>G2 : 4,9/5, mais sur un échantillon réduit d'environ 20 avis vérifiés — un score très élevé qu'il faut lire avec la prudence que mérite un petit échantillon, pas comme une moyenne aussi stable que celle de Make sur 270 avis.</p>
</div>

<div class="pricing-block">
<div class="pricing-block-title">Plans Dust 2026 (refonte mi-2026, crédits mensuels)</div>
<div class="pricing-plans">
<div class="pricing-plan">
<div class="pricing-plan-name">Free</div>
<div class="pricing-plan-price">0$<span>/mois</span></div>
<div class="pricing-plan-note">500 crédits, usage unique (pas renouvelé)</div>
</div>
<div class="pricing-plan highlight">
<div class="pricing-plan-badge">Le plus courant</div>
<div class="pricing-plan-name">Pro</div>
<div class="pricing-plan-price">24$<span>/siège/mois (annuel)</span></div>
<div class="pricing-plan-note">30$/mois en mensuel, 8 000 crédits/siège/mois</div>
</div>
<div class="pricing-plan">
<div class="pricing-plan-name">Max</div>
<div class="pricing-plan-price">120$<span>/siège/mois (annuel)</span></div>
<div class="pricing-plan-note">150$/mois en mensuel, 40 000 crédits/siège/mois</div>
</div>
</div>
</div>

<div class="tool-pros-cons">
<div class="tool-pros"><h4>Points forts</h4>
<ul>
<li><span class="pro-dot"></span>Connecteurs natifs vers les sources courantes d'une PME (Notion, Drive, Slack), zéro configuration de chunking manuelle</li>
<li><span class="pro-dot"></span>Recherche unifiée multi-sources en une seule requête</li>
<li><span class="pro-dot"></span>Essai gratuit de 14 jours sur le plan Pro</li>
</ul>
</div>
<div class="tool-cons"><h4>Points faibles</h4>
<ul>
<li><span class="con-dot"></span>Facturation par siège — le coût grimpe linéairement avec le nombre d'utilisateurs, contrairement à Make où seul le volume d'usage compte</li>
<li><span class="con-dot"></span>Courbe d'apprentissage signalée par plusieurs avis pour les équipes peu familières des outils IA</li>
<li><span class="con-dot"></span>Moins de contrôle sur le détail du pipeline (chunking, stratégie de récupération) qu'une architecture assemblée soi-même</li>
</ul>
</div>
</div>

<div class="tool-verdict"><strong>À retenir</strong>Dust élimine la configuration technique au prix d'une facturation par siège qui devient chère au-delà d'une dizaine d'utilisateurs actifs — le calcul s'inverse selon la taille de l'équipe qui doit interroger la base de connaissances.</div>
</div>

<div class="cta-trial-box">
<div class="cta-trial-kicker">Tester Dust</div>
<h3>14 jours d'essai gratuit sur le plan Pro</h3>
<p>Le plan Free (500 crédits, non renouvelés) sert surtout à explorer l'interface — pour évaluer sérieusement la qualité de recherche sur vos propres documents, l'essai Pro est nécessaire.</p>
<div class="cta-trial-actions">
<a href="https://dust.tt" class="cta-trial-button" target="_blank" rel="noopener sponsored">Essayer Dust gratuitement →</a>
<span class="cta-trial-note">Sans engagement / Pro dès 24$/siège/mois</span>
</div>
</div>

<p>Cas concret chiffré : une PME de 8 personnes qui interrogent quotidiennement la base de connaissances. Avec Dust Pro à 24$/siège/mois (annuel), le budget mensuel tourne autour de 192$/mois, connecteurs et chunking inclus. Avec Make + Pinecone, en comptant Make Core (~11€/mois) + le coût tokens d'environ 500 requêtes/mois + Pinecone qui reste sur le tier gratuit jusqu'à 100K vecteurs (largement suffisant pour un corpus de quelques centaines de documents), le budget réaliste tombe sous 50€/mois — mais il faut ajouter le temps de configuration initiale du chunking et de la surveillance des embeddings obsolètes, que Dust prend en charge nativement.</p>

<table class="comparison-table">
<thead><tr><th>Critère</th><th>Make + Pinecone</th><th>Dust</th></tr></thead>
<tbody>
<tr><td>Coût pour 8 utilisateurs actifs</td><td class="cell-winner">~50€/mois</td><td>~192$/mois</td></tr>
<tr><td>Configuration du chunking</td><td>Manuelle, à la charge de l'équipe</td><td class="cell-winner">Automatique, gérée par la plateforme</td></tr>
<tr><td>Connecteurs natifs (Notion, Drive, Slack...)</td><td>À construire un par un</td><td class="cell-winner">Inclus nativement</td></tr>
<tr><td>Contrôle du pipeline (récupération, prompt)</td><td class="cell-winner">Total, chaque brique modifiable</td><td>Limité à ce que l'interface expose</td></tr>
<tr><td>Scalabilité du coût avec l'équipe</td><td class="cell-winner">Liée au volume d'usage, pas au nombre de sièges</td><td>Linéaire par siège — chère au-delà de 10-15 utilisateurs</td></tr>
</tbody>
</table>

<p>Une troisième option mérite d'être mentionnée pour l'équipe technique qui veut réduire encore le coût de la base vectorielle : Supabase, qui intègre l'extension pgvector directement dans sa base Postgres managée. Pour une PME qui utilise déjà Supabase comme backend applicatif, ajouter le stockage vectoriel ne demande pas d'abonnement séparé — l'extension tourne dans la même base de données que le reste de l'application, ce qui simplifie l'infrastructure au prix d'une recherche vectorielle un cran moins optimisée qu'une base spécialisée comme Pinecone sur de très gros volumes. Pour un corpus PME de quelques centaines à quelques milliers de documents, la différence de performance reste marginale ; elle devient sensible seulement à partir de plusieurs millions de vecteurs, un volume que peu de PME atteignent avec leur seule documentation interne.</p>

<h2 id="pieges">Les 4 pièges qui expliquent la majorité des échecs RAG</h2>

<p>Le RAG n'est pas un problème d'intelligence artificielle, c'est un problème d'ingénierie des données avec une composante IA — une distinction qui explique pourquoi tant de projets échouent malgré un modèle de langage performant. Sur les six modes de défaillance recensés par les praticiens en 2026, quatre reviennent systématiquement, indépendamment de l'architecture choisie (Make, Dust, ou une stack entièrement codée sur-mesure) : le choix des outils ne protège d'aucun d'entre eux si la discipline de données qui va avec n'est pas mise en place en parallèle.</p>

<div class="pullquote">
73% des échecs RAG documentés en 2026 viennent de l'étape de récupération de l'information, pas du modèle de langage qui rédige la réponse finale — corriger le modèle ne répare rien si la recherche en amont retourne le mauvais fragment.
</div>

<div class="redflag-box">
<h3>Red flags à éviter</h3>
<ul>
<li>❌ <strong>Chunking qui casse la structure :</strong> un tableau de prix ou une procédure en plusieurs étapes coupé au milieu d'un fragment fait perdre le contexte — le modèle répond alors avec la moitié de l'information, en toute confiance. Un cas documenté a coûté 4,7 millions de dollars à une entreprise dont un avertissement de dosage avait été scindé en deux vecteurs.</li>
<li>❌ <strong>Embeddings obsolètes :</strong> aucune alerte ne prévient quand un document a changé sans que l'embedding correspondant soit régénéré — la réponse se dégrade progressivement, sans message d'erreur visible.</li>
<li>❌ <strong>Saturation de la récupération :</strong> plus le corpus grossit, plus la précision de la recherche baisse à nombre de résultats constant (top-k) — un paramètre qui doit être réajusté à mesure que la base documentaire grandit, pas figé au lancement.</li>
<li>❌ <strong>Échecs d'ingestion silencieux :</strong> un connecteur qui rate une mise à jour ne prévient personne — le système continue de répondre, mais à partir d'un état figé qui n'existe plus dans la réalité de l'entreprise.</li>
</ul>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Synthèse d'incidents documentés</strong> · Praticiens RAG entreprise, retours d'expérience 2026</div>
</div>
<div class="reddit-body">Un schéma qui revient dans plusieurs analyses post-mortem de projets RAG : l'équipe technique valide la démonstration sur un corpus test propre et restreint, met le système en production sur l'intégralité de la base documentaire réelle — hétérogène, mal structurée, jamais nettoyée — et découvre la dégradation de précision seulement après que des utilisateurs aient signalé des réponses fausses pendant plusieurs semaines.</div>
</div>

<div class="reddit-quote">
<div class="reddit-header">
<div class="reddit-icon"></div>
<div class="reddit-meta"><strong>Constat croisé, projets RAG gouvernés vs non gouvernés</strong> · Analyses sectorielles 2026</div>
</div>
<div class="reddit-body">L'écart mesuré entre un corpus documentaire gouverné (propriétaire clair, mise à jour tracée, nettoyage régulier) et un corpus non gouverné est de 85-92% de précision de récupération contre 45-60% — un projet RAG démarré sans plan de gouvernance documentaire part avec un plafond de qualité largement inférieur à ce que la technologie permet.</div>
</div>

<div class="gem-box">
<strong>La pépite :</strong> avant d'investir du temps dans le réglage fin du chunking ou du modèle d'embedding, commencez par une semaine de nettoyage du corpus documentaire — supprimer les doublons, archiver les versions obsolètes, clarifier qui est responsable de la mise à jour de chaque document. Les analyses 2026 sont unanimes : la qualité de la gouvernance documentaire pèse plus lourd sur la précision finale que le choix technique entre deux bases vectorielles ou deux modèles d'embedding.
</div>

<p>Un réflexe simple limite une bonne partie de ces risques sans complexité technique supplémentaire : désigner, pour chaque catégorie de document ingéré (CGV, grille tarifaire, procédures internes), une seule personne responsable de signaler tout changement à l'équipe qui gère le scénario Make d'ingestion. Sans ce point de contact clair, le pipeline continue de tourner sur des documents qui ont changé de version sans que personne ne déclenche la réingestion — exactement le scénario d'embeddings obsolètes documenté plus haut, mais qui se corrige avec une règle d'organisation plutôt qu'avec un réglage technique.</p>

<h2 id="rgpd">RGPD : ce qu'il faut verrouiller avant de brancher Make sur vos données</h2>

<p>Un point technique que la plupart des tutoriels RAG passent sous silence, et qui concerne directement toute PME française qui envisage cette architecture : les embeddings générés à partir de vos documents ne sont pas un format neutre. S'ils encodent le sens de textes contenant des noms, des emails ou des informations RH, ils constituent eux-mêmes une donnée personnelle au sens du RGPD — au même titre que le document source. Associer des métadonnées temporelles à des embeddings de comportement peut même permettre de réidentifier des individus dans un jeu de données agrégé, un risque documenté explicitement par les praticiens de la protection des données en 2026.</p>

<p>Le cadre est clair sur un point : un système d'IA qui repose sur des données personnelles n'échappe pas au RGPD, y compris à la phase de construction de la base vectorielle elle-même — l'article 5 du RGPD (licéité, loyauté, transparence, minimisation) s'applique à l'ingestion des documents dans Pinecone autant qu'à l'usage final de l'agent. La CNIL a publié en 2026 des recommandations qui se construisent progressivement, avec un programme de travail qui doit encore préciser les conséquences du RGPD pour les modèles d'IA qui ne sont pas anonymes — la doctrine complète n'est pas figée, ce qui impose une prudence renforcée plutôt qu'une attente passive.</p>

<p>En pratique, trois réflexes avant de lancer l'ingestion d'un corpus PME dans une base vectorielle : exclure explicitement les documents RH nominatifs et les échanges clients sensibles du pipeline d'ingestion automatique (les traiter à part, avec un accès restreint) ; documenter la base légale (intérêt légitime documenté pour un usage interne de productivité, jamais un simple consentement implicite) ; et mettre en place, comme le recommandent déjà plusieurs cabinets spécialisés, des filtres robustes au niveau du système qui encapsule le modèle plutôt que de compter uniquement sur la prudence du prompt envoyé au LLM.</p>

<p>Un point pratique pour l'architecture Make + Pinecone spécifiquement : Pinecone étant un service américain, vérifiez les clauses contractuelles types ou le mécanisme de transfert applicable avant d'y stocker des embeddings issus de documents contenant des données personnelles de résidents européens — le sujet dépasse le cadre technique et mérite une vérification avec un DPO ou un conseil juridique avant la mise en production, pas après. Dust, de son côté, publie ses propres engagements de résidence des données dans sa documentation contractuelle — à vérifier au cas par cas selon le plan souscrit, l'information n'étant pas garantie identique sur tous les tiers.</p>

<h2 id="verdict">Verdict : construire ou externaliser ?</h2>

<p>Le choix entre Make + Pinecone et une solution clé en main comme Dust n'est pas une question de budget seul — c'est une question de qui, dans l'entreprise, va porter la responsabilité de la qualité du corpus documentaire dans la durée. Une PME qui n'a personne pour surveiller les embeddings obsolètes et la dérive du chunking gagnera plus à payer plus cher une plateforme qui l'absorbe pour elle qu'à économiser un abonnement sur un système que personne ne maintient réellement au bout de six mois.</p>

<table class="verdict-table">
<thead>
<tr><th>Profil</th><th>Recommandation</th><th>Pourquoi</th></tr>
</thead>
<tbody>
<tr><td>PME de moins de 10 personnes, budget serré</td><td>Make + Pinecone</td><td>Coût sous 50€/mois, tier gratuit Pinecone largement suffisant pour un corpus de cette taille</td></tr>
<tr><td>Équipe de 15+ personnes, plusieurs sources à unifier</td><td>Dust</td><td>Connecteurs natifs multi-sources qui évitent des semaines de configuration manuelle</td></tr>
<tr><td>Équipe technique disponible en interne</td><td>Make + Pinecone</td><td>Contrôle total du chunking et de la stratégie de récupération, ajustable sans dépendre d'un éditeur tiers</td></tr>
<tr><td>Aucune ressource technique dédiée</td><td>Dust</td><td>Le chunking et l'ingestion sont gérés par la plateforme — évite le principal facteur d'échec documenté</td></tr>
<tr><td>Corpus contenant des données RH/clients sensibles</td><td>Ni l'un ni l'autre sans audit RGPD préalable</td><td>La base légale et le périmètre d'exclusion doivent être tranchés avant le choix technique, pas après</td></tr>
<tr><td>Moins de 20 questions récurrentes, corpus stable</td><td>Ni l'un ni l'autre — une FAQ structurée suffit</td><td>Le RAG apporte une valeur marginale sous ce seuil de volume et de variabilité des questions</td></tr>
</tbody>
</table>

<p><strong>Résumé pour qui n'a pas le temps de tout lire :</strong> Make peut orchestrer une architecture RAG complète en s'appuyant sur Pinecone pour la recherche sémantique, à un coût très inférieur à une solution clé en main — mais 73% des échecs RAG viennent de la récupération, pas du modèle, donc le temps économisé sur l'abonnement doit être réinvesti dans le nettoyage du corpus et la stratégie de chunking. Dust reste la meilleure option pour une équipe qui veut éliminer cette charge de configuration, au prix d'une facturation par siège qui grimpe vite au-delà d'une dizaine d'utilisateurs. Dans les deux cas, un audit RGPD du corpus précède le choix technique, pas l'inverse.</p>

<p>Dernier point à ne pas sauter, quel que soit le choix technique retenu : ne mettez jamais un agent RAG en production sans un mécanisme visible qui affiche la source citée et sa date de dernière mise à jour à côté de chaque réponse. C'est ce détail, plus que le modèle de langage ou la base vectorielle choisie, qui permet à une équipe de repérer une dérive avant qu'un client ne le fasse à sa place — et qui transforme un projet RAG d'un pari technique en un outil que l'entreprise peut réellement auditer dans la durée.</p>

<h2>Articles liés</h2>
<ul>
<li><a href="/blog/make-ai-agents-autonomie-risques-2026/">Make AI Agents : quelle autonomie, quels risques (2026)</a> — sur les limites et les points d'arrêt humain à prévoir pour tout agent Make, RAG inclus.</li>
<li><a href="/blog/n8n-openai-agent-ia-auto-heberge-cout-reel-2026/">n8n + OpenAI : agent IA auto-hébergé, le coût réel (2026)</a> — la même architecture d'agent, avec n8n comme orchestrateur auto-hébergé plutôt que Make.</li>
<li><a href="/blog/dify-n8n-flowise-agents-ia-autonomes-2026/">Dify, n8n ou Flowise : quelle plateforme d'agents IA choisir (2026) ?</a> — pour les équipes techniques qui veulent comparer d'autres orchestrateurs open-source.</li>
<li><a href="/blog/bases-donnees-supabase-firebase-mongodb-2026/">Supabase vs Firebase vs MongoDB Atlas : bases de données 2026</a> — Supabase intègre pgvector, une alternative auto-hébergée à Pinecone pour la base vectorielle.</li>
<li><a href="/blog/agent-autonome-pour-generer-des-leads-mythe-ou-realite/">CrewAI, AutoGPT ou AgentGPT : quel agent IA pour leads ?</a> — la même question d'autonomie d'agent appliquée à la génération de leads plutôt qu'à la base de connaissances.</li>
</ul>

</div>
</div>

<div class="faq-section" id="faq">
<div class="container">
<h2>Questions fréquentes</h2>

<div class="faq-item">
<h3>Make peut-il vraiment faire du RAG sans base vectorielle externe ?</h3>
<p>Non. Make orchestre la recherche sémantique et la génération, mais la base vectorielle (Pinecone ou équivalent) reste un service séparé à connecter — Make ne stocke pas les embeddings lui-même.</p>
</div>

<div class="faq-item">
<h3>Combien coûte une architecture RAG avec Make pour une petite équipe ?</h3>
<p>Pour une PME de 8 personnes avec un corpus de quelques centaines de documents, le budget réaliste tourne sous 50€/mois (Make Core + coût tokens + Pinecone sur son tier gratuit jusqu'à 100K vecteurs), hors temps de configuration initiale du chunking.</p>
</div>

<div class="faq-item">
<h3>Pourquoi la plupart des projets RAG échouent-ils ?</h3>
<p>80% des projets RAG en entreprise connaissent un échec critique, et 73% de ces échecs viennent de l'étape de récupération d'information (chunking mal fait, embeddings obsolètes, saturation de la recherche) plutôt que du modèle de langage lui-même.</p>
</div>

<div class="faq-item">
<h3>Les embeddings sont-ils soumis au RGPD ?</h3>
<p>Oui, s'ils sont générés à partir de documents contenant des données personnelles. Un système d'IA qui repose sur des données personnelles reste soumis au RGPD y compris à la phase de construction de la base vectorielle, pas seulement à l'usage final.</p>
</div>

<div class="faq-item">
<h3>Dust est-il une meilleure option que Make + Pinecone ?</h3>
<p>Cela dépend de la taille de l'équipe et des ressources techniques disponibles. Dust élimine la configuration du chunking et propose des connecteurs natifs, mais sa facturation par siège devient chère au-delà d'une dizaine d'utilisateurs actifs — Make + Pinecone reste moins cher à l'usage mais demande plus de configuration et de maintenance.</p>
</div>

<div class="faq-item">
<h3>Faut-il du code pour monter cette architecture avec Make ?</h3>
<p>Non, Make reste un outil no-code : la recherche sémantique contre Pinecone et l'appel au modèle de langage se configurent par modules visuels, sans écrire de code. La difficulté n'est pas le code, c'est la qualité du découpage des documents et la gouvernance du corpus documentaire.</p>
</div>

<div class="faq-item">
<h3>Une PME a-t-elle vraiment besoin de GraphRAG plutôt qu'un RAG vectoriel classique ?</h3>
<p>Rarement. GraphRAG s'est imposé comme l'architecture la plus recherchée pour les grandes entreprises en 2026, mais les praticiens s'accordent à dire qu'il est le plus souvent surdimensionné pour une TPE ou une PME. Le RAG vectoriel classique, plus simple et moins coûteux, couvre environ 80% des cas d'usage réels d'une petite structure.</p>
</div>

</div>
</div>

<script type="application/ld+json">
{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
{"@type": "Question", "name": "Make peut-il vraiment faire du RAG sans base vectorielle externe ?", "acceptedAnswer": {"@type": "Answer", "text": "Non. Make orchestre la recherche sémantique et la génération, mais la base vectorielle (Pinecone ou équivalent) reste un service séparé à connecter."}},
{"@type": "Question", "name": "Combien coûte une architecture RAG avec Make pour une petite équipe ?", "acceptedAnswer": {"@type": "Answer", "text": "Pour une PME de 8 personnes, le budget réaliste tourne sous 50€/mois (Make Core + coût tokens + Pinecone sur son tier gratuit jusqu'à 100K vecteurs)."}},
{"@type": "Question", "name": "Pourquoi la plupart des projets RAG échouent-ils ?", "acceptedAnswer": {"@type": "Answer", "text": "80% des projets RAG en entreprise connaissent un échec critique, et 73% de ces échecs viennent de l'étape de récupération d'information plutôt que du modèle de langage."}},
{"@type": "Question", "name": "Les embeddings sont-ils soumis au RGPD ?", "acceptedAnswer": {"@type": "Answer", "text": "Oui, s'ils sont générés à partir de documents contenant des données personnelles, y compris à la phase de construction de la base vectorielle."}},
{"@type": "Question", "name": "Dust est-il une meilleure option que Make + Pinecone ?", "acceptedAnswer": {"@type": "Answer", "text": "Dust élimine la configuration du chunking mais facture par siège, ce qui devient cher au-delà d'une dizaine d'utilisateurs. Make + Pinecone reste moins cher à l'usage mais demande plus de configuration."}},
{"@type": "Question", "name": "Faut-il du code pour monter cette architecture avec Make ?", "acceptedAnswer": {"@type": "Answer", "text": "Non, Make reste no-code pour la recherche sémantique et l'appel au modèle. La difficulté principale est la qualité du découpage des documents, pas le code."}},
{"@type": "Question", "name": "Une PME a-t-elle vraiment besoin de GraphRAG plutôt qu'un RAG vectoriel classique ?", "acceptedAnswer": {"@type": "Answer", "text": "Rarement. GraphRAG est le plus souvent surdimensionné pour une TPE ou une PME. Le RAG vectoriel classique couvre environ 80% des cas d'usage réels d'une petite structure."}}
]}
</script>

<footer class="article-footer">
<div class="container">
<p style="color: #fff;"><strong>Résumé :</strong> Make peut orchestrer une architecture RAG complète avec Pinecone pour moins de 50€/mois, mais 73% des échecs RAG viennent de la récupération d'information (chunking, embeddings obsolètes) et non du modèle — et tout corpus contenant des données personnelles reste soumis au RGPD dès la construction de la base vectorielle.</p>
</div>
</footer>

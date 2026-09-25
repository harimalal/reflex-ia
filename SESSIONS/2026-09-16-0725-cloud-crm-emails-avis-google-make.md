# Session cloud — 2026-09-16 — CRM depuis emails + réponses aux avis Google (Make)

## Résumé
Production autonome de 2 articles blog (SKILL_BLOG_FACTORY, phases 0-4) selon `blog_cron_prompt.md`, exécuté deux fois de suite avec re-sélection complète entre les deux.

## Contexte de sélection
Vérification du CSV et de `production_log.md` : les 6 outils "niveau 1 sans cluster" listés dans une note obsolète de `blog_cron_prompt.md` (2026-08-01 : Notion AI, Copy.ai, Writesonic, Jasper, Taskade, Semrush) ont en réalité tous déjà des articles publiés. Niveau 1 pur épuisé. Bascule sur niveau 2 en priorisant Clay/n8n/Zapier/Make comme indiqué — Clay et n8n n'ont plus aucune ligne "À faire" dans le CSV, Zapier une seule ligne marginale (Otter+Zapier, outil secondaire). Make reste la seule poche niveau 2 avec plusieurs candidats sérieux et non redondants.

## Article 1 — s038, Make + CRM depuis les emails
Titre CSV retenu : Titre_tutoriel ("Tuto Make : extraire contact et résumé d'un email et créer la fiche CRM") reformulé en **"Make pour alimenter son CRM depuis les emails (2026)"** (52 car.) — Titre_comparatif/Titre_focus écartés car centrés sur Folk/HubSpot/Pipedrive (hors des 10 outils prioritaires).

Anti-doublon confirmé (`outils:` grep sur 87 fichiers) : aucun article sur le pipeline email entrant → CRM, distinct de `relance-commerciale-ia-make-claude-2026` (prospection sortante) et `crm-marketing-ia-2026` (comparatif de CRM complets).

Recherche (Phase 0-1) : pricing Make 2026 vérifié (Free 1000 crédits, Core 10,59€, Pro 18,82€ ; passage crédits le 27/08/2025), G2 Make 4,6/5 (270+ avis), Folk G2 4,5/5 (300+ avis, absence d'app mobile = critique principale), Pipedrive (Growth 39$, Premium 59$, Lite 14$), HubSpot (free plafonné 1000 contacts/2 users), Parseur (Free 20 pages, Micro 39$/100 pages, Pro 399$/10000 pages). Angle central : le module Watch Emails de Make ne capture que le texte brut par défaut (fil Make Community "Capturing HTML Content from Watch Emails Gmail Module"), piège absent de la plupart des tutoriels. Ajout d'une section RGPD dédiée (traitement IA de données personnelles issues d'emails).

make.com, community.make.com, reddit.com, g2.com bloqués par le proxy réseau de cet environnement (confirmé à nouveau) — données croisées via WebSearch multi-sources uniquement, citations nommées sans upvotes inventés.

Résultat : 5100+ mots, 16/16 composants, score QA auto-évalué 93/100. Bug détecté et corrigé avant publication : la liste "Points faibles" du tool-card utilisait par erreur la classe `pro-dot` au lieu de `con-dot` (copié-collé) — repéré par grep systématique des classes contre `article-components.css` avant publication (règle CLAUDE.md).

Fichier : `blog_2026-09-16_alimenter-crm-emails-make-2026.md`. PR #4, mergée (squash), `"merged": true` confirmé.

## Article 2 — s106, Make + réponses aux avis Google
Après re-sélection complète (`git pull`/reset sur origin/main post-merge article 1, relecture CSV/log à jour).

Titre CSV retenu : Titre_tutoriel ("Automatiser les réponses aux avis Google avec Make + Claude") reformulé en **"Make pour répondre aux avis Google automatiquement (2026)"** (57 car.) — le stack "Make + Claude" du CSV écarté (anti-pattern proscrit par CLAUDE.md), un seul outil nommé (Make).

Anti-doublon confirmé (`outils:` grep sur 89 fichiers, y compris l'article 1 du jour) : aucun article existant sur la réputation/avis en ligne, distinct de s038 (capture CRM entrante).

Recherche (Phase 0-1), angle central vérifié par recherche web réelle et absent de la plupart des tutoriels trouvés : la modération des réponses aux avis Google Business Profile déployée en avril 2026 (statut `ReviewReplyState` pending/approved/rejected, rejet des réponses génériques dupliquées et du contenu promotionnel) — change la conception même du pipeline (validation humaine nécessaire, pas de republication en boucle). Statistiques marché vérifiées (18% de revenus en plus pour qui répond aux avis, 33% d'engagement en plus sous 24h, seulement 5% des entreprises répondent, 53%/87% écart attente-réalité sur les avis négatifs). Comparatif pricing Birdeye (299-499$/mois, devis réel 800-1200$/mois pour 5 sites), Podium (~249$/mois), Reply Champion (10$/mois mono-site), Trustpilot (Starter 99$/Plus 319$/Enterprise 1000$+). Distinction établie et vérifiée : l'API de réponse Google Business Profile est gratuite, l'API de réponse Trustpilot nécessite le module Connect payant (Trustpilot for Business) — point de confusion fréquent clarifié.

Résultat : ~5000 mots, 16/16 composants, score QA auto-évalué 92/100.

Fichier : `blog_2026-09-16_repondre-avis-google-make-automatique-2026.md`. PR #5, mergée (squash), `"merged": true` confirmé.

## Maillage interne
5 liens sortants ajoutés au total entre les 2 nouveaux articles et l'existant ; liens retour ajoutés dans 4 fichiers existants : `relance-commerciale-ia-make-claude-2026.md` (×2), `crm-marketing-ia-2026.md` (×2), `automatiser-visuels-reseaux-sociaux-make-2026.md` (×1).

## Build
`npm run build` vert avant chaque push (110 puis 111 pages), aucun lien interne cassé, aucun avertissement de titre bloquant (52 et 57 caractères, sous la cible 60). `node_modules` absent au démarrage de la session — `npm install` nécessaire avant le premier build.

## État final CSV / log
CSV : s038 et s106 passés de "À faire" à "Publié" (chaque ID apparaissant en double dans le fichier CSV — anomalie de données pré-existante non liée à cette session — les deux occurrences ont été mises à jour à chaque fois). `production_log.md` à jour avec les 2 nouvelles entrées détaillées.

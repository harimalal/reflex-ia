# Production Log — Reflex IA Blog

| ID | Titre | Date | Fichier | Statut |
|----|-------|------|---------|--------|
| s001 | ChatGPT vs Claude vs Gemini — rédaction contenu | 2026-05-15 | blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | Publié |
| s005 | Automatiser la veille concurrentielle (Make + ChatGPT) | 2026-05-15 | blog_2026-05-15_automatiser-veille-concurrentielle-make-chatgpt.md | Publié |
| s007 | Construire un assistant IA personnel pour gérer vos emails | 2026-05-16 | blog_2026-05-16_construire-un-assistant-ia-personnel-pour-gerer-vos-emails.md | Publié — 86/100 |
| s008 | Système de content marketing automatisé avec IA | 2026-05-16 | blog_2026-05-16_systeme-de-content-marketing-automatise-avec-ia.md | Publié — 84/100 |
| s009 | 10 prompts puissants pour gagner 2h par jour (freelance) | 2026-05-16 | blog_2026-05-16_10-prompts-puissants-pour-gagner-2h-par-jour-freelance.md | Publié — 82/100 |

| s012 | Second cerveau avec IA — système de gestion des connaissances | 2026-07-31 | blog_2026-07-31_second-cerveau-avec-ia-systeme-de-gestion-des-connaissances.md | Publié — 86/100 |

## Retrofit composants — 2026-05-16

Ajout needs-framework + comparison-table dans 5 articles comparatifs existants :

| Fichier | needs-framework | comparison-table | Placés correctement |
|---------|----------------|-----------------|---------------------|
| article_plateformes_ia_native_2026.md | ✅ | ✅ | ✅ |
| blog_2026-04-30_outils-ia-newsletter-2026.md | ✅ | ✅ | ✅ |
| blog_2026-05-14_openrouter-vs-ollama.md | ✅ | ✅ | ✅ |
| blog_2026-05-15_automatiser-veille-concurrentielle-make-chatgpt.md | ✅ | ✅ | ✅ |
| blog_2026-05-15_chatgpt-vs-claude-vs-gemini-redaction-contenu.md | ✅ | ✅ | ✅ |

Commit : `d4bf3ec` — poussé sur main.

| 2026-07-26 | s010 | ChatGPT pour débutants : le guide complet pour démarrer | s010 | Guide pratique débutant | Article long format | Débutant | ✅ | ✅ | ✅ | — | ✅ | — |

| 2026-07-26 | s062 | Apollo vs Clay vs Lemlist : prospection B2B 2026 | s062 | Outils IA prospection | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |

| 2026-07-26 | s062-Waterfall | Waterfall Enrichment avec Clay : passer de 40% à 90% de match email | s062 | Outils IA prospection | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| 2026-07-26 | s062-n8n | Clay + n8n : pipeline de leads scoring et routing automatique | s062 | Automatisations | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| 2026-07-26 | s062-ABM | Clay pour l'ABM : personaliser 1000 comptes comme si c'était un seul | s062 | Stratégie | Article long format | Intermédiaire | ✅ | ✅ | ✅ | ✅ | — | ✅ |

## Retrofit maillage interne — Phase 1 : Cluster Clay — 2026-08-01

Audit du maillage interne sur les 23 articles publiés : seuls 3 avaient des liens internes (13%). Retrofit du cluster Clay & prospection B2B (4 articles juillet 2026) en mesh complet — chaque article linke désormais vers les 3 autres.

| Fichier | Liens ajoutés/complétés |
|---------|--------------------------|
| blog_2026-07-26_apollo-vs-clay-vs-lemlist-prospection-b2b.md | Ajout lien retour vers article_plateformes_ia_native_2026.md (déjà lié aux 3 autres Clay) |
| blog_2026-07-26_clay-waterfall-enrichment-match-email.md | Ajout lien manquant vers apollo-ai-vs-clay-vs-lemlist-prospection-b2b (déjà lié aux 2 autres) |
| blog_2026-07-26_clay-n8n-pipeline-automatique.md | Déjà lié aux 3 autres — aucun changement |
| blog_2026-07-26_clay-abm-personnalisation-echelle.md | Déjà lié aux 3 autres — aucun changement |
| article_plateformes_ia_native_2026.md | Ajout bloc "Pour aller plus loin sur Clay" en fin de section Clay → liens vers les 4 articles du cluster |

Résultat : mesh bidirectionnel complet (4 articles Clay ↔ entre eux + passerelle vers Plateformes IA-native 2026). Build Astro validé, 40 pages générées, aucun lien cassé.

**Prochaines phases restantes (audit initial) :**
- Phase 2 : Cluster Automatisations (Make/Zapier/n8n — 5 articles)
- Phase 3 : Cluster Assistants IA (ChatGPT/Claude/Gemini — 4 articles)
- Phase 4 : Landing pages par outil (optionnel)

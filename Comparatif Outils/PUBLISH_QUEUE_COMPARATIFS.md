# PUBLISH_QUEUE_COMPARATIFS.md — File de publication automatique sur le site

Ce fichier pilote le cron de publication (18h et 19h, 2 comparatifs/jour). Contrairement à `PROGRAMME_COMPARATIFS.md` (qui pilote la GÉNÉRATION de nouveaux HTML, jamais publiée automatiquement), ce fichier pilote la PUBLICATION sur reflex-ia.com de comparatifs HTML déjà produits et présents dans ce dossier, via `SKILL_COMPARATIF_FACTORY.md`.

Mode d'exécution : `AUTOMATION/comparatif_publish_cron.sh`, lancé par crontab à 18h et 19h (Europe/Paris). Chaque run publie UNE ligne "À publier" (la première dans l'ordre), git commit + push + `npm run build` inclus — publication automatique, sans validation humaine intermédiaire (changement de politique demandé le 05/08/2026 ; auparavant la publication de comparatifs était toujours manuelle).

## Exclusions permanentes (ne jamais ajouter à la file)

- `affiliation_outils_ia_2026.html`, `affiliation_outils_ia_top20_par_categorie.html` — fichiers de données d'affiliation, pas des comparatifs.
- `comparatif_affiliation_automatisation_2026.html`, `comparatif_automatisation_nocode_2026.html`, `comparatif_outils_automatisation.html` — doublon fort déjà signalé dans `PROGRAMME_COMPARATIFS.md` (catégorie 3), arbitrage humain requis avant toute publication (choisir lequel publier / fusionner). Ne jamais publier automatiquement tant que cette note n'est pas levée manuellement.
- `comparatif_plateformes_agents_ia.html` — version 1, supersédée par `comparatif_plateformes_agents_ia_v2.html` (même H1, v2 plus complet : ajoute Flowise, Gumloop, Microsoft Agent Framework). Ne publier que la v2.

## File d'attente (ordre de publication)

| # | Fichier source | Sujet | Statut |
|---|-----------------|-------|--------|
| 1 | `comparatif_affiliation_redaction_copywriting_2026.html` | Rédaction & Copywriting IA | Publié le 2026-08-05 18:09 — compare_2026-08-05_redaction-copywriting-ia-2026.md |
| 2 | `comparatif_affiliation_seo_2026.html` | SEO & Recherche IA | Publié le 2026-08-05 19:06 — compare_2026-08-05_seo-recherche-ia-2026.md |
| 3 | `comparatif_affiliation_productivite_2026.html` | Productivité & Collaboration IA | Publié le 2026-08-06 23:22 — compare_2026-08-06_productivite-collaboration-ia-2026.md |
| 4 | `comparatif_affiliation_voix_ia_2026.html` | Voix IA (TTS, Voice Cloning) | Publié le 2026-08-06 23:31 — compare_2026-08-06_voix-ia-tts-clonage-vocal-2026.md |
| 5 | `comparatif_affiliation_video_ia_2026.html` | Vidéo IA (génération & édition) | Publié le 2026-08-07 18:08 — compare_2026-08-07_video-ia-generation-montage-2026.md |
| 6 | `comparatif_affiliation_crm_marketing_2026.html` | CRM & Marketing IA | Publié le 2026-08-07 19:09 — compare_2026-08-07_crm-marketing-ia-2026.md |
| 7 | `comparatif_affiliation_images_ia_2026.html` | Génération d'images IA | Publié le 2026-08-11 — compare_2026-08-11_generateurs-images-ia-2026.md |
| 8 | `comparatif_affiliation_chatbot_agents_2026.html` | Chatbot & Agents conversationnels IA | Publié le 2026-08-12 18:09 — compare_2026-08-12_chatbot-agents-ia-conversationnels-2026.md |
| 9 | `comparatif_affiliation_code_ia_2026.html` | Assistants Code IA | Publié le 2026-08-12 19:11 — compare_2026-08-12_code-ia-cursor-windsurf-copilot-2026.md |
| 10 | `comparatif_affiliation_notes_reunion_2026.html` | Notes de réunion & transcription IA | Publié le 2026-08-14 19:08 — compare_2026-08-14_notes-reunion-transcription-ia-2026.md |
| 11 | `comparatif_affiliation_musique_ia_2026.html` | Génération de musique IA | Publié le 2026-08-15 18:09 — compare_2026-08-15_suno-elevenlabs-beatoven-musique-ia-2026.md |
| 12 | `comparatif_llm_modeles_2026.html` | LLM & modèles génériques 2026 | Publié le 2026-08-15 19:14 — compare_2026-08-15_gemini-claude-gpt5-llm-2026.md |
| 13 | `comparatif_plateformes_ia_native.html` | Plateformes IA natives | Publié le 2026-08-16 17:04 — compare_2026-08-16_plateformes-ia-natives-gumloop-lindy-clay-2026.md |
| 14 | `comparatif_plateformes_agents_ia_v2.html` | Plateformes & outils pour créer des agents IA autonomes (dev) | Publié le 2026-08-16 19:09 — compare_2026-08-16_dify-n8n-flowise-agents-ia-autonomes-2026.md |
| 15 | `comparatif_nocode_lowcode.html` | App builders no-code/low-code | Déjà publié le 2026-05-13 — voir `article_nocode_lowcode_comparatif.md` (même jeu d'outils : Bubble, Webflow, Glide, Adalo, Backendless, Zoho Creator, Thunkable, Mendix, Betty Blocks, Kintone, Quick Base) |
| 16 | `comparatif_emailing_automation_2026.html` | Emailing & automation marketing | Déjà publié le 2026-05-13 — voir `article_emailing_automation_solopreneur_2026.md` (même jeu d'outils : ActiveCampaign, Brevo, GetResponse, Systeme.io, MailerLite, Klaviyo) |
| 17 | `comparatif_outils_tunnels_de_vente.html` | Tunnels de vente | Publié le 2026-09-14 15:15 — compare_2026-09-14_outils-tunnels-de-vente-2026.md |
| 18 | `comparatif_outils_creative_ads_statique.html` | Créatives publicitaires statiques | Publié le 2026-09-15 15:14 — compare_2026-09-15_creative-pub-ia-admakeai-adcreative-predis-2026.md |
| 19 | `comparatif_outils_ia_creation_contenu_2026.html` | Création de contenu IA (généraliste) | Déjà publié le 2026-09-16 — voir `compare_2026-08-05_redaction-copywriting-ia-2026.md` (mêmes 5 outils : Jasper, Writesonic, Copy.ai, Anyword, Rytr, déjà couverts dans ce comparatif à 9 outils) |
| 20 | `comparatif_outils_upscaling_images.html` | Upscaling d'images | Publié le 2026-09-16 — compare_2026-09-16_upscaling-images-ia-2026.md |
| 21 | `comparatif_luma_agents_video_image_2026.html` | Agents créatifs multimodaux (Luma & co) | Publié le 2026-09-17 — compare_2026-09-17_agents-creatifs-ia-canva-luma-kling-2026.md |
| 22 | `comparatif_bases_de_donnees.html` | Bases de données | Publié le 2026-09-18 — compare_2026-09-18_bases-donnees-supabase-firebase-mongodb-2026.md |
| 23 | `comparatif_app_builders_ia_2026.html` | App builders IA / vibe coding | Publié le 2026-10-01 — compare_2026-10-01_app-builders-ia-lovable-bolt-replit-2026.md |
| 24 | `comparatif_agents_code_autonomes_2026.html` | Agents de code IA autonomes | Publié le 2026-10-02 — compare_2026-10-02_agents-code-ia-autonomes-claude-code-codex-devin-2026.md |
| 25 | `comparatif_recherche_ia_moteurs_reponse_2026.html` | Recherche IA & moteurs de réponse | Publié le 2026-10-03 — compare_2026-10-03_moteurs-recherche-ia-perplexity-google-chatgpt-kagi-2026.md |
| 26 | `comparatif_geo_visibilite_ia_2026.html` | GEO / visibilité dans les IA | Publié le 2026-10-04 — compare_2026-10-04_outils-geo-peec-ai-semrush-ahrefs-visibilite-ia-2026.md |
| 27 | `comparatif_avatars_ia_video_entreprise_2026.html` | Avatars IA & vidéo d'entreprise | Publié le 2026-10-05 — compare_2026-10-05_avatars-ia-video-entreprise-2026.md |
| 28 | `comparatif_agents_ia_autonomes_openclaw_hermes_manus_2026.html` | Agents IA autonomes (OpenClaw, Hermes Agent, Manus, Dust…) | Publié le 2026-10-23 — compare_2026-10-23_agents-ia-autonomes-openclaw-hermes-manus-2026.md |

Déjà publiés avant la mise en place de ce cron (pour référence, ne pas retraiter) : `comparatif_generateurs_carrousels_ia.html`, `comparatif_outils_ia_video_ugc.html`, `comparatif_agents_ia_business_en_ligne_2026.html`.

File épuisée le 2026-09-21 17:04 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-22 15:03 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-23 15:19 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-24 17:03 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-25 17:03 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-26 17:04 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-28 17:04 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-29 18:04 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.
File épuisée le 2026-09-30 18:04 — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md.

## Règle quand la file est épuisée

Si toutes les lignes sont à "Publié", ne rien faire et ajouter une ligne "File épuisée le [date] — cron désactivable ou à réalimenter depuis PROGRAMME_COMPARATIFS.md." Ne pas la répéter à chaque run du même jour.

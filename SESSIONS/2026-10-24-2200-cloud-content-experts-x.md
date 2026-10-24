# Session cloud — experts de la Content Factory, format X, mode hybride (2026-10-24)

Branche : claude/content-experts-x (pas sur main).

Livré
- Trois experts : CONTENT_FACTORY/SKILL_ANALYSTE_CORPUS.md (surperformeurs par créateur, score relatif à sa médiane, mécanismes vus chez 3 créateurs ou plus → BIBLIOTHEQUE_ACCROCHES.md), SKILL_DIRECTEUR_VISUEL.md (un visuel par post, formats LinkedIn et X, mode hybride), SKILL_EDITEUR.md (style direct avec priorités, émotions permises / interdites, note sur 10, publier à 8).
- Collecte : CONTENT_FACTORY/corpus/PROMPT_COLLECTE_CHROME.md (à lancer sur l'ordinateur de Hari, 17 créateurs de ANALYSE_VOIX.md) et corpus/posts.csv (en-tête seul).
- Gabarit carrousel : format x 1600 × 900 en paysage (texte à gauche, visuel à droite, couverture sans image en pleine largeur), slides marquées "x": true (4 au plus), champ art accepté sur cover, zoom, rows, cards, final. Formats existants inchangés (PNG Instagram identiques au pixel).
- Orchestration et fabriques mises à jour (SKILL_CONTENT_FACTORY.md, SKILL_POST_LINKEDIN.md, SKILL_POST_X.md, SKILL_POST_CARROUSEL.md, .claude/CLAUDE.md).
- Démo : CONTENT/tests/2026-10-23_manus-carrousels-batch/carrousel.json (5 slides, faits de la fiche uniquement), rendu dans les 5 formats ; revue de l'éditeur sous les posts LinkedIn (7/10) et X (6/10).
- Exemple podcast : image X rendue (carrousel/x/).

Limites constatées
- LinkedIn et X illisibles depuis le cloud (proxy : connexions refusées, miroirs compris) : collecte à faire sur l'ordinateur de Hari.
- ElevenLabs à 0 crédit : aucune image générée, rien facturé. Le mode hybride est branché, non testé avec une vraie image.
- Aucun connecteur LinkedIn ni X : publication manuelle.
- content-qa du dossier Manus rouge sur les 2 repères [À VALIDER] déjà présents (verdict et leçon de Hari).
- npm run build vert.

## Suite — captions LinkedIn et X sur 4 articles (24/10/2026)

Demande : captions (texte seul, pas de visuels) pour plusieurs articles du blog, « étonne-moi ». Consigne ajoutée en cours de route : prendre position (à quoi sert l'outil, ce qu'on paie, si ça vaut le coup, red flags, coûts cachés) en restant sur les faits, sans aligner les sources dans le post.

Dossiers créés (atomes.md, linkedin.md ×2, x.md : 1 fil + 2 posts seuls), tous au vert avec content-qa :
- CONTENT/2026-10-24_vapi-avis-prix-agent-vocal-ia-alternatives-2026/
- CONTENT/2026-10-24_geo-etre-cite-chatgpt-google-ia-guide-2026/
- CONTENT/2026-10-24_notebooklm-gemini-notebook-avis-prix-limites-2026/
- CONTENT/2026-10-24_heygen-elevenlabs-doublage-video-ia-prix-2026/

Règle ajoutée : SKILL_EDITEUR.md, section « L'angle : prendre position ».
Publication : manuelle (pas de connecteur LinkedIn ni X).

# Plan du moteur — ElevenLabs (outil)

- Date : 2026-10-19 · Usage : Voix & audio (déduit de 3 article(s) existant(s)) · Articles existants liés : 3
- Rivaux retenus : Resemble AI, HeyGen, Play.ht, Murf AI (déduits du blog, à confirmer)

| Ordre | Variante | Intent | Statut | Titre proposé (long.) | Catégorie | Outils |
|---|---|---|---|---|---|---|
| 1 | avis | achat | à créer | Avis ElevenLabs (2026) : prix, limites et alternatives (54) | Outils IA | ElevenLabs |
| — | prix (section) | achat | existant (estimé) : heygen-elevenlabs-doublage-video-ia-prix-2026 | Prix de ElevenLabs en 2026 : plans, coût réel, gratuit ou payant ? (66 ⚠) | Outils IA | ElevenLabs |
| — | limites (section) | info | à créer | Les limites de ElevenLabs en 2026 : ce qu'il fait mal (53) | Outils IA | ElevenLabs |
| 3 | alternatives | achat | à créer | Alternatives à ElevenLabs (2026) : 5 outils testés (50) | Comparatifs | ElevenLabs, Resemble AI, HeyGen, Play.ht, Murf AI |
| 5 | duel | achat | existant (estimé) : elevenlabs-vs-resemble-ai-clonage-vocal-2026 | ElevenLabs vs Resemble AI : lequel choisir pour [usage_court] ? (63) | Outils IA | ElevenLabs, Resemble AI |
| 2 | tuto | info | à créer | Comment [tache] avec ElevenLabs (2026) : tutoriel pas à pas (59) | Outils IA | ElevenLabs |
| 4 | usecase | info | à créer | ElevenLabs pour [profil] : cas d'usage et coût réel (2026) (58) | Outils IA | ElevenLabs |

## Alertes
- **prix** : Section de l'article « avis » par défaut. L'autocomplete ou les PAA Google confirment que « prix {X} » est tapé, ET l'avis existe déjà avec un autre angle.
- **limites** : Section de l'article « avis » par défaut.
- **alternatives** : Rivaux déduits des articles existants : à confirmer par la recherche marché, pas par la liste d'affiliation.
- **duel** : Rivaux déduits des articles existants : à confirmer par la recherche marché, pas par la liste d'affiliation.
- **tuto** : À renseigner : tache (option --tache)
- **usecase** : À renseigner : profil (option --profil)

## Détail

### avis — Avis complet d'un outil
- Fichier : `src/content/blog/blog_2026-10-19_avis-elevenlabs-2026.md` · permalink `avis-elevenlabs-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs"]
- Titres : « Avis ElevenLabs (2026) : prix, limites et alternatives » (54) / « ElevenLabs vaut-il son prix ? Avis après test (2026) » (52) / « Test de ElevenLabs en 2026 : avis, prix réel et limites » (55)
- Outils (règle) : L'outil + au plus 1 concurrent réellement évalué
- H2 à intention d'achat : Prix et plans de ElevenLabs en 2026 · ElevenLabs vaut-il son prix ? · Verdict par profil
- Dérivés : post_linkedin, thread_x, brief_visuel · Garde-fous : Annoncer « alternatives » dans le titre seulement si au moins un concurrent est réellement évalué (champ outils). Prix et limites sont des H2 de l'avis, pas des articles séparés (voir variantes prix et limites).

### prix — Prix et plans (section de l'avis par défaut)
- Fichier : `src/content/blog/blog_2026-10-19_prix-elevenlabs-2026.md` · permalink `prix-elevenlabs-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs"]
- Titres : « Prix de ElevenLabs en 2026 : plans, coût réel, gratuit ou payant ? » (66)
- Outils (règle) : L'outil seul
- H2 à intention d'achat : Prix et plans de ElevenLabs en 2026
- Dérivés : post_linkedin · Garde-fous : Ne pas publier en doublon de l'avis : même jeu d'outils, deux pages qui se cannibalisent.

### limites — Limites et red flags (section de l'avis)
- Fichier : `src/content/blog/blog_2026-10-19_limites-elevenlabs-2026.md` · permalink `limites-elevenlabs-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs"]
- Titres : « Les limites de ElevenLabs en 2026 : ce qu'il fait mal » (53)
- Outils (règle) : L'outil seul
- H2 à intention d'achat : Les limites de ElevenLabs avant de payer
- Dérivés : thread_x · Garde-fous : Vit dans la redflag-box et un H2 de l'avis ; un article séparé seulement si la recherche le justifie.

### alternatives — Alternatives à un outil
- Fichier : `src/content/blog/blog_2026-10-19_alternatives-elevenlabs-2026.md` · permalink `alternatives-elevenlabs-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Comparatifs` · outils ["ElevenLabs","Resemble AI","HeyGen","Play.ht","Murf AI"]
- Titres : « Alternatives à ElevenLabs (2026) : 5 outils testés » (50) / « Top 5 alternatives à ElevenLabs, gratuites et payantes (2026) » (61)
- Outils (règle) : L'outil + au moins 2 concurrents réellement évalués
- H2 à intention d'achat : Quel prix pour chaque alternative à ElevenLabs ? · Quelle alternative choisir selon ton profil ?
- Dérivés : post_linkedin, thread_x, brief_visuel · Garde-fous : Jaccard sur le champ outils < 0,8 avec tout article existant (le build échoue sinon). Différencier du top de catégorie : « alternatives à X » (point de départ = un outil) contre « Top N des… » (point de départ = la catégorie).

### duel — Duel X contre Y
- Fichier : `src/content/blog/blog_2026-10-19_elevenlabs-vs-resemble-ai-2026.md` · permalink `elevenlabs-vs-resemble-ai-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs","Resemble AI"]
- Titres : « ElevenLabs vs Resemble AI : lequel choisir pour [usage_court] ? » (63) / « ElevenLabs ou Resemble AI : comparatif et verdict (2026) » (56)
- Outils (règle) : Exactement les deux outils du duel
- H2 à intention d'achat : Prix : ElevenLabs contre Resemble AI · Verdict par profil : ElevenLabs ou Resemble AI ?
- Dérivés : post_linkedin, thread_x · Garde-fous : Le rival vient de la recherche marché ou de l'utilisateur, jamais d'une liste d'affiliation (règle PROGRAMME_COMPARATIFS).

### tuto — Tutoriel pas à pas avec un outil
- Fichier : `src/content/blog/blog_2026-10-19_tuto-elevenlabs-2026.md` · permalink `tuto-elevenlabs-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs"]
- Titres : « Comment [tache] avec ElevenLabs (2026) : tutoriel pas à pas » (59) / « [tache] avec ElevenLabs : méthode en [n] étapes » (47)
- Outils (règle) : L'outil du tutoriel
- H2 à intention d'achat : Combien coûte cette méthode avec ElevenLabs ? · ElevenLabs suffit-il ou faut-il un autre outil ?
- Dérivés : thread_x, brief_visuel · Garde-fous : Titre = la tâche + un seul outil. Jamais « Outil A + Outil B » (formule que personne ne tape, audit du 13/09/2026).

### usecase — Cas d'usage par profil
- Fichier : `src/content/blog/blog_2026-10-19_elevenlabs-pour-2026.md` · permalink `elevenlabs-pour-2026`
- Frontmatter : format `article` · usage `Voix & audio` · categorie `Outils IA` · outils ["ElevenLabs"]
- Titres : « ElevenLabs pour [profil] : cas d'usage et coût réel (2026) » (58)
- Outils (règle) : L'outil + au plus 1 complément réellement utilisé
- H2 à intention d'achat : Ce que ça coûte vraiment pour [profil]
- Dérivés : post_linkedin, brief_visuel · Garde-fous : Aucune anecdote ni chiffre inventé : tout vient de la recherche Phase 1 (Reddit, G2, pricing officiels).

## Liens internes déjà existants à utiliser
- /blog/elevenlabs-vs-resemble-ai-clonage-vocal-2026/ — ElevenLabs vs Resemble AI : quel clonage vocal (2026) ? (évalue le même outil)
- /blog/heygen-elevenlabs-doublage-video-ia-prix-2026/ — HeyGen ou ElevenLabs : quel doublage vidéo IA (prix 2026) ? (évalue le même outil)
- /blog/voix-ia-tts-clonage-vocal-2026/ — Clonage vocal : ElevenLabs, Murf ou Play.ht, lequel choisir (2026) ? (évalue le même outil)
- /blog/descript-vs-riverside-podcastle-podcast-ia/ — Descript vs Riverside vs Podcastle : quelle suite IA podcast ? (même usage (Voix & audio))
- /blog/vapi-avis-prix-agent-vocal-ia-alternatives-2026/ — Vapi : avis, prix réel par minute et alternatives (2026) (même usage (Voix & audio))
- /blog/suno-elevenlabs-beatoven-musique-ia-2026/ — Musique IA : Suno, ElevenLabs ou Beatoven, lequel choisir (2026) ? (même usage (Voix & audio))

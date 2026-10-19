# Variantes du moteur de blog

> Généré par `node scripts/blog-engine.mjs doc` depuis `BLOG_ENGINE/variantes.json` (source unique). Ne pas éditer à la main.

## Sujet de type « outil » — Un outil précis (ex. ElevenLabs, Make, Notion AI)

| Variante | Rôle | Intent | Article ? | Format · catégorie | Outils évalués | Titres types |
|---|---|---|---|---|---|---|
| `avis` | Avis complet d'un outil | achat | oui | article · Outils IA | L'outil + au plus 1 concurrent réellement évalué | « Avis {X} ({annee}) : prix, limites et alternatives »<br>« {X} vaut-il son prix ? Avis après test ({annee}) »<br>« Test de {X} en {annee} : avis, prix réel et limites » |
| `prix` | Prix et plans (section de l'avis par défaut) | achat | section | article · Outils IA | L'outil seul | « Prix de {X} en {annee} : plans, coût réel, gratuit ou payant ? » |
| `limites` | Limites et red flags (section de l'avis) | info | section | article · Outils IA | L'outil seul | « Les limites de {X} en {annee} : ce qu'il fait mal » |
| `alternatives` | Alternatives à un outil | achat | oui | article · Comparatifs | L'outil + au moins 2 concurrents réellement évalués | « Alternatives à {X} ({annee}) : {N} outils testés »<br>« Top {N} alternatives à {X}, gratuites et payantes ({annee}) » |
| `duel` | Duel X contre Y | achat | oui | article · Outils IA | Exactement les deux outils du duel | « {X} vs {Y} : lequel choisir pour {usage_court} ? »<br>« {X} ou {Y} : comparatif et verdict ({annee}) » |
| `tuto` | Tutoriel pas à pas avec un outil | info | oui | article · (selon l'usage) | L'outil du tutoriel | « Comment {tache} avec {X} ({annee}) : tutoriel pas à pas »<br>« {tache} avec {X} : méthode en {n} étapes » |
| `usecase` | Cas d'usage par profil | info | oui | article · Outils IA | L'outil + au plus 1 complément réellement utilisé | « {X} pour {profil} : cas d'usage et coût réel ({annee}) » |

**avis** — H2 d'achat : Prix et plans de {X} en {annee} · {X} vaut-il son prix ? · Verdict par profil · ≥ 5000 mots · Dérivés : post_linkedin, thread_x, brief_visuel
  - Garde-fou : Annoncer « alternatives » dans le titre seulement si au moins un concurrent est réellement évalué (champ outils).
  - Garde-fou : Prix et limites sont des H2 de l'avis, pas des articles séparés (voir variantes prix et limites).
**prix** — H2 d'achat : Prix et plans de {X} en {annee} · ≥ 5000 mots · Dérivés : post_linkedin
  - Garde-fou : Ne pas publier en doublon de l'avis : même jeu d'outils, deux pages qui se cannibalisent.
**limites** — H2 d'achat : Les limites de {X} avant de payer · ≥ 4000 mots · Dérivés : thread_x
  - Garde-fou : Vit dans la redflag-box et un H2 de l'avis ; un article séparé seulement si la recherche le justifie.
**alternatives** — H2 d'achat : Quel prix pour chaque alternative à {X} ? · Quelle alternative choisir selon ton profil ? · ≥ 5000 mots · Dérivés : post_linkedin, thread_x, brief_visuel
  - Garde-fou : Jaccard sur le champ outils < 0,8 avec tout article existant (le build échoue sinon).
  - Garde-fou : Différencier du top de catégorie : « alternatives à X » (point de départ = un outil) contre « Top N des… » (point de départ = la catégorie).
**duel** — H2 d'achat : Prix : {X} contre {Y} · Verdict par profil : {X} ou {Y} ? · ≥ 5000 mots · Dérivés : post_linkedin, thread_x · Exige : rival
  - Garde-fou : Le rival vient de la recherche marché ou de l'utilisateur, jamais d'une liste d'affiliation (règle PROGRAMME_COMPARATIFS).
**tuto** — H2 d'achat : Combien coûte cette méthode avec {X} ? · {X} suffit-il ou faut-il un autre outil ? · ≥ 5000 mots · Dérivés : thread_x, brief_visuel · Exige : tache
  - Garde-fou : Titre = la tâche + un seul outil. Jamais « Outil A + Outil B » (formule que personne ne tape, audit du 13/09/2026).
**usecase** — H2 d'achat : Ce que ça coûte vraiment pour {profil} · ≥ 5000 mots · Dérivés : post_linkedin, brief_visuel · Exige : profil
  - Garde-fou : Aucune anecdote ni chiffre inventé : tout vient de la recherche Phase 1 (Reddit, G2, pricing officiels).

## Sujet de type « categorie » — Une catégorie d'outils (ex. générateurs de carrousels IA, outils de transcription)

| Variante | Rôle | Intent | Article ? | Format · catégorie | Outils évalués | Titres types |
|---|---|---|---|---|---|---|
| `top` | Top de la catégorie (panorama) | achat | oui | article · Comparatifs | Les outils réellement évalués (tool-card ou pricing-block) | « Top {N-1} des {C} + 1 pépite ({annee}) »<br>« Meilleurs {C} ({annee}) : {N} outils testés » |
| `trio` | Duel de 3 leaders analysés en profondeur | achat | oui | article · Comparatifs | Les 3 leaders de la catégorie | « {A} vs {B} vs {D} : quel outil de {CS} choisir ? ({annee}) »<br>« {A} vs {B} vs {D} : lequel choisir ? ({annee}) » |
| `guide_achat` | Guide d'achat de la catégorie (critères et pièges) | info | oui | article · Comparatifs | outils: [] (article conceptuel sans outil payant évalué) | « Comment choisir un outil de {CS} : critères et pièges ({annee}) » |
| `gratuit` | Meilleurs outils gratuits de la catégorie | achat | oui | article · Comparatifs | Les outils avec un vrai plan gratuit, limites vérifiées | « Meilleur outil de {CS} gratuit ({annee}) : {N} options testées » |
| `pour_profil` | Meilleur outil de la catégorie pour un profil | achat | oui | article · Comparatifs | Les outils réellement évalués pour ce profil | « Meilleur outil de {CS} pour {profil} ({annee}) » |
| `fr` | La catégorie en français (si la langue compte) | info | oui | article · Comparatifs | Les outils testés en français | « {Cm} en français : quels outils parlent vraiment français ? ({annee}) »<br>« {Cm} en français : le comparatif ({annee}) » |

**top** — H2 d'achat : Prix comparés des {C} · Quel outil choisir selon ton profil ? · ≥ 5000 mots · Dérivés : post_linkedin, thread_x, brief_visuel
  - Voie : Si un comparatif HTML de la catégorie existe dans « Comparatif Outils/ », publier via SKILL_COMPARATIF_FACTORY.md (format « guide », rubrique Guides). Sinon BLOG_FACTORY (format « article », rubrique Comparatifs).
  - Garde-fou : Un comparatif source ne se publie qu'UNE fois (jamais en blog_ puis en compare_).
  - Garde-fou : Chiffre impair : 8 outils testés → « Top 7 … + 1 pépite » ; 9 outils → « Top 9 ».
**trio** — H2 d'achat : Prix : {A}, {B} ou {D} ? · Verdict par profil · ≥ 5000 mots · Dérivés : post_linkedin, thread_x · Exige : leaders
  - Garde-fou : Un duel de 3 leaders et un panorama de 9 outils ne sont pas des doublons (Jaccard < 0,8) : différencier les titres (angle contre ampleur).
**guide_achat** — H2 d'achat : Quel budget prévoir pour un outil de {CS} ? · ≥ 4000 mots · Dérivés : post_linkedin, brief_visuel
  - Garde-fou : Ne pas forcer un faux angle achat si aucun outil n'est évalué (exception du CLAUDE.md).
**gratuit** — H2 d'achat : Que coûte le passage au plan payant ? · ≥ 5000 mots · Dérivés : post_linkedin, thread_x
  - Garde-fou : Vérifier la limite du plan gratuit sur la page pricing officielle ; un jeu d'outils identique au top impose de différencier les outils.
**pour_profil** — H2 d'achat : Budget réaliste pour {profil} · ≥ 5000 mots · Dérivés : post_linkedin, brief_visuel · Exige : profil
  - Garde-fou : Le profil change le classement : sinon c'est un doublon du top.
**fr** — H2 d'achat : Quel outil en français rapporte le mieux pour son prix ? · ≥ 5000 mots · Dérivés : thread_x
  - Garde-fou : À produire seulement si la qualité en français distingue réellement les outils (sinon doublon du top).

## Sujet de type « tache » — Une tâche que le lecteur veut accomplir (ex. transcrire des appels, relancer des prospects)

| Variante | Rôle | Intent | Article ? | Format · catégorie | Outils évalués | Titres types |
|---|---|---|---|---|---|---|
| `tuto_tache` | Méthode pas à pas pour accomplir la tâche | info | oui | article · (selon l'usage) | Les outils réellement utilisés dans la méthode | « Comment {T} avec l'IA : méthode en {n} étapes ({annee}) »<br>« Comment {T} : méthode pas à pas ({annee}) » |
| `workflow` | Automatisation de la tâche | info | oui | article · Automatisation | L'outil d'automatisation + au plus 1 outil de service | « {Tm} avec {outil} : workflow automatisé ({annee}) »<br>« {Tm} avec {outil} : workflow pas à pas ({annee}) » |
| `usecase_tache` | Cas d'usage de la tâche par profil | info | oui | article · (selon l'usage) | Les outils réellement utilisés | « {Tm} en tant que {profil} : la méthode ({annee}) » |
| `prompts` | Prompts et modèles prêts à copier | info | oui | article · (selon l'usage) | Les assistants IA pour lesquels les prompts sont testés | « Prompts pour {T} avec {outil} : modèles à copier ({annee}) »<br>« Prompts pour {T} : modèles à copier ({annee}) » |

**tuto_tache** — H2 d'achat : Combien coûte cette méthode au mois ? · ≥ 5000 mots · Dérivés : thread_x, brief_visuel
  - Garde-fou : La tâche est la requête : vérifier qu'on la tape vraiment (autocomplete, PAA).
**workflow** — H2 d'achat : Coût mensuel du workflow · ≥ 5000 mots · Dérivés : thread_x, brief_visuel · Exige : outil
  - Garde-fou : Titre = la tâche + UN outil, jamais « Outil A + Outil B ».
**usecase_tache** — H2 d'achat : Ce que ça coûte pour {profil} · ≥ 5000 mots · Dérivés : post_linkedin · Exige : profil
  - Garde-fou : Aucun chiffre ni témoignage inventé : tout vient de la recherche Phase 1.
**prompts** — H2 d'achat : Quel outil choisir pour ces prompts, et à quel prix ? · ≥ 4000 mots · Dérivés : post_linkedin, brief_visuel · Exige : outil
  - Garde-fou : Chaque prompt est testé avant publication ; aucun résultat inventé.


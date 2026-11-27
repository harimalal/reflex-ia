# SCRIPT — Reel « Comment j'ai publié 81 articles de blog longs » (63,5 s, 1080×1920, 30 fps)

Skill : reel-histoire (4e essai). Source : artefact « Blog Factory Playbook » (23/08/2026), croisé avec `SKILL_BLOG_FACTORY.md`, `BLOG_FACTORY_SKILLS/`, `AUTOMATION/production_log.md` et les 81 fichiers d'articles. Voix : Google Gemini TTS, voix Charon, modèle `gemini-3.8-flash-lite-tts`. Rendu 100 % local ; aucune image générée : les pages montrées sont les vraies pages du site construit en local (`npm run build`, 164 pages), captées à 540 px de large.

## Texte lu (13 phrases)
t1 Comment j'ai publié quatre-vingt-un articles de blog longs, avec Claude Code ?
t2 Des analyses en profondeur, avec une structure adaptée à chaque sujet.
p1 Un article de blog, c'est un sujet, un angle, du contenu et des références.
p2 À la main, ça prend des jours.
p3 Et si tu le demandes à une IA, tu obtiens un texte moyen, que tout le monde a déjà écrit.
s1 Avec des skills et un système complet, Claude Code écrit un article professionnel, complet, avec de la vraie valeur.
s2 Et reproductible : la même qualité d'un article à l'autre.
s3 La structure s'adapte au sujet et à l'angle de l'article, sans perdre la méthode. *(« de l'article » ajouté après validation : la synthèse faisait entendre « la langue »)*
n1 Quatre-vingt-un articles, d'environ cinq mille mots chacun.
n2 Notés entre quatre-vingt-deux et cent sur cent, par le processus lui-même.
e1 Voilà ce que ça donne : les pages défilent, comme sur le blog.
e2 Un comparatif, un duel, un tutoriel, une analyse de risques : à chaque fois, la structure suit le sujet.
k1 Abonne-toi pour plus d'astuces IA : sans compétences techniques, rapides, et terriblement efficaces.

## Sources des nombres
| Nombre | Source | Statut |
|---|---|---|
| 81 articles | `AUTOMATION/production_log.md` : 81 lignes « Publié — NN/100 » | mesuré par comptage ; le dossier `src/content/blog/` contient 132 fichiers (99 `blog_`, 28 `compare_`, 5 `article_`), non confondus |
| ≈ 5 000 mots | comptage des 81 fichiers (corps, balises HTML retirées) : moyenne 5 160, médiane 5 409, de 3 318 à 7 222 ; 52 sur 81 ≥ 5 000 | **mesuré, approximatif** (méthode de comptage simple) |
| 82 à 100 | notes du journal (une ligne à 82, 6 lignes à 100) | mesuré ; moyenne 91,3 non montrée |
| 4 skills (non dits, affichés : recherche · structure · écriture · SEO) | `BLOG_FACTORY_SKILLS/` | mesuré |

Écartés (contradictions entre sources) : 23 articles, moyenne 89, 4-6 h par article, ~45 000 tokens (artefact figé au 23/08) ; « 4 000+ mots » (artefact) face à « 5 000+ » (skill actuel) ; « zéro intervention » (le document de processus prévoit des validations, l'artefact dit qu'elles ont disparu en août).

## Ce qui vient de Hari, non sourcé dans le dépôt
- « À la main, ça prend des jours » ; « une IA donne un texte moyen que tout le monde a déjà écrit » ; « professionnel, complet, de vraie valeur » ; « reproductible : la même qualité d'un article à l'autre ».
- Étiquettes des pages montrées (Comparatif, Duel, Tutoriel, Analyse des risques, Cas d'usage) : mes qualifications d'après les titres, pas un champ du dépôt.
- CTA : même formule que les reels précédents.

## Limites
- **Les notes sont auto-évaluées** (audit de la phase 3 par le processus lui-même, 11 lignes le disent explicitement). « Reproductible » n'est étayé que par cette étendue (82 à 100) et par les contrôles du build, pas par un lecteur ni par Google. Mention affichée à l'écran.
- Comptage de mots approximatif.
- **Production ≠ indexation** : 285 pages non indexées sur 132 articles (reel SEO d'indexation, Search Console). Non dit dans la vidéo.
- Aucune donnée d'audience, de trafic ou de revenus.
- « Sans rien inventer » (idée de la couverture v1) n'est plus dit : c'est une règle du processus, pas un résultat vérifié.
- 6 pages montrées sur 81, choisies parmi les mieux notées (96 à 100) pour montrer des structures différentes : ce n'est pas un échantillon aléatoire.
- Son non écouté par moi ; à vérifier : « Claude Code », « skills ». Domaine du blog volontairement non affiché (le dépôt mentionne deux écritures).

## Contrôles
`qa.cjs` vert · −14,1 LUFS (crête −1,3 dBFS) · 0 image figée > 1,2 s · transcription du mixage final : 0,965 par mots (écarts : pluriels, « sur » entendu « pour » dans « cent sur cent » alors que la phrase isolée est transcrite correctement) · 13 appels de synthèse vocale + 1 régénération (s3).

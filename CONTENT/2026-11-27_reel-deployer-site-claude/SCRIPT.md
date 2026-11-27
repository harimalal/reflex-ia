# SCRIPT — Reel « Mon site tourne à 0 € » (v3) — GitHub + Cloudflare + Astro
Skill : reel-histoire (appmee, branche `claude/skill-reel-histoire`). Source : le dépôt Reflex IA lui-même + ce que Hari dit. Aucune source tierce.
Fichier : `out/reel-mon-site-0-euro.mp4` (non versionné) · 1080×1920 · 30 i/s · **82,2 s** · −14,1 LUFS (crête −1,1 dBFS) · aucune image figée plus de 1,2 s · aucun texte qui en chevauche un autre (contrôlé sur 822 instants, toutes les 0,1 s) · transcription du mixage final comparée par mots : **0,982**.
Voix : Gemini TTS, voix Charon, **modèle `gemini-3.8-flash-tts`** (le modèle « lite » des reels précédents a atteint son plafond de 100 requêtes par jour, reprise annoncée dans ≈ 16 h) : **les 20 phrases ont été régénérées avec ce même modèle pour que la voix reste homogène dans la vidéo ; elle diffère légèrement de celle des reels précédents.** Texte de départ validé par Hari le 27/11/2026 ; ajouts dictés ensuite (intro, pages, stack, comparaison) : textes repris de ses mots.

## Texte lu (mot pour mot)
**Ouverture**
1. Voilà mon site, Reflex IA, pour trouver les meilleurs outils et systèmes IA.
2. Les plus simples, fiables et efficaces, avec leurs vraies limites, pour ton besoin.
3. Et sa mise en ligne me coûte zéro euro.

**Le stack minimum**
4. Le stack minimum : GitHub, Cloudflare et Astro.
5. GitHub héberge le code du site.
6. Cloudflare gère les évolutions : chaque changement est mis en ligne, tout seul.
7. Astro crée les pages, à partir de mes articles.

**Une page de chaque type (défilement lent, swipe d'une fenêtre à l'autre)**
8. Une page d'accueil. 9. Des articles. 10. Des comparatifs. 11. Des rubriques.
12. Une page de vente, en maquette : le paiement n'est pas branché.
13. Et le formulaire de la newsletter.

**La charte, le code**
14. Je change la charte graphique une seule fois.
15. Toutes les pages suivent : accueil, articles, formulaire, page de vente.
16. Et je n'ai pas tapé une ligne de code : c'est Claude Code qui l'écrit.

**Face aux solutions classiques**
17. Une page statique à la main, Wix, WordPress, et d'autres, même avec de l'IA.
18. Moi, je n'ai rien à ouvrir, ni à manipuler.
19. Pas de serveur à gérer, pas d'extensions à mettre à jour, pas d'hébergement à payer.

**Appel**
20. Commente « site », et je t'envoie le système IA pour le répliquer à ta sauce.

Écran seulement (non lu) : « hors nom de domaine et abonnement Claude » · « 132 articles dans le dépôt » · « démo « océan » / « forêt » : build de démonstration » · « 0 ligne de code tapée ».

## Mise en scène (retours de Hari appliqués)
- Ouverture : **le vrai site** (accueil, version ordinateur), **zoom avant fort** sur le titre, puis sur la table de comparaison et sur l'étiquette « Limites à savoir » de la vraie page d'accueil (liée à « leurs vraies limites »), puis dézoom. « REFLEX·IA » **en haut, au milieu**, sur toute la vidéo.
- **Stack minimum** (représentation en couches) : GitHub, Cloudflare, Astro s'empilent de bas en haut ; au moment où Astro « crée les pages », **six pages réelles** (accueil, article, comparatif, rubrique, page de vente, formulaire) se posent dans le cadre d'un site.
- **Une page de chaque type** : une fenêtre par type (accueil, articles, comparatifs, rubriques, page de vente en maquette, formulaire newsletter), **défilement lent** (230 unités/s), **swipe** horizontal pour passer à la fenêtre suivante ; pages réelles, version ordinateur, pleine page.
- **Comparaison** : **à gauche** les solutions classiques apparaissent une à une ; **à droite** ce dont je n'ai pas besoin (cartes vertes) ; la colonne de gauche s'estompe quand la droite prend la parole.
- **Aucun texte au-dessus d'un autre** : étiquette unique dans la bande du haut (l'ancienne sort par le haut avant que la suivante monte du bas) ; scènes enchaînées par **poussée verticale** ; règle vérifiée par `qa.cjs` et par un balayage toutes les 0,1 s.

## Sources et statuts
| Élément | Statut | Source |
|---|---|---|
| Site statique Astro ; code sur GitHub ; mise en ligne automatique sur Cloudflare Pages à chaque push sur `main` | **établi** | `package.json` (`astro ^4.16`), `astro.config.mjs` (`output: 'static'`), `.claude/CLAUDE.md` (« push sur main = déploiement automatique ») |
| « GitHub héberge le code du site » | établi **sous cette forme** : Hari a dit « hébergeur du site : GitHub » ; la vidéo dit « héberge le code », car c'est Cloudflare Pages qui sert le site (GitHub Pages n'est pas utilisé) | dépôt, `CLAUDE.md` |
| « Cloudflare gère les évolutions : chaque changement est mis en ligne » | établi | `CLAUDE.md` (déploiement automatique) |
| « Astro crée les pages à partir de mes articles » | établi | 132 fichiers Markdown dans `src/content/blog`, `src/pages/blog/[slug].astro` |
| Types de pages montrés (accueil, article, comparatif, rubrique, page de vente, formulaire) | établi | `src/pages/` (`index`, `blog/[slug]`, `[categorie]`, `systemes`), `NewsletterPopup.astro` ; le « comparatif » montré est un article de format « guide » |
| Formulaire newsletter = fonction Cloudflare → MailerLite | établi (montré, non détaillé) | `functions/api/subscribe.js` |
| « 132 articles » | **mesuré** 27/11/2026 | 132 fichiers dans `src/content/blog` |
| Page de vente = **maquette** | établi | `/systemes/` : « Maquette. Prix, vidéos et paiement simulés. », `CartDrawer` : « le paiement n'est pas encore branché » ; page `noindex` |
| « Les meilleurs outils et systèmes IA, les plus simples, fiables et efficaces, avec leurs vraies limites » | **promesse de Hari** pour son site, non mesurée ici ; l'étiquette « Limites à savoir » existe bien sur la page d'accueil | Hari |
| « La mise en ligne me coûte zéro euro » | **dit par Hari** ; **Cloudflare Pages vérifié** dans la documentation Cloudflare (27/11/2026) : offre gratuite, 500 mises en ligne par mois, 20 000 fichiers par site (ce site : 229 fichiers au build local), requêtes de pages statiques gratuites et illimitées, fonctions (le formulaire) sur le quota gratuit des Workers (100 000 requêtes par jour) ; **offre gratuite de GitHub : non vérifiée ici** | doc Cloudflare + Hari |
| « Pas de serveur à gérer » | établi (site statique ; Cloudflare héberge) | `astro.config.mjs` |
| « Pas d'extensions à mettre à jour » | établi **au sens CMS** : aucune extension de gestionnaire de contenu ; le projet a seulement 3 dépendances npm (`astro`, `@astrojs/sitemap`, `remark-heading-id`) qui, elles, se mettent à jour | `package.json` |
| « Pas d'hébergement à payer » | **dit par Hari** (0 €), voir ligne « zéro euro » ; hors nom de domaine | Hari |
| « Je n'ai rien à ouvrir, ni à manipuler » ; « je n'ai pas tapé une ligne de code ; c'est Claude Code qui l'écrit » | **dits par Hari**, aucune preuve dans le dépôt | Hari |
| « Une charte, une seule fois ; toutes les pages suivent » | **rendu réel**, mais obtenu par un script (voir ci-dessous), pas par Claude Code | build de démonstration |
| Colonne de gauche : page statique à la main, Wix, WordPress, « d'autres, même avec de l'IA » | **simples noms** de solutions ; « Wix » est ma lecture de « Mix » dans la dictée de Hari ; **aucune affirmation sur leurs défauts ni leurs prix** : la colonne de droite décrit seulement ce que Hari n'a pas à faire chez lui | Hari |
| « Le système IA que j'envoie » | **promesse de Hari** ; je ne sais pas quel fichier c'est (skill, playbook, dossier) ; non nommé dans la vidéo | Hari |

## La preuve « une charte, tout le site » : ce qu'elle montre et ne montre pas
- Copie du site (`git archive HEAD`), **une seule table de correspondance de 11 couleurs** appliquée à 15 fichiers (couleurs et ombres teintées), build Astro, captures Playwright en 1 280 px de large. Deux chartes de démonstration (« océan », « forêt ») + la charte actuelle ; **rien n'est publié**.
- Sur les **seules variables globales** de `global.css`, très peu de chose bougeait : de nombreuses couleurs sont écrites en dur dans les pages (ex. `index.astro`). L'effet « tout le site » vient donc d'un **remplacement dans tout le code**, que j'ai fait par script ; la vidéo ne prétend pas que Claude Code l'ait fait (c'est Hari qui le dit, phrase 16).
- Accueil, article, comparatif, page de vente (maquette) et formulaire newsletter changent ; la page contact change à peine (peu de couleur). Aucune promesse de qualité visuelle (goût).

## Limites (dites à Hari)
- **0 €** = mise en ligne / hébergement. Nom de domaine et abonnement Claude **ne sont pas gratuits** : affichés à l'écran. Offre GitHub non vérifiée ; l'offre Cloudflare est celle de la doc du 27/11/2026 (peut changer).
- **Comparaison avec les solutions classiques** : la vidéo ne dit rien de précis sur Wix, WordPress ou les outils avec IA ; elle les nomme à gauche, et dit à droite ce que Hari n'a pas à faire. Aucun test, aucun prix, aucune donnée sur ces outils.
- Pas de donnée d'audience, de vitesse ou de gain de temps ; aucun prix autre que « 0 € ».
- « Sans code », « rien à ouvrir ni à manipuler », « meilleurs, simples, fiables, efficaces » et « le système IA » sont des paroles de Hari, non prouvées ici.
- « Réflexe IA » : la voix prononce « Reflex » à la française (« réflexe ») ; la transcription du mixage l'a bien comprise « Reflex IA ».
- Durée : 82,2 s, sous le plafond de 90 s ; durées de maintien (« hold ») dans `story.json` pour laisser défiler chaque page.
- Son non écouté par moi ; rendu non vu sur téléphone (vérifié par planches de contact et images isolées).
- La fin « Commente site » **remplace** le « Abonne-toi pour plus d'astuces IA… » des reels précédents (hypothèse retenue : décision non tranchée explicitement par Hari).
- Captures : article et comparatif coupés à leurs 4 200 / 4 800 premiers pixels de hauteur CSS, rubrique à 3 200 (poids).

## Contrôles passés
`qa.cjs` vert (111 instants : nombres autorisés `0` et `132`, zones sûres, texte déclaré, CTA « Commente ») · chevauchements : 0 sur 822 instants · ffprobe 1080×1920 / 30 i/s / 82,2 s · −14,1 LUFS · freezedetect (n=0,0008, d=1,2 s) : 0 · transcription du mixage final comparée par mots : **0,982**.

## Pipeline (depuis ce dossier, `GOOGLE_API_KEY` en variable d'environnement, jamais affichée)
`python3 -I tts.py $W` → `python3 -I plan.py` → `node events.cjs` → `node qa.cjs` → `node synth.cjs $W` → `node render.cjs --out out/reel-muet.mp4 --frames $W/frames --workers 4` → `python3 -I mix.py $W out/reel-muet.mp4 out/reel-mon-site-0-euro.mp4`
Captures : `assets/charte-pc/` (3 chartes × accueil, article, comparatif, page de vente, newsletter ; + rubrique en charte actuelle). Couverture : `cover.html` → `node cover.cjs`.
`story.json` accepte un champ `hold` (durée mini d'une phrase à l'image) lu par `plan.py`.

# SCRIPT — Reel « Mon site tourne à 0 € » (v2) — GitHub + Cloudflare + Astro
Skill : reel-histoire (appmee, branche `claude/skill-reel-histoire`). Source : le dépôt Reflex IA lui-même + ce que Hari dit. Aucune source tierce.
Fichier : `out/reel-mon-site-0-euro.mp4` (non versionné) · 1080×1920 · 30 i/s · **48,8 s** · −14,2 LUFS (crête −1,3 dBFS) · aucune image figée plus de 1,2 s · aucun texte qui en chevauche un autre (contrôlé toutes les 0,1 s).
Voix : Gemini TTS `gemini-3.8-flash-lite-tts`, voix Charon, **12 phrases facturées** (cache `audio/voice-raw/`). Texte validé par Hari le 27/11/2026 (« Oui c'est bon »).

## Texte lu (mot pour mot)
1. Voilà mon site. Sa mise en ligne me coûte zéro euro.
2. Trois outils suffisent : GitHub, Cloudflare et Astro.
3. GitHub garde le site.
4. Cloudflare le met en ligne, tout seul.
5. Astro fabrique toutes les pages à partir de mes articles.
6. Une page d'accueil, des articles, des comparatifs.
7. Une page de vente, en maquette : le paiement n'est pas branché.
8. Et le formulaire de la newsletter.
9. Je change la charte graphique une seule fois.
10. Toutes les pages suivent : accueil, articles, formulaire, page de vente.
11. Et je n'ai pas tapé une ligne de code : Claude Code l'écrit.
12. Commente « site », et je t'envoie le système IA pour le répliquer à ta sauce.

Écran seulement (non lu) : « hors nom de domaine et abonnement Claude » · « 132 articles dans le dépôt » · « démo « océan » / « forêt » : build de démonstration » · « 0 ligne de code tapée ».

## Mise en scène (retours de Hari appliqués)
- Ouverture : **le vrai site** (accueil, version ordinateur) avec **zoom avant fort** sur le titre, puis dézoom ; « REFLEX·IA » **en haut, au milieu**, sur toute la vidéo.
- Pages réelles en version ordinateur, pleine page, dans une fenêtre quasi pleine hauteur (≈ 960 × 1 180 px) ; **caméra façon Prezi** sur une toile (zoom, dézoom, glissement d'une page à l'autre).
- **Aucun texte au-dessus d'un autre** : étiquette unique dans la bande du haut (l'ancienne sort par le haut avant que la suivante monte du bas) ; scènes enchaînées par **poussée verticale** (l'une monte, l'autre descend) ; règle vérifiée par `qa.cjs`.
- Pas de légende karaoké : une étiquette courte par phrase.

## Sources et statuts
| Élément | Statut | Source |
|---|---|---|
| Site statique Astro ; code sur GitHub ; mise en ligne automatique sur Cloudflare Pages à chaque push sur `main` | **établi** | `package.json` (`astro ^4.16`), `astro.config.mjs` (`output: 'static'`), `.claude/CLAUDE.md` (« push sur main = déploiement automatique ») |
| Formulaire newsletter = fonction Cloudflare → MailerLite | établi (montré, non détaillé) | `functions/api/subscribe.js`, `NewsletterPopup.astro` |
| « 132 articles » | **mesuré** 27/11/2026 | 132 fichiers dans `src/content/blog` |
| Page de vente = **maquette** | établi | `/systemes/` : « Maquette. Prix, vidéos et paiement simulés. », `CartDrawer` : « le paiement n'est pas encore branché » ; page `noindex` |
| « La mise en ligne me coûte zéro euro » | **dit par Hari** ; **Cloudflare Pages vérifié** dans la documentation Cloudflare (27/11/2026) : offre gratuite, 500 mises en ligne par mois, 20 000 fichiers par site (ce site : 229 fichiers au build local), requêtes de pages statiques gratuites et illimitées, fonctions (le formulaire) sur le quota gratuit des Workers (100 000 requêtes par jour) ; **offre gratuite de GitHub : non vérifiée ici** | doc Cloudflare + Hari |
| « Je n'ai pas tapé une ligne de code ; Claude Code l'écrit » | **dit par Hari**, aucune preuve dans le dépôt | Hari |
| « Une charte, une seule fois ; toutes les pages suivent » | **rendu réel**, mais obtenu par un script (voir ci-dessous), pas par Claude Code | build de démonstration |
| « Le système IA que j'envoie » | **promesse de Hari** ; je ne sais pas quel fichier c'est (skill, playbook, dossier) ; non nommé dans la vidéo | Hari |

## La preuve « une charte, tout le site » : ce qu'elle montre et ne montre pas
- Copie du site (`git archive HEAD`), **une seule table de correspondance de 11 couleurs** appliquée à 15 fichiers (couleurs et ombres teintées), build Astro, captures Playwright en 1 280 px de large. Deux chartes de démonstration (« océan », « forêt ») + la charte actuelle ; **rien n'est publié**.
- Sur les **seules variables globales** de `global.css`, très peu de chose bougeait : de nombreuses couleurs sont écrites en dur dans les pages (ex. `index.astro`). L'effet « tout le site » vient donc d'un **remplacement dans tout le code**, que j'ai fait par script ; la vidéo ne prétend pas que Claude Code l'ait fait (c'est Hari qui le dit, phrase 11).
- Accueil, article, comparatif, page de vente (maquette) et formulaire newsletter changent ; la page contact change à peine (peu de couleur). Aucune promesse de qualité visuelle (goût).

## Limites (dites à Hari)
- **0 €** = mise en ligne / hébergement. Nom de domaine et abonnement Claude **ne sont pas gratuits** : affichés à l'écran. Offre GitHub non vérifiée ; l'offre Cloudflare est celle de la doc du 27/11/2026 (peut changer).
- Pas de donnée d'audience, de vitesse ou de gain de temps ; aucun prix autre que « 0 € ».
- « Sans code » et « le système IA » sont des paroles de Hari, non prouvées ici.
- Phrase 11 : la transcription du mixage final a compris « Claude Code **l'a** écrit » (au lieu de « l'écrit ») : écoute à faire ; la phrase isolée avait été transcrite « l'écrit ».
- Phrase 12 : « site » est homophone de « cite » (la transcription isolée a donné « cite », le mixage final « SITE ») : c'est la prononciation attendue.
- Son non écouté par moi ; rendu non vu sur téléphone (vérifié par planches de contact et images isolées).
- La fin « Commente site » **remplace** le « Abonne-toi pour plus d'astuces IA… » des reels précédents (hypothèse retenue : décision non tranchée explicitement par Hari).
- Captures : article et comparatif coupés à leurs 4 200 / 4 800 premiers pixels de hauteur CSS (poids).

## Contrôles passés
`qa.cjs` vert (76 instants : nombres autorisés `0` et `132`, zones sûres, texte déclaré, CTA « Commente ») · chevauchements : 0 sur 488 instants · ffprobe 1080×1920 / 30 i/s / 48,77 s · −14,2 LUFS · freezedetect (n=0,0008, d=1,2 s) : 0 · transcription du mixage final comparée par mots : **0,982**.

## Pipeline (depuis ce dossier, `GOOGLE_API_KEY` en variable d'environnement, jamais affichée)
`python3 -I tts.py $W` → `python3 -I plan.py` → `node events.cjs` → `node qa.cjs` → `node synth.cjs $W` → `node render.cjs --out out/reel-muet.mp4 --frames $W/frames --workers 4` → `python3 -I mix.py $W out/reel-muet.mp4 out/reel-mon-site-0-euro.mp4`
Captures : `assets/charte-pc/` (3 chartes × accueil, article, comparatif, page de vente, newsletter). Couverture : `cover.html` → `node cover.cjs`.

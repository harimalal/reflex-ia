> Point d'entrée et aiguillage : `SKILL_CARROUSEL_REFLEXIA.md` (à charger en premier pour tout carrousel Reflex IA).
# SKILL — Carrousel Reflex IA « Système IA » (cas d'usage : schéma de flux + prompt à copier-coller)

**Statut : modèle validé par Hari le 18/11/2026** (« je valide fort »), à partir du cas « Réunions ». Source du gabarit : `CONTENT_FACTORY/systeme-ia/gabarit-systeme-ia.py` (cas modèle `CONTENT/2026-11-18_systeme-agentique-reunions/`).

## Quand l'utiliser
- Un post / carrousel LinkedIn ou X qui présente **un système IA pour un métier ou un objectif** (contenu LinkedIn, veille concurrents, prospection, réunions, …) : entrées → Claude Code et agents → sorties, avec décisions et boucles, puis le prompt à copier-coller.
- Le **second type de carrousel Reflex IA, les cas d'usage « agents »** (agence immobilière, boutique Shopify, freelance : bénéfice, organisation, entrées, agents, sorties) : on le refait avec ce modèle en priorité.
- **Pas pour la comparaison d'outils** (ex. « Claude Code vs Hermes Agent ») : ce type reste sur le skill d'origine `SKILL_CAROUSEL_FACTORY_V3.md` (images IA 3D, inchangé).
- Les skills `SKILL_CAROUSEL_FACTORY_V3.md` (3D partout) et `SKILL_CAROUSEL_FACTORY_V3_PLAT.md` (plat / hybride, images IA) restent pour les carrousels illustrés par IA.

## Format : 4 slides 4:5 (2160×2700), HTML/SVG, 0 crédit d'image — format retenu le 18/11/2026
| # | Slide | Contenu |
|---|---|---|
| 1 | Schéma | puce « SYSTÈME IA » (sticker, haut gauche), badge REFLEX•IA centré, titre du cas en badge blanc, sous-titre au feutre, pastilles ✔/✘, schéma, légende, badges ICP |
| 2 | Le détail de chaque section | **une seule slide, 4 encarts empilés** (un par groupe, couleur du groupe à 13 %, titre sur le bord haut) : données d'entrée et outils · agents (nom + modèle + rôle) · processus (étapes numérotées + AUTO/VOUS/DÉCISION/BOUCLE) · livrables et où les trouver. Même niveau de détail que les anciennes pages, textes en 14,5 à 17 px (espace 1080×1350), une phrase courte par ligne, 2 colonnes |
| 3 | Un seul prompt | **tout le prompt Claude Code sur une seule slide**, version compacte mais complète (outils, bases Notion, harnais, sous-agents, orchestration, test), fenêtre type terminal, texte auto-ajusté (22 px) |
| 4 | CTA premium (dernière) | fond bleu nuit, « Recevez le système IA complet, en un commentaire », maquette de champ de commentaire avec le **mot-clé**, flèche, « Je vous envoie, en message » + 3 coches, pastille jaune `reflex-ia.com`. **Pas de sticker scotché** |
**PDF = ces 4 slides + une 5e page « texte du post » en image** (règle du 18/11, cas Réclamations ; texte long autorisé, taille auto-ajustée). Les cas précédents (Compta, Onboarding, Réunions) n'ont pas cette 5e page. Le **texte du post** (description + 5 hashtags) est un fichier séparé à coller dans le post (`texte-du-post.md`) : un PDF ne peut pas le charger. Le prompt **détaillé en 3 parties** (`prompt-claude-code.md`) sert de livrable envoyé à ceux qui commentent le mot-clé. Mot-clé : `CTA_KW` (défaut « SYSTÈME IA » ; pour un outil d'auto-réponse, préférer un mot unique sans accent).
Anciens formats (9 pages avec pages de détail et prompt en 3 slides) rangés dans `ancienne-version-*/` des dossiers de cas.

## Style validé (schéma, page 1)
1. **Fond de slide clair** (`SCHEMA_BG=light`, quasi blanc bleuté) ; variantes `sky` (dégradé bleu pâle) et `white`.
2. **Traits fins** : flèches 1,5 px à 65 % d'opacité, losanges 1,5 px, cartes sans ombre.
3. **Une couleur distincte par section** (jamais deux sections de la même couleur) : bleu, rose, turquoise, violet, vert ; le fond de chaque section = sa couleur à 13 % sur blanc (`color-mix`), les cartes de la section reprennent sa couleur.
4. **Titres de section centrés** sur le bord haut de leur bande (sans numéro). **Rôle de chaque groupe de sections à gauche : une accolade fine (violet foncé) à la hauteur des sections concernées + le rôle écrit au feutre** (même police que le sous-titre, pivoté de 90°, jamais en `writing-mode` vertical : l'apostrophe y devient un tiret) : « Données d'entrée », « Système agent IA », « Livrables en sortie ». Les bandeaux pleins bleu nuit ont été jugés moches (v10) et abandonnés, bien espacés (≥ 45 px entre sections). **Chaque section est numérotée dans une pastille ronde de sa couleur, coin haut gauche** (1, 2, 3…, la dernière section SORTIES incluse).
5. **Sans contour** : sections sans trait (`OUTLINE=0`) et cartes sans trait dans les sections (`CARDLINE=0`, blanc sur fond teinté, ombre très légère). Les cartes hors sections (ex. boucle du bas) gardent un trait fin pour rester visibles.
6. **Pas de grand trait vertical violet** : le harnais est rappelé dans la légende (« ■ harnais : lu par tous les agents »).
7. **Textes légers** : titres de cartes en gras moyen (600), sous-textes gris clair, pastilles de modèle petites.
8. **Sous-titre manuscrit au feutre** : police Kalam gras (`MFONT=kalam`, licence OFL, fichier `fonts/`), **ligne droite**, surligneur jaune **fin** (13 px) derrière. Alternatives écartées : Permanent Marker (tout en capitales, trop lourd), Gochi Hand.
9bis. **Noms des agents IA écrits dans la couleur foncée de leur section** (ex. `color-mix(in srgb, couleur 58%, #0B1433)`), sur le schéma comme sur la slide de détail ; données, outils et actions humaines restent en bleu nuit. Permet de repérer d'un coup d'œil ce qui est fait par un agent (règle ajoutée le 18/11, cas Compta).
9. **Pas de robots ni de mascottes** pour représenter l'IA ; logos réels (Gmail, Notion, Google Agenda, Claude) ; icônes SVG simples dessinées à la main (globe, lien, personne, document).
10. Slides 2 à 4 : même esprit (cartes blanches sans contour sur fond teinté, textes en gras moyen, sous-titre au feutre) ; fonds : schéma et détail **clair**, prompt **lavande**, CTA **bleu nuit** (couleurs Reflex IA). *Mise en page des slides 2 à 4 faite le 18/11 sur le cas Réunions, à confirmer par Hari.*

## Variété de structure : obligatoire
Chaque nouveau cas doit avoir **une structure de schéma différente des cas déjà faits** (pas seulement un autre texte) et **une douleur qui parle** à l'ICP. Structures déjà utilisées : flux vertical + pipeline (contenu LinkedIn, veille) · variante horizontale avec mémoire partagée (veille) · branches chaud / tiède / froid (prospection) · bandes dans le temps avant / pendant / après / suivi (réunions) · **deux flux parallèles qui convergent + table de rapprochement + 3 traitements selon le statut** (compta) · **parcours jalonné J0, J+1, J+3, J+5 avec cycle d'attente du client (relance → réponse → contrôle)** (onboarding client) · **routage en 3 couloirs verticaux selon la gravité, contrôle « dans le barème ? » et sortie hors barème vers le propriétaire** (réclamations clients) · **entonnoir : sections de largeur décroissante, deux décisions, couloir latéral des écartés (refus en brouillon à valider) et garde-fous RGPD** (tri des candidats). Pistes non encore utilisées : entonnoir de sélection (tri de candidatures, avec garde-fous RGPD et décision humaine), hub autour de Claude Code (support client), cycle en boucle (relances de factures), schéma horizontal en couloirs (qui fait quoi).

## Logique du schéma : à adapter au sujet (ne pas copier le cas précédent)
- **Contenu LinkedIn / veille** : flux vertical entrées → pipeline (base Notion) → agents → pack livré + boucle hebdo (cas dans `CONTENT/2026-11-17_systeme-agentique-consultant/` et `…-veille-concurrents/`, dont une **variante horizontale** avec mémoire partagée au centre : `build-horizontal.py`).
- **Prospection** : traitement lead par lead, **branches chaud / tiède / froid**, relances, retour du lead (`CONTENT/2026-11-18_systeme-agentique-prospection/`).
- **Réunions** : **bandes dans le temps** (Avant / Pendant / Après / Suivi), boucle des actions en retard (`CONTENT/2026-11-18_systeme-agentique-reunions/`).
- Toujours montrer : **entrées → Claude Code (chef d'orchestre) + agents → sorties**, **qui alimente quoi** (mémoire partagée, harnais), **décisions** (losanges) et **boucles** (correction 2 tours max ; apprentissage), et **ce qui est livré et où** (Notion, Gmail brouillon, Agenda).

## Règles de contenu (STRICT)
- Angle : « un prompt `fais-moi un post, agis comme un expert` n'est pas un système » → voici le vrai système (entrées, outils, agents, processus, livrables, boucle).
- Scénario **illustratif non testé**, outils cités à titre d'exemple, **aucun chiffre de gain** inventé.
- **Humain en validation** : rien n'est envoyé ni publié sans l'utilisateur ; Gmail = brouillons uniquement ; relances = brouillons.
- **Outils gratuits** si possible et **MCP disponibles dans Claude Code** : Notion (`claude mcp add --transport http notion https://mcp.notion.com/mcp`, puis `/mcp`), Gmail et Google Agenda via les connecteurs claude.ai (bugs signalés : Gmail parfois absent de `/mcp`, prévoir le cas), recherche et lecture web intégrées. Claude Code lui-même n'est pas gratuit (abonnement ou API) : le dire.
- Sous-agents : fichiers `.claude/agents/`, champs `name`, `description`, `tools`, `model` (haiku / sonnet / opus selon la difficulté). Un modèle adapté par agent.
- Réseaux sociaux : lecture automatique souvent bloquée → l'utilisateur dépose les liens ou textes. Données de personnes (prospects, réunions) : RGPD et consentement à encadrer par l'utilisateur.
- Prompt à copier-coller **détaillé en 3 parties** : (1) outils, Notion, harnais ; (2) agents ; (3) orchestration, boucle, test à blanc. Il pose des questions avant d'écrire, teste les connexions, vérifie qu'aucun agent ne peut envoyer.
- Texte du post : 5 hashtags, une phrase d'objectif, appel « Commentez SYSTÈME IA » (le tuto détaillé reste **à écrire**).

## Fabrication
```
cd CONTENT_FACTORY/systeme-ia        # ou copier le dossier dans CONTENT/<date>_systeme-agentique-<cas>/
python3 gabarit-systeme-ia.py          # génère schema-v3.html, info-detail.html, prompt-unique.html, cta.html, prompt-claude-code.md (3 parties), prompt-compact.md, texte-du-post.md (les anciennes pages info-*.html et prompt-v3-*.html sont générées mais ne sont plus publiées)
NODE_PATH=$(npm root -g) node render.cjs "$PWD/schema-v3.html" schema.png   # rendu Playwright 2160×2700 (à répéter pour chaque page)
```
Variables : `SCHEMA_BG=light|sky|white|peach|mint|rose|lav|sand|night` · `OUTLINE=0|1` · `CARDLINE=0|1` · `MARKER=1|0` · `MFONT=kalam|gochi|pm` · `MSIZE=52`.
**Pour un nouveau cas** : copier le gabarit, puis remplacer uniquement les zones propres au sujet : `ICPS`, titre et pastilles ✔/✘, **le bloc du schéma** (entre `CTR = …` et `legend_html`), `PART1-3` (prompt détaillé), `PROMPT_ALL` (prompt compact de la slide 3), les encarts `e1` à `e4` (slide de détail), le texte du CTA, `CAPTION` et `HASH`. Les logos sont lus dans `logos/` (ajouter les PNG nécessaires, 256 px de préférence).
Assemblage : JPEG q95 (`hires/`), PNG 1080×1350 (`instagram/`), PDF de 4 pages (Pillow, 200 dpi) : schema-v3, info-detail, prompt-unique, cta. Ne jamais supprimer l'ancienne version : la ranger dans `ancienne-version-<n>/`.

## Contrôle visuel avant livraison (regarder chaque page, pas seulement la planche)
Slide de détail : aucun texte coupé dans les encarts (une ligne par description), sous-titre qui ne touche pas le premier encart · slide prompt : texte entier visible dans le terminal · slide CTA : mot-clé lisible, blocs bien répartis · texte qui déborde d'une carte ou d'un badge · flèches qui traversent un titre de section · titres de section non centrés · deux sections de même couleur · logo masqué · accents et apostrophes · page de texte du post qui déborde · hashtags sur une seule ligne · carte « Règles » ou « Vous regardez » coupée.

## Livraison et cockpit
Dossier dans `CONTENT/`, README (logique, pages, points à vérifier), ligne dans `AUTOMATION/production_log.md`, livrable dans le cockpit (`deliverables`), commit sur la branche du carrousel. Envoyer à Hari : planche des 9 pages, schéma en grand, PDF complet et PDF 8 pages. Signaler : prompt non testé, connecteurs à vérifier, hypothèses, ce qui n'est pas fait.

## Cas réalisés avec ce modèle ou ses versions précédentes
Contenu LinkedIn (consultant) · Veille concurrentielle (+ variante horizontale) · Prospection · Réunions (**référence validée**) · Compta (flux qui convergent, noms d'agents en couleur foncée, 4 slides) · Onboarding client (parcours jalonné et cycle d'attente, 4 slides) · Réclamations clients (3 couloirs de gravité, texte du post en 5e page du PDF) · Tri des candidats (entonnoir, humain à la sortie). Les trois premiers (LinkedIn, veille, prospection) n'ont pas encore le format 4 slides ni l'harmonisation du 18/11 (fond clair, sections sans contour, sous-titre au feutre) : à faire sur demande.

## Texte du post et base Notion (règle du 18/11)
- **Règle du 18/11 (retour de Hari, cas Tri des candidats), à appliquer aux nouveaux cas** : le texte du post ouvre par une **demande minimale ou standard, correcte** (pas un prompt « simple et bête »), qui reste un prompt **à relancer à la main pour chaque traitement** ; puis le contraste : « un système traite toute la pile d'un coup, avec le même processus du premier au dernier, et rend un **dashboard Notion** (chiffres, liste classée, liste à traiter pour l'utilisateur) ». Les cas faits avant (Réclamations, Compta, Onboarding, Réunions…) gardent l'ancienne ouverture (consigne vague) tant qu'on ne les refait pas.
- Le texte du post est écrit **avec** le carrousel (`texte-du-post.md`). Ancien schéma d'ouverture : **consigne vague entre guillemets** (ex. « Range mes factures… »), puis « Ça, c'est un prompt / une requête. Ce n'est pas un système. », puis la liste → entrées, outils, N agents, décisions, livrables, boucle → objectif → renvoi au carrousel → CTA « Commentez « SYSTÈME IA » ».
- Ce texte est **laissé dans le PDF sous forme d'image** (dernière page) et **recopié tel quel** dans la base Notion « Systèmes IA — 50 carrousels Reflex IA » (colonnes `Texte du post` et `Hashtags`). Jamais de texte inventé à part : les colonnes « Accroche prévue (brouillon) » et « Hashtags prévus (brouillon) » restent indicatives.
- À chaque carrousel terminé : `Création` = Créé, `Lien PDF` renseigné, `Publié` coché à la main par Hari.

- **Slide « dashboard Notion »** (cas qui produisent un résultat chiffré, dès le 18/11) : une slide qui montre le dashboard que Notion affichera (chiffres de l'entonnoir, liste classée, liste « à traiter par vous »), placée **avant le prompt** ; chiffres et références **fictifs et signalés** (« exemple fictif »). PDF du cas Tri des candidats : 6 pages (schéma, détail, dashboard, prompt, CTA, texte du post).

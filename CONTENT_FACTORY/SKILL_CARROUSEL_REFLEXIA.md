# SKILL_CARROUSEL_REFLEXIA.md — Point d'entrée unique : générer un carrousel Reflex IA

**Charger ce fichier en premier**, avant tout carrousel Reflex IA. Il dit quel skill de rendu utiliser, ce qui est commun à tous, et dans quel ordre travailler. Les skills détaillés restent dans leurs fichiers ; ce fichier ne les remplace pas.
Mis en ordre le 2026-11-18 (après 4 familles de carrousels produites en 4 mois). Registre cockpit : skill `reflexia-carrousel` (ce fichier) et un skill par famille (voir §5).

## 1. Quel skill pour quel carrousel ? (étape 0, obligatoire)

| # | Famille | Quand | Skill de rendu | Moteur | Sortie | Coût image |
|---|---|---|---|---|---|---|
| **A** | **Carrousel d'article / de fiche de test**, texte garanti | carrousel tiré d'un article, d'un comparatif ou d'une fiche de test (août à octobre 2026) | `SKILL_CAROUSEL_FACTORY_V2.md` (fiche de faits, position, registre, 12 types de slides) + `SKILL_POST_CARROUSEL.md` (gabarit) + `SKILL_DIRECTION_ARTISTIQUE.md` (brief créatif) | `carrousel/template.html`, `scripts/render-carousel.mjs` | 1080×1350, 4 déclinaisons | images sans texte |
| **B** | **Comparatif d'outils, classement, podium** (« X vs Y », top 5) illustrés par IA en 3D | l'impact visuel prime ; **l'original reste la référence** | `SKILL_CAROUSEL_FACTORY_V3.md` (**inchangé**, ne pas le modifier) | connecteur ElevenLabs `creative_*` + `scripts/carousel-compose.py` (logos réels) | slides entières IA, 1080×1350 | ≈ 0,05 € / slide |
| **C** | **Cas d'usage agents illustrés par IA** (ICP, douleur, bénéfice, entrées, agents, sorties) en plat ou hybride | cas déjà faits : agence immobilière, boutique Shopify, freelance. **Pour tout nouveau cas d'usage, préférer D** | `SKILL_CAROUSEL_FACTORY_V3_PLAT.md` | API Google (Nano Banana 2.1, `scripts/carousel-generate-google.py`) + `scripts/carousel-compose.py` | 2160×2700 | ≈ 0,06 € / slide |
| **D** | **Système IA** : schéma de flux + détail + **slide de l'output visuel** (ce que l'utilisateur voit et pilote : Notion, Slack, dossier, document, Gmail…) + prompt à copier-coller + CTA + texte du post en page 6 | tout post « voici le vrai système IA pour un métier / un objectif » | `SKILL_CAROUSEL_SYSTEME_IA.md` + gabarit `CONTENT_FACTORY/systeme-ia/` | HTML/SVG + Playwright | 4 slides 2160×2700, PDF | **0** |

Règles d'aiguillage :
- « Comparaison d'outils » → **B**, jamais D.
- « Cas d'usage / système IA pour un métier » → **D** (modèle validé le 18/11 par Hari). C ne sert que si on veut explicitement des illustrations IA.
- Carrousel adossé à un article du blog → **A**.
- En cas de doute entre deux familles : poser une seule question à Hari.
- Les familles ne se mélangent pas dans un même carrousel (un seul style de rendu par carrousel).

## 2. Socle commun (toutes familles)
1. **Voix et écriture** : `SKILL_VOIX_REFLEXIA.md` pour tout texte (et `SKILL_STYLE_ECRITURE.md`).
2. **Marque** : pastille blanche « REFLEX•IA » avec point rouge, jaune de surlignage `#FFD93B`, domaine **`reflex-ia.com`** (le V2 écrit `reflexi-ai.com` : faux, ne pas le reprendre), CTA final. Mot-clé de commentaire pour recevoir le système : « SYSTÈME IA » (famille D).
3. **Vérité** : aucune donnée inventée, pas de chiffre de gain sans source ; scénario illustratif = « non testé » ; outils cités = « à titre d'exemple » ; humain en validation (rien n'est envoyé ni publié sans l'utilisateur).
4. **Bloc STRICT** (familles B, C) : pas de plantes, tasses, carnets, personnes, emoji ; texte exact avec accents ; pas de logo dessiné par l'IA (emplacements magenta + vrais logos collés).
5. **Pas de robots ni de mascottes** pour représenter l'IA (retour de Hari, 17/11).
6. **Registre** : `CONTENT_FACTORY/carrousel/registre.json` (archétype, dominante, séquence) : ne pas reprendre les mêmes que les 3 derniers ; famille D : **structure de schéma différente** à chaque cas (voir `SKILL_CAROUSEL_SYSTEME_IA.md`, « Variété de structure »).
7. **Dépenses et journal** : `carrousel/depenses-images.json`, `carrousel/LOG_CARROUSELS_IA.md`, `AUTOMATION/production_log.md` après chaque carrousel.
8. **Rangement** : dossier `CONTENT/AAAA-MM-JJ_<famille>-<sujet>/` avec `README.md` (logique, pages, coût, points à vérifier) ; anciennes versions dans `ancienne-version-*/` (**jamais supprimées**).
9. **Contrôle visuel** : regarder chaque slide (pas seulement la planche) : texte coupé ou débordant, logo masqué, accents, doublons, cohérence du numéro.
10. **LinkedIn** : le **PDF** est le document chargé ; le **texte du post** (description + 5 hashtags) est un fichier à part (`texte-du-post.md`), il se colle dans le post.
11. **Honnêteté de fin** : dire ce qui n'est pas testé, ce qui reste à valider, ce qui n'est pas fait.

## 3. Chaîne de travail (6 étapes)
1. **Cadrer** : sujet, ICP, douleur, objectif, public (fiche d'atomes + position pour A, B ; définition du cas pour C, D).
2. **Choisir la famille** (§1) et charger son skill.
3. **Produire** selon le skill (génération IA, ou HTML/SVG).
4. **Contrôler** (§2, point 9) et corriger slide par slide ; ne régénérer que la slide défectueuse.
5. **Livrer** : dossier, README, PDF, texte du post ; envoyer à Hari la planche, le schéma ou la slide clé et le PDF.
6. **Enregistrer** : registre, dépenses, log, **cockpit** (livrable dans `deliverables`, skill à jour dans `skills`), commit sur la branche de travail. Pas de PR sans demande.

## 4. Décisions de Hari à connaître
- 17/11 : la 3D partout a « 10 fois plus d'impact » mais « trop de 3D » → 3D réservée aux logos, icônes, badges ; le plat est « 5 fois mieux » ; le « juste milieu » (dégradés + icônes 3D mates) est « average », abandonné. Skill 3D d'origine **conservé tel quel**.
- 18/11 : modèle **Système IA** validé (« je valide fort ») : fond clair, sections numérotées de couleurs distinctes sans contour, titres centrés, traits fins, sous-titre au feutre droit avec surligneur fin, accolades pour les rôles, noms d'agents en couleur foncée de leur section ; format 4 slides ; CTA premium en dernière slide (pas de sticker).
- Tout nouveau cas d'usage doit **adresser une douleur qui parle** à l'ICP.

## 5. Les skills et leur registre cockpit (`skills`)
| Fichier | Id cockpit | Statut | Rôle |
|---|---|---|---|
| `SKILL_CARROUSEL_REFLEXIA.md` (ce fichier) | `reflexia-carrousel` | brouillon | aiguillage et socle commun |
| `SKILL_CAROUSEL_FACTORY_V2.md` + `SKILL_POST_CARROUSEL.md` + `SKILL_DIRECTION_ARTISTIQUE.md` | `reflexia-carrousel-article-html` | brouillon | famille A (historique ; V2 remplacé par V3 pour l'image et le rendu) |
| `SKILL_CAROUSEL_FACTORY_V3.md` | `reflexia-carrousel-3d` | brouillon | famille B (original, inchangé) |
| `SKILL_CAROUSEL_FACTORY_V3_PLAT.md` | `reflexia-carrousel-plat` | brouillon | famille C |
| `SKILL_CAROUSEL_SYSTEME_IA.md` + `systeme-ia/` | `reflexia-carrousel-systeme-ia` | **validé** | famille D |
| `SKILL_CONTENT_FACTORY.md` | (non enregistré) | — | orchestration des posts réseaux (LinkedIn, X, carrousel) |
Les **autres clients** (EndoReconversion, Les Confits) ont leur propre skill `contenu-carrousel` dans le dépôt `appmee.` : ne pas le mélanger avec celui-ci.

## 6. Carrousels existants par famille
- **A** : make-vs-n8n (08-07), code IA Cursor/Windsurf/Copilot (08-12), Opus Clip/Quso/Munch (08-16), bases de données (09-18), Descript vs Riverside vs Podcastle (09-24), app builders (10-01), agents de code autonomes (10-02), Vapi (10-03), coût d'OpenClaw (10-23) ; versions IA : Opus Clip, pub IA (09-15), agents de code (10-02), GEO (10-04), avatars IA (10-05), agents autonomes OpenClaw/Hermes/Manus (10-23).
- **B** : Claude Code vs Hermes Agent (17/11).
- **C** : agence immobilière (v1 3D, v2 plat), boutique Shopify (plat 1K, juste milieu 2K), freelance (hybride, 3D d'origine).
- **D** : freelance (schéma métro), contenu LinkedIn, veille concurrentielle, prospection, réunions (**référence**), compta, onboarding client.

## 7. Points ouverts
- Domaine `reflexi-ai.com` encore présent dans le V2 et dans `CLAUDE.md` : à corriger par Hari.
- Cas D « contenu LinkedIn », « veille », « prospection » : refaire au format 4 slides et à l'harmonisation du 18/11 (sur demande).
- Tuto détaillé promis par le CTA (famille D) : à écrire.
- Les skills du cockpit sont en brouillon tant que Hari n'a pas validé leur processus (hors famille D).
- 18/11 : **famille D, nouvelle slide obligatoire « output visuel »** (3e page, avant le prompt) : montre ce que l'utilisateur voit vraiment à la fin du système et d'où il pilote (dashboard Notion, Slack, dossier, document, brouillons Gmail, ou plusieurs encarts), données fictives signalées. Texte du post : demande standard à la main vs système sur toute la pile (voir `SKILL_CAROUSEL_SYSTEME_IA.md`).

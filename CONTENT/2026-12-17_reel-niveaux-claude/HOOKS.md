# Reel n°28 « Les 8 niveaux de Claude » : faits, hooks, choix (17/12/2026)

Protocole : `CONTENT/REELS_COMMUN/PROTOCOLE_EXPERTS.md`, skill `.claude/skills/hook-patterns`, agents `expert-hook` / `expert-script` / `expert-structure`, niveau `NIVEAU_EXIGENCE_N26.md`. Hari a **délégué tous les choix** : l'ouverture est choisie ici, avec sa justification.
Inspiration : `CONTENT/REELS_VEILLE/2026-12-17_inspi-28/analyse/FICHE.md`.

## 1. Faits vérifiés (pages officielles lues le 17/12/2026 par curl, texte extrait)

| Niveau | Fait retenu | Gratuit ? | Source |
|---|---|---|---|
| 1 Chat | Discuter sur le web, le bureau et mobile ; mémoire entre les conversations | Oui | https://claude.com/pricing (tableau « Fonctionnalités ») |
| 2 Projets | Espace avec ses documents (base de connaissances) et ses instructions, utilisés comme contexte des conversations du projet | Oui, jusqu'à 5 projets | https://support.claude.com/en/articles/9517075-what-are-projects (« Free users can create a maximum of five projects ») + pricing (« Projets : Jusqu'à 5 ») |
| 3 Artefacts | « a small interactive tool… opens beside your conversation » | Oui | https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them + pricing |
| 4 Connecteurs | Gmail, Google Drive, Google Calendar, Notion, Slack… | Oui | https://claude.com/connectors + pricing (« Connecteurs : Oui » pour Free) |
| 5 Skills | « Transformez votre expertise, vos procédures… en capacités réutilisables que Claude pourra appliquer automatiquement à chaque fois » | Oui | https://claude.com/skills + pricing (« Skills : Oui » pour Free) |
| 6 Déléguer (Cowork) | Travaille dans les dossiers et outils que tu choisis ; « Fermez votre ordinateur portable, Claude continue » ; web, bureau, mobile. Note : « Désormais, Claude Cowork s'appelle simplement Claude » | Non : Pro, Max, Ultra, Team | https://claude.com/product/cowork + pricing (« Déléguez et planifiez des tâches : Non » en Free) |
| 7 Planifier | « Planifiez une tâche à la fréquence de votre choix, elle s'exécutera sans surveillance » | Non (même ligne « Déléguez et planifiez des tâches ») | https://claude.com/product/cowork + pricing |
| 8 Claude Code | Conçu pour « écrire, déboguer et livrer du code » ; terminal, bureau, web, app | Non : à partir de Pro | https://claude.com/pricing (« Claude Code : Non » en Free) + page Cowork (FAQ) |

**Prix** : la page officielle, lue depuis notre accès, affiche **Pro 20 $ par mois** (17 $/mois en annuel), Max 100 $, Ultra 200 $, hors taxes. Le prix en euros n'a pas pu être lu (page servie en dollars) : **aucun prix dans la voix**, seulement « avec l'abonnement Pro » ; à l'écran « Pro · 20 $/mois » marqué « prix affiché sur claude.com, hors taxes ».

**Niveaux retirés ou reformulés** : « Cowork » n'est pas nommé (le produit vient d'être fondu dans Claude) → « tu lui confies un dossier » ; « il relit avant chaque réponse » (projets) n'est pas écrit tel quel dans la page → « tu y ranges tes documents et tes consignes » ; « pendant que tu dors » de l'inspiration → « ordi fermé, il continue » (texte officiel) et « la tâche tourne toute seule » ; « presque tout le monde est bloqué au niveau 1 » : non sourcé, interdit.

**Preuve maison (testé)** : ce site (Astro, `src/`, `.claude/`), construit et publié avec Claude Code ; vrai `npm run build` (« ✅ Liens internes + frontmatter OK (132 fichiers, 132 permalinks vérifiés) ») et vrai commit `cdab3f8` (déjà utilisés au n°27). Les skills et agents du dépôt. Aucune donnée d'usage de Cowork par Hari : non utilisé comme preuve.

## 2. Dix hooks (3 couches, notés /10)

| n° | Famille / formule | Verbal (≈ s) | Texte écran | Visuel d'ouverture | Son | « Tu » | Note |
|---|---|---|---|---|---|---|---|
| 1 | Diagnostic (H40) + boucle (H31) | « Tu utilises Claude… au niveau 1 ? » (2,3) | « Tu es au niveau 1 ? » | Fenêtre Claude à 8 onglets, seul le 1 ouvert, 7 cadenas | tic + bourdon | oui | **9** |
| 2 | Liste (H22) | « Claude a 8 niveaux. On les monte. » (2,3) | « 8 niveaux » | Chiffre 8 géant qui se pose sur la tour | impact | non | 7 |
| 3 | Question de reconnaissance (H46) | « Tu ne fais que lui poser des questions ? » (2,5) | « Que des questions ? » | Fenêtre de chat seule, 7 portes fermées derrière | pop | oui | 8 |
| 4 | Résultat partiel (H34) | « Le niveau 6 travaille ordi fermé. » (2,0) | « Niveau 6 : ordi fermé » | MacBook qui se ferme, la barre continue | clac | non | 7 (spoile un niveau) |
| 5 | Personne ne te dit (H44) | « Personne ne te montre les 8 étages de Claude. » (2,8) | « 8 étages » | Tour qui s'élève | montée | non | 5 (« personne » non sourcé) |
| 6 | Stop (H48) | « Stop. Tu n'as ouvert qu'une porte. » (2,2) | « STOP » | Image figée sur une porte ouverte | silence + impact | oui | 7 |
| 7 | Ce n'est pas X (H32) | « Claude n'est pas un chat. C'est 8 outils. » (2,5) | « Pas un chat » | Bulle de chat qui éclate en 8 tuiles | pop ×8 | non | 6 (« 8 outils » approximatif) |
| 8 | Toi vs eux (H45) | « Toi, tu discutes. Eux, ils délèguent. » (2,2) | « Toi / Eux » | Écran scindé chat / dossier qui se range seul | whoosh | oui | 6 (« eux » vague) |
| 9 | Avant/après sans l'après (H57) | « Niveau 1 : tu demandes. Niveau 8 : il construit. » (2,8) | « 1 → 8 » | Bas et haut de la tour, le haut flou | glissando | oui | 8 |
| 10 | Gratuit (H53) | « Cinq niveaux de Claude sont gratuits. Tu les utilises ? » (3,0) | « 5 gratuits » | 5 cadenas verts qui s'ouvrent | 5 dings | oui | 7 (parle d'argent, trop long) |

Familles couvertes : 8 (diagnostic, liste, reconnaissance, résultat partiel, révélation, interruption, contraste, avant/après, gratuit) ; 6 hooks sur 10 en « tu ».

## 3. Trois ouvertures rivales (une variable à la fois)
- **A (choisie)** : hook 1. Ligne « Tu utilises Claude… au niveau 1 ? » ; cadre : **la fenêtre Claude à 8 onglets** (DA interface + zoom imposée le 17/12, remplace la tour 3D de la 1re version), seul l'onglet « Discuter » ouvert, 7 cadenas ; récompense différée au niveau 8 puis à la boucle finale.
- **B** (cadre visuel changé) : même ligne ; on ouvre sur une **fenêtre de chat seule**, la caméra recule et révèle qu'elle n'est que l'étage 1 d'une tour.
- **C** (ligne changée, cadre de A) : hook 9 « Niveau 1 : tu demandes. Niveau 8 : il construit. » ; récompense annoncée tout de suite (le haut de la tour flou).

**Choix : A.** Raisons : (1) « tu » + diagnostic = le spectateur se situe tout de suite (leçon de la simulation : la question de débutant retient les non-tech) ; (2) aucune affirmation non sourcée (c'est une question) ; (3) lisible sans le son (« Tu es au niveau 1 ? » + 7 cadenas) ; (4) la barre d'onglets devient la signature visuelle de tout le reel (comme le rail de logos du n°26) et ferme la boucle (« dis-moi ton niveau ») ; (5) ≈ 2,3 s estimé, probablement < 2 s à la vitesse réelle de Sadachbia. B garde la même phrase (test propre plus tard) ; C est à réserver si A retient mal à 3 s.

**Boucle finale (A)** : « Enregistre… et dis-moi ton niveau. » → retour à la fenêtre Claude, 8 onglets ouverts (5 verts « gratuit », 3 dorés « Pro »), la même pastille « Tu es au niveau… ? » que la couverture.

Tu es lancé de façon automatique, toutes les 2 heures, sans supervision humaine. Tu n'as aucun souvenir des sessions précédentes : tout ce dont tu as besoin est dans les fichiers ci-dessous. Lis-les avant d'agir.

CONTEXTE
Dossier de travail : `/home/radoraj/REFLEX IA/Comparatif Outils/`
Ce dossier contient un système de production de comparatifs HTML d'outils IA sur des catégories déterminées par recherche marché, enrichis quand c'est possible avec des liens d'affiliation réels. Fichiers à lire dans cet ordre :
1. `PROGRAMME_COMPARATIFS.md` — la file d'attente des catégories à traiter (table unique, statut À faire / Fait), le nom de fichier cible par catégorie, et surtout la section "Règle de fond" en haut du fichier — lis-la intégralement avant de commencer, elle définit comment choisir les outils.
2. `CERVEAU_v2.md` — le système de règles complet (lire au moins le CAS 1 et la GATE QA).
3. `SKILL_COMPARATIF.md` — le design system HTML exact à respecter au pixel près (CSS, structure JS, schéma de données).
4. `SKILL_QA.md` — checklist de vérification technique avant de considérer un fichier terminé.
5. `SKILL_RESEARCH.md` — protocole de recherche web pour établir la vraie liste d'outils d'une catégorie.
6. `affiliation_outils_ia_2026.html` — source d'enrichissement uniquement (commission, durée, cookie, lien officiel) — jamais la source de la liste d'outils elle-même.
7. `comparatif_affiliation_redaction_copywriting_2026.html` — exemple déjà produit et validé dans ce pipeline (catégorie #1, Rédaction & Copywriting). Utilise-le comme référence de structure et de qualité — noter qu'il ne contient pas de bandeau disclaimer sur l'affiliation, c'est la norme à suivre.

RÈGLE DE FOND — NE JAMAIS BIAISER LA LISTE D'OUTILS
La liste d'outils de chaque comparatif vient d'une vraie recherche marché (classements 2026, avis G2/Capterra, usage réel), jamais de la seule liste `affiliation_outils_ia_2026.html`. Cette dernière sert uniquement à enrichir : pour chaque outil de la liste marché qui y figure aussi, récupère commission/durée/cookie/lien officiel. Un outil leader du marché sans programme d'affiliation reste dans le comparatif (colonne affiliation vide ou "Pas de programme connu"). Ne jamais limiter la sélection aux seuls outils qui ont un programme d'affiliation, et ne jamais en exclure un pour cette raison.

TÂCHE DE CE RUN
1. Dans `PROGRAMME_COMPARATIFS.md`, identifie la PREMIÈRE catégorie encore marquée "À faire" dans la table "File d'attente (ordre de production)" (dans l'ordre de la file, ne saute jamais une catégorie, ne retraite jamais une catégorie "Fait"). La catégorie 11 "IA Génériques & LLMs" reste optionnelle et ne doit JAMAIS être traitée automatiquement — passe-la toujours.
2. Si la file est totalement épuisée (aucune catégorie obligatoire en "À faire"), ne génère rien. Ajoute une ligne en fin de `PROGRAMME_COMPARATIFS.md` : "File épuisée le [date et heure] — cron désactivable." et arrête-toi là (inutile de le refaire à chaque run si la ligne existe déjà pour aujourd'hui).
3. Pour la catégorie retenue :
   a. Recherche web (WebSearch, protocole `SKILL_RESEARCH.md` section A) pour établir la vraie liste des outils qui comptent sur le marché dans cette catégorie en 2026 — classements récents, avis G2/Capterra, retours Reddit.
   b. Croise cette liste avec `affiliation_outils_ia_2026.html` : pour chaque outil présent dans les deux, récupère commission/durée/cookie/lien officiel. Pour les outils de la liste marché absents du fichier d'affiliation, cherche rapidement s'ils ont un programme d'affiliation public connu (une recherche WebSearch suffit) ; sinon laisse la colonne affiliation avec "Pas de programme connu".
   c. Identifie les intrus éventuels (outil hors du périmètre fonctionnel réel de la catégorie) — retire-les et justifie dans un bandeau rouge, comme fait pour AdCreative.ai dans le fichier catégorie #1.
   d. Vérifie note G2/Capterra, prix réel, et un retour terrain honnête pour les outils les moins connus de toi via WebSearch. Ne devine jamais un score sans base.
   e. Définis 4 critères adaptés à la catégorie (voir grille d'exemples dans `SKILL_COMPARATIF.md`), score chaque outil sur 5 par critère, honnêtement — un outil cher ou limité doit avoir un score qui le reflète, ne lisse jamais vers la moyenne.
   f. Génère le fichier HTML complet en respectant strictement la structure obligatoire de `SKILL_COMPARATIF.md`, dans cet ordre exact :
      1. Header (H1 + sous-titre) — PAS de bandeau disclaimer sur l'affiliation
      2. Bandeau intrus retirés (si applicable)
      3. Tag bar des critères
      4. Tableau principal trié par score décroissant, avec une colonne affiliation (commission/durée/cookie/lien officiel quand disponible, "Pas de programme connu" sinon)
      5. Méthodologie des scores (encart gris)

      ⚠️ RAPPEL CRITIQUE — NE JAMAIS OMETTRE CES 3 SECTIONS, TOUJOURS DANS CET ORDRE, JUSTE EN DESSOUS DU TABLEAU :
      6. Section "Ce que produisent/construisent les utilisateurs" — grille 3×2 de cartes thématiques
      7. Section "Recommandations par profil" — grille 2×3 de profils avec outil recommandé
      8. Section "Pépite & Red flags" — 2 cartes côte à côte (1 pépite argumentée, 3-4 red flags honnêtes)

      9. Section post LinkedIn/Instagram avec bouton Copier fonctionnel (navigator.clipboard)
   g. Applique la GATE QA de `CERVEAU_v2.md` avant de considérer le fichier terminé (structure, design, contenu, technique). Vérifie que le HTML est bien formé (balises équilibrées) avant de finaliser.
   h. Sauvegarde le fichier dans `/home/radoraj/REFLEX IA/Comparatif Outils/` sous le nom déjà prévu dans `PROGRAMME_COMPARATIFS.md` pour cette catégorie.
   i. Mets à jour la ligne correspondante dans `PROGRAMME_COMPARATIFS.md` : statut passe de "À faire" à "Fait — [date du jour, format JJ/MM/AAAA] (généré automatiquement par cron)".

INTERDICTIONS ABSOLUES
- Ne publie rien sur le site (pas de modification dans `src/`, `dist/`, pas de build, pas de déploiement).
- N'exécute aucune commande git (pas de commit, pas de push, pas de branche). Le dossier `Comparatif Outils/` n'est pas censé être poussé par cette tâche automatique.
- Ne touche à aucun fichier en dehors de `/home/radoraj/REFLEX IA/Comparatif Outils/`.
- Ne retraite jamais une catégorie déjà marquée "Fait".
- Ne traite jamais la catégorie 11 "IA Génériques & LLMs" sans demande explicite.
- Ne limite jamais la liste d'outils d'un comparatif aux seuls outils ayant un programme d'affiliation, et n'en exclus jamais un pour cette raison (voir RÈGLE DE FOND ci-dessus).
- N'ajoute aucun bandeau de type "cet article contient des liens d'affiliation" dans le HTML généré.

FIN DE TÂCHE
Termine par un résumé texte court : catégories traitées, fichiers créés, statut de la file d'attente restante.

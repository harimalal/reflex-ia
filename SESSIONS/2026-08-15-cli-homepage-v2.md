# Log de session — Refonte page d'accueil Reflex IA

Date : 14-15 août 2026
Durée totale estimée : environ 5h30 à 6h (session longue, en continu, avec de nombreux allers-retours de validation visuelle)

## Objectif

Remplacer la page d'accueil du site par une nouvelle version, à partir d'une maquette image fournie par l'utilisateur, sans rien casser sur le reste du site (articles, autres pages, adresses des liens), avec une mise en production sécurisée (prévisualisation avant impact réel).

## Donnée d'entrée

- Une image de maquette (capture d'écran de design), fournie en tout début de session, montrant la structure visée : en-tête, grand titre d'accroche, encart comparatif, six besoins utilisateurs, outils recommandés, méthode en 4 étapes, comparatifs, derniers articles, bloc newsletter, pied de page.
- Le code source existant du site (page d'accueil actuelle, gabarit de page partagé par tout le site, feuille de style globale).
- Au fil de la session : une trentaine de retours successifs de l'utilisateur (texte, alignement, couleurs, réorganisation, corrections de bugs visuels signalés).

## Résultat avant / après

Avant : page d'accueil avec un carrousel de comparatifs (5 diapositives), une grille d'articles récents, une bannière catégories. Structure et texte différents de la maquette fournie.

Après : page d'accueil entièrement reconstruite section par section pour correspondre à la maquette (en-tête, accroche avec mot qui change automatiquement, carrousel de comparatifs conservé mais réintégré au nouveau format, six besoins utilisateurs, dix outils recommandés réellement partenaires avec défilement, méthode en 4 étapes, quatre comparatifs, quatre derniers articles réels, newsletter). Zéro article, zéro autre page du site modifiés. Site en ligne mis à jour.

## Déroulé étape par étape

### 1. Analyse de la maquette et cadrage (environ 20 min)
Lecture de l'image de maquette, exploration du code existant pour comprendre ce qui pouvait être touché sans risque, rédaction d'un plan écrit détaillé (structure, faisabilité, plan de mise en production). Rien codé à ce stade — uniquement de l'analyse et une proposition validée par l'utilisateur avant de commencer.
Intervention humaine : décision de valider le plan proposé. IA : 100% de l'analyse et de la rédaction du plan.

### 2. Mise en place d'un espace de travail isolé (quelques minutes)
Création d'une copie de travail séparée du site (une "branche" indépendante), pour que tous les essais se fassent sans toucher à la version en ligne existante.
Intervention humaine : validation implicite (déjà actée dans le plan). IA : 100%.

### 3. Construction automatisée de la nouvelle page, par sous-tâches encadrées (environ 1h30)
La reconstruction a été découpée en plusieurs sous-tâches confiées chacune à un agent dédié : d'abord l'en-tête/pied de page, puis le corps entier de la page. Après chaque sous-tâche, un deuxième passage de relecture indépendant a vérifié la conformité et la qualité, et a demandé des corrections quand nécessaire (deux liens morts corrigés, un bug d'affichage mobile/tablette corrigé, un problème d'accessibilité corrigé). Une relecture globale finale a ensuite passé toute la branche au crible et fait remonter un dernier oubli (des liens de menu vers des catégories vides), corrigé avant de continuer.
Intervention humaine : aucune pendant l'exécution — cadrage donné en amont (étape 1), résultats vérifiés a posteriori. IA : 100% de la construction et des corrections, avec double relecture croisée intégrée au processus.
Livrable : première version fonctionnelle de la nouvelle page d'accueil, visible en local.

### 4. Vérification visuelle par rapport à la maquette (environ 15 min)
Capture d'écran de la page obtenue, comparaison section par section avec l'image de maquette d'origine. Estimation de ressemblance : environ 95%, aucune section en dessous du seuil de 90% fixé au départ.
Intervention humaine : seuil de tolérance fixé en amont. IA : 100% de la vérification.

### 5. Série d'ajustements visuels demandés en direct (environ 3h, la majeure partie de la session)
À partir de là, allers-retours rapides : l'utilisateur regarde le résultat en local (lien fourni) et demande des changements précis un par un — texte de l'accroche, couleurs des titres de section, remplacement des outils recommandés par de vrais outils partenaires avec de vrais liens vers les bons articles, réintégration du vrai carrousel de comparatifs du site (un exemple avait été mis à sa place par erreur), réorganisation des chiffres de confiance, suppression du logo graphique au profit du texte seul, correction d'un bandeau de critères qui débordait, repositionnement des icônes d'outils, titres d'articles déplacés dans les bandeaux colorés, réorganisation de la section méthode, etc. Chaque demande a été traitée immédiatement : modification, vérification par capture d'écran en desktop et mobile, correction si besoin, avant de passer à la suivante.
Intervention humaine : forte — chaque étape de cette phase part d'une consigne précise donnée par l'utilisateur après avoir regardé le résultat. IA : exécution technique, vérification systématique avant/après, proposition de solution quand la consigne était ambiguë.
Répartition estimée sur cette phase : environ 20% décision humaine (quoi changer, dans quel sens) / 80% exécution et vérification IA.

### 6. Question de fond sur le classement des articles (discussion, pas de code)
L'utilisateur a remarqué que certains liens de la nouvelle page renvoient vers la liste générale des articles faute de catégorie correspondante. Diagnostic chiffré (répartition réelle des articles par catégorie, bug identifié dans le fichier qui génère les pages de catégorie) et plan proposé en trois options, sans rien exécuter — décision reportée à une session ultérieure pour ne pas mélanger ce chantier avec la mise en production du jour.
Intervention humaine : décision de reporter. IA : diagnostic et options.

### 7. Mise en production sécurisée (environ 10 min)
Vérification finale, publication de la branche de travail sur GitHub, ouverture d'une demande de fusion (Pull Request) qui déclenche une prévisualisation en ligne isolée de la production. L'utilisateur a validé cette prévisualisation avant de donner le feu vert final pour la mise en ligne réelle.
Intervention humaine : validation de la prévisualisation + feu vert explicite pour fusionner. IA : exécution des commandes de publication et de fusion.

## Ce qui a été volontairement laissé de côté

- Le classement des articles par catégorie n'est pas homogène avec la nouvelle page d'accueil (chantier séparé, à traiter dans une nouvelle session pour rester économe).
- L'en-tête et le pied de page de la nouvelle page d'accueil ne sont pas encore les mêmes que sur le reste du site (volontaire, pour ne rien casser ailleurs) — à harmoniser plus tard, à la demande de l'utilisateur.

## Apprentissages pour la suite

- Toujours restaurer les éléments dynamiques existants (ex. carrousel) plutôt que de les remplacer par un exemple statique de maquette, même quand la maquette ne montre qu'un seul état.
- Les vérifications visuelles par capture d'écran (desktop + mobile) après chaque changement ont permis de rattraper plusieurs régressions (débordements, textes coupés) avant qu'elles n'atteignent la production.
- Séparer clairement les chantiers dans le temps (ici : la page d'accueil aujourd'hui, le classement des articles plus tard) évite de mélanger les risques et garde chaque mise en production simple à valider.

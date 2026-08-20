# Design — Pipeline Automatisation Démo (SKILL_AUTOMATION_DEMO)

Date : 2026-08-20
Statut : validé par l'utilisateur, prêt pour plan d'implémentation

## Objectif

Un skill autonome qui, pour un outil IA donné, produit deux livrables sans intervention humaine intermédiaire :
1. Un dossier PLAYBOOK_IA complet (playbook + script YouTube + slides + screenshots) documentant une démo réelle de l'outil.
2. Un tutoriel publié sur le blog Reflex IA, généré via le pipeline BLOG_FACTORY existant.

La démo est jouée en conditions réelles par Claude, qui pilote un navigateur (Playwright ou claude-in-chrome selon l'outil), capture des screenshots aux étapes clés, et documente un scénario choisi à partir d'une vraie recherche d'audience — pas d'une liste arbitraire.

## Déclencheur

Invocation manuelle, un outil à la fois : "lance le pipeline automatisation sur [Outil]".

Nouveau fichier `SKILL_AUTOMATION_DEMO.md` à la racine de `/home/radoraj/REFLEX IA/`, au même niveau que `SKILL_BLOG_FACTORY.md` et `SKILL_COMPARATIF_FACTORY.md`. Chargé automatiquement dès que la demande matche ce pattern.

Le déclenchement en cron autonome (comme les crons articles/comparatifs) est explicitement hors scope de cette première version — à reconsidérer seulement une fois le pipeline manuel validé sur plusieurs outils.

## Modèle

Sonnet par défaut pour l'exécution du skill (pilotage navigateur en autonomie complète, décisions sans checkpoint, sortie qui doit atteindre le niveau de qualité BLOG_FACTORY). Haiku n'est pas utilisé pour orchestrer le pipeline ; il pourrait éventuellement être délégué à une sous-tâche mécanique isolée (ex : légender un lot de screenshots) mais ce n'est pas requis pour la v1.

## Phase 0 — Recherche & sélection du scénario (autonome, zéro checkpoint)

1. **Recherche audience réelle** via WebSearch : blogs, Reddit, YouTube — identifier les cas d'usage et questions les plus demandés sur l'outil cible.
2. **Croisement programme éditorial** : lire `Comparatif Outils/PROGRAMME_COMPARATIFS.md` et `affiliation_outils_ia_2026.html` pour situer l'outil dans le programme Reflex IA (catégorie, commission d'affiliation si présente, red flags et pépite déjà documentés lors du comparatif de sa catégorie, s'il existe).
3. **Vérification du plan gratuit** : identifier les limites/quotas du tier gratuit de l'outil. Sélectionner le scénario le plus proche des cas d'usage réels de la Phase 0.1 qui reste jouable dans ces limites.
   - Si aucun scénario pertinent n'est jouable gratuitement, le documenter explicitement (scénario nécessite un compte payant) plutôt que de forcer une démo dégradée.
4. **Sortie de phase** : un script d'étapes UI précises à rejouer (scénario principal) + un scénario de repli plus simple, préparé à l'avance pour la gestion d'erreur de Phase 1.

Aucun arrêt humain entre cette phase et la suivante — Claude tranche seul sur la base des critères ci-dessus.

## Phase 1 — Exécution & capture (autonome)

1. **Choix de l'outil d'automatisation**, décidé au cas par cas par Claude selon le contexte de l'outil cible :
   - Session Chrome déjà connectée avec un compte existant → `claude-in-chrome`.
   - Pas de session existante / besoin d'isolation → plugin `playwright`.
2. **Exécution du scénario principal** étape par étape.
3. **Capture** : un screenshot aux étapes qui produiront un visuel exploitable en slide/illustration — pas à chaque interaction UI.
4. **Stockage** : captures dans le scratchpad de session, nommées par étape (ex. `01-connexion.png`, `02-creation-projet.png`...).

## Phase 2 — Double livrable (autonome)

**a) Dossier PLAYBOOK_IA**
`/home/radoraj/PLAYBOOK_IA/Automation_[Outil]_[MoisAnnee]/`, structure identique à `Reflexia_PageAccueil_Aout2026/` :
- `PLAYBOOK.md` — documentation du scénario joué (pourquoi ce cas d'usage, processus, résultats)
- `SCRIPT_YOUTUBE.md` — script vidéo basé sur les étapes réellement capturées
- `SLIDES.html` — slides interactives intégrant les screenshots capturés en Phase 1
- `metadata.yaml` — métadonnées (outil, catégorie programme, date, statut)
- Screenshots copiés depuis le scratchpad vers le dossier

**b) Article blog Reflex IA**
Le scénario documenté + les screenshots deviennent la matière source injectée dans `SKILL_BLOG_FACTORY.md` (chargement direct du skill existant, pas de réimplémentation de la génération de contenu). Le tutoriel hérite des critères non-négociables déjà en place : 16/16 composants, audit ≥80/100, zéro pattern anti-IA, maillage interne.

## Gestion des erreurs

Critique puisqu'il n'y a aucun checkpoint humain avant ou pendant l'exécution :

- Si le scénario principal échoue en cours d'exécution (CAPTCHA, mur de connexion imprévu, fonctionnalité en fait payante découverte trop tard) : **un seul repli** sur le scénario B préparé en Phase 0.
- Si le scénario de repli échoue aussi : Claude arrête proprement et produit un rapport d'échec clair (quel outil, quelle étape, pourquoi) — **jamais de livrable dégradé publié comme s'il était complet**.
- Pas de retry infini.

## Validation

Premier run sur un outil test choisi avec l'utilisateur, pour valider le pipeline de bout en bout (recherche → scénario → exécution → double livrable) avant utilisation en routine sur d'autres outils.

## Hors scope (v1)

- Déclenchement cron autonome.
- Choix automatique de l'outil à traiter (reste manuel, décidé par l'utilisateur à chaque lancement).
- Gestion de comptes/identifiants multi-outils centralisée (traité au cas par cas pour l'instant).

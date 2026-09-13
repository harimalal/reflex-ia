# Session 2026-09-13 11h00 (cloud) — Diagnostic des crons

**Question de départ :** pourquoi les crons n'ont-ils rien produit ?

## Réponse : deux pannes successives, pas une

### 1. Du 17/08 au 12/09 — aucune Routine n'existait

`list_triggers` sur le compte, en incluant les Routines désactivées et terminées, ne renvoie
que deux entrées, **toutes deux créées le 12/09 à 22h49**. Aucune Routine antérieure, sous
aucun état. Les crons d'août n'ont jamais existé côté serveur : ce qui tournait jusqu'au
17/08 était local à la machine CLI, et s'est arrêté sans laisser de trace exploitable.
Les fichiers `AUTOMATION/*_cron_prompt.md` décrivaient depuis un planning que rien n'exécutait.

### 2. Depuis le 12/09 — les Routines tournent dans un conteneur vide

| Routine | Déclenchée | Durée | Statut affiché | Commits |
|---|---|---|---|---|
| Comparatif | 12/09 23h07 | 12 min | SUCCEEDED | 0 |
| Blog | 13/09 07h06 | **70 secondes** | SUCCEEDED | 0 |

Les deux Routines ont été créées par un agent via MCP (`created_via: "meta_mcp"`), ce qui les
laisse avec `sources: []` et `outcomes: []`. Une session qui fonctionne porte au contraire
`sources: [{git_repository: {url: ".../reflex-ia", revision: "refs/heads/main"}}]`.

**Le dépôt n'est donc pas cloné dans le conteneur.** L'étape 1 du prompt (`git pull origin main`)
échoue immédiatement ; il n'y a ni `CLAUDE.md`, ni `SKILL_BLOG_FACTORY.md`, ni le CSV de sujets.

Vérifié empiriquement en lançant une session sans source attachée, qui a rapporté :

```
cwd=/home/user | nb_fichiers=2 | repo=NON
```

Corroboration chiffrée : cette session de diagnostic à vide a consommé 71 798 tokens de
contexte ; le cron blog du matin, 67 462. Même profil — démarrage, deux commandes, abandon.

## Le détail qui a rendu la panne invisible

`ROUTINE_RUN_STATUS_SUCCEEDED` ne signifie que « la session s'est lancée sans erreur
d'infrastructure ». Une Routine peut donc échouer indéfiniment en affichant vert. Aucun
signal ne serait remonté sans la vérification manuelle des commits sur `main`.

## Pourquoi le correctif ne peut pas être automatisé

`create_trigger`, l'outil MCP dont dispose un agent, **n'a aucun paramètre pour attacher un
dépôt**. Toute Routine créée depuis une session retombera dans le même état — c'est
exactement le piège dans lequel la session du 12/09 est tombée en croyant relancer les crons.

Un contournement a été testé et fonctionne (`add_repo` + clone depuis la session cron :
`add_repo=OK | clone=OK | nb_articles=77`), mais il ajoute une dépendance fragile à chaque
run. Décision retenue : **recréer les deux Routines depuis l'interface**, avec le dépôt
sélectionné.

## Actions de cette session

- Les deux Routines cassées sont **désactivées** et renommées `[CASSÉE — sources vides] …`,
  pour qu'elles n'empilent pas de runs vides à côté des nouvelles.
- `AUTOMATION/CRONS_ROUTINES.md` créé : règle de création, méthode de diagnostic, lecture
  correcte des statuts, et les deux prompts à recopier tels quels dans l'interface.
- Les deux prompts gagnent une **étape 0** : si le dépôt est absent, le run s'arrête
  immédiatement sur la ligne `ECHEC : dépôt absent du conteneur`. La prochaine panne de ce
  type sera visible au premier run au lieu de rester silencieuse.
- Règle ancrée dans `.claude/CLAUDE.md` (Règles absolues).

Pas de rattrapage des publications du 13/09 : reprise normale aux prochains déclenchements
une fois les Routines recréées.

## Point d'arrêt

**À faire côté interface :** recréer les deux Routines sur claude.ai/code avec le dépôt
`harimalal/reflex-ia` sélectionné, en collant les prompts de `AUTOMATION/CRONS_ROUTINES.md`
(blog `6 7 * * *`, comparatif `0 16 * * *`, en UTC).

**Vérification le lendemain :** un commit du jour sur `main` et une durée de run cohérente.
Le statut affiché ne suffit pas.

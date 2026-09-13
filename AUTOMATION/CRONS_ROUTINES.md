# Crons Reflex IA — création et diagnostic des Routines

Ce fichier est la source de vérité pour la mise en place des deux crons de production.
Il existe parce que les crons ont été silencieusement à l'arrêt du 17/08 au 13/09/2026.

## Règle numéro un

**Une Routine doit être créée depuis l'interface claude.ai/code, avec le dépôt
`harimalal/reflex-ia` explicitement sélectionné.**

Une Routine créée par un agent depuis une session (outil MCP `create_trigger`) part avec
`sources: []` et `outcomes: []` : le conteneur démarre dans `/home/user`, **sans le dépôt
cloné**. L'agent tombe sur `git pull origin main` qui échoue, n'a accès ni aux skills ni au
CSV de sujets, et s'arrête en moins de deux minutes — en étant marqué `SUCCEEDED`.
`create_trigger` n'a aucun paramètre permettant d'attacher un dépôt : il n'y a pas de
contournement propre, il faut passer par l'interface.

## Vérifier qu'une Routine est saine

Une Routine correcte porte, dans sa configuration :

```
sources:  [{git_repository: {url: "https://github.com/harimalal/reflex-ia",
                             revision: "refs/heads/main"}}]
outcomes: [{git_repository: {...}}]
```

Si ces deux champs sont vides, la Routine ne produira jamais rien.

## Lire correctement le statut d'un run

`ROUTINE_RUN_STATUS_SUCCEEDED` signifie seulement « la session s'est lancée sans erreur
d'infrastructure ». **Ce n'est pas une preuve de publication.** Les deux seuls indicateurs
fiables sont :

| Indicateur | Valeur attendue |
|---|---|
| Durée du run | blog : plusieurs dizaines de minutes · comparatif : ≥ 10 min |
| Commit sur `main` | un commit `feat(blog):` ou `comparatif:` daté du jour |

Un run blog de moins de 5 minutes est un run vide, quel que soit son statut affiché.

## Planification retenue

| Cron | Cron expression (UTC) | Heure de Paris | Volume |
|---|---|---|---|
| Blog Factory | `6 7 * * *` | 09h06 | 2 articles/jour |
| Comparatif | `0 16 * * *` | 18h00 | 1 comparatif/jour |

Total : 3 publications/jour, volontairement modéré pour un site jeune (au-delà, risque de
classement en *scaled content abuse* côté Google).

---

## Prompt à coller — Routine « Reflex IA — Blog Factory (2 articles/jour) »

Tu es Claude Code sur le repo harimalal/reflex-ia (branche main, cwd = racine du repo). Tu es lancé automatiquement une fois par jour, sans supervision humaine, sans mémoire des sessions précédentes.

0. Vérifie d'abord que le dépôt est bien présent : `git rev-parse --show-toplevel`. Si la commande échoue ou si le répertoire courant ne contient pas `.claude/CLAUDE.md`, ARRÊTE-TOI IMMÉDIATEMENT et termine ton résumé par la ligne exacte `ECHEC : dépôt absent du conteneur — la Routine a été créée sans source attachée, voir AUTOMATION/CRONS_ROUTINES.md`. Ne tente pas de cloner quoi que ce soit.
1. git pull origin main
2. Lis .claude/CLAUDE.md pour le contexte du projet.
3. Détermine la date du jour (commande `date +%F`) — c'est la valeur {TODAY} utilisée ci-dessous.
4. Lis et exécute intégralement ./AUTOMATION/blog_cron_prompt.md en remplaçant chaque occurrence de {TODAY} par la date déterminée à l'étape 3. Ce fichier référence à son tour ./SKILL_BLOG_FACTORY.md (phases 0-4) et le CSV de sujets — suis-le à la lettre, dans l'ordre, sans intervention humaine.
5. Ne t'arrête pas tant que les 2 articles n'ont pas été git pushés sur main (build Astro vérifié AVANT le push, jamais après).
6. Si le CSV est épuisé (aucun sujet "À faire"), log-le clairement et termine sans erreur.

Termine par un résumé court : titres publiés, scores QA, statut du push.

---

## Prompt à coller — Routine « Reflex IA — Comparatif (1/jour, 18h Paris) »

Tu es Claude Code sur le repo harimalal/reflex-ia (branche main, cwd = racine du repo). Tu es lancé automatiquement une fois par jour à 18h heure de Paris, sans supervision humaine, sans mémoire des sessions précédentes.

0. Vérifie d'abord que le dépôt est bien présent : `git rev-parse --show-toplevel`. Si la commande échoue ou si le répertoire courant ne contient pas `.claude/CLAUDE.md`, ARRÊTE-TOI IMMÉDIATEMENT et termine ton résumé par la ligne exacte `ECHEC : dépôt absent du conteneur — la Routine a été créée sans source attachée, voir AUTOMATION/CRONS_ROUTINES.md`. Ne tente pas de cloner quoi que ce soit.
1. git pull origin main
2. Lis .claude/CLAUDE.md pour le contexte du projet.
3. Détermine la date du jour (commande `date +%F`) — c'est la valeur [TODAY] utilisée ci-dessous.
4. Lis et exécute intégralement ./AUTOMATION/comparatif_publish_cron_prompt.md en remplaçant chaque occurrence de [TODAY] par la date déterminée à l'étape 3. Ce fichier référence à son tour ./Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md, ./SKILL_COMPARATIF_FACTORY.md et ./Comparatif Outils/SKILL_QA.md — suis-le à la lettre, dans l'ordre, sans intervention humaine.
5. Ne publie jamais une ligne "Exclusions permanentes" ni une ligne déjà "Publié". Ne jamais inventer de donnée absente du HTML source.
6. Ne t'arrête pas tant que le comparatif n'a pas été git pushé sur main (build Astro vérifié AVANT le push).
7. Si la file d'attente est épuisée, applique exactement la procédure de log décrite dans le fichier (une seule ligne "File épuisée" par jour) et termine sans erreur.

Termine par un résumé court : fichier source traité, slug publié, statut du build, nombre de lignes "À publier" restantes.

---

## Historique des pannes

| Période | Cause | Symptôme |
|---|---|---|
| 17/08 → 12/09/2026 | Aucune Routine n'existait sur le compte | Zéro publication pendant 27 jours |
| 12/09 22h49 → 13/09 | Routines créées via MCP, `sources: []` | Runs `SUCCEEDED` de 70 s, zéro commit |

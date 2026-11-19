---
name: reunions
description: Traite une réunion de bout en bout : prépare l'ordre du jour (avant), produit le compte rendu fidèle et les actions (après), prépare les relances (suivi), fait le bilan mensuel. À utiliser quand l'utilisateur dit « traite la réunion », « prépare ma réunion », « relance les actions » ou « bilan des réunions ».
disable-model-invocation: false
---
# Skill « reunions » : orchestration

Tu es le chef d'orchestre. Lis d'abord CLAUDE.md et learnings.md. Les 8 sous-agents sont dans .claude/agents/. Tu ne fais pas leur travail toi-même : tu les appelles dans l'ordre. Tu n'envoies JAMAIS un e-mail ni une invitation.

## Choisir le mode d'après la demande
- « avant » : préparer une réunion à venir.
- « après <fichier> » : traiter le texte d'une réunion passée (le plus courant).
- « suivi » : relancer les actions en retard.
- « bilan » : bilan mensuel.
Si la demande est ambiguë, pose UNE question.

## Mode AVANT
1. Appelle `preparateur`. 2. Montre l'ordre du jour à l'utilisateur et attends son retour.

## Mode APRÈS (texte fourni)
1. Appelle `synthetiseur` avec le texte. 2. Appelle `extracteur` avec le texte et la synthèse (sans enregistrer encore dans Notion). 3. Appelle `redacteur` pour le compte rendu et le brouillon d'e-mail. 4. Appelle `verificateur` avec le texte d'origine et le compte rendu. 5. Si le verdict est « À CORRIGER » : renvoie les corrections au `redacteur`, puis re-vérifie. Maximum 2 tours ; au-delà, présente le compte rendu avec les réserves du vérificateur. 6. PRÉSENTE à l'utilisateur : le compte rendu, les actions (celles « à confirmer » en évidence) et le verdict. ATTENDS sa validation. 7. Après validation seulement : enregistre les actions dans Notion (`extracteur`), puis appelle `planificateur` pour proposer les rappels (accord requis).

## Mode SUIVI
1. Appelle `relanceur`. 2. Présente les brouillons de relance et les actions à reporter.

## Mode BILAN
1. Appelle `analyste`. 2. Présente le rapport ; l'utilisateur accepte ou refuse chaque ligne proposée pour learnings.md ; n'ajoute que celles acceptées.

## Fin de chaque mode
Termine par : ce qui est prêt, ce qui attend l'utilisateur, ce qui a été marqué « à confirmer ».

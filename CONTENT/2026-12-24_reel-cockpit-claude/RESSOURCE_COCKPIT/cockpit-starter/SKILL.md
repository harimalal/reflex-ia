---
name: cockpit-starter
description: Range chaque livrable que Claude te produit (artefact, document, page, code livré) dans un fichier COCKPIT.md, avec le lien, une explication en une phrase et, quand c'est utile, un plan d'action à court, moyen et long terme. À utiliser juste après avoir livré quelque chose de notable, ou quand l'utilisateur dit « mets à jour le cockpit », « logue ça dans le cockpit », « ajoute ça au cockpit de <projet> ».
---

# Cockpit — le carnet de bord de tes livrables

Le cockpit est un seul fichier, `COCKPIT.md`, à la racine du dossier de travail. Tu le crées s'il n'existe pas. Tu n'écris jamais ailleurs.

## Quand t'en servir
- **Tout seul**, juste après avoir livré quelque chose de notable : un artefact, un rapport, une page, un document de travail, une étape de code terminée.
- **Sur demande** : « mets à jour le cockpit », « logue ça dans le cockpit », « ajoute ça au cockpit de <projet> ».

## Ce que tu écris
Une ligne par livrable dans le tableau du projet (un titre `## <projet>` par projet) :

| date (AAAA-MM-JJ) | type | titre | lien | pourquoi ça compte |
|---|---|---|---|---|

- type : `artefact`, `doc`, `article` ou `code`.
- lien : l'adresse du livrable si tu la connais, sinon laisse la case vide. N'invente jamais un lien.
- pourquoi ça compte : une seule phrase, qui dit ce que ça résout (pas juste le titre répété).

## Le plan d'action (seulement si le livrable en appelle un)
Sous le tableau du projet, une section `### Plan` avec trois listes : **Court terme**, **Moyen terme**, **Long terme**. Une case par action concrète : `- [ ] action`. Quand c'est fait : `- [x] action`. Ne supprime jamais une action : barre-la (`~~action~~`) si elle devient inutile.

## « Mets à jour le cockpit »
1. Lis `COCKPIT.md` et repère la date de la dernière ligne.
2. Liste ce qui a été produit depuis dans la conversation et dans le dossier.
3. Compare, puis ajoute seulement ce qui manque.
4. Si un projet est inconnu ou si une ligne ressemble à un doublon, signale-le au lieu de deviner.
5. Réponds en une phrase : ce que tu as ajouté.

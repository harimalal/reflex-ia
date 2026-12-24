# cockpit-starter : ton carnet de bord des livrables Claude

1. **Installe le skill.** Dans Claude Code, copie le dossier `cockpit-starter` dans `.claude/skills/` de ton projet. Dans Claude (claude.ai), ajoute-le comme skill si ton offre le permet.
2. **Premier livrable.** Demande à Claude de te produire quelque chose. À la fin, il écrit une ligne dans `COCKPIT.md` (il crée le fichier tout seul).
3. **Le mettre à jour.** Dis simplement : « mets à jour le cockpit ». Il compare ce qui a été produit au fichier et comble les trous.
4. **Le plan.** Pour un livrable qui appelle des actions, demande : « ajoute le plan d'action au cockpit ».
5. **L'afficher joliment.** Demande : « fais-moi une page lisible de COCKPIT.md, un onglet par projet ».

## Ses limites
- C'est une **version simple** : un fichier texte. Ce n'est pas la page en ligne montrée dans la vidéo, qui lit une base de données.
- Claude ne range que ce qu'il a vu dans la conversation ou dans le dossier : un artefact créé dans une autre discussion n'y apparaît pas, sauf si tu colles son lien.
- Le déclenchement automatique dépend de ton réglage et n'est pas garanti : si Claude oublie, dis « mets à jour le cockpit ».
- Relis les lignes ajoutées : le « pourquoi ça compte » est une phrase écrite par Claude.

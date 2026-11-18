# Système IA — Tri des candidats : du tas de CV à la shortlist (version 2 : 5 slides + page du texte, 4:5, 2160×2700)

Huitième cas du modèle « Système IA ». **Version 2 (18/11, retour de Hari)** : le texte du post oppose désormais un prompt **correct** (« Voici un CV et la fiche de poste. Évalue ce candidat… », à relancer à la main pour chaque CV) à un système qui **traite toute la pile d'un coup, avec le même processus du premier au dernier CV**, et rend un **dashboard Notion**. Nouvelle slide visuelle du dashboard (chiffres, candidats classés, liste à traiter). Version 1 rangée dans `ancienne-version-v1/`.
**Douleur** : une pile de CV lus en diagonale, des bons profils oubliés. **Résultat** : dashboard Notion (chiffres de l'entonnoir, liste classée, liste à traiter), shortlist argumentée, invitations et refus en brouillon ; personne n'est écarté et rien n'est envoyé sans la validation du recruteur.
**Structure du schéma** : un **entonnoir** (sections de largeur décroissante : réception, lecture et filtre, notation, shortlist et messages), deux décisions, couloir pointillé orange des écartés vers le Rédacteur (refus en brouillon à valider), contrôle des biais, boucle mensuelle. 5 sections de couleurs distinctes.
**7 agents** : Lecteur (haiku), Filtre éliminatoire (haiku), Évaluateur (sonnet), Contrôleur de biais (sonnet), Synthétiseur (sonnet, fiches et dashboard), Rédacteur (haiku), Analyste (opus). Outils : Gmail, Notion, Google Agenda (gratuits), Claude Code (abonnement ou API).
**Garde-fous** : lecture sans nom ni photo, notes justifiées par une phrase du CV, critères interdits listés dans CLAUDE.md et vérifiés par le Contrôleur de biais, humain à la sortie. RGPD et conformité du tri automatisé **à cadrer par le recruteur** (pas un avis juridique).
**Pages du PDF (6)** : 1 schéma · 2 détail de chaque section · 3 **dashboard Notion** (exemple fictif : 200 CV reçus, 126 écartés sur critère obligatoire, 52 sur note insuffisante, 22 retenus dont 10 en shortlist ; 8 candidats classés ; 4 tâches à traiter ; références anonymes inventées) · 4 un seul prompt · 5 CTA (« SYSTÈME IA ») · 6 texte du post en image (1885 caractères + 5 hashtags). `texte-du-post.md` = texte exact ; prompt détaillé en 3 parties : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-tri-candidats.py` = gabarit Onboarding + blocs du cas dans `blocks/` (`patch.py`, `patch2.py`, `G_dashboard.txt`).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code ; création de la page Dashboard et de ses vues par le connecteur Notion à tester ; lecture des CV en pièces jointes à tester.
- Le dashboard de la slide est une **maquette illustrative** : chiffres et références inventés, signalés sur la slide ; aucun gain chiffré.
- Aucun envoi automatique, aucun candidat écarté sans validation ; brouillons Gmail uniquement.
- « 200 » et « 140e CV » dans le texte du post sont des images, pas des mesures.
- Tuto détaillé promis par le CTA : toujours à écrire.

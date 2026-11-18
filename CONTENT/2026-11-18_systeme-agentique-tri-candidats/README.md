# Système IA — Tri des candidats : du tas de CV à la shortlist (4 slides + page du texte, 4:5, 2160×2700)

Huitième cas du modèle « Système IA » (format 4 slides + texte du post en 5e page). **Douleur** : une pile de CV lus en diagonale, des bons profils oubliés, deux jours perdus. **Résultat** : une shortlist argumentée, des invitations et des refus en brouillon ; personne n'est écarté et rien n'est envoyé sans la validation du recruteur.
**Structure du schéma (différente des cas précédents)** : un **entonnoir** : les sections se rétrécissent de haut en bas (réception en pleine largeur, lecture et filtre, notation, shortlist et messages) ; deux décisions (« Critères remplis ? », « Note suffisante ? ») ; les écartés partent par un couloir pointillé orange sur le côté vers le Rédacteur, en refus brouillon à valider ; un contrôle des biais avant la décision ; boucle mensuelle. 5 sections de couleurs distinctes (bleu, turquoise, ambre, violet, vert).
**7 agents** : Lecteur (haiku), Filtre éliminatoire (haiku), Évaluateur (sonnet), Contrôleur de biais (sonnet), Synthétiseur (sonnet), Rédacteur (haiku), Analyste (opus). Outils : Gmail, Notion, Google Agenda (gratuits), Claude Code (abonnement ou API).
**Garde-fous** : lecture sans nom ni photo, notes toujours justifiées par une phrase du CV, critères interdits listés dans CLAUDE.md et vérifiés par le Contrôleur de biais, humain à la sortie. RGPD (information des candidats, durée de conservation) et conformité du tri automatisé **à cadrer par le recruteur** : le scénario ne vaut pas avis juridique.
**Pages** : 1 schéma · 2 détail de chaque section · 3 un seul prompt · 4 CTA (« SYSTÈME IA ») · 5 texte du post en image (1599 caractères + 5 hashtags). PDF `carrousel-tri-candidats.pdf` = 5 pages. Texte : `texte-du-post.md`. Prompt détaillé en 3 parties : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-tri-candidats.py` = gabarit Onboarding + blocs du cas dans `blocks/` (`patch.py`).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code ; Gmail parfois absent de `/mcp` ; lecture des CV en pièces jointes (PDF, Word) à tester.
- Aucun envoi automatique, aucun candidat écarté sans validation ; brouillons Gmail uniquement.
- Aucun chiffre de gain ; « 140e CV » dans le texte est une image, pas une mesure.
- Tuto détaillé promis par le CTA : toujours à écrire.

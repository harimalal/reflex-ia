# Système IA — Support client : la bonne réponse, au bon niveau (6 pages, 4:5, 2160×2700)

Neuvième cas du modèle « Système IA », **première application des deux règles du 18/11** : texte du post qui oppose une demande standard correcte (à relancer à la main par ticket) à un système qui traite tout d'un coup avec le même processus, et **slide « output visuel »** (page 3).
**Douleur** : le support déborde quand la base clients grandit ; réponses au ton variable, cas sensibles traités comme les autres, tickets oubliés. **Résultat** : un poste de pilotage (fil Slack des cas à décider, tableau Notion des tickets, brouillons Gmail prêts à envoyer). Rien n'est envoyé sans l'utilisateur.
**Structure du schéma** : couloirs horizontaux (swimlanes) : réception, un **routeur** puis trois niveaux en parallèle (niveau 1 Répondeur, niveau 2 Enquêteur, niveau 3 Préparateur), un **Contrôleur** commun, couloir « Vous » (Slack, décision, relecture), sorties, boucle mensuelle. Flèche pointillée orange « hors règles » du Contrôleur vers l'humain.
**6 agents** : Routeur (sonnet), Répondeur (haiku), Enquêteur (sonnet), Préparateur (sonnet), Contrôleur (sonnet), Analyste (opus). Outils : Gmail, Notion, Slack, Supabase (lecture seule, si les données y sont), Claude Code.
**Pages du PDF (6)** : 1 schéma · 2 détail de chaque section · 3 **poste de pilotage** : 3 encarts (Slack #support-escalades, Notion Tickets en tableau, Gmail Brouillons), exemple fictif signalé · 4 un seul prompt · 5 CTA (« SYSTÈME IA ») · 6 texte du post en image (1786 caractères + 5 hashtags). `texte-du-post.md` = texte exact ; prompt détaillé : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-support.py` = gabarit Onboarding + blocs du cas dans `blocks/` (`patch.py`, `H_pilotage.txt` pour la slide output).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code.
- Connecteurs **Slack** et **Supabase** : disponibilité, droits et formule à vérifier ; sans Slack, repli sur une page Notion « À décider ».
- La slide pilotage est une **maquette** : clients, tickets, horaires et chiffres inventés, signalés sur la slide.
- RGPD (données clients, accès au compte) : **à cadrer par l'utilisateur**, pas un avis juridique.
- Tuto détaillé promis par le CTA : toujours à écrire.

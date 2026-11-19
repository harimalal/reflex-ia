# Système IA — Webinaire de A à Z : avant, pendant, après, rien d'oublié (6 pages, 4:5, 2160×2700)

Douzième cas du modèle « Système IA » ; applique les deux règles du 18/11 (texte du post : demande standard à relancer à la main vs système qui suit toute la ligne du temps ; slide « output visuel » en page 3).
**Douleur** : une étape oubliée (rappel, relance des absents, bilan) et le webinaire perd son effet. **Résultat** : un poste de pilotage (tableau Notion du webinaire avec chiffres et étapes, questions du live à traiter, brouillons Gmail pour présents, absents, participants actifs et intervenants). Rien n'est envoyé sans l'utilisateur, qui anime le live.
**Structure du schéma** : **ligne du temps en 3 phases** (avant J-14 à J-1, pendant le jour J, après J+1 à J+7), chaînes de gauche à droite relayées d'une phase à l'autre en serpentin ; l'humain valide avant l'envoi, anime le live, valide après.
**6 agents** : Planificateur (sonnet), Rédacteur (sonnet), Contrôleur (haiku), Scribe (sonnet), Relanceur (haiku), Analyste (opus). Outils : Google Agenda, Gmail, Notion, Drive.
**Pages du PDF (6)** : 1 schéma · 2 détail de chaque section · 3 **poste de pilotage** : 3 encarts (Notion tableau du webinaire, Notion questions, Gmail brouillons), exemple fictif signalé · 4 un seul prompt · 5 CTA (« SYSTÈME IA ») · 6 texte du post en image. `texte-du-post.md` = texte exact ; prompt détaillé : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-webinaire.py` = gabarit du cas Agence + blocs dans `blocks/`.

## Points à vérifier
- Prompt et système **non testés** dans Claude Code.
- L'export des inscrits et du chat dépend de **l'outil de webinaire** de l'utilisateur ; le Scribe travaille à partir de ces exports (à vérifier selon l'outil).
- La liste des inscrits contient des données personnelles : consentement et droits **à cadrer par l'utilisateur**.
- La slide de pilotage est une **maquette** : participants, questions, chiffres inventés, signalés sur la slide.
- Tuto détaillé promis par le CTA : toujours à écrire.

# Système IA — Pilotage de projet en agence : tous les projets en un coup d'œil (6 pages, 4:5, 2160×2700)

Onzième cas du modèle « Système IA » ; applique les deux règles du 18/11 (texte du post : demande standard à relancer à la main vs système sur tous les projets ; slide « output visuel » en page 3).
**Douleur** : à 12 projets en parallèle, un retard passe inaperçu, une relance part trop tard, un client reste sans nouvelles. **Résultat** : un poste de pilotage (portefeuille Notion vert/orange/rouge, alertes de risque à arbitrer, brouillons Gmail de relances et de point client). Rien n'est envoyé au client sans l'utilisateur.
**Structure du schéma** : **hub central et 5 satellites** (première structure radiale). Le Chef de projet (hub) envoie une mission à chaque satellite et relit ses rapports (flèches à double sens) ; le Gardien déclenche une alerte quand un seuil est dépassé, l'humain arbitre ; relances et point client passent par la relecture humaine avant envoi.
**6 agents** : Chef de projet (opus, hub), Planificateur (sonnet), Gardien (sonnet), Relanceur (haiku), Rapporteur (sonnet), Scribe (sonnet). Outils : Notion, Gmail, Google Agenda.
**Pages du PDF (6)** : 1 schéma · 2 détail de chaque section · 3 **poste de pilotage** : 3 encarts (Notion portefeuille en tableau, alertes du Gardien, brouillons Gmail), exemple fictif signalé · 4 un seul prompt · 5 CTA (« SYSTÈME IA ») · 6 texte du post en image. `texte-du-post.md` = texte exact ; prompt détaillé : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image. `build-agence.py` = gabarit du cas SEO + blocs dans `blocks/` (`patch.py`, `H_pilotage.txt`).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code.
- Seuils d'alerte (budget consommé / avancement, retard de jalon) **à fixer par l'utilisateur** ; aucun seuil recommandé ici.
- Les données de suivi (budget, temps passé) doivent être dans Notion ou saisies : le système ne les devine pas.
- La slide de pilotage est une **maquette** : clients, projets, budgets, dates inventés, signalés sur la slide.
- « 12 projets » dans le texte du post : image, pas une mesure.
- Tuto détaillé promis par le CTA : toujours à écrire.

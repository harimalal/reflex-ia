# Système IA — Veille concurrentielle : du signal à la décision (9 pages 4:5, 2160×2700)

Même format que « Système IA / contenu LinkedIn », appliqué à la veille des concurrents : sites et offres, newsletters, réseaux sociaux.
**Pages** : 1 schéma de flux · 2 données d'entrée et outils · 3 les 8 agents · 4 le processus (7 étapes, 2 décisions) · 5 les livrables · 6 à 8 prompt à copier-coller en 3 parties (CTA « Commentez SYSTÈME IA » sur la 8) · 9 texte du post (description + 5 hashtags).
**Schéma** : 3 entrées (sites et offres, newsletters, réseaux sociaux) → Claude Code orchestre 8 agents (3 collecteurs haiku → base Signaux Notion → Analyste sonnet ; Rédacteur sonnet ; Stratège opus ; Relecteur sonnet ; Planificateur haiku) → décisions « Sourcé ? » et « Vous validez ? » avec boucle de correction (2 tours max) → pack livré (brief hebdo, alertes, comparatif offres et prix, radar de communication, 3 actions, rappels Agenda) → boucle hebdo : vos retours utile/inutile règlent la pertinence (learnings.md).
Outils : Claude Code, Gmail, Notion, Google Agenda, recherche et lecture web intégrées (gratuits hors Claude Code).
Fabrication : HTML/SVG, 0 crédit d'image (`build-veille.py`, rendu `node render.cjs <html> <png>`). Prompts en texte brut : `prompt-claude-code.md` ; texte du post : `texte-du-post.md`. PDF : `carrousel-veille-concurrents.pdf` (9 pages) et `…-sans-texte-du-post.pdf` (8 pages à publier comme document LinkedIn).

## Points à vérifier
- Prompt et système non testés dans Claude Code ; connecteur Gmail parfois absent de `/mcp` (bugs signalés), `/loop` ou tâche planifiée à confirmer.
- **Réseaux sociaux** : LinkedIn, Instagram, etc. bloquent en général la lecture automatique ; le système lit les posts que l'utilisateur dépose (lien ou texte) et les pages publiques. Aucune connexion directe aux réseaux (hypothèse à tester).
- Seulement des informations publiques ; s'inscrire aux newsletters avec une adresse dédiée est une action de l'utilisateur, jamais des agents. Vérifier les conditions d'utilisation des sites surveillés.
- Détection de changement de page : le collecteur compare à la version enregistrée dans Notion (résumé), pas à un historique complet.
- Aucun gain chiffré ; 8 agents et modèles = proposition de scénario.

## Variante horizontale du schéma (18/11, demande de Hari)
`schema-horizontal.html` (script `build-horizontal.py`, sortie `hires/schema-variante-horizontale.jpg`, PDF `carrousel-veille-concurrents-schema-horizontal.pdf`) : lecture de gauche à droite, **entrées** (sites, newsletters, réseaux) → **Claude Code** : 3 collecteurs → **mémoire partagée Notion** (Signaux, Concurrents) → 5 agents en chaîne (Analyste → Stratège → Rédacteur → Relecteur → Planificateur) qui lisent la mémoire (pointillés noirs) et sont alimentés par le **harnais** (rail violet) → **sorties** à droite (6 livrables) ; boucle de correction (orange) et boucle d'apprentissage en bas (violet). La version verticale reste la page 1 du PDF principal.

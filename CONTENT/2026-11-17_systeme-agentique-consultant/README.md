# Système IA — Consultant : de la veille au post, en boucle (3 slides 4:5, 2160×2700)

Déclinaison du format « Système IA / Freelance » (schéma métro + prompt à copier-coller) pour un **consultant solo qui publie sur LinkedIn**. Nouveautés : **un modèle adapté à chaque agent** (Haiku pour la veille, Sonnet pour la rédaction, Opus pour l'analyse) et **une boucle hebdomadaire** : l'agent Analyse lit les métriques et met à jour le fichier de règles (`learnings.md`) que les autres agents relisent.
**Version 2 (retour de Hari, 17/11)** : schéma refait en **boucle** (ligne circulaire Veille → Idées → Rédaction → Posts → Vous → Métriques → Analyse → Règles, avec Claude Code au centre qui alimente les trois agents en « voix + règles » et reçoit les « règles apprises ») pour montrer qui alimente quoi ; « Système IA » non surligné ; cas d'usage dans un badge blanc ; ICP retiré du titre et listés en badges blancs en bas (Consultant, Coach, Formateur, Freelance, Dirigeant de TPE, Expert indépendant) ; appel « Commentez SYSTÈME IA » en petit sticker scotché.
Slides : 1 schéma métro · 2 prompt 1/2 (outils, Notion, harnais) · 3 prompt 2/2 (agents, boucle, test) + appel « Commentez SYSTÈME IA ».
Fabrication : HTML/SVG, 0 crédit d'image (`build-usecase.py`, rendu `node render.cjs <html> <png>`). Texte brut des prompts : `prompt-claude-code.md`. Fichiers : `hires/` JPEG 2160×2700 · `instagram/` PNG 1080×1350 · `carrousel-systeme-ia-consultant.pdf`.

## Vérifications faites (sources web, 17/11/2026)
- Notion : serveur MCP hébergé, commande `claude mcp add --transport http notion https://mcp.notion.com/mcp`, authentification via `/mcp` (doc Notion). Fonctionne aussi en offre gratuite selon des sources secondaires, à confirmer.
- Sous-agents Claude Code : fichiers `.claude/agents/`, champs `name`, `description`, `tools`, `model` (alias `haiku`, `sonnet`, `opus`, `inherit`).
- Connecteurs claude.ai (Gmail, Google Agenda, Drive) : repris dans Claude Code avec le même compte, **mais des bugs sont signalés** (Gmail qui n'apparaît pas dans `/mcp`). Le prompt prévoit le cas.

## Points à vérifier
- Prompt non testé dans Claude Code ; comportement réel des connecteurs et de `/loop` à confirmer.
- Claude Code lui-même n'est pas gratuit (abonnement Claude ou API) ; « tous gratuits » désigne Gmail, Notion (offre gratuite), Agenda et la recherche web intégrée.
- Aucune publication LinkedIn automatique (pas de connecteur utilisé) : l'utilisateur publie lui-même ; les métriques sont saisies à la main dans Notion.
- Scénario illustratif non testé, aucun gain chiffré.

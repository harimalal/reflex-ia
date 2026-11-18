# Système IA — contenu LinkedIn : du sujet au post planifié (4 slides 4:5, 2160×2700)

**Version 3 (retour de Hari, 17/11)** : le schéma de boucle précédent était illisible. Nouveau schéma de flux complet, du haut vers le bas :
1. **Entrées** : veille automatique (agent Veille : newsletters Gmail + web), idée de l'utilisateur, contenu à lui (URL, blog, newsletter, transcript, via l'agent Sources) → tous alimentent le **pipeline de sujets** (base Notion).
2. **Claude Code, chef d'orchestre**, avec les **9 sous-agents** (modèle adapté à chacun) : Veille, Sources (haiku), Stratège (sonnet), Post, Carrousel texte (sonnet), Légende + hashtags (haiku), Relecteur (sonnet), Planificateur (haiku), Analyste (opus) ; le Harnais (voix, ligne, règles apprises, garde-fous) alimente tous les agents.
3. **Décisions** (losanges) : sujet retenu ? (l'utilisateur choisit 1 sur 3) ; conforme ? (Relecteur) ; vous validez ?
4. **Boucles** : révision (non → retour aux rédacteurs, 2 tours max, en orange) ; apprentissage hebdo (Vous publiez → Métriques → Analyste → Règles → Harnais, en violet).
5. **Sorties** : le pack livré pour chaque sujet : post LinkedIn, carrousel texte (8 slides), légende, hashtags (5), planification (Agenda), rangés dans Notion et Agenda.
Bas de slide : ICP pertinents en badges blancs. Slides 2 à 4 : prompt à copier-coller en 3 parties (outils/Notion/harnais · 9 sous-agents · orchestration/boucle/test), CTA « Commentez SYSTÈME IA » en sticker scotché sur la dernière.

Fabrication : HTML/SVG, 0 crédit d'image (`build-v3.py`, rendu `node render.cjs <html> <png>`). Prompts en texte brut : `prompt-claude-code.md`. Fichiers : `hires/` JPEG 2160×2700 · `instagram/` PNG 1080×1350 · `carrousel-systeme-ia-linkedin.pdf`. Ancienne version (boucle en anneau) : `ancienne-version-v2/`.

## Vérifications faites (sources web, 17/11/2026)
- Notion : serveur MCP hébergé, `claude mcp add --transport http notion https://mcp.notion.com/mcp`, authentification via `/mcp`. Fonctionne en offre gratuite selon des sources secondaires, à confirmer.
- Sous-agents Claude Code : `.claude/agents/`, champs `name`, `description`, `tools`, `model` (alias haiku, sonnet, opus).
- Connecteurs claude.ai (Gmail, Agenda) repris dans Claude Code avec le même compte, **mais des bugs sont signalés** (Gmail absent de `/mcp`) : le prompt prévoit le cas.

## Points à vérifier
- Prompt non testé dans Claude Code ; `/loop` et tâche planifiée à confirmer pour la veille du lundi et l'analyse du vendredi.
- Aucun outil de publication LinkedIn : l'utilisateur publie lui-même et saisit les métriques à la main. Le carrousel est livré en texte (le design reste à faire).
- Claude Code n'est pas gratuit (abonnement ou API) ; « gratuits » = Gmail, Agenda, Notion (offre gratuite), web intégré.
- 9 sous-agents et leurs modèles : proposition du scénario, non testée ; aucun gain chiffré.

**Version 4 (retour de Hari, 18/11)** : titre du cas d'usage en très gros (« Contenu LinkedIn : du sujet au post planifié ») ; « Système IA » devient un logo sticker en forme de puce électronique, en haut à gauche, sur les 4 slides (défini dans `build-v3.py`, variable `CHIP`).

**Version 5 (18/11)** : première ligne du titre (« Contenu LinkedIn : ») en bleu nuit foncé dans un badge blanc, pour qu'elle ressorte sur le fond de la page.

**Version 6 (18/11)** : sous-titre « du sujet au post planifié » moins gras. Le PDF passe à **9 pages** : 1 schéma · 2 données d'entrée et outils · 3 les 9 agents et ce qu'ils font · 4 le processus (7 étapes, 3 décisions) · 5 les livrables (6 items, où et comment les recevoir) · 6 à 8 prompt à copier-coller en 3 parties (CTA sur la 8) · 9 **texte du post** (description + 5 hashtags). Angle : « un prompt "fais-moi un post, agis comme un expert, ton vulgarisé" n'est pas un système » ; voici le vrai système (entrées, outils, agents, processus, livrables, boucle). Texte brut du post : `texte-du-post.md`. `carrousel-systeme-ia-linkedin-sans-texte-du-post.pdf` = 8 pages à publier comme document LinkedIn (la page 9 sert de texte à copier dans le post, pas de slide). Version précédente (4 slides) : `ancienne-version-v5/`.

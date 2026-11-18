# Système IA — Prospection : de la demande au rendez-vous (9 pages 4:5, 2160×2700)

Troisième cas du format « Système IA » (après contenu LinkedIn et veille concurrentielle), avec une **logique propre au sujet** : traitement lead par lead (déclenché par chaque demande), pas un lot hebdomadaire.
**Logique du schéma** : 3 entrées (e-mails, formulaire du site, contacts déposés) → Qualificateur (haiku) → Enrichisseur (haiku, web public) → Scoreur (sonnet) → décision **chaud / tiède / froid** → 3 branches (réponse immédiate + 3 créneaux ; réponse + relances J+3 et J+7 ; réponse polie, archivé) → Relecteur (sonnet) → « Conforme ? » (boucle de correction, 2 tours max) → « Vous validez ? » → vous envoyez vous-même depuis Gmail → « Le lead répond ? » (oui : il repart au début ; non : relances, 2 max) → pack livré (fiche lead, brouillon, créneaux, relances, récap du vendredi) → boucle hebdo : statuts (RDV, gagné, perdu) → Analyste (opus) → règles de scoring (learnings.md) → harnais. Mémoire : base Leads (Notion) ; outils : Gmail, Notion, Agenda, web.
**Pages** : 1 schéma · 2 entrées et outils · 3 les 7 agents · 4 le processus (7 étapes, 3 décisions) · 5 les livrables · 6 à 8 prompt à copier-coller en 3 parties (CTA « Commentez SYSTÈME IA » sur la 8) · 9 texte du post + 5 hashtags.
**Fonds variés (couleurs Reflex IA)** : pêche, menthe, ciel, rose, lavande, sable, ciel, **bleu nuit** (page du CTA), pêche. Palette définie dans `GR` / `bgcss()` de `build-prospection.py`.
Fabrication : HTML/SVG, 0 crédit d'image (`build-prospection.py`, rendu `node render.cjs <html> <png>`). Prompts : `prompt-claude-code.md` ; texte du post : `texte-du-post.md`. PDF : `carrousel-prospection.pdf` (9 pages) et `…-sans-texte-du-post.pdf` (8 pages à publier comme document LinkedIn).

## Points à vérifier
- Prompt et système non testés dans Claude Code ; connecteur Gmail parfois absent de `/mcp` ; déclenchement à chaque message (à la demande ou `/loop`) à confirmer.
- Aucun envoi automatique : les agents créent des brouillons Gmail, l'utilisateur relit et envoie. Les relances J+3 et J+7 sont des rappels et des brouillons, pas des envois.
- Enrichissement : informations publiques uniquement ; données personnelles de prospects (RGPD) à encadrer par l'utilisateur (base légale, durée de conservation).
- Critères de score (chaud, tiède, froid) = hypothèses à définir par l'utilisateur ; aucun gain chiffré.

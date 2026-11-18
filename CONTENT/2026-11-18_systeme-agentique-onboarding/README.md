# Système IA — Nouveau client : de la signature au démarrage (4 slides 4:5, 2160×2700)

Sixième cas du modèle « Système IA » (format 4 slides validé le 18/11). **Douleur** : infos manquantes, relances à la main, démarrage de mission qui traîne. **Résultat** : dossier client complet, brief vérifié, kick-off planifié et cadré.
**Structure du schéma (différente des cas précédents)** : un **parcours jalonné dans le temps** (J0, J+1, J+3, J+5) dont les numéros de section forment la colonne vertébrale ; un **cycle d'attente du client** : Vous envoyez → le client répond → Vérificateur de brief → « Brief complet ? » → non : Relanceur (brouillon) → Vous envoyez (2 relances max) → oui : fiche de cadrage → « Vous validez ? » (retour 2 tours max) → mission lancée. Le sens de lecture de la dernière section va de droite à gauche. 5 sections de couleurs distinctes (turquoise, bleu, rose, violet, vert), rôles à gauche en accolades, noms des agents en couleur foncée de leur section, boucle mensuelle Analyste (opus) → règles.
**7 agents** : Préparateur de dossier (haiku), Rédacteur d'accueil (sonnet), Planificateur (haiku), Vérificateur de brief (sonnet), Relanceur (haiku), Synthétiseur de kick-off (sonnet), Analyste (opus). Outils : Gmail, Google Drive, Notion, Google Agenda (gratuits), Claude Code (abonnement ou API).
**Slides** : 1 schéma · 2 détail de chaque section (4 encarts) · 3 un seul prompt (compact) · 4 CTA premium (mot-clé « SYSTÈME IA »). PDF `carrousel-onboarding.pdf` = 4 slides. Texte du post : `texte-du-post.md` (à coller dans le post). Prompt détaillé en 3 parties (à envoyer aux commentaires) : `prompt-claude-code.md`. Fonds : schéma et détail clairs, prompt sable, CTA bleu nuit.
Fabrication : HTML/SVG, 0 crédit d'image (`build-onboarding.py`, rendu `node render.cjs <html> <png>`).

## Points à vérifier
- Prompt et système **non testés** dans Claude Code ; Gmail et Drive parfois absents de `/mcp` (bugs signalés) ; lecture des devis PDF à tester.
- Aucun envoi automatique : brouillons Gmail, accueil et relances compris. Le client répond par e-mail : le système ne se connecte pas à un portail client.
- Les délais J0 à J+5 sont des repères du scénario, pas des durées mesurées ; aucun gain chiffré.
- **Icône Google Drive** : icône « dossier » générique dessinée en SVG (logo officiel non téléchargeable depuis la session).
- Tuto détaillé promis par le CTA : toujours à écrire.

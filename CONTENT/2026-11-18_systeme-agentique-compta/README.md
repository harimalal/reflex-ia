# Système IA — Compta : du justificatif perdu à la clôture (4 slides 4:5, 2160×2700)

Cinquième cas du modèle « Système IA » (format 4 slides validé le 18/11). **Douleur** : justificatifs introuvables, clôture mensuelle faite au dernier moment. **Résultat** : pièces rapprochées du relevé, manquants listés et relancés, récap prêt pour le comptable.
**Structure du schéma (différente des cas précédents)** : deux flux parallèles qui **convergent** (relevé bancaire CSV → Lecteur de relevé ; factures reçues par e-mail → Collecteur de factures) vers le **Rapprocheur**, une **table de rapprochement** visible (mouvement, pièce, statut RAPPROCHÉE / À VÉRIFIER / MANQUANTE), trois traitements selon le statut (Archiviste ; « Vous tranchez » ; Chasseur de pièces), **boucle « la pièce reçue repart au collecteur »**, Contrôleur → « Vous validez ? » (retour 2 tours max) → Rédacteur du récap → mois clôturé, pack livré, boucle mensuelle des corrections → Analyste (opus) → règles. 5 sections numérotées de couleurs distinctes (bleu, turquoise, rose, violet, vert), rôles à gauche en accolades.
**Nouveauté de style** : les **noms des agents IA sont écrits dans la couleur foncée de leur section** (schéma et slide de détail), pour les distinguer des données, des outils et des actions humaines.
**Slides** : 1 schéma · 2 détail de chaque section (4 encarts) · 3 un seul prompt (compact) · 4 CTA premium (mot-clé « SYSTÈME IA »). PDF `carrousel-compta.pdf` = 4 slides. Texte du post : `texte-du-post.md` (à coller dans le post, pas dans le PDF). Prompt détaillé en 3 parties (à envoyer aux commentaires) : `prompt-claude-code.md`.
Fabrication : HTML/SVG, 0 crédit d'image (`build-compta.py`, rendu `node render.cjs <html> <png>`). Fonds : schéma et détail clairs, prompt menthe, CTA bleu nuit.

## Points à vérifier
- Prompt et système **non testés** dans Claude Code ; Gmail et Drive parfois absents de `/mcp` (bugs signalés) ; lecture des PDF de factures (qualité variable selon les scans) à tester.
- **Pas de connexion bancaire** : l'utilisateur dépose l'export CSV du relevé. Données bancaires et factures = **données sensibles** : rester en local, pas de partage, RGPD pour les données de tiers.
- **Aucun conseil comptable ni fiscal** : le système prépare, le comptable décide. Les statuts rapprochée / à vérifier / manquante sont des hypothèses de règles (écart de montant toléré, date proche) à régler avec le comptable.
- Aucun envoi automatique : brouillons Gmail uniquement, relances comprises.
- **Icône Google Drive** : le logo officiel n'a pas pu être téléchargé (accès refusé) ; icône « dossier » générique dessinée en SVG avec le nom « Drive » écrit. À remplacer par le vrai logo si vous le fournissez.
- Exemples de lignes de la table (abonnement logiciel, matériel, déjeuner client) = illustratifs, sans montants ; aucun gain chiffré.

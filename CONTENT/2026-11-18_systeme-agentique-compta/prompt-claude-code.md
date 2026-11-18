# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de clôture mensuelle : rapprocher mon relevé bancaire et mes justificatifs, relancer les pièces manquantes et préparer le récap pour mon comptable. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun mail ne part sans moi. Tu prépares, tu ne donnes aucun conseil comptable ni fiscal : mon comptable décide.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Drive, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail ou Drive n’apparaissent pas, dis-le-moi et propose une alternative. La banque n’est pas connectée : je dépose chaque mois l’export CSV de mon relevé dans le dossier du projet. Explique-moi comment créer le label Gmail « factures » (filtre sur les pièces jointes) et un dossier Drive « Compta » avec un sous-dossier par mois. Teste chaque connexion : lis 3 mails du label, liste le dossier Drive, lis une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 3 bases :
• Pièces : fournisseur, date, montant, lien Drive, mois
• Mouvements : date, libellé, montant, pièce liée, statut (rapprochée, à vérifier, manquante), nombre de relances, mois
• Récaps : mois, statut (à compléter, clôturé), récap


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mon activité, mes catégories de dépenses, mon comptable et le format qu’il préfère, l’écart de montant toléré pour rapprocher, le délai entre deux relances, ce qui est personnel et à exclure. Puis écris CLAUDE.md (une dépense = un mouvement + une pièce, rien d’inventé, jamais d’envoi, aucun conseil fiscal, mes données bancaires ne sortent pas du projet) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• lecteur-releve (haiku) : lit l’export CSV du mois et crée une ligne par mouvement dans Mouvements. Outils : lecture de fichiers, Notion.

• collecteur-factures (haiku) : lit les pièces jointes du label « factures », en tire fournisseur, date et montant, enregistre dans Pièces. Outils : Gmail (lecture), Notion.

• rapprocheur (sonnet) : associe chaque mouvement à sa pièce (même montant, date proche, fournisseur) et pose le statut : rapprochée, à vérifier si plusieurs pièces possibles, manquante si aucune. Outils : Notion.

• archiviste (haiku) : classe chaque pièce rapprochée dans le dossier Drive du mois. Outils : Drive, Notion.

• chasseur-pieces (haiku) : pour chaque pièce manquante, rédige un brouillon de demande au fournisseur ou à moi-même, 2 relances au maximum. Outils : Gmail (brouillons), Notion.

• controleur (sonnet) : vérifie que les montants sont cohérents et repère les doublons. Lecture seule.

• redacteur (sonnet) : écrit le récap d’une page et le brouillon de mail pour mon comptable. Outils : Gmail (brouillons), Notion.

• analyste (opus) : chaque mois, d’après mes corrections, propose 3 règles de rapprochement. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail ni de donner un avis fiscal.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Chaque mois, lecteur-releve et collecteur-factures travaillent en parallèle, puis rapprocheur.
2. Rapprochée : archiviste classe la pièce dans Drive. À vérifier : JE TRANCHE entre les pièces possibles. Manquante : chasseur-pieces prépare un brouillon, JE L’ENVOIE moi-même ; la pièce reçue repart chez collecteur-factures.
3. controleur vérifie : non conforme, retour à l’agent concerné, 2 tours maximum.
4. JE VALIDE ; redacteur écrit le récap pour mon comptable ; JE L’ENVOIE moi-même.
5. Le mois passe à « clôturé » dans Récaps.


ÉTAPE 6 · BOUCLE
Chaque mois, je corrige les rapprochements faux ; analyste propose 3 règles de rapprochement ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop) et le rappel de clôture dans Agenda. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec un faux relevé de 5 lignes (3 rapprochables, 1 avec deux pièces possibles, 1 sans pièce), montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.

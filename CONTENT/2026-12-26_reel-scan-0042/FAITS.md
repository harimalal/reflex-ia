# Faits, n°41 (vérifiés le 26/12/2026)

## La démonstration (`work/demo/`)
Dossier fabriqué par `fabrique.cjs` + `numerise.py` : fournisseurs, client et montants inventés, « document fictif » imprimé sur chaque page. Montants, dates, fichiers et ordre tirés au hasard ; la vérité (`verite.json`) n'a été ouverte qu'après le rangement.

| Ce qui passe à l'écran | Valeur | Preuve |
|---|---|---|
| fichiers | 40 PDF, dont 34 images sans texte | `journal.txt` |
| chrono | **41 s**, de la copie du dossier au tableau | `t0`, `journal.txt` |
| rangés | 37, dans six mois : 12, 7, 4, 4, 6, 4 | `rangé/` |
| à vérifier | 3 : `facture (3) FINAL` (copie exacte), `scan_0042`, `scan_0043` (ticket illisible) | `rangé/tableau.csv` |
| erreurs de lecture | 0 sur 39 lignes comparables ; la 40e est le ticket laissé de côté | `journal.txt` |
| numéro manquant | loyers 14, 15, 16, 18, 19 : il manque le 17 (avril) | `journal.txt` |
| scan_0042 | même facture que `scan_0041` (FA26-311, 486,00 €), tampons « payé » du 20/03 et du 09/04 | les deux PDF |
| trouvé sans que ce soit prévu | deux « Tenue du mois » du Cabinet Orlu en janvier (09/01 et 18/01), même montant | `tableau.csv` |

**Limites à dire** : test fait par Claude Code (Opus 5.6) dans une session en ligne, pas dans l'appli de bureau ; accord donné d'avance, pages lues par planches de dix. La phrase montrée à l’écran résume la consigne suivie ; elle n’a pas été tapée telle quelle dans une session neuve. Le même modèle a semé les pièges puis lu le dossier. Une seule mesure. Chez quelqu'un qui valide chaque action, ce sera plus long.

## Claude Code
| Fait | Source officielle | Lu |
|---|---|---|
| Claude Code est dans l'onglet « Code » de l'appli de bureau, « without using a terminal » | code.claude.com/docs/en/desktop-quickstart | page entière, 26/12/2026 |
| macOS, Windows ; Linux en bêta | idem | idem |
| Offres : Pro, Max, Ultra, Team, Enterprise. Pas l'offre gratuite | idem, et claude.com/pricing | idem |
| Pro : 20 $/mois, ou 17 $/mois payé à l'année (non dit dans la vidéo) | claude.com/pricing | une seule source, 26/12/2026 |
| Ligne sous la zone de saisie : environnement (Local), dossier, mode d'autorisation, modèle | desktop-quickstart, desktop | idem |
| Mode « Manual » : Claude demande avant de modifier un fichier ou de lancer une commande | idem | idem |
| Chaque surface utilise « the same underlying Claude Code engine » | code.claude.com/docs/en/overview | idem |

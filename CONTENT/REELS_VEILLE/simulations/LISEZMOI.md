# Simulations de viewers : cache et calibration

- `cache/<sha>/` : une vidéo = un dossier (empreinte du fichier) avec `raw.jsonl` (100 réponses), `meta.json` (nom, dépenses), `RAPPORT.md`, `retention.png`. Une vidéo déjà testée n'est jamais repayée ; une vidéo modifiée a une nouvelle empreinte, donc un nouveau test.
- Lancer : `CONTENT/REELS_COMMUN/simulation-viewers/simuler-reel.sh <mp4> [nom] [plafond_usd]`. Classement : `python3 CONTENT/REELS_COMMUN/simulation-viewers/classement.py`.

## Calibration (`calibration.csv`) : mode d'emploi pour Hari
1. Après publication, attends 7 jours, puis ouvre les statistiques du reel dans Instagram (Insights du reel).
2. Dans `calibration.csv`, sur la ligne du reel, recopie : `date_publication`, `vues`, `retention_3s_reelle_pct` (« Rétention » à 3 s si affichée, sinon laisse vide), `duree_moy_regardee_s` (durée moyenne de visionnage), `enregistrements`.
3. Ne touche pas aux colonnes `*_simule*` (remplies automatiquement).
4. Dès que 5 reels ont leurs vraies stats : `python3 CONTENT/REELS_COMMUN/simulation-viewers/calibration.py` calcule si la simulation classe les reels dans le même ordre que la réalité (ρ > 0,6 = fiable ; < 0,3 = à ne plus suivre).
5. Pour ajouter les nouveaux reels simulés au fichier sans effacer ce que tu as saisi : `python3 CONTENT/REELS_COMMUN/simulation-viewers/calibration.py --init`.

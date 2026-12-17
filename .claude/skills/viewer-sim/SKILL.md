---
name: viewer-sim
description: Simule GRATUITEMENT des viewers Instagram sur un reel (rétention et engagement) avec des sous-agents Claude, sans aucun appel payant à l'API Google. À utiliser après controle-reel.sh et avant de livrer un reel à Hari, ou quand il demande « tester la rétention / l'engagement ». Un viewer = un sous-agent isolé avec son persona.
---

# Simulation gratuite de viewers (sans API payante)

Décision de Hari (17/12/2026) : plus de simulation payante via l'API Google (`simuler-reel.sh` est verrouillé). On utilise des **sous-agents Claude**, comptés dans l'abonnement, sans facture externe.

## Principe
1. `prep.sh <reel.mp4> <dossier> [voix.txt]` : images à 0,5 s sur les 6 premières secondes puis toutes les 2 s, en planches de contact horodatées + texte de la voix (SCRIPT.md / voice-report.json). Aucun appel externe.
2. **Un viewer = un sous-agent** (`Agent`, type général, contexte vierge), lancé avec UNIQUEMENT : son persona (`CONTENT/REELS_COMMUN/simulation-viewers/personas.json`, une entrée), le chemin des planches et le texte de la voix si le son est actif (sinon : images seulement, pas de texte de voix). Jamais les réponses des autres, jamais le nom du reel ni qu'il s'agit d'un test, jamais la référence n°28.
3. Consigne du viewer (anti-complaisance) : tu scrolles Instagram, la plupart des reels sont swipés en < 3 s, swiper ne coûte rien ; réponds d'abord à quelle seconde tu swipes (ou « fin »), puis rewatch, raison du départ, moment fort, like / save / share / comment (+ texte) / follow, ce que tu retiens, compréhension du CTA. Sortie JSON stricte.
4. Lancer en lots de 10 sous-agents en parallèle ; mélanger l'ordre ; enregistrer le JSON brut de chaque viewer.
5. Agréger (rétention 3 s / 6 s, % vu, complétion, engagement, top raisons de départ, par segment cible/hors cible, son coupé/son). `python3 CONTENT/REELS_COMMUN/simulation-viewers/analyse.py` accepte déjà ce format JSON.

## Nombre de viewers (le coût est la limite d'usage Claude, pas des dollars)
- Test rapide d'un reel : **20 viewers** (10 cibles non-tech, 4 autres, 6 hors cible, dont 6 son coupé).
- Comparaison sérieuse A/B : 40 viewers par version, mêmes personas.
- Annoncer le nombre avant de lancer. Ne pas dépasser 40 par vidéo sans accord de Hari.

## Limites à dire à Hari (honnêtes)
- Claude **ne perçoit pas l'audio** : le viewer lit la voix en texte et voit les images (0,5 s au début, 2 s ensuite). Il juge donc moins bien le rythme de la voix, les bruitages et les micro-mouvements entre deux images. Le son coupé est simulé en retirant le texte de la voix.
- Un modèle qui joue 20 personnes n'est pas 20 personnes : les profils se ressemblent plus qu'en vrai, et les taux d'engagement sont trop hauts. Utile pour **comparer deux versions** et **repérer les passages qui font décrocher**, pas pour prédire des vues.
- La seule vraie mesure reste Instagram : remplir `CONTENT/REELS_VEILLE/simulations/calibration.csv` après publication.

# Veille Shorts / Reels / TikTok (procédure, 11/12/2026)

Complète le skill `veille-youtube` (vidéos longues ≥ 240 s, synchronisé, non modifié). Français, concis, sans emoji, aucun chiffre inventé.

## Avant toute veille : demander le format à Hari (AskUserQuestion)
Plateformes (YouTube Shorts / Instagram / TikTok), type (reels courts ≤ 60 s ou vidéos longues), niche, nombre d'idées voulues, sortie attendue (rapport, idées, reels produits).

## YouTube Shorts
Même méthode que le skill (Claude in Chrome connectée AU DÉMARRAGE de la session, onglet youtube.com ; pas de WebFetch ni de curl sur YouTube) : requête filtrée Shorts, durée ≤ 60 s, âge ≤ 365 j, vues ≥ 500, abonnés connus ; ratio = vues/abonnés ; vitesse relative = vues par mois / abonnés ; classement du meilleur au moins bon.

## Instagram et TikTok (outils vidIQ, payants)
`vidiq_instagram_tiktok_outlier_search` (reels/vidéos qui surperforment), `vidiq_instagram_account_discovery` et `vidiq_tiktok_account_discovery` (comptes d'une niche), `vidiq_watch_shortform_content` (lire un reel ou un short), `vidiq_tiktok_trending_sound_search` (sons tendance). Coût 5 à 10 crédits par recherche ; solde vérifié par `vidiq_balance` (0 crédit jusqu'au 15/12/2026). Un lien donné par Hari s'importe gratuitement avec `vidiq_video_upload`.

## Sortie
Par vidéo : lien, vues, abonnés, durée, crochet (3 premières secondes), structure, son tendance. Puis : ce qui revient chez les meilleures, 5 à 10 idées de reels Reflex IA (accroche + format adapté + faits à sourcer chez nous), sans copier images, texte ni voix. Idées retenues dans `CONTENT/REELS_FILE/file.json`.

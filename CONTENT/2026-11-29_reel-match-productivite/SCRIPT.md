# Reel n°12 — Le match : outils IA de productivité

Même format que le n°11 (« Le match », outils vidéo). Mode direct, sans validation intermédiaire.
Livrable : `CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-12.mp4` et `couverture-reel-instagram-reflexia-12.png`.

## Source unique
`src/content/blog/compare_2026-08-06_productivite-collaboration-ia-2026.md` (« Productivité IA (2026) : ClickUp, Notion ou Slack ? »). Chaque match reprend le premier outil que l'article cite pour l'usage ou le profil. Les pièges viennent de son bloc « Red flags à éviter ».

| Partie | Besoin / métier → outil |
|---|---|
| Si tu veux… prends ça | Docs et wiki → Notion · Tâches et projets → ClickUp · Brainstorm → Miro · Présentation → Gamma · Parler à ton équipe → Slack · Base de données → Airtable |
| Selon ton métier | Startup → ClickUp · Équipe éditoriale → Notion · Designer → Miro · Direction de projets → Monday.com · Fondateur solo → Gamma · Support client → Loom |
| Attention aux pièges | Loom → facture qui explose · ClickUp → invités devenus payants · Monday.com → 3 sièges minimum · Airtable → sièges ajoutés sans prévenir |

Limites :
- Asana est dans l'article, mais seulement en second choix : il n'est pas dans la colonne.
- Aucune note ni aucun prix à l'écran.
- Gamma n'a pas de logo disponible hors ligne : il apparaît en initiale violette. Les 7 autres logos sont les vrais (`@iconify-json/logos`).

## Texte lu (Gemini TTS, voix Charon, tempo 1,16)
1. Tu veux t'organiser avec l'IA, mais tu ne sais pas quel outil prendre ? Voilà le match ! *(sur la couverture)*
2. Tes docs et ton wiki ? Notion. Tes tâches et tes projets ? ClickUp. Un brainstorm ? Miro. Une présentation ? Gamma. Parler à ton équipe ? Slack. Une base de données ? Airtable.
3. Et selon ton métier.
4. Startup ? ClickUp. Équipe éditoriale ? Notion. Designer ? Miro. Direction de projets ? Monday. Fondateur solo ? Gamma. Support client ? Loom.
5. Et attention aux pièges.
6. Loom peut faire exploser ta facture. ClickUp fait payer tes invités. Monday impose trois sièges minimum. Et Airtable ajoute des sièges sans prévenir.
7. Tu veux le match pour tes outils ? Commente « match », et je t'envoie le comparatif !

## Mise en page (plus d'espace que le n°11)
- Étiquette de page à 292 px.
- Cases à partir de 440 px : 328 × 352 px (pièges 328 × 537 px), logos de 150 px (pièges 200 px), intitulés en 40 px, noms en 34 px.
- Colonne d'outils : logos de 92 px.
- Retour de Hari : pas de bande blanche ni de dégradé sous les titres, le fond pastel (avec ses ronds flous qui dérivent) monte jusqu'en haut.
- Instants des questions et des noms d'outils mesurés sur les silences de la voix (`ffmpeg silencedetect`).

## Couverture
Photo Unsplash `OZNGkvw0keQ` de Jakub Żerdzicki (licence Unsplash, téléchargement enregistré) : tableau kanban sur tablette. Retour de Hari : « plus mode Trello, collaboration, dashboard Monday ». Dessus : titre « Outils IA / de productivité », les 8 logos dans des carrés blancs et la pastille « Si tu veux ça → prends ça ». La vidéo s'ouvre sur la couverture, et la voix démarre dessus.

## Contrôles
`qa.cjs` vert (« 3 » autorisé : 3 sièges minimum) · 0 chevauchement sur 471 instants · 0 texte qui déborde · 0 logo sur un texte · 47,1 s · −14,1 LUFS · freezedetect 0 · transcription 0,991.

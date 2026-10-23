# Fiche d'atomes — Combien coûte OpenClaw ? Prix réel et alternatives (2026)

Source : src/content/blog/blog_2026-10-23_combien-coute-openclaw-prix-reel-alternatives-2026.md (publié le 2026-10-23).
Statut général : **compilé** (synthèse de guides et de sources publiques, aucune mesure sur notre installation).

## Faits chiffrés
- A1 · OpenClaw est gratuit, licence MIT, environ 392 900 étoiles sur GitHub · compilé · GitHub, relevé le 23/10/2026
- A2 · Avec Claude Opus ou GPT-5.4 et le heartbeat par défaut : 200 à 260 $ par mois · compilé · une source
- A3 · Hébergement : 4 à 25 $ par mois pour un serveur autogéré, 0 $ sur une machine existante · compilé · plusieurs guides
- A4 · Le modèle représente plus de 90 % du total · compilé · un guide de coût
- A5 · Gemini 2.5 Flash Lite : 1 à 3 $ par mois · compilé
- A6 · Usage personnel léger : 6 à 13 $ par mois (CometAPI), environ 7 $ (Fast.io) ; usage intensif : 100 à 500 $ et plus · compilé
- A7 · isolatedSession + lightContext : un réveil passe de l'ordre de 100 000 tokens à quelques milliers · compilé · guide de mai 2026
- A8 · Heartbeat toutes les 10 minutes = 144 réveils par jour ; toutes les heures = 24 · arithmétique
- A9 · À 100 000 tokens par réveil et 144 réveils : 14,4 millions de tokens par jour ; à 3 000 tokens (hypothèse de l'auteur pour « quelques milliers ») : 432 000 ; rapport de 33 · arithmétique, 3 000 = supposé
- A10 · Sur un an : 7 $ par mois ≈ 84 $ ; 100 $ par mois = 1 200 $ ; 500 $ par mois = 6 000 $ · arithmétique
- A11 · La majorité des guides de coût sont publiés par des hébergeurs ou des vendeurs d'API · constat de l'auteur
- A12 · Koi Security : 341 skills malveillantes sur 2 857 auditées sur ClawHub · compilé
- A13 · Hermes Agent : environ 256 500 étoiles, licence MIT · compilé
- A14 · Une boucle de 900 appels signalée dans le tracker d'OpenClaw (issue #159329) · compilé

## Verdict
- Indépendant à l'aise avec un terminal : VPS à 4-10 $ + modèle économique, budget visé 6 à 13 $ par mois.
- Entrepreneur qui veut zéro serveur : Manus, puis Perplexity Computer si le besoin est régulier.
- Déjà sur OpenClaw, facture qui monte : régler le heartbeat d'abord, puis tester Hermes avec --dry-run.

## Pièges
- Modèle premium + réglages par défaut.
- Aucun plafond de dépense chez le fournisseur d'API.
- Hébergement à 4 $ qui passe à 10-12 $ au renouvellement.

## Pépite
Le contexte envoyé à chaque réveil pèse plus que le choix du modèle.

## Règle à retenir
Fixer la limite de dépense chez le fournisseur d'API avant de brancher quoi que ce soit sur ses messageries.

## Lien
URL : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/

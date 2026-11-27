# BRIEF — Reel n°8 « Content Factory : 1 article → tous tes posts » (pub pour le système)
# Skill : reel-histoire (appmee, branche claude/skill-reel-histoire). Source : la chaîne réelle du dépôt pour l'article « Combien coûte OpenClaw ? » (`CONTENT/2026-10-23_combien-coute-openclaw-prix-reel-alternatives-2026/`).
# Statut : EN ATTENTE D'ACCORD SUR LE TEXTE. Rien n'est produit : ni voix, ni rendu, ni son.

## 1. Angle (choisi par Hari)
Pub pour le système **Content Factory** : à partir d'**un seul article**, on obtient **tous les posts** (LinkedIn, X, carrousel), sans rien inventer. Format ≈ 60 s comme les reels 5 à 7. CTA à mot-clé : **« contenu »**.

## 2. Ce que le dépôt établit (mesuré, avec l'article OpenClaw)
| Étape | Fichier réel | Ce qu'on peut montrer |
|---|---|---|
| Article source | page réelle du site (capture déjà faite, `assets/pc3/article.jpg` du reel n°6) | l'article « Combien coûte OpenClaw ? » |
| Fiche d'atomes | `atomes.md` : **14 faits** (A1–A14), chacun avec son statut (compilé, arithmétique) et sa source | quelques lignes réelles (ex. « A6 · usage personnel léger : 6 à 13 $ par mois · compilé ») |
| Fiche de position | `positions.md` : thèse, verdict par profil ; « position proposée par Claude, **à valider ou renverser par Hari** » | un extrait |
| Post LinkedIn | `linkedin.md` : 1 post, 1 386 caractères | les premières lignes réelles |
| Fil X | `x.md` : 1 fil de 6 posts + 1 post seul | les 3 premiers posts réels |
| Carrousel | `carrousel/` : **7 slides**, exportées en 4 formats (Instagram, LinkedIn PDF, Pinterest, TikTok) | swipe des 7 slides réelles |
| Contrôle | `node scripts/content-qa.mjs <dossier>` → « ✓ VERT — 0 erreur(s), 0 avertissement(s) » ; **un chiffre absent de `atomes.md` est refusé** (règle du skill) | le vrai résultat du contrôle, relancé à la production |

## 3. Schéma (≈ 60 s, plafond 90 s) — démo plein cadre façon site, curseur, clics, swipes ; l'élément cliqué ressort ; sans cadre jaune ; fonds actuels
| Scène | Ce qu'on voit | Voix |
|---|---|---|
| 1. Ouverture (≈ 6 s) | l'article réel + un mur de posts qui en sortent | accroche |
| 2. La fiche (≈ 10 s) | fiche d'atomes : faits réels avec statut et source | « les faits, chaque chiffre avec sa source » |
| 3. La position (≈ 6 s) | extrait de `positions.md` + mention « à valider » | « une position proposée, je valide » |
| 4. Trois fabriques (≈ 20 s) | LinkedIn (vrai texte), fil X (vrais posts), carrousel (swipe des 7 slides) | un format par phrase |
| 5. Le contrôle (≈ 9 s) | terminal : vrai « VERT — 0 erreur(s) » | « un chiffre absent de la fiche est refusé » |
| 6. CTA (≈ 7 s) | « Commente contenu » | mot-clé |

## 4. Ce que la vidéo n'affirmera pas
Aucune donnée d'audience, de gain de temps ou de coût de production pour les posts. Les chiffres montrés (6 à 13 $, 144 réveils…) sont **ceux de l'article**, statut « compilé » : ils ne sont pas lus à la voix, juste visibles dans la fiche. Le contrôle vérifie que les chiffres viennent de la fiche, **pas qu'ils sont vrais**. « Sans rien inventer » = « chaque chiffre vient de la fiche ». « Tous tes posts » = LinkedIn, X et carrousel (pas de vidéo).

## 5. Durée, coût, ton
≈ 11 phrases de voix facturées (Gemini TTS, Charon, `gemini-3.8-flash-tts`) ; rendu local ; aucune image générée (captures et fichiers réels) ; ton « ami », tempo 1,16 ; sans musique, bruitages bas (`--sfx 0.3`) ; « REFLEX·IA » en haut au milieu ; une seule étiquette à la fois.

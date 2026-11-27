# SCRIPT — Reel « Comment j'ai comparé les outils IA en 28 comparatifs » (78,6 s, 1080×1920, 30 fps)

Skill : reel-histoire (5e essai). Source : artefact « Comparatif Factory » (04/10/2026), croisé avec `SKILL_COMPARATIF_FACTORY.md`, `Comparatif Outils/PUBLISH_QUEUE_COMPARATIFS.md` et les 28 fichiers `src/content/blog/compare_*.md`. Décisions de Hari : playbook « Comparatif Factory », hook C → A → B, affiliation seulement dans ce fichier. Voix : Google Gemini TTS, voix Charon, modèle `gemini-3.8-flash-lite-tts`. Rendu 100 % local ; aucune image générée : le tableau, les cas d'usage et les profils sont les vrais éléments d'**un seul comparatif publié, « Voix IA : TTS et clonage vocal »**, captés sur le site construit en local (`npm run build`).

## Texte lu (16 phrases)
t0 Chaque outil IA se dit le meilleur.
t0b Le tableau, lui, les note tous sur les mêmes critères.
t1 Comment choisir un outil IA sans lire dix sites ?
t2 J'ai fait vingt-huit comparatifs, avec un tableau noté pour chacun.
s1 Un moteur fabrique chaque comparatif.
s2 Le moteur part d'une source déjà notée : quatre critères, un score sur vingt, le prix, les avis.
s3 Puis le comparatif est reformaté en dix sections, vérifié, et publié seulement si le build passe.
s4 Règle du moteur : aucune note, aucun prix et aucun avis ne sont inventés.
tb1 D'abord, un tableau : les outils, leurs notes sur vingt, le prix et les avis.
tb2 Ici, les voix IA : ElevenLabs en tête, à dix-sept sur vingt.
u1 Ensuite, ce que les utilisateurs créent avec ces outils : six cas d'usage, chacun avec les outils qui vont avec.
pf1 Et pour chaque profil, l'outil le plus adapté : créateur YouTube, équipe formation, développeur, agence de doublage.
n1 Vingt-huit comparatifs, d'août à octobre.
n2 Dans chacun : six cas d'usage, et entre six et huit profils.
n3 Les notes viennent de mes sources, pas d'un test indépendant.
k1 Abonne-toi pour plus d'astuces IA : sans compétences techniques, rapides, et terriblement efficaces.
Retouches après validation, pour la synthèse vocale : s2 et s3 (« Il part » entendu « Ils partent »), n2 (« six à huit » entendu « six SaaS »), s4 (transcription tronquée).

## Sources des nombres
| Nombre | Source | Statut |
|---|---|---|
| 28 comparatifs, d'août à octobre | 28 fichiers `compare_*.md` (tous `format: "guide"`) ; 17 en août, 5 en septembre, 6 en octobre 2026 | mesuré par comptage |
| 6 cas d'usage par comparatif | cartes `cmp-content-card` : 6 dans chacun des 28 (168 en tout) | mesuré par motif HTML |
| 6 à 8 profils par comparatif | cartes `cmp-profile-card` : 6 à 8 par comparatif (178 en tout) | mesuré par motif HTML |
| 17/20, ElevenLabs en tête | tableau du comparatif « Voix IA » (rang 1) | lu sur la capture |
| 4 critères, score sur 20, 10 sections | `SKILL_COMPARATIF_FACTORY.md` et captures | règle du moteur / mesuré sur la capture |

Écartés : « 1 comparatif par jour » (artefact) et « 2 par jour, 18 h et 19 h » (en-tête de la file) : la cadence réelle est de 28 comparatifs en 82 jours ; 25 « Publié le » dans la file (28 fichiers) ; plus de 200 outils (213 noms dans le champ `outils`, non dédoublonnés) : non repris.

## Ce qui vient de Hari, non sourcé dans le dépôt
- « Chaque outil IA se dit le meilleur » et « sans lire dix sites » (formulations d'accroche) ; « par métier » = les profils des comparatifs (créateur YouTube, équipe formation, développeur, agence de doublage) ; CTA : formule des reels précédents.

## Limites
- **Les scores viennent de la notation des comparatifs sources de Reflex IA** (recherche web : notes G2/Capterra, prix, avis), **pas d'un test indépendant** : dit à l'écran et à la voix.
- **Affiliation (non dite dans la vidéo, sur décision de Hari)** : les sources s'appellent `comparatif_affiliation_*` et 6 des 28 articles mentionnent des programmes d'affiliation (ex. une commission d'affiliation). À savoir pour tout lecteur.
- Prix et notes datés d'août à octobre 2026, susceptibles d'avoir changé.
- « Aucune note, aucun prix, aucun avis inventés » : règle du moteur, pas une vérification ligne par ligne.
- Un seul comparatif est montré (« Voix IA ») : choisi parce que son tableau est bien trié par score ; **2 tableaux sur 28 ne sont pas strictement triés** (« Rédaction & Copywriting IA » : Rytr 12/20 au-dessus de Frase.io et Grammarly à 13/20 ; « LLM & modèles » : deux sections). Défaut non corrigé ici.
- Aucune donnée d'audience, de clics ou de revenus.
- Son non écouté par moi ; à vérifier : « ElevenLabs », « build », « Claude Code ».
- Fenêtres des résultats agrandies à la demande de Hari (cadres de 1 000 px sur 1 150 ; tableau à l'échelle 1,5 avec balayage horizontal des colonnes puis retour sur la 1re ligne surlignée ; cas d'usage et profils à l'échelle 0,98 avec défilement ; scènes allongées à 9 s). Version précédente gardée en local : `out/reel-comparatif-factory-v1-petites-fenetres.mp4`.

## Contrôles
`qa.cjs` vert · −14,1 LUFS (crête −1,1 dBFS, après agrandissement) · 0 image figée > 1,2 s · durée 78,6 s (plafond 90 s) · transcription du mixage final : 0,968 par mots (écarts : pluriels et singuliers) · synthèse vocale : 16 + 3 + 1 appels.

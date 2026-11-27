# SCRIPT — Reel « 28 comparatifs » (v5) — ton copain, caméra Prezi, critères sur les vrais tableaux
Skill : reel-histoire (appmee, branche `claude/skill-reel-histoire`). Source : les 28 comparatifs publiés dans le dépôt Reflex IA + ce que Hari dit.
Fichier : `out/reel-comparatif-factory-v5.mp4` (non versionné ; **sans musique**, voix + petits bruitages synchronisés, Hari ajoute sa musique) · 1080×1920 · 30 i/s · **54,7 s** (86,8 s en v4) · −14,1 LUFS (crête −1,3 dBFS) · aucune image figée plus de 1,2 s · aucun texte qui en chevauche un autre (547 instants, toutes les 0,1 s) · transcription du mixage final comparée par mots : **0,966** (voir « Contrôles »).
Voix : Gemini TTS, voix Charon, **modèle `gemini-3.8-flash-tts`** (le modèle « lite » a atteint son plafond du jour) ; 11 phrases facturées ; **voix légèrement différente des reels de ce matin** ; accélérée de 16 % (`tempo` 1,16), silences de 0,08 s.
**Lecture de la consigne de Hari** : sa relance « Tu m'as changé l'autre vidéo… j'ai demandé de changer une autre vidéo [déjà faite] » a été prise comme **le feu vert** pour produire cette vidéo sans attendre la validation du texte (`TEXTE_A_VALIDER.md` v4, qui reflétait sa dictée). Sa dictée sur les critères était confuse : interprétée comme « dire que les critères ne sont pas les mêmes selon le type d'outil, et les montrer directement sur les vrais tableaux ».

## Texte lu (mot pour mot)
1. Voilà ce qu'on obtient : un comparatif complet, pour chaque type d'outil IA !
2. Et j'en ai fait vingt-huit !
3. Chaque outil IA se dit le meilleur. Moi, je trie pour toi.
4. Je les ai faits avec un skill et un système, pas avec une simple demande à ChatGPT ou à Claude : ça reste superficiel.
5. Et attention au piège : les critères ne sont pas les mêmes selon le type d'outil ! *(la synthèse a lu « aux pièges »)*
6. Pour la voix IA, la qualité, le clonage, les langues. Pour le code, l'autonomie, l'éditeur.
7. Chaque outil est noté sur vingt, avec le prix et les avis !
8. Ensuite, ce que les gens créent avec : six cas d'usage, avec les bons outils.
9. Et pour chaque profil, l'outil le plus adapté : créateur, équipe, développeur, agence.
10. Attention : les notes viennent de mes sources, pas d'un test indépendant.
11. Tu veux le même système pour tes besoins ? Commente « comparatif », et je t'envoie le système IA pour l'adapter à ta sauce !

Écran seulement (non lu) : « Un comparatif complet » · « 28 comparatifs » · « Skill + système, pas une simple demande » · « Voix IA : qualité · clonage · langues » · « Code : suggestions · autonomie · éditeur » · « Notes sur 20 / Prix / Avis » · « 6 cas d'usage » · « Un outil par profil » · « Notes = mes sources » · « Commente « comparatif » » · « Tu veux le même système ? ».

## Mise en scène
- Ouverture : **un vrai comparatif** (Voix IA, version ordinateur, 1 280 px) : zoom avant fort sur le titre, puis dézoom ; « REFLEX·IA » en haut au milieu ; **aucune apparition/disparition** : caméra sur une toile (zoom, dézoom, glissement), scènes poussées verticalement.
- **Mur des 28** : vignettes réelles du haut de chacun des 28 comparatifs, travelling puis zoom.
- **Skill + système / simple demande** : deux cartes (rouge barrée / verte), constat de Hari.
- **Critères sur les vrais tableaux** : les 3 tableaux (voix IA, code, CRM) posés sur la toile, **les colonnes de critères surlignées dans les vrais tableaux** (positions mesurées dans la page), zoom sur Voix IA (Qualité, Clonage, Langues) puis glissement vers Code (Suggestions, Agentique, IDE) ; plus de page blanche avec une liste.
- Tableau : zoom sur la colonne Score /20, la ligne 1, Gratuit · Prix, Avis ; cas d'usage et profils : zoom et glissement sur les vraies grilles ; limite sur fond de tableau flouté ; CTA : mot-clé « comparatif » tapé dans une bulle.

## Sources des nombres et des critères
| Élément | Source | Statut |
|---|---|---|
| 28 comparatifs, d'août à octobre | 28 fichiers `compare_*.md` (tous `format: "guide"`) ; 17 en août, 5 en septembre, 6 en octobre 2026 | mesuré par comptage |
| 6 cas d'usage par comparatif | cartes `cmp-content-card` : 6 dans chacun des 28 (168 en tout) | mesuré par motif HTML |
| 6 à 8 profils par comparatif | cartes `cmp-profile-card` : 6 à 8 par comparatif (178 en tout) | mesuré par motif HTML |
| Critères des 3 exemples | en-têtes des tableaux publiés : Voix IA = Qualité · Clonage · Langues · Prix ; Assistants de code = Suggestions · Agentique · IDE · Prix ; CRM & marketing = CRM & Pipeline · Marketing auto. · IA native · Prix | lus sur les pages ; chaque page explique ses 4 critères dans un encart « 4 critères pour choisir votre… » |
| « notes sur vingt » | colonne « Score /20 » des tableaux | lu sur les captures |

Écartés : « 1 comparatif par jour » (artefact) et « 2 par jour » (en-tête de la file) : cadence réelle 28 comparatifs en 82 jours ; 25 « Publié le » dans la file (28 fichiers) ; 213 noms d'outils dans le champ `outils` (non dédoublonnés) ; « 4 critères, score sur 20 » et « 10 sections, build » (retirés de la voix à la demande de Hari).

## Ce qui vient de Hari, non sourcé dans le dépôt
- **Phrase 4 (« un skill et un système » face à « une simple demande à ChatGPT ou à Claude, superficielle ») : constat de Hari, non testé ici** ; la vidéo ne dit rien sur les capacités de ChatGPT ou de Claude au-delà de son expérience. Phrase 5 (critères différents selon le type d'outil) : formulation de Hari, étayée par les en-têtes de tableaux publiés.
- « Chaque outil IA se dit le meilleur » (rhétorique) ; « pour chaque type d'outil IA » (28 comparatifs, un par type) ; « je trie pour toi ».
- **CTA** : « Commente « comparatif »… je t'envoie le système IA » = promesse de Hari ; **le système envoyé n'est pas nommé** (je ne sais pas quel fichier c'est).

## Limites
- **Les scores viennent de la notation des comparatifs sources de Reflex IA** (recherche web : notes G2/Capterra, prix, avis), **pas d'un test indépendant** : dit à l'écran et à la voix.
- Prix et notes datés d'août à octobre 2026, susceptibles d'avoir changé.
- **5 tableaux sur 28 ne sont pas strictement triés par score** (Rédaction & Copywriting, LLM, Plateformes IA natives, Moteurs de recherche IA, Outils GEO) ; les 3 exemples montrés (voix IA, assistants de code, CRM) sont triés. Défaut des pages non corrigé ici.
- 3 comparatifs détaillés sur 28 ; les tableaux, cas d'usage et profils montrés en grand viennent de « Voix IA » (et « Assistants de code » pour une grille) ; les 28 vignettes sont le haut de page réel de chacun.
- **Affiliation (non dite dans la vidéo, décision antérieure de Hari)** : 6 des 28 articles mentionnent des programmes d'affiliation.
- Aucune donnée d'audience, de clics ou de revenus. Son non écouté par moi ; rendu non vu sur téléphone.
- La fin « Commente comparatif » **remplace** le « Abonne-toi pour plus d'astuces IA… » (consigne de Hari).

## Contrôles
`qa.cjs` vert (nombres autorisés 28, 20, 6) · 0 chevauchement sur 547 instants · ffprobe 1080×1920 / 30 i/s / 54,7 s · −14,1 LUFS · freezedetect (n=0,0008, d=1,2 s) : 0 · transcription du mixage final : 0,966 par mots ; **les seuls écarts sont des écritures de nombres** (« vingt-huit » écrit « 28 », « vingt » écrit « 20 », « six » écrit « 6 ») et « au piège » lu « aux pièges » : le contenu est conforme.

## Pipeline (depuis ce dossier, `GOOGLE_API_KEY` en variable d'environnement, jamais affichée)
`python3 -I tts.py $W` → `python3 -I plan.py` → `node events.cjs` → `node qa.cjs` → `node synth.cjs $W` → `node render.cjs --out out/reel-muet.mp4 --frames $W/frames --workers 4` → `python3 -I mix.py $W out/reel-muet.mp4 out/reel-comparatif-factory-v5.mp4 --sans-nappe`
Captures : `assets/pc/` (tableau, cas d'usage, profils de Voix IA, Code, CRM en version ordinateur ; page d'ouverture ; `mur/` : 28 vignettes ; `tableaux.json` : positions des en-têtes). Anciens fichiers de la v4 : `story-v4.html`, `story-v4.json`, `TEXTE_A_VALIDER-v1…v3.md`.

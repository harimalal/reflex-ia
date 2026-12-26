# SCRIPT, n°39 « Édition spéciale : Claude, décembre »

Structure : compte à rebours (S1) et chute en miroir. Durée réelle : 40,5 s, montée sur la vraie voix (`son/plan.py`).
**Boucle finale** : « Tu tapes encore tout à la main ? » ↔ « Alors, tu tapes encore ? Tu parles ! », même une, même cadre ; les mains tiennent une tasse.

| Temps réel | Voix (Sadachbia, une prise) | Écran | Geste | Son |
|---|---|---|---|---|
| 0,0–1,55 | Tu tapes encore tout à la main ? | couverture (la une), puis TU TAPES ENCORE ? tapé en 1,1 s | la couverture s'arrache, une lettre par frappe | machine à écrire, clochette |
| 1,55–6,0 | En décembre, Claude a appris quatre choses. La dernière te libère les mains. `[RELANCE]` | 4, 3, 2, et le 1 caché | affichettes qui tombent, volet qui se soulève | papier |
| 6,0–10,4 | Quatre. Ta boîte perso, ta boîte pro ? Claude fouille les deux d'un coup. | DEUX BOÎTES, UNE QUESTION ; Bêta, Free, Pro et Max | deux feuilles se rejoignent, loupe | glissé |
| 10,4–13,4 | Ce soir, demande-lui qui attend ta réponse. `[RELANCE]` | LÉA ATTEND, entouré ; la demande à copier ; « Bonjour Léa, ton devis est prêt. Je te l'envoie ce soir. » ; RÉPONSE PRÊTE | l'annonce se détache, la réponse se tape, le tampon tombe | crayon, frappe, tampon |
| 13,4–20,2 | Trois. Il te manque un présentoir ? Décris-le. Claude le dessine en trois D, avec le patron à découper. `[RELANCE]` | TON PRÉSENTOIR, EN CARTON ; Bêta, Pro, Max et Ultra | l'objet fini d'abord (0,6 s), il s'ouvre en patron, ciseaux, il se replie, cartes | carton, ciseaux |
| 20,2–26,1 | Deux. Un client parle espagnol ? Pose ton téléphone entre vous. Claude traduit, à voix haute. `[RELANCE]` | ¿Cuánto cuesta? / Combien ça coûte ? | plan qui se déplie, mains face à face | plis |
| 26,1–29,5 | Et la une. Garde une touche enfoncée, parle. `[RELANCE]` | GARDE UNE SEULE TOUCHE ; ctrl, touche de droite, Mac : cmd de droite ; Même dans l'offre gratuite ; Bêta, déploiement progressif, appli d'ordinateur | les touches s'envolent, l'index appuie | touches, clac |
| 29,5–34,5 | Claude écrit là où est ton curseur. Tu te reprends ? Il corrige. | « jeudi, euh non, vendredi » devient « vendredi » ; Réglages › Application de bureau › Dicter partout | ruban de voix, encre lettre à lettre ; la main lâche la touche, la consigne reste 2,5 s | frappe douce |
| 34,5–37,4 | Alors, tu tapes encore ? Tu parles ! | TU PARLES ! collé sous le titre du début | la page revient, une tasse dans les mains | page, tampon |
| 37,4–40,5 | Commente DÉCEMBRE, et je t'envoie la fiche. | coupon-réponse | la machine s'en va, le coupon se pose | tampon, clochette |

Relances : 4,3 ; 10,6 ; 13,4 ; 20,2 ; 26,1 s (écart maximal 6,8 s). Chute à 36,2 s, soit 89 % de la durée.

## Écarts avec la planche validée
- « te rend tes mains » devient « te libère les mains » : deux prises de suite étaient mal comprises à la transcription.
- « Même dans l'offre gratuite » n'est plus dit, mais écrit.
- Le CTA perd « quoi demander, et où cliquer » pour tenir en 3 s. La légende le dit.

## Simplifications assumées
- « Claude a appris quatre choses » : quatre retenues parmi les nouveautés du mois.
- « Il corrige » : vrai avec le nettoyage de la dictée, activé par défaut.
- « Là où est ton curseur » : presque partout ; pas dans un terminal, un champ de mot de passe ni un gestionnaire de mots de passe.
- « Avec le patron » : le modèle 3D est la sortie normale ; le patron imprimable se demande.

## Corrections après critique (CRITIQUE.md, points 1 à 13)
- Superpositions : `rendre()` dans `video/papier.js` empile les papiers par rang explicite et non plus par hauteur. Un papier du dessus ne peut plus être traversé.
- Manches prolongées hors cadre (`work/decoupe.py`, fonction `prolonge`). Anneaux des ciseaux percés.
- « RÉPONSE PRÊTE » et non « RÉPONDU » : Claude prépare la réponse, tu l'envoies.

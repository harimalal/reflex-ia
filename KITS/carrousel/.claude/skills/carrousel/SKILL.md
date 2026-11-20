---
name: carrousel
description: Connaître une personne depuis ses ressources, lui proposer 3 styles, puis créer des carrousels (images + PDF) en variant la structure avec son design. À utiliser pour « fais-moi un carrousel », « refais 3 styles », « connais-moi ».
---

# Skill carrousel

## Mode 1 — Connaître (une fois)
1. Lire `ressources/*` et les liens donnés (sites publics seulement). Si LinkedIn/Instagram n'est pas lisible : demander de coller les textes.
2. Écrire `profil.md` : qui, pour qui, problème résolu, promesse, offres, ton, identité visuelle repérée (couleurs, logo), sujets éducatifs naturels, ce qui manque.
3. Écrire `marque.json` (voir `exemple-comptable/marque.json`) : nom, initiale ou fichier logo (`logo`), texte de pied de page (handle LinkedIn), contacts (linkedin, site, mail). Le moteur l'affiche en pied de chaque page (logo + nom + contact) et sur la page finale. Logo : utiliser le fichier fourni dans `ressources/`, sinon un monogramme.
4. Poser 3 questions maximum (utiles seulement : offre dans le CTA ? sujets interdits ? handle et contacts à afficher ?). Attendre les réponses.

## Mode 2 — Choisir un style (une fois)
1. Écrire 3 mini-specs (`styles/spec-1..3.json`) sur 3 sujets différents du domaine de la personne, 3 structures différentes, comme si 3 auteurs distincts publiaient.
2. Choisir 3 designs réellement différents parmi `designs/` (sobre, scientifique, percutant) ou en créer un adapté à l'identité repérée (même format JSON). Un design = couleurs, polices, casse des titres, décor.
3. Générer chaque échantillon : `python3 moteur/carrousel.py <spec> <design> styles/<nom> --echantillon`. Montrer une planche. La personne choisit 1 sur 3 (jamais plus de 3 choix). Copier le design choisi en `design.json`.

## Mode 3 — Produire (à chaque demande)
1. Lire `profil.md`, `design.json`, `learnings.md` si présent, et la liste des carrousels déjà faits dans `sorties/`.
2. Choisir la structure la plus adaptée au sujet parmi : `liste` (points numérotés), `mythes` (idée reçue / en réalité), `etapes` (frise verticale), `comparatif` (deux colonnes). **Ne pas reprendre la structure du carrousel précédent.**
3. Écrire `sorties/<date>-<sujet>/spec.json` (champs : structure, titre, accroche, etiquette, points, retenir, cta_titre, cta_texte, cta_action, mention). Chaque point peut avoir une `icone` (document, bank, euro, calendar, check, cross, warning, clock, folder, mail, calculator, chart, magnifier, bulb, person, link, pen) ; sinon le moteur en choisit une. **Que des infographies et illustrations, jamais de photo.** Adapter le style aux codes de la niche (couleurs, formes, ton visuel) et utiliser des **illustrations à plat du domaine** : personnages (`homme`, `marche`, `course`, `soulever`), aliments (`poisson`, `oeuf`, `brocoli`, `carotte`, `pain`, `poulet`, `avocat`, `pomme`), organes (`coeur`, `estomac`), appareils (`haltere`, `kettlebell`, `balance`, `metre`, `basket`, `montre`, `gourde`, `lit`). Les utiliser dans `icone`, `illu`, les `etapes` des flux, les `parts` de l'assiette, les `jours` de la semaine, et `hero` (scène de couverture : personnage central + objets autour). Pour un nouveau métier, ajouter les illustrations manquantes dans `moteur/illustrations.py`.

**Infographies premium.** Chaque point peut avoir un bloc `vis` (ou `vis_slides` pour étapes et comparatif) choisi parmi : `document` (facture ou pièce illustrée avec annotations numérotées), `calcul` (exemple chiffré avec total), `releve` (relevé rapproché des pièces), `flux` (parcours en étapes illustrées, libellé « titre|sous-titre »), `barres` (graphique en barres), `semaine` (semaine type), `calendrier` (échéances), `venn` (deux notions qui se complètent). Chaque bloc `vis` porte un `titre` court et une `explication` d'une phrase simple (affichée sous le titre). Choisir le bloc qui **explique le mieux le point** ; varier d'un point à l'autre. Tout chiffre est un **exemple fictif** (le moteur ajoute la mention) ou un fait vérifié et sourcé ; jamais un chiffre réglementaire inventé. Contenu éducatif, sourcé ou général, jamais inventé.
4. Générer : `python3 moteur/carrousel.py spec.json design.json sorties/<date>-<sujet>`.
5. Relire les images (texte coupé ? lisible ?). Corriger la spec et regénérer, 2 tours maximum.
6. Rendre : chemin du PDF et des images, structure utilisée, et points à faire vérifier par la personne.

## Structure « infographique » (la plus riche)
`structure: "infographique"` : chaque slide = un `kicker`, un `titre`, un `texte` court et un bloc `vis` plein écran. Blocs : `classement` (top illustré avec barres et aliments), `tier` (tier list S à D avec aliments), `versus` (deux options face à face avec critères coche / croix), `schema` (personnage central avec légendes numérotées ; centre `homme_corps`), plus `assiette`, `jauge`, `semaine`, `flux`, `barres`, `calcul`, `document`, `releve`, `calendrier`, `venn`. Aliments en rendu « 3D » (dégradés, reflets) : poulet, steak, saumon, poisson, œuf, brocoli, avocat, pomme, banane, carotte, pain, riz, noix, yaourt, soda, pizza, frites, donut, bière, gourde.
**Ton clair** : design `coach-clair` (fond clair, texte bleu nuit, orange et vert) ; à choisir quand la personne veut un ton clair, sinon `coach-homme` (sombre). Chaque chiffre de classement est un ordre de grandeur (étiqueté « Ordres de grandeur ») à faire vérifier.

## Installation (si le rendu échoue)
`npm install -g playwright && npx playwright install chromium` et `pip install pillow`. Vérifier avec `python3 moteur/carrousel.py exemple-comptable/specs/01-liste.json designs/sobre.json /tmp/test`.

## Limites assumées
Le rendu est volontairement simple (texte et mise en page, pas d'illustration). Pour des schémas (flux, hub, colonnes), voir les cas « Système IA » de Reflex IA.

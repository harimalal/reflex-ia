# Kit Carrousels — Claude vous connaît, puis crée vos carrousels

**Vous donnez : vos liens et documents. Claude fait le reste.** Aucun réglage à connaître.

## En 5 étapes
1. **Téléchargez** ce dossier et ouvrez-le dans Claude Code (`cd kit-carrousel` puis `claude`).
2. **Déposez vos ressources** dans le dossier `ressources/` : votre site, vos posts LinkedIn et Instagram (collés dans un fichier texte ou exportés en PDF), flyers, plaquettes, documentations. Plus il y en a, mieux Claude vous connaît.
3. **Collez le prompt** de `00-prompt-demarrage.md`. Claude lit tout, écrit votre fiche de positionnement (`profil.md`) et vous pose **3 questions au maximum**.
4. **Choisissez 1 style sur 3.** Claude vous montre 3 exemples de carrousels sur votre domaine, avec 3 designs vraiment différents. Vous dites « le 2 ». C'est votre design pour toujours (`design.json`).
Claude crée aussi `marque.json` : votre nom, votre logo (ou un monogramme) et vos contacts (LinkedIn, site, mail) s'affichent en pied de page de chaque carrousel et sur la dernière page.
5. **Demandez un carrousel** : « fais-moi un carrousel sur … ». Claude choisit une structure (liste, idées reçues, étapes, comparatif…), en change d'un carrousel à l'autre, garde votre design, et vous rend les images et le PDF dans `sorties/`. Les pages contiennent des infographies premium, pas de photos : facture illustrée et annotée, exemples chiffrés, graphiques, relevé rapproché, calendrier, schémas de parcours, diagrammes. Les chiffres d'exemple sont signalés « Exemple chiffré fictif ».

## Ce qu'il faut
- Claude Code (abonnement Claude ou clé API) ; Node et Playwright pour l'image (Claude les installe pour vous si besoin : dites-lui « prépare l'installation »).
- Aucun site, aucun outil payant d'image. Coût : votre abonnement Claude.

## Ce que Claude ne fait pas
- Lire un profil LinkedIn ou Instagram derrière une connexion : **collez vos textes** ou déposez un export.
- Publier à votre place. Rien n'est posté sans vous.
- Donner un conseil personnalisé dans un domaine réglementé (comptabilité, santé, droit) : les carrousels restent éducatifs, avec une mention « à adapter à votre situation » ; la relecture est la vôtre.

## Dépannage rapide
- *« Les images ne se génèrent pas »* → dites à Claude « prépare l'installation de Playwright ».
- *« Le style ne me plaît pas »* → dites « refais 3 styles » ; Claude en propose 3 autres.
- *« C'est toujours la même structure »* → dites « change de structure » ; Claude a 4 structures aujourd'hui.

## Contenu du kit
`00-prompt-demarrage.md` · `CLAUDE.md` (règles lues par Claude) · `.claude/skills/carrousel/` (la méthode) · `moteur/` (le rendu) · `designs/` (3 styles de base) · `exemple-comptable/` et `exemple-coach-nutrition/` (deux tests complets, métiers différents) · `ressources/` (à remplir) · `sorties/` (vos carrousels).

> Statut : **testé une fois, sur un profil fictif de comptable**. Pas encore testé par un vrai utilisateur ni sur un autre domaine.

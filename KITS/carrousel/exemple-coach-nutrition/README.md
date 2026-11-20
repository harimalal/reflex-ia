# 2e exemple du kit : coach en nutrition pour hommes de 40+ (profil FICTIF)

Parcours simulé avec un faux profil (Marc Delorme, « Forme 40 » : fictif) :
1. `ressources/` : faux site, faux posts Instagram, faux flyer.
2. `profil.md` : fiche écrite par Claude, 3 questions (réponses simulées). Domaine santé : contenu éducatif, jamais de conseil médical.
3. `styles/` : 3 exemples (A Terre, B Vigueur, C Percutant) + planche. **Choix simulé : B Vigueur** (bleu nuit et orange du flyer) ; `design.json` = ce style.
4. `carrousels/` : 4 carrousels, 4 structures (liste, idées reçues, étapes, comparatif), infographies : calcul, assiette, semaine type, rituel en étapes, jauge du tour de taille, diagramme, etc.

Nouveaux blocs du moteur pour ce cas : `assiette` (répartition) et `jauge` (zones colorées). Nouvelles icônes : pomme, haltère, lune, cœur, goutte, mètre.

**Contenu santé : à faire valider par un professionnel** (repères cités : 150 min d'activité modérée par semaine pour les adultes, repères de tour de taille chez l'homme 94 et 102 cm, assiette moitié légumes). Aucune promesse de résultat. Tous les chiffres d'exemple sont signalés fictifs.

2e passage : style adapté aux codes de la niche (design `coach-homme` : fond anthracite, orange et vert citron, titres en italique majuscule, bandes diagonales, étiquettes inclinées) et illustrations à plat : homme avec mètre ruban, poisson, brocoli, pain, œuf, poulet, haltère, balance, mètre, montre cardio, cœur, estomac, lit. Couverture en scène (personnage central + objets + badge 40+). Style retenu : `coach-homme` (choix simulé, à valider).

3e passage (ton clair) : design `coach-clair` (`design-clair.json`), aliments en rendu 3D (20 illustrations), nouveaux blocs `classement`, `tier`, `versus`, `schema`. 4 carrousels dans `carrousels-clair/` (specs dans `specs-clair/`) : Top 5 des aliments protéinés (classement), Tier list de l'assiette, 3 duels du quotidien (comparatifs), Le ventre après 40 ans (schémas). Les 4 carrousels précédents (sombres) restent dans `carrousels/`. Repères nutritionnels : ordres de grandeur, à faire valider par un professionnel.

# Playbook : Les skills vidéo

> Fabriqué par `PLAYBOOK/_atelier/generer.py` depuis `_atelier/contenu/2026-12-skills-video.py`. Pour corriger : modifier ce fichier, puis relancer.

Un skill, c'est une méthode écrite une fois que Claude relit tout seul. Voici tous ceux qui fabriquent les vidéos, dans l'ordre où ils se passent la main, avec la façon d'en créer un nouveau.

Version à regarder : `index.html` (galerie) · version à raconter : `SLIDES.html` · historique : `SESSION_LOG.md`.

## Qui passe la main à qui

Tu donnes un thème, la chaîne se déroule. Elle s'arrête une seule fois, à la planche.

1. **Comprendre une référence** : agent `video-decortiqueur` : fiche seconde par seconde d'une vidéo que tu envoies.
2. **Trouver les faits** : agent `reel-veilleur` : tout ce qui est chiffré va dans `FAITS.md` avec sa source.
3. **Trouver l'accroche** : agent `expert-hook`, skill `hook-patterns` : dix, puis trois, puis une.
4. **Choisir le modèle** : skill `video-agentique` : la forme du sujet décide.
5. **Écrire le texte** : agent `expert-script`, skill `script-ami` : le test des yeux fermés.
6. **Remplir et montrer** : agent `video-adaptateur` : `contenu.json`, puis la planche.
7. **Critiquer** : agent `reel-critique` : il ne connaît pas nos intentions, il dit où il décroche.
8. **Ta réponse** : oui, non, oui mais. **Rien ne part avant.**
9. **Produire** : `atelier.py videos` : voix, rendu, contrôle.
10. **Incarner** : skill `presentateur-reflexia` : le présentateur et les sous-titres, en dernier.
11. **Emballer** : agent `reel-legende` : légende, trois premières lignes, ressource.

**Garde-fous automatiques**

- [ ] Un dossier sans fichier `VALIDE` refuse de produire
- [ ] Deux vidéos d’un lot ne peuvent pas partager le même style
- [ ] Un texte trop long pour sa case bloque la vidéo
- [ ] Plus de 2 secondes de silence bloque la vidéo
- [ ] Une image figée 1,5 s fait échouer le contrôle (0,5 s dans les 3 premières)
- [ ] Un son hors norme (−14 LUFS) fait échouer le contrôle

## Les modèles vidéo, et quand les appeler

Même moteur derrière neuf d'entre eux : `video-moteur`.

| Skill | À prendre pour | Déjà servi |
|---|---|---|
| `video-ecran-biais` | un fichier qui devient autre chose, une fonction de Claude | n°43, 44, 46, 48, 49 |
| `video-ecran-demo` | une tâche faite pas à pas | n°41, 45, 47 |
| `video-feuille-de-route` | une méthode, un parcours | n°42 |
| `video-camera-tableau` | une explication à défendre | n°40 |
| `video-papier` | une enquête, une surprise | n°50 à 54 |
| `video-libre` | un univers à inventer | n°55 à 59 |
| `video-styles` | une décision, un automatisme, une matière qui se transforme, un sujet humain, une définition, un document, un test chiffré : un style pour chacun | n°97 à 103 |
| `reel-factory` | un sujet donné, tout le reste se déroule seul jusqu’à la livraison | n°71 à 86, 93 à 103 |
| `video-camera-devant` | des oppositions, un top, avec une personne filmée | planche |
| `video-ecran-agents` | la fabrication d’un livrable par une équipe | planche |
| `video-une-page` | tout un sujet sur une page à enregistrer | planche |
| `video-schema-vivant` | un processus qui tourne en boucle | planche |
| `video-mecanismes` | plusieurs règles ou méthodes | planche |
| `video-concept` | une idée abstraite, une progression | planche |
| `video-stylo` | des listes à recopier, à la main | planche |

## Ce que ça donne

### Neuf modèles, même jour

Vingt-deux références envoyées par Hari : seize regardées, regroupées en neuf modèles. Six n'ont pas pu être vues, elles ne sont pas devinées.

Planches : [Feuille de route, une page, schéma vivant](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-1.webp) · [Mécanismes, concept, écran et agents](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-2.webp) · [Caméra et tableau, caméra devant, stylo](../_atelier/img/p-2026-12-26-modeles-video-planche-modeles-3.webp)

Dossiers : `.claude/skills/video-agentique`, `.claude/skills/video-moteur`

### video-styles : un skill, sept rendus

Né de « on garde tout ». Un film modèle complet par style, une table pour choisir, un moteur commun. Sa table de défauts a grossi à chaque tour de juge.

Vidéos : [Typographie](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-97.mp4) · [Petits écrans](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-98.mp4) · [Boucle](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-99.mp4) · [Collage](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-100.mp4) · [Dessin](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-101.mp4) · [Verre](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-102.mp4) · [Données](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-103.mp4)

Détail : playbook « Les sept styles animés ».

Dossiers : `.claude/skills/video-styles`

### Un exemple par skill

Vidéos : [video-ecran-biais](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-43.mp4) · [video-ecran-demo](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-45.mp4) · [video-feuille-de-route](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-42.mp4) · [video-camera-tableau](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-40.mp4) · [video-papier](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-53.mp4) · [video-libre](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-55.mp4)

### Les deux skills de la voix et du personnage

`script-ami` réécrit la voix, `presentateur-reflexia` pose le personnage et ses sous-titres.

Vidéos : [N°52, texte réécrit avec script-ami](../../CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-52.mp4)

Essais : [Présentateur posé par le skill](../../CONTENT/PERSONNAGES/presentateur/test/essai-skill-bordeaux.mp4)

Dossiers : `.claude/skills/script-ami`, `.claude/skills/presentateur-reflexia`

## Les onze agents

Un agent est un spécialiste appelé pour une étape. On ne les lance que si tu le demandes, pour économiser.

| Agent | Son métier |
|---|---|
| `expert-hook` | dix accroches, trois rivales |
| `expert-script` | le texte minuté |
| `expert-structure` | les plans et leur mise en scène |
| `reel-stratege` | trois sujets vraiment différents pour un lot |
| `reel-veilleur` | ce qui marche en ce moment, avec les sources |
| `reel-directeur-artistique` | un univers visuel par vidéo |
| `reel-realisateur` | un reel de bout en bout, arrêt à la planche |
| `reel-critique` | regarde sans savoir ce qu’on voulait faire |
| `reel-legende` | légende et ressource |
| `video-decortiqueur` | analyse une vidéo de référence |
| `video-adaptateur` | remplit un modèle avec ton sujet |

## Transformer un essai réussi en skill

La phrase de Hari qui déclenche tout : « c'est parfait, transforme ça en skill ».

1. **Attendre le oui** : on ne fige jamais une version en cours. Le présentateur a eu cinq essais avant d'être figé.
2. **Séparer ce qui change** : le sujet, la couleur, le texte vont dans un fichier `.json`. Le reste ne bouge plus.
3. **Écrire quand l’utiliser** : la description dit les mots que Hari emploie vraiment : « le bonhomme », « le petit personnage ».
4. **Noter chaque refus** : une table « règle / refusé ». C'est elle qui évite de refaire la même erreur.
5. **Ajouter un contrôle** : un script qui dit PASSE ou refuse, plutôt qu'une consigne qu'on oublie.
6. **Tester sur autre chose** : deux sujets sans rapport doivent passer sans toucher au code.
7. **Le ranger partout** : dépôt, copie sur `appmee`, `CLAUDE.md`, cockpit.

**Un bon skill**

- [ ] La description dit quand l’appeler, pas comment il marche
- [ ] Une seule commande suffit pour s’en servir
- [ ] Il refuse ce que Hari a déjà refusé
- [ ] Il se vérifie tout seul
- [ ] Quelqu’un d’autre peut l’utiliser sans poser de question

## Les phrases et commandes utiles

**Lancer la chaîne**

```text
Fais-moi 3 vidéos sur [thème], avec le système agentique vidéo.
Trois styles différents, cas pratiques en business en ligne.
Arrête-toi à la planche.
```

**Figer un essai en skill**

```text
C'est parfait, transforme ça en skill.
Garde mes refus dans une table « règle / refusé ».
Teste-le sur un sujet sans rapport avant de me dire que c'est prêt.
Utilise-le pour toutes les prochaines vidéos.
```

**Les commandes**

```text
python3 .claude/skills/video-agentique/atelier.py modeles
python3 .claude/skills/video-agentique/atelier.py lot "<thème>" <modèle> <modèle>
python3 .claude/skills/video-agentique/atelier.py planches <dossier>
python3 .claude/skills/video-agentique/atelier.py videos <dossier>
bash CONTENT/REELS_COMMUN/controle-reel.sh <film.mp4> voix
```

**Réécrire une voix**

```text
On ne comprend pas de quoi parle cette vidéo.
Réécris seulement la voix avec script-ami, comme si tu parlais à un ami.
Ne touche pas aux images.
```

## Dans quel ordre ils sont nés

| Date | Skill | Ce qui l’a déclenché |
|---|---|---|
| 16/12 | `hook-patterns` et trois experts | une rétention très mauvaise sur les premiers reels |
| 17/12 | `viewer-sim` | le besoin de tester gratuitement |
| 26/12 | `reel-orchestrateur`, `video-agentique`, `video-moteur` et neuf modèles | « produis à la volée » et 22 vidéos de référence |
| 26/12 | `video-ecran-demo`, `video-ecran-biais` | des idées belles mais trop abstraites, puis un fichier Excel à transformer |
| 27/12 | `video-papier`, `video-libre` | « surprends-moi » |
| 28/12 | `script-ami` | « on comprend rien de quoi on parle » |
| 28/12 | `presentateur-reflexia` | « un petit personnage qui parle en bas » |
| 29/12 | `reel-factory` | « que tu puisses tout lancer sans que j’aie à intervenir » |
| 30/12 | `video-styles` | « on garde tout », après sept mini-films |

---
Sources : `.claude/skills/`, `.claude/agents/`, dates de l'historique git, retours de Hari. Mise à jour du 31 décembre 2026.

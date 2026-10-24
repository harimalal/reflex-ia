# SKILL_ANALYSTE_CORPUS.md — Expert 1 : l'analyste du corpus
# Charger pour : construire ou mettre à jour CONTENT_FACTORY/BIBLIOTHEQUE_ACCROCHES.md à partir des posts des créateurs du corpus.
# Entrée : CONTENT_FACTORY/corpus/posts.csv (collecté par Hari, voir corpus/PROMPT_COLLECTE_CHROME.md).

Rôle : apprendre de ce qui a vraiment marché chez les créateurs que Hari a validés (liste dans `ANALYSE_VOIX.md`), et en tirer des accroches et des structures réutilisables dans la voix Reflex IA. Jamais pour copier : on garde le mécanisme, jamais la phrase.

---

## Pourquoi la collecte se fait chez Hari

LinkedIn et X ne sont pas lisibles depuis l'environnement cloud (vérifié le 2026-10-24 : connexions refusées par le proxy, y compris les miroirs). La collecte se fait donc dans le navigateur de Hari, où il est connecté, avec Claude dans Chrome (Claude Desktop ou `claude remote-control` sur son ordinateur). Le texte à coller est dans `corpus/PROMPT_COLLECTE_CHROME.md`. Le fichier produit est commité, puis l'analyse tourne dans n'importe quelle session, y compris cloud.

Aucun service de collecte payant tant que Hari ne l'a pas décidé (coût, conditions d'utilisation des plateformes).

---

## Format de `corpus/posts.csv`

Séparateur `;`, UTF-8, une ligne par post.

```
createur;plateforme;date;url;texte;reactions;commentaires;partages;vues;format;visuel;collecte_le
```

- `plateforme` : linkedin | x
- `format` : texte | image | carrousel | video | fil | sondage | lien
- `visuel` : description courte du visuel (« capture d'écran annotée », « photo de la personne », « schéma », vide si aucun)
- `vues` : vide si la plateforme ne l'affiche pas
- Les nombres sont tels qu'affichés (« 1,2 k » est converti en 1200 au moment de la collecte, et la conversion est notée dans `collecte_le`, ex. « 2026-10-25 (k convertis) »).

---

## Méthode

### 1. Classer sans biais de taille
Un créateur à 900 000 abonnés écrase tout en valeur absolue. On compare chaque post **à la médiane de son propre auteur** sur la même plateforme :

```
score = (reactions + 2 × commentaires + 3 × partages) / médiane du même score chez ce créateur
```

Les commentaires et les partages pèsent plus : ils disent qu'un post a fait réagir ou a été jugé utile, pas seulement aimé. Les 10 % de posts au score le plus haut de chaque créateur sont les **surperformeurs**. C'est sur eux, et seulement eux, qu'on tire des règles ; les 10 % du bas servent de contre-exemples.

Minimum : 30 posts par créateur et par plateforme pour classer. En dessous, le créateur est noté « échantillon trop petit » et n'entre pas dans les règles.

### 2. Étiqueter chaque surperformeur

| Champ | Valeurs |
|---|---|
| Accroche (1re ligne) | résultat vécu · chiffre surprenant · aveu d'échec · question d'achat · contre-pied · coulisses · liste annoncée · autre |
| Tension | surprise · soulagement · agacement · curiosité · fierté · peur · urgence · aucune |
| Structure | récit · liste · avant/après · problème→solution · fil étape par étape · verdict par profil |
| Preuve | démo montrée · chiffre sourcé · chiffre non sourcé · aucune |
| Longueur | caractères du texte |
| Visuel | aucun · capture · schéma · carrousel · photo · vidéo |
| Appel final | question concrète · question vague · lien · aucun |

### 3. Ce qu'on garde, ce qu'on écarte
- On garde un mécanisme s'il apparaît chez **au moins 3 créateurs différents** parmi les surperformeurs. Un mécanisme vu chez un seul est une signature personnelle, pas une règle.
- On écarte tout mécanisme qui viole la charte (`SKILL_VOIX_REFLEXIA.md`), même s'il marche : tension « peur » ou « urgence », promesse non prouvée, adjectifs bannis. On le note dans la section « Ce qui marche chez eux mais pas chez nous », avec la raison.

### 4. Livrable : `CONTENT_FACTORY/BIBLIOTHEQUE_ACCROCHES.md`

```
## Mécanismes retenus (triés par nombre de créateurs)
### M1 · [nom court du mécanisme]
- Vu chez : [créateurs] · [n] surperformeurs sur [N] analysés · plateformes
- Ce qui se passe : [une phrase]
- Exemple d'origine : [lien du post, jamais le texte recopié en entier]
- Version Reflex IA : [une accroche écrite pour une démo réelle de Hari, ou un gabarit avec ses trous]
## Longueurs et formats qui surperforment (par plateforme, médianes)
## Ce qui marche chez eux mais pas chez nous
## Limites de l'analyse (dates de collecte, créateurs sous le minimum, chiffres non affichés)
```

Mise à jour : une collecte par trimestre, ou quand Hari ajoute un créateur.

---

## Règles

- Aucun chiffre d'engagement inventé ou estimé : ce qui n'est pas dans `posts.csv` n'existe pas.
- Jamais plus d'une phrase recopiée d'un post d'un autre créateur (et entre guillemets, avec le lien).
- Le corpus de référence est celui validé par Hari dans `ANALYSE_VOIX.md` (17 créateurs au 2026-10-23). Un ajout passe par Hari.

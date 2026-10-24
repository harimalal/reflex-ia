# SKILL_POST_LINKEDIN.md — Fabrique LinkedIn
# Charger avec : SKILL_VOIX_REFLEXIA.md + la fiche de test (ou la fiche d'atomes si la source est un article).

Rôle du réseau pour Reflex IA : installer la voix « le bâtisseur qui prouve » auprès des solopreneurs, freelances et petites agences. Une leçon par post.

---

## Ce que disent les sources sur le format (relevé le 2026-10-23)

Aucune donnée officielle LinkedIn ; uniquement des guides de créateurs et d'éditeurs d'outils, qui divergent :

- Coupure « voir plus » : environ 140 caractères sur mobile, 210 sur ordinateur selon une source ; « environ 3 lignes » selon une autre. → On vise la plus stricte : **accroche ≤ 140 caractères**.
- Liens externes : la plupart des guides constatent moins de diffusion pour un post avec lien. Le lien en premier commentaire est débattu (un article Forbes de juillet 2026 affirme qu'il subit la même baisse). → **Pas de lien dans le corps** ; lien en commentaire par défaut, à tester sur notre compte.
- Longueur conseillée : 1 200 à 2 000 caractères, paragraphes courts. Limite technique d'un post : 3 000 caractères.

Sources : nealschaffer.com/linkedin-post · socialk.it/en/blog/linkedin-best-practices · postiv.ai/blog/how-to-post-a-link-on-linkedin · forbes.com (Jodie Cook, 30/07/2026, « The LinkedIn Link Penalty »).

---

## Modèles

### 0. Démo critiquée (base, la majorité des posts) — source : fiche de test
1. Accroche : ce qui s'est passé (le résultat ou la surprise), ≤ 140 car. Ex. : « Manus m'a fait mes carrousels en batch, en 1 clic. Puis j'ai regardé mes crédits. »
2. Ce que j'ai testé, en 1-2 phrases (l'outil, ce que je voulais obtenir).
3. Ce qui marche (vécu, concret).
4. Ce qui coince (vécu, concret, chiffre s'il y en a un dans la fiche).
5. Pour qui / je referais ou pas (verdict de Hari, tiré de la fiche).
6. Portée du test (« un seul essai », « sur mon cas »).
7. Question ouverte facultative, concrète.

### 0 bis. Réflexion en cours — source : fiche de test, section Réflexion
1. Accroche : la question que je me pose (« Dust ou Hermes pour mes agents ? »).
2. Mon contexte et mes critères.
3. Ce que j'ai vu jusqu'ici (sans conclure plus loin que la fiche).
4. Ce que je teste ensuite.
5. Appel aux retours d'expérience des lecteurs.

### 1. Atelier (coulisses du système, ~1 post sur 4)
1. Accroche : le chiffre ou l'écart le plus fort (≤ 140 car.).
2. Ce que le système a trouvé (1-2 phrases, « mon système de contenu (Claude Code) a… » si vrai).
3. 3 à 4 tirets « – », un chiffre par tiret.
4. La règle qu'on en tire (règle de décision ou leçon réutilisable).
5. Phrase de limite (statut des chiffres).
6. Question ouverte facultative, concrète (pas « qu'en pensez-vous ? »).

### 2. Verdict par profil (source : article)
1. Accroche : la question d'achat (« X ou Y pour [profil] ? ») ou l'écart de prix.
2. 3 profils max, une ligne chacun : profil → choix → pourquoi en un chiffre.
3. Règle « le plus simple qui délivre ».
4. Phrase de limite.

### 3. Contre-hype (≤ 1 post sur 4)
1. Accroche : la promesse entre guillemets.
2. La réalité en 3 chiffres.
3. Le mécanisme qui explique l'écart, en une phrase simple.
4. Phrase finale courte.
5. Phrase de limite.

---

## Règles

- 900 à 1 800 caractères (dans la fourchette des guides, sous la limite de 3 000).
- Une idée par paragraphe, 1 à 3 lignes.
- Aucun emoji en tête de ligne, aucun mot banni (voir charte).
- 0 à 3 hashtags en fin de post, précis (#OpenClaw plutôt que #IA).
- Pas d'URL dans le corps. Le commentaire avec le lien est fourni à part dans le fichier (bloc ```comment).
- Tout nombre vient de la fiche de test ou de la fiche d'atomes.
- Aucun repère `[À VALIDER : …]` à la publication.

## Visuel

Choix et production : `SKILL_DIRECTEUR_VISUEL.md`. Carrousel en PDF (`linkedin`) ou image seule 4:5 (une slide `instagram`). Une capture réelle de la démo passe avant tout visuel fabriqué.

## Format du fichier `linkedin.md`

````
### LI-1 · atelier
```post
[texte du post]
```
```comment
Le détail et les sources : https://reflexi-ai.com/blog/[permalink]/
```
````

## Checklist

- [ ] Accroche ≤ 140 caractères, portée par ce qui s'est passé dans la démo.
- [ ] Positif et négatif présents, tirés de la fiche.
- [ ] Une seule leçon.
- [ ] Statut des chiffres explicite + phrase de limite.
- [ ] Pas d'URL dans le corps ; commentaire fourni.
- [ ] `node scripts/content-qa.mjs` vert.

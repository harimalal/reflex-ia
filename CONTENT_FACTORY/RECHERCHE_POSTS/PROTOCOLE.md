# RECHERCHE_POSTS : analyser les posts qui ont le mieux marché chez les créateurs retenus

Demande de Hari (2026-10-24) : pour chacun de ses ~23 créateurs de référence, relever environ les 100 derniers posts sur X ou LinkedIn, repérer ceux qui ont le mieux marché, et en tirer le style d'écriture à reprendre.

## Ce qui est faisable depuis une session Claude Code cloud (état du 2026-10-24)

| Besoin | Faisable ? | Pourquoi |
|---|---|---|
| Lire les posts X / LinkedIn d'un créateur | Non, d'ici | Le conteneur n'ouvre que GitHub et le moteur de recherche. X et LinkedIn sont inaccessibles. |
| Obtenir les chiffres d'engagement (likes, reposts, commentaires) | Non, d'ici | La recherche web renvoie des extraits, sans compteurs fiables. |
| Analyser un corpus fourni | Oui | Dès que les posts + chiffres sont dans `corpus/`. |
| Récupérer le corpus | Voies ci-dessous | À choisir par Hari. |

## Récupérer le corpus (au choix)

1. **Claude dans Chrome / navigateur de l'app desktop** : si Hari l'active, je lis les pages de profil depuis sa session connectée, avec les compteurs visibles. À tester sur 1 créateur ; débit lent, usage perso, conditions d'utilisation de chaque réseau à respecter.
2. **Outil d'export** (scraper payant type Apify, ou outil d'analytics de réseau social) : export CSV des 100 derniers posts avec likes / commentaires / reposts. Dépôt dans `corpus/<createur>_<reseau>.csv`.
3. **Manuel, échantillon réduit** : Hari colle les 10 posts les plus réactionnés de chaque créateur (LinkedIn : onglet Posts, tri ; X : onglet Posts, tri par engagement via la recherche avancée). 23 créateurs × 10 posts = 230 posts, suffisant pour une première lecture.

## Format du corpus

`corpus_modele.csv` (une ligne par post) :
`createur, reseau, langue, date, url, texte, likes, commentaires, reposts_partages, vues, abonnes_au_moment, format, a_image, a_lien, longueur_car`

## Méthode d'analyse (par `analyste-corpus`, voir `.claude/agents/`)

1. **Score de réussite relatif**, par créateur et par réseau : engagement (likes + 2 × commentaires + 3 × reposts) divisé par les abonnés, puis rang centile **dans le corpus du même créateur**. On compare un créateur à lui-même, jamais un gros compte à un petit.
2. **Top 10 %** de chaque créateur = « posts qui ont marché ».
3. **Étiquetage** de chaque post du top (et d'un échantillon du bas, pour le contraste) : type d'accroche (les 7 de `SKILL_STYLE_ECRITURE.md` + « autre »), longueur de l'accroche, longueur totale, nombre de lignes, présence d'un chiffre, d'un enjeu, d'une limite, émotion dominante, format (texte, image, carrousel, vidéo, fil), lien, jour et heure.
4. **Agrégation** : ce qui revient dans le top et manque dans le bas. Un motif n'est retenu que s'il apparaît chez au moins 5 créateurs différents ; sinon c'est une particularité d'un créateur.
5. **Sortie** `ADN_MESURE.md` : ce qui marche (avec nombre de posts et de créateurs à l'appui), ce qui ne marche pas, ce qui est propre à X ou LinkedIn, ce qui reste incertain. Les sept accroches de `SKILL_STYLE_ECRITURE.md` sont alors mises à jour (date et taille du corpus).

## Limites à garder en tête

- L'engagement n'est pas la valeur : un post qui buzze peut être creux (c'est le cas de la hype que Reflex IA évite). Le critère « preuve » (statut testé / compilé) est relevé à part ; on retient d'abord ce qui marche **et** prouve.
- 23 créateurs en deux langues et deux réseaux : les motifs français et anglais peuvent différer. L'analyse sépare FR et EN.
- Les compteurs changent avec le temps : noter la date du relevé.

## Créateurs à analyser

17 sont dans `CONTENT_FACTORY/ANALYSE_VOIX.md` (liens X / YouTube / LinkedIn dans le tableau final). **Hari parle de 23 : les 6 autres et leur statut (retenus, refusés) sont à fournir.** Colonnes à tenir dans `createurs.csv` : `nom, langue, x, linkedin, statut (retenu / refusé), motif`.

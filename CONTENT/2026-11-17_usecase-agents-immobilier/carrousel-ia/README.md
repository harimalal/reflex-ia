# Carrousel « Plus aucune demande sans réponse » (use case agence immobilière) — 10 slides, design plat

`gpt-image-2.5-sunburst` (4:5, 1K, qualité haute), agrandies à 1080×1350. Flow ElevenLabs v2 : iTVASHVdHqBaM7rXAhhQ (v1 3D : N3OV3pBqdOd5j5RzANNs, conservée dans `ancienne-version-3d/`).
Cas : ICP = agence immobilière indépendante (3 à 10 négociateurs) ; douleur = demandes sans réponse qualifiée assez vite, visites planifiées à la main. Éléments : `../atomes.md`, position : `../positions.md`.
Retour de Hari (17/11) appliqué : vrais outils nommés + logos ; bénéfice utilisateur avant la technique ; vue d'ensemble sur une seule slide (entrées / agents / sorties) ; **moins de 3D** (design plat, aplats unis, icônes à traits).
Ordre : 1 couverture (3 logos) · 2 la douleur · 3 ce que vous gagnez (bénéfices) · 4 une demande avant et après · 5 l'organisation en un coup d'œil (entrées / agents / sorties, 4 logos) · 6 en entrée : vos outils (5 logos + droits) · 7 le harnais : règles et skills · 8 l'équipe d'agents (organigramme, 1 logo) · 9 en sortie : ce que vous recevez (3 logos) · 10 CTA reflex-ia.com.

## Coût
v1 (3D) 11 générations = 2 814 crédits ; v2 10 slides = 2 558 crédits. Total **5 372 crédits ≈ 1,07 €**.

## Points à vérifier
- **Scénario illustratif, non testé** : il ne vient d'aucun article ni d'un client réel ; écrit sur les slides 1, 3, 5 et 10. Aucun gain chiffré ; seul nombre : la définition de l'ICP (3 à 10 négociateurs).
- **Outils cités à titre d'exemple** : Gmail, Google Agenda, HubSpot, SeLoger, Leboncoin, Claude. Les droits d'accès (lecture, brouillons, écriture validée) et le fait que les portails envoient leurs demandes par e-mail sont des hypothèses du scénario, pas une configuration testée.
- **Logos** : Gmail et Google Agenda (icônes produit Google, 96 px), HubSpot (256 px), Claude (248 px) = bons. **SeLoger : favicon 48 px, doux. Leboncoin : le favicon du site (180 px) ne ressemble pas au logo habituel** (carré orange et brun) : à remplacer par le kit presse si Hari le souhaite.
- Le script `scripts/carousel-compose.py` ignore désormais un îlot magenta enfermé dans un autre emplacement (le modèle dessine parfois un pictogramme dans le carré magenta).

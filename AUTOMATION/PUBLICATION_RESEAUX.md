# Publication des carrousels et posts sur les réseaux

Base Notion : **Publications réseaux Reflex IA** (sous « Reflex IA — Base Éditoriale 2026 »), `data_source_id` `17d6e5ba-d10b-4583-96b6-1b80b9df161d`, base https://app.notion.com/p/886a7a4f30e445e9be5d484bf01cd667.

## Flux
1. Claude crée une ligne par contenu : titre, type, plateformes, texte LinkedIn, légende Instagram, premier commentaire (lien de l'article), visuels (slides PNG), PDF LinkedIn, dossier du dépôt, coût. Statut **Brouillon** tant que les visuels ne sont pas joints, puis **À valider**.
2. Hari valide (**Validé**) ou écrit ses modifications dans « Commentaires » et passe en **Modifs demandées**.
3. Claude traite les **Modifs demandées** (corrige texte ou slides, repasse en **À valider**).
4. Scan : sur commande (« publie les validés ») ou une fois par jour, Claude lit les lignes au statut **Validé** dont la date de publication est vide ou passée, publie, puis écrit « Lien du post », « Publié le », statut **Publié**. Échec : **Erreur de publication** + « Notes de publication ». Jamais de republication d'une ligne déjà **Publié**.

## Statuts
Brouillon · À valider · Modifs demandées · Validé · Programmé · Erreur de publication · Publié

## État au 27/10/2026 (rien ne publie encore)
- Hôte `api.notion.com` refusé par le réseau de l'environnement Claude : impossible de téléverser les images dans Notion (à autoriser dans les paramètres de l'environnement). Le dépôt est privé, donc pas d'URL publique pour les images.
- Aucun connecteur LinkedIn ni Instagram : la publication demande un canal à choisir (outil de programmation avec API, Make ou n8n, ou API directes). Tant qu'il n'est pas branché, le scan quotidien ne peut que lire les statuts et préparer.
- Première ligne : carrousel pubs IA, au statut Brouillon (textes écrits par Claude, à relire).

## Règles
Validation humaine avant toute publication ; aucun chiffre hors de la fiche de faits ; mention « scores éditoriaux, outils non testés » conservée ; clés d'API dans les secrets de l'environnement, jamais dans le dépôt.

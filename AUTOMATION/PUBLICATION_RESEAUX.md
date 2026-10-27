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
- Téléversement vers Notion opérationnel (hôte `api.notion.com` autorisé) : `notion-create-file-upload`, puis `curl -F file=@… -H "authorization: Bearer …"` sur l'URL renvoyée, puis `notion-update-page` avec `{"type":"file_upload","file_upload":{"id":…}}` dans les propriétés Visuels et PDF LinkedIn. Les jetons expirent en 10 minutes.
- Première ligne : carrousel pubs IA, 11 slides et PDF joints, statut **À valider** (textes écrits par Claude, à relire).
- Aucun connecteur LinkedIn ni Instagram : la publication demande un canal à choisir (outil de programmation avec API, Make ou n8n, ou API directes). Tant qu'il n'est pas branché, le scan ne peut que lire les statuts et préparer. Le dépôt est privé : pas d'URL publique pour les images.

## Règles
Validation humaine avant toute publication ; aucun chiffre hors de la fiche de faits ; mention « scores éditoriaux, outils non testés » conservée ; clés d'API dans les secrets de l'environnement, jamais dans le dépôt.

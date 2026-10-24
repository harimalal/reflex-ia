# Collecte du corpus — à lancer sur l'ordinateur de Hari

À coller dans Claude Desktop (avec Claude dans Chrome activé), ou dans une session `claude remote-control` ouverte dans le dossier du repo reflex-ia, navigateur connecté à LinkedIn et à X. L'environnement cloud ne peut pas lire ces deux réseaux.

Durée indicative : longue (jusqu'à 100 posts × 2 plateformes × 17 créateurs). Faire par lots de 3 ou 4 créateurs et commiter `posts.csv` après chaque lot.

---

## Texte à coller

```
Tu vas constituer le corpus de la Content Factory Reflex IA. Lis d'abord CONTENT_FACTORY/SKILL_ANALYSTE_CORPUS.md (format de posts.csv) et CONTENT_FACTORY/ANALYSE_VOIX.md (liste des créateurs et liens).

Pour chaque créateur ci-dessous, sur LinkedIn puis sur X, dans mon navigateur où je suis connecté :
1. Ouvre son profil (lien donné, sinon recherche son nom sur la plateforme ; si tu n'es pas sûr que c'est le bon compte, note-le et passe).
2. Fais défiler l'onglet des posts (LinkedIn : Activité > Posts ; X : onglet Posts, pas les réponses) jusqu'à 100 posts publiés par lui, ou jusqu'à 12 mois en arrière.
3. Pour chaque post, ajoute une ligne à CONTENT_FACTORY/corpus/posts.csv : createur;plateforme;date;url;texte;reactions;commentaires;partages;vues;format;visuel;collecte_le. Les nombres tels qu'affichés, « k » converti (1,2 k = 1200). Texte complet (déplie « voir plus »), retours à la ligne remplacés par « ⏎ », points-virgules remplacés par des virgules.
4. Ne republie rien, ne like rien, ne commente rien, ne suis personne.
5. Après chaque créateur : git add CONTENT_FACTORY/corpus/posts.csv ; git commit -m "Corpus : [créateur]".

Arrête-toi et demande-moi si une plateforme te demande de te reconnecter, affiche un captcha, ou limite l'accès.

Créateurs (lot 1 : ceux qui ont un compte LinkedIn ou X confirmé) :
- Allie K. Miller — LinkedIn https://www.linkedin.com/in/alliekmiller/ · X https://x.com/alliekmiller
- Ethan Mollick — LinkedIn https://www.linkedin.com/in/emollick/ · X https://x.com/emollick
- Melvynx — LinkedIn https://www.linkedin.com/in/melvyn-malherbe/ · X https://x.com/melvynxdev
- Simon Willison — X https://x.com/simonw
- Rachel Woods — X https://x.com/rachel_l_woods
- Ludovic Salenne — LinkedIn https://www.linkedin.com/in/ludovicsalenne/
- Justine Morin — LinkedIn https://www.linkedin.com/in/justinemorin1/
- Yaëlle David — LinkedIn https://www.linkedin.com/in/yaelledavid/ (non vérifiée dans l'analyse : confirmer que c'est le bon compte)

Lot 2 (compte LinkedIn ou X à trouver par recherche, à confirmer avant de collecter) :
Cole Medin, Wyndo (The AI Maker), IndyDevDan, Nate B. Jones, Marjolaine Grondin, Estherium, Meydeey, Anthony Marandon, ExplorIA (Henri).

À la fin : un résumé par créateur (nombre de posts par plateforme, période couverte, comptes non trouvés).
```

---

## Ensuite (n'importe quelle session, cloud comprise)

« Lis CONTENT_FACTORY/SKILL_ANALYSTE_CORPUS.md et construis CONTENT_FACTORY/BIBLIOTHEQUE_ACCROCHES.md à partir de corpus/posts.csv. »

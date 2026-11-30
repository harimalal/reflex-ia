# Vendre tes affaires avec Claude : les prompts à copier-coller

*Ressource du reel Reflex IA n°18, « Des centaines d'euros dorment chez toi ». À jour au 30 novembre 2026.*

Le principe :
- toi, tu prends les photos ;
- Claude écrit le titre, la description, l'état, et te propose un prix ;
- avec Claude dans Chrome, il remplit lui-même les champs sur Vinted ou Leboncoin ;
- toi, tu vérifies et tu publies.

Ça marche dans Claude, ChatGPT ou Gemini (tu joins la photo au message).

---

## 1. L'annonce Vinted (vêtements, chaussures, accessoires)

Joins 1 à 3 photos de l'article, puis :

```
Rédige mon annonce Vinted à partir de ces photos.
Infos que tu ne peux pas deviner : marque [Ralph Lauren], taille [M], porté [quelques fois], défauts [aucun].
Donne-moi :
- un titre de 60 caractères maximum, avec la marque, le type d'article, la couleur et la taille ;
- une description courte et honnête, défauts compris ;
- la catégorie Vinted ;
- l'état, parmi les choix de Vinted (Neuf avec étiquette, Neuf sans étiquette, Très bon état, Bon état, Satisfaisant) ;
- un prix conseillé, avec ton raisonnement.
N'invente rien que tu ne vois pas sur les photos ou que je ne t'ai pas dit.
```

Exemple réel (la réponse de Claude dans la vidéo, à partir de la photo du polo) :
- **Titre :** Polo Ralph Lauren bleu marine – Taille M
- **Description :** Polo Ralph Lauren bleu marine, manches courtes, col trois boutons. Porté quelques fois, très bon état : ni tache, ni trou.
- **État :** Très bon état
- **Prix conseillé :** 25 €. C'est un exemple : compare toujours avec les annonces similaires vendues.

## 2. L'annonce Leboncoin pour une voiture

Avant les photos :

```
Je vends ma voiture sur Leboncoin : [Peugeot 208 1.5 BlueHDi 100, 2021, 68 000 km, entretien à jour].
Dis-moi exactement quelles photos faire, dans quel ordre, et comment les réussir (lumière, angle, propreté).
```

Après les photos :

```
Rédige l'annonce Leboncoin avec ces photos et ces infos : [modèle, motorisation, année, kilométrage, entretien, nombre de propriétaires, défauts connus, contrôle technique].
Remplis : titre, marque, modèle, carburant, année, kilométrage, description.
Rappelle-moi les documents à fournir à l'acheteur.
N'invente aucune option, aucun équipement et aucun chiffre que je ne t'ai pas donné.
```

## 3. Quelles photos faire (selon l'objet)

| Objet | Photos à faire |
|---|---|
| Vêtement | à plat ou porté, de face · de dos · l'étiquette de marque · l'étiquette de taille · le détail de la matière · les défauts éventuels |
| Chaussures | paire de profil · semelles · intérieur · boîte si tu l'as |
| Voiture | 3/4 avant · 3/4 arrière · intérieur · compteur (kilométrage) · coffre · carnet d'entretien |
| Objet électronique | allumé, écran visible · tous les côtés · accessoires · numéro de modèle |

## 4. À la chaîne, le soir : Notion + Claude dans Chrome

**Une seule fois, la base Notion « Affaires à vendre »**, avec les colonnes :
- Photo ;
- Objet ;
- Plateforme (Vinted / Leboncoin) ;
- Statut (À photographier / Annonce prête / En ligne / Vendu) ;
- Prix.

Connecte Notion à Claude avec le connecteur officiel Notion, et installe l'extension Claude dans Chrome.

**Le soir :**

```
Voici les photos de mes affaires à vendre.
Construis ma base Notion « Affaires à vendre » : une ligne par objet, avec titre, description, état et prix conseillé.
S'il manque une photo, dis-moi laquelle faire.
Pour chaque ligne qui a ses photos :
1. rédige l'annonce (titre, description, état, prix conseillé) et note-la dans Notion ;
2. ouvre le formulaire de dépôt de la bonne plateforme dans Chrome et remplis-le ;
3. arrête-toi avant de publier : je valide moi-même chaque annonce.
Passe ensuite la ligne en « Annonce prête ».
Une annonce à la fois.
```

Garde la main : Claude dans Chrome te demande ton accord pour chaque site, et c'est toi qui cliques sur « Publier ».

---

## 5. Les erreurs à éviter (avant → après)

**1. Le titre vague**
- ❌ *Polo bleu*
- ✅ *Polo Ralph Lauren bleu marine – Taille M*

**2. Cacher un défaut**
- ❌ *Très bon état* (alors qu'il y a une petite tache)
- ✅ *Bon état : petite tache sur la manche gauche, visible en photo 4.*

**3. Le prix au hasard**
- ❌ *50 €, parce que je l'ai payé cher*
- ✅ *Demande à Claude un prix avec son raisonnement, puis compare avec les annonces similaires **vendues**.*

**4. La photo sombre ou en vrac**
- ❌ *Une photo de nuit, l'objet sur le lit défait*
- ✅ *Lumière du jour, fond neutre, objet à plat ou porté, plusieurs angles.*

**5. La description copiée d'une autre annonce**
- ❌ *Le même texte que dix autres vendeurs*
- ✅ *Ta description, avec tes vraies infos (porté combien de fois, pourquoi tu vends).*

**6. Oublier l'info qui fait acheter**
- ❌ *Une voiture sans kilométrage, ou un vêtement sans taille*
- ✅ *Taille, mesures, kilométrage, année, entretien : tout ce qu'on te demanderait en message.*

---

## 6. Les limites, pour être honnête

- Claude ne connaît pas le prix du marché en temps réel : son prix est un **conseil à vérifier**.
- Claude ne peut pas deviner la marque, la taille ou un défaut caché : **donne-les-lui**.
- Pour une voiture, le prix se fixe avec la cote et les annonces comparables, pas seulement avec l'IA.
- Relis toujours avant de publier.

## Ce que disent les sources

- **Vinted :** pas de frais pour le vendeur. C'est l'acheteur qui paie les frais Vinted (protection acheteurs).
  - https://www.vinted.fr/help/373
  - https://www.vinted.com/help/1653
- **Leboncoin, voiture d'un particulier :**
  - dépôt gratuit pour les 2 premiers véhicules d'occasion sur 12 mois glissants ;
  - 3 annonces en ligne au maximum en même temps ;
  - vente avec la carte grise.
  - https://www.leboncoin.fr/dc/cgv et https://www.leboncoin.fr/dc/rules
- **Impôts :** revendre des biens que tu n'utilises plus n'est pas imposable.
  - Les plateformes transmettent tes montants au fisc au-delà d'un seuil (directive DAC7) : 30 ventes ou 2 000 € par an selon la page « Revenus de plateformes collaboratives ». La page « Comment déclarer mes revenus issus de l'économie collaborative ? » cite encore 20 ventes et 3 000 €.
  - Dans tous les cas, ce n'est pas imposable pour autant.
  - https://www.impots.gouv.fr/revenus-de-plateformes-collaboratives
  - https://www.impots.gouv.fr/particulier/questions/comment-declarer-mes-revenus-issus-de-leconomie-collaborative
- **Claude dans Chrome :**
  - disponible sur les plans payants, dès Pro ;
  - remplit les formulaires des sites où tu es connecté ;
  - Chrome uniquement.
  - https://claude.com/claude-in-chrome
- **Connecteur Notion pour Claude :** https://claude.com/marketplace/connectors/notion
- **Les 320 € d'objets inutilisés par foyer :** sondage OpinionWay pour Leboncoin, septembre 2025, 1 054 personnes. C'est une estimation des sondés eux-mêmes.

# Reel n°15 — « ChatGPT te dit toujours oui ? » (tutoriel, sujet tendance)

Demande de Hari : un sujet tendance sur Instagram, sans contenu de départ, avec une recherche, un récit construit et toutes les interfaces qui montrent comment faire. Mode direct.
Livrable : `CONTENT/REELS_INSTAGRAM/reel-instagram-reflexia-15.mp4` et `couverture-reel-instagram-reflexia-15.png`.

## 1. Pourquoi ce sujet (recherche vidIQ, 30/11/2026)
Reels et TikTok francophones des 30 derniers jours qui ont fait bien plus de vues que d'habitude pour leur créateur :
- « ChatGPT est réglé pour te donner raison. Ces quatre lignes à coller dans les instructions personnalisées… » : 113 900 vues, 8,5 fois la médiane du compte (20/11/2026).
- « ChatGPT te donne toujours raison ? Ça se règle en 30 secondes… » : 98 700 vues, 136 fois la médiane (15/11/2026).
- Thèmes voisins qui marchent aussi :
  - « écrire comme un humain » (657 000 et 236 000 vues) ;
  - « ChatGPT construit un dossier sur toi » (128 600 vues, 31 fois la médiane).

Le format qui ressort : une frustration connue, puis le réglage précis montré à l'écran, puis l'avant / après, et enfin un appel à l'action. On reprend le format, pas le contenu : notre texte, nos interfaces et nos exemples sont originaux.

## 2. Faits vérifiés (sources officielles)
- **Le chemin du réglage**, sur le web et l'ordinateur : Paramètres → Personnalisation → activer la personnalisation → champ « Instructions personnalisées ». Sur mobile, le menu s'appelle « Personnaliser ChatGPT ».
  - https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions
- **La correction de fin octobre** : le 29/10/2026, OpenAI a rendu les réponses de GPT-6 Luna plus courtes et moins d'accord avec l'utilisateur. Elle concerne Free, Go et l'usage sans compte.
  - https://help.openai.com/en/articles/9624314-model-release-notes
  - https://deploymentsafety.openai.com/gpt-6-luna-october-28-2026-addendum
- **Claude** : les instructions qui valent pour toutes les conversations se mettent dans les préférences du profil (Paramètres).
  - https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features

### Ce qui est illustratif, et signalé comme tel à l'écran
- Les deux conversations (« Excellente idée ! » puis « Attends. Avant de te lancer… ») sont des exemples écrits pour la vidéo, marqués « Exemple ».
- L'écran des réglages est une interface simplifiée, marquée « Interface simplifiée ». Le chemin, lui, est réel.
- Les 4 lignes sont notre proposition. Ce n'est pas une recette officielle.

## 3. Récit (structure : problème → preuve → contexte → solution pas à pas → résultat → bonus → appel à l'action)
1. **Problème** *(sur la couverture)* : ChatGPT te donne toujours raison ? C'est un vrai problème : il valide même tes pires idées.
2. **Preuve** (conversation, exemple) : Regarde. Tu lui dis que tu quittes ton job pour vendre des bougies… et il applaudit.
3. **Contexte** (carte de la mise à jour OpenAI) : Et ce n'est pas qu'une impression : fin octobre, OpenAI a corrigé sa version gratuite pour qu'elle soit moins d'accord avec toi.
4. Mais tu peux régler ça toi-même, en trente secondes.
5. **Solution pas à pas** (interface : liste des paramètres → clic sur Personnalisation → interrupteur → clic dans le champ) : Ouvre les paramètres. Va dans Personnalisation. Puis dans les instructions personnalisées.
6. **Les 4 lignes**, tapées dans le champ au rythme de la voix : Colle ces quatre lignes. Dis-moi franchement quand je me trompe. Commence par les points faibles. Si tu n'es pas sûr, dis-le. Et zéro compliment inutile.
7. Puis enregistre. *(le bouton « Enregistrer » devient « Enregistré »)*
8. **Résultat** (même question, exemple) : Même question… et là, il te pose les bonnes questions avant de te laisser foncer.
9. **Bonus** : Et ça marche aussi avec Claude : colle les mêmes lignes dans les préférences de ton profil.
10. **Appel à l'action** : Abonne-toi pour mieux utiliser l'IA, te faciliter la vie, et gagner de l'argent !

## 4. Interfaces construites (en HTML, dans `scenes15.js`)
- **Carte de conversation** : logo, en-tête, pastille « Exemple », bulle de l'utilisateur, points qui s'animent pendant que l'IA « écrit », réponse.
- **Carte de mise à jour** : OpenAI, date, deux points cochés, source.
- **Réglages en deux écrans qui glissent** :
  - écran 1 : liste des paramètres ;
  - écran 2 : interrupteur, champ des instructions et bouton.
  - Le tout avec un curseur animé, des ondes de clic et une frappe lettre par lettre (bruits de clavier).
- **Carte bonus** pour Claude, puis la carte du compte Reflex IA avec le bouton « S'abonner » qui devient « Abonné ».
- Fond : les premiers fonds Reflex IA (pastels, ronds flous qui dérivent), jusqu'en haut de l'écran. Un titre d'étape à la fois.

## 5. Couverture
Photo Unsplash `qSN755lI9Cw` de Tim Witzdam (licence Unsplash, téléchargement enregistré) : un téléphone avec ChatGPT ouvert. Dessus :
- le titre « ChatGPT te dit / toujours oui ? » ;
- trois bulles d'exemple (« Excellente idée ! », « Tu as raison ! », « Génial, fonce ! »), avec la pastille « Exemple » ;
- la pastille « Règle-le en 30 s ».

## Contrôles
`qa.cjs` vert (chiffres autorisés : 4, 29, 2026, 30) · 0 chevauchement sur 495 instants · 0 texte qui déborde · 49,4 s · −14,0 LUFS · freezedetect 0 · transcription 0,987.

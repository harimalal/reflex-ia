# Adapter ton CV à une annonce avec Claude : le prompt à copier-coller

*Ressource du reel Reflex IA n°19, « Ton CV est trié par un robot ? ». À jour au 30 novembre 2026.*

## Pourquoi
Beaucoup d'entreprises passent les CV dans un logiciel de tri. Il compare ton CV à l'annonce et classe les candidatures : les CV qui reprennent les mots de l'annonce remontent en tête de liste.

**L'astuce :** reprendre les mots de l'annonce qui décrivent **ce que tu as vraiment fait**, mais que tu dis autrement.

## Avant de commencer (une seule fois)
Dans Claude (l'application ou claude.ai), ouvre les **Paramètres**, rubrique des fonctionnalités (« Capabilities » en anglais), puis active la création et la modification de fichiers (« Create and edit files »). Disponible sur les offres gratuite, Pro et Max (aide officielle : support.claude.com, « Create and edit files with Claude »). C'est ce qui permet à Claude de te rendre un vrai fichier (Word ou PDF).

## Les 3 étapes
1. **Joins ton CV** (bouton « + ») : de préférence en **Word (.docx)**, c'est le format que Claude modifie le plus proprement.
2. **Colle le texte de l'annonce** : sur la page de l'offre, sélectionne les missions et le profil recherché, copie, colle.
3. **Colle ce prompt**, puis envoie :

```
Adapte mon CV (en pièce jointe) à l'annonce ci-dessous.
- Repère les mots-clés de l'annonce.
- Reprends-les dans mon CV seulement là où ils décrivent ce que j'ai vraiment fait. N'invente rien : aucune expérience, aucun outil, aucun chiffre.
- Ne touche qu'aux phrases concernées : garde ma photo, ma mise en page, mes titres et le reste du texte.
- Liste-moi à part les mots de l'annonce qui manquent à mon CV, sans les ajouter.
- Rends-moi le CV modifié en Word et en PDF, et montre-moi chaque phrase changée : AVANT, APRÈS.

L'ANNONCE :
[colle ici le texte de l'annonce]
```

4. **Relis** le PDF (photo, mise en page, chaque phrase changée), puis **envoie-le**.

## Ce que Claude te rend (exemple de la vidéo)
Avec une vraie annonce de « Chef de projet » (missions : déploiement des produits, coordination des acteurs internes et externes, normes qualité et sécurité) et le CV d'exemple de Camille :
- **AVANT :** Lien entre l'équipe et les clients, gestion des projets du service
  **APRÈS :** **Gestion de projet** : **coordination des acteurs internes et externes**
- **AVANT :** Installation des produits chez les clients
  **APRÈS :** **Déploiement des produits** chez les clients
- **Non ajouté :** normes qualité et sécurité (Camille ne l'a pas fait).

Recommence avec chaque annonce : une version du CV par offre.

---

## Les erreurs à éviter (avant → après)

**1. Coller les mots de l'annonce même quand c'est faux**
- ❌ *Compétences : normes qualité et sécurité* (alors que tu ne l'as jamais fait)
- ✅ *Tu ne l'ajoutes pas. Si tu l'as vraiment fait, dis-le à Claude avec un exemple concret.*

**2. Gonfler ton rôle**
- ❌ *Directrice de projet* (alors que tu coordonnais)
- ✅ *Coordination des acteurs internes et externes*

**3. Une formulation proche, pas celle de l'annonce**
- ❌ *Lien avec les clients*
- ✅ *Coordination des acteurs internes et externes* (les mots de l'annonce, pour la même chose)

**4. Laisser Claude réécrire tout le CV**
- ❌ *« Réécris mon CV »* : il change ton ton, tes titres, ta mise en page
- ✅ *« Ne touche qu'aux phrases concernées »* (déjà dans le prompt)

**5. Envoyer sans relire**
- ❌ *Le PDF part tel quel*
- ✅ *Tu vérifies la photo, la mise en page et chaque phrase changée*

**6. Le même CV pour toutes les annonces**
- ❌ *Un seul fichier envoyé partout*
- ✅ *Le prompt relancé avec chaque annonce*

---

## Pour être honnête
- Les pourcentages de match de la vidéo (42 %, 86 %, seuils 75 % et 80 %) sont une **illustration** : chaque logiciel de tri a ses propres réglages.
- Adapter ton CV t'aide à être repéré. Ça ne remplace ni ton expérience, ni ta relecture.
- Si ton CV est en PDF avec une mise en page graphique, Claude peut avoir du mal à garder exactement la même mise en page : préfère le Word, et relis toujours.

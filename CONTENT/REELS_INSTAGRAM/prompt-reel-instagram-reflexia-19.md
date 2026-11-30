# Adapter ton CV à une annonce avec Claude : le prompt à copier-coller

*Ressource du reel Reflex IA n°19, « Ton CV est trié par un robot ? ». À jour au 30 novembre 2026.*

Ça se fait dans **Claude**, l'application ou claude.ai, comme une conversation normale. Pas besoin de Claude Code.

## Ce qu'il te faut (2 choses)

1. **Ton CV, en texte** : ouvre ton CV, sélectionne tout le texte, copie-le. Tu peux aussi joindre le fichier PDF ou Word avec le bouton « + ».
2. **Le texte de l'annonce** : sur la page de l'offre, sélectionne le texte (missions, profil recherché), copie-le.

## Le prompt complet (copie-colle tel quel)

```
Voici mon CV et une offre d'emploi.
1. Repère les mots-clés de l'offre.
2. Propose-moi seulement les phrases de mon CV à modifier, avec ces mots, si c'est vrai.
3. N'invente rien.
4. Donne chaque changement en deux lignes : AVANT, APRÈS.
5. Dis-moi ce qui manque, sans l'ajouter.

MON CV :
[colle ici le texte de ton CV]

L'OFFRE :
[colle ici le texte de l'annonce]
```

## Ce que Claude te rend (exemple)

Avec une vraie annonce de « Chef de projet » (missions : déploiement des produits, coordination des acteurs internes et externes, normes qualité et sécurité) et le CV d'exemple de Camille :

- **AVANT :** Je faisais le lien entre l'équipe et les clients, et je gérais les projets du service.
  **APRÈS :** **Gestion de projet** : **coordination des acteurs internes et externes** du service.
- **AVANT :** J'installais les produits chez les clients.
  **APRÈS :** **Déploiement des produits** chez les clients.
- **Ce qui manque :** normes qualité et sécurité. Claude ne l'ajoute pas. Si tu l'as vraiment fait, dis-le-lui avec un exemple concret.

## Ensuite : ton CV en PDF, sans toucher à la photo

1. Ouvre **ton** fichier de CV (Word, Google Docs, Canva…).
2. Remplace seulement les phrases « AVANT » par les phrases « APRÈS ». **La photo, les couleurs et la mise en page ne bougent pas.**
3. Exporte en **PDF** : vérifie que tu peux **sélectionner le texte** du PDF avec la souris (pas un PDF scanné, pas une image).
4. Pas de tableaux, pas de zones de texte, des titres de sections simples (« Expérience professionnelle », « Formation », « Compétences »).
5. Relis tout avant d'envoyer.

Recommence avec chaque annonce : une version du CV par offre.

---

## Les erreurs à éviter (avant → après)

**1. Coller les mots de l'offre même quand c'est faux**
- ❌ *Compétences : normes qualité et sécurité* (alors que tu ne l'as jamais fait)
- ✅ *Tu ne l'ajoutes pas. Ou tu racontes ce que tu as vraiment fait, avec un exemple.*

**2. Gonfler ton rôle**
- ❌ *Directeur de projet* (alors que tu coordonnais)
- ✅ *Coordination des acteurs internes et externes*

**3. Une formulation proche, pas celle de l'offre**
- ❌ *Lien avec les clients*
- ✅ *Coordination des acteurs internes et externes* (les mots de l'annonce, pour la même chose)

**4. Laisser Claude refaire tout ton CV**
- ❌ *« Réécris mon CV »* : tu perds ta mise en page, ta photo, ton ton
- ✅ *« Propose-moi seulement les phrases à modifier »*, puis tu les colles toi-même

**5. Un CV en image ou en tableau**
- ❌ *CV exporté en image, ou mis en page dans un tableau à deux colonnes*
- ✅ *Un PDF dont on peut sélectionner le texte, une colonne*

**6. Le même CV pour toutes les offres**
- ❌ *Un seul fichier envoyé partout*
- ✅ *Le prompt relancé avec chaque annonce*

---

## Pour être honnête

- Adapter ton CV t'aide à être **repéré** par les logiciels de tri et par le recruteur. Ça ne remplace ni ton expérience, ni ta relecture.
- Hellowork le dit bien : « Un CV n'est pas là pour tromper l'outil, mais pour faciliter la rencontre (…) plus vous lui simplifiez la lecture, plus vous maximisez vos chances. »

## Sources
- Hellowork, « Comment optimiser son CV pour répondre aux ATS des recruteurs en 2025 ? » : https://www.hellowork.com/fr-fr/medias/optimiser-cv-ats-2025.html
- France Travail, conseils de format (PDF texte, pas de tableaux, formulation de l'offre) : https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/cv-lettre-de-motivation-e-mail/logiciels-de-recrutement-ats-ada.html
- Claude, joindre un PDF ou un Word : https://support.claude.com/en/articles/8241126-upload-files-to-claude

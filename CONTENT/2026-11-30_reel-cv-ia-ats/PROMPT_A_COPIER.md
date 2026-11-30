# Adapter ton CV à une offre avec l'IA : les prompts à copier-coller

*Ressource du reel Reflex IA n°19, « Ton CV est trié par un robot ? ». À jour au 30 novembre 2026.*

Le principe :
- tu donnes à l'IA **ton vrai CV** et **le texte de l'offre** ;
- elle repère les mots de l'offre, reformule **tes vraies expériences** avec ces mots, et te dit ce qui manque ;
- **elle n'invente rien** : un mot de l'offre que tu ne peux pas justifier ne va pas dans ton CV ;
- toi, tu relis tout avant d'envoyer.

Ça marche dans Claude, ChatGPT ou Gemini (tu colles le texte, ou tu joins le CV et l'offre).

---

## 1. Repérer les mots de l'offre

Colle l'offre, puis :

```
Voici une offre d'emploi.
Liste-moi, sans rien ajouter :
- les compétences et outils demandés, avec la formulation EXACTE de l'offre ;
- les intitulés de poste et de missions ;
- les mots qui reviennent plusieurs fois.
Classe-les : indispensables / souhaités.
```

## 2. Adapter ton CV, sans rien inventer

Colle ton CV et l'offre, puis :

```
Adapte mon CV à cette offre.
Règles :
1. Reprends dans mon CV les mots de l'offre, avec leur formulation exacte, UNIQUEMENT là où ils décrivent une chose que j'ai vraiment faite.
2. Ne crée aucune expérience, aucun outil, aucun chiffre, aucun diplôme qui ne figure pas dans mon CV actuel.
3. Garde les titres de sections classiques : Expérience professionnelle, Formation, Compétences, Langues.
4. Une seule colonne, pas de tableau.
5. Montre-moi chaque phrase modifiée en deux lignes : AVANT / APRÈS.
```

## 3. Savoir ce qui manque (au lieu de l'inventer)

```
Compare mon CV et l'offre.
Donne-moi un tableau en texte simple :
- les mots de l'offre déjà présents dans mon CV ;
- ceux qui sont présents sous une autre formulation (propose la formulation de l'offre si c'est bien la même chose) ;
- ceux qui sont ABSENTS : ne les ajoute pas, dis-moi seulement lesquels, et pose-moi la question : « Est-ce que tu as déjà fait ça ? ».
```

Si tu réponds oui, donne un exemple concret à l'IA (où, quand, comment) : elle l'écrira avec tes mots.

## 4. La liste de contrôle du format

Avant d'envoyer :
- [ ] des **titres de sections classiques** : « Expérience professionnelle », « Formation », « Compétences » (pas « Mon parcours ») ;
- [ ] **une seule colonne**, pas de tableau ni de zone de texte ;
- [ ] un **PDF « texte »** (tu peux sélectionner le texte avec la souris) ou un fichier Word ; pas de PDF scanné, pas d'image ;
- [ ] une **police classique** (Arial, Calibri, Helvetica…), lisible ;
- [ ] les **sigles écrits en toutes lettres** au moins une fois ;
- [ ] **la formulation exacte de l'offre** pour les compétences que tu as vraiment.

---

## 5. Les erreurs à éviter (avant → après)

**1. Les mots de l'offre collés partout, même quand ils sont faux**
- ❌ *Compétences : Jira, Scrum Master certifié, Python* (alors que tu n'as fait ni l'un ni l'autre)
- ✅ *Compétences : gestion de projet Agile, suivi budgétaire, reporting* (ce que tu as vraiment fait)

**2. Une expérience inventée pour « coller »**
- ❌ *Piloté une équipe de 10 personnes* (alors que tu as aidé une équipe)
- ✅ *Coordonné le travail d'une équipe de projet, en lien avec le responsable* (le vrai niveau de responsabilité)

**3. Une formulation proche, pas la bonne**
- ❌ *Méthodes agiles* (l'offre dit « Gestion de projet Agile »)
- ✅ *Gestion de projet Agile : pilotage du budget et reporting de l'équipe*

**4. Un titre de section créatif**
- ❌ *Mon parcours*
- ✅ *Expérience professionnelle*

**5. Un CV mis en page avec un tableau, deux colonnes ou une image**
- ❌ *CV exporté depuis un outil de design, avec des colonnes, des barres de niveau et une photo en fond*
- ✅ *Une colonne, du texte, des intitulés simples ; le niveau écrit en toutes lettres (« Anglais : courant »)*

**6. Le même CV pour toutes les offres**
- ❌ *Un seul fichier envoyé à tout le monde*
- ✅ *Une version adaptée par offre : tu relances les prompts 1 à 3 avec chaque annonce*

---

## 6. Les limites, pour être honnête

- Un logiciel de tri **ne décide pas** : il organise, classe et filtre. Un recruteur humain lit et tranche (France Travail, Hellowork).
- Il **n'envoie pas de refus** : les candidatures moins bien notées sont **archivées**, pas supprimées (France Travail).
- Beaucoup d'entreprises n'en ont pas : selon l'APEC 2025, **27 %** des entreprises françaises utilisent un logiciel de recrutement (ATS). C'est plus fréquent dans les grandes entreprises.
- Le chiffre « 75 % des CV sont rejetés par un robot » circule partout : **je n'ai trouvé aucune source solide** derrière. Ne le répète pas comme un fait.
- Adapter ton CV t'aide à être **repéré**. Ça ne remplace ni ton expérience, ni ta relecture.

## Ce que disent les sources

- **France Travail**, « Logiciels de recrutement (ATS) : adaptez votre CV pour être mieux repéré » :
  - https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/cv-lettre-de-motivation-e-mail/logiciels-de-recrutement-ats-ada.html
  - « Un ATS ne décide pas de vous embaucher. Jamais. Il organise, classe et filtre, c'est tout. »
  - « Un ATS n'envoie pas de refus, il classe. Les candidatures moins bien notées sont archivées, pas supprimées. »
  - « Selon l'APEC 2025, seules 27 % de l'ensemble des entreprises françaises utilisent un ATS. »
  - la formulation exacte de l'offre, les titres de sections standards, le PDF texte, pas de tableaux.
- **Hellowork**, « Comment optimiser son CV pour répondre aux ATS des recruteurs en 2025 ? » :
  - https://www.hellowork.com/fr-fr/medias/optimiser-cv-ats-2025.html
  - « l'ATS reste un outil de tri, et non de décision » ; reprendre les mots-clés de l'offre ; un CV au format PDF.
- **Apec**, « Comment faire un CV efficace pour les ATS ? » et « Les 8 prompts incontournables pour booster votre recherche d'emploi » (apec.fr) : le site refuse les navigateurs automatiques, la page n'est pas capturée dans la vidéo. Elle est citée ici pour que tu la lises.

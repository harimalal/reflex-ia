# Reel n°19 v3 — « Ton CV est trié par un robot ? »

**v3 (30/11/2026), retours de Hari sur la v2 :**
- fil conducteur : un **vrai CV** (photo, nom, titre, premières expériences lisibles), exemple fictif marqué « Exemple » ;
- ouverture : les CV qui **s'empilent**, puis « 0 réponse » ;
- le problème illustré : la pile passe au **scanner du logiciel de tri**, qui cherche les mots-clés de l'annonce ;
- **match ou pas match** : jauge d'exemple, **rouge sous 75 %**, **vert « Retenu » au-dessus de 80 %** (42 % avant, 86 % après) ; pas de source à l'écran (demande de Hari) ; seuils et pourcentages = illustration, dit dans la ressource ;
- **l'astuce** : les mots de l'annonce pour ce que tu as vraiment fait, dits autrement (vraie annonce surlignée + phrases du CV de la même couleur) ;
- **Claude réédite le CV** et le rend en **PDF** (reconstitution) : joindre le CV, coller l'annonce, le prompt ; puis relire et envoyer ;
- appel à l'action de Hari : « pour l'envoyer à plusieurs annonces d'un coup, c'est un autre système : commente « CV », je te l'envoie » (promesse de Hari : ce système est à fournir).
- Non repris : « neuf fois sur dix » (phrase coupée, aucune source).
- Fait vérifié : Claude crée et modifie des fichiers Word et PDF dans la conversation, sur les offres gratuite, Pro et Max, en activant « Create and edit files » dans les paramètres (support.claude.com, article 12111783).

## Récit v3 (9 phrases, ≈ 52 s)
1. Tu envoies des centaines de CV pour trouver un job, et personne ne te répond.
2. Le problème, ce n'est pas forcément ton CV. C'est le premier tri : un logiciel scanne chaque CV, et cherche les mots-clés de l'annonce.
3. Match, ou pas match ? Il compare ton CV à l'annonce, et les CV les mieux classés remontent en tête de liste.
4. L'astuce : reprendre les mots de l'annonce qui décrivent ce que tu as vraiment fait, mais que tu dis autrement.
5. Dans Claude, joins ton CV, colle le texte de l'annonce, puis ce prompt.
6. Claude repère les mots-clés, réécrit seulement les phrases concernées, et te rend ton CV corrigé, en PDF.
7. Même photo, même mise en page : seuls les mots ont changé. Et cette fois, ça matche.
8. Il ne te reste qu'à relire, et à l'envoyer. Sans tricher : seulement ce que tu as vraiment fait.
9. Et pour l'envoyer à plusieurs annonces d'un coup, c'est un autre système. Commente « CV », et je te l'envoie !

---
*Ci-dessous : notes de la v2 et de la v1.*

# Reel n°19 v2 — « Ton CV est trié par un robot ? » (tutoriel simple dans Claude, sans tricher)

**v2 (30/11/2026), après les retours de Hari sur la v1 :**
- on commence par le problème : « tu envoies des centaines de CV, et personne ne te répond » (formule de Hari) ;
- plus aucune donnée France Travail (75 %, 27 %, « un ATS ne décide pas », « archivées ») ;
- « voici comment mettre toutes les chances de ton côté, sans tricher, avec Claude » ;
- un tutoriel simple, faisable par tout le monde dans Claude (pas Claude Code) : ce qu'il te faut, le prompt complet à l'écran, ce que Claude rend ;
- à la fin, le CV avec les mots changés, la photo et la mise en page intactes, exporté en PDF.

Décisions prises :
- « les premiers filtres des robots » est dit avec prudence (« il ne passe **peut-être** pas les premiers filtres des logiciels de tri ») : les sources (Hellowork) disent que l'ATS trie mais ne décide pas.
- Le PDF : Claude ne modifie pas un PDF à photo en gardant la mise en page. Méthode montrée : Claude rend **seulement les phrases à changer** ; tu les colles dans **ton** fichier, la photo et la mise en page ne bougent pas, puis tu exportes en PDF texte.
- Les captures France Travail ne servent plus qu'au conseil de format (PDF texte, pas de tableaux), sans chiffre.

Livrable : `REELS_INSTAGRAM/reel-instagram-reflexia-19.mp4` (≈ 49 s), `prompt-reel-instagram-reflexia-19.md`, couverture inchangée.

## Récit v2 (10 phrases, voix Charon)
1. *(couverture animée)* Tu envoies des centaines de CV pour trouver un job, et personne ne te répond.
2. **Le problème** (vraie page Hellowork, titre surligné) : Ce n'est pas forcément que ton CV est mauvais. Il ne passe peut-être pas les premiers filtres des logiciels de tri de candidatures.
3. **Avant / Après** (exemple) : Voici comment mettre toutes les chances de ton côté, sans tricher, avec Claude. Le même CV, avec les mots de l'offre.
4. **Ce qu'il te faut** (vraie annonce publique Hellowork, texte sélectionné) : Il te faut deux choses : ton CV, et le texte de l'annonce, copié-collé.
5. **Le prompt** (reconstitution claude.ai, prompt complet tapé à l'écran) : Colle ensuite ce prompt, tel quel. Il est à l'écran, et je te l'envoie aussi.
6. **Les phrases à changer** (reconstitution) : Claude te renvoie seulement les phrases à changer, avec les mots de l'offre. Et il te dit ce qui manque, sans l'inventer.
7. **Dans ton CV** (reconstitution, vraie photo Unsplash) : Tu les colles dans ton CV. La photo et la mise en page ne bougent pas.
8. **Le PDF** (vraie page France Travail, conseils de format) : Exporte en PDF, avec du texte sélectionnable, et pas de tableaux.
9. **Sans tricher** (vraie page Hellowork, citation en grand) : Reste honnête : tu n'ajoutes que ce que tu as vraiment fait, et tu relis toujours.
10. **Appel à l'action** : Commente « CV », et je t'envoie le prompt !

## Ce qui est réel, reconstitué, exemple (v2)
- **Réel** : page Hellowork « Comment optimiser son CV pour répondre aux ATS des recruteurs en 2025 ? » ; **vraie annonce publique** Hellowork « Chef de Projet H/F », Momenti, Dieppe (https://www.hellowork.com/fr-fr/emplois/85893043.html, publiée le 26/11/2026, capturée le 30/11/2026) : ses missions donnent les mots-clés de l'exemple (déploiement des produits, coordination des acteurs internes et externes, normes qualité et sécurité) ; page France Travail (conseils de format) ; photo de CV Unsplash `UZmSn5GaSWY` (Beatriz Cattel) ; photo de couverture Unsplash `O4nTgxWr5Sc` (Jan Baborák).
- **Reconstitué** (marqué « Reconstitution ») : les fenêtres claude.ai et « Mon CV.docx ».
- **Exemple** (marqué « Exemple ») : le CV de « Camille Durand » et ses phrases avant / après (mêmes faits, seuls les mots changent).
- Fait vérifié : Claude accepte les PDF et Word en pièce jointe (support.claude.com, « Upload files to Claude »).

---
*Ci-dessous : notes de la v1 (récit, sources et chiffres France Travail retirés de la vidéo en v2).*

## Pourquoi ce sujet (vidIQ, 30/11/2026)
- TikTok @julie.jobtips : 273,9 K vues, 289 fois la médiane du compte.
- Instagram @chloe.persuasiv : 585 K vues, 173 fois.
Idée n°3 de `CONTENT/IDEES_SUJETS_TENDANCE.md`.

## L'angle
Démonter le mythe (« 75 % des CV sont rejetés par un robot ») avec ce que disent les sources officielles, puis donner la vraie méthode : les mots de l'offre, tes vraies expériences, ce qui manque, le format. **Claude n'invente jamais une expérience.**

## Récit (13 phrases, 68,9 s)
1. *(couverture animée)* Ton CV est trié par un robot ? Tu envoies des candidatures, et personne ne répond.
2. **Avant / Après** (exemple) : Voici le même CV, avant et après : Claude y met les mots exacts de l'offre.
3. **Le mythe** (vraie page France Travail derrière) : On lit partout que soixante-quinze pour cent des CV sont rejetés par un robot. Je n'ai trouvé aucune source solide derrière.
4. **France Travail** (vraie page, phrase surlignée) : France Travail dit l'inverse : un logiciel de tri ne décide pas de t'embaucher. Il classe, et c'est un humain qui tranche.
5. **Pas de refus automatique** (vraie page) : Il n'envoie même pas de refus : les candidatures moins bien notées sont archivées, pas supprimées.
6. **27 %** (vraie page) : Et selon l'APEC, seules vingt-sept pour cent des entreprises françaises en utilisent un.
7. **La méthode** (vraie page Hellowork, puis reconstitution claude.ai) : Mais ces logiciels comparent surtout des mots-clés. Alors donne à Claude ton vrai CV, et l'offre.
8. **Les mots de l'offre** (reconstitution) : Il repère les mots de l'offre, puis reformule tes vraies expériences avec ces mots, sans rien inventer.
9. **Ce qui manque** (reconstitution) : Et s'il te manque une compétence, il te le dit, au lieu de l'inventer.
10. **La formulation exacte** (vraie page France Travail) : Utilise la formulation exacte de l'offre. Si elle dit gestion de projet Agile, n'écris pas méthodes agiles.
11. **Le format** (vraie page France Travail) : Côté format : des titres classiques, un PDF dont on peut sélectionner le texte, et pas de tableaux.
12. **Les limites** (vraie page Hellowork) : Ça t'aide à être repéré. Ça ne remplace ni ton expérience, ni ta relecture.
13. **Appel à l'action** : Commente « CV », et je t'envoie les prompts !

## Faits vérifiés, avec leur source (pages lues le 30/11/2026)
- **France Travail** — https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/cv-lettre-de-motivation-e-mail/logiciels-de-recrutement-ats-ada.html (capturée, surlignée dans la vidéo) :
  - « Un ATS ne décide pas de vous embaucher. Jamais. Il organise, classe et filtre, c'est tout. À chaque étape du processus, c'est un recruteur humain qui lit, évalue et tranche. »
  - « L'ATS peut-il me rejeter définitivement ? Non. Un ATS n'envoie pas de refus, il classe. Les candidatures moins bien notées sont archivées, pas supprimées. »
  - « Selon l'APEC 2025, seules 27 % de l'ensemble des entreprises françaises utilisent un ATS. »
  - « Utilisez la formulation exacte de l'offre. Exemple : si l'offre dit « Gestion de projet Agile », écrivez « Gestion de projet Agile » (pas « méthodes agiles » ou « Scrum »). »
  - titres standards (« Expérience professionnelle », « Formation », « Compétences »), PDF texte, pas de tableaux ni de zones de texte.
- **Hellowork** — https://www.hellowork.com/fr-fr/medias/optimiser-cv-ats-2025.html (capturée) : « l'ATS reste un outil de tri, et non de décision » (Emilien Savergne, product manager) ; reprendre les mots-clés de l'offre ; un CV au format PDF.
- **Apec** : « Comment faire un CV efficace pour les ATS ? » et « Les 8 prompts incontournables pour booster votre recherche d'emploi » (apec.fr). Le site refuse les navigateurs automatiques (403) : **pas de capture, pas de contournement**. Les pages sont citées dans la ressource.

## Ce qui n'est PAS affiché ni dit, et pourquoi
- **« 75 % des CV rejetés par un robot »** : affiché uniquement barré, comme un mythe. Les sites qui le répètent ne publient pas de méthode. Une enquête Enhancv (25 recruteurs, marché américain) est un simple indice, trop petite pour être citée.
- **Les chiffres sur les grandes entreprises** : la page France Travail se contredit (68 % pour les 5 000 salariés et plus dans un encadré, 68 à 75 % pour les plus de 200 salariés ailleurs). La vidéo ne cite que **27 %**. La ressource dit « plus fréquent dans les grandes entreprises ».
- **« 50 % du score dépend des mots-clés »** (page France Travail) : sans source, non utilisé.
- **« 80 % des recruteurs utilisent un ATS »** (Hellowork) : compte aussi les intentions, population différente des 27 % d'entreprises. Non utilisé, pour ne pas mélanger deux chiffres.

## Ce qui est réel, reconstitué, exemple
- **Réel** : captures de francetravail.fr et hellowork.com (30/11/2026) ; photo de couverture Unsplash `O4nTgxWr5Sc` (Jan Baborák, licence Unsplash).
- **Reconstitué, marqué « Reconstitution »** : les fenêtres claude.ai.
- **Exemple, marqué « Exemple »** : le CV de « Camille Durand », l'offre et ses mots-clés, le mot « Jira » absent du CV. Le texte « avant » et le texte « après » contiennent les mêmes faits.

## Couverture
- Photo : femme de dos devant son ordinateur portable (Unsplash O4nTgxWr5Sc).
- Titre « Ton **CV** est trié par un **robot** ? », capture France Travail et CV d'exemple, logo Claude, pastille « Mythe ou vérité ? ».
- **Dans la zone sûre de la grille Instagram** : contenu y 310 → 1582 (zone y 300 → 1620), contrôlé par `cover-safe.cjs --check`.

## Contrôles faits (30/11)
- `tts.py` : similarité de transcription ≥ 0,95 sur les 13 phrases (s10 : 0,99 après reformulation).
- `qa.cjs` vert, 689 instants sans chevauchement de texte, aucun texte qui déborde, aucun logo sur un texte.
- `standard.cjs` vert : 8 éléments animés dans la 1re seconde, sous-titres sur 13 phrases sur 13, captures réelles sur 8 scènes sur 11 (73 %) ; couverture dans la zone sûre de la grille.
- Son : −14,0 LUFS, crête −1,4 dBFS. Aucune image figée.

# Reel n°19 — « Ton CV est trié par un robot ? » (l'IA adapte ton CV, sans rien inventer)

**État au 30/11/2026 : tout est prêt SAUF la voix.** Le plafond de dépense mensuel du projet Google (voix Gemini « Charon ») est atteint : `tts.py` renvoie une erreur 429. Hari a choisi « reel muet pour l'instant ». Le minutage actuel (70,3 s) est **estimé** (0,305 s par mot, mesuré sur la voix du n°18) ; il se recale tout seul quand la vraie voix existe. Aucun MP4 final n'est livré.

## Pour finir (quand le plafond Gemini est relevé)
```
cd CONTENT/2026-11-30_reel-cv-ia-ats
python3 -I tts.py /tmp/w23          # vraie voix Charon ; remplace audio/voice-report.json (la ligne « estime » disparaît)
python3 -I plan.py && node assemble.cjs && node events.cjs && node qa.cjs
node standard.cjs .                 # doit rester vert
node synth.cjs /tmp/w23 && node render.cjs --out out/reel-muet.mp4 --frames /tmp/w23/frames --workers 4
python3 -I mix.py /tmp/w23 out/reel-muet.mp4 out/reel-19.mp4 --sans-nappe --sfx 0.3   # −14 LUFS
# contrôles : ebur128, freezedetect=n=0.001:d=1.5, puis d=0.5 sur les 3 premières secondes
```
Puis copier le MP4 dans `REELS_INSTAGRAM/reel-instagram-reflexia-19.mp4`, mettre à jour `INDEX.md` et `LIENS_INSTAGRAM.md`, envoyer à Hari.
Après la vraie voix, relire les phrases où la lecture peut changer l'intonation (comme la s8 du n°18) et la durée totale (≤ 90 s).

## Pourquoi ce sujet (vidIQ, 30/11/2026)
- TikTok @julie.jobtips : 273,9 K vues, 289 fois la médiane du compte.
- Instagram @chloe.persuasiv : 585 K vues, 173 fois.
Idée n°3 de `CONTENT/IDEES_SUJETS_TENDANCE.md`.

## L'angle
Démonter le mythe (« 75 % des CV sont rejetés par un robot ») avec ce que disent les sources officielles, puis donner la vraie méthode : les mots de l'offre, tes vraies expériences, ce qui manque, le format. **Claude n'invente jamais une expérience.**

## Récit (13 phrases, durée estimée 70,3 s)
1. *(couverture animée)* Ton CV est trié par un robot ? Tu envoies des candidatures, et personne ne répond.
2. **Avant / Après** (exemple) : Voici le même CV, avant et après : Claude y met les mots exacts de l'offre.
3. **Le mythe** (vraie page France Travail derrière) : On lit partout que soixante-quinze pour cent des CV sont rejetés par un robot. Je n'ai trouvé aucune source solide derrière.
4. **France Travail** (vraie page, phrase surlignée) : France Travail dit l'inverse : un logiciel de tri ne décide pas de t'embaucher. Il classe, et c'est un humain qui tranche.
5. **Pas de refus automatique** (vraie page) : Il n'envoie même pas de refus : les candidatures moins bien notées sont archivées, pas supprimées.
6. **27 %** (vraie page) : Et selon l'APEC, seules vingt-sept pour cent des entreprises françaises en utilisent un.
7. **La méthode** (vraie page Hellowork, puis reconstitution claude.ai) : Mais ces logiciels comparent surtout des mots-clés. Alors donne à Claude ton vrai CV, et l'offre.
8. **Les mots de l'offre** (reconstitution) : Il repère les mots de l'offre, puis reformule tes vraies expériences avec ces mots, sans rien inventer.
9. **Ce qui manque** (reconstitution) : Et s'il te manque une compétence, il te le dit, au lieu de l'inventer.
10. **La formulation exacte** (vraie page France Travail) : Reprends la formulation exacte de l'offre : gestion de projet Agile, pas méthodes agiles.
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
- `qa.cjs` vert (la vérification de la voix est suspendue tant que la voix est estimée), 703 instants sans chevauchement de texte, aucun texte qui déborde.
- `standard.cjs` vert : 8 éléments animés dans la 1re seconde, sous-titres sur 13 phrases sur 13, captures réelles sur 8 scènes sur 11 (73 %).
- **Pas encore fait** : voix, rendu, mixage, contrôle de gel d'image, planche relue sur le rendu final.

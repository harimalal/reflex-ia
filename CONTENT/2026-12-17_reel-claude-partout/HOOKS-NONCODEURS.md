# Reel n°27 : version non-codeurs (17/12/2026)

Demande de Hari : « Refais le n°27 avec une accroche pour non-codeurs. »
Point de départ : la simulation de 100 viewers (`CONTENT/REELS_VEILLE/2026-12-17_simulation-100/RAPPORT.md`).
- Les entrepreneurs non-tech partent en disant « pas pour moi » : le code, les termes anglais et les lignes de commande les repoussent.
- Son coupé, le n°27 ne retient que 47 % des viewers à 3 s.
- Le moment le plus fort se situe vers 13 s : « les skills rangés en dossiers ».
- Le reel GitHub qui marche part d'une question de débutant et d'un bénéfice business.

Planche : `planche-27-noncodeurs.png`, soit 3 ouvertures × 8 images, plus 6 images du corps ajusté. Sources : `src/nc/`, c'est-à-dire `scene-nc.html`, `frames-nc.js`, `shot-nc.cjs`, `cap.cjs` et `planche-nc.py`. Les images (`frames-nc/`) sont exclues de git. Il n'y a ni voix ni vidéo.

## Faits utilisés (déjà vérifiés dans SCRIPT.md, docs officielles lues le 17/12)
- CLAUDE.md est lu au début de chaque session. Celui du projet est partagé par le dépôt ; `~/.claude/CLAUDE.md` reste local (https://code.claude.com/docs/en/memory).
- Les skills et les agents du dépôt (`.claude/skills`, `.claude/agents`) se chargent aussi dans le cloud ; `~/.claude/skills` non (https://code.claude.com/docs/en/skills, https://code.claude.com/docs/en/claude-code-on-the-web).
- Les sessions cloud continuent ordi fermé et se suivent depuis l'app Claude (https://code.claude.com/docs/en/claude-code-on-the-web).
- Preuves maison :
  - les vraies règles du CLAUDE.md de reflex-ia, traduites en langage simple : « Jamais de données inventées », « Vérifier le site avant de publier » (le build doit être vert avant le push), « Messages courts, en français » (les commits en français) ;
  - les 10 skills du dépôt appmee ;
  - les 3 agents ;
  - ce site, les carrousels et cette vidéo.
- **Interdits respectés** : ni « sans savoir coder », ni « aucune compétence », ni temps gagné, ni chiffre non sourcé. Rien ne promet que c'est accessible sans technique.

## Les 10 hooks (3 couches ; la durée est estimée à 2,6 mots/s)
| # | Famille | Formule | Verbal | Texte écran (sans son) | Visuel d'ouverture (sans terminal) | « Tu » | Note /10 |
|---|---|---|---|---|---|---|---|
| 1 | tu aux commandes | H42 miroir | « Tu réexpliques tout à ton IA ? » (≈ 2,3 s) | « Tu réexpliques tout à ton IA ? » | conversation générique : la même consigne recopiée lundi, mardi, mercredi, tampon « ×3 » | oui | **9** : question de débutant + douleur vécue ; pas de code |
| 2 | curiosité / contre-pied | H32 « ce n'est pas X » | « Claude Code ne sert pas qu'à coder. » (≈ 2,3 s) | « Ne sert pas qu'à coder » | la fiche « Tes règles » | non | **8** : rassure les non-codeurs, mais contient « code » |
| 3 | tu aux commandes | H41 « si tu… » | « Tu n'es pas développeur ? Regarde ça. » (≈ 2,3 s) | « Pas développeur ? » | un bureau d'entrepreneur (post, devis, carrousel) | oui | 7 : « regarde ça » est vague, et le contenu doit tenir la promesse |
| 4 | toi vs eux | H45 | « Eux réexpliquent tout. Toi, tu l'écris une fois. » (≈ 3,1 s) | « Toi : une fois » | écran scindé : 3 bulles / 1 fiche | oui | 7 : trop long |
| 5 | interruption | H48 « Stop. » | « Stop. Arrête de tout réexpliquer à ton IA. » (≈ 3,1 s) | « STOP » | image figée sur les bulles répétées | oui | 7 : trop long, ton injonctif |
| 6 | boucle | H19 question | « Et si ton IA continuait, ordi fermé ? » (≈ 2,7 s) | « Ordi fermé, elle continue ? » | capot qui se ferme, téléphone | oui | 8 : fait vérifié ; bénéfice moins quotidien pour un non-codeur |
| 7 | résultat d'abord | H16 cold-open | « Ce site, mes carrousels, cette vidéo : un seul dossier. » (≈ 3,5 s) | « 1 dossier » | le dossier `.claude` qui s'ouvre | non | 6 : en « je », trop long |
| 8 | chiffre | H52 | « Un dossier, trois pièces, et ton IA se souvient. » (≈ 3,5 s) | « 1 dossier · 3 pièces » | le dossier et ses 3 cartes | oui | 6 : trop long ; « se souvient » est à nuancer (elle relit un fichier) |
| 9 | « personne ne te dit » | H44 | « Personne ne te dit que ton IA peut relire tes règles. » (≈ 4 s) | « Tes règles, relues » | la fiche « Tes règles » | oui | 5 : trop long |
| 10 | avant/après sans l'après | H57 | « Avant, je recopiais mes consignes. Maintenant… » (≈ 2,7 s) | « Avant / maintenant » | 3 bulles barrées | non | 6 : en « je », récompense retardée |

Bilan : 7 hooks sur 10 en « tu », réparties sur 8 familles, sans aucun terminal avant 3 s.

## Les 3 ouvertures rivales (une variable changée à la fois)
- **A, la référence** : « Tu réexpliques tout à ton IA ? »
  - Cadre = le problème : une conversation générique, sans marque. La même consigne « Rappel : réponds en français. Pas de chiffres inventés. Phrases courtes. » revient lundi, mardi, mercredi, avec un tampon « ×3 ».
  - À 3 s, un whip-pan vers le dossier.
  - Boucle finale : « Enregistre… et tu n'expliques plus rien deux fois. » Les 3 bulles barrées passent au fond ; une seule demande s'affiche avec « ✓ A relu tes règles (CLAUDE.md) », puis le bouton doré.
- **B** : même ligne que A, cadre visuel changé = **la solution d'abord**.
  - La fiche « Tes règles (CLAUDE.md) » se réécrit et reçoit lundi, mardi, mercredi « ✓ relu ».
  - À 3 s, la fiche glisse dans le dossier.
  - Boucle finale : même voix ; la fiche de la couverture revient avec ses 3 jours relus, puis le bouton doré.
- **C** : même cadre que B, ligne dite changée.
  - Accroche : « Claude Code ne sert pas qu'à coder. » Relance : « Il garde tes règles : tu les écris une seule fois. »
  - Boucle finale : « Enregistre… Claude Code, pas que pour coder. » Le dossier et ses 3 pièces s'affichent, puis le bouton doré.
- **Relance à environ 3,4 s, commune à A et B** : « Avec Claude Code, tu l'écris une seule fois. » Le dossier s'ouvre sur 3 cartes en français, avec le terme exact entre parenthèses : « Tes règles (CLAUDE.md) », « Tes méthodes (skills) » avec 4 petits dossiers violets, « Tes experts (agents) ». L'image des dossiers, citée comme moment fort vers 13 s, arrive ainsi dès 5 s.
- **Recommandation** : **A**.
  - C'est la question de débutant avec une douleur concrète, comme le reel GitHub qui garde les entrepreneurs.
  - Le texte écran se lit sans le son.
  - Il n'y a pas le mot « code » avant 3 s.
  - On teste B contre A pour mesurer l'effet « solution d'abord ».

## Texte complet ajusté (ouverture A, estimé ≈ 43 s)
| # | Instant | Voix | Rôle |
|---|---|---|---|
| 0 | 0,85 | Tu réexpliques tout à ton IA ? | hook |
| 1 | 3,4 | Avec Claude Code, tu l'écris une seule fois. | relance < 5 s |
| 2 | 6,8 | Un : tes règles, dans un fichier. Il le relit à chaque conversation. | bloc 1 |
| 3 | 11,3 | Tu ne répètes plus rien. | relance choc |
| 4 | 13,5 | Deux : tes méthodes, rangées en dossiers. Il prend la bonne quand il en a besoin. | bloc 2 |
| 5 | 19,6 | Ici : dix méthodes, prêtes à servir. | relance chiffre (10 skills, dépôt appmee) |
| 6 | 22,2 | Trois : des experts que tu crées, qui travaillent à la chaîne. | bloc 3 |
| 7 | 26,7 | C'est comme ça que j'ai fait ce site, mes carrousels… et cette vidéo. | relance preuve |
| 8 | 32,0 | Et ça continue même ordi fermé. | relance (ancien hook) |
| 9 | 34,6 | À une condition : tout vit dans ton dossier en ligne, sur GitHub. | condition |
| 10 | 39,5 | Enregistre… et tu n'expliques plus rien deux fois. | CTA doré + boucle |

## Changements du corps (avant → après)
**Voix**
- s1 : « Parce que tout tient dans un dossier : point claude. » → « Avec Claude Code, tu l'écris une seule fois. »
- s2 : « Un : la mémoire. Ton CLAUDE.md, relu au début de chaque session. » → « Un : tes règles, dans un fichier. Il le relit à chaque conversation. »
- s3 : « Tu ne répètes plus tes règles. » → « Tu ne répètes plus rien. »
- s4 : « Deux : les skills. Tes méthodes, rangées en dossiers, que Claude charge quand il en a besoin. » → « Deux : tes méthodes, rangées en dossiers. Il prend la bonne quand il en a besoin. »
- s5 : « Ici : dix skills, un seul dépôt. » → « Ici : dix méthodes, prêtes à servir. »
- s6 : « Trois : les agents. Des experts que tu crées, qui s'enchaînent. » → « Trois : des experts que tu crées, qui travaillent à la chaîne. »
- s7 : « …j'ai construit ce site… » → « …j'ai fait ce site… »
- s8 (nouveau) : « Et ça continue même ordi fermé. » L'ancien hook passe en relance.
- s8/s9 : « La condition : tout vit dans ton dépôt GitHub. » + « Ce qui reste sur ton ordi… reste sur ton ordi. » → « À une condition : tout vit dans ton dossier en ligne, sur GitHub. » La nuance `~/.claude` reste à l'écran seulement.
- s10 : « Enregistre… et ton ordi peut rester fermé. » → « Enregistre… et tu n'expliques plus rien deux fois. »

Plus aucun mot anglais dans la voix, hormis les noms propres « Claude Code » et « GitHub ».

**Écran et plans**
- 0–3 s : plus de MacBook ni de terminal. On voit une conversation générique (A) ou la fiche « Tes règles » (B, C).
- Pastilles : « La mémoire » → « Tes règles » ; « Les skills » → « Tes méthodes » avec « (skills) » en petit ; « Les agents » → « Tes experts » avec « (agents) ».
- Plan mémoire :
  - l'éditeur CLAUDE.md (lignes de code) devient la fiche « Tes règles (CLAUDE.md) » : 3 vraies règles en langage simple ;
  - les sessions « ✓ Read CLAUDE.md » deviennent « Conversation de lundi… ✓ a relu tes règles » dans claude.ai/code.
- Plan méthodes : le terminal noir « Skill(reel-factory-reflexia) » est remplacé par claude.ai/code en clair. On y lit « Fais-moi un reel sur Notion » puis « ✓ Méthode : reel-factory-reflexia · les autres restent rangées ».
- Plan experts : le bandeau terminal `Task(…)` disparaît. Les cartes deviennent « Trouve l'accroche → Écrit le texte → Découpe les plans », avec le nom de l'agent entre parenthèses.
- Plan « ordi fermé » (nouveau, ≈ 32 s) : le MacBook fermé passe flou au fond, et l'iPhone (app Claude, onglet Code) affiche ses étapes en français (« A relu tes règles », « Méthode chargée », « Expert : l'accroche »).
- Plan condition : la vraie page GitHub, avec la carte « Ton dossier en ligne (dépôt GitHub) ». `~/.claude` est grisé, avec « ce qui reste sur ton ordi ne te suit pas » et le tampon « RESTE ICI ».
- Preuves (site, carrousels, vidéo) : les plans de la v2 sont gardés. Il faudra ajouter une légende française au-dessus de chaque terminal (« le site vérifié puis publié », « 11 slides générées », « cette vidéo enregistrée »). Ces plans ne sont pas sur la planche.
- Gardés tels quels : les mouvements de caméra de la v2, le style des carrousels, la charte C, le bouton doré, et REFLEX·IA sur la couverture seulement.

## Limites
- La conversation de l'ouverture A est générique, sans marque. Elle illustre une habitude (recopier sa consigne), pas le comportement mesuré d'un outil précis.
- « Il le relit à chaque conversation » simplifie « au début de chaque session » (doc memory).
- « Dix méthodes » compte les skills du dépôt appmee, pas ceux de reflex-ia (2).
- Les durées sont estimées et seront recalées avec la vraie voix. C : la relance est plus longue, d'où un raccord à 7,4 s.
- Sur la planche, les fiches et les conversations restent assez petites ; la moitié basse des couvertures B et C est vide. C'est à agrandir au montage.
- La simulation de 100 viewers ne départageait pas les accroches à 3 s (contrôle négatif non discriminant). Le choix A / B / C reste à valider sur les vraies statistiques Instagram (`calibration.csv`).

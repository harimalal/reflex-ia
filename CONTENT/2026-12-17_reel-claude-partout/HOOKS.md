# Reel n°27 « Claude Code partout » : hooks, ouvertures, structure (étape 1 du protocole)

Demande de Hari (16/12) : variante du n°26 (même niveau d'exigence) sur Claude Code « pas que pour coder mais surtout pour créer tes propres logiciels » : la mémoire, les skills, les systèmes, « plus besoin d'ordinateur, ton .claude fonctionne partout où tu te connectes ». Inspiration : `CONTENT/REELS_VEILLE/2026-12-16_claude-partout/analyse/FICHE.md` (explainer « C'est quoi GitHub ? », 89 s).
Rien n'est généré (ni voix, ni vidéo). Hari choisit A, B ou C.

## 1. Faits sourcés (docs officielles, recherche du 16/12)
Source : documentation Claude Code, code.claude.com/docs (pages « Use Claude Code in the cloud », « Claude Code on mobile », « How Claude remembers your project », « Extend Claude with skills ») — lues via résumés de recherche, pas page par page : à relire avant publication.
1. Une **session cloud** tourne sur l'infrastructure d'Anthropic et part d'un **clone neuf du dépôt** GitHub choisi (dépôt + branche).
2. Ce qui **voyage avec le dépôt** : le `CLAUDE.md` du projet, `.claude/rules/`, `.claude/skills/`, `.claude/agents/`, `.claude/commands/` (ils font partie du clone).
3. Ce qui **ne voyage pas** : le `~/.claude/CLAUDE.md` personnel et `~/.claude/skills/` de ta machine. Contournements officiels : mettre le skill dans `.claude/skills/` du dépôt, ou l'activer sur le compte claude.ai (les skills du compte se chargent aussi en session cloud).
4. L'**app mobile Claude** (onglet Code) lance et suit les sessions cloud ; il faut un compte claude.ai et GitHub connecté (pas une clé API Console ni Bedrock).
5. **Mémoire** : `CLAUDE.md` projet (`./CLAUDE.md` ou `./.claude/CLAUDE.md`) = partagé par le contrôle de version, lu à chaque session ; `~/.claude/CLAUDE.md` = préférences personnelles, sur la machine. (Il existe aussi une mémoire automatique par projet dans `~/.claude/projects/…`, elle aussi sur la machine.)
6. Limite : en environnement hébergé par Anthropic, les règles `allow` de `.claude/settings.json` du dépôt ne s'appliquent pas.

**Formulation exacte à tenir** : « plus besoin de **ton** ordinateur : depuis le navigateur ou le téléphone, Claude Code repart de **ton dépôt GitHub**, avec la mémoire, les skills et les agents qui sont **dedans** ». Pas « partout où tu te connectes » sans condition : ce qui est seulement dans `~/.claude` de l'ordinateur ne suit pas.

## 2. Notre preuve (constatée dans ce dépôt, 16/12)
- `reflex-ia/.claude/` : `CLAUDE.md` (70 lignes, règles réelles : « Jamais de données inventées », « npm run build avant tout push »…), `skills/hook-patterns`, `skills/playbook`, `agents/expert-hook`, `expert-script`, `expert-structure`, `settings.json`.
- Cette session de travail tourne **dans le cloud** sur le dépôt cloné : skills et agents du dépôt chargés sans ordinateur de Hari.
- Dépôt `appmee` : 11 skills dans `.claude/skills/` (dont `reel-factory-reflexia`, `studio-lancement-app`, `video-playbook`).
- « Créer tes propres logiciels » — nos vrais exemples : le site Reflex IA (Astro, déployé sur Cloudflare Pages), la chaîne de fabrication des reels (voix, rendu, contrôle qualité), la Carousel Factory, les skills et agents eux-mêmes. 31 fichiers vidéo dans `CONTENT/REELS_INSTAGRAM/` (comptage du dossier ; à ne pas présenter comme « 31 reels publiés »).
- **Non établi** (jamais écrit comme fait) : « sans savoir coder », temps gagné, « tout se fait seul », « partout » sans GitHub, nombre de logiciels créés.

## 3. 10 hooks (3 couches ; aucun ne repose sur un prix)
| n° | Famille | Formule | Verbal (≈ durée) | Texte écran | Visuel d'ouverture | Son | Tu | Note /10 |
|---|---|---|---|---|---|---|---|---|
| 1 | résultat d'abord | H2/H16 | « Ordi fermé. Tes skills tournent encore. » (≈ 2,3 s) | « Ordi fermé. » | capot qui se ferme → téléphone en session | clac + whoosh | oui | 9 |
| 2 | ce n'est pas X | H32 | « Claude Code, pas que pour coder. » (≈ 2,3 s) | « Pas que pour coder » | dossier `.claude` qui s'ouvre | pop | non | 8 |
| 3 | boucle / phrase coupée | H30 | « Ton dossier .claude te suit… » (cut) « …partout. » (≈ 2,5 s) | « … » | dossier qui saute d'un appareil à l'autre | coupe sèche | oui | 8 (« partout » à nuancer dans le corps) |
| 4 | tu, diagnostic | H40 | « Tu utilises Claude Code juste pour coder ? » (≈ 2,7 s) | « Juste pour coder ? » | terminal avec 3 lignes de code qui se transforment en cartes | buzzer doux | oui | 7 |
| 5 | chiffre exact | H52 | « 1 dossier. 11 skills. Aucun ordi allumé. » (≈ 2,3 s) | « 1 · 11 · 0 » | compteur 1 → 11 → 0 | tics | non | 7 (11 = dépôt appmee ; chiffre de notre cas, pas une généralité) |
| 6 | interruption | H48 | « Stop. Ton Claude n'est pas coincé sur ton ordi. » (≈ 3,1 s : trop long) | « STOP » | image figée puis le dossier s'échappe de l'écran | silence + impact | oui | 6 |
| 7 | liste (inspiration) | H22 | « Claude Code : 3 choses que tu ne sais pas encore. » (≈ 3,0 s) | « 3 choses » | gros « 3 » plein écran | 3 tics | oui | 6 (présume ce que le spectateur ignore) |
| 8 | avant / après | H57 | « Avant, il oubliait tout. Maintenant, il relit tes règles. » (≈ 3,5 s : trop long) | « Il se souvient » | carnet vide → CLAUDE.md qui s'écrit | frappe | oui | 6 (« oubliait tout » exagère) |
| 9 | tu vs eux | H45 | « Eux codent avec Claude. Toi, tu construis tes outils. » (≈ 3,5 s : trop long) | « Eux : code. Toi : outils. » | écran scindé terminal / cartes d'outils | whoosh | oui | 6 |
| 10 | call-out | H41 | « Si tu bosses sur ton téléphone, ton Claude Code y est déjà. » (≈ 3,5 s) | « Sur ton téléphone » | téléphone, onglet Code | ding | oui | 5 (« y est déjà » faux sans dépôt GitHub) |
Familles : résultat d'abord, contre-pied, boucle, diagnostic tu, chiffre, interruption, liste, avant/après, tu vs eux, call-out (10). « Tu » : 7/10.

## 4. Les 3 ouvertures rivales (une variable à la fois)
- **A (référence, ligne n°1)** : « Ordi fermé. Tes skills tournent encore. » Cadre : ordinateur ouvert avec le terminal Claude Code → le capot se ferme (« clac ») → le téléphone glisse, session cloud en cours (CLAUDE.md lu, skill, 2 agents chargés).
  - Boucle finale : « …et ton ordi peut rester fermé. » → dernière image = ordi fermé + téléphone en session + CTA doré (miroir).
- **B (change le cadre visuel)** : même ligne. Cadre : grand dossier `.claude` → s'ouvre, 4 pièces en vrac (CLAUDE.md mémoire, hook-patterns skill, expert-hook et expert-script agents) → les pièces sont **jetées dedans** (chute + rebond, même geste que les logos du n°26) → le dossier **saute** de l'ordinateur fermé au téléphone, le navigateur claude.ai/code à côté. C'est le visuel signature (équivalent du rail de logos).
  - Boucle finale : même phrase ; les 3 appareils, le dossier posé sur le téléphone, CTA doré.
- **C (change la ligne dite, cadre de B gardé)** : « Claude Code, pas que pour coder. »
  - Boucle finale : « …et il construit tes outils. »
- Relance commune à ≈ 4,5 s : « Tout tient dans un dossier : .claude. » (la vraie arborescence de reflex-ia s'écrit ligne à ligne) → raccord bloc 1.
- **Recommandé : B** (même ligne que A, seul le visuel change ; c'est le visuel le plus fort et le plus réutilisable dans le corps).

## 5. Structure proposée du corps (expert-structure, S7 « système IA = pièces + workflow » + S9 boucles), ≈ 40 s
| t (estimé) | Bloc | Voix (indicative) | Mise en scène (différente par bloc) | Relance |
|---|---|---|---|---|
| 0,8–3,2 | Hook | selon A/B/C | voir ci-dessus | — |
| 3,5–6 | Relance | « Tout tient dans un dossier : .claude. » | arborescence réelle qui s'écrit, étiquettes colorées | ★ 4,5 s |
| 6–12 | 1 · La mémoire | « Il relit tes règles à chaque session. » | carte CLAUDE.md réelle qui s'écrit à la machine ; 3 pastilles « Session 1/2/3 ✓ relu » | ★ 11 s « Tu ne répètes plus rien. » |
| 12–19 | 2 · Les skills | « Tes méthodes deviennent des skills. » | cartes de skills jetées dans `skills/` (chute, rebond, onde), compteur jusqu'à 11 (cas appmee) | ★ 17 s « Et ils travaillent en équipe. » |
| 19–26 | 3 · Les systèmes | « Des agents qui s'enchaînent : un logiciel à toi. » | 3 experts branchés en chaîne (hook → script → structure) → sortie : planche de reel ; puis tampons « site », « chaîne de reels », « Carousel Factory » | ★ 25 s « Le piège ? » |
| 26–34 | 4 · Partout… à une condition | « Navigateur, téléphone : tout repart de ton dépôt GitHub. Ce qui reste sur ton ordi, lui, ne suit pas. » | le dossier saute ordi → navigateur → téléphone ; un 2e dossier gris `~/.claude` reste coincé sur l'ordi (tampon « reste ici ») | ★ 30 s (payoff de la condition) |
| 34–40 | CTA + boucle | « Enregistre-le… et ton ordi peut rester fermé. » | bouton doré, miroir de l'ouverture | — |
Animations physiques et son par geste (pop, chute, frappe, tampon, whoosh) ; mise en scène jamais répétée deux fois de suite ; aucune donnée sans source.

## 6. Limites
- Docs officielles lues via résumés de recherche : relire les 4 pages avant le script final (le fonctionnement cloud évolue vite).
- Interfaces (terminal, navigateur claude.ai/code, app Claude) = reconstitutions ; à remplacer par de vraies captures si possible.
- « 11 skills » est notre cas (dépôt appmee), à dire comme tel.
- Le hook A/B dit « tes skills tournent encore » : vrai seulement pour les skills du dépôt ou du compte claude.ai → la condition est dite dans le bloc 4 (comme « une tâche bien cadrée » au n°26).
- Durées estimées à 2,6 mots/s, à recaler avec la voix.

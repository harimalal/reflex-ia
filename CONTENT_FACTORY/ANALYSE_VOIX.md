# Analyse voix — 17 créateurs IA (2026-10-23)

Méthode : recherche web le 23/10/2026 sur chaque créateur (pages officielles, chaînes, profils, articles tiers). LinkedIn, TikTok et Instagram ne sont pas lisibles depuis l'environnement cloud : l'analyse s'appuie sur les autodescriptions, les titres de vidéos, les pages de cours et des résumés tiers, pas sur une lecture post par post. Les jugements de ton sont donc des indices, à confirmer sur quelques posts réels.

Grille : posture · rapport à la preuve (1 faible → 3 fort) · axe outils ↔ systèmes · format phare · à retenir / à éviter pour Reflex IA.

## Grille

| Créateur | Posture | Preuve | Axe | Format phare | À retenir / à éviter |
|---|---|---|---|---|---|
| Simon Willison (EN) | Praticien-chercheur, humble | 3 | Systèmes | Blog, TIL, link blog commenté | Retenir : les TIL (« ce que je viens de comprendre », sans prétention de révélation), la transparence totale (il publie ses sessions Claude Code). |
| Wyndo, The AI Maker (EN) | Bâtisseur qui documente son système | 2 | Systèmes | Newsletter, teardowns mensuels | Retenir : le modèle le plus proche de Reflex IA (newsletter opérée à ~80 % par Claude Code, posts sociaux générés depuis la newsletter). Chiffres auto-déclarés. |
| Cole Medin (EN) | Bâtisseur open source | 3 | Systèmes | Tutos 30-60 min, code à l'écran, repo GitHub lié | Retenir : chaque contenu livré avec son code. |
| IndyDevDan (EN) | Ingénieur « agentique » | 2 | Systèmes | YouTube, cours | Retenir : principe affiché « éviter la hype, outils réels ». Éviter : les promesses « 10x » de ses pages de cours, contradictoires avec ce principe. |
| Ethan Mollick (EN) | Chercheur pédagogue | 3 | Usages | Newsletter, guides « quels outils valent leur prix » | Retenir : vue « fondée sur la recherche », il écrit lui-même et n'utilise l'IA qu'en relecture. |
| Nate B. Jones (EN) | Stratège contrarien | 2 | Usages | Vidéo quotidienne, Substack | Retenir : titres contrariens efficaces (« X est incroyable. Ça ne comptera pas. Voilà pourquoi. »). Éviter : le rythme quotidien et les titres qui promettent plus que la preuve. |
| Allie K. Miller (EN, F) | Conseillère business | 2 | Usages | LinkedIn, accroche à la 1re personne | Retenir : accroche « gain de temps » concrète et personnelle. Éviter : le gain annoncé sans mesure. |
| Rachel Woods (EN, F) | Ex-data scientist, IA pour PME | 2 | Usages → ops | TikTok courts, simplification | Retenir : vulgarisation par cas d'usage précis (« écrire une fiche de poste avec l'IA »), point de départ simple (ChatGPT + Zapier/Make). |
| Meydeey, Le Labo IA (FR) | Architecte IA, formateur | 2 | Systèmes | YouTube Claude Code, n8n, guides écrits | Retenir : guides pas à pas détaillés. Éviter : titres hype (« Je ne paierai PLUS de développeur »). |
| Melvynx (FR) | Dev, formateur | 2 | Systèmes | YouTube, skills open source | Retenir : skills publiés sur GitHub. Éviter : « L'APP PARFAITE en 1 HEURE ». |
| Henri, ExplorIA (FR) | Vulgarisateur, communauté | 1 | Outils | YouTube, Skool (~16 000 membres) | Éviter : « INCROYABLES », « fait TOUT à votre place ». |
| Anthony Marandon (FR) | Dev, productivité | 2 | Systèmes | YouTube Claude Code | Retenir : angle coût (« tu trouves Claude Code trop cher ? »). Éviter : « x7 sa productivité » sans protocole. |
| Ludovic Salenne (FR) | Formateur grand public | 1-2 | Outils | YouTube (220-260 k abonnés), communauté payante | Retenir : régularité et pédagogie outils. Éviter : le catalogue d'outils sans verdict. |
| Justine Morin (FR, F) | Entrepreneuse, académie | 1-2 | Usages | YouTube, podcast, académie | Retenir : cible entrepreneurs « sans grosse équipe », proche de la nôtre. |
| Marjolaine Grondin (FR, F) | Fondatrice (Jam, 10 ans), bootcamp | 2 | Usages | Bootcamp, podcasts | Retenir : récit d'échecs réels (pivots, licenciements) comme preuve de crédibilité. |
| Estherium (FR, F) | Vulgarisatrice tech | 2 | Usages | TikTok / Instagram très montés | Retenir : a tenu 2 ans avec un avatar IA (« Esther ») sans montrer son visage, précédent utile pour une voix sans visage ; storytelling minuté au montage. |
| Yaëlle David, FormIALab (FR, F) | Formatrice, communauté IAelle | ? | Usages | Formation, communauté | Non vérifié (aucune source sur elle hors LinkedIn). À confirmer ou retirer. |

Format sans visage : la voix off sur capture d'écran est le format le plus cité pour TikTok (sources éditeurs uniquement, aucun cas indépendant vérifié).

## Ce que la carte montre

Axes : hype ↔ preuve, outils ↔ systèmes.

- **Côté anglophone, l'espace « preuve + systèmes » est occupé** (Willison, Medin, Mollick, Wyndo).
- **Côté francophone, il est quasiment vide.** Les créateurs systèmes (Meydeey, Melvynx, Marandon) ont le fond mais emballent en hype ; les vulgarisateurs (ExplorIA, Salenne) sont côté outils, preuve faible. Presque tous monétisent par une formation ou une communauté payante.
- **Personne en français ne combine** : comparatifs chiffrés pour entrepreneurs + système montré en coulisses + marquage honnête testé / compilé. C'est la place de Reflex IA.
- Piège de format : sur YouTube et TikTok, même les bons créateurs utilisent des titres hype. Il faudra une accroche forte **sans** promesse non prouvée : la tension vient du chiffre, pas de l'adjectif.

## Trois directions de voix

Même fait de départ pour les trois (article « Combien coûte OpenClaw ? », chiffres compilés de sources, non mesurés sur notre installation).

### A — Le labo de terrain

Grammaire : hypothèse → résultat → variable clé → limite. Calme, précis. Inspiré de Willison et Mollick. Risque : froid, moins partagé.

> OpenClaw est gratuit. Hypothèse de départ : la facture vient du serveur.
>
> Résultat, après compilation des sources : faux.
> – Serveur : 4 à 25 $ par mois.
> – Modèle : plus de 90 % du total, selon un guide de coût.
> – Écart relevé : 1 à 3 $ par mois avec Gemini 2.5 Flash Lite, 200 à 260 $ avec Opus ou GPT-5.4 et le heartbeat par défaut (une source).
>
> La variable qui pèse le plus n'est pas le modèle. C'est le contexte renvoyé à chaque réveil de l'agent. Avec isolatedSession et lightContext, un réveil passe d'environ 100 000 tokens à quelques milliers (guide de mai 2026).
>
> Limite : chiffres compilés, pas encore mesurés sur notre installation.
> Le détail et les sources : [lien]

### B — Le contre-hype

Grammaire : on cite la promesse, on la confronte au chiffre, on conclut en une phrase. Inspiré de Nate B. Jones et de la formulation signature « Parlons argent ». Risque : cynique si c'est le seul registre.

> « OpenClaw est gratuit. »
> Oui. Comme une voiture est gratuite une fois l'essence payée.
>
> Le logiciel : 0 $. Le serveur : 4 à 25 $. Le modèle : plus de 90 % de la facture.
> Avec Opus et les réglages par défaut, une source parle de 200 à 260 $ par mois.
>
> Le coupable s'appelle heartbeat : l'agent se réveille et renvoie tout son contexte, même quand vous dormez.
> Deux réglages (isolatedSession, lightContext) font passer chaque réveil d'environ 100 000 tokens à quelques milliers.
>
> Gratuit n'est pas un prix. C'est un point de départ.
> Le budget ligne par ligne : [lien]

### C — L'atelier du bâtisseur

Grammaire : on montre le système qui produit, ce qu'il a trouvé, la règle qu'on en tire. Build in public. Inspiré de Wyndo, des TIL de Willison et du récit de Grondin. Risque : moins accessible aux non-techniques si on parle trop du système.

> Cette semaine, mon système de contenu (Claude Code) a enquêté sur le coût réel d'OpenClaw. Ce qu'il a trouvé tient en une ligne : le logiciel est gratuit, la facture dépend d'un réglage que presque personne ne touche.
>
> Ce réglage, c'est le heartbeat, le réveil automatique de l'agent.
> – 1 à 3 $ par mois avec un modèle léger.
> – 200 à 260 $ avec Opus et les réglages par défaut (une source).
> – isolatedSession + lightContext : chaque réveil passe d'environ 100 000 tokens à quelques milliers.
>
> Ma règle : la solution la plus simple qui délivre. Ici, avant de changer de modèle, on réduit le contexte.
>
> Chiffres compilés de sources, pas encore mesurés chez nous. Le détail : [lien]

## Recommandation

**C comme voix de base, avec la grammaire de preuve de A, et B en registre ponctuel** (posts prix et promesses marketing). Nom de travail : *le bâtisseur qui prouve*.

- C porte le positionnement choisi (le système produit) et la voix sans visage (on montre l'écran, le système, pas la personne).
- A garantit la charge de la preuve : chaque post marque testé / compilé et dit sa limite.
- B donne les accroches qui arrêtent le scroll, sans adjectif hype.

## Liens des créateurs

Seulement les liens confirmés par le profil du créateur (page GitHub, site) ou par une source qui le cite. Case vide = non trouvé, pas inexistant.

| Créateur | X | YouTube | LinkedIn | Autre |
|---|---|---|---|---|
| Simon Willison | https://x.com/simonw | | | https://simonwillison.net/ |
| Cole Medin | | https://www.youtube.com/@ColeMedin | | https://github.com/coleam00 |
| The AI Maker (Wyndo) | | | | https://aimaker.substack.com/ |
| IndyDevDan | | https://www.youtube.com/@indydevdan | | https://agenticengineer.com/ |
| Ethan Mollick | https://x.com/emollick | | https://www.linkedin.com/in/emollick/ | https://www.oneusefulthing.org/ |
| Rachel Woods | https://x.com/rachel_l_woods | | | https://theaiexchange.com/ |
| Nate B. Jones | | https://www.youtube.com/@natebjones | | https://natesnewsletter.substack.com/ |
| Allie K. Miller | https://x.com/alliekmiller | | https://www.linkedin.com/in/alliekmiller/ | https://alliekmiller.com/ |
| Marjolaine Grondin | | | | https://www.lebootcampia.com/ |
| Estherium | | | | https://www.tiktok.com/@estherium__ |
| Meydeey | | https://www.youtube.com/channel/UCQTHcO_4IWr_Mn1FhSidOlA | | https://meydeey.com/ |
| Melvynx | https://x.com/melvynxdev | https://www.youtube.com/@melvynxdev | https://www.linkedin.com/in/melvyn-malherbe/ | https://melvynx.com/ |
| Anthony Marandon | | https://www.youtube.com/@AnthonyMarandon | | https://anthonymarandon.fr/ |
| Ludovic Salenne | | https://www.youtube.com/@LudovicSalenne | https://www.linkedin.com/in/ludovicsalenne/ | https://www.ludosln.net/ |
| Justine Morin | | https://www.youtube.com/@justinemorin1 | https://www.linkedin.com/in/justinemorin1/ | https://www.instagram.com/justine.morin1/ |
| ExplorIA (Henri) | | https://www.youtube.com/@Explor_IA | | https://www.skool.com/exploria/about |
| Yaëlle David | | | https://www.linkedin.com/in/yaelledavid/ | |

## Sources

- Simon Willison : https://simonwillison.net/2022/Nov/6/what-to-blog-about/ · https://simonwillison.net/2024/Dec/22/link-blog/ · https://simonwillison.net/2026/Jan/25/claude-code-transcripts
- The AI Maker : https://aimaker.substack.com/p/claude-code-newsletter-agentic-system · https://aimaker.substack.com/p/claude-code-workflow
- Cole Medin : https://automationatlas.io/creators/cole-medin/ · https://www.everydev.ai/developers/cole-medin · https://discover.circle.so/product/dynamous-ai-mastery
- IndyDevDan : https://www.youtube.com/@indydevdan · https://agenticengineer.com/principled-ai-coding · https://developereducators.com/channel/indydevdan/
- Ethan Mollick : https://www.oneusefulthing.org/about · https://wsvincent.com/cointelligence-book-review/
- Nate B. Jones : https://www.podengine.ai/podcasts/ai-news-and-strategy-daily-with-nate-b-jones · https://twit.tv/posts/transcripts/intelligent-machines-880-transcript
- Allie K. Miller : https://en.wikipedia.org/wiki/Allie_K._Miller · https://www.viralbrain.ai/heroes/allie-k-miller-b1mfp1d6
- Rachel Woods : https://news.mccombs.utexas.edu/magazine/spring-2024-issue/year-of-ai-ai-for-mom-pop/ · https://www.cognitiverevolution.ai/helping-businesses-use-ai-with-rachel-woods-of-the-ai-exchange
- Meydeey : https://meydeey.com/guide/auteur.html · https://www.youtube.com/watch?v=Ael6Py8O6PI
- Melvynx : https://melvynx.com/me · https://github.com/Melvynx/video-agent-skills · https://www.youtube.com/watch?v=NTsVyYNehEY
- ExplorIA : https://www.skool.com/exploria/about · https://www.youtube.com/watch?v=GlBT4U0kJME · https://www.youtube.com/watch?v=860ulUWw8wQ
- Anthony Marandon : https://www.youtube.com/@AnthonyMarandon · https://www.youtube.com/watch?v=XG8JhmaiY1I · https://www.youtube.com/watch?v=zcKxBfvXspA
- Ludovic Salenne : https://www.ludosln.net/qui-suis-je/ · https://skoolmakers.fr/formateurs/ludo-salenne/
- Justine Morin : https://www.youtube.com/@justinemorin1 · https://www.udemy.com/user/morin-43/
- Marjolaine Grondin : https://podcast.ausha.co/super-agents/marjolaine-grondin-jam-bootcamp-ia-zapier · https://www.frenchweb.fr/beyondthepitch-marjolaine-grondin-ceo-de-jam/268414
- Estherium : https://shows.acast.com/la-ligne-podcast/episodes/estherium-creatrice-de-contenu-vulgariser-la-tech-et-lia · https://www.tiktok.com/@estherium__/video/7623859680753749270
- Yaëlle David : https://www.linkedin.com/in/yaelledavid/ · https://tally.so/r/A79480
- Format sans visage : https://ugcking.com/blog/how-to-make-tiktoks-without-filming · https://www.inreels.ai/blog/faceless-tiktok-ideas

# SCRIPT — Reel « Déployer un site avec Claude, sans coder, sans que ça fasse IA » (65,7 s, 1080×1920, 30 fps)

Skill : reel-histoire (6e essai). Sources : artefact « Claude Code de zéro : premier site, première app, GitHub, déploiement » (24/08/2026 ; **synthèse d'une vidéo de Shubham Sharma, ≈ 63 min**, pas le travail de Hari) ; artefact « Refonte Homepage — Transformation Visuelle » (17/08/2026) ; historique git du dépôt reflex-ia pour la preuve. Décisions de Hari : hook C → A ; preuve = avant/après sobre ; crédit **affiché seulement, pas dit** (réponse « Affiche rien », comprise comme « affiché, pas dit ») ; texte validé. Voix : Google Gemini TTS, voix Charon, modèle `gemini-3.8-flash-lite-tts`. Rendu 100 % local ; aucune image générée : les captures sont des builds réels du site.

## Texte lu (13 phrases)
t0 Un site fait par une IA, ça se voit tout de suite.
t1 Comment le mettre en ligne avec Claude, sans coder, sans que ça fasse IA ?
p1 Tu veux un site, mais tu ne sais pas coder. Claude peut l'écrire, mais sans méthode, ça reste générique.
g0 D'abord, l'application Claude, pas la version web, avec un abonnement payant, et un dossier rien que pour ton site.
g1 Un : un plan avant le code. Demande à Claude de te poser des questions, puis de proposer un plan.
g2 Deux : un dépôt GitHub privé, pour ranger ton site.
g3 Trois : Vercel, relié à ce dépôt. Ton site est en ligne, en https, et se met à jour à chaque changement.
g4 Quatre : un skill de design, comme Impeccable, pour éviter le look générique d'une IA.
g5 Et une règle : ne jamais envoyer le fichier point env sur GitHub, il contient tes clés.
r1 Voilà ma homepage, avant et après sa refonte.
r2 Ma méthode : je décide, l'IA exécute, je valide à chaque étape.
l1 Attention : l'abonnement et l'interface datent d'août deux mille vingt-six, et rien ici n'est mesuré.
k1 Abonne-toi pour plus d'astuces IA : sans compétences techniques, rapides, et terriblement efficaces.
Retouches de formulation : p1 (lu comme deux questions → « mais tu ne sais pas coder »), l1 (date écrite en lettres). À l'écran : « Méthode : vidéo de Shubham Sharma » (non dite).

## Sources et statuts
| Élément | Source | Statut |
|---|---|---|
| Application Claude (pas la version web), abonnement payant | artefact (vidéo) | **daté août 2026** ; plan « Pro minimum » non cité à la voix |
| Dossier de travail, plan avant le code avec questions de clarification | artefact (vidéo) | méthode de la vidéo |
| GitHub privé, puis Vercel relié (https, redéploiement automatique) | artefact (vidéo) | méthode de la vidéo ; « quelques minutes » non repris (démo de la vidéo, non mesurée) |
| Skill de design Impeccable | artefact (« vérifié » par l'artefact : dépôt open source pbakaus/impeccable) | **non revérifié ici** ; cité comme exemple (« comme Impeccable ») |
| Ne jamais pousser le `.env` | artefact (vidéo) | règle de sécurité de la vidéo |
| Avant : homepage du 16/05/2026 ; après : homepage actuelle | `git archive eb56fa0` et build actuel (`npm run build`), captures Playwright à 540 px | réel ; l'« avant » est identique à la version précédant la fusion « homepage-v2 » du 15/08 |
| « Je décide, l'IA exécute, je valide à chaque étape » | artefact « Refonte Homepage » (phases et checkpoints) | **méthode de Hari, non mesurée** |

**Écartés** : notes de l'artefact (« utilité 88 % », « applicabilité 92/100 ») ; tous les chiffres de l'artefact « Refonte Homepage » (« 3 h vs 3 semaines », « 45 min de temps humain », « 0 % de casse », « engagement augmente ») : modèle de présentation avec captures « à mettre », non sourcé ; prix des abonnements ; nom de domaine à ≈ 5 €/an ; démos de Shubham Sharma (portfolio, application immobilière).

## Ce qui vient de Hari
- L'accroche « un site fait par une IA, ça se voit tout de suite » et « sans que ça fasse IA » ; « ma homepage… ma méthode » (sa refonte, sa méthode) ; CTA : formule des reels précédents.

## Limites
- **La méthode est celle d'une vidéo de Shubham Sharma** (crédit affiché à l'écran, non dit) ; les démos de la vidéo ne sont jamais présentées comme celles de Hari.
- **Aucun jugement de qualité** : la vidéo dit « avant et après sa refonte », jamais que l'après est « meilleur » ou « moins IA » ; **rien ne prouve que le skill Impeccable ait servi pour cette refonte**.
- **La capture « avant » (mai 2026) affiche « 4 200+ abonnés à la newsletter », chiffre corrigé depuis en « 700+ » (commit 96c5e5e)** : c'est la page telle qu'elle était, mais un spectateur pourrait croire que le chiffre est actuel. La capture « après » est la version actuelle (« 700+ »).
- Abonnement et interface de Claude Code décrits tels qu'en août 2026, susceptibles d'avoir changé ; « sans coder » demande quand même de valider un plan, de faire confiance à GitHub et Vercel, et de surveiller la sécurité (`.env`).
- Rien de mesuré (ni vitesse, ni qualité, ni audience).
- Son non écouté par moi ; à vérifier : « Impeccable », « Vercel », « point env » (la transcription de contrôle a entendu « env » sans « point »), « deux mille vingt-six » (une transcription a entendu « vingt-quatre », la transcription de la phrase isolée « vingt-six »).

## Contrôles
`qa.cjs` vert · −14,1 LUFS (crête −1,3 dBFS) · 0 image figée > 1,2 s · durée 65,7 s (sous 90 s) · transcription du mixage final : 0,982 par mots · synthèse vocale : 13 + 2 appels.

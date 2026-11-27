# BRIEF — Reel « histoire » : déployer un site avec Claude, sans coder, sans que ça fasse IA
# Skill : reel-histoire (appmee, branche claude/skill-reel-histoire). Sources lues en entier : artefact « Claude Code de zéro : premier site, première app, GitHub, déploiement » (https://claude.ai/artifact/MKozazBohzqLJbVnqe2ZCE, 24/08/2026 ; **synthèse d'une vidéo de Shubham Sharma, ≈ 63 min**) et artefact « Refonte Homepage — Transformation Visuelle » (17/08/2026).
# Statut : EN ATTENTE D'ACCORD. Rien n'est produit : ni voix, ni rendu, ni son.

## 1. Couverture
`out/couverture.png` : « Déployer un site avec Claude, **sans coder** » · pastille « sans que ça fasse **IA** » · 4 pastilles « 1 Plan · 2 GitHub · 3 Vercel · 4 Design » · « LA MÉTHODE EN 4 GESTES · VIDÉO DE SHUBHAM SHARMA ».

## 2. Angle
> Un site fait en demandant « fais-moi un site » à une IA se reconnaît tout de suite. La méthode d'une vidéo de Shubham Sharma, que j'ai mise en playbook : un plan avant le code, un dépôt GitHub privé puis Vercel pour être en ligne, et un skill de design contre le look « IA ».

## 3. Hook (les 2 premières phrases, mot pour mot) — choix de Hari : C → A
| | Variante | Phrase 1 | Phrase 2 |
|---|---|---|---|
| C | renversement | « Un site fait par une IA, ça se voit tout de suite. » | « Comment le mettre en ligne avec Claude, sans coder, sans que ça fasse IA ? » |
| A | promesse | « Comment mettre un site en ligne avec Claude, sans savoir coder ? » | « Et sans qu'il ait l'air fait par une IA. » |

## 4. Situation (le spectateur, à la 2e personne)
> Tu veux un site, tu ne sais pas coder. Claude peut l'écrire, mais sans méthode, ça donne un site générique.

(Tournure rhétorique, pas un fait mesuré.)

## 5. Schéma narratif (≈ 80 s, plafond 90 s)
| Étage | En une ligne | Source |
|---|---|---|
| Problème | « un site fait par une IA se voit » ; sans méthode, rendu générique (« AI slop ») | formule de Hari ; le terme vient de la vidéo |
| Méthode (crédit) | « la méthode d'une vidéo de Shubham Sharma » (affiché et dit) | artefact |
| Geste 1 : démarrer | l'application Claude (pas la version web), un dossier de travail dédié ; **abonnement payant requis (Pro minimum, daté août 2026)** | artefact |
| Geste 2 : plan avant le code | demander un plan et des questions de clarification avant d'écrire | artefact |
| Geste 3 : en ligne | dépôt GitHub **privé**, puis Vercel relié au dépôt : https, redéployé à chaque changement | artefact |
| Geste 4 : design | un skill de design (Impeccable) contre le look « IA » | artefact (« vérifié » par l'artefact) |
| Sécurité | ne jamais pousser le fichier `.env` (clés API) | artefact |
| Preuve | avant/après de la homepage de Reflex IA (voir §6) ; « ma méthode : je décide, l'IA exécute, je valide à chaque étape » | dépôt git ; méthode de Hari, non mesurée |
| Limites + appel | abonnement et interface datés ; rien de mesuré ; CTA | — |

## 6. La preuve : avant / après (captures réelles, reconstruites depuis l'historique git)
`out/preuve-avant-apres-apercu.png` : à gauche, la homepage du **16/05/2026** (build du commit `eb56fa0`, identique à celle d'avant la fusion « homepage-v2 » du 15/08) ; à droite, la homepage **actuelle** (refonte du 15/08, avec le chiffre de lecteurs corrigé : « 700+ », car la version du 15/08 affichait « 4 200+ »). **Je ne prétends pas que la deuxième est « moins IA »** : c'est un jugement de goût ; la vidéo dirait seulement « avant / après la refonte ». **Aucune preuve que le skill Impeccable ait servi** pour cette refonte : la vidéo ne le dit pas.

## 7. Chiffres autorisés et écartés
Aucun chiffre de performance. Cités avec leur source : « 4 gestes » (ma synthèse) ; « abonnement payant, Pro minimum » (artefact, août 2026) ; « en quelques minutes » seulement comme démonstration de la vidéo, pas comme mesure.
**Écartés** : les notes de l'artefact (« utilité 88 % », « applicabilité 92/100 ») ; **tous les chiffres de l'artefact « Refonte Homepage »** (« 3 h vs 3 semaines », « 45 min de temps humain », « 0 % de casse », « engagement augmente ») : modèle sans captures réelles, non sourcé ; le prix des abonnements ; le nom de domaine à ≈ 5 €/an.

## 8. Ce que la vidéo n'affirmera pas
- Les démos (portfolio, app immobilière, 34 000 ventes) sont **celles de Shubham Sharma**, jamais « les miennes ». « Je » = seulement ce que Hari a fait et dit (la refonte, sa méthode, le playbook).
- Aucun résultat d'audience, de vitesse ou de qualité mesuré ; « sans que ça fasse IA » est un objectif de méthode, pas un résultat prouvé.
- Interface et abonnements de Claude Code : décrits tels qu'en août 2026, susceptibles d'avoir changé.
- « Sans coder » : la méthode demande quand même de faire confiance à des outils (GitHub, Vercel), de valider un plan et de surveiller la sécurité (`.env`) : dit en une phrase.

## 9. Durée, coût, ton
≈ 80 s · ≈ 16 phrases de voix facturées (Gemini TTS, modèle lite) · rendu local · aucune image générée (captures réelles du site, avant/après) · « tu » au spectateur · voix Charon.

## Décisions à trancher
1. **Preuve** : montrer l'avant/après (mai → actuel) avec seulement « avant / après la refonte » (recommandé), ou ne pas montrer de preuve ?
2. **Crédit** : « la méthode d'une vidéo de Shubham Sharma », dit et affiché (recommandé) : OK ?
3. **Hook** : C → A (ton choix) : confirmé.
4. **CTA** : même formule que les reels précédents ?

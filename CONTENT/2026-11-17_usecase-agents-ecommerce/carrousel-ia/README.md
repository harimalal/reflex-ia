# Carrousel « Boutique Shopify : des réponses clients prêtes en un clic » — EN COURS (3 slides sur 11 faites)

**Bloqué : quota de crédits ElevenLabs épuisé** (message `quota_exceeded`, plan de 10 039 crédits, 55 restants au moment du lancement). Seules les slides 1, 3 et 11 ont été générées ; la slide 9 (SKILL.md par agent) a été faite en HTML (0 crédit). Reste à générer, dès que des crédits sont disponibles : 7 slides IA = 1 791 crédits ≈ 0,36 €.

Flow ElevenLabs : DLNRilbNEXBK9zZbNOPt (les nœuds existent déjà, avec leurs prompts). Nœuds à lancer avec `creative_run_flow_nodes` (`generations_count: 1`) : s02 `ilOtoGmSu5UwXckvR4mk` · s04 `bNAV5fweiwef5U724aj5` · s05 `YxrZM7NG8EVze3qC1MPc` · s06 `FrvHe20xt9fTYrK4TuGj` · s07 `gqsjTBzbp7IIyvD9SyX7` · s08 `x92eNTCWCbeLa8bMET9g` · s10 `m1P08xZcOLsRxthZpkqp`. (Le nœud s09 `lgjcNrlDStvfXAwDCyd4` n'est pas à lancer : remplacé par la version HTML.) Puis télécharger les PNG dans `brut/sNN.png`, vérifier chaque slide, et composer les logos avec `plan-logos.json` (à compléter : s05 3 logos en bande haute + Claude ; s06 gmail, shopify, colissimo, notion ; s08 claude ; s10 gmail, slack, colissimo).

## Fait
- 1 couverture : ICP + bénéfice en grand (« Boutique Shopify : des réponses clients prêtes en un clic »), 3 logos réels collés (Shopify, Gmail, Colissimo).
- 3 « Ce que vous gagnez » · 11 CTA reflex-ia.com.
- 9 « Un SKILL.md par agent » : test de format demandé par Hari, **fait en HTML** (`source-html/slide-09-skillmd.html`, rendu Playwright, polices Inter et DejaVu Sans Mono) : texte exact, sans crédit. Trois fiches (`agent-tri`, `agent-commande`, `agent-reponse`) avec `name:`, `description:` et trois étapes.

## Points à vérifier
- Scénario illustratif non testé ; outils cités à titre d'exemple (Shopify, Gmail, Colissimo, Notion, Slack, Claude) ; droits d'accès = hypothèses du scénario.
- Logos : Shopify (144 px), Colissimo (256 px), Notion (256 px), Gmail (96 px), Claude (248 px) corrects ; **Slack 35 px, très doux** (utilisé seulement à la slide 10, à remplacer par le kit presse).
- La slide 9 est faite en HTML alors que les autres sont des images IA : le rendu sera plus « net » ; à homogénéiser si Hari valide le format.

## Coût
3 générations = 768 crédits (≈ 0,15 €) ; 7 à venir = 1 791 crédits.

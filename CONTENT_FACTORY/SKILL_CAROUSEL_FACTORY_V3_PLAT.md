> Point d'entrée et aiguillage : `SKILL_CARROUSEL_REFLEXIA.md` (à charger en premier pour tout carrousel Reflex IA).
# SKILL_CAROUSEL_FACTORY_V3_PLAT.md — Carrousels Reflex IA « cas d'usage » en design plat (API Google)
# Créé le 2026-11-17 d'après les retours de Hari sur 4 carrousels. Complète `SKILL_CAROUSEL_FACTORY_V3.md`, qui **reste inchangé** et reste la référence du rendu 3D (comparatifs d'outils, 1re version des carrousels d'août à octobre).
# Exécuté dans Claude Code avec la clé `GOOGLE_API_KEY` de l'environnement (ou, à défaut, le connecteur ElevenLabs du V3).

## Quand utiliser quel skill
| Besoin | Skill |
|---|---|
| Comparatif d'outils, classement, podium, « top 5 + pépite » (rendu 3D en verre dépoli) | `SKILL_CAROUSEL_FACTORY_V3.md` (original, inchangé) |
| **Cas d'usage / explication** d'un agent IA : ICP, douleur, bénéfice, entrées, harnais, skills, agents, sorties | **ce skill** (design plat) |
| Cas d'usage avec plus d'impact visuel | **variante hybride** ci-dessous : mise en page plate, icônes / badges / logos en 3D (à tester sur une slide avant de généraliser) |

## Ce que Hari a dit (17/11/2026)
- Le 1er carrousel de cas d'usage (3D partout) a **10 fois plus d'impact visuel**, mais « trop de 3D partout » : **garder la 3D pour les logos, les icônes et les badges, le reste à plat**.
- Le 2e carrousel, **à plat**, est **5 fois mieux**, contenu compris (bénéfice d'abord, vue d'ensemble, outils nommés).
- La version « juste milieu » (aplats dégradés + cercles + icônes 3D mates + cartes à ombre) est **« average »** : ne pas la refaire.
- Résolution finale à **doubler** (2160×2700).

## Contenu (10 à 11 slides, un message par slide)
1. **Couverture : l'ICP et le bénéfice en grand** (ex. « Boutique Shopify : des réponses clients prêtes en un clic »), une pastille d'ICP, les outils de l'exemple (logos réels).
2. La douleur / le quotidien (boîte mail, « aujourd'hui / objectif »).
3. **Ce que vous gagnez** (bénéfice utilisateur **avant** la technique ; aucun gain chiffré).
4. Avant / après, ou frise « de la question à la réponse ».
5. **Vue d'ensemble sur une seule slide** : entrées, agents (+ harnais), sorties, avec le détail de chaque partie.
6. En entrée : les outils nommés, avec leurs logos et les droits d'accès (lecture, brouillons, écriture validée).
7. Le harnais : règles de la marque / de l'agence, critères, garde-fous, skills.
8. L'équipe d'agents (organigramme ou relais) ; l'humain valide.
9. **Un SKILL.md par agent** (nom, description, 3 étapes) : format validé par Hari.
10. En sortie : ce que l'utilisateur reçoit et où (brouillon Gmail, fiche HubSpot, alerte Slack…), « vous validez, l'agent exécute ».
11. CTA `reflex-ia.com`.
Règles : **scénario illustratif non testé, écrit sur la dernière slide et sur la couverture** ; aucun chiffre de résultat inventé ; vrais outils nommés **à titre d'exemple** avec leurs vrais logos ; droits d'accès = hypothèses du scénario.

## Bloc de style plat (retenu)
Base à coller dans chaque prompt (exemples complets : `CONTENT_FACTORY/carrousel/modele-prompts-plat-usecase.json`, 11 slides, boutique Shopify, pagination 1/11) :
```
Clean modern flat-design Instagram carousel <type> slide, portrait 4:5, in French, minimal editorial SaaS style like a Notion or Linear marketing graphic. Solid flat <pastel> (#hex) background colour, no gradient, no glow, no translucent circles, no decorative blobs.
TOP: white pill-shaped brand badge top-left reading exactly "REFLEX•IA" in heavy black sans-serif with a small red dot; small rounded light-grey pill top-right reading "n/N".
TITLE (very large, ultra-bold black geometric sans-serif, left-aligned, tight leading): "<ligne 1>" / "<ligne 2>" — the words "<mots>" sit on a bright yellow (#FFD93B) rounded highlighter band.
<contenu>
FOOTER (small grey): "<mention>"
STYLE: strictly flat 2D vector design. Cards are plain white rounded rectangles with a thin 1px light-grey outline and no shadow. Icons are simple flat monoline icons (dark navy 2px strokes with one soft accent colour fill) inside plain rounded squares. ABSOLUTELY NO 3D, no glossy or glass surfaces, no bevels, no gradients on objects, no drop shadows, no isometric views, no robots, no mascots. No emoji.
STRICT: no plants, no mugs, no notebooks, no desk objects, no people, no photos; no laptop. All visible French text must be spelled exactly as written above, with correct accents. Any other text must be abstract unreadable grey lines, no other numbers, no English words. No extra words, no watermark.
```
Fonds : un aplat pastel par slide (lavande, pêche, menthe, bleu clair, sable, turquoise, abricot, rose, lilas…), final bleu nuit `#0B1433` uni ; jamais deux slides voisines identiques. Surligneur jaune `#FFD93B` toujours.

## Variante hybride (préférence de Hari : à tester sur UNE slide avant de généraliser)
Remplacer le bloc STYLE par :
```
STYLE: flat layout with premium 3D accents. Cards, panels, tables and typography are flat: plain white rounded rectangles with a hairline outline and no shadow, solid flat pastel background. ONLY the icons, the badges and the logo slots are rich glossy 3D renders (frosted-glass icons on glass badges, soft lighting, real depth and subtle reflections, like premium app icons). No 3D scenes, no 3D cards, no robots, no mascots, no emoji.
```
À valider par Hari sur une slide (couverture ou « ce que vous gagnez ») : l'impact de la 3D vient des icônes et des badges, pas des fonds ni des cartes.

## Génération (API Google, retenue le 17/11 après épuisement du quota ElevenLabs)
- Modèle **`gemini-nano-banana-2.1`** (texte français sans faute, ≈ 0,034 $ l'image en 1K, ≈ 0,04 € avec la réflexion ; **2K natif** `imageSize: "2K"` ≈ 0,06 € ; Nano Banana Pro `gemini-3-pro-image` ≈ 0,13 €, pas meilleur ici). Tarifs relevés sur des sites tiers : vérifier la page officielle.
- Commande : `GOOGLE_API_KEY=… python3 -I scripts/carousel-generate-google.py <prompts.json> <brut> [modèle] [slides…]` (1K par défaut ; pour le 2K, passer `imageSize` à `"2K"` dans le script). Une génération par slide, refaire **la slide seule** en cas de défaut.
- La clé n'est jamais écrite dans un fichier ni affichée. Dépenses : `CONTENT_FACTORY/carrousel/depenses-images.json` et `LOG_CARROUSELS_IA.md`.

## Logos réels
- Emplacements : « exactly one solid flat pure magenta (#FF00FF) rounded square (nothing inside…) » ; le modèle y dessine parfois un pictogramme, sans conséquence (le script recouvre).
- Sources testées : icônes produit Google `https://www.gstatic.com/images/branding/product/2x/gmail_2020q4_48dp.png` et `calendar_2020q4_48dp.png` (le favicon Google de `mail.google.com` ou `calendar.google.com` renvoie un « G » générique : à éviter) ; favicons `https://www.google.com/s2/favicons?domain=<domaine>&sz=256` pour HubSpot, Shopify, Notion, Colissimo, SeLoger, Leboncoin, Slack. Les récupérer par `creative_attach_reference_file` (ElevenLabs) puis `creative_get_available_assets`, ou directement si l'hôte est autorisé. Qualité : 180 à 256 px bon ; 96 px acceptable ; 35 à 48 px doux (Slack, SeLoger) ; vérifier chaque logo à l'œil (le favicon de Leboncoin ne ressemble pas au logo habituel).
- Composition : `scripts/carousel-compose.py <brut> <sortie> <plan-logos.json> [dossier_2k]` (échelle lue sur l'image ; marges proportionnelles ; ignore un îlot magenta enfermé dans un emplacement).

## Résolution finale
2K natif 1856×2304 → agrandi Lanczos à **2160×2700** (dossier 2K donné au script de composition) ; sorties : `instagram/` PNG 1080×1350, `hires/` 2160×2700, `linkedin/carrousel-linkedin.pdf`. Les PNG sans perte (≈ 50 Mo) restent hors dépôt ; JPEG q95 dans le dépôt.

## Contrôle visuel (comme le V3, slide par slide) et défauts vus
Texte mot à mot, accents, pagination `n/N`, nombre d'emplacements magenta. Défauts rencontrés : badge « REFLEX•IA. » (point en trop) → écrire « red dot only between REFLEX and IA » ; **pictogrammes de type emoji dans les puces** → « text-only chips » ; **cartes qui se chevauchent** (slide SKILL.md) → « NOT overlapping, clear gaps » ; coches délavées → « flat solid green round check icons » ; surligneur qui ne couvre pas tout le groupe de mots (accepté) ; numéro répété dans la pastille et le texte d'une frise (accepté).

## Exemples livrés
- Agence immobilière : `CONTENT/2026-11-17_usecase-agents-immobilier/` (v1 3D, v2 plat = **version préférée**).
- Boutique Shopify : `CONTENT/2026-11-17_usecase-agents-ecommerce/` (plat 1K, puis « juste milieu » 2K jugé « average »).

## Retour d'usage — hybride validé (17/11, carrousel freelance)
La variante hybride (mise en page plate, 3D réservée aux icônes, badges et logos) a été choisie par Hari pour le cas freelance après un test de 2 slides (plat pur vs hybride). Un test du style d'origine (3D partout) a été fait en parallèle pour comparaison : `CONTENT/2026-11-17_usecase-agents-freelance/carrousel-ia/ancienne-version-3d-partout/`. Prompts de référence : bloc « hybride » ci-dessus ; réglages utiles : puces « texte seul », « cartes qui ne se chevauchent pas », badge « rien après IA ».

## Nouveau modèle pour les cas d'usage « Système IA » (18/11/2026)
Les carrousels de cas d'usage (système IA, agents par métier) se font désormais avec **`SKILL_CAROUSEL_SYSTEME_IA.md`** (HTML/SVG, 0 crédit d'image, modèle validé par Hari). Ce skill-ci (images IA plates / hybrides) et le skill V3 d'origine (3D) restent pour les carrousels illustrés par IA, dont la comparaison d'outils.

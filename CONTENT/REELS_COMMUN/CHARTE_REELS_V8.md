# Charte reels V8 — 4 chartes retenues par Hari (15/12/2026)
Source : planches finales 21, 28, 30 et 31 (`CONTENT/REELS_VEILLE/2026-12-14_lot1/maquettes3/`, sources dans `maquettes3/src/` : `opt21-24-gen.cjs` pour 21, `opt25_28_lib.py` pour 28, `opt29_lib.py` + `opt29_gen.py` pour 30 et 31). Les autres chartes sont rejetées ; **les 6 formats sont gardés** (canevas de workflow n°21, interface Claude n°23, chemin 1→6 n°24, système puis zoom n°7, Notion en verre n°22, carrousels n°3). Valeurs ci-dessous = relevées dans ces sources, telles quelles.

## Règles communes (toutes les chartes)
1. **Aucun jaune** en fond, surlignage, pastille, contour ou aplat. Seul le **curseur pixel** reste jaune `#FFE600` (contour `#1B1A18`).
2. **Pas d'ombre ni d'extrusion COLORÉE derrière le texte** (interprétation de « pas de texte ombres couleur » : à confirmer avec Hari). Donc : pas de `text-shadow` coloré, pas de contour de texte coloré, pas d'extrusion de chiffre en couleur (celle du « 0,82 € » des planches 31 et 32 est supprimée). Texte sans ombre, ou ombre neutre très discrète (`0 2px 6px rgba(0,0,0,.12)` au maximum). Les **ombres de cartes** restent autorisées, en gris neutre (voir `--shc` : à neutraliser, pas de teinte forte).
3. **Surlignage pastel proche du fond**, texte foncé `#1B1A18` par-dessus (jamais de texte clair sur le surlignage).
4. Typographie : **Inter** (titres 900, texte 700–800, labels 800 + `letter-spacing:.16em`), **Caladea** italique pour 1 mot ou une ligne d'accroche (`Caladea` = police de remplacement ; Instrument Serif n'est pas installée).
5. Échelle (px, canevas 1080×1920) : titre 64–70 (capitales, `line-height:1.02–1.08`, `letter-spacing:-.02em`, centré, `top:128px`), légende pastille 42, étiquettes 26–34, grands chiffres 250–330.
6. Légende : pastille `#1B1A18`, texte blanc 700, `border-radius:28px`, `padding:20px 38px`, `bottom:205px`, mot clé dans la couleur pastel (`--capb`).
7. Bandeau haut : pastille `REFLEX•IA` blanche + pastille `N°X` en `--hl` (`border-radius:40px`, 34 px/900) ; barre de progression segmentée (`.prog`, segments 14 px, actif `#1B1A18`, courant = couleur d'accent avec liseré noir 3 px).
8. Relief : 3 plans (fond / cartes / éléments qui dépassent), `transform: perspective(1600–2000px) rotateX(6–14deg) rotateY(±8–20deg)`, ombres à 2–3 couches (contact + moyenne + diffuse).
9. **Interfaces d'outils : réalisme maximal (retour de Hari du 15/12).** Toute interface montrée (Claude, Notion, Gmail, Vinted, GitHub, terminal, Instagram, Google Agenda, Drive, Chrome…) est une **vraie capture** ou une **reproduction la plus fidèle possible** (typographie, icônes, barres latérales, onglets, états réels, données de démo plausibles), **en très grand**, **jamais un schéma générique** ni des barres grises vides. Si on ne peut pas capturer (compte privé), on reproduit pixel par pixel à partir d'une capture de référence ; on n'invente ni chiffre ni nom propre.

## Charte A — bleu clair épuré (planche 21)
```css
:root{
  --fond:#F2F7FE; --fond-2:#FAFCFF;            /* crème bleutée */
  --sable:#E1EBF9; --sable-2:#D6E3F5; --sable-3:#E9F1FC;
  --ligne:#C7D7EE; --ligne-2:#B8CBE6;
  --hl:#BCD7FB;                                /* surlignage marqueur */
  --accent:#6FA8EE; --accent-fonce:#3F78C8;    /* fils, anneaux, mot actif */
  --muted:#6E7F9C; --texte:#1B1A18;
  --shc:40,60,110;                             /* ombres de cartes : rgba(var(--shc),a) */
}
/* fond */ background:radial-gradient(1000px 800px at 12% 4%,var(--sable-3) 0,transparent 64%),radial-gradient(1000px 900px at 100% 70%,var(--sable) 0,transparent 66%),var(--fond);
/* surlignage */ .hl{background:var(--hl);padding:0 14px;border-radius:14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* cartes */ .card{box-shadow:0 2px 4px rgba(var(--shc),.06),0 14px 30px rgba(var(--shc),.10),0 40px 80px rgba(var(--shc),.12)}
.card2{box-shadow:0 2px 3px rgba(var(--shc),.06),0 10px 22px rgba(var(--shc),.10),0 24px 44px rgba(var(--shc),.12)}
```
Style : épuré, grandes surfaces, ombres douces, **pas de bordure appuyée** (les contours noirs de 5 px des étiquettes sont supprimés), pastille N° en `--hl`, pas de dégradé de lumière.

## Charte B — corail relief (planche 28)
```css
:root{
  --fond:#FDEEE9 /* dégradé 160° #FDEEE9 → #FFF6F2 50% → #FCE9E3 */;
  --hl:#F7C6BA; --accent:#EE8E7B; --fonce:#9A3A2A;
  --point:#F0D3CA; --plaque:#F6D6CC; --tint:#FFF0EB; --glow:238,142,123;
  --shc:130,50,35;
}
background:radial-gradient(900px 900px at 100% 0%,#FAD3C8 0,transparent 65%),radial-gradient(900px 900px at 0% 90%,#FBDDD3 0,transparent 65%),linear-gradient(160deg,#FDEEE9,#FFF6F2 50%,#FCE9E3);
/* surlignage marqueur incliné */ .hl{background:linear-gradient(transparent 10%,var(--hl) 10% 94%,transparent 94%);padding:0 16px;transform:rotate(-1.2deg);display:inline-block}
/* carte */ background:linear-gradient(160deg,#fff 0%,var(--tint) 100%);
box-shadow:0 100px 120px -34px rgba(var(--shc),.42),0 40px 50px -14px rgba(var(--shc),.30),0 10px 14px -4px rgba(var(--shc),.22),inset 0 0 0 2px rgba(255,255,255,.9);
/* carte 2 */ box-shadow:0 40px 60px -18px rgba(var(--shc),.38),0 12px 18px -6px rgba(var(--shc),.26),inset 0 0 0 2px rgba(255,255,255,.9);
```
Style : relief marqué. Rayons de lumière en `conic-gradient(from 195deg at 85% 8%, transparent 0, rgba(255,255,255,.75) 14deg, transparent 30deg …)` à `opacity:.8`, halo flou `rgb(var(--glow))` à `.22` (`blur(120px)`), grille fine `--point` 90 px (opacité .55), plaques fantômes derrière les cartes (`rgba(var(--glow),.45)` + `rgba(255,255,255,.55)`, décalées), rayons de carte 28–46 px, pastille numérotée noire (`#1B1A18`, texte `--hl`, 100 px), chemin lumineux `stroke:var(--accent)` 30 px + trait noir 5 px + halo flou 44 px. **À corriger : ombres de cartes teintées corail trop saturées → passer `--shc` à un gris chaud neutre (`60,45,40`).**

## Charte C — verre bleu/lavande (planche 30)
```css
:root{ --hl:#CFE3FB; --capb:#C2DCFF; --acc:#7FB2F5; --glow:rgba(127,178,245,.75); }
background:radial-gradient(800px 700px at 10% 10%,#DCE4FA 0,transparent 70%),radial-gradient(900px 800px at 100% 45%,#D3EAF5 0,transparent 70%),radial-gradient(800px 700px at 20% 100%,#EEDFF0 0,transparent 70%),#F3F6FB;
/* verre */ background:rgba(255,255,255,.58);backdrop-filter:blur(22px);border:3px solid rgba(255,255,255,.95);
box-shadow:0 60px 80px -30px rgba(60,50,110,.35),0 16px 26px -8px rgba(60,50,110,.22),inset 0 2px 0 rgba(255,255,255,.9);
/* surlignage */ .hl{background:var(--hl);padding:0 14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* relief */ transform:perspective(1800px) rotateX(14deg) rotateY(-20deg) rotateZ(3deg);  /* variante riche */
```
Style : verre dépoli, fenêtre d'interface en très grand sur panneaux fantômes (`rgba(255,255,255,.55)` + bordure 3 px blanche), halos `blob` (`radial-gradient(circle,var(--glow) 0,transparent 68%)`, opacité .3–.35), objets/émojis en 3D qui sortent de l'écran avec `drop-shadow(0 36px 24px rgba(40,30,80,.38))` (ombre d'objet neutre-bleutée : acceptée, ce n'est pas une ombre de texte). Fenêtre : `border-radius:34px`, barre 84 px `#F3EEE6`, pastilles rouge/orange/vert `#FF5F57 #FEBC2E #28C840` (couleurs système réelles, pas du jaune de charte).

## Charte D — corail sur pêche (planche 31)
```css
:root{ --hl:#FAD3C7; --capb:#FFCDBC; --acc:#F2967C; --glow:rgba(242,150,124,.75); }
background:radial-gradient(900px 800px at 100% 0%,#FFE9D6 0,transparent 70%),radial-gradient(900px 800px at 0% 90%,#EFEAF8 0,transparent 70%),#FBF8F4;
/* cartes */ box-shadow:0 70px 90px -30px rgba(40,30,20,.28),0 22px 34px -10px rgba(40,30,20,.20),0 3px 5px rgba(40,30,20,.16);  /* ombre neutre chaude */
/* ombre carte 2 */ 0 30px 50px -16px rgba(40,30,20,.26),0 8px 14px -4px rgba(40,30,20,.18);
.hl{background:var(--hl);padding:0 14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
```
Style : épuré, fond pêche/lavande très pâle, ombres de cartes **neutres** (c'est la plus proche de la règle « pas d'ombre colorée »). **Supprimer** l'extrusion du grand chiffre (`text-shadow` en `#F3B9A8` x20) et le tampon à contour noir 7 px + fond `--hl` : chiffre en `#1B1A18` plat. Les vraies slides du carrousel n°5 contiennent du jaune dans leur image (non modifiable) : à régénérer avec la nouvelle charte si Hari le demande.

## Charte conseillée par format
| Format (reel) | Charte | Pourquoi |
|---|---|---|
| Canevas de workflow (n°21 Claude chef d'orchestre) | **A** (bleu clair épuré) | grandes surfaces calmes : le réseau de nœuds et les fils restent lisibles. |
| Interface Claude, prompt tapé → résultat (n°23 Blog Factory) | **D** (corail sur pêche, ombres neutres) | interface très grande, texte dense : ombres neutres et fond chaud réduisent le bruit. |
| Chemin lumineux 1→6 (n°24 Claude Code cloud) | **B** (corail relief) | le relief et le chemin lumineux numéroté portent l'histoire ; plaques et halos donnent la profondeur. |
| Système complet puis zoom (n°7 Carousel Factory) | **B** (corail relief) | la profondeur permet « complexe au plan 1, simple au zoom » (déjà validée en planche 28). |
| Notion en verre (n°22) | **C** (verre bleu/lavande) | c'est la charte de la planche 30 retenue pour ce sujet ; le verre met l'interface Notion en avant. |
| Carrousels (n°3) | **D** (corail sur pêche) | fond neutre chaud qui laisse les vraies slides ressortir (chiffre sans extrusion). |

## Interfaces réelles à montrer par format (où les trouver, quoi capturer)
| Format | Interfaces réelles à montrer | Où sont les captures dans nos dossiers reel | À capturer ou reproduire |
|---|---|---|---|
| Canevas n°21 | Metricool, Brevo, Google Sheets, Google Forms, Calendly, HubSpot (écrans produit réels) ; Claude (fenêtre de chat) | logos : `2026-12-11_reel-orchestrer-pas-reinventer/assets/logos/` ; Shorts vus : `…/assets/shorts/*.jpg` | **à capturer/reproduire** : les écrans produit des 6 outils (aujourd'hui seulement les logos) ; la fenêtre Claude avec le prompt. |
| Interface Claude n°23 | Claude (chat + commande `/blog-factory`), article reflex-ia.com, tableaux, sommaire, citations | articles : `2026-12-11_reel-blog-factory-explicatif/assets/articles/*.png` (claw-*, heygen-*, notion-*) | **à reproduire** : l'interface de chat Claude (champ de saisie, barre d'onglets Chat/Cowork/Code, historique) fidèle ; capture réelle impossible sans compte. |
| Chemin n°24 | Navigateur, Claude Code cloud, Notion, GitHub, Cloudflare (dashboard + prévisualisation), Astro | logos : `2026-12-11_reel-claude-cloud-liberte/assets/logos/*.png` ; Notion : `2026-12-10_reel-vendre-affaires-ia-v7/assets/shots/notion-home.jpg` | **à capturer/reproduire** : écran GitHub (dépôt), Cloudflare Pages (déploiement/prévisualisation), terminal Claude Code. |
| Système n°7 | slides réelles des 3 marques, fichier de charte, modèle, commande tapée à Claude | slides : `2026-12-14_reel-carousel-factory-v7/assets/slides/*.jpg` | **à reproduire** : la fenêtre Claude Code/terminal avec la commande réelle ; l'éditeur de charte. |
| Notion n°22 | Notion (page d'accueil, bases tableau/kanban/calendrier), page connecteur Notion de Claude | `2026-12-10_reel-vendre-affaires-ia-v7/assets/shots/notion-home.jpg`, `claude-notion.jpg` (page web du connecteur, pas l'app Claude) ; émojis 3D : `2026-12-11_reel-notion-second-cerveau/assets/emoji/` | **à reproduire** : espace Notion de démo (CRM, calendrier éditorial) fidèle à l'UI Notion ; l'app Claude avec le connecteur actif. |
| Carrousels n°3 | vraies slides du carrousel n°5, article du blog, terminal Claude Code, Instagram (publication, commentaire) | slides : `2026-12-14_reel-carrousels-v7/assets/slides/c5-*.jpg` ; article : `…/assets/shots/article.jpg` | **à reproduire** : l'écran Instagram (post carrousel, champ commentaire) ; terminal Claude Code. |
| Vendre mes affaires (n°18, planche 16) | Vinted (accueil, frais), Claude + Chrome, impots.gouv | `2026-12-10_reel-vendre-affaires-ia-v7/assets/shots/vinted-home.jpg`, `vinted-frais.jpg`, `claude-chrome.jpg`, `impots.jpg` | **à reproduire** : une fiche d'annonce Vinted remplie (données de démo). |
| 10 usages de Claude (n°20) | Gmail, Google Agenda, Drive, Artifacts, Chrome, recherche web | `2026-12-10_reel-claude-10-usages-v7/assets/shots/` (`gmail.jpg`, `gcal.jpg`, `gdrive.jpg`, `artifacts.jpg`, `chrome.jpg`, `websearch.jpg`, `files.jpg`, `code.jpg`…) | déjà couvert ; à recapturer en très grand si une zone est trop petite. |

### Liste des interfaces à capturer ou reproduire (synthèse)
1. Fenêtre de chat Claude (champ, onglets Chat/Cowork/Code, historique) — reproduction fidèle (aucune capture dans nos dossiers).
2. Terminal Claude Code avec commande réelle (`/blog-factory`, déploiement) — reproduction.
3. Écrans produit Metricool, Brevo, Calendly, HubSpot, Google Sheets/Forms — captures publiques ou reproductions.
4. GitHub (dépôt, commit) et Cloudflare Pages (déploiement + prévisualisation) — captures/reproductions.
5. Espace Notion de démo (CRM, calendrier éditorial) et app Claude avec connecteur Notion — reproduction.
6. Instagram (post carrousel + champ commentaire) — reproduction.
7. Fiche d'annonce Vinted remplie — reproduction.
Limite : toutes les captures « compte privé » (Claude, Notion perso, GitHub privé) sont des reproductions de démo, sans donnée réelle.

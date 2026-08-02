# SKILL_COMPARATIF.md — Design system complet du tableau comparatif HTML
# Charger uniquement pour : CAS 1 (comparatif) et CAS 3 (article + snapshots)

---

## Structure obligatoire (dans cet ordre)

1. Header : H1 + sous-titre (N outils · N critères · cibles)
2. Bandeau intrus retirés — fond `#fff8f8`, bordure `#ffcdd2` (si applicable)
3. Tag bar : légende des critères avec point coloré
4. Tableau principal trié par score décroissant
5. Section "Ce que font/créent les utilisateurs" — grille 3×2
6. Section "Recommandations par profil" — grille 2×3
7. Section "Pépite & Red flags" — 2 cartes côte à côte
8. Section "Post LinkedIn/Instagram" — bouton Copier fonctionnel

---

## Design system — valeurs exactes

```css
/* Global */
font-family: -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif;
background: #fff; color: #1a1a1a;
max-width: 1080px; margin: 0 auto; padding: 32px 28px 52px;

/* Tableau */
thead: background #f7f7f5 · font-size 10px · color #888 · uppercase · border-bottom 1.5px solid #e8e8e5
tbody hover: background #fafaf8
tbody tr: border-bottom 1px solid #eeeeeb
td: padding 9px 8px · vertical-align middle

/* Surbrillance des rangs */
rank-1, rank-2 → linear-gradient(90deg, #fffbef, #fff)   /* or */
rank-3         → linear-gradient(90deg, #f0faf5, #fff)   /* vert */
rank-4, rank-5 → linear-gradient(90deg, #f0f5ff, #fff)   /* bleu */

/* Cercles de rang — 24×24px, border-radius 50% */
rn-1, rn-2 → bg #FFC107 · color #5c3c00   /* or */
rn-3       → bg #4CAF50 · color #fff       /* vert */
rn-4, rn-5 → bg #90CAF9 · color #0d3b6e   /* bleu */
rn-n       → bg #f0f0ed · color #888       /* gris */

/* Logos SVG inline — 30×30px, border-radius 7px */
Initiales blanches sur fond coloré (couleur de marque)
font-size: 8px (3 chars) | 11px (2 chars) | 13px (1 char)
font-weight: 700

/* Pips de score — 8×8px circles, gap 2.5px */
.p-off → background #e0e0dc   /* vide */
/* Couleurs par critère : une couleur unique par critère */
Critère 1 → #6C5CE7 (violet)
Critère 2 → #E84393 (rose) ou #00B388 (vert)
Critère 3 → #FF6B35 (orange)
Critère 4 → #3B8BD4 (bleu)

/* Badges verdict */
b-gold   → bg #FFF3CD · color #7a5000 · border #ffd966
b-silver → bg #E8F5E9 · color #1b5e20 · border #81c784
b-blue   → bg #E3F2FD · color #0d3b6e · border #90CAF9
b-ok     → bg #f5f5f3 · color #555    · border #ddd
b-warn   → bg #FFF3E0 · color #7a4000 · border #ffcc80
b-red    → bg #FFEBEE · color #7f0000 · border #ef9a9a

/* Barre de score — couleur selon badge */
b-gold #FFC107 · b-silver #4CAF50 · b-blue #2196F3
b-ok #9e9e9e   · b-warn #FF9800   · b-red #F44336

/* Prix / gratuit */
.prix-free → bg #E8F5E9 · color #1b5e20 · border #81c784 · border-radius 10px · font-size 10px
.prix-paid → font-size 10px · color #555 · display block · margin-top 3px

/* Étoiles */
color: #FFC107

/* Section heading */
text-align center · margin 36px 0 18px · position relative
.sec-line  → position absolute · top 50% · height 1px · background #e0e0dc
.sec-inner → inline-block · background #fff · padding 0 20px · z-index 1
h2         → font-size 19px · font-weight 700 · color #111
.sec-sub   → font-size 12px · color #888 · margin-top 5px

/* Cards type de contenu */
border-radius 12px · border 1.5px solid [couleur thématique] · overflow hidden
.ct-card-top  → padding 12px 14px 10px · fond teinté doux
h4            → font-size 13px · font-weight 700 · margin-bottom 8px
.ct-tool-tag  → bg #fff · border-radius 5px · border 1.5px solid · font-size 11px · font-weight 600
.ct-card-body → bg #fafaf8 · border-top 1px solid #e8e8e5 · padding 10px 14px
li            → font-size 11px · color #555 · border-bottom 1px solid rgba(0,0,0,.05)

/* Profil cards */
bg #f7f7f5 · border-radius 10px · padding 13px 15px
h4          → font-size 12.5px · font-weight 600
.prof-tool  → bg #fff · border 1px solid #e0e0dc · border-radius 4px · font-size 11px

/* Pépite */
bg #fffbef · border 1.5px solid #ffd966 · border-radius 12px · padding 16px 17px

/* Red flags */
bg #fff8f8 · border 1.5px solid #ffcdd2 · border-radius 12px · padding 16px 17px
li → pas de flex/icon spans · texte direct avec <strong> pour le nom de l'outil

/* Post box */
bg #f7f7f5 · border-radius 14px · padding 20px 22px · position relative
.copy-btn → position absolute · top 16px · right 16px · bg #fff · border 1px solid #ddd
```

---

## Schéma JS de données — un objet par outil

```javascript
const tools = [
  {
    rank: 1,
    name: "Canva",
    type: "Design tout-en-un + IA",   // type court sous le nom
    // 4 scores sur 5 — noms de clés adaptés à la catégorie
    d: 5, ai: 4, b: 4, p: 5,          // design tools
    // e: 4, pow: 5, ia: 3, p: 4,     // no-code tools
    free: "✅ Gratuit",               // ✅ / ⏱ Essai Xj / Sur devis
    paid: "Pro ~15€/mois",
    stars: 4.7,
    starsN: "11 000+",
    src: "G2",                         // G2 / Capterra / Product Hunt
    content: ["post","caro","vid"],    // pills de contenu (voir ci-dessous)
    badge: "b-gold",
    verdict: "🥇 Indétrônable",
    color: "#00C4CC",                  // couleur de marque hex
    letter: "Ca",                      // 1-3 caractères pour le logo
    rc: "rank-1",                      // classe CSS de la ligne
    rn: "rn-1"                         // classe CSS du cercle
  }
]
```

---

## Pills de contenu — catégories prédéfinies

### Outils visuels / design / contenu
```
post  → ct-post  → bg #6C5CE7  (Post statique)
caro  → ct-caro  → bg #E84393  (Carrousel)
pres  → ct-pres  → bg #00B388  (Présentation)
info  → ct-info  → bg #FF6B35  (Infographie)
vid   → ct-vid   → bg #E53935  (Vidéo)
brand → ct-brand → bg #8D6E63  (Brand assets)
copy  → ct-copy  → bg #546E7A  (Copywriting)
```

### No-code / app builders
```
web    → ct-web    → bg #6C5CE7
mobile → ct-mobile → bg #E84393
intern → ct-intern → bg #00B388
full   → ct-full   → bg #FF6B35
data   → ct-data   → bg #3B8BD4
ent    → ct-ent    → bg #546E7A
```

### Pour toute nouvelle catégorie : créer des classes ct-[nom] avec de nouvelles couleurs.

---

## Fonctions JS réutilisables

```javascript
// Pips
function pips(n, cls) {
  let h = '<div class="pip-row">';
  for(let i=1;i<=5;i++) h += `<div class="pip ${i<=n ? cls : 'p-off'}"></div>`;
  return h + '</div>';
}

// Étoiles depuis note numérique
function renderStars(v) {
  let s = '';
  for(let i=1;i<=5;i++){
    if(i <= Math.floor(v)) s += '★';
    else if(v - Math.floor(v) >= 0.5 && i === Math.ceil(v)) s += '★';
    else s += '☆';
  }
  return s;
}

// Logo SVG inline
function logoSvg(t) {
  const fs = t.letter.length > 2 ? 8 : t.letter.length === 2 ? 11 : 13;
  return `<div class="logo-box" style="background:${t.color}">
    <svg width="30" height="30" viewBox="0 0 30 30">
      <text x="15" y="20" text-anchor="middle" fill="white"
        font-size="${fs}" font-weight="700"
        font-family="-apple-system,sans-serif">${t.letter}</text>
    </svg>
  </div>`;
}

// Rendu d'une ligne
const total = t.d + t.ai + t.b + t.p;  // adapter selon les clés de la catégorie
const pct = Math.round((total/20)*100);
const fc = scoreColors[t.badge] || '#ccc';
```

---

## Règles de contenu — ce qu'on ne met PAS

- Pas de colonne "Couverture" (redondant avec les pills)
- Pas de colonne "Profil idéal" (traité dans la section dédiée)
- Pas d'emoji en début de ligne dans les `<li>` des sections texte
- Pas de dark mode
- Pas de dépendance externe (Google Fonts, CDN, etc.)

---

## Critères par catégorie — exemples

| Catégorie | Critère 1 | Critère 2 | Critère 3 | Critère 4 |
|-----------|-----------|-----------|-----------|-----------|
| Outils visuels / design | Design & templates | Assistance IA | Batch & automatisation | Prix |
| App builders no-code | Facilité no-code | Puissance applicative | IA & automatisation | Prix |
| Email marketing | Délivrabilité | Templates | Automatisation | Prix |
| Gestion de projet | Collaboration | Automatisation | Intégrations | Prix |
| Plateformes de review | Qualité des avis | Couverture SaaS | Découvrabilité | Fiabilité |
| CRM | Fonctionnalités | Intégrations | IA & automatisation | Prix |

---

## Commande type d'activation

```
Génère un comparatif visuel HTML pour [SUJET] — [N] outils analysés.
Critères : [C1], [C2], [C3], [C4].
Applique SKILL_COMPARATIF.md pour le design system.
Fichier de référence visuelle : comparatif_outils_creation_contenu.html
Exporte en fichier HTML dans /mnt/user-data/outputs/[nom].html
```

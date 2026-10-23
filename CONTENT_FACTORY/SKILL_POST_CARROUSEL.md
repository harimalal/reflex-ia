# SKILL_POST_CARROUSEL.md — Fabrique carrousels (Instagram, LinkedIn, Pinterest, TikTok)
# Charger avec : SKILL_VOIX_REFLEXIA.md + la fiche d'atomes (article) ou la fiche de test (démo).

Un seul fichier de données (`carrousel.json`) produit les 4 déclinaisons. Gabarit : `CONTENT_FACTORY/carrousel/template.html` (style des carrousels Reflex IA validés par Hari le 2026-10-23 : fonds pastel, badge REFLEX·IA, compteur n/8, titre noir très gras avec surligneur jaune, cartes blanches, podium, dernière slide sombre avec appel à lire le comparatif).

---

## Formats rendus

| Déclinaison | Dimensions | Sortie | Remarque |
|---|---|---|---|
| Instagram | 1080 × 1350 (4:5) | PNG par slide | Format portrait du carrousel |
| LinkedIn | 1080 × 1350 | 1 PDF (carrousel document) | Le PDF se publie comme document |
| Pinterest | 1080 × 1620 (2:3) | PNG par slide | Chaque slide peut devenir une épingle ; la 1re et le podium en priorité |
| TikTok | 1080 × 1920 (9:16) | PNG par slide (mode photo) | Marge basse de 300 px et droite de 150 px laissées vides pour l'interface TikTok |

Dimensions standard retenues pour la mise en page ; vérifier les recommandations de chaque réseau avant une campagne payante.

```bash
npm install --no-save playwright          # une fois, ne modifie pas package.json
node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json            # 4 formats
node scripts/render-carousel.mjs CONTENT/[dossier]/carrousel.json instagram  # un seul
```

Le script signale toute slide où un texte déborde (✗). Corriger le texte, pas la taille de police.

---

## Structure type en 8 slides (comparatif)

| # | Type JSON | Contenu |
|---|---|---|
| 1 | `cover` | La question d'achat (« Quel X choisir en 2026 ? »), sous-titre, les outils en pastilles |
| 2 | `cards` | Le contexte ou le piège (« Un copilote suggère, un agent exécute », « Les prix se ressemblent, la facture non ») |
| 3 | `criteria` | Les 4 critères du comparatif |
| 4 | `podium` | Top 3 avec scores /20 + `src` obligatoire |
| 5 | `zoom` | La pépite ou le n°1 : points forts + `warn` (sa limite) |
| 6 | `rows` | Coûts cachés ou alternatives, une ligne par outil + `tip` |
| 7 | `profiles` | Quel outil selon le profil (5 lignes max) |
| 8 | `final` | Règle à retenir + appel « Lire le comparatif complet » |

## Variante démo (fiche de test) — à privilégier

1 `cover` le résultat ou la surprise (« Manus m'a fait mes carrousels en 1 clic. Puis j'ai vu mes crédits. ») · 2 `cards` ce que je voulais / ce que j'ai fait · 3 `zoom` ce qui marche · 4 `rows` ce qui coince (coût réel) · 5 `cards` pour qui / pas pour qui · 6 `final` mon verdict + ce que je teste ensuite. Captures d'écran du test : à ajouter au gabarit au temps 2 (motion).

---

## Schéma `carrousel.json`

```json
{
  "source": "chemin de l'article ou de la fiche",
  "tools": { "Nom": { "color": "#hex", "short": "Ab" } },
  "slides": [
    { "type": "cover", "kicker": "…", "title": "Texte **surligné**", "sub": "…", "tools": ["Nom"], "illus": { "kind": "laptop", "lines": ["…"] } },
    { "type": "cards|criteria", "title": "…", "items": [{ "t": "titre", "d": "texte" }] },
    { "type": "podium", "title": "…", "items": [{ "n": "1er", "s": "16/20", "d": "…" }, { "…": "2e" }, { "…": "3e" }], "src": "…" },
    { "type": "zoom", "tool": "Nom", "score": "15/20", "title": "…", "points": ["…"], "warn": "…" },
    { "type": "rows", "title": "…", "items": [{ "n": "Nom", "d": "…" }], "tip": "…" },
    { "type": "profiles", "title": "…", "items": [{ "p": "profil", "tools": ["Nom"] }] },
    { "type": "final", "title": "…", "points": ["…"], "cta": "Lire le comparatif complet", "src": "…" }
  ]
}
```

`**texte**` = surligneur jaune. Un surlignage par titre, sur les mots qui portent l'idée.

---

## Illustrations et icônes (ajouté le 2026-10-23, retour de Hari)

Chaque slide porte une illustration en plus du texte et des badges, dessinée en SVG dans le gabarit (aucune image externe, aucune capture inventée). Elles montrent un mécanisme, pas un décor : le chemin d'une facture, l'agent qui exécute une tâche, la revue avant fusion.

| Clé `illus.kind` | Ce qu'elle montre | Slides conseillées | Données |
|---|---|---|---|
| `laptop` | Écran de code + carte de résultat (ex. PR prête) | `cover` (en débord à droite) | `lines` : 3 libellés de la carte |
| `flow` | Étapes reliées par des flèches, la dernière en sombre | `cards` | `lines` : 3 à 4 étapes courtes |
| `terminal` | Fenêtre de terminal, la dernière ligne en vert ✓ | `zoom`, `final` | `title`, `lines` : 3 à 4 lignes |
| `bill` | Ticket de facture avec un total | `rows` (coin du titre) | `title`, `lines[0]` : le total (« ? $ ») |
| `checks` | Liste de cases validées | `final`, `zoom` | `lines` |
| `app` | Fenêtre d'application générique avec le logo de l'outil, barre latérale et lignes d'état | `zoom` | `tool`, `title`, `side` (menu), `lines` (« libellé\|badge ») |

Perspective : les illustrations des slides en deux colonnes et de la couverture sont posées en 3D (rotation, ombre portée, léger débord à droite) pour des éléments plus grands, comme sur les carrousels de référence. Le contrôle de débordement ignore ces illustrations et ne vérifie que les textes.

Placement automatique : `cover` en débord bas-droite ; `cards`, `zoom`, `final` en deux colonnes (texte | illustration) ; `rows`, `profiles`, `criteria` dans le coin du titre.

Icônes : clé `ic` sur un élément de `criteria`/`cards` (remplace le numéro) ou de `profiles`. Valeurs : bolt, check, lock, coins, code, cloud, flask, server, list, user, users, building, doc, mail, db, mic, chart, target, shield, loop. Une couleur de la palette par position.

Règles : les libellés d'une illustration ne contiennent aucun chiffre qui ne soit pas dans la fiche ; une illustration générique (terminal, facture) reste générique, elle n'imite pas l'interface d'un outil précis. Les vraies captures d'écran viendront des fiches de test.

---

## Règles

- **Chaque chiffre, score et prix vient de la fiche d'atomes ou de la fiche de test.** Les scores sont ceux de l'article, jamais arrondis ni réévalués pour le visuel.
- **Le podium porte toujours une ligne `src`** : « Scores Reflex IA sur 20 : synthèse de sources publiques (compilé, pas testé) ». Jamais « tests terrain » ou « tests réels » pour un comparatif compilé.
- Domaine écrit : **reflexi-ai.com** (pas « reflex-ia.com »).
- Logos : vrais logos des outils. Ordre de recherche du rendu : fichier fourni dans `CONTENT_FACTORY/carrousel/logos/<slug>.svg|png` (kit presse officiel), puis Simple Icons (`npm install --no-save simple-icons`, clé `si` dans `tools`), puis initiales colorées en dernier recours. Le script signale chaque logo manquant. OpenAI, Devin, OpenHands, Descript, Riverside, Clay, Lindy, Gumloop, Manus ne sont pas dans Simple Icons : fichiers à fournir.
- Pas de captures d'interface inventées : une capture vient d'un vrai test (fiche de test), sinon pas de capture.
- 8 slides max ; 5 lignes max par slide `rows`/`profiles` ; titres de 4 à 10 mots.
- Rendu sans débordement (✓ sur les 4 formats) avant livraison.

## Checklist

- [ ] Données uniquement issues de la fiche (atomes ou test).
- [ ] Ligne `src` sur le podium et sur la dernière slide.
- [ ] Aucune mention « testé » si la source est compilée.
- [ ] 4 formats rendus, aucun ✗.

# SKILL_QA.md — Processus de validation avant livraison
# S'exécute TOUJOURS en interne avant tout output, pour tout type de contenu
# Objectif : publish-ready au premier output, zéro itération corrective

---

## Principe

La QA est un processus mental en deux phases :
- **Phase 1 — Pré-génération :** vérifier le plan avant de coder/rédiger
- **Phase 2 — Post-génération :** vérifier l'output avant de le livrer

Ne jamais sauter l'une des deux phases. Ne jamais livrer en se disant "c'est proche, l'utilisateur ajustera."

---

## PHASE 1 — Validation du plan (avant de générer)

Avant d'écrire une ligne de code ou de rédaction, valider mentalement :

### Pour un comparatif (CAS 1)
```
□ J'ai identifié la catégorie fonctionnelle dominante
□ J'ai listé les intrus à retirer et préparé leur justification
□ J'ai défini 4 critères adaptés à cette catégorie spécifique
□ J'ai une couleur différente par critère pour les pips
□ J'ai au moins 2 sources pour scorer chaque outil (pas juste la home)
□ J'ai identifié la pépite (outil sous-estimé, pas forcément le mieux noté)
□ J'ai identifié 3-4 red flags avec justification honnête et spécifique
□ J'ai le plan des 6 encarts de contenu (grille 3×2) avec outils top par encart
□ J'ai le plan des 6 profils (grille 2×3)
□ Le post social est planifié : accroche → top3 → pépite → red flags → stack → CTA
```

### Pour un article (CAS 2 / CAS 3)
```
□ J'ai le H1 avec le mot-clé principal (< 60 chars pour le title)
□ J'ai planifié la section intro-besoin (définition + à quoi ça sert + pour qui)
□ J'ai le plan des H2 avec les composants visuels associés à chaque section
□ L'alternance est planifiée : aucune section sans au moins 1 composant
□ J'ai au moins 2 citations Reddit ou terrain authentiques
□ J'ai identifié les opinions tranchées que j'assumerai (pas de hedging)
□ La gem-box et la redflag-box sont planifiées avec contenu concret
□ La verdict-table finale est planifiée (profil → outil → pourquoi)
□ Pour chaque outil : lien vers exemple/template/démo planifié
□ La posture est "je teste pour moi et je partage" — aucune anecdote client fictive
```

---

## PHASE 2 — Validation de l'output (après génération, avant livraison)

### Checklist comparatif — contrôle ligne par ligne

**Structure et ordre**
```
□ 1. Header (H1 + sous-titre avec N outils, N critères, cibles)
□ 2. Bandeau intrus (si applicable) — fond #fff8f8, bordure #ffcdd2
□ 3. Tag bar — un point coloré par critère, légende lisible
□ 4. Tableau — présent, trié score décroissant, toutes colonnes conformes
□ 5. Section types de contenu/usage — grille 3×2 avec outils top en haut
□ 6. Section profils — grille 2×3
□ 7. Pépite & Red flags — 2 cartes côte à côte
□ 8. Post social — bouton Copier fonctionnel
```

**Tableau — chaque colonne**
```
□ # : cercle coloré (or 1-2, vert 3, bleu 4-5, gris sinon)
□ Outil : logo SVG 30×30px + initiales + nom + type court
□ [Critères] : pips 8px, 5 par critère, couleur différente par critère
□ Score /20 : chiffre + barre de progression colorée selon badge
□ Gratuit/Prix : badge vert + prix mensuel en dessous
□ Avis clients : étoiles + note chiffrée + nb avis + source
□ Contenu clé : pills colorées (pas de colonne Couverture)
□ Verdict : badge coloré (or/vert/bleu/gris/orange/rouge)
□ PAS de colonne Profil idéal
```

**Design — vérifications CSS**
```
□ background: #fff — aucun fond sombre nulle part sauf bandeau intrus
□ font-family: -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif
□ max-width: 1080px sur .page
□ Gradient surbrillance rang 1-2 : linear-gradient(90deg,#fffbef,#fff)
□ Gradient surbrillance rang 3 : linear-gradient(90deg,#f0faf5,#fff)
□ Gradient surbrillance rang 4-5 : linear-gradient(90deg,#f0f5ff,#fff)
□ Aucune dépendance externe (Google Fonts, CDN, etc.)
□ JS fonctionnel : pips(), renderStars(), logoSvg() présents
```

**Encarts types de contenu**
```
□ Grille 3×2 (6 cartes)
□ Chaque carte : couleur de bordure thématique + fond teinté doux
□ Outils top : directement sous le titre de la carte, AVANT la liste
□ Tags outils : bg #fff, bordure colorée assortie, font-weight 600
□ Liste : 4 cas d'usage concrets, font-size 11px, sans emoji en début de li
```

**Section profils**
```
□ Grille 2×2 (minimum 4 cartes, idéalement 6)
□ Pas d'emoji en début de h4
□ Tags outils : ★★ pour le meilleur, sans ★ pour les complémentaires
□ Note descriptive concise (2-3 lignes max)
```

**Pépite**
```
□ Fond #fffbef, bordure 1.5px solid #ffd966
□ 1 outil identifié (pas le #1 du classement)
□ 2-3 raisons concrètes, pas d'affirmations vagues
□ Items en <li> sans emoji ni span d'icône
```

**Red flags**
```
□ Fond #fff8f8, bordure 1.5px solid #ffcdd2
□ 3-4 outils (pas plus)
□ Nom de l'outil en <strong> au début de chaque item
□ Raison courte et honnête : prix, limitation, obsolescence
□ Items en <li> sans emoji ni span d'icône
```

**Post social**
```
□ Accroche forte (chiffre ou affirmation — pas de question)
□ Top 3 avec scores et flèches →
□ Pépite avec 2-3 raisons courtes
□ Red flags avec ❌
□ Stack par profil (emoji + recommandation courte)
□ CTA : sauvegardez + taguez + hashtags (5-7)
□ Séparateurs ━━━━ entre chaque bloc
□ Bouton Copier : position:absolute, top:16px, right:16px
□ navigator.clipboard.writeText() avec feedback visuel 2s
```

---

### Checklist article — contrôle section par section

**Structure globale**
```
□ reading-bar sticky en haut
□ article-header fond #111 avec kicker, H1, standfirst, méta
□ Encart intro-besoin AVANT le toc-box (définition + usages + profils)
□ toc-box avec ancres fonctionnelles
□ Corps : alternance texte/composants validée
□ article-footer fond #111
□ Script reading-bar présent et fonctionnel
```

**Rédaction — contrôle anti-IA**
```
□ Aucun "De plus", "En outre", "Par ailleurs", "Cela étant dit"
□ Aucun "Dans ce guide/article, nous allons explorer/découvrir"
□ Aucun "En conclusion, il est évident que"
□ Aucun adjectif vide sans chiffre (remarquable, exceptionnel, incontournable)
□ Phrases de longueur variable : courts fragments présents
□ Au moins 1 opinion tranchée sans qualification par section H2
□ Anecdotes : uniquement si elles contiennent un chiffre ou un résultat mesurable
□ Zéro anecdote du type "un client m'a demandé" ou "un collègue m'a mentionné"
□ Posture : "je teste pour moi et je partage" — jamais "pour un client"
□ Nom exact des outils utilisé (pas "l'outil" ou "la plateforme" en boucle)
```

**Composants visuels — présence et conformité**
```
□ toc-box : présente, ancres #id fonctionnelles, h3 "Sommaire" en uppercase
□ intro-besoin : highlight-box ou paragraphes dédiés AVANT le toc
□ pullquote : border-left 4px solid couleur, italique, 20px, min. 2 dans l'article
□ reddit-quote : reddit-icon #FF4500, pseudo + subreddit + date, corps italique
□ tool-card : logo 44px, score affiché, contenu + lien exemples, verdict rouge
□ tool-examples : lien cliquable vers template/démo/galerie officielle par outil
□ pricing-intro : phrase contextuelle AVANT le pricing-block
□ pricing-block : plans tabulés, plan recommandé en highlight
□ ratings-intro : phrase avec lien cliquable G2/Capterra/source AVANT ratings-block
□ ratings-block : 4 barres (2 pos, 2 neg), tags sourcés
□ ratings-conclusion : synthèse + recommandation APRÈS ratings-block
□ "À retenir" : fond rgba(220,38,38,0.07), bordure #dc2626, texte 15px
□ score-snapshot : SVG 620×62px, fond coloré selon rang, pips corrects
□ gem-box : fond #fffbef, bordure #ffd966
□ redflag-box : fond #fff8f8, bordure #ffcdd2
□ highlight-box : fond #f0f5ff, bordure #90caf9
□ verdict-table : thead #f7f7f5, td:first-child font-weight 600
□ sep : border-top 1px solid #e8e8e5 entre les grandes sections
```

**SEO/GEO**
```
□ <title> < 60 chars, mot-clé principal en début
□ <meta name="description"> 145-155 chars, promesse claire
□ H1 contient le mot-clé principal
□ Mot-clé dans les 100 premiers mots du premier paragraphe
□ Au moins 3 H2 avec variantes sémantiques
□ Au moins 1 H3 formulé en question
□ Chaque H2 : réponse directe dans les 2 premières phrases
□ Première lettre capitale (::first-letter) sur le premier paragraphe
□ Schema JSON-LD Article + FAQPage présents
□ Liens sources cliquables (G2, Capterra, HubSpot stats) présents
```

---

## Erreurs fréquentes à ne jamais reproduire

Ces erreurs sont issues des itérations passées sur ce projet :

**Comparatifs**
- Outils top dans les encarts placés APRÈS la liste (au lieu d'AVANT)
- Colonne "Profil idéal" présente dans le tableau (interdite)
- Emoji en début de `<li>` dans les sections pépite et red flags
- Score non trié par ordre décroissant
- Tableau sans couleur de surbrillance sur les top rangs
- Prix pris depuis la home page et non la page pricing officielle
- Pépite = le outil #1 du classement (doit être un outil sous-estimé)

**Articles — posture et rédaction**
- Anecdote client fictive ("Un client m'a demandé...", "Une cliente voulait...") → INTERDIT
- Anecdote sans chiffre ni résultat mesurable → supprimer
- "Un collègue m'a mentionné en passant" → INTERDIT
- Posture consultant/prestataire au lieu de posture testeur personnel
- Plus de 3 paragraphes consécutifs sans composant visuel
- Reddit-quotes inventées (doivent être authentiques ou clairement signalées)
- Score-snapshots avec coordonnées SVG incorrectes (pips qui se chevauchent)
- Ancres du sommaire qui ne correspondent pas aux id des sections
- Adjectifs vides non chiffrés en fin de paragraphe
- Gem-box et redflag-box avec les mêmes items que la section comparatif

**Articles — composants manquants**
- Pas d'encart intro-besoin avant le sommaire
- Pas de lien vers exemple/template/démo pour chaque outil
- pricing-block sans phrase d'introduction contextuelle
- ratings-block sans lien source cliquable
- ratings-block sans conclusion + recommandation après
- "À retenir" avec fond gris au lieu de fond rouge
- "Mon verdict" à la place de "À retenir" — INTERDIT

**Technique**
- CSS non inline (import Google Fonts, lien vers CDN externe)
- Bouton Copier sans feedback visuel
- Fichier nommé avec espaces ou majuscules (doit être snake_case)
- Script JS avec erreur silencieuse sur renderStars() quand starsN est vide

---

## Déclaration QA avant livraison

Avant de présenter le fichier, formuler mentalement (ou dans un commentaire HTML) :

```
/* QA validée :
   - Structure : ✓
   - Design system : ✓
   - Contenu et sources : ✓
   - Rédaction anti-IA : ✓ (si article)
   - SEO/GEO : ✓ (si article)
   - Technique : ✓
   Publish-ready.
*/
```

Si l'une des cases n'est pas ✓ : corriger avant de livrer.

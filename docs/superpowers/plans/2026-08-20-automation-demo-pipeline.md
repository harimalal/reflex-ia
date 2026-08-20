# Pipeline Automatisation Démo (SKILL_AUTOMATION_DEMO) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Créer le skill `SKILL_AUTOMATION_DEMO.md` et son template PLAYBOOK_IA associé, pour qu'une seule commande ("lance le pipeline automatisation sur [Outil]") produise, sans checkpoint humain, un dossier PLAYBOOK_IA complet et un article blog Reflex IA à partir d'une démo réelle de l'outil pilotée au navigateur.

**Architecture:** Un fichier skill unique et autonome à la racine de REFLEX IA (même pattern que `SKILL_BLOG_FACTORY.md`), organisé en 3 phases séquentielles (recherche & scénario → exécution & capture → double livrable), plus un dossier de templates PLAYBOOK_IA copié à chaque run. La génération de l'article blog n'est pas réimplémentée : le skill délègue entièrement à `SKILL_BLOG_FACTORY.md` déjà en production.

**Tech Stack:** Markdown (skill file + templates), YAML (metadata), HTML statique (slides). Aucun code applicatif — ce plan produit des artefacts de documentation/instruction que Claude exécute à l'invocation, pas un programme testé par une suite automatisée. Chaque tâche est donc validée par relecture structurelle (grep de sections requises, absence de placeholders interdits) plutôt que par des tests unitaires.

**Spec:** `/home/radoraj/REFLEX IA/docs/superpowers/specs/2026-08-20-automation-demo-pipeline-design.md`

## Global Constraints

- Déclenchement manuel uniquement, un outil à la fois — pas de cron autonome en v1 (spec, section Hors scope).
- Zéro checkpoint humain entre la Phase 0 et la fin de la Phase 2 — toute décision revient au skill (spec, Phase 0-2).
- Un seul repli (scénario B) en cas d'échec, puis arrêt propre — jamais de livrable dégradé publié comme complet (spec, Gestion des erreurs).
- L'article blog passe entièrement par `SKILL_BLOG_FACTORY.md` (Phases 0-4 réelles, audit ≥80/100) — pas de raccourci de génération de contenu (spec, Phase 2b).
- Modèle Sonnet pour l'exécution du skill (spec, Modèle).

---

### Task 1: Créer le dossier de templates PLAYBOOK_IA pour les livrables Automation

**Files:**
- Create: `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/PLAYBOOK.md`
- Create: `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/SCRIPT_YOUTUBE.md`
- Create: `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/SLIDES.html`
- Create: `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/metadata.yaml`

**Interfaces:**
- Consumes: rien (première tâche du plan)
- Produces: chemin `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/` — réutilisé par Task 4 (section Phase 2a du skill, qui instruit de copier ce dossier)

- [ ] **Step 1: Créer PLAYBOOK.md**

```markdown
# Playbook — Démo automatisée [OUTIL]

## Pourquoi ce scénario
[Cas d'usage identifié en recherche audience — citer les sources trouvées en Phase 0.1 : blog/Reddit/YouTube]

## Contexte programme Reflex IA
- Catégorie : [catégorie PROGRAMME_COMPARATIFS.md, ou "hors programme"]
- Affiliation : [oui/non — détails commission/cookie si oui]
- Red flags connus : [repris du comparatif de la catégorie si l'outil y figure, sinon "aucun"]

## Processus rejoué
1. [Étape]
2. [Étape]

## Scénario utilisé
[Principal / Repli (B) — si bascule, préciser à quelle étape et pourquoi]

## Résultat
[Ce que la démo a montré, en s'appuyant sur les captures]

## Contrôle humain
[Premier run : validation manuelle du pipeline avant utilisation en routine]
```

- [ ] **Step 2: Créer SCRIPT_YOUTUBE.md**

```markdown
# Script YouTube — Démo [OUTIL]

## Hook (0:00-1:00)
[Accroche basée sur le cas d'usage réel identifié en Phase 0.1]

## Problème (1:00-3:00)
[Ce que l'audience cherche à résoudre, avec la frustration/question trouvée en recherche]

## Démo (3:00-8:00)
[Une section par capture réellement produite en Phase 1 — suivre l'ordre des screenshots, pas le script théorique si une bascule scénario B a eu lieu]

## Résultat (8:00-9:00)
[Ce que la démo a montré, chiffres si disponibles]

## Limites (9:00-10:00)
[Plan gratuit vs payant, ce qui n'a pas pu être testé]

## Action (10:00-11:00)
[Call to action — lien affiliation si programme actif trouvé en Phase 0.2]
```

- [ ] **Step 3: Créer SLIDES.html**

```html
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Démo [OUTIL] — Slides</title>
<style>
  :root { --bg: #0d0d0d; --fg: #f5f5f5; --accent: #ff6a00; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; background: var(--bg); color: var(--fg); overflow: hidden; }
  .slide { display: none; height: 100vh; padding: 6vh 8vw; flex-direction: column; justify-content: center; }
  .slide.active { display: flex; }
  .slide h1 { font-size: 2.5rem; color: var(--accent); margin-bottom: 1rem; }
  .slide img { max-width: 100%; max-height: 60vh; object-fit: contain; border-radius: 8px; margin-top: 1rem; }
  .nav-hint { position: fixed; bottom: 1rem; right: 1rem; font-size: 0.8rem; opacity: 0.5; }
</style>
</head>
<body>

  <section class="slide active" data-index="0">
    <h1>Démo [OUTIL]</h1>
    <p>[Cas d'usage — accroche]</p>
  </section>

  <section class="slide" data-index="1">
    <h1>Le problème</h1>
    <p>[Ce que l'audience cherche à résoudre]</p>
  </section>

  <section class="slide" data-index="2">
    <h1>Étape 1</h1>
    <img src="screenshots/01-etape.png" alt="Étape 1">
  </section>

  <section class="slide" data-index="3">
    <h1>Résultat</h1>
    <p>[Ce que la démo a montré]</p>
  </section>

  <div class="nav-hint">← → ou espace pour naviguer</div>

<script>
  const slides = document.querySelectorAll('.slide');
  let current = 0;
  function show(i) {
    if (i < 0 || i >= slides.length) return;
    slides[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
</script>
</body>
</html>
```

- [ ] **Step 4: Créer metadata.yaml**

```yaml
livrable: "Automation_[OUTIL]_[MoisAnnee]"
outil: "[OUTIL]"
categorie_programme: ""
affiliation: false
date_debut: "YYYY-MM-DD"
date_fin: "YYYY-MM-DD"
statut: "draft"  # draft | complet | scenario_b_utilise | echec
scenario: "principal"  # principal | repli
audience_cible: ""
```

- [ ] **Step 5: Vérifier la structure du dossier**

Run: `ls /home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/`
Expected: les 4 fichiers `PLAYBOOK.md`, `SCRIPT_YOUTUBE.md`, `SLIDES.html`, `metadata.yaml` sont présents.

- [ ] **Step 6: Commit**

```bash
cd "/home/radoraj/PLAYBOOK_IA"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git add templates/Automation_TEMPLATE/
  git commit -m "Ajoute le template PLAYBOOK_IA pour les livrables Automation Démo"
else
  echo "PLAYBOOK_IA n'est pas un dépôt git — pas de commit, fichiers créés localement. Ne pas lancer 'git init' sans validation explicite de l'utilisateur."
fi
```

---

### Task 2: Écrire l'en-tête, les objectifs et la Phase 0 de SKILL_AUTOMATION_DEMO.md

**Files:**
- Create: `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md`

**Interfaces:**
- Consumes: rien
- Produces: sections `QUAND INVOQUER CETTE SKILL`, `MODÈLE`, `OBJECTIFS À ATTEINDRE`, `PHASE 0️⃣` dans `SKILL_AUTOMATION_DEMO.md` — consommées par Task 3 (qui ajoute la Phase 1 à la suite) et par Task 7 (validation finale)

- [ ] **Step 1: Écrire le fichier**

```markdown
# SKILL : AUTOMATION_DEMO REFLEX IA
> Démo autonome d'un outil IA en conditions réelles → double livrable (playbook + article blog). Zéro checkpoint utilisateur pendant l'exécution.

---

## QUAND INVOQUER CETTE SKILL

Utilisateur dit :
- "Lance le pipeline automatisation sur [Outil]"
- "Fais une démo automatisée de [Outil]"
- Toute demande de tutoriel/démo filmée d'un outil IA pilotée par navigateur

**→ Je charge cette SKILL et exécute Phases 0-2 complètement, sans arrêt intermédiaire.**

---

## MODÈLE

Sonnet par défaut. Le pilotage navigateur en autonomie complète, les décisions sans checkpoint (choix du scénario, bascule sur le repli, arrêt propre) et la sortie qui doit atteindre le niveau qualité BLOG_FACTORY (audit ≥80/100) ne sont pas délégables à Haiku.

---

## OBJECTIFS À ATTEINDRE (NON-NÉGOCIABLES)

| Critère | Objectif | Vérification |
|---------|----------|---------------|
| Scénario | Basé sur une vraie recherche audience (pas inventé) | Sources citées en Phase 0 |
| Plan gratuit | Scénario jouable dans les limites du tier gratuit, sinon documenté explicitement | Vérification Phase 0.3 |
| Repli | Scénario B préparé avant toute exécution | Présent dans le script Phase 0 |
| Captures | Screenshot à chaque étape clé, pas à chaque clic | Dossier scratchpad Phase 1 |
| Dossier PLAYBOOK_IA | Structure complète (PLAYBOOK.md, SCRIPT_YOUTUBE.md, SLIDES.html, metadata.yaml, screenshots) | Comparaison avec `templates/Automation_TEMPLATE/` |
| Article blog | Généré via SKILL_BLOG_FACTORY.md, audit ≥80/100 | Fichier audit Phase 3 de BLOG_FACTORY |
| Échec propre | Jamais de livrable dégradé publié comme complet | Rapport d'échec si scénario B échoue aussi |

---

## PHASE 0️⃣ : RECHERCHE & SÉLECTION DU SCÉNARIO (autonome, zéro checkpoint)

### Objectif
Identifier LE scénario le plus représentatif de ce que l'audience cherche vraiment sur cet outil, et s'assurer qu'il est réellement jouable.

### Process

**0.1 — Recherche audience réelle**
- WebSearch : "[Outil] tutorial", "[Outil] use case", "[Outil] reddit", "[Outil] how to"
- Identifier 3-5 cas d'usage récurrents (ce que les gens cherchent à faire avec l'outil, pas ce que le marketing de l'outil met en avant)
- Noter les questions/frustrations réelles trouvées (Reddit, forums, commentaires YouTube)

**0.2 — Croisement programme éditorial**
- Lire `/home/radoraj/REFLEX IA/Comparatif Outils/PROGRAMME_COMPARATIFS.md` : dans quelle catégorie l'outil apparaît-il ? Commission d'affiliation ? Red flags déjà documentés ? Pépite ?
- Si l'outil a un programme d'affiliation actif, le noter — repris dans l'article blog (composant `cta-trial-box`, voir SKILL_BLOG_FACTORY.md)
- Si l'outil n'apparaît dans aucun comparatif existant, continuer quand même — pas besoin d'être dans le programme pour être démontré, mais consigner cette absence dans le PLAYBOOK.md

**0.3 — Vérification plan gratuit**
- Identifier les limites du tier gratuit (quota, fonctionnalités verrouillées, essai limité dans le temps)
- Parmi les cas d'usage de 0.1, choisir celui qui reste jouable dans ces limites
- Si aucun cas d'usage pertinent n'est jouable gratuitement : le documenter explicitement ("scénario X nécessite le plan payant, non testé ici") et redescendre vers un cas d'usage plus simple mais réel plutôt que d'abandonner

**0.4 — Script du scénario**
Écrire un script d'étapes UI précises :
```
1. [Action] → [état attendu de la page]
2. [Action] → [état attendu de la page]
```
Chaque étape qui produira un screenshot utile est marquée `📸`.

**0.5 — Scénario de repli**
Préparer un scénario B, plus simple (moins d'étapes, moins de dépendance à un état de compte spécifique), à activer uniquement si le scénario principal échoue en Phase 1.

### Output requis
Fichier scratchpad `PHASE0_scenario_[outil]_[date].md` contenant : cas d'usage identifiés + sources, statut plan gratuit, script scénario principal, script scénario B.

### Checklist Phase 0
- [ ] Au moins 3 sources réelles citées (pas de scénario inventé sans recherche)
- [ ] Croisement PROGRAMME_COMPARATIFS.md fait, résultat noté (présent/absent, affiliation oui/non)
- [ ] Limites plan gratuit vérifiées avant de choisir le scénario
- [ ] Scénario principal + scénario B écrits avant de passer en Phase 1
```

- [ ] **Step 2: Vérifier la présence des sections requises**

Run: `grep -n "^## " "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: les 4 sections `QUAND INVOQUER CETTE SKILL`, `MODÈLE`, `OBJECTIFS À ATTEINDRE (NON-NÉGOCIABLES)`, `PHASE 0️⃣ : RECHERCHE & SÉLECTION DU SCÉNARIO (autonome, zéro checkpoint)` apparaissent, dans cet ordre.

- [ ] **Step 3: Vérifier l'absence de placeholders interdits**

Run: `grep -ni "TBD\|TODO\|à compléter" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: aucune correspondance (les `[Outil]`, `[Action]` etc. sont des jetons de template légitimes, pas des placeholders de rédaction).

- [ ] **Step 4: Commit**

```bash
cd "/home/radoraj/REFLEX IA"
git add SKILL_AUTOMATION_DEMO.md
git commit -m "Ajoute SKILL_AUTOMATION_DEMO : en-tête, objectifs, Phase 0 (recherche & scénario)"
```

---

### Task 3: Ajouter la Phase 1 (exécution & capture) à SKILL_AUTOMATION_DEMO.md

**Files:**
- Modify: `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md` (ajout en fin de fichier)

**Interfaces:**
- Consumes: section `PHASE 0️⃣` de Task 2 (référence les livrables Phase 0 : script scénario principal/repli)
- Produces: section `PHASE 1️⃣` — consommée par Task 4 (Phase 2a lit "scénario réellement joué" et les captures produites ici)

- [ ] **Step 1: Ajouter la section à la fin du fichier**

```markdown

---

## PHASE 1️⃣ : EXÉCUTION & CAPTURE (autonome)

### Objectif
Rejouer le scénario réellement dans le navigateur et capturer les étapes clés.

### Process

**1.1 — Choix de l'outil d'automatisation**
- Session Chrome déjà connectée à l'outil avec un compte existant → `claude-in-chrome` (charger le skill `claude-in-chrome` avant d'utiliser ses outils `mcp__claude-in-chrome__*`)
- Pas de session existante, besoin d'isolation ou création de compte à la volée → plugin `playwright` (charger le skill `playwright`)
- Cette décision est prise une fois par outil, pas par étape

**1.2 — Exécution**
- Suivre le script de la Phase 0 étape par étape
- À chaque étape marquée 📸, prendre un screenshot et le sauvegarder dans le scratchpad : `[NN]-[nom-étape].png` (numérotation à 2 chiffres, nom kebab-case)
- Ne pas capturer les étapes intermédiaires sans valeur illustrative (chargement de page, clic sur un menu)

**1.3 — Détection d'échec**
Si à une étape quelconque :
- Un CAPTCHA bloque la progression
- Un mur de connexion/paiement apparaît sans avoir été anticipé en Phase 0.3
- Une fonctionnalité prévue s'avère indisponible sur le plan gratuit

→ Arrêter le scénario principal, basculer immédiatement sur le scénario B (Phase 0.5), reprendre l'exécution depuis son début.

Si le scénario B échoue aussi au même type de blocage : arrêter complètement, ne pas passer en Phase 2, produire directement le rapport d'échec (voir section Gestion des erreurs).

### Output requis
Dossier scratchpad `screenshots_[outil]_[date]/` avec les captures numérotées + fichier `PHASE1_execution_[outil]_[date].md` listant : scénario réellement joué (principal ou B), étapes, résultat de chaque étape, chemin des captures.

### Checklist Phase 1
- [ ] Choix Playwright/claude-in-chrome documenté et justifié
- [ ] Chaque capture correspond à une étape 📸 du script Phase 0
- [ ] En cas de bascule sur scénario B, le motif est noté
- [ ] Si échec total : passer directement à la section Gestion des erreurs, ne pas continuer en Phase 2
```

- [ ] **Step 2: Vérifier l'ajout**

Run: `grep -n "^## PHASE 1" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: une correspondance.

- [ ] **Step 3: Commit**

```bash
cd "/home/radoraj/REFLEX IA"
git add SKILL_AUTOMATION_DEMO.md
git commit -m "SKILL_AUTOMATION_DEMO : ajoute la Phase 1 (exécution & capture navigateur)"
```

---

### Task 4: Ajouter la Phase 2 (double livrable) à SKILL_AUTOMATION_DEMO.md

**Files:**
- Modify: `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md` (ajout en fin de fichier)

**Interfaces:**
- Consumes: `templates/Automation_TEMPLATE/` (Task 1), section `PHASE 1️⃣` (Task 3, captures + scénario réellement joué), `/home/radoraj/REFLEX IA/SKILL_BLOG_FACTORY.md` (existant)
- Produces: section `PHASE 2️⃣` — consommée par Task 5 (Gestion des erreurs référence "ne pas passer en Phase 2")

- [ ] **Step 1: Ajouter la section à la fin du fichier**

```markdown

---

## PHASE 2️⃣ : DOUBLE LIVRABLE (autonome)

### Objectif
Produire le dossier PLAYBOOK_IA et déclencher l'article blog, à partir du même matériel.

### 2a — Dossier PLAYBOOK_IA

1. Créer `/home/radoraj/PLAYBOOK_IA/Automation_[Outil]_[MoisAnnee]/`
2. Copier la structure depuis `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/` (squelette de chaque fichier)
3. Remplir `PLAYBOOK.md` : pourquoi ce cas d'usage (référence aux sources Phase 0.1), processus rejoué, résultat, mention explicite si scénario B a été utilisé
4. Remplir `SCRIPT_YOUTUBE.md` : script basé sur les étapes réellement capturées en Phase 1 (pas sur le script théorique de la Phase 0 si une bascule a eu lieu)
5. Remplir `SLIDES.html` : intégrer les screenshots réels, copiés depuis le scratchpad vers un sous-dossier `screenshots/` du livrable — jamais référencés depuis `/tmp`
6. Remplir `metadata.yaml` : outil, catégorie programme (si trouvée en 0.2), date, statut (`complet` ou `scenario_b_utilise`)
7. Mettre à jour `/home/radoraj/PLAYBOOK_IA/INDEX.md` : ajouter une ligne au tableau Dashboard Livrables

### 2b — Article blog Reflex IA

1. Charger `/home/radoraj/REFLEX IA/SKILL_BLOG_FACTORY.md`
2. Fournir comme matière source : le scénario réellement joué (Phase 1), les captures (chemins du dossier PLAYBOOK_IA créé en 2a — pas le scratchpad temporaire), le contexte programme (Phase 0.2 : affiliation, red flags, pépite si applicable)
3. Exécuter les Phases 0-4 de BLOG_FACTORY normalement — ne pas court-circuiter son propre audit (≥80/100) sous prétexte que le contenu source est déjà "prêt"
4. Si l'outil a un programme d'affiliation actif (trouvé en 0.2), le composant `cta-trial-box` doit apparaître après la section prix, conformément à la règle déjà en place pour tout article citant un outil avec programme d'affiliation

### Checklist Phase 2
- [ ] Dossier PLAYBOOK_IA complet, structure conforme au template
- [ ] INDEX.md mis à jour
- [ ] SKILL_BLOG_FACTORY.md chargé et exécuté en entier (pas de raccourci)
- [ ] Article audité ≥80/100 avant d'être considéré terminé
```

- [ ] **Step 2: Vérifier l'ajout**

Run: `grep -n "^## PHASE 2\|^### 2a\|^### 2b" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: 3 correspondances.

- [ ] **Step 3: Commit**

```bash
cd "/home/radoraj/REFLEX IA"
git add SKILL_AUTOMATION_DEMO.md
git commit -m "SKILL_AUTOMATION_DEMO : ajoute la Phase 2 (dossier PLAYBOOK_IA + délégation BLOG_FACTORY)"
```

---

### Task 5: Ajouter la gestion des erreurs et les sections de clôture à SKILL_AUTOMATION_DEMO.md

**Files:**
- Modify: `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md` (ajout en fin de fichier)

**Interfaces:**
- Consumes: sections Phase 0/1/2 (Tasks 2-4), `templates/Automation_TEMPLATE/` (Task 1)
- Produces: fichier `SKILL_AUTOMATION_DEMO.md` complet — consommé par Task 7 (validation finale)

- [ ] **Step 1: Ajouter la section à la fin du fichier**

```markdown

---

## GESTION DES ERREURS

Aucun checkpoint humain n'existe avant ou pendant l'exécution — cette section n'est pas optionnelle.

- Échec scénario principal → bascule scénario B (une seule fois, voir Phase 1.3)
- Échec scénario B → arrêt complet, pas de Phase 2
- Rapport d'échec produit dans `/home/radoraj/PLAYBOOK_IA/Automation_[Outil]_[MoisAnnee]_ECHEC.md` : outil concerné, étape du blocage, scénario A et B tous deux tentés, capture d'écran du blocage si possible
- Ne jamais publier un article ou un dossier PLAYBOOK_IA partiel en le présentant comme terminé

---

## 🎯 CHECKLIST FINAL (AVANT DE TERMINER)
- [ ] Scénario basé sur recherche réelle, pas inventé
- [ ] Plan gratuit vérifié avant exécution
- [ ] Captures réelles, pas de placeholder
- [ ] Dossier PLAYBOOK_IA complet et conforme au template
- [ ] Article blog publié via SKILL_BLOG_FACTORY.md, audit ≥80/100
- [ ] INDEX.md PLAYBOOK_IA à jour
- [ ] En cas d'échec : rapport clair produit, rien publié en mode dégradé

---

## ⚠️ ERREURS CRITIQUES (NE PAS FAIRE)
- Ne pas inventer un scénario sans recherche audience réelle (Phase 0.1 obligatoire)
- Ne pas ignorer les limites du plan gratuit et découvrir le blocage en pleine capture
- Ne pas retenter le scénario principal en boucle après un échec — un seul repli, puis stop
- Ne pas court-circuiter l'audit de SKILL_BLOG_FACTORY.md pour gagner du temps
- Ne pas référencer des screenshots depuis le scratchpad temporaire dans le livrable final (copier dans le dossier PLAYBOOK_IA)
- Ne pas déclencher ce pipeline en cron autonome — v1 est strictement manuelle, un outil à la fois

---

## 📚 RÉFÉRENCES OBLIGATOIRES
- `/home/radoraj/REFLEX IA/SKILL_BLOG_FACTORY.md`
- `/home/radoraj/REFLEX IA/Comparatif Outils/PROGRAMME_COMPARATIFS.md`
- `/home/radoraj/REFLEX IA/Comparatif Outils/affiliation_outils_ia_2026.html`
- `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/`
- `/home/radoraj/REFLEX IA/docs/superpowers/specs/2026-08-20-automation-demo-pipeline-design.md`
```

- [ ] **Step 2: Vérifier l'ajout**

Run: `grep -n "^## GESTION DES ERREURS\|^## 🎯 CHECKLIST FINAL\|^## ⚠️ ERREURS CRITIQUES\|^## 📚 RÉFÉRENCES OBLIGATOIRES" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: 4 correspondances.

- [ ] **Step 3: Commit**

```bash
cd "/home/radoraj/REFLEX IA"
git add SKILL_AUTOMATION_DEMO.md
git commit -m "SKILL_AUTOMATION_DEMO : ajoute gestion des erreurs, checklist finale et références"
```

---

### Task 6: Référencer les livrables Automation dans PLAYBOOK_IA/INDEX.md

**Files:**
- Modify: `/home/radoraj/PLAYBOOK_IA/INDEX.md`

**Interfaces:**
- Consumes: `templates/Automation_TEMPLATE/` (Task 1), `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md` (Tasks 2-5)
- Produces: entrée `INDEX.md` documentant le nouveau type de livrable — lue par tout futur run du skill (Phase 2a, étape 7, qui ajoute une ligne au Dashboard)

- [ ] **Step 1: Lire le fichier existant**

Le fichier `/home/radoraj/PLAYBOOK_IA/INDEX.md` contient déjà une section `## 📂 Livrables Existants` et un `## 📊 Dashboard Livrables`. On ajoute une nouvelle sous-section avant `## 🔄 Prochains Livrables (Template)`, sans toucher au contenu existant.

- [ ] **Step 2: Insérer la nouvelle section**

Insérer, juste avant la ligne `## 🔄 Prochains Livrables (Template)` :

```markdown
## 🤖 Livrables Automation (via SKILL_AUTOMATION_DEMO)

Démos autonomes d'outils IA pilotées au navigateur (Playwright/claude-in-chrome), produisant un dossier PLAYBOOK_IA + un article blog Reflex IA en une seule invocation, sans checkpoint humain intermédiaire.

**Déclenchement :** "Lance le pipeline automatisation sur [Outil]" → charge `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md`

**Template :** `templates/Automation_TEMPLATE/` (PLAYBOOK.md, SCRIPT_YOUTUBE.md, SLIDES.html, metadata.yaml)

**Nommage dossier :** `Automation_[Outil]_[MoisAnnee]/`

**Spec :** `/home/radoraj/REFLEX IA/docs/superpowers/specs/2026-08-20-automation-demo-pipeline-design.md`

Aucun run encore effectué — premier run de validation à faire sur un outil test avant utilisation en routine.

---

```

- [ ] **Step 3: Vérifier l'insertion**

Run: `grep -n "^## 🤖 Livrables Automation" "/home/radoraj/PLAYBOOK_IA/INDEX.md"`
Expected: une correspondance, positionnée avant `## 🔄 Prochains Livrables`.

- [ ] **Step 4: Commit**

```bash
cd "/home/radoraj/PLAYBOOK_IA"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git add INDEX.md
  git commit -m "Référence les livrables Automation Démo dans l'INDEX PLAYBOOK_IA"
else
  echo "PLAYBOOK_IA n'est pas un dépôt git — pas de commit, fichier modifié localement."
fi
```

---

### Task 7: Validation statique finale du skill (sans run navigateur)

**Files:**
- Read only: `/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md`, `/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/*`, `/home/radoraj/PLAYBOOK_IA/INDEX.md`

**Interfaces:**
- Consumes: tous les artefacts des Tasks 1-6
- Produces: rien — dernière tâche du plan. À la suite de cette tâche, le premier run réel (spec, section Validation) reste une étape manuelle séparée, supervisée par l'utilisateur, hors de ce plan.

- [ ] **Step 1: Vérifier la couverture des phases de la spec**

Run: `grep -n "^## PHASE\|^## GESTION DES ERREURS\|^## 🎯 CHECKLIST FINAL\|^## ⚠️ ERREURS CRITIQUES\|^## 📚 RÉFÉRENCES OBLIGATOIRES\|^## QUAND INVOQUER\|^## MODÈLE\|^## OBJECTIFS" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: 9 sections, dans l'ordre : QUAND INVOQUER CETTE SKILL, MODÈLE, OBJECTIFS À ATTEINDRE, PHASE 0, PHASE 1, PHASE 2, GESTION DES ERREURS, 🎯 CHECKLIST FINAL, ⚠️ ERREURS CRITIQUES, 📚 RÉFÉRENCES OBLIGATOIRES (10 items — recompter si le grep en retourne moins, une section manque).

- [ ] **Step 2: Vérifier qu'aucun fichier référencé n'est manquant**

```bash
for f in \
  "/home/radoraj/REFLEX IA/SKILL_BLOG_FACTORY.md" \
  "/home/radoraj/REFLEX IA/Comparatif Outils/PROGRAMME_COMPARATIFS.md" \
  "/home/radoraj/REFLEX IA/Comparatif Outils/affiliation_outils_ia_2026.html" \
  "/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/PLAYBOOK.md" \
  "/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/SCRIPT_YOUTUBE.md" \
  "/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/SLIDES.html" \
  "/home/radoraj/PLAYBOOK_IA/templates/Automation_TEMPLATE/metadata.yaml" \
  "/home/radoraj/REFLEX IA/docs/superpowers/specs/2026-08-20-automation-demo-pipeline-design.md"; do
  [ -f "$f" ] && echo "OK: $f" || echo "MANQUANT: $f"
done
```

Expected: `OK:` sur les 8 lignes, aucun `MANQUANT:`.

- [ ] **Step 3: Vérifier l'absence de placeholders interdits sur le fichier complet**

Run: `grep -ni "TBD\|TODO\|à compléter\|à définir plus tard" "/home/radoraj/REFLEX IA/SKILL_AUTOMATION_DEMO.md"`
Expected: aucune correspondance.

- [ ] **Step 4: Rapport de fin de tâche**

Consigner en résumé de session (pas de fichier dédié) : skill créé, template créé, INDEX.md mis à jour, premier run réel non effectué — à planifier avec l'utilisateur sur un outil test de son choix.

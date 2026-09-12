# SESSION LOG — 2026-09-12 CLI — SEO Fix + Blog Factory x2

**Projet:** Reflex IA
**Date:** 12 septembre 2026
**Branche:** main
**Commits pushés:** 982fe00, edae485, 927665b

---

## Résumé session

Reprise du projet après la session GSC (session précédente tronquée par la limite de contexte).

### 1. SEO / Indexation (suite session précédente)

Tous les correctifs de la session précédente étaient déjà poussés (commits c382d64, 1a2c0c0, c6b9e20). Le SESSION_LOG PLAYBOOK/2026-08-seo-indexation/SESSION_LOG.md avait été mis à jour. Rien à reprendre.

### 2. BLOG_FACTORY — Article s017 : HeyGen vs Synthesia vs Colossyan

**Sujet:** Quel avatar IA parle vraiment français pour les formations d'entreprise ?
**Permalink:** heygen-synthesia-colossyan-avatar-ia-francais-formations
**Fichier:** blog_2026-09-12_heygen-synthesia-colossyan-avatar-ia-francais-formations.md
**Commit:** 982fe00
**Audit estimé:** 93/100

Données collectées (6 WebSearch):
- HeyGen pricing 2026 : Free/$29/$99/$149+$20/siège/Enterprise — crédit-trap Avatar IV/V (20 crédits/min)
- Synthesia pricing 2026 : Free(10min)/$29(10min)/$89(30min)/Enterprise ~$30k/an
- Colossyan pricing 2026 : Free/$27($19 annuel, 20min)/$88($70 annuel, 40min)/Enterprise
- G2 ratings : HeyGen 4.8/1800+ · Synthesia 4.7/1600+ · Colossyan 4.6/488
- Français : HeyGen meilleur (clonage vocal) · Synthesia synthétique · Colossyan bonne prosodie

Composants livrés :
- 5 critères needs-framework
- 3 tool-cards (logo, score, pros-cons, pricing-block, ratings-block, tool-verdict)
- 3 cta-trial-box (un par outil)
- 2 reddit-quotes + 1 highlight-box
- 2 pullquotes
- gem-box (Colossyan pépite L&D)
- comparison-table 9 critères
- redflag-box 4 items
- verdict-table 5 profils
- FAQ 5 questions + schema ld+json
- 3 liens internes (/comparatifs/video-ia..., /comparatifs/ugc..., /blog/5-automatisations...)

Build Astro : 100 pages ✅

### 3. BLOG_FACTORY — Article s030 : Perplexity AI vs Google vs ChatGPT

**Sujet:** Perplexity AI vaut-il mieux que Google et ChatGPT pour la recherche pro ?
**Permalink:** perplexity-ai-2026-vs-google-chatgpt-recherche-pro
**Fichier:** blog_2026-09-12_perplexity-ai-2026-vs-google-chatgpt-recherche-pro.md
**Commit:** 927665b
**Audit estimé:** 92/100

Données collectées (5 WebSearch):
- Perplexity pricing : Free/Pro $20/Max $200/Enterprise Pro $40/Enterprise Max $325
- G2 : 4.5/5 (239 avis) — précision 8.2/10 vs ChatGPT 8.0/10
- Deep Research : 92.3-98% citation accuracy (Towards AI 2026)
- 45M utilisateurs mensuels (x2 en 18 mois)
- Google AI Mode : 2B+ users, zero-click problem, gratuit
- ChatGPT Search : GPT-5.6, meilleur rédaction, precision 8.0/10

Composants livrés :
- 5 critères needs-framework (citations/fraîcheur/DeepResearch/intégration pro/prix réel)
- 3 tool-cards avec pricing-block + ratings-block + tool-verdict
- 3 cta-trial-box
- 2 reddit-quotes
- 2 pullquotes
- 1 highlight-box (notation sur le plan gratuit limité)
- gem-box (Perplexity Pro $20/mois — ROI pour consultants)
- comparison-table 9 critères
- redflag-box 4 items (plan gratuit trop limité, Max $200 difficile à justifier, zero-click Google, hallucinations)
- verdict-table 5 profils
- FAQ 5 questions + schema ld+json
- 3 liens internes (/comparatifs/seo-recherche-ia, /blog/5-automatisations, /blog/semrush-vs-ahrefs)

Build Astro : 101 pages ✅

### 4. Production log mis à jour

AUTOMATION/production_log.md : s017 et s030 ajoutés (commit production_log dans edae485 — s017 uniquement, s030 committé avec prochain push).

---

## Points non traités (à faire prochaine session)

- Relancer les crons (arrêtés depuis le 17/08/2026) — CRITIQUE pour production continue
- Vérifier indexation GSC sous 1-2 semaines (98 URLs soumises le 12/09)
- Articles s026 (Haute), s021 (Haute) — prochains en file

---

**Statut:** ✅ Complété · 2 articles live · Build valide

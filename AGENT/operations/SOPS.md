# SOPs — PROCÉDURES STANDARDISÉES

> 5 procédures étape par étape pour les tâches répétitives.

---

## SOP-01 : PUBLIER UN ARTICLE DE BLOG

```
1. VÉRIFIER le production_log.md → l'article n'est pas déjà publié
2. COPIER l'article dans src/content/blog/
3. VÉRIFIER le frontmatter :
   - title : 50-60 caractères, mot-clé en début
   - description : 150-160 caractères, CTA + bénéfice
   - date : format YYYY-MM-DD
   - tags : ["outil-ia", "bénéfice-métier", "catégorie"]
   - kicker : "CATÉGORIE · MOIS ANNÉE"
   - standfirst : sous-titre accrocheur
   - readingTime : mots ÷ 250
4. VÉRIFIER les liens :
   - Liens internes (3-5) → fonctionnent
   - Liens affiliation → fonctionnent
   - Liens externes → fonctionnent
5. VÉRIFIER le score audit ≥ 80/100
6. METTRE À JOUR AUTOMATION/production_log.md
7. METTRE À JOUR le CSV sujets (si applicable)
8. GIT :
   cd "/home/radoraj/REFLEX IA"
   git add src/content/blog/[article].md
   git add AUTOMATION/production_log.md
   git commit -m "blog: [titre court] — [format] [date]"
   git push origin main
9. VÉRIFIER le déploiement Cloudflare Pages (URL live)
10. CONFIRMER la publication
```

---

## SOP-02 : PUBLIER UN THREAD X

```
1. COPIER le template TEMPLATE_THREAD_X.md
2. ADAPTER le hook (utiliser knowledge-base/HOOKS.md)
3. RÉDIGER 5-7 tweets (1 idée = 1 tweet, 280 caractères max)
4. AJOUTER le lien article au dernier tweet
5. AJOUTER 2 hashtags max (knowledge-base/HASHTAGS.md)
6. VÉRIFIER la longueur de chaque tweet
7. PROGRAMMER ou publier immédiatement
8. RÉPONDRE aux commentaires dans les 2h
```

---

## SOP-03 : PUBLIER UN POST LINKEDIN

```
1. COPIER le template TEMPLATE_POST_LINKEDIN.md
2. RÉDIGER le hook (vision/tendance/question)
3. DÉVELOPPER 3-4 paragraphes aérés (2-3 lignes max)
4. AJOUTER le CTA + lien article
5. AJOUTER 3-5 hashtags (knowledge-base/HASHTAGS.md)
6. VÉRIFIER la longueur (pas de "voir plus" si possible)
7. PROGRAMMER ou publier immédiatement
8. RÉPONDRE aux commentaires dans les 2h
```

---

## SOP-04 : GÉRER UNE ERREUR DANS UN ARTICLE

```
1. IDENTIFIER l'erreur (factuelle, prix, lien cassé, faute)
2. CORRIGER dans le fichier source
3. METTRE À JOUR la date de "dernière mise à jour" en bas d'article
4. AJOUTER un erratum si l'erreur était significative :
   "Correction du [date] : [explication de l'erreur et de la correction]"
5. GIT :
   git add src/content/blog/[article].md
   git commit -m "fix: [titre] — [description correction]"
   git push origin main
6. VÉRIFIER le déploiement
7. SI l'erreur a été signalée publiquement : répondre au commentaire
   "Merci d'avoir signalé cette erreur. Nous l'avons corrigée. [Détail si nécessaire]"
```

---

## SOP-05 : METTRE À JOUR UN ARTICLE DATÉ

```
1. IDENTIFIER les articles > 3 mois (vérifier production_log.md)
2. VÉRIFIER les prix sur le site officiel de l'outil
3. VÉRIFIER les fonctionnalités (changelog, documentation)
4. VÉRIFIER les liens :
   - Affiliation → toujours valides ?
   - Internes → nouveaux articles à linker ?
   - Externes → pas de liens morts ?
5. METTRE À JOUR les sections obsolètes :
   - Prix et plans
   - Fonctionnalités
   - Captures d'écran (si l'interface a changé)
6. METTRE À JOUR la date de "dernière mise à jour" en bas d'article
7. GIT :
   git add src/content/blog/[article].md
   git commit -m "update: [titre] — prix et features [date]"
   git push origin main
8. VÉRIFIER le déploiement
```

---

*SOPS.md — Reflex IA Agent Framework v2.0*

# SKILL 05 : Publication & Distribution

**Objectif :** Publier le contenu sur toutes les plateformes et assurer sa distribution initiale.

**⏱️ Durée estimée :** 30 min/article

**🎯 Déclencheur :** Vendredi 9h-10h (publication) + après chaque article prêt

**📥 Dépend de :** SKILL_04 (contenu final optimisé)

---

## INPUTS REQUIS

- Article final optimisé (Skill 4)
- Posts sociaux prêts (Skill 3, section B)
- Planning de publication (Skill 2)
- Accès au repo Git : `/home/radoraj/REFLEX IA/`
- Accès aux comptes sociaux (X, LinkedIn)

---

## ACTIONS

### A. Publication Blog (10 min)

1. **Vérifier le production_log.md** → L'article n'est pas déjà publié
2. **Copier l'article** dans `src/content/blog/`
3. **Vérifier le frontmatter** (title, description, date, tags, kicker, standfirst)
4. **Vérifier les liens** (internes, affiliation, externes)
5. **Vérifier le score audit** ≥ 80/100
6. **Mettre à jour `AUTOMATION/production_log.md`**
7. **Mettre à jour le CSV sujets** (si applicable)
8. **Git add + commit + push**
   ```bash
   cd "/home/radoraj/REFLEX IA"
   git add src/content/blog/[article].md
   git add AUTOMATION/production_log.md
   git commit -m "blog: [titre court] — [format] [date]"
   git push origin main
   ```
9. **Vérifier le déploiement** Cloudflare Pages (URL live)
10. **Confirmer** la publication

### B. Publication Sociale (15 min)

1. **Publier le thread X** (J0) — utiliser `TEMPLATE_THREAD_X.md`
2. **Publier le post LinkedIn** (J0) — utiliser `TEMPLATE_POST_LINKEDIN.md`
3. **Programmer les posts J+2, J+4, J+6** (Buffer/Later ou planification manuelle)
4. **Vérifier** que tous les liens fonctionnent
5. **Vérifier** les hashtags (`knowledge-base/HASHTAGS.md`)

### C. Distribution (5 min)

1. **Partager** dans les groupes/communautés pertinents (Reddit, Facebook, Discord)
2. **Envoyer la newsletter** si article phare (format newsletter)
3. **Notifier** les abonnés (si système en place)

---

## OUTPUT LIVRÉ

```markdown
✅ PUBLICATION EFFECTUÉE — [Titre article]

## BLOG
- URL : [url]
- Date : [date]
- Score audit : [XX]/100
- Git commit : [hash]
- Déploiement : ✅

## SOCIAL
- Thread X : [lien] ✅
- Post LinkedIn : [lien] ✅
- Posts programmés : J+2, J+4, J+6 ✅

## LOG
- production_log.md : mis à jour ✅
- CSV sujets : mis à jour ✅
```

---

## CRITÈRES DE QUALITÉ

| Critère | Standard |
|---------|----------|
| ✅ **Blog** | Article accessible sur l'URL prévue |
| ✅ **Liens** | Tous les liens fonctionnent (blog + social) |
| ✅ **Git** | Push réussi, déploiement confirmé |
| ✅ **Social** | Posts publiés sans erreur |
| ✅ **Log** | production_log.md mis à jour |
| ✅ **Timing** | Publication aux heures de pic (7h-9h ou 19h-21h) |

---

## POINTS DE VIGILANCE

- ❌ Ne jamais publier sans vérifier le score audit (≥ 80)
- ❌ Ne jamais push si le remote a des changements non mergés
- ❌ Vérifier que les liens d'affiliation sont corrects avant publication
- ❌ Ne pas publier tous les posts sociaux en même temps (respecter le calendrier J0, J+2, J+4, J+6)

---

*SKILL_05_PUBLICATION.md — Reflex IA Agent Framework v2.0*

# CATÉGORIES ET TAGS — RÉFÉRENCE ASTRO

**Catégories et tags valides pour les articles Reflex IA.**

---

## Catégories FIXES (8 au total)

Une seule catégorie par article. À choisir selon le pilier du CSV.

```
1. 📝 Rédaction
   Pilier associé: "Outils IA" (sauf tuto)
   Exemples: ChatGPT, Claude pour rédaction, contenu long-format

2. 🌐 Création de sites
   Pilier associé: "Outils IA" (builder, templates)
   Exemples: Gamma, Builder IA, landing pages

3. 🎨 Création de contenu
   Pilier associé: "Outils IA" (images, vidéos, média)
   Exemples: Midjourney, DALL-E, outils vidéo IA

4. ⚙️ Automatisation
   Pilier associé: "Automatisations"
   Exemples: Make, Zapier, workflows, no-code

5. ⌘ Claude Code
   Pilier associé: "Outils IA" (spécifique Claude Code)
   Exemples: Claude Code, CLI, développement

6. 🤖 Agents IA
   Pilier associé: "Systèmes IA" (agents autonomes)
   Exemples: Agents personnalisés, chatbots, assistants

7. ◈ Systèmes IA
   Pilier associé: "Systèmes IA" (infrastructure, RAG, assistants)
   Exemples: Assistants personnels, second cerveau, système complexe

8. ⚡ Productivité
   Pilier associé: "Outils IA" ou "Bases & Hacks"
   Exemples: Productivité, workflows, time-saving
```

---

## Correspondance CSV → Catégorie ASTRO

| CSV Pilier | Catégorie ASTRO Typique |
|-----------|------------------------|
| Outils IA | Rédaction / Création de sites / Création de contenu / Productivité |
| Automatisations | Automatisation |
| Systèmes IA | Systèmes IA / Agents IA |
| Bases & Hacks | Productivité / Rédaction |
| Claude Code | Claude Code |

---

## TAGS — Multi-valeurs

**Règles des tags :**
- Minimum 5 tags par article
- Issues des : mots-clés découverts en Phase 1 (recherche) OU mots-clés principaux du CSV
- Format : kebab-case (ex: `long-format`, `chatgpt`, `second-cerveau`)
- **UN SEUL MOT par tag** (pas de phrase)

### Exemples de tags valides par catégorie

**Rédaction :**
- `chatgpt`, `claude`, `gemini`, `long-format`, `blog`, `seo`, `rédaction`, `contenu`, `copywriting`

**Automatisation :**
- `make`, `zapier`, `workflow`, `no-code`, `newsletter`, `email`, `google-sheets`, `intégration`, `api`

**Systèmes IA :**
- `second-cerveau`, `notion`, `obsidian`, `rag-personnel`, `pkm`, `organisation`, `mémoire`, `chatbot`

**Création de contenu :**
- `midjourney`, `dall-e`, `images-ia`, `vidéo`, `design`, `visual`, `seo-optimisé`

---

## Checklist Frontmatter Catégorie + Tags

Avant Phase 5 (Astro), vérifier :

- [ ] Catégorie = 1 parmi les 8 (copier exactement, casse respectée)
- [ ] Tags = minimum 5, tous en kebab-case
- [ ] Tags = pertinents pour l'article (pas génériques)
- [ ] Aucun tag ne dépasse 15 caractères (ex: `long-format` ok, `very-long-detailed-format` non)

---

## En cas de doute — Hiérarchie

```
CSV Pilier → Catégorie ASTRO
Mots-clés CSV + découverte Phase 1 → Tags ASTRO
```

Exemple :

```
CSV :
├─ Pilier : "Outils IA"
├─ Titre : "ChatGPT vs Claude vs Gemini"
├─ Mots_cles_princ : "chatgpt,claude,gemini,assistant ia,rédaction"

Phase 1 découverte :
├─ LSI Keywords : "long-format", "écriture blog", "productivité redacteur"

Frontmatter Astro :
├─ categorie : "Rédaction"
├─ tags : ["chatgpt", "claude", "gemini", "long-format", "blog", "rédaction", "productivité"]
```

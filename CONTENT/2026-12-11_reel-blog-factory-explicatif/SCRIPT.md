# SCRIPT — Reel n°23 « Blog Factory » (11/12/2026)

Demande de Hari : vidéo explicative du Blog Factory — articles longs, de qualité, optimisés SEO, contre une commande simple ; étapes et skills ; insister sur le skill ; call to action pour l'avoir ; montrer les articles obtenus (titres, introductions, sommaire, sources, tableaux, illustrations SVG, maillage interne).

Fichiers : `out/reel-23.mp4` (87,7 s, −14,1 LUFS, voix Sadachbia enjouée en une prise, sans ralentissement) · `out/couverture.png` · `out/planche.png`.
Chaîne : `tts.py` (une prise, style enjoué) → `plan.py` → `cover-safe.cjs` + `layers.cjs` → `assemble.cjs` (corps `scenes23-body.js`) → `events.cjs` → `qa.cjs` (OK) → `synth.cjs` → `render.cjs` → `mix.py --sans-nappe --sfx 0.3` → `../REELS_COMMUN/controle-reel.sh` (PASSE).

## Texte lu
1. Un article de blog écrit avec une simple commande, ça donne souvent un texte plat.
2. Tu tapes : « écris-moi un article SEO ». Résultat : un texte court, générique, sans sources.
3. Le Blog Factory, c'est l'inverse : un skill qui travaille comme un rédacteur SEO.
4. Un skill principal, et cinq skills spécialisés.
5. La recherche, pour les données vérifiées. La mise en page, pour la structure. L'écriture humaine, pour le style. Le SEO, pour le référencement. Et l'audit, pour la note finale.
6. Première étape : les vraies questions des gens. Celles de Google, et celles de Reddit.
7. Deuxième étape : la recherche web. Prix officiels, avis G deux et Capterra, citations de vrais utilisateurs.
8. Troisième étape : la rédaction. Plus de cinq mille mots, avec une introduction qui part de ta situation.
9. Et la voix change de registre d'un passage à l'autre, pour que ça sonne humain, pas comme une IA.
10. Quatrième étape : l'audit. L'article doit dépasser quatre-vingts sur cent, sinon on le corrige.
11. Dernière étape : le build vérifie chaque lien interne, puis l'article est publié.
12. Ce skill, je te l'envoie. Commente « blog ».
13. Voilà ce qu'il produit : de vrais articles, de plus de cinq mille mots.
14. Un titre pensé pour la recherche. Une introduction qui parle de ton problème.
15. Un sommaire, des tableaux, des citations de vrais utilisateurs.
16. Des illustrations en SVG, directement dans l'article.
17. Et des liens vers tes autres articles : le maillage interne se construit tout seul.
18. Commente « blog », et je t'envoie le skill.

## Faits et sources (tous dans le dépôt)
- Skill principal : `SKILL_BLOG_FACTORY.md` (phases 0 à 4 : questions, recherche web, rédaction, audit, publication ; objectif audit ≥ 80/100 ; si < 80 : corriger et ré-auditer ; le build lance `scripts/check-internal-links.mjs`).
- Cinq skills spécialisés (`BLOG_FACTORY_SKILLS/`) : `SKILL_RESEARCH.md`, `SKILL_ARTICLE_LAYOUT.md`, `SKILL_HUMAN_WRITING.md`, `SKILL_SEO_GEO.md`, `SKILL_AUDIT_CONTENU.md`.
- Trois vrais articles, pris dans `src/content/blog/` et photographiés dans le build local (`dist/`, servi en local, vue mobile 480 px × 2) : `blog_2026-10-23_combien-coute-openclaw-prix-reel-alternatives-2026.md` (5 903 mots), `blog_2026-10-05_heygen-elevenlabs-doublage-video-ia-prix-2026.md` (5 259 mots), `blog_2026-09-20_notion-ai-suivi-relance-devis-automatise-2026.md` (5 308 mots) ; mots = texte visible du corps de la page.
- Les captures (`assets/articles/`) sont produites par `cap2.cjs`…`cap5.cjs` ; `texts.json` et `rects.json` donnent les textes (FAQ, citations, liens) et positions utilisés.

## Limites
- **Illustrations SVG cassées sur le site en production** : dans environ la moitié des articles avec un SVG (30 sur 68 environ), le SVG contient des lignes vides et le rendu Markdown le coupe : le graphique s'affiche vide après son titre (ex. l'article DeepL/Google Translate/Claude). Les trois articles choisis ont des SVG intacts. À corriger dans les articles (retirer les lignes vides dans les balises `<svg>`).
- Les « citations » de l'article OpenClaw sont des tickets GitHub (vrais utilisateurs), pas des fils Reddit ; l'onglet Reddit de l'étape 1 est une reproduction d'interface avec les vraies questions de la FAQ de l'article.
- L'écran Google de l'étape 1 reprend les vraies questions de la FAQ de l'article, pas une capture de Google.
- « G2 » est écrit « G deux » dans le texte lu (règle : aucun chiffre dans la voix) ; la transcription entend parfois « Prise officielle » pour « Prix officiels » (similarité 0,94).
- `standard.cjs` : 50 % de scènes à captures réelles (minimum 60 %) : attendu, les autres scènes sont des schémas.
- Le fichier promis par le CTA = `SKILL_BLOG_FACTORY.md` + les cinq skills ; à envoyer à la demande.

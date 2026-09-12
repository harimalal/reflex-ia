# Playbook — Corriger l'indexation Google Search Console (Reflex IA)

## Pourquoi ce playbook ? (La transformation)

**AVANT:** 168 pages signalées "non indexées" dans GSC, réparties en 4 causes
opaques dans le rapport (jargon Google : "autre page avec balise canonique
correcte", "page en double sans URL canonique", "exclue par noindex", "page
avec redirection"). Impossible de savoir quoi corriger sans creuser.

**APRÈS:** Chaque bucket GSC retracé jusqu'à sa vraie cause technique dans le
repo (canonical manquant, syntaxe `_redirects` invalide, catégories
supprimées sans redirection, maillage interne cassé), corrigé, buildé,
déployé et **vérifié en curl direct sur le site live** — pas seulement dans
le code local.

---

## Le processus en 5 phases

### PHASE 1 — Lire le rapport GSC brut (5 min — 100% vous)

Coller le rapport Search Console tel quel (les 4 sections "Raisons pour
lesquelles les pages ne sont pas indexées", avec les exemples d'URL). Ne pas
résumer soi-même : les URLs d'exemple sont la donnée la plus utile, elles
révèlent le pattern (domaine, slash, catégorie) bien mieux qu'un chiffre
agrégé.

### PHASE 2 — Regrouper les URLs par pattern, pas par bucket GSC (15 min — IA)

Les 4 catégories de Google ne correspondent PAS 1-pour-1 à 4 bugs distincts.
En pratique, les vraies causes racines sont transversales :
- **Domaine dupliqué** (www vs non-www, http vs https) → génère des pages en
  "double avec canonique" ET des "pages avec redirection" à la fois.
- **Trailing slash incohérent** → génère des redirections 308 en interne.
- **Pages/canonical manquants sur les vues de listing** (catégories, tags,
  "tous les articles") → génère le bucket "sans canonique".
- **Anciennes URLs de catégories supprimées** → 404 au lieu de redirection.

Repérer ces patterns dans les exemples d'URL avant de toucher au code.

### PHASE 3 — Vérifier la PROD en direct, jamais seulement le code local (10 min — IA)

`curl -sIL` sur chaque variante d'URL (www/non-www, http/https, avec/sans
slash) donne la vérité terrain. Le code du repo peut très bien contenir un
fix déjà tenté (`git log --all -- <fichier>`) qui n'a jamais fonctionné en
prod à cause d'une syntaxe spécifique à l'hébergeur (ex: Cloudflare Pages
n'accepte pas le flag `!` de Netlify dans `_redirects`, ni les redirections
par host). Toujours vérifier `git log --all` avant de repartir de zéro —
une session précédente a peut-être déjà diagnostiqué et seulement mal
exécuté.

### PHASE 4 — Corriger à la source, pas article par article (30-45 min — IA)

Remonter jusqu'au layout/composant partagé plutôt que patcher chaque page :
- Canonical manquant → corriger le layout ou la page de listing générique
  (ex: `[categorie].astro`), pas chaque catégorie une par une.
- Liens sans trailing slash → corriger la fonction `articleUrl()` /
  composant `Sidebar` réutilisé partout, plus les quelques liens hardcodés
  trouvés par `grep -rn`.
- Toujours `npm run build` local avant de committer pour choper les erreurs
  de syntaxe Astro immédiatement.

### PHASE 5 — Déployer et revalider en direct (15-20 min — IA)

1. Commit scopé strictement aux fichiers du fix SEO (exclure tout WIP déjà
   présent dans le repo — `git status` avant de `git add`).
2. Push vers la branche de prod (`git push origin <branche>:main` en
   fast-forward si déjà à jour — vérifier avec
   `git merge-base --is-ancestor origin/main <branche>`).
3. **Attendre et revérifier en curl direct**, pas se fier au message de
   commit. Un Monitor en poll loop (`while true; curl ...; sleep 20; done`
   qui casse dès que le code attendu apparaît) évite de bloquer la session
   sur un `sleep` fixe.
4. Documenter dans le SESSION_LOG.md ce qui reste hors du repo (ex: une
   redirection au niveau DNS/zone qui nécessite le dashboard de
   l'hébergeur) — ne jamais prétendre "tout est corrigé" si une action
   manuelle reste nécessaire.

---

## Le contrôle humain

**Vous décidez:**
1. Le go/no-go pour pousser en production (`git push` vers `main` = action
   visible/production, jamais automatique sans confirmation).
2. Les actions hors-repo qui touchent l'infra partagée (dashboard
   Cloudflare/DNS, credentials) — l'IA propose l'instruction exacte mais ne
   manipule pas de token trouvé sur le disque pour agir sur une zone de prod
   sans feu vert explicite.

**IA fait:**
1. Diagnostic (lire GSC, curl la prod, `git log --all`, lire le code)
2. Fix (code, commit scopé, build local)
3. Déploiement + vérification post-déploiement
4. Documentation du reliquat (ce qui n'a PAS pu être corrigé et pourquoi)

---

## Erreurs à éviter (vécues sur cette session)

- ❌ Faire confiance à `_redirects` juste parce qu'il "a l'air correct" dans
  le repo → ✅ toujours `curl -I` la vraie URL en prod, la syntaxe valide
  chez Netlify ne l'est pas forcément chez Cloudflare Pages (pas de flag
  `!`, pas de redirection par host absolu).
- ❌ Repartir de zéro sur un diagnostic → ✅ `git log --all --oneline --
  <fichier>` révèle souvent qu'une session précédente a déjà creusé le même
  problème (ici : 3 commits d'une tentative avortée de redirection www).
- ❌ Vouloir tout corriger "dans le repo" à tout prix → ✅ certains fixs SEO
  sont au niveau DNS/zone d'hébergement, pas dans le code. Le dire
  clairement plutôt que de forcer une fausse solution.
- ❌ Utiliser un token API trouvé sur le disque pour agir directement sur une
  zone de production sans demander → ✅ documenter l'action manuelle exacte
  et laisser l'utilisateur trancher.
- ❌ Sur Cloudflare Page Rules, compter les wildcards de travers → ✅ les
  `$N` se numérotent dans l'ordre d'apparition des astérisques dans le
  pattern source, pas par convention fixe. Un pattern à 1 seul wildcard
  n'a que `$1` ; y référencer `$2` fait échouer la règle silencieusement
  (elle reste "Enabled" mais ne se déclenche jamais).
- ❌ Un **Custom Domain déclaré dans un projet Cloudflare Pages** prime
  toujours sur une **Page Rule de zone** qui cible le même nom de domaine
  → si une redirection Page Rule ne se déclenche jamais malgré une config
  qui a l'air correcte, vérifier Workers & Pages → projet → Custom
  Domains avant de re-creuser la syntaxe de la règle.

---

## Pattern réutilisable pour la prochaine alerte GSC

1. Coller le rapport brut → 2. Regrouper les URLs par pattern (pas par
libellé GSC) → 3. `curl` la prod pour confirmer chaque pattern → 4. `git log
--all` pour voir si déjà tenté → 5. Corriger à la source (layout/composant
partagé) → 6. Build local → 7. Commit scopé → 8. Push + vérification post-
déploiement en curl → 9. Documenter le reliquat hors-repo → 10. Demander une
réindexation GSC ciblée sur un échantillon plutôt que d'attendre le recrawl
naturel.

---

## Résultats mesurables (cette session)

| Avant | Après |
|-------|-------|
| 168 pages GSC non indexées (4 buckets) | 3 buckets sur 4 corrigés et vérifiés en prod |
| `/blog`, `/tutoriels`, `/build-in-public` → 404 | → 301 vers l'équivalent actuel |
| Canonical absent sur 7 vues de listing | Canonical présent, vérifié en curl |
| 19 liens internes sans trailing slash | Tous pointent vers l'URL canonique directe |
| Duplicate www/non-www (59 pages du rapport) | Diagnostiqué, fix hors-repo documenté (Cloudflare Redirect Rule) |
| Temps | ~30 min diagnostic + fix + déploiement + vérif |

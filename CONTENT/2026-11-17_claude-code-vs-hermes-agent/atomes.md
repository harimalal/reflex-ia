# Atomes — Claude Code vs Hermes Agent (carrousel IA, 17/11/2026)
Sources : articles `compare_2026-10-02_agents-code-ia-autonomes-claude-code-codex-devin-2026` (CODE) et `compare_2026-10-23_agents-ia-autonomes-openclaw-hermes-manus-2026` (AUTO). Aucun outil testé en conditions réelles : scores éditoriaux.
Les deux scores (16/20 et 13/20) viennent de deux comparatifs aux critères différents : **ne jamais les mettre face à face sur une slide**.

| # | Fait | Source | Statut |
|---|---|---|---|
| C1 | Claude Code : agent en terminal et IDE (Anthropic), 16/20 dans le comparatif des agents de code, « le plus abouti » | CODE | repris |
| C2 | Claude Code : lit le dépôt et planifie avant d'éditer ; sous-agents lancés en parallèle ; cité en tête sur SWE-bench par les comparatifs consultés | CODE | repris |
| C3 | Claude Code : dès 20 $/mois (Pro), Max 100 ou 200 $/mois | CODE | repris |
| C4 | Claude Code : limites d'usage (fenêtre de 5 h + plafond hebdomadaire), y compris sur Max 200 $ ; 3 à 4 fois plus de jetons que Codex sur la même tâche selon une source | CODE | repris |
| H1 | Hermes Agent : agent open source auto-hébergé (Nous Research), licence MIT, 13/20 dans le comparatif des agents autonomes | AUTO | repris |
| H2 | Hermes Agent : crée des skills après les tâches complexes puis les affine ; mémoire entre sessions ; tâches planifiées en langage naturel | AUTO | repris |
| H3 | Hermes Agent : agit sur votre machine ou serveur (fichiers, shell, agenda, e-mails) ; se pilote depuis WhatsApp, Telegram, Discord, Slack, Signal, iMessage | AUTO | repris |
| H4 | Hermes Agent : logiciel gratuit ; VPS 4–25 $/mois + API 2–60 $/mois (estimation d'hébergeurs) ; ≈ 256 500 étoiles GitHub (23/10/2026), pas de fiche G2 | AUTO | repris |
| H5 | Hermes Agent : CVE-2026-9353 sur son scanner de skills (versions jusqu'à 2026.4.23) | AUTO | repris |
| H6 | Hermes Agent importe un OpenClaw existant (`hermes import-agent openclaw`) | AUTO | non utilisé |
| A1 | OpenHands : open source MIT, bac à sable Docker sur votre infra, 86 000+ étoiles, 15/20 ; avec un modèle open source ≈ 5 % du coût par tâche de Devin (une source) | CODE | repris |
| A2 | Google Jules : plan gratuit 15 tâches/jour (3 simultanées), 14/20 | CODE | repris |
| A3 | OpenAI Codex : agent cloud asynchrone, inclus dans ChatGPT Plus 20 $/mois ; crédits au jeton depuis le 2 avril 2026 (coût difficile à prévoir) | CODE | repris |
| A4 | Paperclip : MIT, ≈ 106 500 étoiles ; dirige plusieurs agents (OpenClaw, Hermes, Claude Code, Codex, Gemini CLI) : rôles, objectifs, budgets par agent, pauses automatiques | AUTO | repris |
| A5 | OpenClaw : ≈ 392 900 étoiles, CVE-2026-25253, 341 skills malveillantes sur 2 857 auditées (Koi Security) | AUTO | non utilisé (hors duel) |
| P1 | Profils : dev solo qui veut le meilleur → Claude Code (ou Codex) ; développeur qui veut garder la main, budget zéro → Hermes Agent ; équipe qui garde le code chez elle → OpenHands ; plusieurs agents à superviser → Paperclip | CODE + AUTO | repris |

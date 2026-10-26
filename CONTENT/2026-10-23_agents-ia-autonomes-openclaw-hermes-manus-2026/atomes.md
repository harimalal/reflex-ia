# Atomes — Agents IA autonomes (compare_2026-10-23_agents-ia-autonomes-openclaw-hermes-manus-2026)

Source : src/content/blog/compare_2026-10-23_agents-ia-autonomes-openclaw-hermes-manus-2026.md (URL publique : https://reflex-ia.com/blog/agents-ia-autonomes-openclaw-hermes-manus-2026/). Étoiles GitHub du 23 octobre 2026, avis G2/Trustpilot, tarifs publiés ou relayés par des tiers (octobre 2026). Aucun outil testé par Reflex IA.

- A1 — Trois familles : agents auto-hébergés (OpenClaw, Hermes Agent) sur votre machine ; agents cloud (Manus, Perplexity Computer) chez l'éditeur ; plateformes d'équipe (Dust) pour brancher des agents sur les données d'entreprise.
- A2 — OpenClaw ~392 900 étoiles GitHub, Hermes Agent ~256 500, Paperclip ~106 500 ; aucun des trois n'a de fiche G2 ou Capterra.
- A3 — Un logiciel « gratuit » coûte de 6 $ à plus de 200 $ par mois selon le modèle branché ; OpenClaw : hébergement 4-25 $/mois + API 6-13 $ en usage léger, 100-500 $+ en usage lourd ; Hermes : VPS 4-25 $ + API 2-60 $.
- A4 — Perplexity Computer : Max 200 $/mois (167 $ annuel), 10 000 crédits = 33 à 100 tâches complexes (100-300 crédits par tâche), crédits non reportés ; 15/20.
- A5 — Dust : Free 500 crédits une seule fois ; Pro 30 $/siège (24 $ annuel, 8 000 crédits) ; Max 150 $ (40 000 crédits) ; ancien forfait 29 € illimité remplacé mi-2026 ; 4,6/5 G2 (87 avis) ; 15/20.
- A6 — Manus : 4,3/5 G2 (55+ avis) contre 1,2/5 Trustpilot (209+ avis) ; gratuit 300 crédits/jour ; Pro dès 20 $ (4 000 crédits) ; 500 à 900 crédits pour une tâche complexe sans estimation, crédits consommés sur tâches échouées ; rachat Meta annoncé le 29 décembre 2025, bloqué par la Chine selon la plupart des sources ; 13/20.
- A7 — OpenClaw (12/20) : CVE-2026-25253 (exécution de code en un clic, CVSS 8,8 à 9,1, corrigée en 2026.1.29) ; 341 skills malveillantes sur 2 857 auditées (Koi Security), ~900 selon Bitdefender ; outils exécutés sur la machine hôte tant que le bac à sable n'est pas configuré ; Hermes Agent (13/20) : CVE-2026-9353 sur son scanner de skills.
- A8 — Paperclip (pépite, 12/20) : orchestrateur open source (MIT, ~106 500 étoiles), rôles, objectifs, budgets ; pilote OpenClaw, Hermes, Claude Code, Codex, Gemini CLI ; alertes et pauses de budget ; limites : connecteurs de chat expérimentaux, télémétrie par défaut, budget dépassable avant l'arrêt ; Node 24 + PostgreSQL embarquée.
- A9 — Profils : solopreneur non technique → Manus (gratuit) ; technique → OpenClaw ou Hermes Agent ; équipe 5-100 → Dust ; budget zéro → Hermes Agent, OpenClaw ; plusieurs agents à superviser → Paperclip ; déjà sur OpenClaw → Hermes (`hermes import-agent openclaw`, d'abord avec `--dry-run`).
- A10 — Scores /20 : Perplexity Computer 15, Dust 15, Manus 13, Hermes Agent 13, OpenClaw 12, Paperclip 12.

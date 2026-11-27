# Reprise du reel « Créer des carrousels automatiquement » (voix bloquée par le quota du jour)
Quota Gemini TTS (100 requêtes/jour/modèle) atteint le 27/11/2026. 12 phrases sur 17 sont en cache (`audio/voice-raw/`, dont `k1` copiée du reel Tri Watch Later). Restent à générer : m1, m2, m3, e1, e2 (5 appels).
Relancer : `python3 -I tts.py <dossier_de_travail>` (le cache évite les 12 autres appels ; `audio/voice-report.json` actuel est une ESTIMATION temporaire, il sera réécrit), puis `plan.py` → `events.cjs` → `qa.cjs` → `synth.cjs` → `render.cjs` → `mix.py`.
Scènes vérifiées à l'image (7). `tempo` 0,88 ajouté sur s3.

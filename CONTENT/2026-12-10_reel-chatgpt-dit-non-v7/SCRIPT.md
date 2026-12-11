# Reel n°15 v7 — « ChatGPT te dit toujours oui ? » (tutoriel, plan large)
Source des faits : ../2026-11-30_reel-chatgpt-dit-non/SCRIPT.md (chemin des réglages vérifié sur help.openai.com ; correction OpenAI du 29/10/2026 ; préférences du profil Claude). Exemples de conversation = « Exemple » ; écrans des réglages = « Interface simplifiée » ; les 4 lignes = notre proposition.
Chaîne : `python3 -I tts.py /tmp/v7-15/work` → `plan.py /tmp/v7-15/work` → `node layers.cjs .` → `assemble.cjs` → `events.cjs` → `qa.cjs` → `synth.cjs /tmp/v7-15/work` → `render.cjs` (flock) → `mix.py --sans-nappe --sfx 0.3` (mix-v8, anti-clic).
Format : cartes pleine hauteur (y 450→1450), titre par idée, souris + frappe dans les champs (réglages ChatGPT, préférences Claude), sans « Reflex IA » en scène, fond pleine page à ronds flous, caméra fixe, voix Zubenelgenubi en une prise sans tempo.
Fin : « Retrouve le détail de tout ça en commentant « règle », et je te l'envoie » → mot tapé, carte « Les 4 lignes à copier ».
Réglage à garder : `force_end.s6 = 29.97` (sinon « Même question » se colle à la phrase s6). Ne pas relancer tts.py sans lui.
Durée 41,3 s (avant ralentissement ×1,25) · −14,0 LUFS · 0 image figée · aucune chute brutale · qa.cjs vert.
Limites : standard.cjs signale 0 % de captures réelles (interfaces reconstituées, vrais sites inaccessibles par le proxy) ; la reconnaissance entend « règles » (homophone) pour le mot-clé ; mot-clé « règle » choisi par moi (la source n'en avait pas).

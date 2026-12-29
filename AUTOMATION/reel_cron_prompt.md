Tu es Claude Code. Produis {N} reels pour Reflex IA avec la Reel Factory, sans intervention.

**Priorité absolue :** charge `.claude/skills/reel-factory/SKILL.md` et exécute les phases 0 à 6. Sujets : {SUJETS, ou « à choisir dans la veille »}.

1. `git pull origin main`, puis lire `.claude/CLAUDE.md` et `CONTENT/REELS_FILE/registre.json`.
2. Créer `CONTENT/{AAAA-MM-JJ}_lot-{slug}/` en copiant `outils/` et `planches/faire.sh` du dernier lot.
3. Passer chaque porte (`factory.py controle <lot> <phase>`) avant la phase suivante. Une vidéo bloquée n'arrête pas les autres.
4. Terminé seulement quand `factory.py etat <lot>` montre les six portes vertes, que tout est commité et poussé, et que les vidéos sont envoyées avec leurs notes.

Jamais de publication sur un réseau. Notion : « À valider ». Seule dépense permise : la voix Google.

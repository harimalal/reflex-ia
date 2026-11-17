#!/usr/bin/env python3
"""Génère les slides d'un carrousel avec l'API Google (Nano Banana), à la place d'ElevenLabs.
Usage : GOOGLE_API_KEY=… python3 -I scripts/carousel-generate-google.py <prompts.json> <dossier_brut> [modèle] [slides…]
  prompts.json : {"s01": "<prompt>", "s02": "<prompt>", …} ; sortie : <dossier_brut>/sNN.png (928×1152, 4:5, 1K).
  modèle : gemini-nano-banana-2.1 (défaut, ≈ 0,04 € l'image), gemini-3-pro-image (Nano Banana Pro, ≈ 0,13 €), gemini-2.5-flash-image.
Puis : python3 -I scripts/carousel-compose.py <dossier_brut> <dossier_carrousel-ia> <plan-logos.json> (le script lit la largeur réelle des images).
La clé est lue dans l'environnement, jamais écrite dans un fichier."""
import os, sys, json, base64, urllib.request, urllib.error, concurrent.futures as cf
if len(sys.argv) < 3: sys.exit(__doc__)
prompts = json.load(open(sys.argv[1], encoding="utf-8")); out = sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "gemini-nano-banana-2.1"
keys = sys.argv[4:] or sorted(prompts); os.makedirs(out, exist_ok=True)
def run(k):
    body = {"contents": [{"parts": [{"text": prompts[k]}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "4:5", "imageSize": "1K"}}}
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": os.environ["GOOGLE_API_KEY"]})
    try: r = json.load(urllib.request.urlopen(req, timeout=240))
    except urllib.error.HTTPError as e: return k, f"HTTP {e.code} {e.read().decode()[:200]}", {}
    except Exception as e: return k, f"ERR {e}", {}
    for c in r.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            d = p.get("inlineData") or p.get("inline_data")
            if d: open(f"{out}/{k}.png", "wb").write(base64.b64decode(d["data"])); return k, "ok", r.get("usageMetadata", {})
    return k, "aucune image", r.get("usageMetadata", {})
tot = {"entrée": 0, "image": 0, "réflexion": 0}
with cf.ThreadPoolExecutor(4) as ex:
    for k, st, um in ex.map(run, keys):
        print(k, st); tot["entrée"] += um.get("promptTokenCount", 0); tot["réflexion"] += um.get("thoughtsTokenCount", 0)
        tot["image"] += sum(d["tokenCount"] for d in um.get("candidatesTokensDetails", []) if d["modality"] == "IMAGE")
print("tokens", tot, "(un mauvais rendu se refait avec la seule slide concernée)")

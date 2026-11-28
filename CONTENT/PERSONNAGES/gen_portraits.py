"""Portraits des 5 personnages en 3 styles (Gemini image, clé GOOGLE_API_KEY jamais affichée).
Pour chaque personnage : la version 3D d'abord, puis 2D et réaliste avec la 3D en image de référence (même visage, même tenue).
Usage : python3 -I gen_portraits.py   -> portraits/<nom>-<style>.png ; journal portraits/gen-log.json"""
import base64, json, os, subprocess, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'portraits'); TMP = '/tmp/w11'
KEY = os.environ['GOOGLE_API_KEY']; MODEL = 'gemini-3-pro-image'
P = json.load(open(os.path.join(HERE, 'prompts.json')))
REF = "Same character as in the reference image: keep exactly the same face, skin tone, hairstyle, facial hair, glasses, earrings and clothing. Only the rendering style changes. "
log = []
def call(name, prompt, ref=None):
    parts = [{'text': prompt}]
    if ref: parts.append({'inline_data': {'mime_type': 'image/png', 'data': base64.b64encode(open(ref, 'rb').read()).decode()}})
    body = {'contents': [{'parts': parts}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '9:16'}}}
    rq, rs = f'{TMP}/{name}.req.json', f'{TMP}/{name}.resp.json'; json.dump(body, open(rq, 'w'))
    for a in range(4):
        subprocess.run(['curl', '-sS', '--max-time', '180', '-X', 'POST', '-H', 'x-goog-api-key: ' + KEY, '-H', 'Content-Type: application/json', '--data', '@' + rq,
                        f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', '-o', rs], check=True, capture_output=True)
        d = json.load(open(rs))
        if 'error' in d:
            print(name, 'erreur', d['error'].get('code'), d['error'].get('message', '')[:120], flush=True); time.sleep(15 * (a + 1)); continue
        for c in d.get('candidates', []):
            for p in c.get('content', {}).get('parts', []):
                if 'inlineData' in p or 'inline_data' in p:
                    b = (p.get('inlineData') or p.get('inline_data'))['data']; f = os.path.join(OUT, name + '.png'); open(f, 'wb').write(base64.b64decode(b))
                    log.append({'nom': name, 'modele': MODEL, 'reference': os.path.basename(ref) if ref else None, 'usage': d.get('usageMetadata')}); print(name, 'ok', flush=True); return f
        print(name, 'pas d\'image', json.dumps(d)[:200], flush=True); time.sleep(5)
    return None
for n in ['malik', 'awa', 'ousmane', 'naya', 'kofi']:
    base = os.path.join(OUT, f'{n}-3d.png')
    if not os.path.exists(base): base = call(f'{n}-3d', P[f'{n}-3d'])
    for s in ['2d', 'real']:
        if not os.path.exists(os.path.join(OUT, f'{n}-{s}.png')): call(f'{n}-{s}', REF + P[f'{n}-{s}'], base)
json.dump(log, open(os.path.join(OUT, 'gen-log.json'), 'w'), indent=1)

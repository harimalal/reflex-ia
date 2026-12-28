"""Scènes des couvertures, sans texte. python3 -I couvertures/generer.py 60 61 [--refaire] ; prompts dans prompts.json.
Clé lue dans GOOGLE_API_KEY, jamais affichée. Plafond d'images : CAP."""
import base64, json, os, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
D = os.path.dirname(os.path.abspath(__file__)); MODEL = 'gemini-3.1-flash-lite-image'; CAP = 24; CNT = D + '/compteur.txt'
P = json.load(open(D + '/prompts.json')); n = int(open(CNT).read()) if os.path.exists(CNT) else 0
K = [a for a in sys.argv[1:] if not a.startswith('--')]; K = [k for k in K if '--refaire' in sys.argv or not os.path.exists(f'{D}/scene-{k}.png')]
if n + len(K) > CAP: sys.exit('plafond atteint')
def un(k):
    b = {'contents': [{'parts': [{'text': P[k]}]}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '9:16'}}}
    q = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(b).encode(), headers={'x-goog-api-key': os.environ['GOOGLE_API_KEY'], 'Content-Type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(q, timeout=100))
    except urllib.error.HTTPError as e: return k, 'API %d' % e.code
    im = [p for p in d['candidates'][0]['content']['parts'] if 'inlineData' in p]
    if not im: return k, 'aucune image'
    open(f'{D}/scene-{k}.png', 'wb').write(base64.b64decode(im[0]['inlineData']['data'])); return k, 'ok'
with ThreadPoolExecutor(3) as x: R = list(x.map(un, K))
open(CNT, 'w').write(str(n + len(K))); print(R, n + len(K), '/', CAP)

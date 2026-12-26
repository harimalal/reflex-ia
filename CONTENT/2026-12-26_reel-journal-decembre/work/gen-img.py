"""n°39 : découpes photo pour le journal. gemini-3.1-flash-lite-image, plafond du brief : 12 images (étape 1 : 8 au plus).
Usage : python3 -I gen-img.py <cle> ... ; clé API lue dans GOOGLE_API_KEY, jamais affichée."""
import base64, json, os, sys, time, urllib.request, urllib.error
HERE = os.path.dirname(os.path.abspath(__file__)); IMG = HERE + '/img'; os.makedirs(IMG, exist_ok=True)
MODEL = 'gemini-3.1-flash-lite-image'; CAP = 8; CNT = IMG + '/compteur.txt'
STYLE = ("1950s magazine advertising studio photograph, crisp focus, strong directional light from the upper left, rich contrast and clear tonal modelling, "
         "the subject completely isolated on a perfectly flat uniform saturated chroma green background (#00B140), no cast shadow on the background, no gradient, "
         "whole subject inside the frame with margins, absolutely no text, no letters, no numbers, no logo, no watermark, no face. Subject: ")
P = {
 'machine': ("a vintage 1950s portable typewriter seen from the front and slightly from above, light grey body, black round keys that are completely blank, a blank white sheet of paper rolled in the carriage", '4:3'),
 'mains': ("two separate adult hands seen from above in typing position, fingers curved and pointing up toward the top of the image, left hand on the left half, right hand on the right half, wide empty gap between them, white shirt cuffs and dark jacket sleeves cut off at the bottom edge", '4:3'),
 'ciseaux': ("a single pair of large vintage steel tailor scissors with black handles, blades open in a V, pointing straight up, seen flat from directly above", '3:4'),
 'doigt': ("one adult hand with only the index finger extended pointing straight down, pressing gesture, other fingers folded, white shirt cuff and dark jacket sleeve coming from the top edge of the image", '3:4'),
 'tasse': ("two adult hands relaxed around a steaming-free white coffee cup, cup held in the centre, seen from the front, white shirt cuffs and dark jacket sleeves cut off at the bottom corners", '4:3'),
 'geste': ("one adult hand and forearm in an expressive talking gesture, open palm facing up with fingers spread as if explaining something, forearm coming from the bottom edge of the image, white shirt cuff and dark jacket sleeve", '3:4'),
}
n = int(open(CNT).read()) if os.path.exists(CNT) else 0
for k in [a for a in sys.argv[1:] if not a.startswith('--')]:
    out = f'{IMG}/{k}.png'
    if os.path.exists(out) and '--refaire' not in sys.argv: print(k, 'deja fait'); continue
    if n >= CAP: sys.exit('plafond atteint')
    txt, ar = P[k]
    body = {'contents': [{'parts': [{'text': STYLE + txt}]}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': ar}}}
    q = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent', data=json.dumps(body).encode(),
                               headers={'x-goog-api-key': os.environ['GOOGLE_API_KEY'], 'Content-Type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(q, timeout=180))
    except urllib.error.HTTPError as e: sys.exit('API %d %s' % (e.code, e.read()[:300]))
    n += 1; open(CNT, 'w').write(str(n)); u = d.get('usageMetadata', {})
    open(IMG + '/appels.log', 'a').write('%s %s %s %s\n' % (time.strftime('%F %T'), MODEL, k, json.dumps(u)))
    im = [p for p in d['candidates'][0]['content']['parts'] if 'inlineData' in p]
    if not im: print(k, 'aucune image'); continue
    open(out, 'wb').write(base64.b64decode(im[0]['inlineData']['data'])); print(k, 'ok', n, '/', CAP)

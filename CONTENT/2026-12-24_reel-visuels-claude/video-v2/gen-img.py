"""n°33 v2 version B : une illustration par visuel, modèle image le moins cher de la clé Google (gemini-3.1-flash-lite-image,
≈ 0,0336 $ l'image 1K selon les tarifs publics relevés le 24/12/2026). Plafond strict : 16 images au total (compteur img/compteur.txt).
Usage : python3 -I gen-img.py <cle> [<cle> ...]   (clé déjà générée = ignorée, sauf --refaire)
Clé API : GOOGLE_API_KEY (jamais affichée). Seul le texte du prompt est envoyé."""
import base64, json, os, sys, time, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__)); IMG = HERE + '/img'; os.makedirs(IMG, exist_ok=True)
MODEL = 'gemini-3.1-flash-lite-image'; CAP = 16; CNT = IMG + '/compteur.txt'
STYLE = ("Premium 3D render, soft diffused studio lighting, matte clay and frosted glass materials, pastel palette "
         "(coral orange, lavender, soft sky blue, mint green, butter yellow, off-white), seamless very light warm off-white background, "
         "soft contact shadows, centered composition with generous margins, three-quarter view, crisp edges, minimal and elegant, "
         "absolutely no text, no letters, no numbers, no logos, no watermark. Subject: ")
P = {
 'roadmap': "a winding 3D road path climbing upward through four rounded milestone platforms, the last one holding a small coral flag",
 'organigramme': "a 3D flowchart made of rounded clay blocks connected by thin tubes with arrow tips, one diamond-shaped decision block that splits into two paths",
 'matrice': "a 3x3 grid of square clay tiles of different heights like a 3D comparison chart, one coral tile raised highest with a small white check mark sphere",
 'frise': "a diagonal 3D timeline rail rising from bottom left to top right with five round markers along it, the fourth marker larger and coral",
 'entonnoir': "a 3D frosted glass funnel with four stacked colored layers, many small spheres entering at the wide top and only two coming out at the narrow bottom",
 'iceberg': "a cross-section of an iceberg floating in calm pastel water, a small white tip above the waterline and a huge translucent blue mass below",
 'cycle': "five rounded clay nodes placed on a circular loop track with curved arrows between them, forming a continuous cycle",
 'arbre': "a 3D hierarchy tree diagram: one top rounded block connected by tubes to three blocks, each connected to two smaller blocks below",
 'mentale': "a central coral sphere with six smooth curved branches reaching out to smaller pastel spheres, like a mind map in 3D",
 'infographie': "floating rounded 3D dashboard tiles: a small bar chart, a donut ring chart, a star and an upward arrow, arranged neatly",
 'modele': "a 3D board divided into nine rectangular compartments of different sizes, each holding one small object: a gear, a heart, a group of figures, coins, a truck, a lightbulb, a handshake, a box, a megaphone",
 'avantapres': "a split composition: on the left a messy grey pile of tangled papers and sticky notes, on the right a neat organized stack of pastel folders with a small mint check badge, a soft arrow between them",
}
n = int(open(CNT).read()) if os.path.exists(CNT) else 0
for k in [a for a in sys.argv[1:] if not a.startswith('--')]:
    out = '%s/%s.png' % (IMG, k)
    if os.path.exists(out) and '--refaire' not in sys.argv: print(k, 'déjà fait'); continue
    if n >= CAP: sys.exit('plafond de %d images atteint : arrêt' % CAP)
    body = {'contents': [{'parts': [{'text': STYLE + P[k]}]}], 'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '3:4'}}}
    q = urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent' % MODEL, data=json.dumps(body).encode(),
                               headers={'x-goog-api-key': os.environ['GOOGLE_API_KEY'], 'Content-Type': 'application/json'})
    try: d = json.load(urllib.request.urlopen(q, timeout=180))
    except urllib.error.HTTPError as e: sys.exit('API %d %s' % (e.code, e.read()[:300]))
    n += 1; open(CNT, 'w').write(str(n))
    parts = d['candidates'][0]['content']['parts']; im = [p for p in parts if 'inlineData' in p]
    u = d.get('usageMetadata', {})
    open(IMG + '/appels.log', 'a').write('%s %s %s tokens=%s\n' % (time.strftime('%H:%M:%S'), MODEL, k, json.dumps(u)))
    if not im: print(k, 'aucune image renvoyée', [p.get('text', '')[:80] for p in parts]); continue
    open(out, 'wb').write(base64.b64decode(im[0]['inlineData']['data'])); print(k, 'ok', n, '/', CAP, u.get('candidatesTokenCount'))

"""Matières générées (Google, ≈ 0,034 $ l'image), sans texte. python3 gen.py : saute celles qui existent. Clé jamais affichée."""
import base64,json,os,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
C=" Vertical 9:16 frame. The subject sits in the UPPER-MIDDLE of the frame, centred, filling about 75% of the width, between 24% and 60% of the height. Everything above and the whole bottom 38% is empty plain background. Very pale, matte, luminous background, soft daylight, no vignette, no saturated backdrop. Absolutely no text, letters, numbers, logos, watermark or people."
P={'peint':"Painterly 3D illustration, premium animated-film look: an open vintage letterbox overflowing with dozens of paper envelopes pouring out like a wave, visible gouache brush strokes on every surface, chunky rounded volumes, hand-painted texture, warm coral, cream and soft teal palette on an off-white painted background."+C,
'lisse':"High-end 3D product render: one large chunky magnifying glass standing at a slight angle, thick rounded cobalt-blue rim and handle in smooth satin plastic, real clear glass lens with subtle refraction, soft contact shadow, on a very pale warm-white seamless background, minimalist, crisp studio lighting."+C,
'pate':"Stop-motion clay photograph: a cute chunky brain modelled in pink plasticine, with several tiny clay drawers open in it, little clay sheets of paper and small clay cards sticking out of the drawers in yellow, blue and green, visible fingerprints and thumb marks in the clay, handmade irregular shapes, macro photography, shallow depth, pale cream paper background."+C,
'collage':"Modern editorial cut-out collage: a black and white halftone photograph of a vintage studio microphone, roughly cut with scissors with a thick white paper border, layered on torn pieces of coloured paper (coral, mustard, pale blue) and strips of masking tape, bold concentric hand-cut paper sound waves around it, real paper shadows, on a very pale off-white paper background."+C}
def f(n):
    d=f'img/{n}.png'
    if os.path.exists(d): return n,'déjà là'
    b={'contents':[{'parts':[{'text':P[n]}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'9:16'}}}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-image:generateContent',data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try: r=json.load(urllib.request.urlopen(q,timeout=100))
    except urllib.error.HTTPError as e: return n,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im: return n,'aucune image'
    open(d,'wb').write(base64.b64decode(im[0]['inlineData']['data'])); return n,'ok'
with ThreadPoolExecutor(4) as e: print(*e.map(f,P))

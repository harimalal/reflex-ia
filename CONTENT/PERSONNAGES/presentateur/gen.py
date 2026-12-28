"""Présentateur Reflex IA : un même homme, plusieurs styles. python3 -I gen.py [cle…] ; clé GOOGLE_API_KEY jamais affichée. ≈ 0,034 $ l'image."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
BASE=("Character design, bust portrait from the waist up, facing the viewer, mid-sentence with a friendly slightly open mouth, one hand raised as if explaining. "
"A Malagasy man from Madagascar, about 38 years old, dark brown skin, soft Afro-Austronesian features (gently almond-shaped dark eyes, rounded cheekbones, medium nose), short black wavy-curly hair, clean shaven, warm confident smile. "
"He wears thin RIMLESS glasses: two clear lenses with no frame around them, only a tiny metal bridge and thin temples. "
"He wears a plain solid {c} polo shirt, one single colour, no stripes, no bands, no other logo; on the left chest a very small embroidered word 'Millésime' in elegant italic handwritten signature lettering, stitched in {f} thread. "
"Completely plain flat {bg} background, nothing else in the picture, no other text. An original character, not a real person. STYLE: ")
S={'1-vecteur':("deep emerald green","gold","pale cream","modern flat vector illustration, clean geometric shapes, two-tone shading, no outlines, editorial app illustration"),
'2-bd':("burgundy red","gold","pale blue","modern Franco-Belgian comic book drawing, confident black ink outlines, flat bright colours, light cel shading"),
'3-3d':("navy blue","gold","pale yellow","high quality stylised 3D animated feature film character, slightly big head, soft skin, soft studio light"),
'4-pate':("mustard yellow","black","pale teal","handmade stop-motion clay puppet, visible fingerprints in the clay, miniature studio lighting"),
'5-autocollant':("white","black","coral orange","cute simplified sticker mascot, big head and small body, thick white die-cut outline around the figure, very few details, bold simple shapes readable at small size")}
def go(k):
    c,f,bg,st=S[k];b={'contents':[{'parts':[{'text':BASE.format(c=c,f=f,bg=bg)+st}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:d=json.load(urllib.request.urlopen(q,timeout=100))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in d['candidates'][0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(5) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

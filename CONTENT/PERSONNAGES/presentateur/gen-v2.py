"""Présentateur Reflex IA : un même homme, 10 variantes (a = consignes de Hari, b = libres). python3 -I gen.py [cle…] ; clé GOOGLE_API_KEY jamais affichée. ≈ 0,034 $ l'image."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
BASE=("Character design of an ADULT man, bust portrait from the waist up, facing the viewer, talking, friendly slightly open mouth, one hand raised as if explaining, realistic adult proportions (normal head size, defined jaw, strong neck, broad shoulders), clearly about 40 years old, not a child, not chibi. "
"A Malagasy man from Madagascar, dark brown skin, soft Afro-Austronesian features (gently almond-shaped dark eyes, high cheekbones), clean shaven, warm confident smile. "
"HAIR: {h}. GLASSES: thin RIMLESS glasses with clearly RECTANGULAR wide lenses, straight edges, sharp corners, no frame around the lenses, only a tiny gold metal bridge and thin temples. "
"CLOTHES: a plain solid {c} polo shirt, boxy square structured fit, crisp flat collar, straight square shoulders, one single colour, no stripes; on the left chest a small embroidered word 'Millésime' in elegant italic handwritten signature lettering in {f} thread. "
"Completely plain flat {bg} background, no other text anywhere. An original character, not a real person. STYLE: ")
W="very short buzz cut with 360 waves: hair cropped close to the skull with a neat concentric wave pattern visible, sharp clean hairline line-up"
def K(c):return "a "+c+" baseball cap worn facing forward, on the front a plain solid badge patch of one single colour with a thin gold embroidered outline, inside it the words 'REFLEX IA' embroidered in gold capital letters in a large size, wide rectangular patch, two words only: REFLEX then IA, no hyphen; very short hair visible at the temples"
A="clean modern sticker illustration, bold even black outlines, flat colours with simple light shading, thick white die-cut outline around the figure, readable at small size"
S={'a1':(W,"white","black","coral orange",A),
'a2':(W,"royal blue","gold","warm yellow",A+", slightly three-quarter pose, both hands open"),
'a3':(K("black"),"black","gold","soft mint green",A),
'a4':(K("deep burgundy"),"cream","gold","sky blue",A+", pointing upward with one finger"),
'a5':(K("forest green"),"forest green","gold","light lilac",A+", arms crossed, thinner outlines and a little more facial detail"),
'b1':(W,"terracotta","gold","deep teal","two-colour risograph print illustration, visible grain and halftone dots, slight misregistration, limited palette, no outlines"),
'b2':(W,"black","gold","pale pink","mature Japanese seinen anime character, fine line art, sharp cel shading, cinematic rim light"),
'b3':(K("navy blue"),"mustard yellow","black","off white","extreme geometric flat design: body and face built only from simple rectangles, circles and triangles, bold Bauhaus poster look, no outlines"),
'b4':(W,"olive green","gold","warm sand","elegant New Yorker style editorial ink drawing, loose expressive brush lines, sparse watercolour washes"),
'b5':(K("black"),"bright red","gold","electric blue","energetic street-art cartoon, thick dynamic marker lines, exaggerated expressive hand gesture towards the viewer, foreshortening, spray paint texture shading")}
def go(k):
    h,c,f,bg,st=S[k];b={'contents':[{'parts':[{'text':BASE.format(h=h,c=c,f=f,bg=bg)+st}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:d=json.load(urllib.request.urlopen(q,timeout=100))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in d['candidates'][0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v2/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(5) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

"""Présentateur Reflex IA : un même homme, 8 modèles « bidouilleur » (demande du 28/12/2026). python3 -I gen.py [cle…] ; clé GOOGLE_API_KEY jamais affichée. ≈ 0,034 $ l'image."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
BASE=("Character design of an ADULT man, bust portrait from the waist up, realistic adult proportions, defined jaw, about 40 years old, not a child, not chibi. "
"A Malagasy man from Madagascar, dark brown skin, soft Afro-Austronesian features (gently almond-shaped dark eyes, high cheekbones). "
"HAIR: straight sleek black hair, {h}, sides cut very short in a clean low fade. No hat, no cap. BEARD: five-day stubble with a sharply traced clean outline along cheeks and jaw. "
"GLASSES: thin RIMLESS glasses with rectangular wide lenses, no frame around the lenses. "
"CLOTHES: a plain solid {c} polo shirt, boxy square fit, crisp collar, one colour; on the left chest a small neat embroidered logo reading 'REFLEX IA' in {f} thread, two words, capital letters. "
"ATTITUDE: clever inventive tinkerer who bends tools to his will, confident, calm, slightly mischievous half smile, charismatic, NOT a cliche: no hood, no mask, no green code, no dark room. {p}. "
"Completely plain flat {bg} background, no other text anywhere. An original character, not a real person. STYLE: ")
S={'c1':("swept back","black","gold","acid yellow","he holds a small custom mechanical keyboard under one arm, a cable hanging from it","bold contemporary graphic novel, heavy black shadows shapes, only three flat colours plus skin, striking high contrast"),
'c2':("textured fringe falling to one side","off-white","black","vermilion red","chin slightly down, looking over his glasses straight at the viewer, one eyebrow raised","modern vinyl album cover illustration, large flat shapes, long hard shadow, no outlines"),
'c3':("combed to one side","cobalt blue","white","pale lilac","he balances a tiny open robot gadget on his fingertip, small screwdriver in the other hand","clean European ligne claire comic, thin even ink line, flat subtle colours, many precise details on hands and gadget"),
'c4':("swept back","forest green","gold","warm peach","he pulls a glowing thread between his two hands as if reprogramming the air","painterly digital animation film concept art with visible square brush strokes, coloured light on the face"),
'c5':("short with a messy top","burgundy","gold","light grey","leaning forward, forearm resting on the bottom edge of the picture, pointing at the viewer with a pencil","bold linocut print, carved white highlights lines, two inks, strong texture"),
'c6':("side parting","mustard yellow","black","deep violet","arms crossed, head tilted, wry smile","sharp low-poly faceted illustration, angular planes of colour, crisp edges"),
'c7':("swept back","terracotta orange","white","mint green","headphones around his neck, one hand adjusting his glasses","clean sticker illustration, bold even black outlines, flat colours, simple light shading, thick white die-cut outline, readable at small size"),
'c8':("textured fringe","navy blue","gold","hot pink","snapping his fingers with a small spark","dynamic animated series look with offset colour print dots, chromatic misregistration, energetic angular line work")}
def go(k):
    h,c,f,bg,p,st=S[k];b={'contents':[{'parts':[{'text':BASE.format(p=p,h=h,c=c,f=f,bg=bg)+st}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:d=json.load(urllib.request.urlopen(q,timeout=100))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in d['candidates'][0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v3/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(8) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

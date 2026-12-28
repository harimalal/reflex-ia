"""Présentateur dessiné d'après les photos fournies par Hari (non versionnées). REFS=<dossier r1..r3.jpg> python3 -I gen-v4.py [cle…]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M=os.environ.get('MODELE','gemini-3.1-flash-lite-image');R=os.environ['REFS']
BASE=("The three photos show the same man. Draw him as an ILLUSTRATED character, clearly a drawing and not a photo. Keep him recognisable: same oval face and full cheeks, same dark brown skin, same very short black hair greying at the temples and on top with the same hairline, same eyebrows, dark eyes, broad nose and full lips, faint short stubble, same solid build and age (mid forties). No glasses, no hat. "
"He is seen from the chest up, facing the viewer, talking to camera with a slightly open mouth and an engaging look, {p}. In front of him, lower {m}, a black studio podcast microphone on a black articulated boom arm coming from the {m} edge, never hiding his mouth or his badge. "
"He wears a plain {c} polo shirt, one single colour, with on his chest a small white rectangular embroidered patch reading 'millésime' in lowercase golden serif letters. "
"Completely plain flat {bg} background, no office, no other text. STYLE: ")
S={'d1':("navy blue","warm orange","left","one hand open in explanation","clean sticker illustration, bold even black outlines, flat colours with simple light shading, thick white die-cut outline around the figure, readable at small size"),
'd2':("mint green","hot pink","left","one finger raised","dynamic modern animated series look, energetic angular ink lines, cel shading, light halftone colour dots"),
'd3':("sky blue","cream","left","both hands open","clean European ligne claire comic, thin even ink line, flat subtle colours, precise details"),
'd4':("burgundy","mustard yellow","left","arms resting, leaning slightly forward","large flat vector shapes like a modern vinyl album cover, no outlines, long hard shadow"),
'd5':("white","deep teal","left","one hand open in explanation","strongly stylised cartoon 3D toy-like character, clearly not realistic: enlarged round head, big simplified eyes, chunky rounded shapes, smooth matte plastic skin, soft studio light"),
'd6':("black","acid yellow","right","calm confident half smile","contemporary graphic novel, bold black shadow shapes, only a few flat colours, striking contrast")}
IMG=[{'inlineData':{'mimeType':'image/jpeg','data':base64.b64encode(open(f'{R}/r{i}.jpg','rb').read()).decode()}} for i in (1,2,3)]
def go(k):
    c,bg,m,p,st=S[k];b={'contents':[{'parts':IMG+[{'text':BASE.format(c=c,bg=bg,m=m,p=p)+st}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps(b).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:d=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in d.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v4/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(6) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

"""10 variantes pose + micro + col, lèvres éclaircies. python3 gen-v10.py [01 02 …]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Redraw this same illustrated man in exactly the same style (bold black outlines, flat colours, thick white sticker outline, plain flat orange background). Same face, short black hair, trimmed beard, age 40, same skin tone, same polo collar shape with black stitching, solid navy blue polo, no logo, no text, no jewellery. "
"LIPS: much lighter and natural, soft warm rosy brown, with only a thin soft brown line, never black or dark; mouth slightly open as if talking. "
"NEW POSE: {p}. NEW MICROPHONE: {m}. The microphone never hides the mouth. Keep the viewer's right side of the upper chest (where a logo would go) free of hands and microphone. Anatomically correct hands with five fingers.")
S={'01':("index finger raised next to the face on the viewer's left, explaining","black dynamic podcast mic on an articulated boom arm coming from the right edge, low"),
'02':("arms crossed low on the stomach, confident, slight smile","black studio boom mic coming from the left edge"),
'03':("both palms open and spread low at each side, enthusiastic","a short black desk stand microphone at the bottom centre, low"),
'04':("one hand on his chin, thinking, head slightly tilted","a vintage silver broadcast microphone on a round desk base, bottom left"),
'05':("thumbs up with one hand low on the viewer's left, big smile","a small black lavalier clip microphone on the collar, no boom arm"),
'06':("pointing his index finger straight at the viewer, foreshortened, low on the viewer's left","a slim black headset microphone from one ear to beside the mouth, not covering it, no boom arm"),
'07':("pointing up and to the upper left corner with one hand, looking at the viewer","he holds a black handheld interview microphone in his other hand, low on the left"),
'08':("leaning forward, forearms resting at the bottom, fingers interlaced","a large side-address condenser microphone with a round pop filter, coming from the left"),
'09':("holding up a smartphone with its back to the viewer, low on the viewer's left, the other hand relaxed","a black boom mic coming from the top right corner, hanging beside the head"),
'10':("counting on his fingers, both hands low in front of the chest left of centre","a retro ribbon microphone on a small desk stand, bottom left")}
def go(k):
    base='j0' if int(k)%2 else 'j2'
    im={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(f'{ICI}/v9/{base}-base.png','rb').read()).decode()}}
    p,m=S[k];q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[im,{'text':T.format(p=p,m=m)}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    except Exception as e:return k,type(e).__name__
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v10/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(5) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r,flush=True)

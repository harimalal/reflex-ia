"""Poses aux bras musclés : d'abord la base, puis chaque pose à partir de la base. python3 gen-muscle.py base | poses [cle…]. Clé jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
GARDE=("Edit this illustration. Keep absolutely everything identical and pixel-aligned: face, head size and position, hair, beard, neck, collar, microphone, colours, bold black outlines, white sticker border, plain orange background, framing and scale. ")
BRAS=("His arms are lean and toned, masculine but NOT bulky and NOT swollen: the same slim volume as a normal fit man, only slightly firmer than in this picture, with one or two thin drawn lines that suggest the muscle definition. Flat clean drawing, no rounded bulging biceps, no big shoulders. Hands masculine and well drawn, normal size, fingers not thick. ")
S={'repos':GARDE+"Change ONLY the arms and shoulders: "+BRAS+"Same shoulder width as in this picture. Both arms hang down along his sides, hands out of view.",
'mi':"the arm on the right side of the picture: forearm half raised in front of the belly, hand relaxed and half open, on the way up.",
'index':"the arm on the right side of the picture is bent, hand raised beside his shoulder, index finger pointing straight up.",
'paume':"the arm on the right side of the picture is bent, open hand palm up at chest height, held slightly out to the side, explaining.",
'deux':"the arm on the right side of the picture is bent, hand raised beside his shoulder showing two fingers (index and middle), palm facing the viewer.",
'pouce':"the arm on the right side of the picture is bent, hand at chest height giving a firm thumbs up, slightly out to the side.",
'mains':"both arms bent, both open hands palms up in front of the chest, close to the body and well inside the frame, explaining; wide empty margin on both sides; the microphone stays in front.",
'jointes':"both arms bent with elbows out to the sides, both hands clasped together with fingers interlaced in front of the middle of the chest, calm and confident, hands below the collar."}
def go(k):
    src=ICI+('/test/p/corps.png' if k=='repos' else '/test/muscle/repos.png')
    texte=S[k] if k=='repos' else GARDE+"Change ONLY the arm pose, keeping exactly the same lean toned arms, same thickness, same broad hands and same torso as in this picture. The arm stays naturally attached: shoulder, short sleeve, elbow, forearm, hand, in one continuous drawing, five fingers, correct anatomy. New pose: "+S[k]
    d={'contents':[{'parts':[{'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(src,'rb').read()).decode()}},{'text':texte}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps(d).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/test/muscle/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
cles=sys.argv[1:] or ['repos']
with ThreadPoolExecutor(4) as e:
    for r in e.map(go,cles):print(*r,flush=True)

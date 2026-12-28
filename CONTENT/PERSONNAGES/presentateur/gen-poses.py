"""Poses complètes, bras attachés au corps, à partir de test/p/corps.png. python3 gen-poses.py [cle…]. Clé jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
E=("Edit this illustration. Keep absolutely everything identical and pixel-aligned: face, head position, hair, beard, torso, polo, collar, microphone, colours, bold outlines, white sticker border, orange background, framing and scale. "
"Change ONLY the arms. The arm must stay naturally attached: shoulder, short navy sleeve, elbow, forearm, hand, all connected in one continuous drawing. Correct anatomy, five fingers. New pose: ")
S={'jointes':"both arms bent with elbows out to the sides, both hands clasped together with fingers interlaced in front of the middle of the chest, calm and confident; the hands are clearly visible below the collar and do not hide the face.",
'mi':"the forearm on the right side of the picture is half raised in front of the belly, hand relaxed and half open, on the way up.",
'index':"the arm on the right side of the picture is bent, hand raised beside his shoulder, index finger pointing straight up.",
'paume':"the arm on the right side of the picture is bent, open hand palm up at chest height, held slightly out to the side, explaining.",
'deux':"the arm on the right side of the picture is bent, hand raised beside his shoulder showing two fingers (index and middle), palm facing the viewer.",
'mains':"both arms bent, both open hands palms up in front of the chest, close to the body and well inside the frame, explaining; elbows tucked in; wide empty margin on both sides; the microphone stays in front."}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/test/p/corps.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':E+S[k]}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/test/poses/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(5) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r,flush=True)

"""Formes de bouche et positions à partir du modèle validé. python3 gen-test.py [cle…]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
B="Edit this illustration. Keep absolutely everything identical, pixel-aligned (face, eyes, nose, beard, hair, body, hand, microphone, collar, colours, outlines, background). Change ONLY "
L=" Keep the same light warm rosy-brown lips with thin soft outline."
S={'ferme':B+"the mouth: lips gently closed with a slight smile, no teeth visible."+L,
'petit':B+"the mouth: slightly open as when speaking, a small opening showing a little of the upper teeth."+L,
'grand':B+"the mouth: wide open as when saying the vowel A, upper teeth and dark inside visible."+L,
'rond':B+"the mouth: small rounded open shape as when saying the vowel O."+L,
'paume':B+"the arm and hand: instead of thumbs up, an open palm facing up in an explaining gesture, at the same place, low on the viewer's left, five fingers.",
'haut':B+"the arm and hand: instead of thumbs up, the index finger points straight up beside the microphone, on the viewer's left, without hiding the face, five fingers."}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v11/m-base.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':S[k]}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/test/v/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(6) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r,flush=True)

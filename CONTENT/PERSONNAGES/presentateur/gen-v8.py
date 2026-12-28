"""g1 : sans croix, col ouvert court et droit. python3 gen-v8.py [h1 h2 h3]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Edit this flat vector illustration. Keep exactly the same man, face, beard, hair, pose, hand, microphone and boom arm, white sticker outline, orange background and flat solid colour style. Changes only: "
"(1) REMOVE the gold necklace and the cross completely: no jewellery at all. "
"(2) Redraw the polo collar: OPEN neckline (top buttons undone, neck visible in a small V), collar {c}. It is SHORT, never long, hugging the neck and standing straight and firm, with a thin cream-gold edge line. Collar points must not reach down onto the chest. "
"(3) The polo stays solid navy, fitted. No logo, no text.")
S={'h1':"a short upright band that stands straight against the sides of the neck, with small neat points",'h2':"a short stiff stand-up collar following the neck, open at the front, rounded-off tips",'h3':"a small compact polo collar, half as long as before, raised straight at the back and sides of the neck"}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v7/g1-base.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':T.format(c=S[k])}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v8/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(3) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

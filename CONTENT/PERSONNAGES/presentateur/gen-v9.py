"""h1 : coutures noires, et col polo standard. python3 gen-v9.py [j1 j2]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Edit this flat vector illustration. Keep exactly the same man, face, beard, hair, pose, hand, microphone and boom arm, white sticker outline, orange background and flat solid colour style. Change only the polo collar: {c} "
"There is NO white, cream or gold line anywhere on the collar: it is the same solid navy as the polo, with BLACK outline and a fine BLACK stitched seam line along its edge. No jewellery, no logo, no text. The polo stays solid navy.")
S={'j1':"keep exactly the same short open upright collar shape.",
'j2':"replace it with a classic standard polo shirt collar: two short folded-down ribbed collar flaps, neat and firm, open at the neck with a short two-button placket, buttons undone."}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v8/h1-base.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':T.format(c=S[k])}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v9/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(3) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

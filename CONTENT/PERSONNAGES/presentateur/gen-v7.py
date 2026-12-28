"""f4 : sans badge, col droit, croix en collier. python3 gen-v7.py [g1 g2 g3]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Edit this flat vector illustration. Keep exactly the same man, face, beard, hair, pose, hand, microphone and boom arm, white sticker outline, orange background and flat solid colour style. Changes only: "
"(1) REMOVE the white name patch completely: the chest is plain navy fabric, no logo, no text anywhere. "
"(2) The polo collar is now {c}, crisp, symmetrical, standing firmly and straight, never floppy, with a thin cream-gold edge line; button placket neat. "
"(3) He wears a fine gold chain necklace with one simple plain Latin cross pendant (no figure on it), clearly visible and large enough to read at small size, hanging in the middle of the chest on the polo, never hidden by the collar or the microphone. "
"(4) The polo is solid navy, fitted, elegant.")
S={'g1':"a structured pointed collar with straight sharp points",'g2':"a tall upright stand-up collar, turned up at the neck, points straight",'g3':"a stiff cutaway collar with wide straight points"}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v6/f4-base.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':T.format(c=S[k])}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v7/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(3) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

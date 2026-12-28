"""05 validée : col polo normal et micro podcast sur bras. python3 gen-v11.py [a b c]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Edit this flat vector illustration. Keep absolutely identical: the face, lips, smile, hair, beard, pose, thumbs-up hand, sticker outline, background and style. Change only two things: "
"(1) the polo collar becomes a classic normal polo shirt collar: two folded-down collar flaps, neat, open at the neck with a short button placket, fine black stitching. Solid navy polo, no logo, no text. "
"(2) remove the small clip microphone and add a {m}. It stays low and never hides the mouth, the thumb or the upper chest on the viewer's right.")
S={'a':"black dynamic podcast microphone on an articulated black boom arm coming from the left edge of the picture",'b':"black dynamic podcast microphone with foam cover on an articulated boom arm coming from the right edge, placed low",'c':"black dynamic podcast microphone on an articulated boom arm coming from the left edge, low, pointing toward his mouth"}
def go(k):
    im={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(f'{ICI}/v10/05-base.png','rb').read()).decode()}}
    m=S[k];q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[im,{'text':T.format(m=m)}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    except Exception as e:return k,type(e).__name__
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v11/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(5) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r,flush=True)

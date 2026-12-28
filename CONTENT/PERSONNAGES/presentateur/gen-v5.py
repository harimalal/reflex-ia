"""Retouches de d1 (demande du 28/12/2026). python3 -I gen-v5.py [e1 e2 e3]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Redraw this illustrated character in exactly the same sticker style (bold even black outlines, flat colours, thick white die-cut outline, plain orange background), same pose, same microphone and boom arm on the left, same white 'millésime' patch with golden lowercase letters fully visible, same skin tone, same person in his forties. "
"Change only this: (1) hair fully deep black, very short, NO grey anywhere, no white streaks, clean hairline; (2) {a} slimmer man: leaner cheeks, slimmer neck and arms; (3) {b} squarer face: straight defined jawline, square chin; (4) eyes {c} more almond-shaped, slightly elongated with gently lifted outer corners, natural and respectful; (5) torso {d} more athletic: broader squared shoulders, defined chest under the polo, narrower waist, natural and elegant, not a bodybuilder. "
"Navy blue plain polo. No glasses, no hat, no other text.")
S={'e1':('a slightly','a slightly','slightly','slightly'),'e2':('a clearly','a clearly','slightly','moderately'),'e3':('a noticeably','a strongly','moderately','clearly')}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v4/d1.png','rb').read()).decode()}}
# e4 : e3 avec les yeux seuls retouchés
T4=("Edit this illustration. Keep absolutely everything identical (pose, face outline, hair, mouth, nose, polo, patch, microphone, colours, outlines). Change ONLY the two eyes: redraw them as clearly almond-shaped eyes, longer horizontally and less tall, tapered pointed inner and outer corners, outer corners slightly higher than inner corners, upper eyelid line partly covering the iris, iris very dark brown almost black exactly as in the source image, no red, warm confident look, natural and elegant, like many people from Madagascar.")
S['e4']=None
def go(k):
    a,b,c,d=S[k] or ('','','','');t=T.format(a=a,b=b,c=c,d=d) if S[k] else T4
    IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+('/v4/d1.png' if S[k] else '/v5/e3.png'),'rb').read()).decode()}}
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':t}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v5/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(3) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r)

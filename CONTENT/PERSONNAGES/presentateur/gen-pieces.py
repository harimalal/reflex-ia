"""Pièces animables : corps sans geste, yeux fermés, avant-bras seuls sur fond vert. python3 gen-pieces.py [cle…]. Clé jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
E="Edit this illustration. Keep absolutely everything identical and pixel-aligned (face, hair, beard, mouth, body, microphone, collar, colours, outlines, background). Change ONLY "
H=("Using the exact drawing style, skin tone and bold black outlines of this character, draw ONLY one single bare forearm with its hand, nothing else: no body, no head, no microphone, no sleeve, no text, no white sticker border. "
"Background: one plain flat pure green (#00B140). The forearm is long and comes up from the bottom edge of the picture, the hand large in the upper half. Five fingers, anatomically correct. Gesture: ")
S={'corps':E+"the arms: remove the raised forearm and thumbs-up hand completely; both arms simply hang down along his sides, hands out of view; show the plain navy polo where the hand was.",
'buste':E+"the arms: remove BOTH arms entirely, including both short sleeves and all bare skin of the arms. Keep only head, neck, collar, shoulders, chest and torso of the navy polo and the microphone. The shoulders are rounded and the sides of the torso go straight down, with the same black outline and white sticker border. Orange background where the arms were.",
'repos':H+"relaxed hand seen from the back, fingers together and loosely curled, as when hands rest one on the other.",
'ouverte':H+"open hand seen slightly from the side, fingers together pointing up, thumb apart, as when speaking calmly.",
'yeux':E+"the eyes: both eyes fully closed, as in a natural blink, simple curved eyelid lines.",
'paume':H+"open relaxed hand, palm up, fingers slightly spread, explaining.",
'index':H+"index finger pointing straight up, other fingers folded.",
'pouce':H+"thumbs up.",
'deux':H+"index and middle finger raised, showing the number two, palm facing the viewer."}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v11/m-base.png','rb').read()).decode()}}
def go(k):
    q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':S[k]}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/test/p/{k}.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
with ThreadPoolExecutor(6) as e:
    for r in e.map(go,sys.argv[1:] or S):print(*r,flush=True)

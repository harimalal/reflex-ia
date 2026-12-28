"""e2 à 40 ans, finition SVG : génération en aplats ; puis vectorise.py et finition.py. python3 -I gen-v6.py [f1 f2 f3]. Clé GOOGLE_API_KEY jamais affichée."""
import base64,json,os,sys,urllib.request,urllib.error
from concurrent.futures import ThreadPoolExecutor
ICI=os.path.dirname(os.path.abspath(__file__));M='gemini-3.1-flash-lite-image'
T=("Redraw this same character as a crisp SVG vector illustration: pure flat solid colours only, NO gradients, NO texture, NO grain, NO blur; geometric clean curves, {o}; each area has one base colour plus at most one flat shadow shape with a sharp edge. Same man, same pose, same slim build, same square jaw, same skin tone, same mouth, same very short fully black hair with no grey (the fade on the sides is one flat darker-skin shape), same microphone on boom arm at left, navy plain polo, thick white die-cut outline, plain flat orange background. "
"He is clearly 40 years old, not 25: {a}. Eyes gently almond-shaped, dark brown irises, white sclera, no eyeliner. White rectangular patch with 'millésime' in lowercase golden serif letters, spelled exactly, fully visible. No glasses, no hat, no other text.")
S={'f1':("bold even black outlines","two subtle nasolabial fold lines, one fine line under each eye, a slightly heavier brow"),
'f2':("bold even black outlines","nasolabial fold lines, fine crow's feet lines, one light forehead line, very short neat stubble shown as one flat slightly darker shape along jaw and moustache"),
'f3':("no outlines at all, shapes separated only by colour","nasolabial folds as flat shadow shapes, under-eye shadow shapes, very short neat stubble shown as one flat slightly darker shape along jaw and moustache")}
IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(ICI+'/v5/e2.png','rb').read()).decode()}}
# f4 : f2 rajeunie à 40 ans, barbe en aplat
S['f4']=None
T4=("Edit this vector illustration, keep everything identical (pose, eyes, open mouth, hair, polo, patch, microphone, colours, outlines) except: remove the forehead lines, remove the crow's feet lines beside the eyes, remove cheek blush and all gradients; keep the nasolabial folds, thinner; replace the dotted stubble by ONE flat, slightly darker brown, clean-edged neat shape: very short trimmed 5-day beard along the jaw joined to a thin moustache. Pure flat solid colours, crisp SVG look. He looks 40, fit and rested.")
def go(k):
    o,a=S[k] or ('','');t=T.format(o=o,a=a) if S[k] else T4;src='v5/e2' if S[k] else 'v6/f2-base';IM={'inlineData':{'mimeType':'image/png','data':base64.b64encode(open(f'{ICI}/{src}.png','rb').read()).decode()}};q=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{M}:generateContent',data=json.dumps({'contents':[{'parts':[IM,{'text':t}]}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':'3:4'}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try:r=json.load(urllib.request.urlopen(q,timeout=105))
    except urllib.error.HTTPError as e:return k,'API %d'%e.code
    im=[p for p in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in p]
    if not im:return k,'rien'
    open(f'{ICI}/v6/{k}-base.png','wb').write(base64.b64decode(im[0]['inlineData']['data']));return k,'ok'
if __name__=='__main__':
    ks=sys.argv[1:] or list(S)
    with ThreadPoolExecutor(3) as e:
        for r in e.map(go,ks):print(*r)

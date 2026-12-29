"""Une image Google au modèle le moins cher (≈ 0,034 $), clé dans l'environnement, jamais affichée.
python3 outils/image.py 60-reservations nom 9:16 "description" [référence …]   → <film>/img/nom.jpg ; le monde du film est dans <film>/monde.txt"""
import base64,json,os,sys,urllib.request,urllib.error
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));f,nom,ratio,texte=sys.argv[1:5];refs=sys.argv[5:]
monde=open(f'{D}/{f}/monde.txt').read()+" No people, no hands, no faces, no characters. No watermark. "
if nom.startswith('o_'): monde+="ONE single object alone, entirely visible, centred, filling most of the frame, on a perfectly flat uniform pure green (#00FF00) background, no cast shadow, no floor, no other object. "
p=[{'inlineData':{'mimeType':'image/jpeg','data':base64.b64encode(open(r if os.path.exists(r) else f'{D}/{f}/img/{r}.jpg','rb').read()).decode()}} for r in refs]+[{'text':monde+texte}]
q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite-image:generateContent',data=json.dumps({'contents':[{'parts':p}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':ratio}}}).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
try: r=json.load(urllib.request.urlopen(q,timeout=110))
except urllib.error.HTTPError as e: sys.exit('API %d'%e.code)
im=[x for x in r.get('candidates',[{}])[0].get('content',{}).get('parts',[]) if 'inlineData' in x]
if not im: sys.exit('aucune image rendue '+nom)
open(f'{D}/{f}/img/{nom}.jpg','wb').write(base64.b64decode(im[0]['inlineData']['data']));print(nom)

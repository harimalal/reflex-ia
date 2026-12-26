"""Image Google (modèle le moins cher), compteur et plafond. La clé reste dans l'environnement.
Usage : python3 gen.py nom ratio prompt.txt|"texte" [image_ref ...]"""
import os,sys,json,base64,urllib.request,urllib.error,datetime
H=os.path.dirname(os.path.abspath(__file__)); C=os.path.join(H,'couts.json')
MODEL='gemini-3.1-flash-lite-image'; PLAFOND=10; LIMITE=int(os.environ.get('LIMITE_ETAPE','10'))
log=json.load(open(C)) if os.path.exists(C) else {'modele':MODEL,'plafond_images':PLAFOND,'images':[]}
name,ratio,pr=sys.argv[1:4]; refs=sys.argv[4:]
pr=open(pr).read() if os.path.exists(pr) else pr
if len(log['images'])>=min(PLAFOND,LIMITE): sys.exit('PLAFOND ATTEINT')
parts=[]
for r in refs:
    parts.append({'inlineData':{'mimeType':'image/png' if r.endswith('png') else 'image/jpeg','data':base64.b64encode(open(r,'rb').read()).decode()}})
parts.append({'text':pr})
body={'contents':[{'parts':parts}],'generationConfig':{'responseModalities':['IMAGE'],'imageConfig':{'aspectRatio':ratio}}}
rq=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
try: d=json.load(urllib.request.urlopen(rq,timeout=180))
except urllib.error.HTTPError as e: print('HTTP',e.code,e.read()[:400]); sys.exit(1)
ok=False
for p in d.get('candidates',[{}])[0].get('content',{}).get('parts',[]):
    if 'inlineData' in p:
        ext='png' if 'png' in p['inlineData']['mimeType'] else 'jpg'
        open(os.path.join(H,'img',name+'.'+ext),'wb').write(base64.b64decode(p['inlineData']['data'])); ok=True
u=d.get('usageMetadata',{})
out=u.get('candidatesTokenCount',0); inp=u.get('promptTokenCount',0)
log=json.load(open(C)) if os.path.exists(C) else log
if ok:
    log['images'].append({'n':len(log['images'])+1,'nom':name,'refs':[os.path.basename(r) for r in refs],'tokens_in':inp,'tokens_out':out,'date':datetime.datetime.utcnow().isoformat()[:19]})
    json.dump(log,open(C,'w'),ensure_ascii=False,indent=1)
print('OK' if ok else 'SANS IMAGE '+json.dumps(d)[:300],name,'n°',len(log['images']),'tokens',inp,out)

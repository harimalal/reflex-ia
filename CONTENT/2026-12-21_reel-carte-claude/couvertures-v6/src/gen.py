import os,sys,json,base64,urllib.request
MODEL=os.environ.get('MODEL','gemini-2.5-flash-image')
out=sys.argv[1]; prompt=open(sys.argv[2]).read()
k=os.environ['GOOGLE_API_KEY']
body={"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"9:16"}}}
req=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':k,'Content-Type':'application/json'})
try:
    d=json.load(urllib.request.urlopen(req,timeout=180))
except urllib.error.HTTPError as e:
    print('HTTP',e.code,e.read()[:300]);sys.exit(1)
for p in d['candidates'][0]['content']['parts']:
    if 'inlineData' in p:
        open(out,'wb').write(base64.b64decode(p['inlineData']['data']))
print('OK',out,json.dumps(d.get('usageMetadata')))

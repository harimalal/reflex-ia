# transcription d'un morceau : python3 -I ecoute.py a b [a b ...]
import sys,os,json,base64,subprocess,urllib.request
P=sys.argv[1]
for a,b in zip(sys.argv[2::2],sys.argv[3::2]):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',P,'-ss',a,'-to',b,'-ar','24000','-ac','1','/tmp/n39e.wav'],check=True)
    body={'contents':[{'parts':[{'text':"Transcris exactement, en français, ce qui est dit dans cet audio, avec l'horodatage en secondes (deux décimales) du début de chaque mot : mot@temps. Uniquement cela."},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(open('/tmp/n39e.wav','rb').read()).decode()}}]}]}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    print(a,b,json.load(urllib.request.urlopen(q,timeout=120))['candidates'][0]['content']['parts'][0]['text'].strip().replace('\n',' '))

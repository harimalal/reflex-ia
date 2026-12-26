import sys,os,json,base64,urllib.request,subprocess
def asr(f,a=None,b=None):
    if a is not None: subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-ss',str(a),'-to',str(b),'-ar','24000','-ac','1','/tmp/billes-asr.wav'],check=True); f='/tmp/billes-asr.wav'
    body={'contents':[{'parts':[{'text':"Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres. Réponds uniquement par la transcription."},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(open(f,'rb').read()).decode()}}]}]}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(q))['candidates'][0]['content']['parts'][0].get('text','').strip()
if __name__=='__main__':
    f=sys.argv[1]
    for x in sys.argv[2:]: a,b=map(float,x.split('-')); print(x,asr(f,a,b),flush=True)

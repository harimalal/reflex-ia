import os,sys,json,base64,urllib.request,subprocess,re,glob
H=os.path.dirname(os.path.abspath(__file__)); W=sys.argv[1]; os.makedirs(W,exist_ok=True)
R=[f for f in glob.glob(H+'/audio/voice-raw/prise-*.wav') if 'orig' not in f][0]
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',R],capture_output=True,text=True).stdout)
e=subprocess.run(['ffmpeg','-i',R,'-af','silencedetect=n=-38dB:d=0.16','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: (-?[\d.]+)',e)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
S=[];p=0
for a,b in zip(st,en+[dur]*(len(st)-len(en))):
    if a-p>.12:S.append((p,a))
    p=b
if dur-p>.12:S.append((p,dur))
def asr(f):
    body={'contents':[{'parts':[{'text':"Transcris exactement, en français, ce qui est dit dans cet audio (souvent quelques mots). Réponds uniquement par la transcription."},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(open(f,'rb').read()).decode()}}]}]}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    try: return json.load(urllib.request.urlopen(q,timeout=60))['candidates'][0]['content']['parts'][0]['text'].strip()
    except Exception as x: return '?? '+type(x).__name__
print(R,dur)
from concurrent.futures import ThreadPoolExecutor
def one(k):
    a,b=S[k]; f=f'{W}/g{k}.wav'; subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','%.3f'%max(0,a-.04),'-to','%.3f'%(b+.06),'-i',R,'-ar','24000','-ac','1',f]); return asr(f)
with ThreadPoolExecutor(4) as ex: T=list(ex.map(one,range(len(S))))
for (a,b),t in zip(S,T): print('%.2f–%.2f  (%.2f)  %s'%(a,b,b-a,t))

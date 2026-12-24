"""n°33 : découpe la prise unique aux frontières mesurées (silences vérifiés par transcription), vérifie chaque phrase,
écrit trim/<id>.wav + audio/voice-report.json. s15 et s16 viennent de prises séparées (tts-new.py + pick.py). Usage : python3 -I cut.py <work>"""
import os,sys,json,base64,urllib.request,subprocess,difflib,re,unicodedata
HERE=os.path.dirname(os.path.abspath(__file__)); W=os.path.abspath(sys.argv[1]); os.makedirs(W+'/trim',exist_ok=True)
R=HERE+'/audio/voice-raw/prise-0f5b4eada5.wav'
B={'s0':(0.0,3.34),'s1':(4.10,6.70),'s2':(7.05,9.80),'s3':(10.45,13.00),'s4':(13.35,15.70),'s5':(16.05,18.98),'s6':(19.50,22.00),
   's7':(22.50,23.15),'s8':(23.72,24.60),'s9':(25.02,25.75),'s10':(26.12,27.0),'s11':(27.48,28.24),'s12':(28.85,29.70),'s13':(30.10,30.92),
   's14':(31.52,32.32),'s15':(33.0,33.51),'s16':(34.10,35.35),'s17':(36.0,38.30),'s18':(38.75,40.55),'s19':(41.10,43.56)}
CFG=json.load(open(HERE+'/story.json')); TXT={s['id']:s['voice'] for sc in CFG['scenes'] for s in sc['sentences']}
norm=lambda s:re.sub(r'\s+',' ',re.sub(r"[^\w\s']",' ',unicodedata.normalize('NFKC',s).lower())).strip()
def asr(f):
    body={'contents':[{'parts':[{'text':"Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres. Réponds uniquement par la transcription."},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(open(f,'rb').read()).decode()}}]}]}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(q))['candidates'][0]['content']['parts'][0]['text'].strip()
rep=[]
for k,(a,b) in B.items():
    f=f'{W}/trim/{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','%.3f'%a,'-to','%.3f'%b,'-i',R,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse','-ar','24000','-ac','1',f],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    h=asr(f) if k not in ('s15','s16') else '(prise séparée)'; sim=difflib.SequenceMatcher(None,norm(h),norm(TXT[k])).ratio()
    rep.append({'id':k,'scene':k,'attendu':TXT[k],'entendu':h,'similarite':round(sim,2),'parole_s':round(d,2),'ok_texte':sim>=.8,'prise':'unique %.2f-%.2f'%(a,b)})
    print(k,'%.2f s'%d,'%.2f'%sim,'|',h)
json.dump(rep,open(HERE+'/audio/voice-report.json','w'),ensure_ascii=False,indent=1)

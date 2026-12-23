"""v4 : découpe la prise unique aux frontières mesurées (silences + creux d'énergie vérifiés par transcription), retire les silences de bord,
vérifie chaque phrase par transcription et écrit trim/<id>.wav + audio/voice-report.json. Usage : python3 -I cut.py <work>"""
import os,sys,json,base64,urllib.request,subprocess,difflib,re,unicodedata
HERE=os.path.dirname(os.path.abspath(__file__)); W=os.path.abspath(sys.argv[1]); os.makedirs(W+'/trim',exist_ok=True)
R=HERE+'/audio/voice-raw/prise-78f7ba6d27.wav'
B={'s0':(0.0,2.50),'s1':(3.30,4.69),'s2':(5.62,7.48),'s3':(8.30,10.65),'s4':(11.62,13.43),'s5':(14.00,15.87),'s6':(16.65,20.31),
   's7':(21.30,21.75),'s8':(22.17,24.01),'s9':(24.80,29.83),'s10':(30.65,33.97),'s11':(34.85,36.0),'s12':(36.3,37.80),'s13':(38.62,43.97),
   's14':(44.93,45.36),'s15':(46.08,51.89),'s16':(52.65,54.42),'s17':(55.20,55.54),'s18':(56.16,57.52),'s19':(58.22,62.65),'s20':(63.47,64.45),'s21':(65.10,99)}
CFG=json.load(open(HERE+'/story.json')); TXT={s['id']:s['voice'] for sc in CFG['scenes'] for s in sc['sentences']}
norm=lambda s:re.sub(r'\s+',' ',re.sub(r"[^\w\s']",' ',unicodedata.normalize('NFKC',s).lower())).strip()
def asr(f):
    body={'contents':[{'parts':[{'text':"Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres. Réponds uniquement par la transcription."},{'inlineData':{'mimeType':'audio/wav','data':base64.b64encode(open(f,'rb').read()).decode()}}]}]}
    q=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent',data=json.dumps(body).encode(),headers={'x-goog-api-key':os.environ['GOOGLE_API_KEY'],'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(q))['candidates'][0]['content']['parts'][0]['text'].strip()
rep=[]
for k,(a,b) in B.items():
    f=f'{W}/trim/{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','%.3f'%a,'-to','%.3f'%b,'-i',R,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse'+('' if k in ('s17','s20') else ',atempo=1.06'),'-ar','24000','-ac','1',f],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    h=asr(f); sim=difflib.SequenceMatcher(None,norm(h),norm(TXT[k])).ratio()
    rep.append({'id':k,'scene':k,'attendu':TXT[k],'entendu':h,'similarite':round(sim,2),'parole_s':round(d,2),'ok_texte':sim>=.8,'prise':'unique %.2f-%.2f'%(a,b)})
    print(k,'%.2f s'%d,'%.2f'%sim,'|',h)
json.dump(rep,open(HERE+'/audio/voice-report.json','w'),ensure_ascii=False,indent=1)

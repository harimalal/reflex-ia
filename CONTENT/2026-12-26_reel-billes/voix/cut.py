"""Découpe la prise unique aux silences vérifiés par transcription ; tempo 1,06. Usage : python3 cut.py <work>"""
import os,sys,json,subprocess,difflib,re,unicodedata,glob
from asr import asr
W=os.path.abspath(sys.argv[1]); os.makedirs(W+'/trim',exist_ok=True); H=os.path.dirname(os.path.abspath(__file__))
R=[f for f in glob.glob(H+'/audio/voice-raw/prise-*.wav') if 'orig' not in f][0]
B={'s0':(0,2.66),'s1a':(3.44,6.06),'s1b':(6.16,7.10),'s1c':(7.20,8.03),'s2':(8.85,10.49),'s3':(11.08,12.59),'s4':(13.21,15.32),'s5':(15.82,16.38),'s6':(17.0,18.98),'s7':(19.65,20.34),'s8':(20.88,22.54),'s9':(23.16,23.72),'s10':(24.38,26.60),'s11':(27.14,29.06),'s12':(29.56,30.83),'s13':(31.59,32.84),'s14':(33.49,34.96),'s15':(35.52,37.79)}
T={s['id']:s['voice'] for sc in json.load(open(H+'/story.json'))['scenes'] for s in sc['sentences']}; T.update({'s1a':"Une bille, c'est un formulaire reçu, rangé,",'s1b':'confirmé par mail,','s1c':"annoncé à l'équipe."})
n=lambda s:re.sub(r'\s+',' ',re.sub(r"[^\w\s']",' ',unicodedata.normalize('NFKC',s).lower())).strip(); rep=[]
for k,(a,b) in B.items():
    f=f'{W}/trim/{k}.wav'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(a),'-to',str(b),'-i',R,'-af','silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse,atempo=1.06','-ar','48000','-ac','1',f],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout); h=asr(f); sim=difflib.SequenceMatcher(None,n(h),n(T[k])).ratio()
    rep.append({'id':k,'attendu':T[k],'entendu':h,'similarite':round(sim,2),'parole_s':round(d,3)}); print(k,'%.2f s'%d,'%.2f'%sim,h,flush=True)
json.dump(rep,open(H+'/audio/voice-report.json','w'),ensure_ascii=False,indent=1)

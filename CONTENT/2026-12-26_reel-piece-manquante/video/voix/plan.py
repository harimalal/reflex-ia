"""Découpe la prise unique (instants relevés aux silences et vérifiés par transcription), resserre les pauses internes, pose chaque phrase,
cale les mots par groupe de souffle -> voix/trim/*.wav, timeline.json, timeline.js. Usage : python3 -I plan.py"""
import json,os,re,subprocess
H=os.path.dirname(os.path.abspath(__file__)); V=os.path.dirname(H); R=H+'/audio/voice-raw/prise-4.wav'; R2=H+'/audio/voice-raw/reprise-hexa.wav'; T=H+'/trim'; os.makedirs(T,exist_ok=True)
P=json.load(open(V+'/phrases.json'))['phrases']; COUV=.33
G={'s1':[(14.24,14.91,4)],'s1b':[(15.61,16.40,4)],'s2':[(17.06,19.32,7),(19.49,20.57,4)],'s3':[(21.19,22.42,6)],
 's4':[(23.05,23.41,1),(23.62,24.80,4),(25.28,27.26,7)],'s5':[(27.74,28.43,2),(29.05,29.90,4)],'s6':[(30.59,30.93,1),(31.72,32.36,6)],
 's7':[(33.03,33.56,4),(34.31,36.54,11)],'s8':[(37.24,37.87,4),(38.46,39.04,5)],'s10':[(15.41,17.14,7)],'s9':[(18.09,18.81,4)],'s9b':[(19.63,20.65,3)],
 's11':[(44.52,44.93,3)],'s11b':[(45.25,46.42,3)],'s11c':[(47.10,47.91,3)],'s11d':[(48.43,48.98,3),(49.33,49.93,3)],'s12':[(50.52,50.89,2)],'s12b':[(51.58,52.88,6)],
 's13':[(53.66,54.12,2),(54.31,54.72,2)],'s13b':[(55.56,56.01,2),(56.43,57.08,2)],'s14':[(57.57,58.96,4),(59.54,60.67,6)]}
PAUSE={'s6':.42,'s7':.22,'s8':.26,'s5':.34,'s13b':.26}
def syl(w):
    w=re.sub(r"[^a-zàâäéèêëîïôöùûüÿœæ]",'',w.lower()); n=len(re.findall(r'[aeiouyàâäéèêëîïôöùûüÿœæ]+',w)); return max(.6,n-(1 if n>1 and re.search(r'(e|es|ent)$',w) else 0))
t=COUV+.10; out=[]; voix=[]
for p in P:
    toks=[(w,ci) for ci,c in enumerate(p['cap']) for w in c.split()]; g=G[p['id']]; assert sum(x[2] for x in g)==len(toks),(p['id'],len(toks))
    s0=t; ws=[]; i=0; c=t
    for k,(a,b,n) in enumerate(g):
        if k: c+=min(PAUSE.get(p['id'],.16),a-g[k-1][1])
        f=f"{T}/{p['id']}-{k}.wav"; subprocess.run(['ffmpeg','-y','-loglevel','error','-ss','%.3f'%(a-.05),'-to','%.3f'%(b+.09),'-i',R2 if p['id'] in ('s10','s9','s9b') else R,'-af','afade=t=in:d=0.02,areverse,afade=t=in:d=0.05,areverse','-ar','48000','-ac','1',f],check=True); voix.append([f"{p['id']}-{k}.wav",round(c-.05,3)])
        gr=toks[i:i+n]; i+=n; sy=[0 if re.fullmatch('[«»:]',w) else syl(w) for w,_ in gr]; tot=sum(sy); x=c
        for (w,ci),q in zip(gr,sy): d=(b-a)*q/tot; ws.append({'w':w,'c':ci,'t0':round(x,3),'t1':round(x+d,3)}); x+=d
        c+=b-a
    out.append({'id':p['id'],'start':round(s0,3),'end':round(c,3),'words':ws,'cap':p['cap']}); t=max(c+p['apres'],s0+p.get('min',0)+.0)
json.dump({'total':round(t,2),'p':out,'voix':voix,'couv':COUV},open(V+'/timeline.json','w'),ensure_ascii=False,indent=0)
open(V+'/timeline.js','w').write('window.TL='+json.dumps({'total':round(t,2),'couv':COUV,'p':out},ensure_ascii=False)+';')
print('total %.2f s'%t); [print(o['id'],o['start'],o['end']) for o in out]

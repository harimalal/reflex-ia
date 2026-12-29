"""Voix muette provisoire (durées estimées) pour une planche avec présentateur, sans rien dépenser. python3 outils/provisoire.py 66-sept …"""
import json,os,re,subprocess as sp,sys,tempfile
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in sys.argv[1:]:
    x=D+'/'+f+'/tex/'
    if os.path.exists(x+'voix.json') or (os.path.exists(x+'voix.wav') and not os.path.exists(x+'provisoire')): sys.exit(f+' : une vraie voix existe déjà')
    r=sp.run(['bash',D+'/outils/pl.sh',f,tempfile.mktemp('.jpg'),'1'],capture_output=True,text=True).stdout
    S=json.loads(re.search(r'scènes (\{.*\})',r)[1].replace(',}','}'));tot=float(re.search(r'durée ([\d.]+)',r)[1]);k=list(S);e=[*S.values(),tot]
    json.dump(dict(total=tot,sons=[],voix=[[n,e[i]+.05,e[i+1]-e[i]-.2] for i,n in enumerate(k)]),open(x+'sons.json','w'));open(x+'provisoire','w').close()
    import wave,numpy as np;R=48000;n=int(tot*R);t=np.arange(n)/R;v=np.zeros(n);rg=np.random.default_rng(6)   # faux débit : syllabes à 5 Hz, jamais livré
    for i in range(len(k)):
        m=(t>e[i]+.05)&(t<e[i+1]-.2);v[m]=(np.clip(np.sin(2*np.pi*5*t[m])+.4*np.sin(2*np.pi*1.7*t[m]),0,1)*(np.sin(2*np.pi*140*t[m])+.5*np.sin(2*np.pi*700*t[m])+.2*rg.standard_normal(m.sum())))*.2
    w=wave.open(x+'voix.wav','wb');w.setparams((1,2,R,n,'NONE',''));w.writeframes((np.clip(v,-1,1)*32767).astype('<i2').tobytes());w.close();print(f,tot)

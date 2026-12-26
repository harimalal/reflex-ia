"""Bruitages d'atelier et petite musique, entièrement synthétisés ici (aucun échantillon), puis mixage voix + sons à -14 LUFS.
Usage : python3 son.py video_muette.mp4 sortie.mp4   (evenements.json est écrit par evenements.cjs)"""
import json,os,sys,subprocess,wave,re,numpy as np
from scipy.signal import butter,sosfilt
H=os.path.dirname(os.path.abspath(__file__)); V=os.path.dirname(H); SR=48000; E=json.load(open(H+'/evenements.json')); TL=json.load(open(V+'/timeline.json')); D=TL['total']; N=int(D*SR); R=np.random.default_rng(38)
T=lambda d:np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,min(hi,SR*.45)],'band',fs=SR,output='sos'),x)
def bruit(d): return R.standard_normal(int(d*SR))
def att(x,a=.004): n=int(a*SR); x=x.copy(); x[:n]*=np.linspace(0,1,n); n2=min(len(x),int(.01*SR)); x[-n2:]*=np.linspace(1,0,n2); return x
def ton(d,f0,f1,k,forme=1.): t=T(d); f=f1+(f0-f1)*np.exp(-t*forme*20); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*k)
def S_(n):
    v=1+R.uniform(-.10,.10)
    if n=='plop': return att(ton(.09,320*v,760*v,42)*.7+bp(bruit(.09),500,2500)*np.exp(-T(.09)*90)*.10,.002)
    if n=='galet': return att(ton(.13,250*v,120*v,30)*.9+bp(bruit(.13),700,3200)*np.exp(-T(.13)*70)*.30,.001)
    if n=='pas': return att(ton(.10,170*v,85*v,36)*.9+bp(bruit(.10),300,1400)*np.exp(-T(.10)*60)*.25,.002)
    if n=='pouf': return att(ton(.20,150*v,70,18)*.7+bp(bruit(.20),150,900)*np.exp(-T(.20)*22)*.45,.008)
    if n=='bois': t=T(.34); return att(sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for a,f,k in ((.9,105,14),(.5,232,22),(.28,411,34),(.16,760,48)))+bp(bruit(.34),400,3000)*np.exp(-t*60)*.35,.001)
    if n=='papier': d=.20+R.uniform(0,.05); t=T(d); e=np.sin(np.pi*t/d)**1.5; g=np.interp(t,np.linspace(0,d,22),R.uniform(.25,1,22)); return bp(bruit(d),1700*v,7800)*e*g*.55
    if n=='crayon': d=.16; t=T(d); return bp(bruit(d),1500,4800)*np.interp(t,np.linspace(0,d,10),R.uniform(.1,1,10))*np.sin(np.pi*t/d)*.45
    if n=='frotte': d=.13; t=T(d); return bp(bruit(d),260,1100)*np.sin(np.pi*t/d)*(.6+.4*np.sin(2*np.pi*46*t))*.7
    if n=='arrache':                                                 # succion de pâte puis petit bouchon
        d=.24; t=T(d); s=bp(bruit(d),300,1700)*(t/d)**2*(.55+.45*np.sin(2*np.pi*38*t))*.6; p=ton(.12,240,820,26)*.95; o=np.zeros(int(.30*SR)); o[:len(s)]+=s*.7; i=int(.0*SR); o[i:i+len(p)]+=p; return att(o,.001)
    if n=='couic': d=.19; t=T(d); f=520*v+620*np.sin(np.pi*t/d*.75); return att(np.sin(2*np.pi*np.cumsum(f)/SR+.6*np.sin(2*np.pi*27*t))*np.sin(np.pi*t/d)*.33,.01)
    if n=='oh': d=.26; t=T(d); f=300+130*(t/d); x=2*np.pi*np.cumsum(f)/SR; return att((np.sin(x)+.35*np.sin(2*x)+.12*np.sin(3*x))*np.sin(np.pi*t/d)*.30,.02)
    if n=='cil': return att(ton(.05,1500*v,1100,80)*.45,.001)
    if n=='soupir': d=.55; t=T(d); return bp(bruit(d),350,1500)*np.sin(np.pi*t/d)**2*np.exp(-t*1.8)*.5
    if n=='souffle': d=.42; t=T(d); return bp(bruit(d),350,2300)*np.sin(np.pi*t/d)**2*.5
    if n=='monte': d=.30; t=T(d); return bp(bruit(d),1200,5200)*(t/d)**2.5*.4
    if n=='vibre': d=.40; t=T(d); return att(np.sign(np.sin(2*np.pi*118*t))*.12*(np.sin(2*np.pi*9*t)>-.3)+np.sin(2*np.pi*118*t)*.35*(np.sin(2*np.pi*9*t)>-.3),.01)
    if n=='ouvre': o=np.zeros(int(.5*SR)); a=S_('papier'); o[:len(a)]+=a*.8
    if n=='ouvre':
        for i,f in enumerate((784,1175)): b=marimba(f,.42); k=int((.03+i*.07)*SR); o[k:k+len(b)]+=b[:len(o)-k]*.45
        return o
    if n=='clic':                                                    # emboîtement : deux chocs secs et mats, puis une quinte de jouet
        o=np.zeros(int(1.1*SR)); 
        for dt,g in ((0,1.),(.032,.75)):
            t=T(.07); c=(np.sin(2*np.pi*1850*t)*np.exp(-t*170)*.55+np.sin(2*np.pi*620*t)*np.exp(-t*85)*.8+bp(bruit(.07),1500,7000)*np.exp(-t*210)*.6)*g; k=int(dt*SR); o[k:k+len(c)]+=c
        b=S_('bois'); o[:len(b)]+=b*.55
        for i,f in enumerate((523.25,783.99,1046.5)): m=marimba(f,.8); k=int((.10+i*.075)*SR); o[k:k+len(m)]+=m[:len(o)-k]*.42
        return o
def marimba(f,d=.5): t=T(d); return att((np.sin(2*np.pi*f*t)*np.exp(-t*7)+.28*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*24)+.10*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*60))*.6,.002)
def pizz(f,d=.40): t=T(d); return att(sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(9+5*k))/k**1.3 for k in range(1,7))*.45,.002)
def pose(st,t,x,g=1,p=0):
    i=int(t*SR); 
    if i<0 or i>=N: return
    x=x[:N-i]; a=(p*.7+1)*np.pi/4; st[0][i:i+len(x)]+=x*g*np.cos(a); st[1][i:i+len(x)]+=x*g*np.sin(a)
fx=np.zeros((2,N)); mu=np.zeros((2,N)); vo=np.zeros(N)
for t,n,v,p in E['ev']: pose(fx,t,S_(n),v,p)
# musique : pizzicati et marimba de jouet, do majeur, 112 à la noire, très légère
M=E['mus']; q=60/112; mel=[7,None,4,None,9,7,None,4, 5,None,2,None,7,5,None,2, 4,None,0,None,5,4,None,9, 7,None,11,None,12,None,None,None]; bas=[0,7,9,4,5,2,7,7]; f=lambda n:261.63*2**(n/12); off=lambda t:any(a<=t<b for a,b in M['silences']); fin_=[b for a,b in M['silences']][-1]
k=0; t=M['debut']+.02
while t<D-.3:
    if not off(t) and t<fin_-.02:
        b=(k//2)%8 if False else (k//8)%8; acc=bas[b]
        if k%4==0: pose(mu,t,pizz(f(acc)/2),.75,-.2)
        if k%4==2: [pose(mu,t,pizz(f(acc+x)),.24,.25) for x in ((4,7) if acc in(0,5,7) else (3,7))]
        n=mel[k%32]
        if n is not None: pose(mu,t+R.uniform(0,.008),marimba(f(n+12)),.34,.15)
    t+=q/2; k+=1
for name,t in TL['voix']:
    w=wave.open(f'{H}/trim/{name}'); x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float)/32768; w.close()
    lab=np.sqrt((x[np.abs(x)>.02]**2).mean()); x=x*np.clip(.125/lab,.6,1.7); i=int(max(0,t)*SR); vo[i:i+len(x)]+=x[:N-i]
vo=sosfilt(butter(2,85,'high',fs=SR,output='sos'),vo)
env=np.sqrt(np.convolve(vo**2,np.ones(2400)/2400,'same')); duck=np.clip(env/.05,0,1); L=int(.09*SR); duck=np.convolve(duck,np.ones(L)/L,'same')
gm=1-.45*duck; gf=1-.35*duck
mix=np.stack([vo,vo])*1.0+fx*.36*gf+mu*.19*gm; amb=np.stack([bp(R.standard_normal(N),90,1100) for _ in (0,1)]); amb*=.0030/amb.std(); mix=mix+amb   # air de l'atelier : pas de silence numérique
mix=np.tanh(mix*1.05)/1.05
f=int(.10*SR); mix[:,-f:]*=np.linspace(1,0,f)
def wr(p,x): w=wave.open(p,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T.clip(-1,1)*32767).astype('<i2').tobytes()); w.close()
o=os.path.dirname(os.path.abspath(sys.argv[2])); wr(o+'/mix.wav',mix); wr(o+'/bruitages.wav',np.clip(fx*.36+mu*.19,-1,1))
run=lambda a:subprocess.run(a,capture_output=True,text=True)
m=json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}',run(['ffmpeg','-hide_banner','-i',o+'/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json','-f','null','-']).stderr).group(0))
af=f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
r=run(['ffmpeg','-y','-loglevel','error','-i',sys.argv[1],'-i',o+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af',af,'-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',sys.argv[2]]); print(r.stderr or 'mixé',m['input_i'],m['input_tp'])
for n,x in (('voix',np.stack([vo,vo])),('bruitages',fx*.36*gf),('musique',mu*.19*gm)): print(n,'%.1f dB rms, crête %.2f'%(20*np.log10(np.sqrt((x**2).mean())+1e-9),np.abs(x).max()))
os.remove(o+'/bruitages.wav')

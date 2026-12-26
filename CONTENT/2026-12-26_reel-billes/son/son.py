"""Bande-son : chaque choc utile de la simulation (instant, force, position) déclenche un tintement de verre. Usage : python son.py <work voix> <sortie.wav>
Dessinés à la main, faute de contacts simulés : chute du mur (les billes tombent dans le vide), glissé des bocaux, sorties de lettres, nappe."""
import sys,os,json,wave,re,subprocess,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../moteur'); import montage as M
W,OUT=sys.argv[1:3]; SR=48000; N=int(M.TOTAL*SR); rng=np.random.default_rng(3); SIM=H+'/../work/sim/'
T=lambda n: np.arange(n)/SR
def grain(f0,modes,dec,dur,bruit=.25,att=.0004):
    t=T(int(dur*SR)); y=sum(a*np.exp(-t/(dec*k))*np.sin(2*np.pi*f0*m*t+rng.random()*6.28) for m,a,k in modes); y+=bruit*rng.standard_normal(len(t))*np.exp(-t/.0018); y*=np.minimum(1,t/att); return (y/np.abs(y).max()).astype(np.float32)
VV=[(1,1,1),(1.83,.55,.7),(2.71,.32,.5),(3.6,.14,.35)]; BO=[(1,1,1),(2.31,.7,.8),(3.9,.42,.55),(5.4,.2,.4)]
G_bb=[grain(rng.uniform(2900,5200),VV,.018,.12,.35) for _ in range(28)]           # bille contre bille : sec, aigu
G_bo=[grain(rng.uniform(1500,2150),BO,.085,.5,.18) for _ in range(20)]            # bille contre bocal : le verre chante
G_so=[grain(rng.uniform(620,980),[(1,1,1),(2.6,.4,.5),(5.1,.25,.3)],.03,.16,.5) for _ in range(16)]  # bille sur le plateau : mat
voie=lambda: np.zeros((N+SR*2,2),np.float32)
sfx=voie(); fond=voie()
def pose(b,y,t,g,pan=0.):
    i=int(t*SR); 
    if i<0 or i>=N: return
    j=min(len(b),i+len(y)); y=y[:j-i]; b[i:j,0]+=y*g*np.sqrt((1-pan)/2)*1.2; b[i:j,1]+=y*g*np.sqrt((1+pan)/2)*1.2
utiles=0
def chocs(sim,plan,gain,t0=0.,dur=99,ech=1.,pas=0.0,bocal=True,expo=1.15,larg=5.):
    global utiles
    m=json.load(open(SIM+sim+'.json')); vus=set(); fin=min(dur,next(p[1] for p in M.PLANS if p[0]==plan)); par={}
    for t,i,d,x,z in m['chocs']:
        t-=t0
        if t<0 or t>fin: continue
        k=int(t/.004); par[k]=par.get(k,0)+1
        if par[k]>5: continue                      # au-delà de 5 chocs par 4 ms, l'oreille n'entend plus que la pluie
        neuf=(i not in vus); vus.add(i); g=gain*min(1.6,(d/14)**expo)
        if bocal and abs(x)<1.1 and 0<z<3.3: G=G_bo if (z<.45 or abs(x)>.72 or rng.random()<.12) else G_bb
        elif z<.45: G=G_so
        else: G=G_bb
        pose(sfx,G[rng.integers(len(G))],M.DEB[plan]+t+rng.random()*.002,g*(1.15 if neuf else .8),float(np.clip(x/larg,-.7,.7))); utiles+=1
def filtre(y,a,b): F=np.fft.rfft(y); f=np.fft.rfftfreq(len(y),1/SR); F*=(1/(1+(a/np.maximum(f,1))**4))*(1/(1+(f/b)**4)); return np.fft.irfft(F,len(y)).astype(np.float32)
def souffle(t,dur,a,b,g,env): n=int(dur*SR); y=filtre(rng.standard_normal(n),a,b); y/=np.abs(y).max(); u=np.linspace(0,1,n); pose(sfx,(y*env(u)).astype(np.float32),t,g)
note=lambda f,d=.5,b=.05: grain(f,[(1,1,1),(3.93,.28,.32),(9.2,.08,.15)],d*.35,d,b,.0015)
# 1. le mur s'effondre
for k in range(420):
    t=.42+min(1.0,rng.exponential(.28)); pose(sfx,G_bb[rng.integers(28)],t,.10*np.exp(-(t-.42)/.42)*rng.uniform(.4,1),rng.uniform(-.7,.7))
souffle(.36,1.15,90,900,.42,lambda u:np.minimum(1,u/.12)*(1-u)**1.6); pose(sfx,note(98,.6),.42,.5)
for k,x in enumerate((-.6,-.2,.2,.6)): pose(sfx,G_bo[k*3],1.18+k*.085,.20,x)   # les quatre bocaux se découvrent
# 2. escalier : un rebond, une note qui monte
for (t,_,d,x,z),f in zip(json.load(open(SIM+'escalier.json'))['chocs'],(392,392,523.3,587.3,659.3,784)):
    pose(sfx,note(f,.7),M.DEB['regle']+t,.34 if d>10 else .2,x/8); pose(sfx,G_bo[3],M.DEB['regle']+t,.16,x/8)
# 3-5. bocaux
chocs('zapier','zapier',.5); chocs('n8n','n8n',.24); chocs('make','make',.19)
for pl,t,fs in (('zapier',1.80,(523.3,659.3)),('n8n',2.36,(587.3,740)),('make',2.68,(659.3,830.6,987.8))):
    for k,f in enumerate(fs): pose(sfx,note(f,.9),M.DEB[pl]+t+.07*k,.24)
# 6. débordement : averse, puis grondement
chocs('deborde','deborde',.17,larg=6); souffle(M.DEB['deborde']+.95,3.5,70,650,.30,lambda u:np.minimum(1,u/.25)*np.minimum(1,(1-u)/.3))
for k,f in enumerate((440,554.4)): pose(sfx,note(f,.9),M.DEB['deborde']+3.95+.07*k,.2)
# 7. pelle
chocs('mer','ramasse',.13,t0=3.0,bocal=False); souffle(M.DEB['ramasse']+.25,1.5,500,3800,.13,lambda u:np.sin(np.pi*u)**.7)
pose(sfx,note(147,.5),M.DEB['ramasse']+1.10,.62); pose(sfx,G_so[2],M.DEB['ramasse']+1.10,.5); pose(sfx,G_so[5],M.DEB['ramasse']+1.33,.16)
# 8. étagères
for k,f in enumerate((523.3,659.3,784)):
    t=M.DEB['choix']+1.25*k; pan=(-.5,.5,-.5)[k]; souffle(t+.02,.5,900,5200,.07,lambda u:np.sin(np.pi*u)*(1-u*.3)); pose(sfx,G_bo[k*4+1],t+.44,.36,pan); pose(sfx,note(f*.5,.4),t+.05,.16); pose(sfx,note(f,.6),t+.58,.26)
    for q in range((3,14,18)[k]): pose(sfx,G_bb[rng.integers(28)],t+.05+rng.random()*.5,.05,pan)
# 9. le mur se reforme
chocs('vitre_remplit','fin',.15,t0=.27,bocal=False,larg=3); pose(sfx,note(98,.6),M.DEB['fin']+.02,.35); pose(sfx,note(784,1.1),M.DEB['fin']+1.0,.2); pose(sfx,note(1046.5,1.1),M.DEB['fin']+1.09,.16)
# nappe : basse feutrée et petites notes de bois, très discrètes
bpm=104; b=60/bpm; acc=[(98,(392,493.9,587.3)),(110,(440,554.4,659.3)),(82.4,(392,493.9,659.3)),(130.8,(392,523.3,659.3))]
n=0
while n*b<M.TOTAL-.4:
    f,ch=acc[(n//4)%4]; t=n*b
    if n%2==0: tt=T(int(.5*SR)); pose(fond,(np.sin(2*np.pi*f*tt)*np.exp(-tt/.16)*np.minimum(1,tt/.006)).astype(np.float32),t,.42)
    pose(fond,note(ch[n%3],.45,.02),t+(b/2 if n%4==3 else 0),.12,(-.35,.35,0)[n%3]); n+=1
for k in range(int(M.TOTAL/(4*b))+1):   # tenue chaude sous les notes : jamais de trou de silence numérique
    f,ch=acc[k%4]; n=int((4*b+1.2)*SR); tt=T(n); e=np.minimum(1,tt/.8)*np.minimum(1,(tt[-1]-tt)/1.2)
    for c in (f*2,)+ch: pose(fond,(e*(np.sin(2*np.pi*c/2*tt)+.6*np.sin(2*np.pi*c/2*1.004*tt)+.18*np.sin(2*np.pi*c*tt))).astype(np.float32),k*4*b-.4 if k else 0,.055)
# réverbération courte de studio
def reverb(x,g): n=int(.38*SR); ir=(rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR/.075)[:,None]).astype(np.float32); ir[:int(.006*SR)]=0; ir/=np.sqrt((ir**2).sum(0)); L=len(x)+n; return x+g*np.stack([np.fft.irfft(np.fft.rfft(x[:,c],L)*np.fft.rfft(ir[:,c],L),L)[:len(x)] for c in (0,1)],1).astype(np.float32)
sfx=np.tanh(reverb(sfx,.16)*1.0)
# voix
vx=np.zeros(N+SR*2,np.float32)
def lire(f): w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
def morceau(k):
    if k in('s1a1','s1a2'): y=lire(f'{W}/trim/s1a.wav'); c=int(1.875*SR); y=y[:c] if k=='s1a1' else y[c:]
    else: y=lire(f'{W}/trim/{k}.wav')
    if k=='s15': y=y[:-int(.168*SR)]   # salve parasite de fin de synthèse, retirée
    y=y.copy(); q=int(.008*SR); y[:q]*=np.linspace(0,1,q); q=int(.03*SR); y[-q:]*=np.linspace(1,0,q); act=y[np.abs(y)>.02]; return y*(.115/np.sqrt((act**2).mean()))
segs=[]
for k,pl,t in M.VOIX: y=morceau(k); i=int((M.DEB[pl]+t)*SR); vx[i:i+len(y)]+=y; segs.append({'id':k,'debut':round(M.DEB[pl]+t,3),'fin':round(M.DEB[pl]+t+len(y)/SR,3)})
json.dump(segs,open(H+'/segments.json','w'),indent=1)
for a,b in zip(segs,segs[1:]): assert b['debut']>a['fin']-.01,(a,b)
# la voix fait baisser le reste
env=np.abs(vx); k=int(.03*SR); env=np.convolve(env,np.ones(k)/k,'same'); g=1-.76*np.clip(env/.035,0,1); r=int(.12*SR); g=np.convolve(g,np.ones(r)/r,'same')[:,None]
mix=np.stack([vx,vx],1)*1.0+sfx*.55*g+fond*.27*(1-.35*(1-g)); mix=mix[:N]; q=int(.05*SR); mix[-q:]*=np.linspace(1,0,q)[:,None]
brut=OUT+'.brut.wav'; w=wave.open(brut,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix*.8,-1,1)*32767).astype('<i2').tobytes()); w.close()
f='loudnorm=I=-14:TP=-1.5:LRA=11'; e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',brut,'-af',f+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(e[e.rindex('{'):e.rindex('}')+1])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',brut,'-af',f"{f}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true",'-ar','48000',OUT],check=True); os.remove(brut)
rms=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9)
print('tintements issus de la simulation :',utiles,'| avant norme',j['input_i'],'LUFS crête',j['input_tp']); print('voix / bruitages (dB) pendant la voix :',[(s['id'],round(float(rms(vx[int(s['debut']*SR):int(s['fin']*SR)])-rms((sfx*.55*g)[int(s['debut']*SR):int(s['fin']*SR)])),1)) for s in segs])

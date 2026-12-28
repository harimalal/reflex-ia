"""Présentateur animé : poses complètes dessinées (mêmes bras, même trait), avant-bras qui pivotent au coude, tête qui penche et tourne,
clignement, bouche calée sur la voix. POLICE=<.woff2> python3 test/marionnette.py <dossier> [t1 t2 … : images seules]"""
import cv2,numpy as np,sys,os,subprocess,wave,json
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];FPS=30;W,H=1080,1920;IW,IH=896,1200
# ---------- pièces
def lire(f):return cv2.resize(cv2.imread(f),(IW,IH),interpolation=cv2.INTER_AREA)
def masque(c,r,f):
    m=np.zeros((IH,IW),np.float32);cv2.ellipse(m,c,r,0,0,360,1,-1);return cv2.GaussianBlur(m,(0,0),f)[...,None]
def poser(a,b,m):return (b*m+a*(1-m)).astype(np.uint8)
corps=lire('test/p/corps.png');VISAGE=masque((448,390),(112,150),4)
SRC={k:f'test/muscle/{k}.png' for k in ('repos','mi','index','paume','deux','pouce','mains','jointes')}
# pour chaque avant-bras : (coude, main) en pixels de l'image 896x1200
BRAS={'repos':[],'mi':[((822,1015),(420,885))],'index':[((788,1010),(730,470))],'paume':[((90,1030),(550,790))],
      'deux':[((835,1030),(740,550))],'pouce':[((100,1010),(565,805))],'mains':[((90,1010),(265,845)),((820,1010),(585,845))],'jointes':[((65,1010),(455,805)),((830,1010),(455,805))]}
env=dict(os.environ,CFG=json.dumps({'m':'uni','c':None,'r':[0.685,0.592],'k':0.68}))
env_d=dict(env,CFG=env['CFG'].replace('0.685,','0.612,'))   # à droite le micro est de ce côté : R un peu plus au centre
def pose(nom,cote):
    f=f'{D}/{nom}_{cote}.png';src=poser(lire(SRC[nom]),corps,VISAGE)
    if cote=='d':src=cv2.flip(src,1)
    if not os.path.exists(f):
        cv2.imwrite(f'{D}/{nom}_{cote}-base.png',src)
        subprocess.run(['python3','dessin.py',f'{D}/{nom}_{cote}-base.png'],env=env if cote=='g' else env_d,check=True,capture_output=True,timeout=100)
    im=lire(f)
    b,g,r=[v.astype(int) for v in cv2.split(src)]          # une main ou un bras qui passe sur le logo reste devant
    peau=cv2.dilate((((r-b)>30)&(r>70)&(r<200)).astype(np.uint8),np.ones((7,7),np.uint8))
    z=np.zeros_like(peau);x0=525 if cote=='g' else 460;z[625:830,x0:x0+180]=1;im=np.where((peau&z)[...,None]>0,src,im)
    if cote=='d':im=cv2.flip(im,1)       # le R est pré-retourné : il se lit à l'endroit après le retournement final
    b,g,r=[v.astype(int) for v in cv2.split(cv2.medianBlur(im,3))]
    fond=(((r-b>55)&(g>115)&(r>170))|((r>195)&(g>145))).astype(np.uint8);_,lab=cv2.connectedComponents(fond,connectivity=4)
    bord=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]));bord=bord[bord>0]
    a=(255*(~np.isin(lab,bord))).astype(np.uint8)
    blanc=((np.minimum(np.minimum(r,g),b)>190)|((r-b>55)&(g>115)&(r>170))).astype(np.uint8)
    _,l3,st3,cen3=cv2.connectedComponentsWithStats(blanc,connectivity=4)
    for j in range(1,len(st3)):           # vides enfermés (entre bras et buste, entre doigts) ; dents et yeux sont plus haut
        rx=614 if cote=='g' else 348            # le logo R (doré) n'est pas un vide
        if st3[j,4]>150 and not (abs(cen3[j,0]-rx)<85 and abs(cen3[j,1]-712)<95) and (cen3[j,1]>640 or cen3[j,0]>640 or cen3[j,0]<290):a[l3==j]=0
    _,l2,st,_=cv2.connectedComponentsWithStats((a>100).astype(np.uint8));a*=(l2==1+np.argmax(st[1:,4])).astype(np.uint8)
    a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3),np.uint8)),(0,0),.7)
    return np.dstack([im,a])
bouches={b:lire(f'test/v05/{b}.png') for b in ('ferme','petit','grand','rond')};bouches['sourire']=lire('v11/m-base.png')
MB=masque((461,494),(70,46),5);clos=lire('test/p/yeux.png');MY=np.maximum(masque((396,350),(46,30),4),masque((527,350),(46,30),4))
MARGE=40;BLANC=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(31,31))
# ---------- voix : silences entre phrases raccourcis
w=wave.open('test/audio/voice-raw/prise-2ff14d6265.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
coupes=((0,2.55),(3.02,5.56),(6.13,8.53),(9.13,len(x)/sr));seg=[x[int(a*sr):int(b*sr)].copy() for a,b in coupes];f=int(.04*sr)
for s in seg:s[:80]*=np.linspace(0,1,80);s[-f:]*=np.linspace(1,0,f)
gap=np.zeros(int(.2*sr),np.float32);bouts=[];deb=[]
pos=0
for k,s in enumerate(seg):
    deb.append(pos/sr);bouts+= [s,gap];pos+=len(s)+len(gap)
y=np.concatenate(bouts+[np.zeros(int(.5*sr),np.float32)])
with wave.open(D+'/voix.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype(np.int16).tobytes())
A,B,C,Dd=deb;T=len(y)/sr;N=int(T*FPS)
pas=2;rms=[];cen=[]
for i in range(0,N,pas):
    z=y[int(i/FPS*sr):int((i+pas)/FPS*sr)];rms.append(np.sqrt((z**2).mean()));sp=np.abs(np.fft.rfft(z*np.hanning(len(z))));cen.append((sp*np.fft.rfftfreq(len(z),1/sr)).sum()/(sp.sum()+1e-9))
ref=np.percentile([r for r in rms if r>300],70);seuil=np.percentile([c for r,c in zip(rms,cen) if r>ref*.35],22)
formes=['ferme' if r<ref*.14 else 'grand' if r>ref*1.0 else 'rond' if c<=seuil and r>ref*.35 else 'petit' for r,c in zip(rms,cen)]
for k in range(len(rms)):   # silence prolongé : retour au sourire du modèle
    if all(r<ref*.14 for r in rms[max(0,k-3):k+4]):formes[k]='sourire'
brut=np.clip(np.interp(np.arange(N),np.arange(len(rms))*pas,rms)/ref,0,1.4);voix=np.convolve(brut,np.hanning(15)/np.hanning(15).sum(),'same')
# ---------- partition des gestes : (instant, pose) selon l'humeur de la phrase
def doux(u):u=min(1,max(0,u));return u*u*(3-2*u)
def aller(u):u=min(1,max(0,u));c=1.2;return 1+(c+1)*(u-1)**3+c*(u-1)**2
PLAN=[(0,'repos'),(A+.12,'mi'),(A+.24,'paume'),(A+1.1,'mi'),(A+1.2,'index'),
 (B,'index'),(B+1.0,'mi'),(B+1.1,'deux'),(B+1.95,'paume'),
 (C,'jointes'),(C+1.55,'mains'),
 (Dd,'mi'),(Dd+.1,'pouce')]
COTE=[(0,'g'),(B,'d'),(C,'g')]
# ---------- tête
yy,xx=np.mgrid[0:IH,0:IW].astype(np.float32)
def lisse(v,a,b):u=np.clip((v-a)/(b-a),0,1);return u*u*(3-2*u)
PT=(1-lisse(yy,560,665))*lisse(xx,245,315)*(1-lisse(xx,610,655))
PF=np.exp(-(((xx-461)/92)**4+((yy-405)/128)**4))
PS=np.exp(-(((xx-396)/52)**2+((yy-312)/20)**2))+np.exp(-(((xx-527)/52)**2+((yy-312)/20)**2))
def tete(img,incl,tourne,hoche,sourcils):
    a=np.radians(incl)*PT;px,py=461,610
    dx=xx-tourne*PF-tourne*.35*PT;dy=yy-hoche*PT+sourcils*PS-hoche*.6*PF
    mx=px+(dx-px)*np.cos(a)+(dy-py)*np.sin(a);my=py-(dx-px)*np.sin(a)+(dy-py)*np.cos(a)
    controle(mx,my,img[...,3],'tete');return cv2.remap(img,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
# humeur : (instant, inclinaison°, rotation px, sourcils px)
HUMEUR=[(0,0,0,0),(A+.1,4.5,6,9),(A+1.15,-2,-8,5),(B,-1,7,0),(B+1.05,3.5,-6,3),(B+1.95,0,0,7),(C,-4,0,2),(C+1.55,2,0,10),(Dd,3,5,6),(Dd+.95,0,0,2)]
def humeur(t):
    k=max(j for j,p in enumerate(HUMEUR) if t>=p[0]);a=HUMEUR[max(0,k-1)];b=HUMEUR[k];e=doux((t-b[0])/.55)
    return [a[i]+(b[i]-a[i])*e for i in (1,2,3)]
CLIGNE=[1.9,7.4]
S_=640/790;OY=1285-165*S_;OX={'g':-12,'d':W-int(IW*S_)+12}
BLANC=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(33,33))
def cote_a(t):return [c for d_,c in COTE if t>=d_][-1]
POSES={k:pose(*k) for k in {(p,cote_a(t_+.001)) for t_,p in PLAN}}
MICRO=cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(((lambda c:((c.max(2)-c.min(2)<28)&(c.max(2)<190)).astype(np.uint8))(corps.astype(int))&cv2.fillPoly(np.zeros((IH,IW),np.uint8),[np.array([(0,520),(150,620),(290,660),(290,720),(150,880),(30,840),(0,700)])],1)),cv2.MORPH_OPEN,np.ones((9,9),np.uint8)),np.ones((15,15),np.uint8)).astype(np.float32),(0,0),5)
TETE=cv2.GaussianBlur(cv2.ellipse(np.zeros((IH,IW),np.float32),(461,385),(168,232),0,0,360,1,-1),(0,0),14)   # le bras ne tire jamais la tête
PLIS={}
def controle(mx,my,al,nom):    # < 0 : l'image se replie (doigts ou traits dédoublés) ; on garde de la marge au-dessus de 0,35
    a,b=np.gradient(mx);c,d_=np.gradient(my);det=(b*c-a*d_)[al>128]
    PLIS[nom]=min(PLIS.get(nom,9),float(det.min()))
def plier(img,nom,angles,monte):
    """fait pivoter chaque avant-bras autour de son coude : la peau suit, rien ne se détache ; le micro reste fixe"""
    if not BRAS[nom]:return img
    mx=xx.copy();my=yy.copy();poids=[]
    for (e,h),ang,dy in zip(BRAS[nom],angles,monte):
        px,py=e;vx,vy=h[0]-px,h[1]-py;u=np.clip(((xx-px)*vx+(yy-py)*vy)/(vx*vx+vy*vy),0,1.15)
        ds=np.hypot(xx-px-u*vx,yy-py-u*vy)
        w=(1-lisse(ds,110,340))*lisse(u,.0,.95)*(1-MICRO)
        ang=ang*min(1,200/np.hypot(vx,vy))           # plus le bras est long, moins il pivote
        if nom=='jointes':ang=0            # mains jointes : elles montent ensemble, sans pivoter
        w=w*(1-TETE)
        a=np.radians(ang)*w;c,sn=np.cos(a),np.sin(a)
        mx+=(px+(xx-px)*c+(yy-py)*sn)-xx;poids.append((dy,w))
        my+=(py-(xx-px)*sn+(yy-py)*c)-yy
    w=np.maximum.reduce([w for _,w in poids]);my+=np.mean([d for d,_ in poids])*w
    controle(mx,my,img[...,3],nom)
    return cv2.remap(img,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
def perso(i):
    t=i/FPS;cote=cote_a(t);k=max(j for j,p in enumerate(PLAN) if t>=p[0]);t0,nom=PLAN[k]
    base=POSES[(nom,cote)];im=base[...,:3].copy();al=base[...,3];v=voix[i]      # image dans le sens d'origine, retournée à la fin
    im=poser(im,bouches[formes[min(len(formes)-1,i//pas)]],MB)
    for c in CLIGNE:
        n=i-int(c*FPS)
        if 0<=n<5:im=poser(im,clos,MY*(.55 if n in (0,4) else 1))
    img=np.dstack([im,al])
    # élan à l'arrivée d'une pose, puis mouvement continu qui suit la voix
    elan=1-aller((t-t0)/.34);suiv=PLAN[k+1][0] if k+1<len(PLAN) else T+9;depart=doux((t-suiv+.1)/.1)
    signe=[1 if e[0]>IW/2 else -1 for e,_ in BRAS[nom]]
    angles=[1.1*np.sin(t*2.9+2.1*n_)+.5*np.sin(t*5.1+n_)+sg*1.1*(.6-v) for n_,sg in enumerate(signe)]
    monte=[-9*elan+4*v+3*np.sin(t*3.3+n_) for n_ in range(len(signe))]
    img=plier(img,nom,angles,monte)
    incl,tour,sour=humeur(t)
    non=10*np.sin((t-C)*2*np.pi*1.7)*np.sin(np.pi*min(1,max(0,(t-C)/1.2)))          # « rien à coder » : la tête dit non
    oui=12*np.sin(np.pi*min(1,max(0,(t-Dd-.1)/.45)))                                 # « allez » : hochement
    img=tete(img,.65*(incl+1.4*np.sin(t*1.7)+.8*np.sin(t*2.9+1)),.55*(tour+5*np.sin(t*1.3))+.75*non,4*v+2*np.sin(t*2.3)+oui,sour+3*v)
    img=cv2.copyMakeBorder(img,0,0,MARGE,MARGE,cv2.BORDER_CONSTANT)
    al=img[...,3];bl=cv2.GaussianBlur(cv2.dilate(al,BLANC),(0,0),.9);a_=al.astype(np.float32)[...,None]/255
    rgb=(img[...,:3]*a_+np.array((250,252,252),np.float32)*(1-a_)).astype(np.uint8)
    rgba=np.dstack([cv2.cvtColor(rgb,cv2.COLOR_BGR2RGB),bl])
    if cote=='d':rgba=rgba[:,::-1]
    return cv2.resize(rgba,(int((IW+2*MARGE)*S_),int(IH*S_)),interpolation=cv2.INTER_AREA),cote
F='/root/.fonts/work-sans-700.ttf';font=lambda s:ImageFont.truetype(F,s)
def carte(d,cy,texte,num,app):
    if app<=0:return
    e=aller(app/.3);x0=90-int((1-e)*200)
    d.rounded_rectangle((x0,cy,x0+900,cy+180),44,fill=(255,250,242));d.ellipse((x0+35,cy+38,x0+139,cy+142),fill=(217,119,87))
    if num=='✓':d.line([(x0+62,cy+92),(x0+82,cy+112),(x0+118,cy+68)],fill=(255,255,255),width=13,joint='curve')
    else:d.text((x0+87,cy+90),num,font=font(58),fill=(255,255,255),anchor='mm')
    d.text((x0+180,cy+90),texte,font=font(62),fill=(31,35,48),anchor='lm')
def image(i):
    t=i/FPS;c=Image.new('RGB',(W,H),(30,94,99));d=ImageDraw.Draw(c)
    if t<B:
        e=aller(t/.35);d.text((540,620),'Gagne du temps',font=font(int(104*(.8+.2*e))),fill=(255,250,242),anchor='mm')
        if t>A+1.15:
            u=aller((t-A-1.15)/.3);d.text((540,780),'regarde en haut',font=font(64),fill=(255,196,160),anchor='mm')
            d.line([(540,520),(540,520-int(150*u))],fill=(255,196,160),width=18);d.polygon([(505,550-150*u),(575,550-150*u),(540,495-150*u)],fill=(255,196,160))
    elif t<Dd:
        carte(d,380,'Une tâche','1',t-B-.05);carte(d,600,'Une phrase à Claude','2',t-B-1.0);carte(d,820,'C’est fait','✓',t-B-1.95)
        carte(d,1040,'Rien à coder','✓',t-C-.5)
    else:
        e=aller((t-Dd)/.35);d.text((540,700),'À toi de jouer !',font=font(int(110*(.7+.3*e))),fill=(255,250,242),anchor='mm')
    p,cote=perso(i);k=max(j for j,q in enumerate(COTE) if t>=q[0]);gl=(1-aller((t-COTE[k][0])/.3))*220
    x0=OX[cote]-int(MARGE*S_);q=Image.fromarray(p);c.paste(q,(x0,int(OY+3*np.sin(t*2*np.pi/3.4)+gl-9*np.sin(np.pi*min(1,(t-max(p_ for p_,_ in PLAN if p_<=t))/.22)))),q)
    return c
if len(sys.argv)>2:
    for k,t in enumerate(sys.argv[2:]):image(int(float(t)*FPS)).save(f'{D}/v{k}.png')
    print('deb',[round(v,2) for v in deb],'T',round(T,2));sys.exit()
out=D+'/anime.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(FPS),'-i','-','-i',D+'/voix.wav','-af','loudnorm=I=-14:TP=-1:LRA=11','-ar','48000','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
for i in range(N):ff.stdin.write(image(i).tobytes())
ff.stdin.close();ff.wait();print(out,round(T,2),'s');print('replis (mini, seuil 0.35) :',{k:round(v,2) for k,v in PLIS.items()})

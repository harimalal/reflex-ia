"""Test 9:16 v3 : présentateur dans le tiers bas (bas du buste hors champ), bouche, clignement, poses complètes, à gauche puis à droite.
   POLICE=<.woff2> python3 test/video3.py <dossier_de_travail>"""
import cv2,numpy as np,sys,os,subprocess,wave,json
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];FPS=30;W,H=1080,1920
# 1. poses complètes (bras attachés) : visage du maître recollé, miroir pour le côté droit, puis polo et R
corps=cv2.imread('test/p/corps.png')
def masque(c,r,f):
    m=np.zeros(corps.shape[:2],np.float32);cv2.ellipse(m,c,r,0,0,360,1,-1);return cv2.GaussianBlur(m,(0,0),f)[...,None]
bouche=masque((461,494),(70,46),5);yeux=np.maximum(masque((396,350),(46,30),4),masque((527,350),(46,30),4));visage=masque((448,390),(112,150),4)
def poser(a,b,m):return (b*m+a*(1-m)).astype(np.uint8)
SRC={'repos':'test/p/corps.png','pouce':'v11/m-base.png',**{k:f'test/poses/{k}.png' for k in ('mi','index','paume','deux','mains')}}
# (début, pose, côté) ; -1 = fin de la phrase 1 et 2, calées sur la voix
def plan(t1,t2):return [(0,'repos','g'),(.10,'mi','g'),(.20,'paume','g'),(1.02,'mi','g'),(1.10,'index','g'),
 (t1,'repos','d'),(t1+.12,'mi','d'),(t1+.22,'index','d'),(t1+1.0,'mi','d'),(t1+1.08,'deux','d'),(t1+1.9,'paume','d'),
 (t2,'mi','g'),(t2+.10,'mains','g'),(t2+.75,'mi','g'),(t2+.83,'pouce','g')]
CLES=sorted({(p,c) for _,p,c in plan(1,2)})
env=dict(os.environ,CFG=json.dumps({'m':'uni','c':None,'r':[0.675,0.655],'k':0.68}))
def fini(k):
    p,c=k;im=cv2.imread(SRC[p]);im=poser(im,corps,visage)
    if c=='d':im=cv2.flip(im,1)
    cv2.imwrite(f'{D}/{p}_{c}-base.png',im);subprocess.run(['python3','dessin.py',f'{D}/{p}_{c}-base.png'],env=env,check=True,capture_output=True,timeout=100)
    if p=='mains':   # la main passe devant le logo : on remet la peau et ses traits par-dessus le R
        f=cv2.imread(f'{D}/{p}_{c}.png');h,w_=f.shape[:2];src=cv2.resize(im,(w_,h),interpolation=cv2.INTER_LANCZOS4)
        b,g,r=[v.astype(int) for v in cv2.split(src)]
        peau=cv2.dilate((((r-b)>30)&(r>70)&(r<200)).astype(np.uint8),np.ones((11,11),np.uint8))
        zone=np.zeros_like(peau);x0,y0=int(.675*w_),int(.655*h);zone[y0-90:y0+110,x0-90:x0+90]=1
        m=(peau&zone)[...,None];cv2.imwrite(f'{D}/{p}_{c}.png',np.where(m>0,src,f))
with ThreadPoolExecutor(4) as e:list(e.map(fini,[k for k in CLES if not os.path.exists(f'{D}/{k[0]}_{k[1]}.png')]))
# 2. détourage à l'échelle de l'écran, pièces de visage
S_=640/790;OY=1285-165*S_;BW,BH=int(896*S_),int(1200*S_);OX={'g':-12,'d':W-BW+12}
def detoure(n):
    im=cv2.resize(cv2.imread(f'{D}/{n}.png'),(BW,BH),interpolation=cv2.INTER_AREA)
    b,g,r=[c.astype(int) for c in cv2.split(cv2.medianBlur(im,3))]
    fond=((r-b>75)&(g-b>35)&(r>180)).astype(np.uint8);_,lab=cv2.connectedComponents(fond,connectivity=4)
    bord=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]));a=(255*(~np.isin(lab,bord[bord>0]))).astype(np.uint8)
    for j in range(1,lab.max()+1):   # poches d'orange enfermées (entre les doigts et la tête)
        z=lab==j
        if j not in bord and z.sum()>150 and np.median(g[z])<176:a[z]=0
    _,l2,st,_=cv2.connectedComponentsWithStats((a>100).astype(np.uint8));a*=cv2.dilate((l2==1+np.argmax(st[1:,4])).astype(np.uint8),np.ones((3,3),np.uint8))
    return np.dstack([cv2.cvtColor(im,cv2.COLOR_BGR2RGB),cv2.GaussianBlur(cv2.erode(a,np.ones((5,5),np.uint8)),(0,0),.8)])
poses={k:detoure(f'{k[0]}_{k[1]}') for k in CLES}
def piece(f,m):
    im=cv2.resize(cv2.imread(f),(BW,BH),interpolation=cv2.INTER_AREA);a=cv2.resize(m,(BW,BH))[...,None]
    g=(cv2.cvtColor(im,cv2.COLOR_BGR2RGB),a);return {'g':g,'d':(g[0][:,::-1],a[:,::-1])}
bouches={b:piece(f'test/v/{b}.png',bouche) for b in ('ferme','petit','grand','rond')};clos=piece('test/p/yeux.png',yeux)
def coller(img,pc):
    im,a=pc;out=img.copy();out[...,:3]=(im*a+img[...,:3]*(1-a)).astype(np.uint8);return out
# 3. voix
w=wave.open('test/audio/voice-raw/prise-38ab3fb716.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
gap=np.zeros(int(.22*sr),np.float32);seg=[x[int(a*sr):int(b*sr)].copy() for a,b in ((0,2.14),(2.82,5.14),(6.10,len(x)/sr))];f=int(.05*sr)
for s in seg:s[:80]*=np.linspace(0,1,80);s[-f:]*=np.linspace(1,0,f)
y=np.concatenate([seg[0],gap,seg[1],gap,seg[2],np.zeros(int(.7*sr),np.float32)])
with wave.open(D+'/voix.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype(np.int16).tobytes())
t1=len(seg[0])/sr+.11;t2=t1+len(seg[1])/sr+.22;T=len(y)/sr;N=int(T*FPS)
pas=3;rms=[];cen=[]
for i in range(0,N,pas):
    z=y[int(i/FPS*sr):int((i+pas)/FPS*sr)];rms.append(np.sqrt((z**2).mean()));sp=np.abs(np.fft.rfft(z*np.hanning(len(z))));cen.append((sp*np.fft.rfftfreq(len(z),1/sr)).sum()/(sp.sum()+1e-9))
ref=np.percentile([r for r in rms if r>300],70);seuil=np.percentile([c for r,c in zip(rms,cen) if r>ref*.35],22)
formes=['ferme' if r<ref*.12 else 'grand' if r>ref*.95 else 'rond' if c<=seuil and r>ref*.35 else 'petit' for r,c in zip(rms,cen)]
brut=np.clip(np.interp(np.arange(N),np.arange(len(rms))*pas,rms)/ref,0,1.4);voix=np.convolve(brut,np.hanning(11)/np.hanning(11).sum(),'same')
# 4. animation
CLIGNE=[int(t*FPS) for t in (.85,2.75,3.9,5.55)]
PLAN=plan(t1,t2)
def aller(u):u=min(1,max(0,u));c=1.7;return 1+(c+1)*(u-1)**3+c*(u-1)**2
yy,xx=np.mgrid[0:BH,0:BW].astype(np.float32)
def lisse(v,a,b):u=np.clip((v-a)/(b-a),0,1);return u*u*(3-2*u)
poids={'g':(1-lisse(yy,545*S_,640*S_))*lisse(xx,270*S_,325*S_)*(1-lisse(xx,590*S_,645*S_))}
poids['d']=poids['g'][:,::-1].copy()
def tete(img,cote,ang,dy):
    pd=poids[cote];px,py=(461*S_ if cote=='g' else BW-461*S_),590*S_;a=np.radians(ang)*pd
    mx=px+(xx-px)*np.cos(a)+(yy-py)*np.sin(a);my=py-(xx-px)*np.sin(a)+(yy-py)*np.cos(a)-dy*pd
    return cv2.remap(img,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT)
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
    if t<t1:
        e=aller(t/.35);d.text((540,620),'Gagne du temps',font=font(int(104*(.8+.2*e))),fill=(255,250,242),anchor='mm')
        if t>1.05:
            u=aller((t-1.05)/.3);d.text((540,780),'regarde en haut',font=font(64),fill=(255,196,160),anchor='mm')
            d.line([(540,520),(540,520-int(150*u))],fill=(255,196,160),width=18);d.polygon([(505,520-150*u+30),(575,520-150*u+30),(540,520-150*u-25)],fill=(255,196,160))
    else:
        carte(d,380,'Une tâche','1',t-t1-.05);carte(d,600,'Une phrase à Claude','2',t-t1-.95);carte(d,820,'C’est fait','✓',t-t2)
    k=max(j for j,p in enumerate(PLAN) if t>=p[0]);deb,pose,cote=PLAN[k]
    img=coller(poses[(pose,cote)],bouches[formes[min(len(formes)-1,i//pas)]][cote])
    if any(0<=i-b<4 for b in CLIGNE):img=coller(img,clos[cote])
    img=tete(img,cote,1.5*np.sin(t*2.1)+.8*np.sin(t*3.7+1),4.5*voix[i]+1.5*np.sin(t*2.9))
    entree=max(p[0] for j,p in enumerate(PLAN[:k+1]) if j==0 or p[2]!=PLAN[j-1][2])
    glisse=(1-aller((t-entree)/.28))*170
    rebond=-7*max(0,1-(t-deb)/.12)
    q=Image.fromarray(img);c.paste(q,(OX[cote],int(OY+3*np.sin(t*2*np.pi/3.4)+glisse+rebond)),q)
    return c
out=D+'/test3.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(FPS),'-i','-','-i',D+'/voix.wav','-af','acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,loudnorm=I=-14:TP=-1:LRA=9','-ar','48000','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
for i in range(N):ff.stdin.write(image(i).tobytes())
ff.stdin.close();ff.wait()
for k,i in enumerate((int(.6*FPS),int(1.7*FPS),int((t1+.6)*FPS),int((t1+1.7)*FPS),int((t2+.5)*FPS),int((t2+1.2)*FPS))):image(i).save(f'{D}/v{k}.png')
print(out,round(T,2),'s')

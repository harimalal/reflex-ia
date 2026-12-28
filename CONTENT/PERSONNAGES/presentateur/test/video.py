"""Test 9:16 : présentateur détouré en bas, bouche calée sur la voix, trois placements. python3 test/video.py <dossier_bouches>"""
import cv2,numpy as np,sys,subprocess,wave
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1];FPS=30
# voix : silences entre phrases raccourcis
w=wave.open('test/audio/voice-raw/prise-38ab3fb716.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)
gap=np.zeros(int(.22*sr),np.float32);seg=[x[int(a*sr):int(b*sr)].copy() for a,b in ((0,2.14),(2.82,5.14),(6.10,len(x)/sr))]
f=int(.05*sr)
for s in seg:s[:80]*=np.linspace(0,1,80);s[-f:]*=np.linspace(1,0,f)
y=np.concatenate([seg[0],gap,seg[1],gap,seg[2],np.zeros(int(.7*sr),np.float32)])
with wave.open(D+'/voix.wav','wb') as o:o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype(np.int16).tobytes())
t1=len(seg[0])/sr+.11;t2=t1+.11+len(seg[1])/sr+.11;T=len(y)/sr;N=int(T*FPS)
# bouche : une forme tous les 3 images, selon l'énergie et la couleur du son
pas=3;rms=[];cen=[]
for i in range(0,N,pas):
    z=y[int(i/FPS*sr):int((i+pas)/FPS*sr)];rms.append(np.sqrt((z**2).mean()) if len(z) else 0)
    sp=np.abs(np.fft.rfft(z*np.hanning(len(z)))) if len(z) else np.array([0.]);fr=np.fft.rfftfreq(len(z),1/sr) if len(z) else np.array([0.])
    cen.append((sp*fr).sum()/(sp.sum()+1e-9))
ref=np.percentile([r for r in rms if r>300],70)
seuil=np.percentile([c for r,c in zip(rms,cen) if r>ref*.35],22)
formes=['ferme' if r<ref*.12 else 'grand' if r>ref*.95 else 'rond' if c<=seuil and r>ref*.35 else 'petit' for r,c in zip(rms,cen)]
def detoure(n):
    im=cv2.imread(f'{D}/{n}.png');h,w_=im.shape[:2]
    bb,g,r=[c.astype(int) for c in cv2.split(cv2.medianBlur(im,3))]
    fond=((r-bb>75)&(g-bb>35)&(r>180)).astype(np.uint8)   # orange uni ; le contour blanc et la peau n'y entrent pas
    _,lab=cv2.connectedComponents(fond,connectivity=4)
    bord=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]));bord=bord[bord>0]
    a=(255*(~np.isin(lab,bord))).astype(np.uint8)
    a=cv2.GaussianBlur(cv2.erode(a,np.ones((3,3),np.uint8)),(0,0),1.0)
    _,l2,st,_=cv2.connectedComponentsWithStats((a>100).astype(np.uint8));g_=1+np.argmax(st[1:,4])
    a=a*(cv2.dilate((l2==g_).astype(np.uint8),np.ones((5,5),np.uint8)))
    ys=np.where(a.max(1)>128)[0];a=a[:ys[-1]+1];im=im[:ys[-1]+1]
    return Image.fromarray(np.dstack([cv2.cvtColor(im,cv2.COLOR_BGR2RGB),a]))
perso={(p,b):detoure(f'{p}-{b}') for p in ('pouce','paume','haut') for b in ('ferme','petit','grand','rond')}
F='/root/.fonts/work-sans-700.ttf';font=lambda s:ImageFont.truetype(F,s)
def chiffre(d,y0,num):
    if num=='✓':d.line([(150,y0+88),(168,y0+106),(202,y0+66)],fill=(255,255,255),width=13,joint='curve')
    else:d.text((175,y0+85),num,font=font(54),fill=(255,255,255),anchor='mm')
def carte(d,cy,texte,num,app):
    if app<=0:return
    e=1-(1-min(1,app/.25))**3;y0=cy+int((1-e)*70)
    d.rounded_rectangle((90,y0,990,y0+170),40,fill=(255,250,242))
    d.ellipse((125,y0+35,225,y0+135),fill=(217,119,87));chiffre(d,y0,num)
    d.text((260,y0+85),texte,font=font(58),fill=(31,35,48),anchor='lm')
def image(i):
    t=i/FPS;c=Image.new('RGB',(1080,1920),(30,94,99));d=ImageDraw.Draw(c)
    if t<t1:
        d.text((540,330),'Gagne du temps',font=font(96),fill=(255,250,242),anchor='mm')
        d.text((540,470),'regarde en haut',font=font(58),fill=(255,196,160),anchor='mm')
        pose,larg,cx,t0='haut',1100,540,0
    elif t<t2:
        carte(d,300,'Une tâche','1',t-t1);carte(d,520,'Une phrase à Claude','2',t-t1-.9)
        pose,larg,cx,t0='paume',860,380,t1
    else:
        carte(d,300,'Une tâche','1',1);carte(d,520,'Une phrase à Claude','2',1);carte(d,740,'C’est fait','✓',t-t2)
        pose,larg,cx,t0='pouce',930,0,t2
    p=perso[(pose,formes[min(len(formes)-1,i//pas)])]
    e=1-(1-min(1,(t-t0)/.3))**3;k=larg/p.width*(.94+.06*e)
    q=p.resize((int(p.width*k),int(p.height*k)),Image.LANCZOS)
    c.paste(q,(0,int(1920-q.height+14+5*np.sin(t*5))),q)
    return c
out=D+'/test.mp4'
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(FPS),'-i','-','-i',D+'/voix.wav','-af','acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,loudnorm=I=-14:TP=-1:LRA=9','-ar','48000','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-c:a','aac','-b:a','192k','-shortest',out],stdin=subprocess.PIPE)
for i in range(N):ff.stdin.write(image(i).tobytes())
ff.stdin.close();ff.wait()
for k,t in enumerate((1.2,t1+1.6,t2+.5)):image(int(t*FPS)).save(f'{D}/v{k}.png')
print(out,round(T,2),'s',{f:formes.count(f) for f in set(formes)})

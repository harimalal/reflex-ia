# Efface la couture au bord du cadre recalculé : hors cadre, on fait évoluer le fond de la plaque de début vers celle de fin ; l'image tenue devient la plaque HD de fin.
import sys,os,json,subprocess,numpy as np; from PIL import Image,ImageFilter; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import montage as M
nom,IN,OUT=sys.argv[1:4]; ICI=os.path.dirname(os.path.abspath(__file__)); d=f'{ICI}/../work/img-final/{nom}'; _,dur,n,off,zoom,foyer=next(p for p in M.PLANS if p[0]==nom); W,H=1080,1920
op=lambda f: Image.open(f'{d}/{f}.png').convert('RGB'); A,B=op('hdA'),op('hdB'); rx,ry=op('plaqueA').size; x0,x1,y0,y1=json.load(open(d+'/cadre.json'))
fl=lambda im: np.asarray(im.filter(ImageFilter.GaussianBlur(5)),np.float32); D=fl(B)-fl(A)
m=np.ones((H,W),np.float32); k=W/rx; m[round((ry-y1)*k)+8:round((ry-y0)*k)-8,round(x0*k)+(8 if x0>0 else 0):round(x1*k)-(8 if x1<rx else 0)]=0
m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5)),np.float32)/255; D=D*m[...,None]
Dp,Dm=[Image.fromarray(np.clip(s*D*4,0,255).astype(np.uint8)) for s in (1,-1)]
r=subprocess.Popen(['ffmpeg','-loglevel','error','-i',IN,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','11','-pix_fmt','yuv444p',OUT],stdin=subprocess.PIPE)
N=round(M.DEB[nom]*30+dur*30)-round(M.DEB[nom]*30); i=0
while True:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    z=zoom[0]+(zoom[1]-zoom[0])*i/max(1,N-1); ww,hh=W/z,H/z; T=(1/z,0,(W-ww)*foyer[0],0,1/z,(H-hh)*foyer[1]); t=lambda im: np.asarray(im.transform((W,H),Image.AFFINE,T,Image.BICUBIC),np.float32)
    f=max(0,i-round(off*30)); al=min(1,f/(n-1)); a=np.frombuffer(b,np.uint8).reshape(H,W,3).astype(np.float32)
    q=max(0,min(1,(f-(n-10))/9))
    if q<1: a=a+al*(t(Dp)-t(Dm))/4
    if q>0: a=a*(1-q)+t(B)*q
    w.stdin.write(np.clip(a+.5,0,255).astype(np.uint8).tobytes()); i+=1
w.stdin.close(); w.wait(); print(nom,i)
